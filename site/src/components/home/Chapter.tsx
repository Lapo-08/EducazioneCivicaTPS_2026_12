"use client";

import Link from "next/link";
import { useRef } from "react";
import { ERAS, eraHref } from "@/data/site";
import type { Chapter as ChapterData } from "./data";
import { ScrollTrigger, useHomeMotion } from "./useHomeMotion";
import s from "./home.module.css";

type Props = {
  data: ChapterData;
  /** split: sticky title column + content column. stacked: header row, then a full-width scene. */
  layout?: "split" | "stacked";
  children: React.ReactNode;
};

/** Frame shared by every historical chapter: year counter, title, lead, key dates, link to the era page. */
export function Chapter({ data, layout = "split", children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const era = ERAS.find((e) => e.slug === data.slug)!;

  // The counter runs through the chapter's years as the reader scrolls through the chapter.
  useHomeMotion(ref, () => {
    const el = counter.current!;
    const set = (p: number) => (el.textContent = String(Math.round(data.yearFrom + (data.yearTo - data.yearFrom) * p)));
    ScrollTrigger.create({
      trigger: ref.current,
      start: "top 70%",
      end: "bottom 60%",
      onUpdate: (self) => set(self.progress),
      onRefresh: (self) => set(self.progress),
    });
    return () => set(0);
  });

  const header = (
    <div>
      <p className="flex items-baseline gap-3 font-mono text-sm text-fg-dim">
        <span>Capitolo {era.num}</span>
        <span className="text-cyan">{era.period}</span>
      </p>
      <span ref={counter} aria-hidden className={`${s.counter} mt-4 block`}>
        {data.yearFrom}
      </span>
      <h2 id={`${data.slug}-t`} className="h-section mt-6 max-w-[18ch]">{data.title}</h2>
    </div>
  );

  const facts = (
    <ol className="grid gap-x-10 gap-y-5 sm:grid-cols-2" aria-label={`Date chiave: ${era.short}`}>
      {data.facts.map((f) => (
        <li key={f.year + f.text.slice(0, 12)} className="border-l pl-4" style={{ borderColor: "var(--line-strong)" }}>
          <span className="font-mono text-sm text-cyan">{f.year}</span>
          <p className="mt-1 text-base text-fg-muted">{f.text}</p>
        </li>
      ))}
    </ol>
  );

  const more = (
    <Link href={eraHref(data.slug)} className="btn btn-ghost">
      Approfondisci: {era.title}
    </Link>
  );

  return (
    <section ref={ref} id={data.slug} aria-labelledby={`${data.slug}-t`} className="relative scroll-mt-[var(--nav-h)] py-24 sm:py-32">
      <div className="wrap">
        <div className="divider mb-14" />
        {layout === "split" ? (
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-[calc(var(--nav-h)+3rem)]">
                {header}
              </div>
            </div>
            <div className="space-y-12 lg:col-span-7">
              <p className="lead max-w-[62ch]">{data.lead}</p>
              {children}
              {facts}
              {more}
            </div>
          </div>
        ) : (
          <>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                {header}
              </div>
              <p className="lead max-w-[62ch] self-end lg:col-span-7">{data.lead}</p>
            </div>
            <div className="mt-14">{children}</div>
            <div className="mt-14 space-y-12">
              {facts}
              {more}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
