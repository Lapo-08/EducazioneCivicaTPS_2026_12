import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { LlmStepper } from "@/components/pages/LlmStepper";
import { labHref } from "@/data/site";

export const metadata: Metadata = {
  title: "Come funziona un LLM",
  description:
    "Token, embedding, blocchi Transformer, probabilità del prossimo token, addestramento e inferenza: come funziona un Large Language Model, spiegato passo per passo.",
};

const SECTIONS = [
  { id: "token", label: "Token" },
  { id: "embedding", label: "Embedding" },
  { id: "transformer", label: "Transformer" },
  { id: "prossimo-token", label: "Prossimo token" },
  { id: "addestramento", label: "Addestramento" },
  { id: "inferenza", label: "Inferenza" },
  { id: "scala", label: "Numeri di scala" },
  { id: "limiti", label: "Limiti" },
];

// Illustrative 2D projection: similar words sit close together.
const POINTS = [
  { w: "gatto", x: 70, y: 70, g: "a" }, { w: "cane", x: 110, y: 95, g: "a" }, { w: "cavallo", x: 60, y: 125, g: "a" },
  { w: "auto", x: 300, y: 60, g: "b" }, { w: "treno", x: 340, y: 95, g: "b" }, { w: "bici", x: 280, y: 115, g: "b" },
  { w: "Roma", x: 180, y: 215, g: "c" }, { w: "Parigi", x: 235, y: 240, g: "c" }, { w: "Milano", x: 150, y: 255, g: "c" },
] as const;
const GROUP_COLOR = { a: "var(--color-violet)", b: "var(--color-cyan)", c: "var(--color-electric-soft)" };

const SCALE = [
  { what: "Parametri", example: "GPT-2 (2019): 1,5 miliardi. GPT-3 (2020): 175 miliardi. DeepSeek-V3 (2024): 671 miliardi, di cui 37 miliardi attivi per token.", note: "Molti sviluppatori non dichiarano più il numero di parametri dei modelli di punta." },
  { what: "Testo di addestramento", example: "GPT-3: circa 300 miliardi di token. Llama 3 (2024): oltre 15 bilioni di token. DeepSeek-V3: 14,8 bilioni di token.", note: "Un bilione è mille miliardi. Una persona che legge tutta la vita incontra meno di un miliardo di parole." },
  { what: "Vocabolario", example: "Da circa 32.000 a oltre 200.000 token diversi, a seconda del tokenizzatore.", note: "Vocabolari più grandi rendono più efficienti le lingue diverse dall'inglese." },
  { what: "Dimensione dei vettori", example: "GPT-3: 12.288 numeri per ogni token, attraverso 96 blocchi Transformer.", note: "Dato pubblicato nell'articolo di GPT-3." },
  { what: "Finestra di contesto", example: "GPT-3 (2020): 2.048 token. Nel 2026 diversi modelli arrivano a 1 milione di token, centinaia di migliaia di parole.", note: "Più contesto significa anche più calcolo per ogni risposta." },
  { what: "Hardware", example: "L'addestramento dei modelli di punta usa da migliaia a decine di migliaia di GPU o TPU per settimane o mesi.", note: "Per questo l'energia e il costo sono diventati temi pubblici." },
];

function SectionTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return <h2 id={id} className="h-section scroll-mt-24">{children}</h2>;
}

export default function ComeFunzionaLlmPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Approfondimenti", href: "/laboratorio/" }, { label: "Come funziona un LLM" }]}
        eyebrow="Approfondimento"
        title="Come funziona un Large Language Model"
        lead="Un LLM fa una cosa sola: dato un testo, stima quale pezzo di parola viene dopo. Ripetuta miliardi di volte su enormi quantità di testo, questa abilità diventa capacità di rispondere, tradurre e programmare. Ecco il percorso, un passo alla volta."
      >
        <nav aria-label="In questa pagina" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="chip min-h-11 px-4 hover:border-[var(--line-strong)] hover:text-fg">{s.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <section aria-labelledby="segui" className="wrap py-16 sm:py-20">
        <h2 id="segui" className="h-section max-w-3xl">Segui una frase nel modello</h2>
        <p className="lead mt-4 max-w-2xl">Premi Avanti per vedere che cosa succede alla frase in ogni stadio, oppure tocca direttamente uno stadio dello schema.</p>
        <div className="mt-10">
          <LlmStepper />
        </div>
      </section>

      <div className="wrap-prose space-y-20 pb-24">
        <section aria-labelledby="token">
          <SectionTitle id="token">1. Dal testo ai token</SectionTitle>
          <div className="prose-ai mt-6">
            <p>Un modello linguistico non legge lettere né parole intere, ma <strong>token</strong>: pezzi di testo che possono essere una parola comune («casa»), una parte di parola («incre» + «dibile») o un segno di punteggiatura. Il vocabolario dei token viene costruito prima dell&apos;addestramento, scegliendo le sequenze di caratteri più frequenti.</p>
            <p>Ogni token corrisponde a un numero. Da qui in avanti il modello lavora solo con numeri: per questo lunghezza dei testi, limiti e prezzi dei servizi si misurano in token e non in parole.</p>
          </div>
        </section>

        <section aria-labelledby="embedding">
          <SectionTitle id="embedding">2. Embedding: le parole diventano punti nello spazio</SectionTitle>
          <div className="prose-ai mt-6">
            <p>Ogni token viene trasformato in un <strong>vettore</strong>, una lista di migliaia di numeri. Durante l&apos;addestramento questi numeri si sistemano in modo che parole usate in contesti simili finiscano vicine. Nessuno decide a mano dove va «gatto»: la posizione emerge dai testi.</p>
          </div>
          <figure className="mt-8 rounded-[var(--radius-card)] border bg-ink-900/70 p-4 sm:p-6" style={{ borderColor: "var(--line)" }}>
            <svg viewBox="0 0 400 290" className="h-auto w-full" role="img" aria-labelledby="emb-title emb-desc">
              <title id="emb-title">Mappa illustrativa degli embedding</title>
              <desc id="emb-desc">Tre gruppi di parole: animali (gatto, cane, cavallo) in alto a sinistra, mezzi di trasporto (auto, treno, bici) in alto a destra, città (Roma, Parigi, Milano) in basso al centro.</desc>
              <line x1="20" y1="275" x2="390" y2="275" stroke="var(--line-strong)" />
              <line x1="20" y1="275" x2="20" y2="15" stroke="var(--line-strong)" />
              <text x="390" y="270" textAnchor="end" fontSize="10" fill="var(--color-fg-dim)">dimensione 1</text>
              <text x="26" y="22" fontSize="10" fill="var(--color-fg-dim)">dimensione 2</text>
              {POINTS.map((p) => (
                <g key={p.w}>
                  <circle cx={p.x} cy={p.y} r="5" fill={GROUP_COLOR[p.g]} />
                  <text x={p.x + 9} y={p.y + 4} fontSize="13" fill="var(--color-fg)">{p.w}</text>
                </g>
              ))}
            </svg>
            <figcaption className="mt-3 text-sm text-fg-dim">Schema illustrativo: i vettori veri hanno migliaia di dimensioni; qui sono «schiacciati» su due per poterli disegnare.</figcaption>
          </figure>
        </section>

        <section aria-labelledby="transformer">
          <SectionTitle id="transformer">3. I blocchi Transformer</SectionTitle>
          <div className="prose-ai mt-6">
            <p>Il cuore del modello è una pila di <strong>blocchi Transformer</strong> tutti uguali, introdotti nel 2017 dall&apos;articolo «Attention Is All You Need». Ogni blocco ha due parti:</p>
          </div>
          <figure className="mt-8">
            <div className="relative rounded-[var(--radius-card)] border border-dashed p-4 pt-10 sm:p-6 sm:pt-10" style={{ borderColor: "var(--line-strong)" }}>
              <span className="absolute top-3 right-4 font-mono text-sm text-electric-soft">× N blocchi</span>
              <ol className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
                <li className="rounded-xl border border-violet/40 bg-violet/10 p-4">
                  <p className="font-semibold text-fg">Self-attention</p>
                  <p className="mt-1 text-sm text-fg-muted">Ogni token raccoglie informazioni dagli altri token, pesandole per rilevanza.</p>
                </li>
                <li aria-hidden className="text-center font-mono text-fg-dim">
                  <span className="sm:hidden">↓</span><span className="hidden sm:inline">→</span>
                </li>
                <li className="rounded-xl border border-cyan/40 bg-cyan/10 p-4">
                  <p className="font-semibold text-fg">Feed-forward</p>
                  <p className="mt-1 text-sm text-fg-muted">Ogni vettore viene rielaborato da solo: qui si pensa sia conservata molta conoscenza.</p>
                </li>
              </ol>
            </div>
            <figcaption className="mt-3 text-sm text-fg-dim">Dopo ogni parte, il risultato viene sommato all&apos;ingresso (collegamento residuo) e normalizzato. Il numero di blocchi va da una dozzina a oltre cento.</figcaption>
          </figure>
          <div className="prose-ai mt-8">
            <p>La <strong>self-attention</strong> risolve un problema classico: il significato di una parola dipende dalle altre. In «la pesca è matura» e «vado a pesca», «pesca» si chiarisce guardando il resto della frase. Ogni blocco ha più «teste» di attenzione che cercano relazioni diverse (grammaticali, di significato, di posizione), tutte calcolate in parallelo.</p>
            <p>Puoi provare questo meccanismo nel <Link href={labHref("attention")} className="text-cyan underline underline-offset-4">simulatore di self-attention</Link>.</p>
          </div>
        </section>

        <section aria-labelledby="prossimo-token">
          <SectionTitle id="prossimo-token">4. La probabilità del prossimo token</SectionTitle>
          <div className="prose-ai mt-6">
            <p>Dopo l&apos;ultimo blocco, il vettore dell&apos;ultimo token viene confrontato con tutto il vocabolario: ne esce un punteggio per ogni token possibile. La funzione <strong>softmax</strong> trasforma i punteggi in probabilità. Il modello non «sa» la risposta: ha una distribuzione di possibilità, e una di queste viene scelta.</p>
            <p>Il token scelto si aggiunge al testo e tutto ricomincia. Una risposta di 500 parole richiede quindi centinaia di passaggi completi attraverso il modello. Puoi osservarlo nel <Link href={labHref("generazione-testo")} className="text-cyan underline underline-offset-4">simulatore di generazione del testo</Link>.</p>
          </div>
        </section>

        <section aria-labelledby="addestramento">
          <SectionTitle id="addestramento">5. Come si addestra</SectionTitle>
          <ol className="mt-8 grid gap-4">
            {[
              { t: "Pre-training", d: "Il modello legge enormi raccolte di testi (pagine web, libri, articoli scientifici, codice) e per ogni posizione prova a indovinare il token successivo. La funzione di perdita misura quanto era lontano dal token vero; la retropropagazione e la discesa del gradiente correggono di poco miliardi di parametri. È la fase più lunga e costosa: ne esce un modello che conosce la lingua ma non sa ancora fare l'assistente." },
              { t: "Fine-tuning con istruzioni", d: "Si continua l'addestramento su esempi curati di domande e buone risposte scritte da persone. Il modello impara il formato della conversazione e a seguire istruzioni." },
              { t: "RLHF e RLAIF", d: "Persone (RLHF) o un altro modello guidato da principi scritti (RLAIF) confrontano più risposte e indicano la migliore. Da questi giudizi si ricava un segnale di ricompensa che orienta il modello verso risposte utili, oneste e sicure. Con lo stesso apprendimento per rinforzo, su problemi con soluzione verificabile, si addestrano anche i modelli di ragionamento." },
            ].map((s, i) => (
              <li key={s.t} className="grid grid-cols-[2.5rem_1fr] gap-4 rounded-[var(--radius-card)] border bg-ink-900/60 p-5" style={{ borderColor: "var(--line)" }}>
                <span aria-hidden className="grid size-10 place-items-center rounded-full bg-electric/15 font-mono text-electric-soft">{i + 1}</span>
                <div>
                  <h3 className="h-card">{s.t}</h3>
                  <p className="prose-ai mt-2">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="inferenza">
          <SectionTitle id="inferenza">6. Quando lo usi: l&apos;inferenza</SectionTitle>
          <dl className="mt-8 grid gap-6">
            <div>
              <dt className="h-card">Autoregressione</dt>
              <dd className="prose-ai mt-2">Il modello genera un token alla volta e ogni token prodotto diventa parte dell&apos;input per il successivo. Per questo le risposte compaiono parola dopo parola.</dd>
            </div>
            <div>
              <dt className="h-card">Finestra di contesto</dt>
              <dd className="prose-ai mt-2">È la quantità massima di token che il modello considera insieme: istruzioni, conversazione, documenti allegati e risposta. Ciò che resta fuori non viene visto. Il modello non ricorda le conversazioni passate, a meno che il servizio non le reinserisca nel contesto.</dd>
            </div>
            <div>
              <dt className="h-card">Temperatura</dt>
              <dd className="prose-ai mt-2">Regola quanto la scelta del token è casuale. Con temperatura bassa vince quasi sempre il token più probabile (risposte stabili, adatte a fatti e codice); con temperatura alta emergono anche token meno probabili (testi più vari, ma più errori).</dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="scala">
          <SectionTitle id="scala">7. Ordini di grandezza</SectionTitle>
          <p className="prose-ai mt-6">Numeri pubblicati dagli sviluppatori negli articoli tecnici. Servono a dare la scala, non a fare classifiche.</p>
          <div className="mt-8 overflow-x-auto rounded-[var(--radius-card)] border" style={{ borderColor: "var(--line)" }} role="region" aria-label="Tabella degli ordini di grandezza" tabIndex={0}>
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead className="bg-ink-850 text-fg">
                <tr>
                  <th scope="col" className="p-4 font-semibold">Grandezza</th>
                  <th scope="col" className="p-4 font-semibold">Esempi</th>
                </tr>
              </thead>
              <tbody>
                {SCALE.map((r) => (
                  <tr key={r.what} className="border-t align-top" style={{ borderColor: "var(--line)" }}>
                    <th scope="row" className="p-4 font-medium text-fg">{r.what}</th>
                    <td className="p-4 text-fg-muted">
                      {r.example}
                      <span className="mt-1 block text-fg-dim">{r.note}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="limiti">
          <SectionTitle id="limiti">8. I limiti da conoscere</SectionTitle>
          <dl className="mt-8 grid gap-6">
            {[
              { t: "Allucinazioni", d: "Il modello produce testo plausibile, non consulta un archivio di fatti verificati. Può inventare citazioni, numeri o fonti con lo stesso tono sicuro delle informazioni vere. Le risposte importanti vanno controllate." },
              { t: "Dati di addestramento", d: "Il modello conosce il mondo fino a una data di taglio e riflette i testi su cui è stato addestrato, con i loro errori e pregiudizi. Restano aperte questioni di diritto d'autore e di privacy sui dati raccolti dal web." },
              { t: "Costi ed energia", d: "Addestrare e usare i modelli più grandi richiede data center, chip specializzati, elettricità e acqua per il raffreddamento. Il costo ricade su ogni risposta generata, non solo sull'addestramento." },
              { t: "Ragionamento fragile", d: "Anche i modelli migliori possono sbagliare problemi semplici formulati in modo insolito, o essere convinti di un errore da un prompt ben costruito. Non hanno esperienza diretta del mondo." },
            ].map((l) => (
              <div key={l.t} className="border-l-2 border-signal-warn/60 pl-5">
                <dt className="h-card">{l.t}</dt>
                <dd className="prose-ai mt-2">{l.d}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="prova" className="rounded-[var(--radius-card)] border bg-ink-900/70 p-6 sm:p-8" style={{ borderColor: "var(--line-strong)" }}>
          <h2 id="prova" className="h-card text-2xl">Prova tu</h2>
          <p className="prose-ai mt-3">Due simulatori semplificati mostrano dal vivo i passaggi descritti qui.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={labHref("attention")} className="btn btn-primary">Apri il simulatore di attention</Link>
            <Link href={labHref("generazione-testo")} className="btn btn-ghost">Apri la generazione di testo</Link>
          </div>
        </section>
      </div>
    </>
  );
}
