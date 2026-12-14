/**
 * Two tiny binary classifiers trained with full-batch gradient descent on
 * binary cross-entropy. Pure math, no React, no imports (Node can run it
 * directly with --experimental-strip-types, see scripts/test-ml.mjs).
 *
 * Points live in [-1, 1] x [-1, 1]. Label 0 = class A, 1 = class B.
 * The model outputs p = P(class B | x, y) = sigmoid(logit).
 *
 * Parameters sit in one flat Float64Array so gradients have the same shape:
 *  - linear (logistic regression): [w1, w2, b]
 *  - mlp (2 -> 8 tanh -> 1 sigmoid): [W1 (8x2, row-major), b1 (8), W2 (8), b2]
 */

export type Label = 0 | 1;
export type Point = { x: number; y: number; label: Label };
export type ModelKind = "linear" | "mlp";
export type Model = { kind: ModelKind; p: Float64Array };
export type DatasetKind = "separable" | "circle" | "xor" | "random";

export const HIDDEN = 8;
const B1 = HIDDEN * 2;
const W2 = B1 + HIDDEN;
const B2 = W2 + HIDDEN;
const MLP_SIZE = B2 + 1;

/** Small seeded PRNG so datasets and initial weights are reproducible in tests. */
export function mulberry32(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function createModel(kind: ModelKind, rand: () => number = Math.random): Model {
  if (kind === "linear") return { kind, p: new Float64Array(3) };
  // Random init breaks the symmetry between hidden neurons (Xavier-like ranges).
  const p = new Float64Array(MLP_SIZE);
  const u = (lim: number) => (rand() * 2 - 1) * lim;
  for (let i = 0; i < B1; i++) p[i] = u(1);
  for (let i = B1; i < W2; i++) p[i] = u(0.5);
  for (let i = W2; i < B2; i++) p[i] = u(0.8);
  return { kind, p };
}

const sigmoid = (z: number) => 1 / (1 + Math.exp(-z));
/** log(1 + e^z) without overflow. */
const softplus = (z: number) => (z > 0 ? z + Math.log1p(Math.exp(-z)) : Math.log1p(Math.exp(z)));

/** Logit of class B. If `h` is given, the hidden activations are written into it. */
export function logit(m: Model, x: number, y: number, h?: Float64Array): number {
  const p = m.p;
  if (m.kind === "linear") return p[0] * x + p[1] * y + p[2];
  let z = p[B2];
  for (let j = 0; j < HIDDEN; j++) {
    const hj = Math.tanh(p[2 * j] * x + p[2 * j + 1] * y + p[B1 + j]);
    if (h) h[j] = hj;
    z += p[W2 + j] * hj;
  }
  return z;
}

export const predict = (m: Model, x: number, y: number) => sigmoid(logit(m, x, y));

/**
 * Mean binary cross-entropy over the points; if `grad` is given it receives dLoss/dp.
 * BCE in logit form: softplus(z) - y*z, whose derivative is sigmoid(z) - y.
 */
export function lossAndGrad(m: Model, pts: Point[], grad?: Float64Array): number {
  const n = pts.length;
  if (grad) grad.fill(0);
  if (n === 0) return 0;
  const p = m.p;
  const h = new Float64Array(HIDDEN);
  let loss = 0;
  for (const pt of pts) {
    const z = logit(m, pt.x, pt.y, h);
    loss += softplus(z) - pt.label * z;
    if (!grad) continue;
    const dz = (sigmoid(z) - pt.label) / n;
    if (m.kind === "linear") {
      grad[0] += dz * pt.x;
      grad[1] += dz * pt.y;
      grad[2] += dz;
      continue;
    }
    grad[B2] += dz;
    for (let j = 0; j < HIDDEN; j++) {
      grad[W2 + j] += dz * h[j];
      // Backprop through tanh: d tanh(u)/du = 1 - tanh(u)^2.
      const du = dz * p[W2 + j] * (1 - h[j] * h[j]);
      grad[2 * j] += du * pt.x;
      grad[2 * j + 1] += du * pt.y;
      grad[B1 + j] += du;
    }
  }
  return loss / n;
}

/** One epoch = one gradient descent step on the whole dataset. Returns the loss before the step. */
export function trainStep(m: Model, pts: Point[], lr: number, grad: Float64Array = new Float64Array(m.p.length)): number {
  const loss = lossAndGrad(m, pts, grad);
  for (let i = 0; i < m.p.length; i++) m.p[i] -= lr * grad[i];
  return loss;
}

export function accuracy(m: Model, pts: Point[]): number {
  if (pts.length === 0) return 0;
  let ok = 0;
  for (const pt of pts) if ((logit(m, pt.x, pt.y) > 0 ? 1 : 0) === pt.label) ok++;
  return ok / pts.length;
}

/** Example datasets. A small gap around the true boundary keeps the classes clearly separated. */
export function generateDataset(kind: DatasetKind, rand: () => number = Math.random, n = 120): Point[] {
  const pts: Point[] = [];
  const u = () => rand() * 1.8 - 0.9;
  while (pts.length < n) {
    const x = u();
    const y = u();
    let label: Label;
    if (kind === "separable") {
      const d = 0.6 * x + 0.8 * y + 0.1; // distance from the line (unit normal)
      if (Math.abs(d) < 0.12) continue;
      label = d > 0 ? 1 : 0;
    } else if (kind === "circle") {
      const r = Math.hypot(x, y);
      if (r > 0.45 && r < 0.62) continue;
      label = r < 0.5 ? 1 : 0;
    } else if (kind === "xor") {
      if (Math.abs(x) < 0.1 || Math.abs(y) < 0.1) continue;
      label = x * y > 0 ? 0 : 1;
    } else {
      label = rand() < 0.5 ? 0 : 1;
    }
    pts.push({ x, y, label });
  }
  return pts;
}
