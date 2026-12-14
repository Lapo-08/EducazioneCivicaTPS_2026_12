import Link from "next/link";
import { ERAS, eraHref } from "@/data/site";

/** Horizontal strip of all eras with the current one highlighted. */
export function EraRail({ current }: { current: string }) {
  const idx = ERAS.findIndex((e) => e.slug === current);
  return (
    <nav aria-label="Epoche della storia dell'AI" className="border-b bg-ink-900/60" style={{ borderColor: "var(--line)" }}>
      <ol className="wrap flex gap-1 overflow-x-auto py-3 [scrollbar-width:none]">
        {ERAS.map((e, i) => {
          const active = e.slug === current;
          return (
            <li key={e.slug} className="shrink-0">
              <Link
                href={eraHref(e.slug)}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 items-center gap-2 rounded-full px-3 text-sm transition-colors ${active ? "bg-electric/15 text-fg" : i < idx ? "text-fg-muted hover:text-fg" : "text-fg-dim hover:text-fg"}`}
              >
                <span className={`font-mono text-xs ${active ? "text-cyan" : ""}`}>{e.num}</span>
                <span className="whitespace-nowrap">{e.short}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
