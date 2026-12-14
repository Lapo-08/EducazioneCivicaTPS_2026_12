"use client";

import { useRef } from "react";
import { CHAPTERS } from "./data";
import { Chapter } from "./Chapter";
import { gsap, useHomeMotion } from "./useHomeMotion";

/** 12 labelled training examples: spam (violet) sits low-left, legit mail (cyan) high-right. */
const TRAIN = Array.from({ length: 12 }, (_, i) => {
  const col = i % 3;
  const row = Math.floor(i / 3);
  const spam = col + (3 - row) * 0.9 < 2.4;
  return { x: 50 + col * 42 + (row % 2) * 12, y: 50 + row * 46, spam };
});
const BOX = { x: 240, y: 50, w: 130, h: 140 };
const CENTER = { x: BOX.x + BOX.w / 2, y: BOX.y + BOX.h / 2 };
const NEW_START = { x: 90, y: 225 };
const NEW_END = { x: 525, y: 120 };

export function MachineLearningSection() {
  const ref = useRef<HTMLElement>(null);

  // Training examples flow into the model, the learned boundary appears, then a new example
  // goes in unlabelled and comes out with a prediction. Loops only while on screen.
  useHomeMotion(ref, () => {
    const tl = gsap.timeline({
      repeat: -1,
      repeatDelay: 1.6,
      defaults: { ease: "power2.inOut" },
      scrollTrigger: { trigger: ref.current, start: "top 85%", end: "bottom 15%", toggleActions: "play pause resume pause" },
    });
    tl.set(".ml-new", { x: NEW_START.x - NEW_END.x, y: NEW_START.y - NEW_END.y })
      .set(".ml-new-known", { autoAlpha: 0 })
      .set(".ml-new-unknown, .ml-train", { autoAlpha: 1 })
      .set(".ml-boundary, .ml-output", { autoAlpha: 0 })
      .fromTo(
        ".ml-train",
        { x: 0, y: 0 },
        {
          x: (i: number) => CENTER.x - TRAIN[i].x,
          y: (i: number) => CENTER.y - TRAIN[i].y,
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.07,
        },
      )
      .fromTo(".ml-glow", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, yoyo: true, repeat: 1 }, "-=0.4")
      .to(".ml-boundary", { autoAlpha: 1, duration: 0.6 })
      .to(".ml-new", { x: CENTER.x - NEW_END.x, y: CENTER.y - NEW_END.y, duration: 1 }, "+=0.3")
      .to(".ml-new-unknown", { autoAlpha: 0, duration: 0.2 })
      .to(".ml-new-known", { autoAlpha: 1, duration: 0.2 }, "<")
      .to(".ml-new", { x: 0, y: 0, duration: 0.8, ease: "power3.out" })
      .to(".ml-output", { autoAlpha: 1, duration: 0.4 }, "-=0.2")
      .to(".ml-train", { x: 0, y: 0, duration: 0.01 }, "+=2")
      .to(".ml-train", { autoAlpha: 1, duration: 0.5, stagger: 0.03 });
  });

  return (
    <Chapter data={CHAPTERS["machine-learning"]}>
      <figure ref={ref} className="rounded-2xl border bg-ink-900/80 p-5 sm:p-6" style={{ borderColor: "var(--line)" }}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="h-card">Imparare dagli esempi</h3>
          <span className="demo-badge">Schema illustrativo</span>
        </div>
        <svg viewBox="0 0 600 260" className="mt-5 w-full" role="img" aria-label="Dodici email già etichettate entrano nel modello, che impara una linea di separazione. Poi una nuova email senza etichetta entra nel modello ed esce classificata come non spam.">
          <defs>
            <marker id="ml-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 10 5 0 10z" fill="rgb(148 163 255 / 0.4)" />
            </marker>
          </defs>
          <path d={`M175 120H${BOX.x - 12}M${BOX.x + BOX.w + 12} 120H480`} stroke="rgb(148 163 255 / 0.3)" strokeWidth="2" strokeDasharray="4 6" markerEnd="url(#ml-arrow)" />
          <rect x={BOX.x} y={BOX.y} width={BOX.w} height={BOX.h} rx="16" fill="var(--color-ink-800)" stroke="rgb(148 163 255 / 0.3)" strokeWidth="1.5" />
          <rect className="ml-glow invisible opacity-0" x={BOX.x - 4} y={BOX.y - 4} width={BOX.w + 8} height={BOX.h + 8} rx="19" fill="none" stroke="var(--color-electric)" strokeWidth="3" />
          {/* What the model learned: a boundary between the two groups. */}
          <g className="ml-boundary">
            <path d={`M${BOX.x + 20} ${BOX.y + 20}L${BOX.x + BOX.w - 20} ${BOX.y + BOX.h - 20}`} stroke="var(--color-electric-soft)" strokeWidth="2.5" />
            <circle cx={BOX.x + 88} cy={BOX.y + 40} r="6" fill="var(--color-cyan)" />
            <circle cx={BOX.x + 104} cy={BOX.y + 62} r="6" fill="var(--color-cyan)" />
            <circle cx={BOX.x + 28} cy={BOX.y + 92} r="6" fill="var(--color-violet)" />
            <circle cx={BOX.x + 46} cy={BOX.y + 114} r="6" fill="var(--color-violet)" />
          </g>
          {TRAIN.map((p, i) => (
            <circle key={i} className="ml-train" cx={p.x} cy={p.y} r="9" fill={p.spam ? "var(--color-violet)" : "var(--color-cyan)"} />
          ))}
          <g className="ml-new">
            <circle className="ml-new-unknown invisible opacity-0" cx={NEW_END.x} cy={NEW_END.y} r="13" fill="none" stroke="var(--color-fg-muted)" strokeWidth="2.5" strokeDasharray="4 4" />
            <circle className="ml-new-known" cx={NEW_END.x} cy={NEW_END.y} r="13" fill="var(--color-cyan)" />
          </g>
        </svg>
        <div className="mt-3 grid grid-cols-3 gap-3 text-center text-base">
          <p className="text-fg-muted">Esempi etichettati</p>
          <p className="text-fg-muted">Modello</p>
          <p className="ml-output text-fg">
            Nuova email: <span className="text-cyan">non spam</span>
          </p>
        </div>
        <figcaption className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-base text-fg-muted">
          <span className="flex items-center gap-2">
            <span aria-hidden className="size-3 rounded-full bg-cyan" /> email normale
          </span>
          <span className="flex items-center gap-2">
            <span aria-hidden className="size-3 rounded-full bg-violet" /> spam
          </span>
          <span>Nessuno scrive la regola: il modello la ricava dagli esempi.</span>
        </figcaption>
      </figure>
    </Chapter>
  );
}
