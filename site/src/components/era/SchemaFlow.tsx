import type { Schema } from "@/data/types";

/** Step-by-step "how it works" diagram: boxes joined by a signal line. Pure CSS, wraps on mobile. */
export function SchemaFlow({ schema }: { schema: Schema }) {
  return (
    <figure className="card overflow-hidden bg-ink-900/80 !p-6 sm:!p-8" aria-label={schema.title}>
      <div aria-hidden className="bg-circuit pointer-events-none absolute inset-0 opacity-50" />
      <p className="eyebrow relative">Schema</p>
      <h3 className="h-card relative mt-2 text-xl">{schema.title}</h3>
      <ol className="relative mt-8 grid gap-4 lg:auto-cols-fr lg:grid-flow-col">
        {schema.steps.map((s, i) => (
          <li key={s.label} className="relative flex gap-4 lg:flex-col">
            <div className="flex flex-col items-center lg:flex-row">
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-electric/50 bg-ink-850 font-mono text-sm text-electric-soft">{i + 1}</span>
              {i < schema.steps.length - 1 && <span aria-hidden className="mt-1 w-px flex-1 bg-gradient-to-b from-electric/60 to-violet/30 lg:ml-1 lg:mt-0 lg:h-px lg:w-auto lg:bg-gradient-to-r" />}
            </div>
            <div className="pb-2 lg:pr-4">
              <p className="font-semibold text-fg">{s.label}</p>
              <p className="mt-1 text-sm text-fg-muted">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}
