"use client";

import Image from "next/image";
import { useRef } from "react";
import { homeImage } from "@/data/home-credits";
import { CHAPTERS } from "./data";
import { Chapter } from "./Chapter";
import { gsap, useHomeMotion } from "./useHomeMotion";

const PHOTOS = [
  { name: "eniac", caption: "ENIAC, 1946 circa. Glen Beck e Betty Snyder lo programmano a mano, spostando cavi e interruttori.", wide: true },
  { name: "turing", caption: "Alan Turing a 16 anni. Nel 1950 chiederà: «Le macchine possono pensare?»" },
  { name: "colossus", caption: "Colossus a Bletchley Park: il primo calcolatore elettronico programmabile, usato per decifrare." },
];

export function OriginsSection() {
  const ref = useRef<HTMLDivElement>(null);

  // Photos develop like prints: a slight zoom-out plus fade, once, as each one enters.
  useHomeMotion(ref, () => {
    gsap.utils.toArray<HTMLElement>(".photo").forEach((el) => {
      gsap.from(el.querySelector("img"), {
        scale: 1.08,
        autoAlpha: 0,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });
    });
  });

  return (
    <Chapter data={CHAPTERS.origini}>
      <div ref={ref} className="grid grid-cols-2 gap-4 sm:gap-6">
        {PHOTOS.map((p) => {
          const img = homeImage(p.name);
          return (
            <figure key={p.name} className={`photo ${p.wide ? "col-span-2" : "col-span-2 sm:col-span-1"}`}>
              <div className="overflow-hidden rounded-xl border bg-ink-850" style={{ borderColor: "var(--line)" }}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className={`w-full object-cover grayscale-[30%] ${p.wide ? "aspect-[4/3]" : "aspect-[4/5]"}`}
                />
              </div>
              <figcaption className="mt-3 text-base text-fg-muted">{p.caption}</figcaption>
            </figure>
          );
        })}
      </div>
    </Chapter>
  );
}
