import type { Metadata } from "next";
import Link from "next/link";
import { ERAS, eraHref } from "@/data/site";
import { ERA_CONTENT } from "@/data/eras";
import { PageHeader } from "@/components/layout/PageHeader";
import { InteractiveTimeline, type TLItem } from "@/components/era/InteractiveTimeline";

export const metadata: Metadata = {
  title: "Storia dell'AI: timeline interattiva",
  description: "Tutte le tappe dell'intelligenza artificiale dal 1940 a oggi, in una timeline da esplorare epoca per epoca.",
};

export default function StoriaPage() {
  const items: TLItem[] = ERAS.flatMap((e) => (ERA_CONTENT[e.slug]?.timeline ?? []).map((t) => ({ ...t, era: e.slug })));
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Storia dell'AI" }]}
        eyebrow="Nove capitoli · dal 1940 a oggi"
        title={<>Storia dell&apos;<span className="text-gradient">Intelligenza Artificiale</span></>}
        lead="Ottant'anni di idee, macchine e persone. Scorri la timeline, filtra per epoca e apri il capitolo che ti interessa."
      />
      <section className="wrap py-16" aria-labelledby="tl-title">
        <h2 id="tl-title" className="h-section">La timeline completa</h2>
        <p className="lead mt-3 max-w-2xl">Clicca un evento o usa le frecce della tastiera.</p>
        <div className="mt-10"><InteractiveTimeline items={items} eras={ERAS} /></div>
      </section>
      <section className="wrap pb-8" aria-labelledby="eras-title">
        <h2 id="eras-title" className="h-section">Le nove epoche</h2>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ERAS.map((e) => {
            const img = ERA_CONTENT[e.slug]?.images[0];
            return (
              <li key={e.slug}>
                <Link href={eraHref(e.slug)} className="card group flex h-full flex-col overflow-hidden !p-0">
                  {img && (
                    <div className="aspect-[16/9] overflow-hidden rounded-t-[var(--radius-card)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img.src} alt="" loading="lazy" className="size-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-[1.03]" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-mono text-xs text-cyan">{e.num} · {e.period}</p>
                    <h3 className="h-card mt-2 text-xl">{e.title}</h3>
                    <p className="mt-2 flex-1 text-[0.975rem] text-fg-muted">{e.tagline}</p>
                    <span className="mt-5 text-sm text-electric-soft">Leggi il capitolo <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}
