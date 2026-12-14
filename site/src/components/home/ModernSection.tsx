"use client";

import { useRef } from "react";
import { AGENT_TRACE, CHAPTERS, MODALITIES } from "./data";
import { Chapter } from "./Chapter";
import { gsap, useHomeMotion } from "./useHomeMotion";

export function ModernSection() {
  const ref = useRef<HTMLDivElement>(null);

  // The agent works through its plan: each step appears, then its marker turns from pending to done.
  useHomeMotion(ref, () => {
    const steps = gsap.utils.toArray<HTMLElement>(".ag-step");
    const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 70%", once: true }, defaults: { ease: "power2.out" } });
    tl.from(".mod-chip", { autoAlpha: 0, y: 6, duration: 0.4, stagger: 0.06 });
    gsap.set(steps, { autoAlpha: 0, y: 8 });
    gsap.set(".ag-done", { scale: 0.4, opacity: 0, transformOrigin: "50% 50%" });
    steps.forEach((el) => {
      tl.to(el, { autoAlpha: 1, y: 0, duration: 0.35 }, "+=0.15").to(el.querySelector(".ag-done"), { scale: 1, opacity: 1, duration: 0.25, ease: "back.out(1.6)" }, "+=0.35");
    });
  });

  return (
    <Chapter data={CHAPTERS["ai-moderna"]}>
      <div ref={ref} className="space-y-6">
        <div>
          <h3 className="h-card">Un solo modello, molti sensi</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {MODALITIES.map((m) => (
              <li key={m} className="mod-chip rounded-full border px-4 py-2 text-base text-fg" style={{ borderColor: "var(--line-strong)" }}>
                {m}
              </li>
            ))}
          </ul>
        </div>

        <figure className="rounded-2xl border bg-ink-950 p-5 sm:p-6" style={{ borderColor: "var(--line)" }}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="h-card">Un agente al lavoro</h3>
            <span className="demo-badge">Esempio illustrativo</span>
          </div>
          <ol className="mt-5 space-y-3">
            {AGENT_TRACE.map((s) => (
              <li key={s.kind} className="ag-step grid grid-cols-[1.25rem_6.5rem_1fr] items-baseline gap-3 text-base max-sm:grid-cols-[1.25rem_1fr]">
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden className="translate-y-0.5">
                  <circle cx="7" cy="7" r="6" fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.5" />
                  <circle className="ag-done" cx="7" cy="7" r="6" fill="var(--color-signal-ok)" />
                </svg>
                <span className="font-mono text-cyan">{s.kind}</span>
                <span className="text-fg-muted max-sm:col-start-2">{s.text}</span>
              </li>
            ))}
          </ol>
          <figcaption className="mt-5 text-base text-fg-muted">
            Un modello di ragionamento pianifica, chiama strumenti esterni, controlla i risultati e solo alla fine risponde. Ogni passo può sbagliare: per questo conta poter verificare le fonti.
          </figcaption>
        </figure>
      </div>
    </Chapter>
  );
}
