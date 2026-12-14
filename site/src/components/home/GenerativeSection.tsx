"use client";

import { useRef } from "react";
import { CHAPTERS } from "./data";
import { Chapter } from "./Chapter";
import { gsap, useHomeMotion } from "./useHomeMotion";

const PROMPT = "Scrivi un verso sul mare d'inverno.";
const ANSWER = "Onde lente sotto un cielo d'argento: il mare d'inverno respira piano.";
const CODE = ["def media(voti):", "    if not voti:", "        return 0", "    return sum(voti) / len(voti)", "", "print(media([7, 8, 6.5]))"];

/* 10×10 "image": a sunset over the sea. Each cell has a target colour and a noise colour on top. */
const G = 10;
const PALETTE_NOISE = ["#4d7cff", "#9b6bff", "#2fd6f0", "#16213f", "#e8ecfb", "#7a86ab", "#22305a"];
const CELLS = Array.from({ length: G * G }, (_, k) => {
  const x = k % G;
  const y = Math.floor(k / G);
  const sun = Math.hypot(x - 4.5, y - 4.2) < 2;
  const sky = ["#16213f", "#22305a", "#3b3f8f", "#6a4fc9", "#9b6bff", "#c07bd9"][Math.min(5, y)];
  const sea = (x + y) % 3 === 0 && Math.abs(x - 4.5) < 2 ? "#ffb547" : y === 6 ? "#2a5fd6" : "#0e162e";
  const color = y >= 6 ? sea : sun ? "#ffb547" : sky;
  return { color, noise: PALETTE_NOISE[(k * 7 + y * 3) % PALETTE_NOISE.length] };
});

const BARS = Array.from({ length: 28 }, (_, i) => 0.25 + 0.7 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21)));

function Tile({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <figure className="flex flex-col rounded-2xl border bg-ink-900/80 p-5" style={{ borderColor: "var(--line)" }}>
      <div className="flex min-h-40 flex-1 items-center">{children}</div>
      <figcaption className="mt-4">
        <h3 className="h-card">{title}</h3>
        <p className="mt-1 text-base text-fg-muted">{text}</p>
      </figcaption>
    </figure>
  );
}

export function GenerativeSection() {
  const ref = useRef<HTMLDivElement>(null);

  // One loop for the four media, paused while off screen.
  useHomeMotion(ref, () => {
    const tl = gsap.timeline({
      repeat: -1,
      repeatDelay: 2.5,
      scrollTrigger: { trigger: ref.current, start: "top 85%", end: "bottom 15%", toggleActions: "play pause resume pause" },
    });
    tl.fromTo(".gen-char", { opacity: 0 }, { opacity: 1, duration: 0.01, stagger: 0.035 }, 0)
      .fromTo(".gen-noise", { opacity: 1 }, { opacity: 0, duration: 0.5, stagger: { amount: 2.2, from: "random" } }, 0)
      .fromTo(".gen-line", { autoAlpha: 0, x: -6 }, { autoAlpha: 1, x: 0, duration: 0.3, stagger: 0.4, ease: "power2.out" }, 0)
      .fromTo(
        ".gen-bar",
        { scaleY: 0.08 },
        {
          keyframes: [
            { scaleY: "random(0.2, 1)", duration: 0.6 },
            { scaleY: "random(0.2, 1)", duration: 0.6 },
            { scaleY: "random(0.2, 1)", duration: 0.6 },
            { scaleY: (i: number) => BARS[i], duration: 0.8 },
          ],
          ease: "sine.inOut",
          stagger: 0.02,
        },
        0,
      );
  });

  return (
    <Chapter data={CHAPTERS["ai-generativa"]}>
      <div ref={ref} className="grid gap-4 sm:grid-cols-2">
        <Tile title="Testo" text="Il modello continua il testo un token alla volta, seguendo la richiesta.">
          <div className="w-full space-y-3 text-base">
            <p className="rounded-lg bg-ink-800 px-3 py-2 text-fg-muted">{PROMPT}</p>
            <p className="text-fg">
              <span className="sr-only">{ANSWER}</span>
              <span aria-hidden>
                {ANSWER.split("").map((c, i) => (
                  <span key={i} className="gen-char">
                    {c}
                  </span>
                ))}
              </span>
            </p>
          </div>
        </Tile>

        <Tile title="Immagini" text="I modelli a diffusione partono da puro rumore e lo ripuliscono passo dopo passo.">
          <div className="mx-auto grid aspect-square w-40 overflow-hidden rounded-lg" style={{ gridTemplateColumns: `repeat(${G}, 1fr)` }} role="img" aria-label="Una griglia di pixel casuali che si ripulisce fino a mostrare un tramonto sul mare.">
            {CELLS.map((c, k) => (
              <span key={k} className="relative" style={{ background: c.color }}>
                <span className="gen-noise absolute inset-0 opacity-0" style={{ background: c.noise }} />
              </span>
            ))}
          </div>
        </Tile>

        <Tile title="Codice" text="Da una descrizione in italiano a un programma funzionante, riga per riga.">
          <pre className="w-full overflow-x-auto rounded-lg bg-ink-950 p-3 font-mono text-base leading-relaxed text-fg-muted">
            <code>
              {CODE.map((l, i) => (
                <span key={i} className="gen-line block min-h-[1.6em]">
                  {l.startsWith("def") || l.startsWith("print") ? <span className="text-cyan">{l}</span> : l}
                </span>
              ))}
            </code>
          </pre>
        </Tile>

        <Tile title="Audio" text="Voci sintetiche, musica e trascrizione del parlato: il suono diventa dati da prevedere.">
          <div className="flex h-28 w-full items-center justify-center gap-1" role="img" aria-label="Forma d'onda di un audio generato.">
            {BARS.map((b, i) => (
              <span key={i} className="gen-bar block h-full w-1.5 origin-center rounded-full bg-gradient-to-t from-electric to-cyan" style={{ transform: `scaleY(${b})` }} />
            ))}
          </div>
        </Tile>
      </div>
    </Chapter>
  );
}
