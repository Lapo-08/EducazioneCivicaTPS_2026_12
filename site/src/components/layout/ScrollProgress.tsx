"use client";

import { useEffect, useRef, useState } from "react";

/** Thin top progress bar + back-to-top button. One passive scroll listener, rAF-throttled. */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      setShowTop(window.scrollY > window.innerHeight * 1.2);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5">
        <div ref={bar} className="h-full origin-left bg-gradient-to-r from-electric via-violet to-cyan" style={{ transform: "scaleX(0)" }} />
      </div>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: document.documentElement.dataset.motion === "reduced" ? "auto" : "smooth" })}
        aria-label="Torna all'inizio della pagina"
        className={`btn btn-ghost fixed bottom-5 right-5 z-40 size-12 !px-0 bg-ink-900/90 backdrop-blur transition-[opacity,transform] duration-300 ${showTop ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
        tabIndex={showTop ? 0 : -1}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </button>
    </>
  );
}
