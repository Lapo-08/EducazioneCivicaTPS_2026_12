"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { useMotionPref } from "@/components/layout/MotionPreference";
import { attention, defaultFocus, embedding, MAX_TOKENS, ROLE_LABEL, tokenize, type Head, type Token } from "./attention/logic";
import { AttentionHeatmap } from "./AttentionHeatmap";

const PRESETS = [
  "Il gatto non è salito sul tavolo perché era troppo stanco.",
  "Maria ha dato il libro a Luca perché lui lo voleva leggere.",
  "La rete neurale impara dai dati e poi li usa per fare previsioni.",
  "Il cane rincorre il gatto e il gatto scappa sull'albero.",
  "Il Transformer elabora tutte le parole della frase contemporaneamente.",
];

const HEADS: { id: Head; label: string; rule: string }[] = [
  { id: "posizione", label: "Posizione", rule: "Guarda soprattutto il token precedente e quelli vicini, qualunque cosa dicano." },
  { id: "sintassi", label: "Sintassi", rule: "Collega articoli e preposizioni al nome che segue, il verbo al suo soggetto, i pezzi della stessa parola tra loro." },
  { id: "riferimenti", label: "Riferimenti", rule: "Collega pronomi e verbi al nome di cui parlano e le parole ripetute tra loro." },
];

const ROW = 44; // px: each row of the arc diagram is a 44px touch target
const TINTS = ["bg-electric/15 border-electric/35", "bg-violet/15 border-violet/35", "bg-cyan/10 border-cyan/30"];

const pct = (w: number) => `${(w * 100).toFixed(w > 0 && w < 0.1 ? 1 : 0).replace(".", ",")}%`;

function Piece({ t }: { t: Token }) {
  return (
    <>
      {t.space && <span aria-hidden className="mr-px text-fg-dim">▁</span>}
      {t.text}
    </>
  );
}

/** One label that reads well for screen readers: «gatto». */
const say = (t: Token) => `«${t.text}»`;

export function AttentionLab() {
  const { reduced } = useMotionPref();
  const [text, setText] = useState(PRESETS[0]);
  const [picked, setPicked] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [head, setHead] = useState<Head>("riferimenti");
  const [temperature, setTemperature] = useState(1);
  const [causal, setCausal] = useState(false);

  const tokens = useMemo(() => tokenize(text), [text]);
  const truncated = useMemo(() => tokenize(text, Infinity).length > MAX_TOKENS, [text]);
  const weights = useMemo(() => attention(tokens, head, temperature, causal), [tokens, head, temperature, causal]);
  const sel = picked !== null && picked < tokens.length ? picked : defaultFocus(tokens);
  const row = weights[sel] ?? [];
  const ranked = row.map((w, j) => ({ w, j })).filter((x) => !(causal && x.j > sel)).sort((a, b) => b.w - a.w);
  const shown = tokens[hovered ?? sel];

  const changeText = (v: string) => { setText(v); setPicked(null); setHovered(null); };

  const summary = tokens.length
    ? `${say(tokens[sel])} presta più attenzione a ${ranked.slice(0, 3).map((x) => `${say(tokens[x.j])} (${pct(x.w)})`).join(", ")}.`
    : "";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
        <span className="demo-badge self-start">Demo didattica</span>
        <p className="text-sm text-fg-muted">
          Visualizzazione didattica: i pesi sono calcolati con regole semplici e non sono i pesi reali di un modello addestrato.
        </p>
      </div>

      {/* 1. Input */}
      <section aria-labelledby="att-input" className="card p-5 sm:p-6">
        <label id="att-input" htmlFor="att-text" className="h-card block">Scrivi una frase</label>
        <input
          id="att-text"
          type="text"
          value={text}
          maxLength={200}
          onChange={(e) => changeText(e.target.value)}
          className="mt-3 min-h-12 w-full rounded-xl border bg-ink-900 px-4 text-base text-fg placeholder:text-fg-dim focus-visible:outline-offset-1"
          style={{ borderColor: "var(--line-strong)" }}
          placeholder="Per esempio: il cane dorme perché è stanco."
          autoComplete="off"
          spellCheck={false}
        />
        <p id="att-presets" className="mt-4 text-sm text-fg-dim">Oppure scegli un esempio:</p>
        <ul aria-labelledby="att-presets" className="mt-2 flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <li key={p}>
              <button
                type="button"
                onClick={() => changeText(p)}
                aria-pressed={text === p}
                className="btn btn-ghost h-auto min-h-11 max-w-full rounded-2xl py-2 text-left text-[0.8125rem] leading-snug text-fg-muted aria-pressed:border-electric aria-pressed:text-fg"
              >
                {p}
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* 2. Tokens + embedding */}
      <section aria-labelledby="att-tokens" className="card p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 id="att-tokens" className="h-card">I token</h3>
          <p className="font-mono text-xs text-fg-dim">
            {tokens.length} token da {text.length} caratteri{truncated && `, mostro solo i primi ${MAX_TOKENS}`}
          </p>
        </div>
        <p className="mt-1 text-sm text-fg-dim">
          Il simbolo <span className="font-mono text-fg-muted">▁</span> indica lo spazio che precede la parola: nei tokenizer reali fa parte del token. Tocca un token per vedere a chi presta attenzione.
        </p>
        {tokens.length === 0 ? (
          <p className="mt-5 rounded-xl border border-dashed p-4 text-sm text-fg-muted" style={{ borderColor: "var(--line-strong)" }}>
            Scrivi almeno una parola nel campo sopra per vederla divisa in token.
          </p>
        ) : (
          <div className="mt-5 grid gap-5 md:grid-cols-[minmax(0,1fr)_15rem]">
            <ol className="flex flex-wrap items-start gap-y-2" aria-label="Sequenza di token">
              {tokens.map((t, i) => (
                <li key={i} className={t.cont ? "ml-px" : i === 0 ? "" : "ml-2"}>
                  <button
                    type="button"
                    onClick={() => setPicked(i)}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(i)}
                    onPointerLeave={() => setHovered(null)}
                    onFocus={() => setHovered(i)}
                    onBlur={() => setHovered(null)}
                    aria-pressed={i === sel}
                    aria-label={`${t.space ? "spazio e " : ""}${t.text}, id ${t.id}${t.cont ? ", continua la parola precedente" : ""}`}
                    className={`flex min-h-11 min-w-11 flex-col items-center justify-center border px-2.5 py-1 transition-[transform,background-color,box-shadow] duration-150 ease-out active:scale-[0.96] ${TINTS[i % 3]} ${t.cont ? "rounded-l-sm rounded-r-lg" : tokens[i + 1]?.cont ? "rounded-l-lg rounded-r-sm" : "rounded-lg"} ${i === sel ? "ring-2 ring-electric-soft ring-offset-2 ring-offset-ink-850" : "hover:bg-ink-700"}`}
                  >
                    <span className="whitespace-pre text-[0.9375rem] leading-tight text-fg"><Piece t={t} /></span>
                    <span className="font-mono text-[0.625rem] leading-tight text-fg-dim tabular-nums">{t.id}</span>
                  </button>
                </li>
              ))}
            </ol>

            {shown && <TokenInfo t={shown} />}
          </div>
        )}
      </section>

      {/* 3. Attention */}
      {tokens.length > 0 && (
        <section aria-labelledby="att-weights" className="card p-5 sm:p-6">
          <h3 id="att-weights" className="h-card">L&apos;attenzione</h3>

          <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto] lg:items-start">
            <fieldset>
              <legend className="text-sm font-medium text-fg">Testa di attenzione</legend>
              <div className="mt-2 grid grid-cols-3 gap-1 rounded-full border p-1" style={{ borderColor: "var(--line-strong)" }}>
                {HEADS.map((h) => (
                  <label
                    key={h.id}
                    className="relative flex min-h-11 cursor-pointer items-center justify-center rounded-full px-2 text-sm text-fg-muted transition-colors duration-150 hover:text-fg has-checked:bg-electric has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-cyan"
                  >
                    <input type="radio" name="att-head" value={h.id} checked={head === h.id} onChange={() => setHead(h.id)} className="sr-only" />
                    {h.label}
                  </label>
                ))}
              </div>
              <p className="mt-2 text-sm text-fg-dim">{HEADS.find((h) => h.id === head)!.rule}</p>
            </fieldset>

            <div>
              <label htmlFor="att-temp" className="flex items-baseline justify-between gap-2 text-sm font-medium text-fg">
                Temperatura della softmax
                <span className="font-mono text-xs text-cyan tabular-nums">{temperature.toFixed(1).replace(".", ",")}</span>
              </label>
              <input
                id="att-temp" type="range" min={0.2} max={3} step={0.1} value={temperature}
                onChange={(e) => setTemperature(Number(e.target.value))}
                aria-describedby="att-temp-hint"
                className="mt-2 h-11 w-full cursor-pointer accent-electric"
              />
              <p id="att-temp-hint" className="flex justify-between text-xs text-fg-dim">
                <span>bassa: attenzione concentrata</span><span>alta: distribuita</span>
              </p>
            </div>

            <div>
              <span id="att-causal-label" className="text-sm font-medium text-fg">Maschera causale (stile GPT)</span>
              <button
                type="button"
                role="switch"
                aria-checked={causal}
                aria-labelledby="att-causal-label"
                onClick={() => setCausal((c) => !c)}
                className="mt-2 flex min-h-11 items-center gap-3 rounded-full border px-3 text-sm text-fg-muted transition-colors duration-150 hover:bg-ink-800"
                style={{ borderColor: "var(--line-strong)" }}
              >
                <span aria-hidden className={`relative h-6 w-10 rounded-full transition-colors duration-200 ${causal ? "bg-electric" : "bg-ink-600"}`}>
                  <span className={`absolute top-1 left-1 h-4 w-4 rounded-full bg-white transition-transform duration-200 ease-[var(--ease-out-quart)] ${causal ? "translate-x-4" : ""}`} />
                </span>
                {causal ? "Attiva: solo i precedenti" : "Spenta: vede tutto"}
              </button>
            </div>
          </div>

          <p aria-live="polite" className="mt-6 text-pretty text-fg">
            {summary}
          </p>

          <div className="mt-5 grid gap-8 lg:grid-cols-2">
            <Arcs tokens={tokens} row={row} sel={sel} causal={causal} reduced={reduced} onSelect={setPicked} />

            <div className="space-y-8">
              <div>
                <h4 className="text-sm font-medium text-fg">Pesi di {say(tokens[sel])}, dal più alto</h4>
                <ol className="mt-3 space-y-1.5">
                  {ranked.slice(0, 8).map(({ w, j }) => (
                    <li key={j} className="grid grid-cols-[6.5rem_minmax(0,1fr)_3.25rem] items-center gap-3 text-sm">
                      <span className="truncate text-fg-muted"><Piece t={tokens[j]} />{j === sel && <span className="text-fg-dim"> (sé)</span>}</span>
                      <span aria-hidden className="h-2 overflow-hidden rounded-full bg-ink-700">
                        <span className="block h-full origin-left rounded-full bg-violet transition-transform duration-250 ease-[var(--ease-out-quart)]" style={{ transform: `scaleX(${w})` }} />
                      </span>
                      <span className="text-right font-mono text-xs text-fg tabular-nums">{pct(w)}</span>
                    </li>
                  ))}
                </ol>
                {ranked.length > 8 && (
                  <p className="mt-2 text-xs text-fg-dim">
                    Altri {ranked.length - 8} token: {pct(ranked.slice(8).reduce((s, x) => s + x.w, 0))} in tutto. La somma fa sempre 100%.
                  </p>
                )}
              </div>
              <AttentionHeatmap tokens={tokens} weights={weights} sel={sel} causal={causal} />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

function TokenInfo({ t }: { t: Token }) {
  const v = embedding(t);
  return (
    <aside aria-label="Dettagli del token" className="rounded-xl border bg-ink-900/70 p-4" style={{ borderColor: "var(--line)" }}>
      <p className="text-lg text-fg"><Piece t={t} /></p>
      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-xs">
        <dt className="text-fg-dim">ID</dt><dd className="font-mono text-fg-muted tabular-nums">{t.id}</dd>
        <dt className="text-fg-dim">Categoria stimata</dt><dd className="text-fg-muted">{ROLE_LABEL[t.role]}</dd>
        <dt className="text-fg-dim">Tipo</dt><dd className="text-fg-muted">{t.cont ? "pezzo di parola" : t.space ? "inizio parola, con spazio" : "inizio parola"}</dd>
      </dl>
      <p className="mt-3 text-xs text-fg-dim">Embedding: 8 numeri (nei modelli reali sono migliaia)</p>
      <svg viewBox="0 0 160 56" className="mt-1 w-full" role="img" aria-label={`Vettore: ${v.map((x) => x.toFixed(2).replace(".", ",")).join("; ")}`}>
        <line x1={0} x2={160} y1={28} y2={28} stroke="var(--line-strong)" />
        {v.map((x, d) => (
          <rect
            key={d}
            x={d * 20 + 4} width={12} rx={2}
            y={x >= 0 ? 28 - x * 26 : 28} height={Math.max(1, Math.abs(x) * 26)}
            fill={x >= 0 ? "var(--color-cyan)" : "var(--color-violet)"}
            style={{ transition: "y 200ms ease, height 200ms ease" }}
          />
        ))}
      </svg>
      <p aria-hidden className="mt-1 grid grid-cols-8 text-center font-mono text-[0.5625rem] text-fg-dim tabular-nums">
        {v.map((x, d) => <span key={d}>{x.toFixed(1).replace(".", ",").replace("-", "−")}</span>)}
      </p>
    </aside>
  );
}

function Arcs({ tokens, row, sel, causal, reduced, onSelect }: {
  tokens: Token[]; row: number[]; sel: number; causal: boolean; reduced: boolean; onSelect: (i: number) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const height = tokens.length * ROW;
  const y = (i: number) => i * ROW + ROW / 2;
  const max = Math.max(...row, 1e-9);

  return (
    <div>
      <p className="mb-3 flex justify-between text-xs text-fg-dim">
        <span>Chi guarda (query)</span><span>Chi viene guardato (key)</span>
      </p>
      <div className="grid grid-cols-[minmax(0,6.5rem)_minmax(2.5rem,1fr)_minmax(0,6.5rem)]">
        <ol aria-label="Scegli il token che guarda">
          {tokens.map((t, i) => (
            <li key={i}>
              <button
                type="button"
                onClick={() => onSelect(i)}
                aria-pressed={i === sel}
                className={`flex h-11 w-full items-center justify-end truncate rounded-lg px-2 text-right text-sm transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.97] ${i === sel ? "bg-electric/20 text-fg" : "text-fg-muted hover:bg-ink-800 hover:text-fg"}`}
              >
                <span className="truncate"><Piece t={t} /></span>
              </button>
            </li>
          ))}
        </ol>

        <div ref={box} className="relative" style={{ height }}>
          {width > 0 && (
            <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden className="absolute inset-0 overflow-visible">
              {row.map((w, j) => {
                if (w < 0.004) return null;
                const y0 = y(sel), y1 = y(j);
                return (
                  <motion.path
                    key={`${sel}-${j}`}
                    d={`M 2 ${y0} C ${width * 0.55} ${y0}, ${width * 0.45} ${y1}, ${width - 2} ${y1}`}
                    fill="none"
                    stroke="var(--color-violet)"
                    strokeLinecap="round"
                    initial={reduced ? false : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.15 + 0.85 * (w / max), strokeWidth: 1 + 10 * w }}
                    transition={reduced ? { duration: 0 } : { duration: 0.3, ease: [0.23, 1, 0.32, 1], delay: Math.min(j, 12) * 0.01 }}
                  />
                );
              })}
              <circle cx={2} cy={y(sel)} r={4} fill="var(--color-electric-soft)" />
            </svg>
          )}
        </div>

        <ol aria-label="Peso ricevuto da ogni token">
          {tokens.map((t, j) => {
            const hidden = causal && j > sel;
            return (
              <li key={j} className={`flex h-11 items-center justify-between gap-1.5 px-2 text-sm ${hidden ? "text-fg-dim/60" : "text-fg-muted"}`}>
                <span className={`truncate ${hidden ? "line-through decoration-fg-dim/50" : ""}`}><Piece t={t} /></span>
                <span className="shrink-0 font-mono text-[0.6875rem] tabular-nums" style={{ color: hidden ? undefined : `color-mix(in oklab, var(--color-fg-dim), var(--color-violet) ${Math.round((row[j] / max) * 100)}%)` }}>
                  {hidden ? <span aria-label="nascosto">–</span> : pct(row[j])}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
