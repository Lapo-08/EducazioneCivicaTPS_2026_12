"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { homeImage } from "@/data/home-credits";
import { CHAPTERS } from "./data";
import { Chapter } from "./Chapter";
import { ScrollTrigger, useHomeMotion } from "./useHomeMotion";

/* ── Perceptron training, computed once ───────────────────────────
   Two classes in the plane, labels +1 / -1. Classic Rosenblatt rule:
   on a mistake, w += lr * label * x and b += lr * label. */
type State = { w: [number, number]; b: number; point: number };
const POINTS: [number, number, 1 | -1][] = [
  [0.5, 0.6, 1], [0.8, 0.15, 1], [0.3, 0.85, 1], [0.75, 0.7, 1], [0.2, 0.35, 1],
  [-0.6, -0.4, -1], [-0.2, -0.7, -1], [-0.75, 0.2, -1], [0.15, -0.35, -1], [-0.4, 0.05, -1],
];
const predict = (s: State, x: number, y: number) => (s.w[0] * x + s.w[1] * y + s.b >= 0 ? 1 : -1);
const errorsOf = (s: State) => POINTS.filter(([x, y, t]) => predict(s, x, y) !== t).length;

const STEPS: State[] = (() => {
  const lr = 0.3;
  let s: State = { w: [-0.5, 0.6], b: 0.35, point: -1 };
  const out = [s];
  for (let epoch = 0; epoch < 20 && errorsOf(s) > 0; epoch++) {
    POINTS.forEach(([x, y, t], i) => {
      if (predict(s, x, y) === t) return;
      s = { w: [s.w[0] + lr * t * x, s.w[1] + lr * t * y], b: s.b + lr * t, point: i };
      out.push(s);
    });
  }
  return out;
})();
const LAST = STEPS.length - 1;
console.assert(errorsOf(STEPS[LAST]) === 0, "perceptron demo must converge");

/** Line w·x + b = 0 as a long horizontal segment rotated and moved into place (transform only). */
function lineTransform({ w, b }: State) {
  const n2 = w[0] * w[0] + w[1] * w[1];
  const px = (-b * w[0]) / n2;
  const py = (-b * w[1]) / n2;
  let deg = (Math.atan2(-w[0], w[1]) * 180) / Math.PI;
  if (deg > 90) deg -= 180; // a line looks the same rotated by 180°, keep the shortest turn
  if (deg <= -90) deg += 180;
  return `translate(${px.toFixed(3)}px, ${py.toFixed(3)}px) rotate(${deg.toFixed(2)}deg)`;
}

function Perceptron() {
  const ref = useRef<HTMLDivElement>(null);
  // Static default is the trained model; scroll rewinds it to the start and replays the learning.
  const [step, setStep] = useState(LAST);

  useHomeMotion(ref, () => {
    const set = (p: number) => setStep(Math.min(LAST, Math.floor(p * (LAST + 1))));
    ScrollTrigger.create({
      trigger: ref.current,
      start: "top 75%",
      end: "bottom 35%",
      onUpdate: (self) => set(self.progress),
      onRefresh: (self) => set(self.progress),
    });
    return () => setStep(LAST);
  });

  const s = STEPS[step];
  const errors = errorsOf(s);

  return (
    <figure ref={ref} className="rounded-2xl border bg-ink-900/80 p-5 sm:p-6" style={{ borderColor: "var(--line)" }}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="h-card">Un perceptron che impara</h3>
        <span className="demo-badge">Simulazione semplificata</span>
      </div>
      <div className="mt-5 grid items-center gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
        <svg viewBox="-1.1 -1.1 2.2 2.2" className="aspect-square w-full max-w-sm rounded-xl bg-ink-950" role="img" aria-label={`Piano con dieci punti di due classi e la retta del perceptron. Passo ${step} di ${LAST}: ${errors} punti classificati male.`}>
          <g transform="scale(1,-1)">
            <path d="M-1.1 0H1.1M0 -1.1V1.1" stroke="rgb(148 163 255 / 0.15)" strokeWidth="0.01" />
            <g style={{ transform: lineTransform(s), transition: "transform 450ms var(--ease-out-quart)" }}>
              <line x1="-3" y1="0" x2="3" y2="0" stroke="var(--color-electric-soft)" strokeWidth="0.022" />
            </g>
            {POINTS.map(([x, y, t], i) => {
              const ok = predict(s, x, y) === t;
              const color = t === 1 ? "var(--color-cyan)" : "var(--color-violet)";
              return (
                <g key={i}>
                  {i === s.point && <circle cx={x} cy={y} r="0.13" fill="none" stroke="var(--color-fg)" strokeWidth="0.015" />}
                  <circle cx={x} cy={y} r="0.06" fill={ok ? color : "transparent"} stroke={ok ? color : "var(--color-signal-bad)"} strokeWidth="0.022" />
                </g>
              );
            })}
          </g>
        </svg>
        <div className="space-y-4">
          <dl className="grid grid-cols-3 gap-2 font-mono text-base">
            {[
              ["w₁", s.w[0]],
              ["w₂", s.w[1]],
              ["b", s.b],
            ].map(([k, v]) => (
              <div key={k as string} className="rounded-lg border px-2 py-2 text-center" style={{ borderColor: "var(--line)" }}>
                <dt className="text-fg-dim">{k}</dt>
                <dd className="text-fg tabular-nums">{(v as number).toFixed(2)}</dd>
              </div>
            ))}
          </dl>
          <p className="text-base text-fg-muted">
            Correzione {step} di {LAST}:{" "}
            <strong className={errors ? "text-signal-bad" : "text-signal-ok"}>
              {errors ? `${errors} ${errors === 1 ? "errore" : "errori"}` : "nessun errore"}
            </strong>
          </p>
          <p className="text-base text-fg-muted">
            Quando un punto (cerchiato) è dalla parte sbagliata della retta, i pesi si correggono un poco verso la risposta giusta. Dopo poche correzioni la retta separa le due classi.
          </p>
        </div>
      </div>
      <figcaption className="sr-only">Dimostrazione semplificata della regola di apprendimento del Perceptron di Rosenblatt (1958).</figcaption>
    </figure>
  );
}

export function BirthSection() {
  const img = homeImage("mccarthy");
  return (
    <Chapter data={CHAPTERS["nascita-ai"]}>
      <figure className="flex items-start gap-4 sm:gap-6">
        <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="160px" className="aspect-[4/5] w-28 shrink-0 rounded-xl object-cover sm:w-40" />
        <figcaption className="text-base text-fg-muted">
          <strong className="text-fg">John McCarthy</strong> (1927–2011) organizzò il seminario di Dartmouth e inventò il linguaggio LISP, usato per decenni nella
          ricerca sull&apos;AI. Questa foto è del 2006, mezzo secolo dopo.
        </figcaption>
      </figure>
      <Perceptron />
    </Chapter>
  );
}
