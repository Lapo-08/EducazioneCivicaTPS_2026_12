"use client";

import { useRef } from "react";
import { CHAPTERS, DEEP_OUTPUT, DEEP_STEPS } from "./data";
import { Chapter } from "./Chapter";
import { gsap, useHomeMotion } from "./useHomeMotion";

const LAYER_X = [60, 220, 380, 540];
const LAYER_N = [4, 5, 5, 3];
const nodeY = (layer: number, i: number) => 170 + (i - (LAYER_N[layer] - 1) / 2) * 58;
const LAYERS = LAYER_X.map((x, l) => Array.from({ length: LAYER_N[l] }, (_, i) => ({ x, y: nodeY(l, i) })));
/** Paths of the signal through the network: node index per layer, always ending on "gatto". */
const SIGNALS = [
  [0, 1, 2, 0],
  [2, 3, 1, 0],
  [3, 0, 3, 0],
];

export function DeepLearningSection() {
  const ref = useRef<HTMLDivElement>(null);

  // Desktop: the scene pins and is scrubbed by scroll. Mobile: same sequence, played once, no pin.
  useHomeMotion(ref, ({ isDesktop }) => {
    const tl = gsap.timeline({
      defaults: { ease: "power2.out", duration: isDesktop ? 1 : 0.5 },
      scrollTrigger: isDesktop
        ? { trigger: ".dl-stage", pin: true, start: "center 54%", end: "+=220%", scrub: 0.6 }
        : { trigger: ".dl-stage", start: "top 65%", once: true },
    });
    const caption = (i: number) => {
      tl.to(".dl-step", { opacity: (j: number) => (j === i ? 1 : 0.4), duration: 0.3 }, "<");
    };

    tl.set(".dl-step", { opacity: 0.4 })
      .set(".dl-out-glow", { opacity: 0 })
      .set(".dl-bar", { scaleX: 0 })
      .from(".dl-n-0", { scale: 0.6, opacity: 0, transformOrigin: "50% 50%", stagger: 0.1 });
    caption(0);
    tl.from(".dl-n-1", { scale: 0.6, opacity: 0, transformOrigin: "50% 50%", stagger: 0.08 })
      .from(".dl-n-2", { scale: 0.6, opacity: 0, transformOrigin: "50% 50%", stagger: 0.08 }, "<0.3");
    caption(1);
    tl.from(".dl-c-0", { opacity: 0, stagger: 0.01 })
      .from(".dl-c-1", { opacity: 0, stagger: 0.01 }, "<0.2")
      .from(".dl-c-2", { opacity: 0, stagger: 0.01 }, "<0.2")
      .from(".dl-n-3", { scale: 0.6, opacity: 0, transformOrigin: "50% 50%", stagger: 0.1 }, "<0.2");
    caption(2);
    tl.addLabel("signal");
    SIGNALS.forEach((path, k) => {
      const pts = path.map((i, l) => LAYERS[l][i]);
      tl.set(`.dl-sig-${k}`, { x: pts[0].x, y: pts[0].y, autoAlpha: 1 }, `signal+=${k * 0.25}`).to(
        `.dl-sig-${k}`,
        { keyframes: pts.slice(1).map((p) => ({ x: p.x, y: p.y, duration: 0.6, ease: "none" })) },
        `signal+=${k * 0.25}`,
      );
      tl.to(`.dl-sig-${k}`, { autoAlpha: 0, duration: 0.2 });
    });
    caption(3);
    tl.to(".dl-out-glow", { opacity: 1, duration: 0.4 }).to(".dl-bar", { scaleX: (i: number) => DEEP_OUTPUT[i].p, stagger: 0.1 }, "<");
    caption(4);
    if (isDesktop) tl.to({}, { duration: 0.6 }); // a short hold before the pin releases
  });

  return (
    <Chapter data={CHAPTERS["deep-learning"]} layout="stacked">
      <div ref={ref}>
        <figure className="dl-stage grid items-center gap-8 rounded-2xl border bg-ink-900/80 p-5 sm:p-8 lg:grid-cols-12" style={{ borderColor: "var(--line)" }}>
          <div className="lg:col-span-4">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="h-card">Dentro una rete neurale</h3>
              <span className="demo-badge">Schema semplificato</span>
            </div>
            <ol className="mt-5 space-y-3">
              {DEEP_STEPS.map((s, i) => (
                <li key={s.title} className="dl-step flex gap-3">
                  <span className="font-mono text-base text-cyan">{i + 1}</span>
                  <span>
                    <span className="block font-medium text-fg">{s.title}</span>
                    <span className="block text-base text-fg-muted">{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-8">
            <svg viewBox="0 0 600 340" className="mx-auto w-full max-w-[calc((100svh-16rem)*1.76)]" role="img" aria-label="Rete neurale con 4 ingressi, due strati nascosti da 5 neuroni e 3 uscite. Il segnale attraversa i collegamenti e l'uscita «gatto» si accende.">
              {LAYERS.slice(0, -1).map((layer, l) =>
                layer.flatMap((a, i) =>
                  LAYERS[l + 1].map((b, j) => (
                    <line key={`${l}-${i}-${j}`} className={`dl-c-${l}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="rgb(127 162 255 / 0.28)" strokeWidth="1.2" />
                  )),
                ),
              )}
              {LAYERS.map((layer, l) =>
                layer.map((n, i) => (
                  <g key={`${l}-${i}`} className={`dl-n-${l}`}>
                    {l === 3 && i === 0 && <circle className="dl-out-glow" cx={n.x} cy={n.y} r="24" fill="rgb(47 214 240 / 0.25)" />}
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r="14"
                      fill="var(--color-ink-800)"
                      stroke={l === 0 ? "var(--color-cyan)" : l === 3 ? "var(--color-electric-soft)" : "var(--color-violet)"}
                      strokeWidth="2"
                    />
                  </g>
                )),
              )}
              {SIGNALS.map((_, k) => (
                <circle key={k} className={`dl-sig-${k} invisible opacity-0`} cx="0" cy="0" r="6" fill="var(--color-cyan)" />
              ))}
            </svg>
            <div className="mx-auto mt-4 grid max-w-md gap-2">
              {DEEP_OUTPUT.map((o, i) => (
                <div key={o.label} className="grid grid-cols-[4.5rem_1fr_3.5rem] items-center gap-3 font-mono text-base">
                  <span className={i === 0 ? "text-fg" : "text-fg-muted"}>{o.label}</span>
                  <span className="h-2 overflow-hidden rounded-full bg-ink-700">
                    <span className={`dl-bar block h-full origin-left rounded-full ${i === 0 ? "bg-cyan" : "bg-fg-dim"}`} style={{ transform: `scaleX(${o.p})` }} />
                  </span>
                  <span className="text-right tabular-nums text-fg-muted">{Math.round(o.p * 100)}%</span>
                </div>
              ))}
            </div>
          </div>
        </figure>
      </div>
    </Chapter>
  );
}
