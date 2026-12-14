import Link from "next/link";
import { ERAS, LAB, eraHref, labHref } from "@/data/site";

const RELATED_ERAS = ["nascita-ai", "machine-learning", "deep-learning"];

/** Footer block shared by the two lab pages: related eras + the other simulator. */
export function LabRelated({ other }: { other: "rete-neurale" | "classificatore" }) {
  const lab = LAB.find((l) => l.slug === other)!;
  const eras = ERAS.filter((e) => RELATED_ERAS.includes(e.slug));
  return (
    <section aria-labelledby="collegamenti" className="wrap mt-20 mb-24">
      <h2 id="collegamenti" className="h-card">Da qui puoi andare a</h2>
      <div className="mt-5 grid gap-4 md:grid-cols-[1.2fr_2fr]">
        <Link href={labHref(lab.slug)} className="card glow-electric flex flex-col gap-2">
          <span className="font-mono text-xs text-cyan">Altro simulatore</span>
          <span className="h-card">{lab.title}</span>
          <span className="text-sm text-fg-muted">{lab.text}</span>
        </Link>
        <ul className="grid gap-4 sm:grid-cols-3">
          {eras.map((e) => (
            <li key={e.slug} className="h-full">
              <Link href={eraHref(e.slug)} className="card flex h-full flex-col gap-2">
                <span className="font-mono text-xs text-fg-dim">{e.period}</span>
                <span className="h-card">{e.short}</span>
                <span className="text-sm text-fg-muted">{e.tagline}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
