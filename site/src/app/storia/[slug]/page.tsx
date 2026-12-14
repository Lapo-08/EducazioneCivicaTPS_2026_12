import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ERAS, eraHref } from "@/data/site";
import { ERA_CONTENT } from "@/data/eras";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { EraRail } from "@/components/era/EraRail";
import { InnovationCards } from "@/components/era/InnovationCards";
import { SchemaFlow } from "@/components/era/SchemaFlow";
import { EraTimeline } from "@/components/era/EraTimeline";
import { PrevNext } from "@/components/era/PrevNext";

export const dynamicParams = false;

export function generateStaticParams() {
  return ERAS.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const e = ERAS.find((x) => x.slug === slug);
  if (!e) return {};
  return { title: `${e.num} · ${e.title} (${e.period})`, description: e.tagline, openGraph: { title: e.title, description: e.tagline, images: ERA_CONTENT[slug]?.images[0]?.src } };
}

const ACCENT = { electric: "text-electric-soft", violet: "text-violet", cyan: "text-cyan" } as const;
const GLOW = { electric: "bg-electric/20", violet: "bg-violet/20", cyan: "bg-cyan/15" } as const;

export default async function EraPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = ERAS.findIndex((e) => e.slug === slug);
  const era = ERA_CONTENT[slug];
  if (idx < 0 || !era) notFound();

  const prev = ERAS[idx - 1], next = ERAS[idx + 1];
  const [hero, ...gallery] = era.images;

  return (
    <article>
      {/* Hero */}
      <header className="relative overflow-hidden pt-[calc(var(--nav-h)+2rem)]">
        <div aria-hidden className="bg-circuit absolute inset-0 opacity-50" />
        <div aria-hidden className={`absolute -top-32 right-0 h-96 w-[40rem] rounded-full blur-3xl ${GLOW[era.accent]}`} />
        <div className="wrap relative grid items-center gap-10 pb-14 lg:grid-cols-[1.1fr_1fr] lg:pb-20">
          <div>
            <Breadcrumb items={[{ label: "Storia dell'AI", href: "/storia/" }, { label: era.short }]} />
            <p className="mt-8 flex items-center gap-3 font-mono text-sm">
              <span className={ACCENT[era.accent]}>{era.num}</span>
              <span aria-hidden className="h-px w-10 bg-fg-dim/50" />
              <span className="text-fg-muted">{era.period}</span>
            </p>
            <h1 className="h-display mt-4">{era.title}</h1>
            <p className="lead mt-6 max-w-xl">{era.intro}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Contesto", "Innovazioni", "Protagonisti", "Timeline"].map((s) => (
                <a key={s} href={`#${s.toLowerCase()}`} className="chip min-h-11 px-4 transition-colors hover:text-fg">{s}</a>
              ))}
            </div>
          </div>
          {hero && (
            <div className="relative">
              <div aria-hidden className="absolute -inset-3 rounded-[1.5rem] bg-gradient-to-br from-electric/25 via-violet/15 to-cyan/10 blur-xl" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={hero.src} alt={hero.alt} title={hero.credit} className="relative aspect-[4/3] w-full rounded-2xl border object-cover grayscale-[15%]" style={{ borderColor: "var(--line-strong)" }} />
            </div>
          )}
        </div>
      </header>

      <EraRail current={slug} />

      {/* Context */}
      <section id="contesto" className="wrap grid gap-12 py-20 lg:grid-cols-[1fr_22rem]">
        <div>
          <p className="eyebrow">Contesto storico e tecnologico</p>
          <h2 className="h-section mt-3">Il mondo in cui nasce questa fase</h2>
          <div className="prose-ai mt-8 max-w-[68ch] text-[1.0625rem]">
            {era.context.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
        <aside className="space-y-6 lg:pt-16">
          <div className="card border-cyan/30 bg-cyan/5">
            <p className="eyebrow">In parole semplici</p>
            <p className="mt-3 text-fg">{era.plain}</p>
          </div>
          {gallery.map((img) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={img.src} src={img.src} alt={img.alt} title={img.credit} loading="lazy" className="w-full rounded-2xl border object-cover" style={{ borderColor: "var(--line)" }} />
          ))}
        </aside>
      </section>

      {/* Innovations */}
      <section id="innovazioni" className="border-y bg-ink-900/50 py-20" style={{ borderColor: "var(--line)" }}>
        <div className="wrap">
          <p className="eyebrow">Principali innovazioni</p>
          <h2 className="h-section mt-3 max-w-3xl">Le idee e le macchine che hanno segnato il periodo</h2>
          <p className="lead mt-4 max-w-2xl">Apri una scheda per leggere la spiegazione tecnica.</p>
          <div className="mt-10"><InnovationCards items={era.innovations} /></div>
          <div className="mt-12"><SchemaFlow schema={era.schema} /></div>
        </div>
      </section>

      {/* People */}
      <section id="protagonisti" className="wrap py-20">
        <p className="eyebrow">Personaggi e organizzazioni</p>
        <h2 className="h-section mt-3">Chi ha costruito questa fase</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {era.people.map((p) => (
            <li key={p.name} className="card">
              <p className="h-card">{p.name}</p>
              <p className="mt-1 font-mono text-xs text-cyan">{p.role}{p.years ? ` · ${p.years}` : ""}</p>
              <p className="mt-3 text-[0.975rem] text-fg-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Timeline + related */}
      <section id="timeline" className="border-t py-20" style={{ borderColor: "var(--line)" }}>
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_22rem]">
          <div>
            <p className="eyebrow">Timeline</p>
            <h2 className="h-section mt-3">Gli eventi principali, anno per anno</h2>
            <div className="mt-10"><EraTimeline events={era.timeline} /></div>
          </div>
          {era.related.length > 0 && (
            <aside className="lg:pt-16">
              <p className="eyebrow">Approfondisci</p>
              <ul className="mt-4 space-y-3">
                {era.related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="card group flex items-center justify-between !py-4">
                      <span className="text-fg">{r.label}</span>
                      <span aria-hidden className="text-fg-dim transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </section>

      {/* Next era */}
      <section className="wrap pb-8">
        {next && (
          <Link href={eraHref(next.slug)} className="card group mb-6 block overflow-hidden !p-8 sm:!p-12">
            <div aria-hidden className={`absolute -right-20 -top-20 size-80 rounded-full blur-3xl ${GLOW[next.accent]}`} />
            <p className="eyebrow relative">Il capitolo successivo · {next.period}</p>
            <p className="h-section relative mt-3 max-w-3xl">{next.num} · {next.title}</p>
            <p className="lead relative mt-3 max-w-2xl">{next.tagline}</p>
            <span className="btn btn-primary relative mt-8">Continua il viaggio <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span></span>
          </Link>
        )}
        <PrevNext
          prev={prev ? { href: eraHref(prev.slug), label: prev.title, meta: prev.period } : { href: "/storia/", label: "Tutte le epoche", meta: "Storia" } }
          next={next ? null : { href: "/laboratorio/", label: "Entra nel laboratorio", meta: "Sperimenta" }}
        />
      </section>
    </article>
  );
}
