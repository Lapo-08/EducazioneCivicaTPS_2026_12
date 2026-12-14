"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

/** Reduced motion = OS setting OR the site toggle (persisted). Components read `reduced`. */
const Ctx = createContext<{ reduced: boolean; toggle: () => void }>({ reduced: false, toggle: () => {} });

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stored = localStorage.getItem("motion");
    const sync = () => setReduced(stored ? stored === "reduced" : mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? "reduced" : "full";
  }, [reduced]);

  const toggle = useCallback(() => {
    setReduced((r) => {
      localStorage.setItem("motion", r ? "full" : "reduced");
      return !r;
    });
  }, []);

  return <Ctx.Provider value={{ reduced, toggle }}>{children}</Ctx.Provider>;
}

export const useMotionPref = () => useContext(Ctx);
