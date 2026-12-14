"use client";

import { useRef } from "react";
import { CHAPTERS, TRANSFORMER as T } from "./data";
import { Chapter } from "./Chapter";
import { gsap, useHomeMotion } from "./useHomeMotion";

const N = T.tokens.length;
const cx = (i: number) => ((i + 0.5) / N) * 100;
/** Arc from the attending token to every other token, taller when farther away. */
const arc = (j: number) => {
  const a = cx(T.attentionFrom);
  const b = cx(j);
  const h = 6 + Math.abs(a - b) * 0.35;
  return `M${a} 30 Q${(a + b) / 2} ${30 - h * 2} ${b} 30`;
};

export function TransformerSection() {
  const ref = useRef<HTMLDivElement>(null);

  // Four beats on one figure: the sentence splits into tokens, tokens get vectors,
  // "dorme" draws attention arcs, then new tokens are generated one at a time.
  useHomeMotion(ref, ({ isDesktop }) => {
    const tl = gsap.timeline({
      defaults: { ease: "power2.out", duration: isDesktop ? 1 : 0.5 },
      scrollTrigger: isDesktop
        ? { trigger: ".tf-stage", pin: true, start: "center 54%", end: "+=260%", scrub: 0.6 }
        : { trigger: ".tf-stage", start: "top 65%", once: true },
    });
    const caption = (i: number) => tl.to(".tf-step", { opacity: (j: number) => (j === i ? 1 : 0.4), duration: 0.3 }, "<");

    tl.set(".tf-step", { opacity: 0.4 })
      .set(".tf-sentence", { autoAlpha: 1 })
      .set(".tf-token, .tf-gen", { autoAlpha: 0 })
      .set(".tf-vec", { scaleX: 0 })
      .set(".tf-arc, .tf-weight", { autoAlpha: 0 });
    caption(0);
    tl.to(".tf-sentence", { autoAlpha: 0, y: -8, duration: 0.5 }, "+=0.3")
      .fromTo(".tf-token", { y: 12 }, { autoAlpha: 1, y: 0, stagger: 0.12 }, "<0.2");
    caption(1);
    tl.to(".tf-vec", { scaleX: (_: number, el: Element) => Number((el as HTMLElement).dataset.v), stagger: 0.02 }, "+=0.2");
    caption(2);
    tl.to(".tf-vecs", { opacity: 0.35 }, "+=0.2")
      .to(".tf-arc", { autoAlpha: 1, stagger: 0.12 }, "<")
      .to(".tf-weight", { autoAlpha: 1, stagger: 0.08 }, "<0.2");
    caption(3);
    tl.fromTo(".tf-gen", { y: 10 }, { autoAlpha: 1, y: 0, stagger: 0.45 }, "+=0.2");
    if (isDesktop) tl.to({}, { duration: 0.6 });
  });

  return (
    <Chapter data={CHAPTERS["transformer-llm"]} layout="stacked">
      <div ref={ref}>
        <figure
          className="tf-stage -mx-5 grid items-center gap-8 border-y bg-ink-900/80 px-3 py-6 sm:mx-0 sm:rounded-2xl sm:border sm:p-8 lg:grid-cols-12"
          style={{ borderColor: "var(--line)" }}
        >
          <div className="px-2 sm:px-0 lg:col-span-4">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="h-card">Come legge un Transformer</h3>
              <span className="demo-badge">Valori illustrativi</span>
            </div>
            <ol className="mt-5 space-y-3">
              {T.steps.map((s, i) => (
                <li key={s.title} className="tf-step flex gap-3">
                  <span className="font-mono text-base text-violet">{i + 1}</span>
                  <span>
                    <span className="block font-medium text-fg">{s.title}</span>
                    <span className="block text-base text-fg-muted">{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-8">
            {/* Attention arcs share the token grid's coordinates: column i is centred at (i + 0.5) / N. */}
            <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="h-20 w-full sm:h-28" aria-hidden>
              {T.tokens.map((_, j) =>
                j === T.attentionFrom ? null : (
                  <path
                    key={j}
                    className="tf-arc"
                    d={arc(j)}
                    fill="none"
                    stroke="var(--color-violet)"
                    strokeOpacity={0.35 + T.attention[j]}
                    strokeWidth={1 + T.attention[j] * 9}
                    vectorEffect="non-scaling-stroke"
                    strokeLinecap="round"
                  />
                ),
              )}
            </svg>

            <div className="relative">
              <p className="tf-sentence invisible absolute inset-0 flex items-center justify-center text-xl text-fg opacity-0">{T.sentence}</p>
              <ol className="grid gap-1 sm:gap-2" style={{ gridTemplateColumns: `repeat(${N}, minmax(0, 1fr))` }} aria-label="Token della frase">
                {T.tokens.map((t, i) => (
                  <li
                    key={t.id}
                    className={`tf-token rounded-lg border px-0.5 py-2 text-center ${i === T.attentionFrom ? "bg-violet/15" : "bg-ink-800"}`}
                    style={{ borderColor: i === T.attentionFrom ? "rgb(155 107 255 / 0.6)" : "var(--line-strong)" }}
                  >
                    <span className="block text-base text-fg">{t.text}</span>
                    <span className="block font-mono text-base text-fg-dim">{t.id}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-3 grid gap-1 sm:gap-2" style={{ gridTemplateColumns: `repeat(${N}, minmax(0, 1fr))` }}>
              {T.tokens.map((t, i) => (
                <div key={t.id} className="text-center">
                  <div className="tf-vecs space-y-1 rounded-md bg-ink-950/70 p-1.5" aria-label={`Vettore di «${t.text}»: ${T.vectors[i].join(", ")}`} role="img">
                    {T.vectors[i].map((v, d) => (
                      <span key={d} className="block h-1.5 overflow-hidden rounded-full bg-ink-700">
                        <span
                          className={`tf-vec block h-full origin-left rounded-full ${v >= 0 ? "bg-cyan" : "bg-violet"}`}
                          data-v={Math.abs(v)}
                          style={{ transform: `scaleX(${Math.abs(v)})` }}
                        />
                      </span>
                    ))}
                  </div>
                  <span className="tf-weight mt-2 block font-mono text-base text-fg-muted">{Math.round(T.attention[i] * 100)}%</span>
                </div>
              ))}
            </div>
            <p className="mt-2 px-2 text-base text-fg-dim sm:px-0">Percentuali: quanta attenzione «dorme» presta a ogni token.</p>

            <p className="mt-6 flex flex-wrap items-baseline gap-x-2 gap-y-2 px-2 text-xl text-fg sm:px-0">
              <span className="text-fg-muted">{T.sentence}</span>
              {T.generated.map((g, i) => (
                <span key={i} className="tf-gen rounded-md bg-electric/20 px-1.5 text-fg">
                  {g}
                </span>
              ))}
            </p>
          </div>
        </figure>
      </div>
    </Chapter>
  );
}
