/** Tiny loss curve. `history[i]` is the loss at epoch i * stride. */
export function ClassifierLossChart({ history, stride, epoch }: { history: number[]; stride: number; epoch: number }) {
  const W = 300;
  const H = 90;
  const max = Math.max(0.7, ...history);
  const span = Math.max(1, (history.length - 1) * stride);
  const pts = history.map((v, i) => `${((i * stride) / span) * W},${H - (v / max) * (H - 6)}`).join(" ");
  const lastV = history[history.length - 1];
  return (
    <figure>
      <figcaption className="flex items-baseline justify-between text-sm text-fg">
        Andamento della loss
        <span className="text-xs text-fg-dim">più bassa = meno errori</span>
      </figcaption>
      <div className="mt-2 rounded-lg border bg-ink-950/60 p-2" style={{ borderColor: "var(--line)" }}>
        {history.length > 1 ? (
          <svg
            viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="block h-24 w-full" role="img"
            aria-label={`Curva della loss: da ${history[0].toFixed(2)} a ${lastV.toFixed(2)} in ${epoch} epoche`}
          >
            <line x1={0} x2={W} y1={H - (Math.log(2) / max) * (H - 6)} y2={H - (Math.log(2) / max) * (H - 6)} stroke="rgb(148 163 255 / 0.22)" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
            <polyline points={pts} fill="none" stroke="#2fd6f0" strokeWidth={2} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
        ) : (
          <p className="flex h-24 items-center justify-center px-3 text-center text-xs text-fg-dim">La curva compare quando avvii l&apos;addestramento.</p>
        )}
      </div>
      <p className="mt-1 text-xs text-fg-dim">Linea tratteggiata: loss di chi tira a indovinare (0,69).</p>
    </figure>
  );
}
