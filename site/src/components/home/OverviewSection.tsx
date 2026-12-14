import Link from "next/link";
import { ERAS, LAB, eraHref, labHref } from "@/data/site";
import { KEY_MILESTONES } from "./data";
import s from "./home.module.css";

const ACCENT = { electric: "text-electric-soft", violet: "text-violet", cyan: "text-cyan" } as const;

const DEEP_DIVES = [
  { href: "/come-funziona-llm/", title: "Come funziona un LLM", text: "Dal testo ai token, dall'addestramento alla risposta: il percorso completo spiegato senza formule." },
  { href: "/confronto-modelli/", title: "Confronto tra modelli", text: "I principali modelli di oggi a confronto, con fonti e data di verifica di ogni dato." },
  { href: "/glossario/", title: "Glossario", text: "Le parole dell'AI, da «addestramento» a «zero-shot», con definizioni brevi." },
];

export function OverviewSection() {
  return (
    <section id="panoramica" aria-labelledby="panoramica-t" className="scroll-mt-[var(--nav-h)] border-t py-24 sm:py-32" style={{ borderColor: "var(--line)" }}>
      <div className="wrap">
        <h2 id="panoramica-t" className="h-section max-w-[20ch]">
          Tutte le epoche, una alla volta
        </h2>
        <p className="lead mt-5 max-w-[60ch]">Ogni capitolo ha una pagina dedicata con contesto storico, persone, innovazioni e una linea del tempo dettagliata.</p>

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ERAS.map((e) => (
            <li key={e.slug} className="flex">
              <Link href={eraHref(e.slug)} className="card flex w-full flex-col">
                <span className="flex items-baseline justify-between gap-3 font-mono text-sm">
                  <span className="text-fg-dim">{e.num}</span>
                  <span className={ACCENT[e.accent]}>{e.period}</span>
                </span>
                <span className="h-card mt-4 block">{e.title}</span>
                <span className="mt-2 block text-base text-fg-muted">{e.tagline}</span>
              </Link>
            </li>
          ))}
        </ol>

        <h3 className="h-card mt-24 text-2xl">Le tappe chiave</h3>
        <div className={`${s.rail} -mx-5 mt-6 overflow-x-auto px-5 pb-4 sm:mx-0 sm:px-0`} tabIndex={0} role="region" aria-label="Linea del tempo delle innovazioni chiave, scorrevole in orizzontale">
          <div className="relative min-w-max pt-6">
            <span aria-hidden className="absolute inset-x-0 top-[1.9rem] h-px bg-gradient-to-r from-cyan via-electric to-violet opacity-60" />
            <ol className="flex">
            {KEY_MILESTONES.map((m) => (
              <li key={m.year} className="relative w-40 shrink-0 pr-4">
                <span aria-hidden className="relative z-10 block size-3 rounded-full border-2 border-cyan bg-ink-950" />
                <span className="mt-4 block font-mono text-base text-cyan">{m.year}</span>
                <span className="mt-1 block text-base text-fg">{m.text}</span>
              </li>
            ))}
            </ol>
          </div>
        </div>

        <div className="mt-24 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="h-card text-2xl">Il Laboratorio</h3>
            <p className="mt-2 text-base text-fg-muted">Simulatori interattivi e semplificati per provare con le tue mani i concetti dei capitoli.</p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {LAB.map((l) => (
                <li key={l.slug} className="flex">
                  <Link href={labHref(l.slug)} className="card flex w-full flex-col">
                    <span className="font-mono text-sm text-violet">{l.tag}</span>
                    <span className="h-card mt-3 block">{l.title}</span>
                    <span className="mt-2 block text-base text-fg-muted">{l.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <h3 className="h-card text-2xl">Approfondimenti</h3>
            <p className="mt-2 text-base text-fg-muted">Per chi vuole capire più a fondo, con calma.</p>
            <ul className="mt-6 space-y-4">
              {DEEP_DIVES.map((d) => (
                <li key={d.href}>
                  <Link href={d.href} className="card block">
                    <span className="h-card block">{d.title}</span>
                    <span className="mt-2 block text-base text-fg-muted">{d.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
