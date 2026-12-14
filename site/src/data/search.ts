import type { SearchEntry } from "./types";
import { ERAS, eraHref, LAB, labHref } from "./site";
import { ERA_CONTENT } from "./eras";
import { GLOSSARY } from "./glossary";

/** Static search index, built at compile time from the content data. */
export const SEARCH_INDEX: SearchEntry[] = [
  ...ERAS.flatMap((e) => {
    const c = ERA_CONTENT[e.slug];
    const href = eraHref(e.slug);
    return [
      { title: `${e.num} · ${e.title}`, href, section: e.period, text: `${e.tagline} ${c?.intro ?? ""}` },
      ...(c?.innovations ?? []).map((i) => ({ title: i.title, href, section: e.short, text: `${i.text} ${i.detail}` })),
      ...(c?.people ?? []).map((p) => ({ title: p.name, href, section: e.short, text: `${p.role}. ${p.text}` })),
    ];
  }),
  ...GLOSSARY.map((g) => ({ title: g.term, href: `/glossario/#${g.slug}`, section: "Glossario", text: g.definition })),
  ...LAB.map((l) => ({ title: l.title, href: labHref(l.slug), section: "Laboratorio", text: `${l.text} ${l.tag}` })),
  { title: "Come funziona un LLM", href: "/come-funziona-llm/", section: "Approfondimento", text: "Token, embedding, training, inferenza e architettura Transformer spiegati passo per passo." },
  { title: "Confronto tra modelli", href: "/confronto-modelli/", section: "Approfondimento", text: "GPT, Claude, Gemini, Llama, DeepSeek: sviluppatori, capacità multimodali, accesso e storia." },
  { title: "Applicazioni pratiche", href: "/applicazioni/", section: "Approfondimento", text: "L'AI in medicina, scuola, industria, finanza, arte, scienza e pubblica amministrazione." },
  { title: "Risorse", href: "/risorse/", section: "Approfondimento", text: "Paper scientifici, libri, corsi e crediti delle immagini." },
];
