"use client";

import { useState } from "react";

export type Sector = {
  id: string;
  name: string;
  summary: string;
  examples: { title: string; text: string }[];
  benefits: string[];
  risks: string[];
};

export function SectorExplorer({ sectors }: { sectors: Sector[] }) {
  const [filter, setFilter] = useState("tutti");
  const [open, setOpen] = useState<Set<string>>(new Set());
  const visible = filter === "tutti" ? sectors : sectors.filter((s) => s.id === filter);

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const choose = (id: string) => {
    setFilter(id);
    // A single chosen sector opens straight away: the filter's purpose is to read it.
    if (id !== "tutti") setOpen((prev) => new Set(prev).add(id));
  };

  return (
    <>
      <fieldset>
        <legend className="sr-only">Filtra per settore</legend>
        <div className="flex flex-wrap gap-2">
          {[{ id: "tutti", name: "Tutti i settori" }, ...sectors].map((s) => {
            const on = filter === s.id;
            return (
              <label
                key={s.id}
                className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-sm transition-[background-color,border-color,color,transform] duration-150 select-none active:scale-[0.97] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-cyan ${
                  on ? "border-electric bg-electric/15 text-fg" : "bg-ink-900 text-fg-muted hover:text-fg"
                }`}
                style={on ? undefined : { borderColor: "var(--line-strong)" }}
              >
                <input type="radio" name="settore" value={s.id} checked={on} onChange={() => choose(s.id)} className="sr-only" />
                {s.name}
              </label>
            );
          })}
        </div>
      </fieldset>
      <p aria-live="polite" className="mt-4 font-mono text-sm text-fg-dim">
        {filter === "tutti" ? `${sectors.length} settori` : `Settore: ${visible[0]?.name}`}
      </p>

      <ul className="mt-6 border-t" style={{ borderColor: "var(--line)" }}>
        {visible.map((s) => {
          const isOpen = open.has(s.id);
          return (
            <li key={s.id} className="border-b" style={{ borderColor: "var(--line)" }}>
              <h2>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`settore-${s.id}`}
                  onClick={() => toggle(s.id)}
                  className="group grid w-full grid-cols-[1fr_auto] items-start gap-4 py-6 text-left sm:grid-cols-[16rem_1fr_auto] sm:gap-8"
                >
                  <span className="text-2xl font-semibold tracking-tight text-fg transition-colors group-hover:text-electric-soft">{s.name}</span>
                  <span className="col-span-2 row-start-2 text-pretty text-fg-muted sm:col-span-1 sm:row-start-auto">{s.summary}</span>
                  <span
                    aria-hidden
                    className={`col-start-2 row-start-1 grid size-11 place-items-center rounded-full border text-xl text-fg-muted transition-transform duration-200 ease-[var(--ease-out-quart)] group-hover:text-fg group-active:scale-95 sm:col-start-3 ${isOpen ? "rotate-45" : ""}`}
                    style={{ borderColor: "var(--line-strong)" }}
                  >
                    +
                  </span>
                </button>
              </h2>
              <div
                id={`settore-${s.id}`}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-250 ease-[var(--ease-out-quart)] ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
              >
                <div className="overflow-hidden">
                  <div className="grid gap-8 pb-10 sm:pl-[18rem] lg:grid-cols-[3fr_2fr]">
                    <div>
                      <h3 className="font-mono text-sm text-cyan">Esempi reali</h3>
                      <ul className="mt-4 grid gap-5">
                        {s.examples.map((e) => (
                          <li key={e.title}>
                            <p className="font-semibold text-fg">{e.title}</p>
                            <p className="mt-1 text-pretty text-fg-muted">{e.text}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="grid content-start gap-8">
                      <div>
                        <h3 className="font-mono text-sm text-signal-ok">Benefici</h3>
                        <ul className="mt-3 grid gap-2 text-fg-muted">
                          {s.benefits.map((b) => (
                            <li key={b} className="border-l-2 border-signal-ok/50 pl-3">{b}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="font-mono text-sm text-signal-warn">Rischi</h3>
                        <ul className="mt-3 grid gap-2 text-fg-muted">
                          {s.risks.map((r) => (
                            <li key={r} className="border-l-2 border-signal-warn/50 pl-3">{r}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {filter !== "tutti" && (
        <button type="button" className="btn btn-ghost mt-8" onClick={() => setFilter("tutti")}>
          Mostra tutti i settori
        </button>
      )}
    </>
  );
}
