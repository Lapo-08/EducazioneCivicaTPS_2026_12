// Self-check: node --experimental-strip-types src/components/lab/attention/logic.test.mjs
import assert from "node:assert/strict";
import { tokenize, attention, embedding, softmax, splitWord } from "./logic.ts";

const close = (a, b, eps = 1e-9) => Math.abs(a - b) < eps;

// Tokenizer: leading space, punctuation apart, long words in pieces, stable ids.
const toks = tokenize("Il gatto non è salito sul tavolo perché era troppo stanco.");
assert.equal(toks[0].space, false);
assert.equal(toks[1].space, true);
assert.equal(toks.at(-1).text, ".");
assert.equal(toks.at(-1).role, "punct");
assert.ok(splitWord("intelligenza").length > 1, "long words are split");
assert.deepEqual(splitWord("gatto"), ["gatto"]);
const piece = tokenize("l'intelligenza");
assert.equal(piece[0].text, "l'");
assert.ok(piece.slice(2).every((t) => t.cont && !t.space), "continuation pieces carry no space");
assert.equal(tokenize("gatto")[0].id, tokenize("gatto")[0].id);
assert.notEqual(tokenize("x gatto")[1].id, tokenize("gatto")[0].id, "' gatto' and 'gatto' are different tokens");
assert.equal(embedding(toks[1]).length, 8);
assert.deepEqual(embedding(toks[1]), embedding(tokenize("un gatto")[1]));

// Softmax
assert.ok(close(softmax([1, 2, 3]).reduce((a, b) => a + b), 1));
assert.deepEqual(softmax([0, -Infinity]), [1, 0]);

const idx = (text) => toks.findIndex((t) => t.text === text);
for (const head of ["posizione", "sintassi", "riferimenti"]) {
  for (const causal of [false, true]) {
    const A = attention(toks, head, 1, causal);
    A.forEach((row, i) => {
      assert.ok(close(row.reduce((a, b) => a + b), 1), `${head} row ${i} sums to 1`);
      if (causal) row.forEach((w, j) => j > i && assert.equal(w, 0, "causal mask hides the future"));
    });
  }
}

// The rules do what the page claims.
const ref = attention(toks, "riferimenti", 1, false);
const top = (row) => row.indexOf(Math.max(...row));
assert.equal(top(ref[idx("era")]), idx("gatto"), "implied subject: era -> gatto");
const syn = attention(toks, "sintassi", 1, false);
assert.equal(top(syn[idx("sul")]), idx("tavolo"), "preposition -> next noun");
const pos = attention(toks, "posizione", 1, false);
assert.equal(top(pos[idx("tavolo")]), idx("sul"), "position head looks at the previous token");
const t2 = tokenize("Maria ha dato il libro a Luca perché lui lo voleva leggere.");
const r2 = attention(t2, "riferimenti", 1, false);
const i2 = (text) => t2.findIndex((t) => t.text === text);
assert.equal(top(r2[i2("lui")]), i2("Luca"));
assert.equal(top(r2[i2("lo")]), i2("libro"));

// Temperature: low = sharper, high = flatter.
const sharp = attention(toks, "riferimenti", 0.3, false)[idx("era")];
const flat = attention(toks, "riferimenti", 3, false)[idx("era")];
assert.ok(Math.max(...sharp) > Math.max(...ref[idx("era")]));
assert.ok(Math.max(...flat) < Math.max(...ref[idx("era")]));

console.log("attention logic: tutti i controlli superati");
