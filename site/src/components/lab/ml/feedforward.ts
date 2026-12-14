/**
 * Forward pass of a small fully connected network. Pure math, no React.
 * Hidden layers use the chosen activation; the output layer uses softmax,
 * so the outputs read as probabilities that sum to 1.
 * Kept free of imports so Node can run it directly with --experimental-strip-types.
 */

export type Activation = "sigmoid" | "relu" | "tanh";

/** W[j][i] = weight from neuron i of the previous layer to neuron j of this layer. */
export type Layer = { W: number[][]; b: number[] };

export const ACTIVATIONS: Record<Activation, (z: number) => number> = {
  sigmoid: (z) => 1 / (1 + Math.exp(-z)),
  relu: (z) => Math.max(0, z),
  tanh: (z) => Math.tanh(z),
};

export function softmax(z: number[]): number[] {
  const m = Math.max(...z);
  const e = z.map((v) => Math.exp(v - m));
  const s = e.reduce((a, b) => a + b, 0);
  return e.map((v) => v / s);
}

/** Returns pre-activations z (one array per layer) and activations a (a[0] is the input). */
export function forward(layers: Layer[], input: number[], act: Activation): { z: number[][]; a: number[][] } {
  const f = ACTIVATIONS[act];
  const z: number[][] = [];
  const a: number[][] = [input];
  layers.forEach((layer, l) => {
    const prev = a[l];
    const zl = layer.W.map((row, j) => row.reduce((s, w, i) => s + w * prev[i], layer.b[j]));
    z.push(zl);
    a.push(l === layers.length - 1 ? softmax(zl) : zl.map(f));
  });
  return { z, a };
}

/** Random weights and biases in [-2, 2], rounded to 0.1 so they stay readable. */
export function randomLayers(sizes: number[], rand: () => number = Math.random): Layer[] {
  const r = () => Math.round((rand() * 4 - 2) * 10) / 10;
  return sizes.slice(1).map((n, l) => ({
    W: Array.from({ length: n }, () => Array.from({ length: sizes[l] }, r)),
    b: Array.from({ length: n }, r),
  }));
}

/** Layer sizes of the fruit network: 3 inputs, 4 and 3 hidden neurons, 2 outputs. */
export const FRUIT_SIZES = [3, 4, 3, 2];
export const FRUIT_INPUTS = ["Colore", "Morbidezza", "Profumo"];
export const FRUIT_OUTPUTS = ["Maturo", "Acerbo"];

/**
 * Hand-picked weights (not trained): neurons that react to "ripe" signals
 * (colour, softness, smell) and one that reacts to "unripe" signals.
 */
export const FRUIT_NET: Layer[] = [
  {
    W: [
      [2.0, 1.5, 0.3],
      [0.4, 0.3, 2.2],
      [-2.0, -1.6, -0.8],
      [1.0, 1.0, 1.0],
    ],
    b: [-1.8, -1.2, 1.6, -1.5],
  },
  {
    W: [
      [1.8, 1.2, -1.5, 0.8],
      [-1.2, -0.8, 2.0, -0.6],
      [0.9, 1.4, -0.7, 1.1],
    ],
    b: [-0.6, 0.2, -0.8],
  },
  {
    W: [
      [2.0, -1.8, 1.4],
      [-1.6, 2.0, -1.0],
    ],
    b: [-0.5, 0.5],
  },
];
