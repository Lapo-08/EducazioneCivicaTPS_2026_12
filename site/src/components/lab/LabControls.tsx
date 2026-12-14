"use client";

/** Small controls shared by the lab simulators (native inputs, so keyboard and screen readers work for free). */

export function LabSlider({
  id, label, value, min, max, step, onChange, display, hint, valueText,
}: {
  id: string; label: string; value: number; min: number; max: number; step: number;
  onChange: (v: number) => void; display: string; hint?: string; valueText?: string;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm text-fg">{label}</label>
        <output htmlFor={id} className="font-mono text-sm tabular-nums text-cyan">{display}</output>
      </div>
      <input
        id={id} type="range" min={min} max={max} step={step} value={value}
        aria-valuetext={valueText ?? display}
        aria-describedby={hint ? `${id}-hint` : undefined}
        onChange={(e) => onChange(Number(e.target.value))}
        className="block h-11 w-full cursor-pointer accent-electric"
      />
      {hint && <p id={`${id}-hint`} className="-mt-1 flex justify-between text-xs text-fg-dim">{hint.split("|").map((h) => <span key={h}>{h}</span>)}</p>}
    </div>
  );
}

/** Radio group drawn as a segmented control. */
export function LabSegmented<T extends string>({
  legend, name, value, options, onChange,
}: {
  legend: string; name: string; value: T; options: { value: T; label: string }[]; onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className="text-sm text-fg">{legend}</legend>
      <div className="mt-2 grid rounded-full border p-1" style={{ borderColor: "var(--line-strong)", gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
        {options.map((o) => (
          <label
            key={o.value}
            className="relative flex min-h-11 cursor-pointer items-center justify-center rounded-full px-2 text-center text-sm text-fg-muted transition-[color,background-color,transform] duration-150 hover:text-fg active:scale-[0.97] has-checked:bg-electric has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-cyan"
          >
            <input
              type="radio" name={name} value={o.value} checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="sr-only"
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
