import type { TimelineEvent } from "@/data/types";

export function EraTimeline({ events }: { events: TimelineEvent[] }) {
  return (
    <ol className="relative ml-3 border-l pl-8" style={{ borderColor: "var(--line-strong)" }}>
      {events.map((e) => (
        <li key={e.year + e.title} className="relative pb-8 last:pb-0">
          <span aria-hidden className="absolute -left-[2.45rem] top-1.5 size-3 rounded-full border-2 border-cyan bg-ink-950" />
          <p className="font-mono text-sm text-cyan">{e.year}</p>
          <p className="mt-1 font-semibold text-fg">{e.title}</p>
          <p className="mt-1 text-[0.975rem] text-fg-muted">{e.text}</p>
        </li>
      ))}
    </ol>
  );
}
