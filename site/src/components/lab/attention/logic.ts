/**
 * Didactic tokenizer + self-attention. Pure TypeScript, no React, no imports
 * (so `node --experimental-strip-types` can run the self-check next to it).
 *
 * The weights are a REAL softmax over REAL dot products q·k, but q and k are
 * hand-built from simple Italian rules, not learned by training.
 */

export type Role = "art" | "prep" | "pron" | "conj" | "verb" | "adv" | "noun" | "punct";
export type Head = "posizione" | "sintassi" | "riferimenti";

export type Token = {
  text: string; // piece as written, without the leading space
  space: boolean; // preceded by a space (real tokenizers keep it inside the token)
  cont: boolean; // continuation piece of a longer word
  word: number; // index of the word this piece belongs to
  norm: string; // lowercase whole word, used for "same word" matching
  role: Role; // estimated grammatical category of the whole word
  id: number; // fake but stable vocabulary id
};

export const ROLE_LABEL: Record<Role, string> = {
  art: "articolo", prep: "preposizione", pron: "pronome", conj: "congiunzione",
  verb: "verbo", adv: "avverbio", noun: "nome o aggettivo", punct: "punteggiatura",
};

export const MAX_TOKENS = 32;

const set = (s: string) => new Set(s.split(" "));
const ART = set("il lo la i gli le un uno una l");
const PREP = set("di a da in con su per tra fra del dello della dei degli delle dell al allo alla ai agli alle all dal dallo dalla dai dagli dalle dall nel nello nella nei negli nelle nell sul sullo sulla sui sugli sulle sull col");
const PRON_SUBJ = set("lui lei esso essa essi esse loro egli ella io tu noi voi");
const PRON = set("che cui li ne mi ti ci si gli lo la le");
const CONJ = set("e ed o ma perché poiché quando se mentre però quindi come dove oppure né finché affinché");
const ADV = set("non troppo molto poco più meno già ancora poi sempre mai così anche solo bene male qui lì ora oggi ieri tanto quasi insieme");
const VERBS = set("è era sono erano fu sia ha hanno aveva avevano ho hai abbiamo può possono deve devono sa fa fanno va sta stava stanno vuole voleva volevano usa elabora impara rincorre scappa legge scrive vede guarda corre dorme mangia");
const CLITIC = set("lo la le gli");
const NON_FINITE = /(ato|ata|ati|ate|ito|ita|iti|ite|uto|uta|uti|are|ere|ire)$/;
const COPULA =set("è era sono erano fu sembra sembrava diventa diventò resta");
const VERB_SUFFIX = ["avano", "evano", "ivano", "iscono", "isce", "are", "ere", "ire", "ato", "ata", "ati", "ate", "ito", "ita", "iti", "ite", "uto", "uta", "uti", "ava", "eva", "iva", "ando", "endo", "ò"];
const PIECE_SUFFIX = ["issimo", "former", "mente", "zione", "zioni", "abile", "ibile", "mento", "menti", "ioni", "enza", "anza", "ione", "ismo", "ista", "ità", "ando", "endo", "ato", "ata", "ati", "ate", "ito", "ita", "are", "ere", "ire"];

/** FNV-1a: tiny stable string hash. */
export function hash(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** mulberry32: deterministic PRNG from a seed. */
function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const isVowel = (c: string) => "aeiouàèéìòù".includes(c.toLowerCase());

/** BPE-like split: short words stay whole, long words lose a known suffix and get cut at syllable-ish boundaries. */
export function splitWord(w: string): string[] {
  const lower = w.toLowerCase();
  if (w.length <= 7 || /'$/.test(w)) return [w];
  const suf = PIECE_SUFFIX.find((s) => lower.endsWith(s) && lower.length - s.length >= 3);
  let stem = suf ? w.slice(0, -suf.length) : w;
  const pieces: string[] = [];
  while (stem.length > 6) {
    let cut = 4;
    for (let i = 3; i < Math.min(stem.length - 2, 6); i++) {
      if (isVowel(stem[i - 1]) && !isVowel(stem[i])) { cut = i; break; }
    }
    pieces.push(stem.slice(0, cut));
    stem = stem.slice(cut);
  }
  pieces.push(stem);
  if (suf) pieces.push(w.slice(-suf.length));
  return pieces;
}

function baseRole(lw: string, punct: boolean): Role {
  if (punct) return "punct";
  if (lw.endsWith("'")) {
    const b = lw.slice(0, -1);
    return ART.has(b) ? "art" : PREP.has(b) ? "prep" : "adv";
  }
  if (ART.has(lw)) return "art";
  if (PREP.has(lw)) return "prep";
  if (PRON_SUBJ.has(lw) || PRON.has(lw)) return "pron";
  if (CONJ.has(lw)) return "conj";
  if (ADV.has(lw) || (lw.length > 6 && lw.endsWith("mente"))) return "adv";
  if (VERBS.has(lw) || (lw.length > 3 && VERB_SUFFIX.some((s) => lw.endsWith(s)))) return "verb";
  return "noun";
}

type Word = { text: string; space: boolean; norm: string; role: Role };

function words(text: string): Word[] {
  const out: Word[] = [];
  for (const m of text.replace(/’/g, "'").matchAll(/(\s*)([\p{L}\p{N}]+'?|[^\s\p{L}\p{N}])/gu)) {
    const punct = !/[\p{L}\p{N}]/u.test(m[2]);
    const norm = m[2].toLowerCase();
    out.push({ text: m[2], space: m[1].length > 0 && out.length > 0, norm, role: baseRole(norm, punct) });
  }
  // Context fixes: "lo voleva" is a pronoun (clitic before a finite verb), then "i dati" is a noun.
  out.forEach((w, i) => {
    const next = out[i + 1];
    if (CLITIC.has(w.norm) && next?.role === "verb" && !NON_FINITE.test(next.norm)) w.role = "pron";
  });
  out.forEach((w, i) => {
    const prev = out[i - 1];
    if (w.role === "verb" && prev && (prev.role === "art" || prev.role === "prep")) w.role = "noun";
  });
  return out;
}

export function tokenize(text: string, max = MAX_TOKENS): Token[] {
  const tokens: Token[] = [];
  words(text).forEach((w, wi) => {
    splitWord(w.text).forEach((piece, pi) => {
      const space = pi === 0 && w.space;
      tokens.push({
        text: piece, space, cont: pi > 0, word: wi, norm: w.norm, role: w.role,
        id: 100 + (hash((space ? "▁" : "") + piece) % 49900),
      });
    });
  });
  return tokens.slice(0, max);
}

/** 8 deterministic numbers in [-1, 1]: same piece, same vector, like a lookup table. */
export function embedding(t: Token): number[] {
  const r = rng(hash((t.space ? "▁" : "") + t.text.toLowerCase()));
  return Array.from({ length: 8 }, () => Math.round((r() * 2 - 1) * 100) / 100);
}

/* ── Rules: who should look at whom ───────────────────────────── */

type WordInfo = { role: Role; norm: string; text: string; sentence: number; pieces: number[] };

function wordInfo(tokens: Token[]): WordInfo[] {
  const ws: WordInfo[] = [];
  let sentence = 0;
  tokens.forEach((t, i) => {
    if (!t.cont) ws[t.word] = { role: t.role, norm: t.norm, text: t.text, sentence, pieces: [] };
    ws[t.word]?.pieces.push(i);
    if (t.role === "punct" && /[.!?]/.test(t.text)) sentence++;
  });
  return ws;
}

const isSubjectLike = (w: WordInfo) => w.role === "noun" || (w.role === "pron" && PRON_SUBJ.has(w.norm));

function findPrev(ws: WordInfo[], i: number, ok: (w: WordInfo, j: number) => boolean): number {
  for (let j = i - 1; j >= 0 && ws[j]?.sentence === ws[i].sentence; j--) if (ws[j] && ok(ws[j], j)) return j;
  return -1;
}
function findNext(ws: WordInfo[], i: number, ok: (w: WordInfo, j: number) => boolean): number {
  for (let j = i + 1; j < ws.length && ws[j]?.sentence === ws[i].sentence; j++) if (ws[j] && ok(ws[j], j)) return j;
  return -1;
}

/** Subject of a verb: nearest earlier noun/subject pronoun not governed by a preposition (works for Italian implied subjects too). */
function subjectOf(ws: WordInfo[], v: number) {
  let j = findPrev(ws, v, (w, i) => isSubjectLike(w) && ws[i - 1]?.role !== "prep");
  // "rete neurale impara": walk back from the adjective to the noun it follows
  while (j > 0 && ws[j].role === "noun" && ws[j - 1].role === "noun" && ws[j - 1].sentence === ws[j].sentence) j--;
  return j;
}

/** Antecedent of a pronoun: clitics agree on the final vowel (lo→o, li→i), subject pronouns prefer names. */
function antecedentOf(ws: WordInfo[], p: number) {
  const w = ws[p];
  const nouns = (ok: (x: WordInfo) => boolean) => findPrev(ws, p, (x) => x.role === "noun" && ok(x));
  const ending: Record<string, string> = { lo: "o", la: "a", li: "i", le: "e" };
  if (ending[w.norm]) {
    const agree = nouns((x) => x.norm.endsWith(ending[w.norm]));
    return agree >= 0 ? agree : nouns(() => true);
  }
  if (PRON_SUBJ.has(w.norm)) {
    const name = nouns((x) => /^\p{Lu}/u.test(x.text));
    return name >= 0 ? name : nouns(() => true);
  }
  return nouns(() => true);
}

type Target = [word: number, weight: number];

function wordTargets(ws: WordInfo[], i: number, head: Head): Target[] {
  const w = ws[i];
  const t: Target[] = [];
  const add = (j: number, weight: number) => { if (j >= 0 && j !== i) t.push([j, weight]); };
  const nextNoun = () => findNext(ws, i, (x) => x.role === "noun");
  const copulaBefore = () => { const c = findPrev(ws, i, (x) => x.role !== "adv"); return c >= 0 && COPULA.has(ws[c].norm) ? c : -1; };

  if (head === "sintassi") {
    if (w.role === "art" || w.role === "prep") add(nextNoun(), 4);
    if (w.role === "verb") { add(subjectOf(ws, i), 3.5); add(findNext(ws, i, (x) => x.role === "noun"), 2); }
    if (w.role === "noun") {
      const before = findPrev(ws, i, (x) => x.role !== "adv" && x.role !== "noun");
      if (before >= 0 && (ws[before].role === "art" || ws[before].role === "prep")) add(before, 2.5);
      const verb = findNext(ws, i, (x) => x.role === "verb");
      if (verb >= 0 && subjectOf(ws, verb) === i) add(verb, 2.5);
      add(copulaBefore(), 3);
    }
    if (w.role === "adv") add(findNext(ws, i, (x) => x.role === "verb"), 3);
    if (w.role === "conj") { add(findPrev(ws, i, (x) => x.role === "verb"), 2); add(findNext(ws, i, (x) => x.role === "verb"), 2); }
    if (w.role === "pron") add(findNext(ws, i, (x) => x.role === "verb"), 3);
    if (w.role === "punct") add(i - 1, 2);
  }
  if (head === "riferimenti") {
    if (w.role === "pron") add(antecedentOf(ws, i), 5);
    if (w.role === "verb") add(subjectOf(ws, i), 3.5);
    const cop = w.role === "noun" ? copulaBefore() : -1;
    if (cop >= 0) add(subjectOf(ws, cop), 3.5);
  }
  return t;
}

/* ── Vectors and attention ────────────────────────────────────── */

const FREQ = 32; // positional "pointer" space: PE(a)·PE(b) = 1 if a = b, ≈ 0 otherwise (for |a-b| < 64)
const LEX = MAX_TOKENS; // "same word" space: one axis per distinct word, so different words are exactly orthogonal
const DIM = 2 * FREQ + LEX + 1;

function pe(pos: number, out: Float64Array, w: number) {
  const s = w / Math.sqrt(FREQ);
  for (let k = 1; k <= FREQ; k++) {
    const a = (Math.PI * k * pos) / FREQ;
    out[2 * (k - 1)] += s * Math.cos(a);
    out[2 * (k - 1) + 1] += s * Math.sin(a);
  }
}


/** Builds query and key vectors for every token (DIM numbers each). */
export function queryKey(tokens: Token[], head: Head) {
  const ws = wordInfo(tokens);
  const q = tokens.map(() => new Float64Array(DIM));
  const k = tokens.map(() => new Float64Array(DIM));
  const PUNCT_PENALTY = head === "posizione" ? -1 : -2;
  const lexAxis = new Map<string, number>();
  const lex = (norm: string, out: Float64Array, w: number) => {
    if (!lexAxis.has(norm)) lexAxis.set(norm, lexAxis.size);
    out[2 * FREQ + (lexAxis.get(norm)! % LEX)] += w;
  };

  tokens.forEach((t, i) => {
    pe(i, k[i], 1);
    k[i][DIM - 1] = t.role === "punct" ? PUNCT_PENALTY : 0;
    q[i][DIM - 1] = 1;
    const pieces = ws[t.word].pieces;

    if (head === "posizione") {
      pe(i - 1, q[i], 3); pe(i, q[i], 2); pe(i + 1, q[i], 1.5); pe(i - 2, q[i], 1);
      return;
    }
    pe(i, q[i], 1);
    for (const [j, w] of wordTargets(ws, t.word, head)) for (const p of ws[j].pieces) pe(p, q[i], w);
    if (head === "sintassi") {
      // pieces of one word stick together: continuation → first piece
      for (const p of pieces) if (p !== i) pe(p, q[i], t.cont && p === pieces[0] ? 4 : 2.5);
    }
    if (head === "riferimenti" && (t.role === "noun" || t.role === "verb")) {
      lex(t.norm, k[i], 1);
      lex(t.norm, q[i], 3);
      for (const p of pieces) pe(p, q[i], -3); // a word does not "refer" to itself
    }
  });
  return { q, k };
}

const dot = (a: Float64Array, b: Float64Array) => a.reduce((s, x, d) => s + x * b[d], 0);

/** softmax(x / T); -Infinity entries get weight 0. */
export function softmax(xs: number[], temperature = 1): number[] {
  const max = Math.max(...xs);
  const e = xs.map((x) => (x === -Infinity ? 0 : Math.exp((x - max) / temperature)));
  const sum = e.reduce((a, b) => a + b, 0);
  return e.map((x) => x / sum);
}

/** Row i = how much token i looks at each token j. Causal: j > i is masked out. */
export function attention(tokens: Token[], head: Head, temperature: number, causal: boolean): number[][] {
  const { q, k } = queryKey(tokens, head);
  return q.map((qi, i) => softmax(k.map((kj, j) => (causal && j > i ? -Infinity : dot(qi, kj))), temperature));
}

/** A token worth showing first: a pronoun, else a verb after a conjunction, else the last verb. */
export function defaultFocus(tokens: Token[]): number {
  const pron = tokens.findIndex((t) => t.role === "pron" && !t.cont);
  if (pron >= 0) return pron;
  const afterConj = tokens.findIndex((t, i) => t.role === "verb" && tokens.slice(0, i).some((x) => x.role === "conj"));
  if (afterConj >= 0) return afterConj;
  for (let i = tokens.length - 1; i >= 0; i--) if (tokens[i].role === "verb") return i;
  return 0;
}
