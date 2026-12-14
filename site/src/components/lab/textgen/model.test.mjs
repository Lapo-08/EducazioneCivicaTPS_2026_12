// Self-check: node --experimental-strip-types src/components/lab/textgen/model.test.mjs
import assert from "node:assert/strict";
import { CORPUS } from "./corpus.ts";
import { train, tokenize, detokenize, nextDistribution, candidates, sample, display } from "./model.ts";

const m = train(CORPUS);
const sum = (xs) => Array.from(xs).reduce((a, b) => a + b, 0);
const close = (a, b) => Math.abs(a - b) < 1e-9;

assert.ok(CORPUS.length >= 40, "corpus has at least 40 sentences");
assert.deepEqual(tokenize("L'intelligenza artificiale, oggi."), ["l'", "intelligenza", "artificiale", ",", "oggi", "."]);
assert.equal(detokenize(["l'", "intelligenza", "artificiale", ",", "oggi", "."]), "l'intelligenza artificiale, oggi.");
assert.equal(display(m, "turing", "il"), "Turing", "corpus casing is kept");
assert.equal(display(m, "il", "."), "Il", "capital letter after a full stop");

// Probabilities sum to 1 at every backoff level, and after temperature/top-k.
const cases = [
  [tokenize("l'intelligenza"), "trigramma"], // ". l'" -> "intelligenza" seen
  [tokenize("una frase strana sulle reti"), "bigramma"], // "sulle reti" never seen, "reti" seen
  [tokenize("il gatto zxqw"), "unigramma"], // unknown last word -> unigram fallback
  [[], "bigramma"], // empty prompt: sentence start
];
for (const [hist, level] of cases) {
  const d = nextDistribution(m, hist);
  assert.equal(d.level, level, `level for "${hist.join(" ")}"`);
  assert.ok(close(sum(d.probs), 1), `distribution sums to 1 (${level})`);
  assert.ok(Array.from(d.probs).every((p) => p > 0), "smoothing: no zero probabilities");
  for (const [t, k] of [[0.1, 5], [1, 8], [2, m.vocab.length]]) {
    const c = candidates(m, d.probs, t, k);
    assert.equal(c.length, Math.min(k, m.vocab.length));
    assert.ok(close(sum(c.map((x) => x.p)), 1), "candidates sum to 1");
    assert.ok(c.every((x, i) => i === 0 || c[i - 1].p >= x.p), "sorted by probability");
  }
}

// Backoff works: the trigram context really changes the prediction.
const tri = nextDistribution(m, tokenize("intelligenza"));
assert.equal(candidates(m, tri.probs, 1, 1)[0].token, "artificiale");

// Low temperature behaves like greedy: almost all mass on the most probable token.
const d = nextDistribution(m, tokenize("l'intelligenza"));
const greedy = candidates(m, d.probs, 1, 8)[0];
const cold = candidates(m, d.probs, 0.1, 8);
assert.equal(cold[0].token, greedy.token);
assert.ok(cold[0].p > 0.99, `T=0.1 puts ${cold[0].p} on the top token`);
const sampled = new Set(Array.from({ length: 100 }, (_, i) => sample(cold, (i + 0.5) / 100).token));
assert.ok(sampled.size <= 2 && sampled.has(greedy.token), "sampling at T=0.1 almost always returns the greedy token");
// High temperature flattens the distribution.
assert.ok(candidates(m, d.probs, 2, 8)[0].p < greedy.p);

console.log(`textgen model: tutti i controlli superati (vocabolario: ${m.vocab.length} token, ${CORPUS.length} frasi)`);
