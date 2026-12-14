"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { EraSummary } from "@/data/types";

export type TLItem = { year: string; title: string; text: string; era: string };

const DOT = { electric: "bg-electric", violet: "bg-violet", cyan: "bg-cyan" } as const;

/** Full AI timeline: filter by era, step with buttons/arrow keys, selected event shown in a detail panel. */
export function InteractiveTimeline({ items, eras }: { items: TLItem[]; eras: EraSummary[] }) {
  const [filter, setFilter] = useState<string | null>(null);
  const list = useMemo(() => (filter ? items.filter((i) => i.era === filter) : items), [items, filter]);
  const [sel, setSel] = useState(0);
  const track = useRef<HTMLOListElement>(null);
  const eraOf = (slug: string) => eras.find((e) => e.slug === slug)!;
  const cur = list[Math.min(sel, list.length - 1)];

  useEffect(() => { setSel(0); }, [filter]);
  useEffect(() => {
    const el = track.current?.querySelector<HTMLElement>(`[data-i="${sel}"]`);
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: document.documentElement.dataset.motion === "reduced" ? "auto" : "smooth" });
  }, [sel, filter]);

  const go = (d: number) => setSel((s) => Math.max(0, Math.min(list.length - 1, s + d)));

  return (
    <div>
      <div role="group" aria-label="Filtra per epoca" className="flex flex-wrap gap-2">
        <FilterBtn active={!filter} onClick={() => setFilter(null)}>Tutte</FilterBtn>
        {eras.map((e) => (
          <FilterBtn key={e.slug} active={filter === e.slug} onClick={() => setFilter(e.slug)}>
            <span className={`size-2 rounded-full ${DOT[e.accent]}`} aria-hidden /> {e.num} {e.short}
          </FilterBtn>
        ))}
      </div>

      <div className="relative mt-8" onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } }}>
        <div aria-hidden className="absolute inset-x-0 top-[1.4rem] h-px bg-gradient-to-r from-electric/0 via-electric/50 to-cyan/0" />
        <ol ref={track} className="relative flex gap-2 overflow-x-auto pb-4 pt-1 [scrollbar-width:thin]" aria-label="Eventi in ordine cronologico">
          {list.map((it, i) => {
            const e = eraOf(it.era);
            const active = i === sel;
            return (
              <li key={it.year + it.title} data-i={i} className="w-36 shrink-0">
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSel(i)}
                  className="group flex w-full flex-col items-start gap-2 rounded-xl p-2 text-left"
                >
                  <span className={`size-4 rounded-full border-2 border-ink-950 transition-transform duration-200 ${DOT[e.accent]} ${active ? "scale-150 ring-2 ring-fg/60" : "group-hover:scale-125"}`} />
                  <span className={`font-mono text-sm ${active ? "text-fg" : "text-cyan"}`}>{it.year}</span>
                  <span className={`line-clamp-3 text-sm leading-snug ${active ? "text-fg" : "text-fg-muted"}`}>{it.title}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {cur && (
        <div className="card mt-4 grid gap-6 !p-6 sm:!p-8 md:grid-cols-[1fr_auto] md:items-end" aria-live="polite">
          <div>
            <p className="font-mono text-sm text-cyan">{cur.year} · {eraOf(cur.era).short}</p>
            <p className="h-section mt-2 !text-2xl sm:!text-3xl">{cur.title}</p>
            <p className="mt-3 max-w-[65ch] text-fg-muted">{cur.text}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-ghost size-11 !px-0" onClick={() => go(-1)} disabled={sel === 0} aria-label="Evento precedente">←</button>
            <span className="min-w-16 text-center font-mono text-xs text-fg-dim">{sel + 1} / {list.length}</span>
            <button type="button" className="btn btn-ghost size-11 !px-0" onClick={() => go(1)} disabled={sel >= list.length - 1} aria-label="Evento successivo">→</button>
            <Link href={`/storia/${cur.era}/`} className="btn btn-primary">Apri l&apos;epoca</Link>
          </div>
        </div>
      )}
    </div>
  );
}

function FilterBtn({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-pressed={active} onClick={onClick} className={`chip min-h-11 px-4 transition-colors ${active ? "border-electric/60 bg-electric/15 text-fg" : "hover:text-fg"}`}>
      {children}
    </button>
  );
}
