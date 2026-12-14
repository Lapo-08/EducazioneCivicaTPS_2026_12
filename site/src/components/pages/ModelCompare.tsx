"use client";

import { useState } from "react";
import { MODEL_FAMILIES, MODALITY_LABELS, formatItDate, type ModalityKey, type ModelFamily, type Support } from "@/data/models";

const ACCESS_LABEL = { chiuso: "Chiuso", "open-weight": "Open-weight", misto: "Misto" } as const;
const SUPPORT_STYLE: Record<Support, { dot: string; label: string }> = {
  sì: { dot: "bg-signal-ok", label: "Sì" },
  parziale: { dot: "bg-signal-warn", label: "Parziale" },
  no: { dot: "bg-ink-600", label: "No" },
};

type Row = { label: string; render: (f: ModelFamily) => React.ReactNode };

const ROWS: Row[] = [
  { label: "Sviluppatore", render: (f) => <>{f.developer}<span className="block text-fg-dim">{f.country}</span></> },
  { label: "Primo rilascio", render: (f) => <>{f.firstRelease.name}<span className="block font-mono text-xs text-fg-dim">{formatItDate(f.firstRelease.date)}</span></> },
  {
    label: "Modello più recente",
    render: (f) => (
      <>
        <span className="font-semibold text-fg">{f.latest.name}</span>
        <span className="block font-mono text-xs text-fg-dim">{formatItDate(f.latest.date)}</span>
        <span className="mt-1 block">{f.latest.note}</span>
      </>
    ),
  },
  { label: "Accesso", render: (f) => <><span className="chip mb-2">{ACCESS_LABEL[f.access.kind]}</span><span className="block">{f.access.text}</span></> },
  ...(Object.keys(MODALITY_LABELS) as ModalityKey[]).map((k) => ({
    label: MODALITY_LABELS[k],
    render: (f: ModelFamily) => {
      const s = SUPPORT_STYLE[f.modalities[k]];
      return (
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className={`size-2.5 rounded-full ${s.dot}`} />
          {s.label}
        </span>
      );
    },
  })),
  { label: "Note sulle modalità", render: (f) => f.modalityNote },
  { label: "Ragionamento", render: (f) => f.reasoning },
  {
    label: "Punti distintivi",
    render: (f) => (
      <ul className="list-disc space-y-1.5 pl-4 marker:text-fg-dim">
        {f.highlights.map((h) => <li key={h}>{h}</li>)}
      </ul>
    ),
  },
  {
    label: "Fonti ufficiali",
    render: (f) => (
      <>
        <ul className="space-y-1">
          {f.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-cyan underline decoration-cyan/30 underline-offset-4 hover:decoration-cyan">
                {s.label}<span className="sr-only"> (si apre in una nuova scheda)</span>
              </a>
            </li>
          ))}
        </ul>
        <span className="mt-1 block font-mono text-xs text-fg-dim">Verificato il {formatItDate(f.verifiedAt)}</span>
      </>
    ),
  },
];

export function ModelCompare() {
  const [selected, setSelected] = useState<string[]>(MODEL_FAMILIES.map((f) => f.id));
  const [hint, setHint] = useState("");
  const families = MODEL_FAMILIES.filter((f) => selected.includes(f.id));

  const toggle = (id: string) => {
    if (selected.includes(id)) {
      if (selected.length <= 2) {
        setHint("Servono almeno due famiglie per il confronto: aggiungine un'altra prima di toglierne una.");
        return;
      }
      setSelected(selected.filter((s) => s !== id));
    } else {
      setSelected([...selected, id]);
    }
    setHint("");
  };

  const events = families
    .flatMap((f) => f.timeline.map((t) => ({ ...t, family: f.name })))
    .sort((a, b) => a.date.localeCompare(b.date));
  const years = [...new Set(events.map((e) => e.date.slice(0, 4)))];

  return (
    <>
      <fieldset>
        <legend className="h-card">Scegli le famiglie da confrontare</legend>
        <p className="mt-1 text-sm text-fg-dim">Almeno due. La tabella e la cronologia si aggiornano subito.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {MODEL_FAMILIES.map((f) => {
            const on = selected.includes(f.id);
            return (
              <label
                key={f.id}
                className={`inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full border px-4 text-sm transition-[background-color,border-color,color,transform] duration-150 select-none active:scale-[0.97] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-cyan ${
                  on ? "border-electric bg-electric/15 text-fg" : "bg-ink-900 text-fg-muted hover:text-fg"
                }`}
                style={on ? undefined : { borderColor: "var(--line-strong)" }}
              >
                <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(f.id)} />
                <span aria-hidden className={`grid size-4 place-items-center rounded-[5px] border text-[10px] leading-none ${on ? "border-electric bg-electric text-white" : "border-fg-dim"}`}>
                  {on ? "✓" : ""}
                </span>
                <span className="font-medium">{f.name}</span>
                <span className="text-fg-dim">{f.developer.split(" ")[0]}</span>
              </label>
            );
          })}
        </div>
        <p aria-live="polite" className="mt-3 min-h-6 text-sm text-signal-warn">{hint}</p>
      </fieldset>

      <div
        className="mt-6 overflow-x-auto rounded-[var(--radius-card)] border"
        style={{ borderColor: "var(--line)" }}
        role="region"
        aria-label="Tabella di confronto, scorrevole in orizzontale"
        tabIndex={0}
      >
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">Confronto tra famiglie di modelli: {families.map((f) => f.name).join(", ")}</caption>
          <thead>
            <tr>
              <th scope="col" className="sticky left-0 z-10 w-32 min-w-32 bg-ink-850 p-4 sm:w-44 sm:min-w-44">
                <span className="sr-only">Caratteristica</span>
              </th>
              {families.map((f) => (
                <th key={f.id} scope="col" className="min-w-[15rem] bg-ink-850 p-4 align-bottom">
                  <span className="block text-lg font-semibold tracking-tight text-fg">{f.name}</span>
                  <span className="block font-normal text-fg-muted">{f.developer}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.label} className="border-t align-top" style={{ borderColor: "var(--line)" }}>
                <th scope="row" className="sticky left-0 z-10 bg-ink-900 p-4 font-medium text-fg shadow-[1px_0_0_var(--line)]">
                  {r.label}
                </th>
                {families.map((f) => (
                  <td key={f.id} className="p-4 text-pretty text-fg-muted">{r.render(f)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section aria-labelledby="cronologia" className="mt-20">
        <h2 id="cronologia" className="h-section">Le versioni nel tempo</h2>
        <p className="lead mt-4 max-w-2xl">Le versioni principali delle famiglie selezionate, in ordine cronologico. Si nota l&apos;accelerazione: dal 2024 i rilasci arrivano a distanza di pochi mesi.</p>
        <ol className="mt-10 grid gap-10">
          {years.map((y) => (
            <li key={y} className="grid gap-4 md:grid-cols-[7rem_1fr]">
              <h3 className="font-serif text-4xl leading-none text-electric-soft md:sticky md:top-[calc(var(--nav-h)+1.5rem)] md:self-start">{y}</h3>
              <ol className="border-l pl-6" style={{ borderColor: "var(--line-strong)" }}>
                {events.filter((e) => e.date.startsWith(y)).map((e) => (
                  <li key={`${e.family}-${e.date}-${e.name}`} className="relative pb-5 last:pb-0">
                    <span aria-hidden className="absolute top-2 -left-[29px] size-2.5 rounded-full bg-electric ring-4 ring-ink-950" />
                    <p className="font-mono text-xs text-fg-dim">{formatItDate(e.date)}</p>
                    <p className="mt-0.5 text-fg">
                      <span className="mr-2 rounded-md bg-ink-800 px-1.5 py-0.5 font-mono text-xs text-cyan">{e.family}</span>
                      {e.name}
                    </p>
                    {e.note && <p className="mt-0.5 text-sm text-fg-muted">{e.note}</p>}
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
