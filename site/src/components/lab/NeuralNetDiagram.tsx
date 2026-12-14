"use client";

import type { Layer } from "./ml/feedforward";
import { fmt } from "./format";

export type NeuronRef = { l: number; j: number };
/** Signal animation state: `stage` = which set of connections is carrying the pulse, t in [0, 1]. */
export type Pulse = { stage: number; t: number };

const W = 560;
const H = 400;
const R = 26;
const COLS = [70, 210, 350, 490];
const GAP = 96;
const POS = "#4d7cff";
const NEG = "#9b6bff";
const SIGNAL = "#2fd6f0";

const y = (n: number, i: number) => H / 2 + (i - (n - 1) / 2) * GAP;
// ease-in-out: the pulse travels from one neuron to the next.
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export const layerName = (l: number, last: number) => (l === 0 ? "Input" : l === last ? "Output" : `Hidden ${l}`);

export function NeuralNetDiagram({
  sizes, layers, a, names, selected, pulse, onSelect,
}: {
  sizes: number[];
  layers: Layer[];
  a: number[][];
  names: Record<number, string[]>;
  selected: NeuronRef | null;
  pulse: Pulse | null;
  onSelect: (n: NeuronRef) => void;
}) {
  const last = sizes.length - 1;
  const lit = (l: number) => !pulse || l <= pulse.stage;
  const isSel = (l: number, j: number) => selected?.l === l && selected.j === j;

  return (
    <div className="relative">
      {/* Column titles in HTML so they stay readable when the SVG shrinks on phones. */}
      <div aria-hidden className="relative h-8 text-xs text-fg-muted sm:text-sm">
        <span className="absolute -translate-x-1/2" style={{ left: `${(COLS[0] / W) * 100}%` }}>Input</span>
        <span
          className="absolute flex -translate-x-1/2 flex-col items-center"
          style={{ left: `${((COLS[1] + COLS[2]) / 2 / W) * 100}%`, width: `${((COLS[2] - COLS[1] + 2 * R) / W) * 100}%` }}
        >
          Hidden layers
          <span className="mt-1 h-1.5 w-full rounded-t border-x border-t" style={{ borderColor: "var(--line-strong)" }} />
        </span>
        <span className="absolute -translate-x-1/2" style={{ left: `${(COLS[last] / W) * 100}%` }}>Output</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="group" aria-label="Schema della rete neurale">
        {/* Connections: thickness and opacity = |weight|, blue = positive, violet = negative. */}
        <g>
          {layers.map((layer, l) =>
            layer.W.map((row, j) =>
              row.map((w, i) => {
                const into = selected && selected.l === l + 1 && selected.j === j;
                const dim = (selected && !into) || (pulse && pulse.stage !== l);
                const k = Math.min(Math.abs(w) / 3, 1);
                return (
                  <line
                    key={`${l}-${j}-${i}`}
                    x1={COLS[l] + R} y1={y(sizes[l], i)} x2={COLS[l + 1] - R} y2={y(sizes[l + 1], j)}
                    stroke={w >= 0 ? POS : NEG}
                    strokeWidth={0.6 + Math.abs(w) * 1.4}
                    strokeLinecap="round"
                    opacity={dim ? 0.12 + k * 0.15 : 0.3 + k * 0.6}
                    style={{ transition: "opacity 200ms ease, stroke-width 150ms ease" }}
                  />
                );
              }),
            ),
          )}
        </g>

        {/* Signal pulses: one dot per connection; size = |weight x input| it carries. */}
        {pulse && (
          <g aria-hidden>
            {layers[pulse.stage].W.map((row, j) =>
              row.map((w, i) => {
                const l = pulse.stage;
                const c = w * a[l][i];
                const t = ease(pulse.t);
                const x0 = COLS[l] + R, y0 = y(sizes[l], i), x1 = COLS[l + 1] - R, y1 = y(sizes[l + 1], j);
                return (
                  <circle
                    key={`p-${j}-${i}`}
                    cx={x0 + (x1 - x0) * t} cy={y0 + (y1 - y0) * t}
                    r={2.5 + Math.min(Math.abs(c), 2) * 2}
                    fill={c >= 0 ? SIGNAL : NEG}
                    opacity={0.95 - 0.4 * t}
                  />
                );
              }),
            )}
          </g>
        )}

        {/* Neurons. Fill opacity = activation; violet when the activation is negative (tanh). */}
        {sizes.map((n, l) =>
          Array.from({ length: n }, (_, j) => {
            const v = a[l][j];
            const cx = COLS[l], cy = y(n, j);
            const strong = Math.abs(v) > 0.55;
            const sel = isSel(l, j);
            const label = names[l]?.[j];
            const desc = `${layerName(l, last)}, ${label ?? `neurone ${j + 1}`}: valore ${fmt(v)}`;
            return (
              <g
                key={`n-${l}-${j}`}
                role="button"
                tabIndex={0}
                aria-pressed={sel}
                aria-label={`${desc}. Apri il dettaglio del neurone.`}
                className="group cursor-pointer outline-none"
                onClick={() => onSelect({ l, j })}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect({ l, j }); }
                }}
                opacity={lit(l) ? 1 : 0.35}
                style={{ transition: "opacity 220ms ease" }}
              >
                {/* Large invisible hit area: about 44px wide even on a 320px screen. */}
                <circle cx={cx} cy={cy} r={42} fill="transparent" />
                <circle
                  cx={cx} cy={cy} r={R + 7} fill="none" strokeWidth={2.5}
                  className={sel ? "stroke-cyan" : "stroke-transparent group-hover:stroke-[rgb(148_163_255/0.35)] group-focus-visible:stroke-cyan"}
                />
                <circle cx={cx} cy={cy} r={R} fill="#0e162e" stroke="rgb(148 163 255 / 0.35)" strokeWidth={1.5} />
                <circle
                  cx={cx} cy={cy} r={R} fill={v >= 0 ? SIGNAL : NEG}
                  fillOpacity={Math.min(Math.abs(v), 1) * 0.85}
                  style={{ transition: "fill-opacity 160ms ease" }}
                />
                <text
                  x={cx} y={cy + 4.5} textAnchor="middle" fontSize={13}
                  className="pointer-events-none font-mono tabular-nums"
                  fill={strong ? "#04060d" : "#e8ecfb"}
                >
                  {fmt(v)}
                </text>
                {label && (
                  <text x={cx} y={cy + R + 17} textAnchor="middle" fontSize={13} fill="#a3aed0" className="pointer-events-none">
                    {label}
                  </text>
                )}
              </g>
            );
          }),
        )}
      </svg>
    </div>
  );
}
