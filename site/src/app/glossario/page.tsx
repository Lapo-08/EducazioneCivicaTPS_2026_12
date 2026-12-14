import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { GlossaryExplorer } from "@/components/pages/GlossaryExplorer";
import { GLOSSARY } from "@/data/glossary";

export const metadata: Metadata = {
  title: "Glossario",
  description: `${GLOSSARY.length} termini dell'intelligenza artificiale spiegati in parole semplici: da algoritmo a Transformer, da token a RLHF.`,
};

export default function GlossarioPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Glossario" }]}
        eyebrow="Glossario"
        title="Le parole dell'intelligenza artificiale"
        lead="Definizioni brevi e senza formule per i termini che incontri nel sito e nelle notizie. Cerca una parola o scegli una lettera; i collegamenti «Vedi anche» portano ai concetti vicini."
      />
      <GlossaryExplorer />
    </>
  );
}
