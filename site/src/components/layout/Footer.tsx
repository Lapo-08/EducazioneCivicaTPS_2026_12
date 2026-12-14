import Link from "next/link";
import { ERAS, eraHref, LAB, labHref } from "@/data/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t bg-ink-900" style={{ borderColor: "var(--line)" }}>
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-semibold text-fg">L&apos;evoluzione dell&apos;<span className="text-gradient">Intelligenza Artificiale</span></p>
          <p className="mt-3 text-sm text-fg-muted">Un progetto divulgativo per capire da dove arriva l&apos;AI e come funzionano i modelli che usiamo oggi.</p>
        </div>
        <FooterCol title="Storia" links={ERAS.map((e) => ({ href: eraHref(e.slug), label: `${e.num} · ${e.short}` }))} />
        <FooterCol title="Laboratorio" links={LAB.map((l) => ({ href: labHref(l.slug), label: l.title }))} />
        <FooterCol
          title="Approfondimenti"
          links={[
            { href: "/come-funziona-llm/", label: "Come funziona un LLM" },
            { href: "/confronto-modelli/", label: "Confronto tra modelli" },
            { href: "/applicazioni/", label: "Applicazioni pratiche" },
            { href: "/glossario/", label: "Glossario" },
            { href: "/risorse/", label: "Risorse e crediti" },
          ]}
        />
      </div>
      <div className="wrap divider flex flex-col gap-2 py-6 text-xs text-fg-dim sm:flex-row sm:justify-between">
        <p>Progetto didattico · Educazione Civica 2026. Le simulazioni sono dimostrazioni semplificate, non modelli reali.</p>
        <p>Immagini storiche: Wikimedia Commons, crediti in <Link href="/risorse/#crediti" className="underline underline-offset-2 hover:text-fg">Risorse</Link>.</p>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="eyebrow">{title}</p>
      <ul className="mt-4 space-y-1 text-sm">
        {links.map((l) => (
          <li key={l.href}><Link href={l.href} className="inline-block py-1 text-fg-muted transition-colors hover:text-fg">{l.label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
