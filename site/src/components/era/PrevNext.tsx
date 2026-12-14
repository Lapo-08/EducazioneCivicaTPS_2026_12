import Link from "next/link";

type L = { href: string; label: string; meta: string } | null;

export function PrevNext({ prev, next }: { prev: L; next: L }) {
  return (
    <nav aria-label="Pagina precedente e successiva" className="grid gap-4 sm:grid-cols-2">
      {prev ? (
        <Link href={prev.href} className="card group block">
          <span className="font-mono text-xs text-fg-dim">← Precedente · {prev.meta}</span>
          <span className="h-card mt-2 block group-hover:text-electric-soft">{prev.label}</span>
        </Link>
      ) : <span />}
      {next && (
        <Link href={next.href} className="card group block text-right sm:col-start-2">
          <span className="font-mono text-xs text-fg-dim">Successivo · {next.meta} →</span>
          <span className="h-card mt-2 block group-hover:text-electric-soft">{next.label}</span>
        </Link>
      )}
    </nav>
  );
}
