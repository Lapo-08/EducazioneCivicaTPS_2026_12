"use client";

import { useEffect, useMemo, useState } from "react";
import { GLOSSARY } from "@/data/glossary";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const TERM_BY_SLUG = new Map(GLOSSARY.map((g) => [g.slug, g.term]));

/** Lowercase and strip accents, so "perche" finds "perché". */
const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const INDEX = GLOSSARY.map((g) => ({ ...g, letter: norm(g.term)[0].toUpperCase(), haystack: norm(`${g.term} ${g.definition}`) }));

export function GlossaryExplorer() {
  const [query, setQuery] = useState("");
  const q = norm(query.trim());
  const results = useMemo(() => (q ? INDEX.filter((g) => g.haystack.includes(q)) : INDEX), [q]);

  const groups = useMemo(() => {
    const m = new Map<string, typeof INDEX>();
    for (const g of results) m.set(g.letter, [...(m.get(g.letter) ?? []), g]);
    return m;
  }, [results]);

  // A link to a term hidden by the current filter (related term, site search) clears the filter first.
  useEffect(() => {
    const onHash = () => {
      const slug = decodeURIComponent(location.hash.slice(1));
      if (slug && !document.getElementById(slug) && TERM_BY_SLUG.has(slug)) {
        setQuery("");
        requestAnimationFrame(() => document.getElementById(slug)?.scrollIntoView());
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <div className="wrap pb-24">
      <div
        className="sticky top-[var(--nav-h)] z-20 -mx-5 border-b bg-ink-950/90 px-5 pt-4 pb-3 backdrop-blur-md sm:-mx-8 sm:px-8"
        style={{ borderColor: "var(--line)" }}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <label htmlFor="glossary-search" className="sr-only">Cerca un termine nel glossario</label>
          <input
            id="glossary-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Escape" && setQuery("")}
            placeholder="Cerca un termine o una parola nella definizione"
            autoComplete="off"
            className="min-h-11 w-full rounded-full border bg-ink-900 px-5 text-base text-fg placeholder:text-fg-dim sm:max-w-md"
            style={{ borderColor: "var(--line-strong)" }}
          />
          <p aria-live="polite" className="font-mono text-sm text-fg-muted">
            {results.length === GLOSSARY.length
              ? `${GLOSSARY.length} termini`
              : `${results.length} ${results.length === 1 ? "termine trovato" : "termini trovati"} su ${GLOSSARY.length}`}
          </p>
        </div>
        <nav aria-label="Indice alfabetico" className="-mx-2 mt-2 overflow-x-auto">
          <ul className="flex min-w-max px-1">
            {LETTERS.map((l) =>
              groups.has(l) ? (
                <li key={l}>
                  <a
                    href={`#lettera-${l.toLowerCase()}`}
                    className="flex h-11 min-w-9 items-center justify-center rounded-md font-mono text-sm text-fg transition-[background-color,color,transform] duration-150 hover:bg-ink-800 active:scale-95 hover:text-cyan sm:min-w-10"
                  >
                    {l}
                  </a>
                </li>
              ) : (
                <li key={l}>
                  <span aria-disabled="true" title={`Nessun termine con la ${l}`} className="flex h-11 min-w-9 items-center justify-center font-mono text-sm text-fg-dim/40 sm:min-w-10">
                    {l}
                  </span>
                </li>
              ),
            )}
          </ul>
        </nav>
      </div>

      {results.length === 0 ? (
        <div className="mx-auto max-w-xl py-24 text-center">
          <p className="h-card">Nessun termine contiene «{query.trim()}»</p>
          <p className="prose-ai mt-3">Prova con una parola più corta, controlla l&apos;ortografia oppure sfoglia l&apos;indice completo.</p>
          <button type="button" className="btn btn-ghost mt-6" onClick={() => setQuery("")}>Mostra tutti i termini</button>
        </div>
      ) : (
        [...groups].map(([letter, terms]) => (
          <section key={letter} aria-labelledby={`lettera-${letter.toLowerCase()}`} className="grid gap-x-10 border-b py-10 md:grid-cols-[6rem_1fr]" style={{ borderColor: "var(--line)" }}>
            <h2 id={`lettera-${letter.toLowerCase()}`} className="scroll-mt-40 font-serif text-6xl leading-none text-electric-soft md:sticky md:top-[calc(var(--nav-h)+9rem)] md:self-start md:text-7xl">
              {letter}
            </h2>
            <dl className="mt-6 grid gap-2 md:mt-0">
              {terms.map((g) => (
                <div
                  key={g.slug}
                  id={g.slug}
                  className="scroll-mt-40 rounded-xl px-4 py-4 transition-colors duration-700 target:bg-electric/10 sm:px-5"
                >
                  <dt className="text-xl font-semibold tracking-tight text-fg">{g.term}</dt>
                  <dd className="mt-2 max-w-[70ch] text-pretty text-fg-muted">{g.definition}</dd>
                  {g.see && g.see.length > 0 && (
                    <dd className="mt-3 flex flex-wrap items-center gap-x-1 gap-y-1 text-sm">
                      <span className="mr-1 text-fg-dim">Vedi anche</span>
                      {g.see.filter((s) => TERM_BY_SLUG.has(s)).map((s) => (
                        <a key={s} href={`#${s}`} className="inline-flex min-h-11 items-center rounded-md px-2 text-cyan underline decoration-cyan/30 underline-offset-4 hover:decoration-cyan">
                          {TERM_BY_SLUG.get(s)}
                        </a>
                      ))}
                    </dd>
                  )}
                </div>
              ))}
            </dl>
          </section>
        ))
      )}
    </div>
  );
}
