/**
 * Didactic next-token prediction: a word-level trigram model with backoff to
 * bigrams and unigrams (absolute discounting + add-k smoothing).
 * Pure TypeScript, no React, no runtime imports, so node can test it directly.
 */

export type Level = "trigramma" | "bigramma" | "unigramma";
export type Candidate = { token: string; p: number; raw: number };
export type Distribution = { probs: Float64Array; level: Level; context: string[] };

export type Model = {
  vocab: string[];
  index: Map<string, number>;
  uni: Float64Array; // smoothed unigram probabilities
  bi: Map<string, Map<string, number>>; // "a" -> next -> count
  tri: Map<string, Map<string, number>>; // "a b" -> next -> count
  surface: Map<string, string>; // lowercase token -> how it is usually written ("turing" -> "Turing")
};

const D = 0.5; // absolute discount moved from seen to unseen continuations
const K = 0.5; // add-k for unigrams: every known word keeps a little probability
export const START = "."; // a sentence boundary is the context of an empty prompt

const TOKEN_RE = /[\p{L}\p{N}]+'?|[.,;:!?]/gu;

export function tokenize(text: string): string[] {
  return (text.replace(/’/g, "'").match(TOKEN_RE) ?? []).map((t) => t.toLowerCase());
}

export const isPunct = (t: string) => /^[.,;:!?]$/.test(t);

/** Joins tokens back into text: no space before punctuation or after an apostrophe. */
export function detokenize(tokens: string[]): string {
  return tokens.reduce((s, t, i) => (i === 0 || isPunct(t) || s.endsWith("'") ? s + t : s + " " + t), "");
}

function bump(map: Map<string, Map<string, number>>, ctx: string, next: string) {
  const row = map.get(ctx) ?? new Map<string, number>();
  row.set(next, (row.get(next) ?? 0) + 1);
  map.set(ctx, row);
}

export function train(sentences: string[]): Model {
  const stream: string[] = [START];
  const surface = new Map<string, string>();
  for (const s of sentences) {
    const raw = s.replace(/’/g, "'").match(TOKEN_RE) ?? [];
    raw.forEach((r, i) => {
      if (i > 0 || /^\p{Lu}{2,}|^\p{Lu}\p{Ll}*\p{Lu}/u.test(r)) surface.set(r.toLowerCase(), r); // keep "Turing", "GPT"
    });
    const toks = raw.map((r) => r.toLowerCase());
    if (!isPunct(toks.at(-1) ?? ".")) toks.push(".");
    stream.push(...toks);
  }
  const vocab = [...new Set(stream)];
  const index = new Map(vocab.map((w, i) => [w, i]));
  const counts = new Float64Array(vocab.length);
  const bi = new Map<string, Map<string, number>>();
  const tri = new Map<string, Map<string, number>>();
  stream.forEach((w, i) => {
    counts[index.get(w)!]++;
    if (i >= 1) bump(bi, stream[i - 1], w);
    if (i >= 2) bump(tri, stream[i - 2] + " " + stream[i - 1], w);
  });
  const total = stream.length + K * vocab.length;
  const uni = counts.map((c) => (c + K) / total);
  return { vocab, index, uni, bi, tri, surface };
}

/** Seen continuations keep (count - D) / total; the freed mass goes to the lower-order model. */
function backoff(m: Model, row: Map<string, number>, lower: Float64Array): Float64Array {
  let total = 0;
  for (const c of row.values()) total += c;
  let unseenLower = 0;
  m.vocab.forEach((w, i) => { if (!row.has(w)) unseenLower += lower[i]; });
  const alpha = unseenLower > 0 ? (D * row.size) / total : 0;
  const seenTotal = unseenLower > 0 ? total : total - D * row.size;
  return Float64Array.from(m.vocab, (w, i) =>
    row.has(w) ? (row.get(w)! - D) / seenTotal : (alpha * lower[i]) / unseenLower,
  );
}

/** Probability of every vocabulary token coming next, and which context length was usable. */
export function nextDistribution(m: Model, history: string[]): Distribution {
  const h = [START, ...history];
  const a = h.length >= 2 ? h[h.length - 2] : undefined;
  const b = h[h.length - 1];
  const biRow = m.bi.get(b);
  if (!biRow) return { probs: m.uni, level: "unigramma", context: [] };
  const biProbs = backoff(m, biRow, m.uni);
  if (a === undefined) return { probs: biProbs, level: "bigramma", context: [b] };
  const triRow = m.tri.get(a + " " + b);
  if (!triRow) return { probs: biProbs, level: "bigramma", context: [b] };
  return { probs: backoff(m, triRow, biProbs), level: "trigramma", context: [a, b] };
}

/** Temperature (p^(1/T), renormalized) then top-k. Sorted by probability; ties keep vocabulary order. */
export function candidates(m: Model, probs: Float64Array, temperature: number, topK: number): Candidate[] {
  let maxLog = -Infinity;
  const logs = Array.from(probs, (p) => { const l = Math.log(p); if (l > maxLog) maxLog = l; return l; });
  const order = logs.map((_, i) => i).sort((x, y) => logs[y] - logs[x] || x - y).slice(0, Math.max(1, topK));
  const scaled = order.map((i) => Math.exp((logs[i] - maxLog) / temperature));
  const sum = scaled.reduce((s, x) => s + x, 0);
  return order.map((i, n) => ({ token: m.vocab[i], p: scaled[n] / sum, raw: probs[i] }));
}

/** Picks a candidate with probability p, using r in [0, 1). */
export function sample(cands: Candidate[], r: number): Candidate {
  let acc = 0;
  for (const c of cands) {
    acc += c.p;
    if (r < acc) return c;
  }
  return cands[cands.length - 1];
}

/** How the token is shown: original casing from the corpus, capital letter after a full stop. */
export function display(m: Model, token: string, prev: string | undefined): string {
  const s = m.surface.get(token) ?? token;
  return prev === undefined || /^[.!?]$/.test(prev) ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}
