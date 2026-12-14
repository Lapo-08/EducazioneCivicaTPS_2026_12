"use client";

import { useEffect, useRef } from "react";
import { useMotionPref } from "@/components/layout/MotionPreference";

type Node = { x: number; y: number; layer: number; energy: number; out: number[] };
type Edge = { a: number; b: number };
type Pulse = { edge: number; t: number; speed: number };

/** Small deterministic PRNG: same network on every load, no hydration surprises. */
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Layered neural network drawn on canvas: pulses travel left to right and, on arrival,
 * continue on a random outgoing connection, like a signal crossing the layers.
 * Paused off-screen and in background tabs; a single static frame with reduced motion.
 */
export function NeuralCanvas({ className = "", intensity = 1 }: { className?: string; intensity?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { reduced } = useMotionPref();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = reduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let nodes: Node[] = [];
    let edges: Edge[] = [];
    let pulses: Pulse[] = [];
    let raf = 0;
    let last = 0;
    let onScreen = true;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      if (!w || !h) return;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const rand = rng(11);
      const layers = Math.max(4, Math.min(9, Math.round(w / 165)));
      nodes = [];
      const byLayer: number[][] = [];
      for (let l = 0; l < layers; l++) {
        const count = 3 + Math.floor(rand() * (h > 600 ? 5 : 3));
        byLayer.push([]);
        for (let i = 0; i < count; i++) {
          byLayer[l].push(nodes.length);
          nodes.push({
            x: ((l + 0.5) / layers) * w + (rand() - 0.5) * 40,
            y: ((i + 0.5) / count) * h * 0.86 + h * 0.07 + (rand() - 0.5) * 50,
            layer: l,
            energy: 0,
            out: [],
          });
        }
      }
      edges = [];
      for (let l = 0; l < layers - 1; l++) {
        for (const a of byLayer[l]) {
          // 2–3 connections per node keeps the drawing airy.
          const targets = [...byLayer[l + 1]].sort(() => rand() - 0.5).slice(0, 2 + Math.floor(rand() * 2));
          for (const b of targets) {
            nodes[a].out.push(edges.length);
            edges.push({ a, b });
          }
        }
      }
      const firstLayerEdges = byLayer[0].flatMap((i) => nodes[i].out);
      pulses = Array.from({ length: Math.round(layers * 1.6 * intensity) }, () => ({
        edge: firstLayerEdges[Math.floor(rand() * firstLayerEdges.length)] ?? 0,
        t: rand(),
        speed: 0.35 + rand() * 0.35,
      }));
    };

    const spawn = (p: Pulse) => {
      const target = nodes[edges[p.edge].b];
      target.energy = 1;
      if (target.out.length) {
        p.edge = target.out[Math.floor(Math.random() * target.out.length)];
      } else {
        // Reached the output layer: restart from a random input connection.
        const starts = nodes.filter((n) => n.layer === 0).flatMap((n) => n.out);
        p.edge = starts[Math.floor(Math.random() * starts.length)];
      }
      p.t = 0;
    };

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, w, h);

      ctx.lineWidth = 1;
      ctx.strokeStyle = `rgba(127, 162, 255, ${0.14 * intensity})`;
      ctx.beginPath();
      for (const e of edges) {
        ctx.moveTo(nodes[e.a].x, nodes[e.a].y);
        ctx.lineTo(nodes[e.b].x, nodes[e.b].y);
      }
      ctx.stroke();

      for (const p of pulses) {
        p.t += p.speed * dt;
        if (p.t >= 1) spawn(p);
        const e = edges[p.edge];
        const A = nodes[e.a];
        const B = nodes[e.b];
        const x = A.x + (B.x - A.x) * p.t;
        const y = A.y + (B.y - A.y) * p.t;
        const tail = Math.max(0, p.t - 0.18);
        const g = ctx.createLinearGradient(A.x + (B.x - A.x) * tail, A.y + (B.y - A.y) * tail, x, y);
        g.addColorStop(0, "rgba(47, 214, 240, 0)");
        g.addColorStop(1, `rgba(47, 214, 240, ${0.85 * intensity})`);
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(A.x + (B.x - A.x) * tail, A.y + (B.y - A.y) * tail);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.fillStyle = `rgba(214, 246, 255, ${intensity})`;
        ctx.beginPath();
        ctx.arc(x, y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const n of nodes) {
        n.energy = Math.max(0, n.energy - dt * 1.4);
        if (n.energy > 0.02) {
          ctx.fillStyle = `rgba(155, 107, 255, ${0.28 * n.energy * intensity})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 4 + n.energy * 10, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = `rgba(232, 236, 251, ${(0.35 + n.energy * 0.6) * intensity})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000 || 0)); // rAF time can precede performance.now()
      last = now;
      draw(dt);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (still || raf || !onScreen || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    build();
    if (still) draw(0);
    start();

    const ro = new ResizeObserver(() => {
      build();
      if (still) draw(0);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [reduced, intensity]);

  return <canvas ref={ref} aria-hidden className={`block h-full w-full ${className}`} />;
}
