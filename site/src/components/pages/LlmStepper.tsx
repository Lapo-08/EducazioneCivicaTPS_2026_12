"use client";

import { useState } from "react";

const TOKENS = [
  { text: "Il", id: 3_412 },
  { text: " gatto", id: 41_877 },
  { text: " dorme", id: 22_905 },
  { text: " sul", id: 1_536 },
];
// Illustrative numbers only: real models use thousands of dimensions and other ids.
const VECTORS = [
  [0.12, -0.48, 0.91, 0.05],
  [0.83, 0.21, -0.36, 0.64],
  [-0.27, 0.77, 0.14, -0.52],
  [0.09, -0.15, 0.58, 0.33],
];
const ATTENTION = [0.08, 0.31, 0.43, 0.18];
const NEXT = [
  { t: "divano", p: 0.38 },
  { t: "letto", p: 0.22 },
  { t: "tetto", p: 0.11 },
  { t: "tappeto", p: 0.07 },
  { t: "altri token", p: 0.22 },
];

const STAGES = [
  { short: "Testo", title: "1. Il testo entra nel modello", text: "Il punto di partenza è una frase scritta da una persona. Per il modello è solo una sequenza di caratteri: non sa ancora nulla del suo significato." },
  { short: "Token", title: "2. Il testo diventa token", text: "Il tokenizzatore spezza la frase in pezzi (token) e sostituisce ciascuno con un numero, la sua posizione in un vocabolario di decine di migliaia di voci. Lo spazio prima della parola fa parte del token." },
  { short: "Embedding", title: "3. Ogni token diventa un vettore", text: "Ogni numero viene trasformato in un vettore, cioè una lunga lista di numeri appresi durante l'addestramento. Qui ne mostriamo 4; nei modelli reali sono migliaia. Si aggiunge anche un'informazione sulla posizione del token nella frase." },
  { short: "Transformer", title: "4. I blocchi Transformer", text: "I vettori attraversano una pila di blocchi uguali. In ognuno, la self-attention fa «guardare» a ogni token gli altri token; poi uno strato feed-forward rielabora ciascun vettore. Qui vedi quanta attenzione l'ultimo token, «sul», presta agli altri: soprattutto a «dorme» e «gatto»." },
  { short: "Probabilità", title: "5. Le probabilità del prossimo token", text: "Dall'ultimo vettore il modello calcola un punteggio per ogni token del vocabolario; la funzione softmax lo trasforma in probabilità che sommano al 100%. Le parole compatibili con «il gatto dorme sul…» sono in cima." },
  { short: "Nuovo testo", title: "6. Si sceglie un token e si ricomincia", text: "Il modello sceglie un token (con la temperatura si decide quanto rischiare) e lo aggiunge alla frase. Poi l'intero processo riparte con la frase più lunga, un token alla volta, finché la risposta è completa." },
];

export function LlmStepper() {
  const [step, setStep] = useState(0);
  const stage = STAGES[step];
  const last = STAGES.length - 1;

  return (
    <div className="rounded-[var(--radius-card)] border bg-ink-900/80 p-5 sm:p-8" style={{ borderColor: "var(--line-strong)" }}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-sm text-fg-muted">
          Frase di esempio: <span className="text-fg">«Il gatto dorme sul…»</span>
        </p>
        <span className="demo-badge">Esempio illustrativo</span>
      </div>

      {/* Pipeline: each stage is also a button, so the schema doubles as navigation. */}
      <ol className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6" aria-label="Stadi del modello">
        {STAGES.map((s, i) => {
          const state = i === step ? "current" : i < step ? "done" : "todo";
          return (
            <li key={s.short} className="relative">
              <button
                type="button"
                onClick={() => setStep(i)}
                aria-current={state === "current" ? "step" : undefined}
                className={`flex min-h-14 w-full items-center gap-3 rounded-xl border px-3 py-2 text-left text-sm transition-[background-color,border-color,color,box-shadow,transform] duration-200 active:scale-[0.97] ${
                  state === "current"
                    ? "glow-electric border-electric bg-electric/15 text-fg"
                    : state === "done"
                      ? "border-electric/30 bg-ink-850 text-fg-muted hover:bg-ink-800"
                      : "bg-ink-850/60 text-fg-dim hover:bg-ink-800 hover:text-fg-muted"
                }`}
                style={state === "todo" ? { borderColor: "var(--line)" } : undefined}
              >
                <span
                  className={`grid size-7 shrink-0 place-items-center rounded-full font-mono text-xs ${state === "current" ? "bg-electric text-white" : state === "done" ? "bg-electric/25 text-electric-soft" : "bg-ink-700 text-fg-dim"}`}
                  aria-hidden
                >
                  {i + 1}
                </span>
                <span className="font-medium">{s.short}{i === 3 && <span className="font-mono text-xs text-fg-dim"> ×N</span>}</span>
              </button>
              {i < last && (
                <span aria-hidden className={`absolute top-1/2 -right-2 hidden h-px w-2 lg:block ${i < step ? "bg-electric/60" : "bg-ink-600"}`} />
              )}
            </li>
          );
        })}
      </ol>

      <div aria-live="polite" className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div key={`t${step}`} className="page-enter" style={{ animationDuration: "200ms" }}>
          <h3 className="h-card text-xl">{stage.title}</h3>
          <p className="prose-ai mt-3">{stage.text}</p>
        </div>
        <div key={`v${step}`} className="page-enter min-w-0" style={{ animationDuration: "200ms" }}>
          <StageVisual step={step} />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t pt-6" style={{ borderColor: "var(--line)" }}>
        <p className="font-mono text-sm text-fg-dim">Passo {step + 1} di {STAGES.length}</p>
        <div className="flex gap-2">
          <button type="button" className="btn btn-ghost" onClick={() => setStep((s) => s - 1)} disabled={step === 0}>
            Indietro
          </button>
          {step < last ? (
            <button type="button" className="btn btn-primary" onClick={() => setStep((s) => s + 1)}>
              Avanti
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={() => setStep(0)}>
              Ricomincia
            </button>
          )}
        </div>
      </div>
      <p className="mt-4 text-sm text-fg-dim">
        Numeri, vettori e probabilità sono inventati a scopo didattico: servono a mostrare il percorso, non escono da un modello reale.
      </p>
    </div>
  );
}

function StageVisual({ step }: { step: number }) {
  const box = "rounded-xl border bg-ink-950/60 p-4 sm:p-5";
  const line = { borderColor: "var(--line)" };

  if (step === 0)
    return (
      <div className={box} style={line}>
        <p className="font-mono text-2xl text-fg sm:text-3xl">Il gatto dorme sul</p>
        <p className="mt-3 text-sm text-fg-dim">18 caratteri, spazi compresi.</p>
      </div>
    );

  if (step === 1)
    return (
      <ul className={`${box} flex flex-wrap gap-2`} style={line} aria-label="Token e identificativi">
        {TOKENS.map((t) => (
          <li key={t.id} className="rounded-lg border border-cyan/30 bg-cyan/10 px-3 py-2 text-center">
            <span className="block font-mono text-lg whitespace-pre text-fg">{t.text.replace(" ", "␣")}</span>
            <span className="block font-mono text-xs text-cyan">#{t.id.toLocaleString("it-IT")}</span>
          </li>
        ))}
      </ul>
    );

  if (step === 2)
    return (
      <div className={`${box} overflow-x-auto`} style={line}>
        <table className="w-full font-mono text-sm">
          <caption className="sr-only">Vettori di embedding illustrativi</caption>
          <tbody>
            {TOKENS.map((t, i) => (
              <tr key={t.id}>
                <th scope="row" className="py-1.5 pr-4 text-left font-normal whitespace-pre text-fg">{t.text.trim()}</th>
                <td className="py-1.5 text-violet">[ {VECTORS[i].map((v) => v.toFixed(2).replace(".", ",")).join("; ")}; … ]</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );

  if (step === 3)
    return (
      <div className={box} style={line}>
        <p className="text-sm text-fg-muted">Attenzione di «sul» verso gli altri token (un solo blocco, una sola «testa»):</p>
        <ul className="mt-4 grid gap-2.5">
          {TOKENS.map((t, i) => (
            <li key={t.id} className="grid grid-cols-[4.5rem_1fr_3rem] items-center gap-3 font-mono text-sm">
              <span className="text-fg">{t.text.trim()}</span>
              <span className="h-2.5 overflow-hidden rounded-full bg-ink-700">
                <span className="block h-full origin-left rounded-full bg-gradient-to-r from-violet to-electric" style={{ width: `${ATTENTION[i] * 100}%` }} />
              </span>
              <span className="text-right text-fg-muted">{Math.round(ATTENTION[i] * 100)}%</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-fg-dim">Il blocco si ripete N volte: da 12 in GPT-2 piccolo a 96 in GPT-3.</p>
      </div>
    );

  if (step === 4)
    return (
      <div className={box} style={line}>
        <ul className="grid gap-2.5" aria-label="Probabilità del prossimo token">
          {NEXT.map((n, i) => (
            <li key={n.t} className="grid grid-cols-[6.5rem_1fr_3rem] items-center gap-3 font-mono text-sm">
              <span className={i === 0 ? "text-fg" : "text-fg-muted"}>{n.t}</span>
              <span className="h-2.5 overflow-hidden rounded-full bg-ink-700">
                <span className={`block h-full rounded-full ${i === NEXT.length - 1 ? "bg-ink-600" : "bg-cyan"}`} style={{ width: `${n.p * 100}%` }} />
              </span>
              <span className="text-right text-fg-muted">{Math.round(n.p * 100)}%</span>
            </li>
          ))}
        </ul>
      </div>
    );

  return (
    <div className={box} style={line}>
      <p className="font-mono text-2xl text-fg sm:text-3xl">
        Il gatto dorme sul <span className="rounded-md bg-electric/20 px-1.5 text-electric-soft">divano</span>
      </p>
      <p className="mt-3 text-sm text-fg-dim">La nuova frase torna all&apos;inizio del percorso per generare il token successivo.</p>
    </div>
  );
}
