// Self-checking test for the lab ML modules. No test framework needed.
// Run from site/:  node --experimental-strip-types scripts/test-ml.mjs
// (Node >= 22.6; on Node >= 23.6 the flag is already the default.)
import assert from "node:assert/strict";
import {
  accuracy, createModel, generateDataset, lossAndGrad, mulberry32, trainStep,
} from "../src/components/lab/ml/classifier.ts";
import { ACTIVATIONS, FRUIT_NET, forward, softmax } from "../src/components/lab/ml/feedforward.ts";

let failed = 0;
function check(name, fn) {
  try {
    const info = fn();
    console.log(`ok   ${name}${info ? `  (${info})` : ""}`);
  } catch (e) {
    failed++;
    console.log(`FAIL ${name}\n     ${e.message}`);
  }
}

const LR = 0.3; // same default learning rate as the page

function train(kind, dataset, seed, epochs) {
  const pts = generateDataset(dataset, mulberry32(seed));
  const m = createModel(kind, mulberry32(seed + 1000));
  const first = lossAndGrad(m, pts);
  let last = first;
  for (let e = 0; e < epochs; e++) last = trainStep(m, pts, LR);
  return { acc: accuracy(m, pts), first, last };
}

check("gradiente analitico = gradiente numerico (logistica e rete)", () => {
  let worst = 0;
  for (const kind of ["linear", "mlp"]) {
    const pts = generateDataset("xor", mulberry32(7), 30);
    const m = createModel(kind, mulberry32(8));
    if (kind === "linear") m.p.set([0.3, -0.7, 0.1]);
    const g = new Float64Array(m.p.length);
    lossAndGrad(m, pts, g);
    const eps = 1e-5;
    for (let i = 0; i < m.p.length; i++) {
      const v = m.p[i];
      m.p[i] = v + eps; const lp = lossAndGrad(m, pts);
      m.p[i] = v - eps; const lm = lossAndGrad(m, pts);
      m.p[i] = v;
      const num = (lp - lm) / (2 * eps);
      worst = Math.max(worst, Math.abs(num - g[i]));
    }
  }
  assert.ok(worst < 1e-7, `max diff ${worst}`);
  return `max diff ${worst.toExponential(1)}`;
});

check("logistica > 95% su dati separabili", () => {
  const accs = [1, 2, 3, 4, 5].map((s) => train("linear", "separable", s, 500).acc);
  assert.ok(Math.min(...accs) > 0.95, `acc ${accs}`);
  return `min ${(Math.min(...accs) * 100).toFixed(1)}%`;
});

check("rete neurale > 95% su XOR", () => {
  const runs = [1, 2, 3, 4, 5, 6, 7, 8].map((s) => train("mlp", "xor", s, 2000));
  assert.ok(Math.min(...runs.map((r) => r.acc)) > 0.95, `acc ${runs.map((r) => r.acc)}`);
  assert.ok(runs.every((r) => r.last < r.first), "la loss deve scendere");
  return `min ${(Math.min(...runs.map((r) => r.acc)) * 100).toFixed(1)}%`;
});

check("rete neurale > 95% sul cerchio", () => {
  const accs = [1, 2, 3].map((s) => train("mlp", "circle", s, 3000).acc);
  assert.ok(Math.min(...accs) > 0.95, `acc ${accs}`);
  return `min ${(Math.min(...accs) * 100).toFixed(1)}%`;
});

check("logistica NON risolve XOR né cerchio (Minsky-Papert)", () => {
  const xor = train("linear", "xor", 1, 3000).acc;
  const circle = train("linear", "circle", 1, 3000).acc;
  assert.ok(xor < 0.85 && circle < 0.85, `xor ${xor}, cerchio ${circle}`);
  return `XOR ${(xor * 100).toFixed(0)}%, cerchio ${(circle * 100).toFixed(0)}%`;
});

check("forward pass calcolato a mano", () => {
  // 2 -> 1 (sigmoid) -> 2 (softmax)
  const net = [{ W: [[1, -2]], b: [0.5] }, { W: [[2], [-1]], b: [0, 1] }];
  const { z, a } = forward(net, [0.3, 0.4], "sigmoid");
  const z1 = 1 * 0.3 - 2 * 0.4 + 0.5; // 0
  assert.ok(Math.abs(z[0][0] - z1) < 1e-12);
  assert.ok(Math.abs(a[1][0] - 0.5) < 1e-12);
  const o = [2 * 0.5, -1 * 0.5 + 1]; // [1, 0.5]
  const e = [Math.exp(1), Math.exp(0.5)];
  assert.ok(Math.abs(a[2][0] - e[0] / (e[0] + e[1])) < 1e-12);
  assert.deepEqual(z[1], o);
  assert.ok(Math.abs(softmax([1000, 1000])[0] - 0.5) < 1e-12, "softmax stabile");
  assert.equal(ACTIVATIONS.relu(-3), 0);
});

check("rete del frutto: maturo vs acerbo con ogni attivazione", () => {
  for (const act of ["sigmoid", "relu", "tanh"]) {
    const ripe = forward(FRUIT_NET, [0.9, 0.85, 0.8], act).a[3];
    const unripe = forward(FRUIT_NET, [0.1, 0.1, 0.1], act).a[3];
    assert.ok(ripe[0] > 0.9 && unripe[1] > 0.8, `${act}: ${ripe} / ${unripe}`);
  }
});

console.log(failed ? `\n${failed} test falliti` : "\nTutti i test superati");
process.exit(failed ? 1 : 0);
