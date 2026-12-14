import type { Metadata } from "next";
import Link from "next/link";
import { LAB, labHref } from "@/data/site";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Laboratorio: simulatori interattivi",
  description: "Quattro esperimenti nel browser: una rete neurale, un classificatore che impara, la self-attention e la generazione di testo token per token.",
};

const ICONS: Record<string, React.ReactNode> = {
  "rete-neurale": <g><circle cx="8" cy="10" r="3" /><circle cx="8" cy="30" r="3" /><circle cx="24" cy="6" r="3" /><circle cx="24" cy="20" r="3" /><circle cx="24" cy="34" r="3" /><circle cx="38" cy="20" r="3" /><path d="M11 10l10-4M11 10l10 10M11 30l10-10M11 30l10 4M27 6l8 14M27 20h8M27 34l8-14" /></g>,
  classificatore: <g><path d="M4 36 38 4" strokeDasharray="3 3" /><circle cx="10" cy="12" r="2.5" /><circle cx="16" cy="6" r="2.5" /><circle cx="6" cy="22" r="2.5" /><rect x="26" y="28" width="5" height="5" /><rect x="33" y="20" width="5" height="5" /><rect x="20" y="33" width="5" height="5" /></g>,
  attention: <g><rect x="2" y="28" width="9" height="7" rx="2" /><rect x="15" y="28" width="9" height="7" rx="2" /><rect x="28" y="28" width="9" height="7" rx="2" /><path d="M6 28C6 10 32 10 32 28M19 28c0-10 13-10 13 0" /></g>,
  "generazione-testo": <g><path d="M4 10h18M4 18h12" /><rect x="4" y="26" width="8" height="8" rx="2" /><path d="M16 34V26M22 34V22M28 34V28M34 34V18" /></g>,
};

export default function LabPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Laboratorio" }]}
        eyebrow="Sperimenta"
        title={<>Il <span className="text-gradient">laboratorio</span> dell&apos;AI</>}
        lead="Leggere come funziona un modello è utile; vederlo reagire alle tue scelte lo è di più. Ogni simulatore è una dimostrazione semplificata, costruita per far capire un'idea alla volta."
      >
        <p className="demo-badge mt-6">Dimostrazioni didattiche, non modelli reali</p>
      </PageHeader>
      <section className="wrap py-16">
        <ul className="grid gap-4 md:grid-cols-2">
          {LAB.map((l, i) => (
            <li key={l.slug}>
              <Link href={labHref(l.slug)} className="card group flex h-full gap-6 !p-8">
                <svg width="56" height="56" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden className="shrink-0 text-electric-soft transition-colors group-hover:text-cyan">{ICONS[l.slug]}</svg>
                <div>
                  <p className="font-mono text-xs text-fg-dim">Esperimento {String(i + 1).padStart(2, "0")} · {l.tag}</p>
                  <h2 className="h-card mt-2 text-xl">{l.title}</h2>
                  <p className="mt-2 text-fg-muted">{l.text}</p>
                  <span className="mt-5 inline-block text-sm text-electric-soft">Apri il simulatore <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
