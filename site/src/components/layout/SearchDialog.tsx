"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { SEARCH_INDEX } from "@/data/search";

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

/** Client-side search over a static index (eras, glossary, pages). Native <dialog> handles focus trap + Esc. */
export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState("");

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const results = useMemo(() => {
    const words = norm(q).split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return SEARCH_INDEX
      .map((e) => {
        const t = norm(e.title), b = norm(e.text);
        let score = 0;
        for (const w of words) {
          if (t.includes(w)) score += 3;
          else if (b.includes(w)) score += 1;
          else return null;
        }
        return { e, score };
      })
      .filter((x): x is { e: (typeof SEARCH_INDEX)[number]; score: number } => x !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12)
      .map((x) => x.e);
  }, [q]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
      aria-label="Cerca nel sito"
      className="m-auto mt-[12vh] w-[min(40rem,calc(100vw-2rem))] rounded-2xl border bg-ink-900 p-0 text-fg shadow-2xl backdrop:bg-ink-950/70 backdrop:backdrop-blur-sm"
      style={{ borderColor: "var(--line-strong)" }}
    >
      <div className="flex items-center gap-3 border-b px-4" style={{ borderColor: "var(--line)" }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden className="text-fg-dim"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <label htmlFor="site-search" className="sr-only">Cerca un argomento</label>
        <input
          id="site-search"
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Cerca: Turing, perceptron, token, RLHF…"
          className="h-14 w-full bg-transparent text-base outline-none placeholder:text-fg-dim"
          autoComplete="off"
        />
        <button type="button" onClick={onClose} className="chip shrink-0 hover:text-fg">Esc</button>
      </div>
      <div className="max-h-[60vh] overflow-y-auto p-2" aria-live="polite">
        {q && results.length === 0 && <p className="px-3 py-6 text-sm text-fg-muted">Nessun risultato per «{q}». Prova un termine più generico.</p>}
        {!q && <p className="px-3 py-6 text-sm text-fg-muted">Cerca tra epoche storiche, glossario, laboratorio e approfondimenti.</p>}
        <ul>
          {results.map((r) => (
            <li key={r.href + r.title}>
              <Link href={r.href} onClick={onClose} className="block rounded-xl px-3 py-3 hover:bg-ink-800 focus-visible:bg-ink-800">
                <span className="flex items-baseline justify-between gap-3">
                  <span className="font-medium">{r.title}</span>
                  <span className="shrink-0 font-mono text-[11px] text-fg-dim">{r.section}</span>
                </span>
                <span className="mt-0.5 line-clamp-1 block text-sm text-fg-muted">{r.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}
