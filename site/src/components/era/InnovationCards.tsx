"use client";

import { useState } from "react";
import type { Innovation } from "@/data/types";

/** Clickable cards: one open at a time, detail expands in place (grid-rows trick, no height measuring). */
export function InnovationCards({ items }: { items: Innovation[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {items.map((it, i) => {
        const isOpen = open === i;
        const id = `inn-${i}`;
        return (
          <li key={it.title} className={`card card-link flex flex-col !p-0 ${isOpen ? "glow-electric md:col-span-2" : ""}`}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={id}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-start gap-4 rounded-[var(--radius-card)] p-6 text-left"
            >
              <span className="mt-1 font-mono text-xs text-cyan">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1">
                <span className="flex flex-wrap items-baseline gap-x-3">
                  <span className="h-card">{it.title}</span>
                  {it.year && <span className="font-mono text-xs text-fg-dim">{it.year}</span>}
                </span>
                <span className="mt-2 block text-[0.975rem] text-fg-muted">{it.text}</span>
              </span>
              <span aria-hidden className={`mt-1 grid size-8 shrink-0 place-items-center rounded-full border text-fg-muted transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} style={{ borderColor: "var(--line-strong)" }}>+</span>
            </button>
            <div id={id} role="region" aria-label={it.title} className={`grid transition-[grid-template-rows] duration-300 ease-[var(--ease-out-quart)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <p className="prose-ai mx-6 mb-6 border-t pt-4 sm:ml-14" style={{ borderColor: "var(--line)" }}>{it.detail}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
