import type { ImageRef } from "./types";
/** Images used on the homepage (credited on /risorse/#crediti). */
export const HOME_CREDITS: ImageRef[] = [
  {
    src: "/images/home/eniac.jpg",
    alt: "Glen Beck e Betty Snyder programmano l'ENIAC collegando cavi ai pannelli, nel laboratorio balistico dell'esercito statunitense.",
    credit: "U.S. Army (autore sconosciuto), Pubblico dominio, Wikimedia Commons",
    width: 1340,
    height: 1024,
  },
  {
    src: "/images/home/turing.jpg",
    alt: "Ritratto in bianco e nero di Alan Turing a sedici anni, in giacca e cravatta.",
    credit: "Probabilmente Arthur Reginald Chaffin, Pubblico dominio, Wikimedia Commons",
    width: 675,
    height: 919,
  },
  {
    src: "/images/home/colossus.jpg",
    alt: "Il calcolatore Colossus a Bletchley Park: grandi telai pieni di valvole, con un'operatrice al lavoro.",
    credit: "Autore sconosciuto, Pubblico dominio, Wikimedia Commons",
    width: 1400,
    height: 934,
  },
  {
    src: "/images/home/mccarthy.jpg",
    alt: "John McCarthy, uno dei fondatori dell'Intelligenza Artificiale, fotografato a Stanford nel 2006.",
    credit: "null0, CC BY-SA 2.0, Wikimedia Commons",
    width: 1208,
    height: 1400,
  },
];

/** Lookup by file name, e.g. homeImage("eniac"). */
export const homeImage = (name: string) => HOME_CREDITS.find((i) => i.src.endsWith(`/${name}.jpg`))!;
