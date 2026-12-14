"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  accuracy, createModel, generateDataset, lossAndGrad, logit, mulberry32, predict, trainStep,
  type DatasetKind, type Label, type ModelKind, type Point,
} from "./ml/classifier";
import { LabSegmented, LabSlider } from "./LabControls";
import { ClassifierLossChart } from "./ClassifierLossChart";
import { fmt } from "./format";

const LRS = [0.01, 0.03, 0.1, 0.3, 1, 3];
const DEFAULT_LR = 3; // index of 0.3
const STEPS_PER_FRAME = 2; // ~120 epochs per second: fast enough, still watchable
const GRID = 50; // decision map resolution
const MAX_HISTORY = 400;
const COL = { a: [77, 124, 255], b: [155, 107, 255] } as const;
const HEX = { a: "#4d7cff", b: "#9b6bff", bad: "#ff5c7a", fg: "#e8ecfb", ink: "#04060d", cyan: "#2fd6f0" };
const CLASS_NAME = ["A", "B"];

const DATASETS: { kind: DatasetKind | "empty"; label: string }[] = [
  { kind: "separable", label: "Separabili" },
  { kind: "circle", label: "Cerchio" },
  { kind: "xor", label: "XOR" },
  { kind: "random", label: "Casuale" },
  { kind: "empty", label: "Svuota" },
];

type Stats = { epoch: number; loss: number; acc: number; history: number[]; stride: number };

const pct = (v: number) => `${Math.round(v * 100)}%`;

export function ClassifierLab() {
  const [points, setPoints] = useState<Point[]>(() => generateDataset("separable", mulberry32(42), 60));
  const [kind, setKind] = useState<ModelKind>("linear");
  const [lrIndex, setLrIndex] = useState(DEFAULT_LR);
  const [active, setActive] = useState<Label>(0);
  const [running, setRunning] = useState(false);
  const [stats, setStats] = useState<Stats>({ epoch: 0, loss: Math.log(2), acc: 0, history: [], stride: 1 });
  const [announce, setAnnounce] = useState("");

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mapRef = useRef<HTMLCanvasElement | null>(null);
  const sizeRef = useRef(0);
  const modelRef = useRef(createModel("linear"));
  const pointsRef = useRef(points);
  const lrRef = useRef(LRS[DEFAULT_LR]);
  const epochRef = useRef(0);
  const historyRef = useRef<number[]>([]);
  const strideRef = useRef(1);
  const cursorRef = useRef<{ x: number; y: number } | null>(null);

  /** Paints decision map, grid, points and error rings. Reads only refs, so the loop can call it. */
  const draw = useCallback(() => {
    const cv = canvasRef.current;
    const s = sizeRef.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx || !s) return;
    const model = modelRef.current;
    const trained = epochRef.current > 0;
    ctx.clearRect(0, 0, s, s);

    // Decision map: GRID x GRID predictions, upscaled with smoothing. Colour = class, strength = confidence.
    if (trained) {
      const map = (mapRef.current ??= document.createElement("canvas"));
      map.width = map.height = GRID;
      const mctx = map.getContext("2d")!;
      const img = mctx.createImageData(GRID, GRID);
      for (let r = 0; r < GRID; r++) {
        for (let c = 0; c < GRID; c++) {
          const p = predict(model, -1 + ((c + 0.5) * 2) / GRID, 1 - ((r + 0.5) * 2) / GRID);
          const rgb = p < 0.5 ? COL.a : COL.b;
          const k = (r * GRID + c) * 4;
          img.data[k] = rgb[0];
          img.data[k + 1] = rgb[1];
          img.data[k + 2] = rgb[2];
          img.data[k + 3] = Math.abs(p - 0.5) * 2 * 120;
        }
      }
      mctx.putImageData(img, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(map, 0, 0, s, s);
    }

    // Grid lines every 0.5, axes stronger.
    for (let i = -2; i <= 2; i++) {
      const v = ((i / 2 + 1) / 2) * s;
      ctx.strokeStyle = i === 0 ? "rgba(148,163,255,0.28)" : "rgba(148,163,255,0.10)";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(v, 0); ctx.lineTo(v, s); ctx.moveTo(0, v); ctx.lineTo(s, v); ctx.stroke();
    }

    const r = Math.max(5, s / 80);
    for (const pt of pointsRef.current) {
      const px = ((pt.x + 1) / 2) * s;
      const py = ((1 - pt.y) / 2) * s;
      if (trained && (logit(model, pt.x, pt.y) > 0 ? 1 : 0) !== pt.label) {
        ctx.strokeStyle = HEX.bad;
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(px, py, r + 5, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = pt.label === 0 ? HEX.a : HEX.b;
      ctx.strokeStyle = HEX.ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      // Shape as well as colour: A = circle, B = diamond.
      if (pt.label === 0) ctx.arc(px, py, r, 0, Math.PI * 2);
      else { const d = r * 1.3; ctx.moveTo(px, py - d); ctx.lineTo(px + d, py); ctx.lineTo(px, py + d); ctx.lineTo(px - d, py); ctx.closePath(); }
      ctx.fill(); ctx.stroke();
    }

    const cur = cursorRef.current;
    if (cur) {
      const px = ((cur.x + 1) / 2) * s;
      const py = ((1 - cur.y) / 2) * s;
      ctx.strokeStyle = HEX.cyan;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(px - 12, py); ctx.lineTo(px + 12, py); ctx.moveTo(px, py - 12); ctx.lineTo(px, py + 12); ctx.stroke();
      ctx.beginPath(); ctx.arc(px, py, 16, 0, Math.PI * 2); ctx.stroke();
    }
  }, []);

  /** Copies the training numbers from refs into React state (throttled by the caller). */
  const publish = useCallback(() => {
    const m = modelRef.current;
    const pts = pointsRef.current;
    setStats({
      epoch: epochRef.current,
      loss: lossAndGrad(m, pts),
      acc: accuracy(m, pts),
      history: [...historyRef.current],
      stride: strideRef.current,
    });
  }, []);

  const step = useCallback((grad: Float64Array) => {
    const loss = trainStep(modelRef.current, pointsRef.current, lrRef.current, grad);
    if (epochRef.current % strideRef.current === 0) {
      historyRef.current.push(loss);
      // Keep the chart small: halve the samples and double the stride when full.
      if (historyRef.current.length >= MAX_HISTORY) {
        historyRef.current = historyRef.current.filter((_, i) => i % 2 === 0);
        strideRef.current *= 2;
      }
    }
    epochRef.current++;
  }, []);

  // Canvas size follows its container; backing store uses devicePixelRatio for sharp output.
  useEffect(() => {
    const cv = canvasRef.current!;
    const ro = new ResizeObserver(() => {
      const s = cv.clientWidth;
      const dpr = window.devicePixelRatio || 1;
      sizeRef.current = s;
      cv.width = Math.round(s * dpr);
      cv.height = Math.round(s * dpr);
      cv.getContext("2d")!.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    });
    ro.observe(cv);
    return () => ro.disconnect();
  }, [draw]);

  useEffect(() => {
    pointsRef.current = points;
    draw();
    publish();
  }, [points, draw, publish]);

  useEffect(() => {
    lrRef.current = LRS[lrIndex];
  }, [lrIndex]);

  // Training loop: runs only while `running`, pauses while the tab is hidden, stops on unmount.
  useEffect(() => {
    if (!running) return;
    let grad = new Float64Array(modelRef.current.p.length);
    let raf = 0;
    let lastPublish = 0;
    const frame = (now: number) => {
      if (pointsRef.current.length > 0) {
        // The user may switch model while training: the gradient buffer must match its size.
        if (grad.length !== modelRef.current.p.length) grad = new Float64Array(modelRef.current.p.length);
        for (let i = 0; i < STEPS_PER_FRAME; i++) step(grad);
        draw();
        if (now - lastPublish > 100) { lastPublish = now; publish(); }
      }
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (!raf && !document.hidden) raf = requestAnimationFrame(frame); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const onVisibility = () => (document.hidden ? stop() : start());
    start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
      publish();
    };
  }, [running, draw, publish, step]);

  const resetModel = (k: ModelKind) => {
    modelRef.current = createModel(k);
    epochRef.current = 0;
    historyRef.current = [];
    strideRef.current = 1;
    draw();
    publish();
  };

  const summary = () => {
    const m = modelRef.current;
    const pts = pointsRef.current;
    return `Epoca ${epochRef.current}: accuratezza ${pct(accuracy(m, pts))}, loss ${fmt(lossAndGrad(m, pts), 3)}.`;
  };

  const toggleRun = () => {
    if (running) {
      setRunning(false);
      setAnnounce(`In pausa. ${summary()}`);
    } else if (pointsRef.current.length === 0) {
      setAnnounce("Non ci sono punti: aggiungine qualcuno o scegli un dataset.");
    } else {
      setRunning(true);
      setAnnounce("Addestramento avviato.");
    }
  };

  const oneStep = () => {
    if (pointsRef.current.length === 0) {
      setAnnounce("Non ci sono punti: aggiungine qualcuno o scegli un dataset.");
      return;
    }
    step(new Float64Array(modelRef.current.p.length));
    draw();
    publish();
    setAnnounce(summary());
  };

  const loadDataset = (k: DatasetKind | "empty") => {
    setPoints(k === "empty" ? [] : generateDataset(k, Math.random, k === "random" ? 60 : 120));
    resetModel(kind);
    if (k === "empty") setRunning(false);
    setAnnounce(k === "empty" ? "Piano svuotato." : `Dataset caricato, pesi azzerati.`);
  };

  /** Adds a point of the active class, or removes the one under (x, y) if any. */
  const toggleAt = (x: number, y: number, hitRadius: number) => {
    let hit = -1;
    let best = hitRadius;
    pointsRef.current.forEach((p, i) => {
      const d = Math.hypot(p.x - x, p.y - y);
      if (d <= best) { best = d; hit = i; }
    });
    if (hit >= 0) {
      const removed = pointsRef.current[hit];
      setPoints((ps) => ps.filter((_, i) => i !== hit));
      setAnnounce(`Punto ${CLASS_NAME[removed.label]} rimosso.`);
    } else {
      const cx = Math.max(-1, Math.min(1, x));
      const cy = Math.max(-1, Math.min(1, y));
      setPoints((ps) => [...ps, { x: cx, y: cy, label: active }]);
      setAnnounce(`Punto ${CLASS_NAME[active]} aggiunto in (${fmt(cx)}; ${fmt(cy)}).`);
    }
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = 1 - ((e.clientY - rect.top) / rect.height) * 2;
    const px = e.pointerType === "touch" ? 20 : 12; // fingers are less precise than a mouse
    cursorRef.current = null;
    toggleAt(x, y, (px / rect.width) * 2);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLCanvasElement>) => {
    const cur = (cursorRef.current ??= { x: 0, y: 0 });
    const d = e.shiftKey ? 0.02 : 0.1;
    const moves: Record<string, [number, number]> = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, d], ArrowDown: [0, -d] };
    if (moves[e.key]) {
      e.preventDefault();
      cur.x = Math.max(-1, Math.min(1, cur.x + moves[e.key][0]));
      cur.y = Math.max(-1, Math.min(1, cur.y + moves[e.key][1]));
      draw();
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleAt(cur.x, cur.y, 0.06);
    }
  };

  const nA = points.filter((p) => p.label === 0).length;
  const linearStuck = kind === "linear" && stats.epoch >= 300 && stats.acc < 0.9 && points.length >= 8;

  return (
    <div className="grid overflow-hidden rounded-[var(--radius-card)] border bg-ink-900 lg:grid-cols-[minmax(0,1fr)_22rem]" style={{ borderColor: "var(--line-strong)" }}>
      {/* Stage */}
      <div className="min-w-0 p-4 sm:p-6">
        <div className="mx-auto max-w-[36rem]">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-fg-muted">
            <span className="flex items-center gap-4">
              <span className="flex items-center gap-1.5"><Shape label={0} />A: {nA}</span>
              <span className="flex items-center gap-1.5"><Shape label={1} />B: {points.length - nA}</span>
            </span>
            <span className="flex items-center gap-1.5"><span aria-hidden className="size-3 rounded-full border-2 border-signal-bad" />classificato male</span>
          </div>
          <canvas
            ref={canvasRef}
            tabIndex={0}
            role="application"
            aria-roledescription="piano cartesiano"
            aria-label={`Piano con ${points.length} punti. Clic o tocco per aggiungere un punto della categoria ${CLASS_NAME[active]}, su un punto esistente per toglierlo. Da tastiera: frecce per muovere il mirino, Invio per aggiungere o togliere.`}
            onPointerDown={onPointerDown}
            onKeyDown={onKeyDown}
            // Crosshair only for keyboard focus, not after a mouse click.
            onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) { cursorRef.current ??= { x: 0, y: 0 }; draw(); } }}
            onBlur={() => { cursorRef.current = null; draw(); }}
            className="block aspect-square w-full cursor-crosshair touch-none rounded-lg border bg-ink-950"
            style={{ borderColor: "var(--line)" }}
          />
          <p className="mt-2 text-xs text-fg-dim">
            Clicca o tocca il piano per aggiungere un punto; clicca su un punto per toglierlo. Lo sfondo mostra cosa pensa il modello di ogni zona.
          </p>
          {points.length === 0 && (
            <p className="mt-3 text-sm text-signal-warn">Il piano è vuoto: aggiungi punti di entrambe le categorie o scegli un dataset.</p>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-6 border-t p-5 sm:p-6 lg:border-t-0 lg:border-l" style={{ borderColor: "var(--line)" }}>
        <fieldset>
          <legend className="text-sm text-fg">Categoria dei nuovi punti</legend>
          <div className="mt-2 grid grid-cols-2 gap-3">
            {([0, 1] as Label[]).map((l) => (
              <button
                key={l} type="button" aria-pressed={active === l} onClick={() => setActive(l)}
                className={`flex min-h-14 items-center justify-center gap-2 rounded-xl border text-base font-medium transition-[background-color,border-color,transform] duration-150 active:scale-[0.97] ${
                  active === l ? (l === 0 ? "border-electric bg-electric/20 text-fg" : "border-violet bg-violet/20 text-fg") : "text-fg-muted hover:bg-ink-800"
                }`}
                style={active === l ? undefined : { borderColor: "var(--line-strong)" }}
              >
                <Shape label={l} big /> Categoria {CLASS_NAME[l]}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-sm text-fg">Dati di esempio</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {DATASETS.map((d) => (
              <button key={d.kind} type="button" onClick={() => loadDataset(d.kind)} className="btn btn-ghost px-4">
                {d.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <LabSegmented
            legend="Modello" name="clf-model" value={kind}
            options={[{ value: "linear", label: "Lineare" }, { value: "mlp", label: "Rete neurale" }]}
            onChange={(k) => { setKind(k); resetModel(k); setAnnounce(k === "linear" ? "Modello lineare: regressione logistica." : "Rete neurale con 8 neuroni nascosti."); }}
          />
          <p className="mt-2 text-xs text-fg-dim">
            {kind === "linear"
              ? "Regressione logistica: 3 numeri (2 pesi e un bias). Il confine è sempre una retta."
              : "2 input, 8 neuroni nascosti tanh, 1 uscita: 33 numeri. Il confine può curvare."}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <button type="button" onClick={toggleRun} className="btn btn-primary w-full" aria-pressed={running}>
            {running ? "Pausa" : stats.epoch > 0 ? "Riprendi l'addestramento" : "Addestra"}
          </button>
          <div className="grid grid-cols-2 gap-3">
            <button type="button" onClick={oneStep} disabled={running} className="btn btn-ghost">Un passo</button>
            <button type="button" onClick={() => { resetModel(kind); setAnnounce("Pesi azzerati: il modello riparte da zero."); }} className="btn btn-ghost">Reset pesi</button>
          </div>
          <LabSlider
            id="clf-lr" label="Learning rate (passo)" min={0} max={LRS.length - 1} step={1}
            value={lrIndex} display={String(LRS[lrIndex]).replace(".", ",")} hint="piccolo, lento|grande, veloce ma instabile"
            onChange={setLrIndex}
          />
        </div>

        <dl className="grid grid-cols-3 gap-2 text-center">
          {[
            ["Epoca", String(stats.epoch)],
            ["Accuratezza", points.length ? pct(stats.acc) : "–"],
            ["Loss", points.length ? fmt(stats.loss, 3) : "–"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-lg border bg-ink-950/60 px-1 py-2" style={{ borderColor: "var(--line)" }}>
              <dt className="text-xs text-fg-dim">{k}</dt>
              <dd className="font-mono text-lg tabular-nums text-fg">{v}</dd>
            </div>
          ))}
        </dl>

        <ClassifierLossChart history={stats.history} stride={stats.stride} epoch={stats.epoch} />

        {linearStuck && (
          <p className="rounded-lg border border-signal-warn/40 bg-signal-warn/10 p-3 text-sm text-fg">
            Il modello lineare si è fermato a {pct(stats.acc)}: una sola retta non può separare questi punti. Passa a «Rete neurale» e riaddestra.
          </p>
        )}
        <p className="sr-only" aria-live="polite">{announce}</p>
      </div>
    </div>
  );
}

function Shape({ label, big }: { label: Label; big?: boolean }) {
  const s = big ? "size-4" : "size-3";
  return label === 0
    ? <span aria-hidden className={`${s} inline-block rounded-full bg-electric`} />
    : <span aria-hidden className={`${s} inline-block rotate-45 scale-[0.85] bg-violet`} />;
}
