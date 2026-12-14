import Link from "next/link";

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Percorso" className="font-mono text-xs text-fg-dim">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <li><Link href="/" className="hover:text-fg">Home</Link></li>
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-2">
            <span aria-hidden>/</span>
            {it.href ? <Link href={it.href} className="hover:text-fg">{it.label}</Link> : <span aria-current="page" className="text-fg-muted">{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
