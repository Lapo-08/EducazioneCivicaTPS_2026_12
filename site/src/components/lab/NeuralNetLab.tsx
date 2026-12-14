"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionPref } from "@/components/layout/MotionPreference";
import {
  FRUIT_INPUTS, FRUIT_NET, FRUIT_OUTPUTS, FRUIT_SIZES, forward, randomLayers,
  type Activation, type Layer,
} from "./ml/feedforward";
import { NeuralNetDiagram, layerName, type NeuronRef, type Pulse } from "./NeuralNetDiagram";
import { LabSegmented, LabSlider } from "./LabControls";
import { fmt } from "./format";

const DEFAULT_INPUTS = [0.8, 0.7, 0.6];
const INPUT_HINTS = ["verde|rosso acceso", "duro|morbido", "nessuno|intenso"];
const STAGE_MS = 650;

const ACT_INFO: Record<Activation, { label: string; name: string; formula: string }> = {
  sigmoid: { label: "Sigmoide", name: "sigmoide", formula: "σ(z) = 1 / (1 + e^−z): schiaccia tutto tra 0 e 1" },
  relu: { label: "ReLU", name: "ReLU", formula: "ReLU(z) = max(0, z): i valori negativi diventano 0" },
  tanh: { label: "tanh", name: "tanh", formula: "tanh(z): schiaccia tutto tra −1 e 1" },
};

const NAMES: Record<number, string[]> = { 0: FRUIT_INPUTS, 3: FRUIT_OUTPUTS };
const clone = (ls: Layer[]): Layer[] => ls.map((l) => ({ W: l.W.map((r) => [...r]), b: [...l.b] }));
const sourceName = (l: number, i: number) => (l === 0 ? FRUIT_INPUTS[i] : `H${l} n.${i + 1}`);

export function NeuralNetLab() {
  const { reduced } = useMotionPref();
  const [inputs, setInputs] = useState(DEFAULT_INPUTS);
  const [act, setAct] = useState<Activation>("sigmoid");
  const [layers, setLayers] = useState<Layer[]>(() => clone(FRUIT_NET));
  const [selected, setSelected] = useState<NeuronRef | null>({ l: 1, j: 0 });
  const [pulse, setPulse] = useState<Pulse | null>(null);
  const [announce, setAnnounce] = useState("");
  const raf = useRef(0);

  const { z, a } = forward(layers, inputs, act);
  const out = a[a.length - 1];
  const win = out[0] >= out[1] ? 0 : 1;
  const verdict = `La rete risponde: ${FRUIT_OUTPUTS[win].toLowerCase()} (${Math.round(out[win] * 100)}%).`;

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const fire = () => {
    cancelAnimationFrame(raf.current);
    if (reduced) {
      // No moving pulses: the values are already on screen, so just say what came out.
      setPulse(null);
      setAnnounce(`Segnale propagato in tutti i livelli. ${verdict}`);
      return;
    }
    setAnnounce("");
    const stages = layers.length;
    // Start the clock on the first frame: a rAF timestamp is the frame start and can be
    // earlier than performance.now() read here, which made t negative and stage -1.
    let start: number | null = null;
    const step = (now: number) => {
      start ??= now;
      const t = (now - start) / STAGE_MS;
      if (t >= stages) {
        setPulse(null);
        setAnnounce(`Segnale arrivato all'output. ${verdict}`);
        return;
      }
      setPulse({ stage: Math.floor(t), t: t % 1 });
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };

  const setWeight = (l: number, j: number, i: number | "b", v: number) =>
    setLayers((ls) => {
      const next = clone(ls);
      if (i === "b") next[l].b[j] = v;
      else next[l].W[j][i] = v;
      return next;
    });

  const reset = () => {
    setLayers(clone(FRUIT_NET));
    setInputs(DEFAULT_INPUTS);
    setAct("sigmoid");
    setAnnounce("Pesi, input e attivazione riportati ai valori iniziali.");
  };

  return (
    <div className="grid overflow-hidden rounded-[var(--radius-card)] border bg-ink-900 lg:grid-cols-[minmax(0,1fr)_22rem]" style={{ borderColor: "var(--line-strong)" }}>
      {/* Stage: network + outputs + selected neuron */}
      <div className="relative min-w-0 p-4 sm:p-6">
        <div aria-hidden className="bg-circuit pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative">
          <NeuralNetDiagram
            sizes={FRUIT_SIZES} layers={layers} a={a} names={NAMES}
            selected={selected} pulse={pulse} onSelect={setSelected}
          />
          <Legend />
          <Outputs out={out} win={win} />
          <p className="sr-only" aria-live="polite">{verdict}</p>
          <p className="sr-only" aria-live="polite">{announce}</p>
          {selected && (
            <NeuronPanel
              sel={selected} layers={layers} z={z} a={a} act={act}
              onWeight={setWeight} onClose={() => setSelected(null)}
            />
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-7 border-t p-5 sm:p-6 lg:border-t-0 lg:border-l" style={{ borderColor: "var(--line)" }}>
        <fieldset>
          <legend className="h-card">Il frutto è maturo?</legend>
          <p className="mt-1 text-sm text-fg-muted">Tre misure del frutto, da 0 a 1, entrano nella rete.</p>
          <div className="mt-4 flex flex-col gap-3">
            {FRUIT_INPUTS.map((name, i) => (
              <LabSlider
                key={name} id={`nn-in-${i}`} label={name} min={0} max={1} step={0.01}
                value={inputs[i]} display={fmt(inputs[i])} hint={INPUT_HINTS[i]}
                onChange={(v) => setInputs((xs) => xs.map((x, k) => (k === i ? v : x)))}
              />
            ))}
          </div>
        </fieldset>

        <div>
          <LabSegmented
            legend="Funzione di attivazione (livelli nascosti)" name="nn-act" value={act}
            options={(Object.keys(ACT_INFO) as Activation[]).map((k) => ({ value: k, label: ACT_INFO[k].label }))}
            onChange={setAct}
          />
          <p className="mt-2 text-xs text-fg-dim">{ACT_INFO[act].formula}</p>
        </div>

        <div className="flex flex-col gap-3">
          <button type="button" className="btn btn-primary w-full" onClick={fire}>
            Fai passare il segnale
          </button>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button" className="btn btn-ghost"
              onClick={() => { setLayers(randomLayers(FRUIT_SIZES)); setAnnounce("Pesi e bias estratti a caso tra −2 e 2."); }}
            >
              Pesi casuali
            </button>
            <button type="button" className="btn btn-ghost" onClick={reset}>Ripristina</button>
          </div>
          {reduced && (
            <p className="text-xs text-fg-dim">Animazioni ridotte: il segnale non viene animato, ma tutti i valori sono già aggiornati nello schema.</p>
          )}
        </div>

        <p className="text-xs text-fg-dim">
          Tocca un neurone nello schema per vedere il suo calcolo e cambiarne pesi e bias.
        </p>
      </div>
    </div>
  );
}

function Legend() {
  return (
    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-fg-muted">
      <li className="flex items-center gap-2"><span aria-hidden className="h-1 w-6 rounded bg-electric" />peso positivo</li>
      <li className="flex items-center gap-2"><span aria-hidden className="h-1 w-6 rounded bg-violet" />peso negativo</li>
      <li className="flex items-center gap-2"><span aria-hidden className="size-3 rounded-full bg-cyan" />neurone attivo</li>
      <li>spessore = forza del peso</li>
    </ul>
  );
}

function Outputs({ out, win }: { out: number[]; win: number }) {
  return (
    <div className="mt-6">
      <h3 className="text-sm text-fg">Risposta della rete <span className="text-fg-dim">(softmax: le due probabilità sommano a 100%)</span></h3>
      <dl className="mt-3 flex flex-col gap-2">
        {FRUIT_OUTPUTS.map((name, k) => (
          <div key={name} className="grid grid-cols-[5.5rem_1fr_3.5rem] items-center gap-3">
            <dt className={k === win ? "text-fg" : "text-fg-muted"}>{name}</dt>
            <dd aria-hidden className="h-3 overflow-hidden rounded-full bg-ink-700">
              <div
                className="h-full origin-left rounded-full bg-cyan"
                style={{ transform: `scaleX(${out[k]})`, opacity: k === win ? 1 : 0.45, transition: "transform 180ms var(--ease-out-quart)" }}
              />
            </dd>
            <dd className="text-right font-mono tabular-nums text-fg">{Math.round(out[k] * 100)}%</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function NeuronPanel({
  sel, layers, z, a, act, onWeight, onClose,
}: {
  sel: NeuronRef; layers: Layer[]; z: number[][]; a: number[][]; act: Activation;
  onWeight: (l: number, j: number, i: number | "b", v: number) => void; onClose: () => void;
}) {
  const last = layers.length;
  const title = `${layerName(sel.l, last)}: ${NAMES[sel.l]?.[sel.j] ?? `neurone ${sel.j + 1}`}`;
  const shell = (body: React.ReactNode) => (
    <section aria-label={`Dettaglio neurone ${title}`} className="mt-6 rounded-xl border bg-ink-850/80 p-4 transition-[opacity,transform] duration-200 ease-(--ease-out-quart) starting:translate-y-1 starting:opacity-0 sm:p-5" style={{ borderColor: "var(--line-strong)" }}>
      <div className="flex items-start justify-between gap-3">
        <h3 className="h-card">{title}</h3>
        <button type="button" onClick={onClose} className="btn btn-ghost -mt-1 -mr-1 min-h-11 px-4" aria-label="Chiudi il dettaglio del neurone">Chiudi</button>
      </div>
      {body}
    </section>
  );

  if (sel.l === 0) {
    return shell(
      <p className="mt-2 text-sm text-fg-muted">
        Un neurone di input non calcola nulla: passa al livello successivo il valore dello slider, qui{" "}
        <span className="font-mono text-cyan">{fmt(a[0][sel.j])}</span>.
      </p>,
    );
  }

  const layer = layers[sel.l - 1];
  const w = layer.W[sel.j];
  const b = layer.b[sel.j];
  const prev = a[sel.l - 1];
  const zj = z[sel.l - 1][sel.j];
  const isOut = sel.l === last;

  return shell(
    <>
      <div className="mt-3 overflow-x-auto font-mono text-sm leading-7 text-fg-muted">
        <p>
          <span className="text-fg">z</span> ={" "}
          {w.map((wi, i) => (
            <span key={i} className="whitespace-nowrap">
              (<span className={wi >= 0 ? "text-electric-soft" : "text-violet"}>{fmt(wi)}</span> × {fmt(prev[i])}) +{" "}
            </span>
          ))}
          <span className="whitespace-nowrap">(<span className="text-signal-warn">{fmt(b)}</span>) = <span className="text-fg">{fmt(zj, 3)}</span></span>
        </p>
        {isOut ? (
          <p>
            <span className="text-fg">p</span> = softmax: e<sup>z</sup> diviso la somma delle e<sup>z</sup> delle due uscite ={" "}
            <span className="text-cyan">{Math.round(a[sel.l][sel.j] * 100)}%</span>
          </p>
        ) : (
          <p>
            <span className="text-fg">a</span> = {ACT_INFO[act].name}({fmt(zj, 3)}) = <span className="text-cyan">{fmt(a[sel.l][sel.j], 3)}</span>
          </p>
        )}
      </div>
      <p className="mt-2 text-xs text-fg-dim">
        Somma pesata degli ingressi più il bias, poi la funzione di attivazione. Sposta gli slider e guarda cambiare i numeri e la risposta.
      </p>
      <div className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
        {w.map((wi, i) => (
          <LabSlider
            key={`${sel.l}-${sel.j}-${i}`} id={`nn-w-${sel.l}-${sel.j}-${i}`}
            label={`Peso da ${sourceName(sel.l - 1, i)}`} min={-3} max={3} step={0.1}
            value={wi} display={fmt(wi, 1)} onChange={(v) => onWeight(sel.l - 1, sel.j, i, v)}
          />
        ))}
        <LabSlider
          id={`nn-b-${sel.l}-${sel.j}`} label="Bias" min={-3} max={3} step={0.1}
          value={b} display={fmt(b, 1)} onChange={(v) => onWeight(sel.l - 1, sel.j, "b", v)}
        />
      </div>
    </>,
  );
}
