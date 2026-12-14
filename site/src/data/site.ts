import type { EraSummary } from "./types";

export const SITE = {
  name: "Evoluzione dell'AI",
  title: "L'evoluzione dell'Intelligenza Artificiale",
  description:
    "Un viaggio interattivo dalle prime macchine calcolatrici ai Large Language Models: storia, concetti e simulatori per capire come funziona l'intelligenza artificiale.",
  url: "https://example.org",
};

/** The nine historical eras, in order. Full content lives in src/data/eras/<slug>.ts */
export const ERAS: EraSummary[] = [
  { slug: "origini", num: "01", title: "Le origini dell'AI", short: "Origini", period: "1940–1950", tagline: "Dai calcolatori elettromeccanici all'idea di una macchina che pensa.", accent: "cyan" },
  { slug: "nascita-ai", num: "02", title: "La nascita dell'Intelligenza Artificiale", short: "Nascita dell'AI", period: "1950–1970", tagline: "Dartmouth dà un nome alla disciplina; il Perceptron impara dai dati.", accent: "electric" },
  { slug: "sistemi-esperti", num: "03", title: "Sistemi esperti e limiti dell'AI", short: "Sistemi esperti", period: "1970–1990", tagline: "La conoscenza scritta a regole, l'industria e i due inverni dell'AI.", accent: "violet" },
  { slug: "machine-learning", num: "04", title: "Machine Learning", short: "Machine Learning", period: "1990–2010", tagline: "Dalle regole scritte a mano all'apprendimento dai dati.", accent: "cyan" },
  { slug: "deep-learning", num: "05", title: "Deep Learning", short: "Deep Learning", period: "2010–2017", tagline: "Reti profonde, GPU e grandi dataset: le macchine imparano a vedere.", accent: "electric" },
  { slug: "transformer-llm", num: "06", title: "La nascita dei Large Language Models", short: "Transformer e LLM", period: "2017–2020", tagline: "«Attention Is All You Need»: il Transformer cambia il linguaggio.", accent: "violet" },
  { slug: "ai-generativa", num: "07", title: "L'esplosione dell'AI generativa", short: "AI Generativa", period: "2020–2023", tagline: "GPT-3, ChatGPT, DALL·E, Stable Diffusion: l'AI inizia a creare.", accent: "cyan" },
  { slug: "ai-moderna", num: "08", title: "L'AI moderna", short: "AI Moderna", period: "2023–oggi", tagline: "Modelli multimodali, agenti e modelli che ragionano.", accent: "electric" },
  { slug: "futuro", num: "09", title: "Il futuro dell'Intelligenza Artificiale", short: "Futuro", period: "Domani", tagline: "AGI, robotica, lavoro, medicina, scuola: opportunità e rischi.", accent: "violet" },
];

export const eraHref = (slug: string) => `/storia/${slug}/`;

export const LAB = [
  { slug: "rete-neurale", title: "Simulatore di rete neurale", text: "Modifica pesi e input e guarda il segnale attraversare i livelli.", tag: "Deep Learning" },
  { slug: "classificatore", title: "Simulatore di Machine Learning", text: "Aggiungi punti, avvia l'addestramento e osserva il confine di decisione.", tag: "Machine Learning" },
  { slug: "attention", title: "Transformer e Self-Attention", text: "Scrivi una frase, guarda i token e clicca una parola per vedere le relazioni.", tag: "Transformer" },
  { slug: "generazione-testo", title: "Generazione di testo", text: "Next token prediction passo per passo, con probabilità illustrative.", tag: "LLM" },
];
export const labHref = (slug: string) => `/laboratorio/${slug}/`;

export type NavItem = { label: string; href: string; children?: { label: string; href: string; meta?: string }[] };

export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Storia dell'AI",
    href: "/storia/",
    children: ERAS.map((e) => ({ label: e.short, href: eraHref(e.slug), meta: e.period })),
  },
  { label: "Machine Learning", href: eraHref("machine-learning") },
  { label: "Deep Learning", href: eraHref("deep-learning") },
  { label: "Transformer e LLM", href: eraHref("transformer-llm") },
  { label: "AI Generativa", href: eraHref("ai-generativa") },
  { label: "AI Moderna", href: eraHref("ai-moderna") },
  { label: "Futuro", href: eraHref("futuro") },
  {
    label: "Approfondimenti",
    href: "/laboratorio/",
    children: [
      ...LAB.map((l) => ({ label: l.title, href: labHref(l.slug), meta: "Lab" })),
      { label: "Come funziona un LLM", href: "/come-funziona-llm/" },
      { label: "Confronto tra modelli", href: "/confronto-modelli/" },
      { label: "Applicazioni pratiche", href: "/applicazioni/" },
      { label: "Risorse", href: "/risorse/" },
    ],
  },
  { label: "Glossario", href: "/glossario/" },
];
