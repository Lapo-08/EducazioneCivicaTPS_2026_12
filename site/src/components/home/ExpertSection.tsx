"use client";

import { useRef } from "react";
import { CHAPTERS, EXPERT_RULES } from "./data";
import { Chapter } from "./Chapter";
import { gsap, useHomeMotion } from "./useHomeMotion";

export function ExpertSection() {
  const ref = useRef<HTMLDivElement>(null);

  // The engine scans its rules for two cases: the first matches, the second falls through every rule.
  useHomeMotion(ref, () => {
    const scans = gsap.utils.toArray<HTMLElement>(".rule-scan");
    gsap.set([".case-1", ".result-1", ".case-2", ".result-2", ".rule-hit"], { autoAlpha: 0 });
    gsap.set(".case-1, .case-2", { y: 10 });
    const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 70%", once: true }, defaults: { ease: "power2.out" } });
    tl.to(".case-1", { autoAlpha: 1, y: 0, duration: 0.5 })
      .to(scans[0], { autoAlpha: 1, duration: 0.15 })
      .to(".rule-hit", { autoAlpha: 1, duration: 0.3 })
      .to(".result-1", { autoAlpha: 1, duration: 0.4 }, "<0.1")
      .to([scans[0], ".rule-hit"], { autoAlpha: 0, duration: 0.3 }, "+=0.8")
      .to(".case-2", { autoAlpha: 1, y: 0, duration: 0.5 });
    scans.forEach((el) => tl.to(el, { autoAlpha: 1, duration: 0.15 }).to(el, { autoAlpha: 0, duration: 0.25 }));
    tl.to(".result-2", { autoAlpha: 1, duration: 0.5 });
  });

  return (
    <Chapter data={CHAPTERS["sistemi-esperti"]}>
      <figure ref={ref} className="rounded-2xl border bg-ink-900/80 p-5 sm:p-6" style={{ borderColor: "var(--line)" }}>
        <h3 className="h-card">Un motore di regole, in miniatura</h3>
        <p className="mt-1 text-base text-fg-dim">Regole di esempio, ispirate ai sistemi medici degli anni &apos;70. Non sono indicazioni cliniche.</p>

        <ol className="mt-5 space-y-2 font-mono text-base">
          {EXPERT_RULES.map((r, i) => (
            <li key={r.cond} className="relative overflow-hidden rounded-lg border px-4 py-3" style={{ borderColor: "var(--line)" }}>
              <span aria-hidden className="rule-scan invisible absolute inset-0 bg-electric/10 opacity-0" />
              {i === 0 && <span aria-hidden className="rule-hit absolute inset-0 border-l-2 border-signal-ok bg-signal-ok/10" />}
              <span className="relative block text-fg">{r.cond}</span>
              <span className="relative block text-fg-muted">{r.then}</span>
            </li>
          ))}
        </ol>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-ink-850 p-4">
            <p className="case-1 text-base text-fg">Caso A: febbre a 39, rigidità nucale.</p>
            <p className="result-1 mt-2 text-base text-signal-ok">Scatta la regola 1: il sistema risponde.</p>
          </div>
          <div className="rounded-lg bg-ink-850 p-4">
            <p className="case-2 text-base text-fg">Caso B: tosse da tre settimane, stanchezza.</p>
            <p className="result-2 mt-2 text-base text-signal-warn">Nessuna regola applicabile: il sistema non sa cosa dire.</p>
          </div>
        </div>
        <figcaption className="mt-5 text-base text-fg-muted">
          Ogni situazione non prevista va scritta a mano da un esperto. Con migliaia di regole, aggiornarle e farle andare d&apos;accordo diventa costosissimo: è uno dei motivi dei due inverni dell&apos;AI.
        </figcaption>
      </figure>
    </Chapter>
  );
}
