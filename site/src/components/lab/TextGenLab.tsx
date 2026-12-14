"use client";

import { useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { useMotionPref } from "@/components/layout/MotionPreference";
import { CORPUS } from "./textgen/corpus";
import { candidates, display, isPunct, nextDistribution, sample, tokenize, train, type Candidate, type Distribution, type Level } from "./textgen/model";

const MODEL = train(CORPUS);
const EXAMPLES = ["L'intelligenza artificiale", "Le reti neurali", "Nel 1956", "Il Transformer", "Un modello linguistico"];
const MAX_GENERATED = 60;
const SHOWN = 8;

type Step = { token: string; p: number; level: Level; context: string[] };
type Strategy = "greedy" | "sample";

const pct = (p: number) => `${(p * 100).toFixed(p > 0 && p < 0.1 ? 1 : 0).replace(".", ",")}%`;
const num = (x: number) => x.toFixed(1).replace(".", ",");
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Colour bands for "how expected was this token when it was picked". */
const BANDS = [
  { min: 0.5, label: "molto probabile (50% o più)", cls: "bg-cyan/15 text-cyan decoration-cyan/50" },
  { min: 0.2, label: "probabile (20–50%)", cls: "bg-electric/20 text-electric-soft decoration-electric-soft/50" },
  { min: 0.05, label: "poco probabile (5–20%)", cls: "bg-violet/20 text-[#c2a6ff] decoration-violet/60" },
  { min: 0, label: "sorprendente (meno del 5%)", cls: "bg-signal-warn/15 text-signal-warn decoration-signal-warn/60" },
];
const band = (p: number) => BANDS.find((b) => p >= b.min)!;

function temperatureNote(t: number) {
  if (t < 0.5) return "Temperatura bassa: quasi tutta la probabilità finisce sul token più probabile. Il testo diventa prevedibile e tende a ripetersi.";
  if (t <= 1.2) return t === 1
    ? "Temperatura 1: le probabilità restano esattamente quelle stimate dal modello."
    : "Temperatura vicina a 1: le probabilità restano simili a quelle stimate dal modello.";
  return "Temperatura alta: le probabilità si appiattiscono e i token rari diventano più probabili. Il testo è più vario ma spesso perde il filo.";
}

const quote = (ws: string[]) => `«${ws.map((w) => (w === "." ? "inizio frase" : w)).join(" ")}»`;

export function TextGenLab() {
  const { reduced } = useMotionPref();
  const [prompt, setPrompt] = useState(EXAMPLES[0]);
  const [steps, setSteps] = useState<Step[]>([]);
  const [strategy, setStrategy] = useState<Strategy>("sample");
  const [temperature, setTemperature] = useState(1);
  const [topK, setTopK] = useState(8);
  const [busy, setBusy] = useState(false);
  const [picking, setPicking] = useState<string | null>(null);
  const [inspect, setInspect] = useState<number | null>(null);
  const [announce, setAnnounce] = useState("");
  const run = useRef(0); // bumping it cancels a running "Genera 10 token"

  const promptTokens = useMemo(() => tokenize(prompt), [prompt]);
  const unknown = promptTokens.filter((t) => !MODEL.index.has(t));
  const history = [...promptTokens, ...steps.map((s) => s.token)];
  const historyKey = history.join(" "); // tokens never contain spaces
  const dist = useMemo(() => nextDistribution(MODEL, historyKey ? historyKey.split(" ") : []), [historyKey]);
  const cands = useMemo(() => candidates(MODEL, dist.probs, temperature, topK), [dist, temperature, topK]);
  const full = steps.length >= MAX_GENERATED;
  const lastUnknown = history.length > 0 && !MODEL.index.has(history[history.length - 1]);

  const reset = () => { run.current++; setSteps([]); setBusy(false); setPicking(null); setInspect(null); };
  const changePrompt = (v: string) => { setPrompt(v); reset(); setAnnounce(""); };

  const add = (prev: Step[], c: Candidate, d: Distribution): Step[] => [...prev, { token: c.token, p: c.p, level: d.level, context: d.context }];

  async function generate(count: number) {
    const id = ++run.current;
    setBusy(true);
    let gen = steps;
    for (let i = 0; i < count && gen.length < MAX_GENERATED; i++) {
      const d = nextDistribution(MODEL, [...promptTokens, ...gen.map((s) => s.token)]);
      const cs = candidates(MODEL, d.probs, temperature, topK);
      const c = strategy === "greedy" ? cs[0] : sample(cs, Math.random());
      if (!reduced) {
        setPicking(c.token); // the chosen bar lights up before the token joins the text
        await wait(count > 1 ? 160 : 280);
        if (run.current !== id) return;
      }
      gen = add(gen, c, d);
      setSteps(gen);
      setPicking(null);
      setAnnounce(`Aggiunto «${c.token}», probabilità ${pct(c.p)}.`);
      if (!reduced && count > 1) await wait(90);
      if (run.current !== id) return;
    }
    if (count > 1) setAnnounce(`Generati ${count} token. Ultimo: «${gen[gen.length - 1]?.token}».`);
    setBusy(false);
  }

  const choose = (c: Candidate) => {
    if (busy || full) return;
    setSteps((s) => add(s, c, dist));
    setAnnounce(`Hai scelto «${c.token}», probabilità ${pct(c.p)}.`);
  };

  const inspected = inspect !== null ? steps[inspect] : undefined;
  const restMass = cands.slice(SHOWN).reduce((s, c) => s + c.p, 0);
  const maxP = cands[0]?.p ?? 1;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-3">
        <span className="demo-badge shrink-0 self-start">Demo didattica</span>
        <p className="text-sm text-fg-muted">
          Questo non è un vero LLM: è un modello a n-grammi addestrato qui, nel tuo browser, su {CORPUS.length} frasi.
          Un LLM reale usa un Transformer con miliardi di parametri e vocabolari di circa 100.000 token, ma il principio è lo
          stesso: stimare una distribuzione di probabilità sul prossimo token, sceglierne uno e ripetere.
        </p>
      </div>

      {/* Prompt */}
      <section aria-labelledby="tg-prompt-label" className="card p-5 sm:p-6">
        <label id="tg-prompt-label" htmlFor="tg-prompt" className="h-card block">Inizio del testo (prompt)</label>
        <input
          id="tg-prompt" type="text" value={prompt} maxLength={120} autoComplete="off" spellCheck={false}
          onChange={(e) => changePrompt(e.target.value)}
          className="mt-3 min-h-12 w-full rounded-xl border bg-ink-900 px-4 text-base text-fg placeholder:text-fg-dim focus-visible:outline-offset-1"
          style={{ borderColor: "var(--line-strong)" }}
          placeholder="Lascia vuoto per partire da inizio frase"
        />
        <p id="tg-examples" className="mt-4 text-sm text-fg-dim">Prompt di esempio:</p>
        <ul aria-labelledby="tg-examples" className="mt-2 flex flex-wrap gap-2">
          {EXAMPLES.map((e) => (
            <li key={e}>
              <button type="button" onClick={() => changePrompt(e)} aria-pressed={prompt === e} className="btn btn-ghost text-fg-muted aria-pressed:border-electric aria-pressed:text-fg">
                {e}
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-5">
          <p className="text-sm text-fg-dim">Il prompt diviso in token (parole e punteggiatura):</p>
          {promptTokens.length === 0 ? (
            <p className="mt-2 text-sm text-fg-muted">Nessun token: il modello parte come se iniziasse una frase nuova.</p>
          ) : (
            <ol className="mt-2 flex flex-wrap gap-1.5" aria-label="Token del prompt">
              {promptTokens.map((t, i) => {
                const unk = !MODEL.index.has(t);
                return (
                  <li key={i} className={`chip ${unk ? "border-dashed border-signal-warn/60 text-signal-warn" : "text-fg"}`}>
                    {t}{unk && <span className="sr-only"> (parola sconosciuta)</span>}
                  </li>
                );
              })}
            </ol>
          )}
          {unknown.length > 0 && (
            <p className="mt-2 text-xs text-signal-warn">
              Bordo tratteggiato: {unknown.length === 1 ? "parola che non compare" : "parole che non compaiono"} nel corpus di addestramento.
            </p>
          )}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-7">
          {/* Generated text */}
          <section aria-labelledby="tg-out" className="card p-5 sm:p-6">
            <h3 id="tg-out" className="h-card">Testo generato</h3>
            <p className="mt-4 min-h-24 rounded-xl border bg-ink-900/60 p-4 text-lg leading-[2.1] text-pretty" style={{ borderColor: "var(--line)" }}>
              <span className="text-fg">{prompt.trim() || <span className="text-fg-dim">(inizio frase)</span>}</span>
              {steps.map((s, k) => {
                const prev = k === 0 ? promptTokens[promptTokens.length - 1] : steps[k - 1].token;
                const space = !(isPunct(s.token) || prev?.endsWith("'"));
                const b = band(s.p);
                return (
                  <span key={k}>
                    {space && " "}
                    <motion.button
                      type="button"
                      initial={reduced ? false : { opacity: 0, y: 6, filter: "blur(3px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{ duration: reduced ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
                      onPointerEnter={(e) => e.pointerType === "mouse" && setInspect(k)}
                      onFocus={() => setInspect(k)}
                      onClick={() => setInspect(k)}
                      aria-describedby="tg-inspect"
                      aria-label={`${s.token}, probabilità ${pct(s.p)}`}
                      className={`rounded px-0.5 underline decoration-2 underline-offset-[5px] ${b.cls} ${inspect === k ? "ring-1 ring-current" : ""}`}
                    >
                      {display(MODEL, s.token, prev)}
                    </motion.button>
                  </span>
                );
              })}
              {busy && !reduced && <span aria-hidden className="ml-1 inline-block h-5 w-0.5 translate-y-1 animate-pulse bg-electric-soft" />}
            </p>

            <p id="tg-inspect" className="mt-3 min-h-10 text-sm text-fg-muted" aria-live="polite">
              {inspected
                ? <>«{inspected.token}» aveva probabilità <strong className="font-mono text-fg">{pct(inspected.p)}</strong> quando è stato scelto, calcolata con un {inspected.level}{inspected.context.length > 0 && <> (contesto {quote(inspected.context)})</>}.</>
                : steps.length > 0 ? "Passa sopra o tocca una parola generata per vedere con che probabilità è stata scelta." : "Premi «Genera il prossimo token» oppure tocca uno dei candidati qui sotto."}
            </p>

            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-fg-dim" aria-label="Legenda dei colori">
              {BANDS.map((b) => (
                <li key={b.label} className="flex items-center gap-1.5">
                  <span aria-hidden className={`inline-block h-3 w-3 rounded-sm ${b.cls}`} />{b.label}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              <button type="button" className="btn btn-primary" onClick={() => generate(1)} disabled={busy || full}>Genera il prossimo token</button>
              <button type="button" className="btn btn-ghost" onClick={() => generate(10)} disabled={busy || full}>Genera 10 token</button>
              <button type="button" className="btn btn-ghost" onClick={() => { reset(); setAnnounce("Testo generato cancellato."); }} disabled={steps.length === 0 && !busy}>Ricomincia</button>
            </div>
            {full && <p className="mt-3 text-sm text-signal-warn">Raggiunto il limite di {MAX_GENERATED} token: premi «Ricomincia».</p>}
            <p className="sr-only" aria-live="polite">{announce}</p>
          </section>

          {/* Candidates */}
          <section aria-labelledby="tg-cands" className="card p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 id="tg-cands" className="h-card">Candidati per il prossimo token</h3>
              <span className="chip">{dist.level}</span>
            </div>
            <p className="mt-1 text-sm text-fg-dim">
              {dist.context.length > 0 ? <>Il modello guarda {quote(dist.context)}.</> : "Il modello non ha contesto utile e usa solo la frequenza delle parole."}{" "}
              Tocca un candidato per sceglierlo tu.
            </p>

            {dist.level === "unigramma" && lastUnknown && (
              <p role="status" className="mt-3 rounded-xl border border-signal-warn/40 bg-signal-warn/10 p-3 text-sm text-fg-muted">
                <strong className="text-signal-warn">«{history[history.length - 1]}» non compare nel corpus.</strong> Il modello non sa cosa viene dopo
                questa parola e ripiega sugli unigrammi: le parole più frequenti in assoluto. Un LLM reale non si blocca così, perché divide
                ogni parola nuova in pezzi che conosce.
              </p>
            )}
            {dist.level === "bigramma" && history.length > 0 && (
              <p className="mt-3 text-sm text-fg-dim">
                Le ultime due parole insieme non compaiono nel corpus, quindi il modello usa solo l&apos;ultima (backoff al bigramma).
              </p>
            )}

            <ol className="mt-4 space-y-1.5">
              {cands.slice(0, SHOWN).map((c, i) => {
                const prev = history[history.length - 1];
                const lit = picking === c.token;
                return (
                  <li key={c.token}>
                    <button
                      type="button"
                      onClick={() => choose(c)}
                      disabled={busy || full}
                      aria-label={`Scegli «${c.token}», probabilità ${pct(c.p)}`}
                      className={`grid min-h-11 w-full grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)_3.5rem] items-center gap-3 rounded-lg px-2 text-left transition-[background-color,box-shadow,transform] duration-150 ease-out enabled:hover:bg-ink-800 enabled:active:scale-[0.98] disabled:cursor-default ${lit ? "bg-electric/20 shadow-[0_0_0_1px_var(--color-electric-soft)]" : ""}`}
                    >
                      <span className="truncate font-mono text-sm text-fg">
                        {c.token === "." ? "." : display(MODEL, c.token, prev)}
                        {i === 0 && <span className="ml-1.5 font-sans text-[0.6875rem] text-fg-dim">greedy</span>}
                      </span>
                      <span aria-hidden className="relative h-3 overflow-hidden rounded-full bg-ink-700">
                        <span
                          className={`block h-full origin-left rounded-full transition-transform duration-250 ease-[var(--ease-out-quart)] ${lit ? "bg-electric-soft" : "bg-cyan"}`}
                          style={{ transform: `scaleX(${c.p / Math.max(maxP, 0.5)})` }}
                        />
                        <span className="absolute inset-0 transition-transform duration-250 ease-[var(--ease-out-quart)]" style={{ transform: `translateX(${Math.min(1, c.raw / Math.max(maxP, 0.5)) * 100}%)` }}>
                          <span className="absolute top-0 left-0 h-full w-0.5 -translate-x-1/2 bg-fg/70" />
                        </span>
                      </span>
                      <span className="text-right font-mono text-xs text-fg tabular-nums">{pct(c.p)}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <p className="mt-3 text-xs text-fg-dim">
              Barra: probabilità dopo temperatura e top-k. Tacca bianca: probabilità originale del modello.
              {cands.length > SHOWN && <> Altri {cands.length - SHOWN} candidati nel top-k: {pct(restMass)} in tutto.</>}
              {" "}Il vocabolario ha {MODEL.vocab.length} token: il top-k ne tiene {cands.length}.
            </p>
          </section>
        </div>

        {/* Controls */}
        <aside aria-labelledby="tg-controls" className="card space-y-7 p-5 sm:p-6 lg:sticky lg:top-[calc(var(--nav-h)+1.5rem)] lg:col-span-5">
          <h3 id="tg-controls" className="h-card">Come sceglie</h3>

          <fieldset>
            <legend className="text-sm font-medium text-fg">Strategia</legend>
            <div className="mt-2 grid grid-cols-2 gap-1 rounded-full border p-1" style={{ borderColor: "var(--line-strong)" }}>
              {([["greedy", "Greedy"], ["sample", "Campionamento"]] as const).map(([v, label]) => (
                <label key={v} className="flex min-h-11 cursor-pointer items-center justify-center rounded-full px-2 text-sm text-fg-muted transition-colors duration-150 hover:text-fg has-checked:bg-electric has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-cyan">
                  <input type="radio" name="tg-strategy" value={v} checked={strategy === v} onChange={() => setStrategy(v)} className="sr-only" />
                  {label}
                </label>
              ))}
            </div>
            <p className="mt-2 text-sm text-fg-dim">
              {strategy === "greedy"
                ? "Sceglie sempre il token più probabile: stesso prompt, stesso testo."
                : "Estrae a sorte tra i candidati, rispettando le probabilità: ogni volta un testo diverso."}
            </p>
          </fieldset>

          <div>
            <label htmlFor="tg-temp" className="flex items-baseline justify-between text-sm font-medium text-fg">
              Temperatura <span className="font-mono text-xs text-cyan tabular-nums">{num(temperature)}</span>
            </label>
            <input
              id="tg-temp" type="range" min={0.1} max={2} step={0.1} value={temperature}
              onChange={(e) => setTemperature(Number(e.target.value))}
              aria-describedby="tg-temp-note"
              className="mt-2 h-11 w-full cursor-pointer accent-electric"
            />
            <p id="tg-temp-note" className="text-sm text-fg-dim" aria-live="polite">
              {temperatureNote(temperature)}
              {strategy === "greedy" && " Con la strategia greedy la temperatura cambia le barre ma non la scelta: vince sempre il primo."}
            </p>
          </div>

          <div>
            <label htmlFor="tg-topk" className="flex items-baseline justify-between text-sm font-medium text-fg">
              Top-k <span className="font-mono text-xs text-cyan tabular-nums">{topK}</span>
            </label>
            <input
              id="tg-topk" type="range" min={1} max={20} step={1} value={topK}
              onChange={(e) => setTopK(Number(e.target.value))}
              aria-describedby="tg-topk-note"
              className="mt-2 h-11 w-full cursor-pointer accent-electric"
            />
            <p id="tg-topk-note" className="text-sm text-fg-dim">
              {topK === 1
                ? "Con k = 1 resta un solo candidato: anche il campionamento diventa greedy."
                : `Tiene solo i ${topK} token più probabili e ridistribuisce tra loro la probabilità. Gli altri non possono uscire.`}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
