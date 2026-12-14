"use client";

import { type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useMotionPref } from "@/components/layout/MotionPreference";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Same breakpoint as Tailwind `lg`: pinned scenes only from here up. */
export const DESKTOP_MQ = "(min-width: 1024px)";

export type MotionCtx = { isDesktop: boolean };

/**
 * Runs `setup` only when motion is allowed (site toggle AND OS setting).
 * With reduced motion nothing is created, so the markup stays in its static, fully visible state.
 * Everything is scoped to `scope` and reverted on unmount or when the preference changes.
 */
export function useHomeMotion(scope: RefObject<HTMLElement | null>, setup: (ctx: MotionCtx) => void | (() => void)) {
  const { reduced } = useMotionPref();

  useGSAP(
    () => {
      if (reduced) return;
      const mm = gsap.matchMedia();
      mm.add(
        { isDesktop: DESKTOP_MQ, isMobile: "(max-width: 1023.98px)", reduce: "(prefers-reduced-motion: reduce)" },
        (ctx) => {
          const { isDesktop, reduce } = ctx.conditions ?? {};
          if (reduce) return;
          return setup({ isDesktop: Boolean(isDesktop) });
        },
        scope,
      );
      return () => mm.revert();
    },
    { scope, dependencies: [reduced], revertOnUpdate: true },
  );

  return reduced;
}

export { gsap, ScrollTrigger };
