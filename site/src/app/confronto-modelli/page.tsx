import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ModelCompare } from "@/components/pages/ModelCompare";
import { MODELS_VERIFIED_AT, formatItDate } from "@/data/models";

export const metadata: Metadata = {
  title: "Confronto tra modelli",
  description:
    "GPT, Claude, Gemini, Llama/Muse e DeepSeek a confronto: sviluppatori, accesso, capacità multimodali, ragionamento e storia delle versioni, con fonti ufficiali.",
};

export default function ConfrontoModelliPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Approfondimenti", href: "/laboratorio/" }, { label: "Confronto tra modelli" }]}
        eyebrow="Approfondimento"
        title="Le grandi famiglie di modelli a confronto"
        lead="Chi li sviluppa, come si usano, che cosa sanno leggere e produrre, come sono cambiati nel tempo. Niente classifiche: i punteggi dei test cambiano ogni mese e dicono poco sull'uso reale."
      >
        <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-signal-warn/40 bg-signal-warn/10 px-4 py-2 text-sm text-signal-warn">
          <span aria-hidden className="size-2 rounded-full bg-signal-warn" />
          Dati verificati al {formatItDate(MODELS_VERIFIED_AT)}, il settore cambia in fretta.
        </p>
      </PageHeader>

      <div className="wrap py-14 sm:py-20">
        <ModelCompare />

        <section aria-labelledby="come-leggere" className="mt-20 max-w-3xl">
          <h2 id="come-leggere" className="h-section">Come leggere il confronto</h2>
          <dl className="mt-8 grid gap-6">
            <div>
              <dt className="h-card">Chiuso e open-weight</dt>
              <dd className="prose-ai mt-2">Un modello chiuso si usa solo tramite i servizi di chi lo sviluppa (app o API). Di un modello open-weight vengono pubblicati i pesi: si può scaricare, eseguire sui propri computer e adattare, rispettando la licenza. Licenze come MIT e Apache 2.0 sono molto permissive; altre, come la Llama Community License, pongono condizioni.</dd>
            </div>
            <div>
              <dt className="h-card">Famiglia e modello</dt>
              <dd className="prose-ai mt-2">Ogni famiglia comprende più modelli contemporanei: grandi e lenti per i compiti difficili, piccoli e veloci per quelli semplici. Nella tabella indichiamo il rilascio più recente e, nelle note, gli altri modelli in uso.</dd>
            </div>
            <div>
              <dt className="h-card">Da dove vengono i dati</dt>
              <dd className="prose-ai mt-2">Solo da note di rilascio, documentazione e annunci ufficiali degli sviluppatori, linkati in fondo a ogni colonna. Il numero di parametri compare solo dove l&apos;azienda lo ha dichiarato.</dd>
            </div>
          </dl>
        </section>
      </div>
    </>
  );
}
