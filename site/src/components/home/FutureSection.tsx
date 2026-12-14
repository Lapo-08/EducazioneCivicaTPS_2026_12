"use client";

import Link from "next/link";
import { useRef } from "react";
import { ERAS, eraHref } from "@/data/site";
import { FUTURE_QUESTIONS, FUTURE_THEMES } from "./data";
import { NeuralCanvas } from "./NeuralCanvas";
import { gsap, useHomeMotion } from "./useHomeMotion";

export function FutureSection() {
  const ref = useRef<HTMLElement>(null);
  const era = ERAS.find((e) => e.slug === "futuro")!;

  // Each open question brightens as it reaches the reading line; nothing moves.
  useHomeMotion(ref, () => {
    gsap.utils.toArray<HTMLElement>(".fq").forEach((el) => {
      gsap.fromTo(el, { opacity: 0.3 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "top 55%", scrub: true } });
    });
  });

  return (
    <section ref={ref} id="futuro" aria-labelledby="futuro-t" className="relative isolate overflow-hidden py-28 sm:py-40">
      {/* Canvas only as tall as one screen: a full-height backing store would cost tens of MB at DPR 2. */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[100svh]">
        <NeuralCanvas intensity={0.6} />
      </div>
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[100svh]" style={{ background: "linear-gradient(180deg, rgb(4 6 13 / 0.7), rgb(4 6 13 / 0.8) 50%, var(--color-ink-950))" }} />

      <div className="wrap">
        <p className="flex items-baseline gap-3 font-mono text-sm text-fg-dim">
          <span>Capitolo {era.num}</span>
          <span className="text-cyan">{era.period}</span>
        </p>
        <h2 id="futuro-t" className="h-display mt-5 max-w-[16ch]">
          Il futuro è una serie di domande aperte
        </h2>
        <p className="lead mt-8 max-w-[62ch]">
          Nessuno sa con certezza dove porterà questa tecnologia. Sappiamo però quali sono le direzioni di ricerca e quali scelte dovremo fare, come persone e come società.
        </p>

        <dl className="mt-16 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {FUTURE_THEMES.map((t) => (
            <div key={t.title} className="border-t pt-4" style={{ borderColor: "var(--line-strong)" }}>
              <dt className="h-card">{t.title}</dt>
              <dd className="mt-2 text-base text-fg-muted">{t.text}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-24 space-y-10 sm:space-y-14" aria-label="Domande aperte">
          {FUTURE_QUESTIONS.map((q) => (
            <li key={q} className="fq serif-accent max-w-[26ch] text-balance text-3xl leading-tight text-fg sm:text-5xl">
              {q}
            </li>
          ))}
        </ul>

        <Link href={eraHref("futuro")} className="btn btn-ghost mt-20">
          Approfondisci: {era.title}
        </Link>
      </div>
    </section>
  );
}
