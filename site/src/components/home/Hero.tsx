"use client";

import { useMotionPref } from "@/components/layout/MotionPreference";
import { NeuralCanvas } from "./NeuralCanvas";
import s from "./home.module.css";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function Hero() {
  const { reduced } = useMotionPref();

  const start = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("origini");
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    // Move focus too, so keyboard and screen reader users continue from the first chapter.
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
    history.replaceState(null, "", "#origini");
  };

  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-20 pt-[calc(var(--nav-h)+3rem)]">
      <div className={`${s.fadeIn} absolute inset-0 -z-10`} style={delay(150)}>
        <NeuralCanvas />
      </div>
      {/* Keeps the text area dark enough for AA contrast over the animated network. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 30% 55%, rgb(4 6 13 / 0.92), rgb(4 6 13 / 0.55) 60%, rgb(4 6 13 / 0.2)), linear-gradient(180deg, transparent 70%, var(--color-ink-950))",
        }}
      />

      <div className="wrap">
        <div className="max-w-4xl">
          <p className={`${s.rise} font-mono text-sm text-cyan`} style={delay(0)}>
            1936 — oggi
          </p>
          <h1 id="hero-title" className={`${s.rise} h-display mt-5`} style={delay(80)}>
            L&apos;evoluzione dell&apos;Intelligenza Artificiale
          </h1>
          <p className={`${s.rise} serif-accent mt-6 text-2xl text-fg sm:text-3xl`} style={delay(200)}>
            Dalle prime macchine intelligenti ai Large Language Models
          </p>
          <p className={`${s.rise} lead mt-8 max-w-[58ch]`} style={delay(320)}>
            Un racconto in nove capitoli: dai calcolatori grandi come una stanza ai modelli che scrivono, vedono e ragionano. Scorrendo la pagina
            vedrai come cambiano le idee, e alcune piccole animazioni ti mostreranno come funzionano davvero, passo dopo passo.
          </p>
          <div className={`${s.rise} mt-10 flex flex-wrap items-center gap-3`} style={delay(440)}>
            <a href="#origini" onClick={start} className="btn btn-primary min-h-12 px-6 text-base">
              Inizia il viaggio
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M12 5v14M6 13l6 6 6-6" />
              </svg>
            </a>
            <a href="#panoramica" className="btn btn-ghost min-h-12 px-6 text-base">
              Vai alle epoche
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
