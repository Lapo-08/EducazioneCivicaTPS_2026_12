import type { Token } from "./attention/logic";

const C = 22; // cell size in SVG units
const L = 66; // room for labels

const short = (t: Token) => (t.text.length > 7 ? t.text.slice(0, 6) + "…" : t.text);

/** Token × token matrix: row = who looks, column = who is looked at. */
export function AttentionHeatmap({ tokens, weights, sel, causal }: { tokens: Token[]; weights: number[][]; sel: number; causal: boolean }) {
  const n = tokens.length;
  const size = L + n * C;
  return (
    <figure>
      <div className="overflow-x-auto overscroll-x-contain">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="mx-auto block w-full max-w-[34rem] font-mono"
          style={{ minWidth: Math.min(size, L + n * 15) }}
          role="img"
          aria-label={`Matrice di attenzione ${n} per ${n}: ogni riga è un token che guarda, ogni colonna un token guardato; colore più intenso significa peso maggiore. Riga evidenziata: «${tokens[sel]?.text}».`}
        >
          {tokens.map((t, i) => (
            <text key={`r${i}`} x={L - 6} y={L + i * C + C / 2 + 3.5} textAnchor="end" fontSize={10} fill={i === sel ? "var(--color-electric-soft)" : "var(--color-fg-dim)"}>
              {short(t)}
            </text>
          ))}
          {tokens.map((t, j) => (
            <text key={`c${j}`} transform={`translate(${L + j * C + C / 2 + 3}, ${L - 6}) rotate(-60)`} fontSize={10} fill="var(--color-fg-dim)">
              {short(t)}
            </text>
          ))}
          {weights.map((row, i) =>
            row.map((w, j) => {
              const masked = causal && j > i;
              return (
                <rect
                  key={`${i}-${j}`}
                  x={L + j * C + 1} y={L + i * C + 1} width={C - 2} height={C - 2} rx={3}
                  fill={masked ? "var(--color-ink-900)" : "var(--color-violet)"}
                  fillOpacity={masked ? 1 : Math.max(0.05, Math.pow(w, 0.6))}
                  stroke={masked ? "var(--line)" : "none"}
                  style={{ transition: "fill-opacity 200ms ease" }}
                >
                  <title>{masked ? `«${tokens[i].text}» non può vedere «${tokens[j].text}» (token futuro)` : `«${tokens[i].text}» → «${tokens[j].text}»: ${Math.round(w * 100)}%`}</title>
                </rect>
              );
            }),
          )}
          <rect x={L - 1} y={L + sel * C} width={n * C + 2} height={C} rx={4} fill="none" stroke="var(--color-electric-soft)" strokeWidth={1.5} />
        </svg>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-fg-dim">
        <span className="inline-flex items-center gap-2">
          0%
          <span aria-hidden className="h-2 w-20 rounded-full" style={{ background: "linear-gradient(90deg, rgb(155 107 255 / 0.08), var(--color-violet))" }} />
          100%
        </span>
        <span>Righe: chi guarda. Colonne: chi viene guardato.</span>
        {causal && <span>Le celle vuote sono token futuri, nascosti dalla maschera causale.</span>}
      </figcaption>
    </figure>
  );
}
