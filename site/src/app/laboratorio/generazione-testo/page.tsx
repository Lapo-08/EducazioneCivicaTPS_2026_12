import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { TextGenLab } from "@/components/lab/TextGenLab";
import { eraHref, labHref } from "@/data/site";

export const metadata: Metadata = {
  title: "Generazione di testo: simulatore di next token prediction",
  description:
    "Un piccolo modello linguistico addestrato nel browser sceglie una parola alla volta. Cambia temperatura, top-k e strategia e guarda come cambia il testo.",
};

const EXPERIMENTS = [
  {
    title: "Sempre la stessa frase",
    text: "Scegli il prompt «Il Transformer», imposta la strategia greedy e premi «Genera 10 token». Poi «Ricomincia» e ripeti: il testo è identico. Con il greedy il modello prende sempre il candidato più probabile, quindi non ha alcuna variabilità.",
  },
  {
    title: "Più caldo, più strano",
    text: "Passa al campionamento e porta la temperatura a 1,8. Genera qualche volta: il testo cambia ogni volta, compaiono molte parole arancioni (scelte con meno del 5% di probabilità) e le frasi perdono il filo. Riporta la temperatura a 0,3 e confronta.",
  },
  {
    title: "Una parola mai vista",
    text: "Scrivi come prompt «Il gatto». La parola «gatto» non compare nelle frasi di addestramento: il modello non sa cosa la segue e ripiega sulle parole più frequenti in assoluto. Guarda il messaggio sopra i candidati.",
  },
  {
    title: "Un'allucinazione in miniatura",
    text: "Con il prompt «Nel 1956» e il campionamento, genera più volte. Prima o poi il modello attacca a quella data fatti di altri anni, in frasi grammaticalmente corrette. Non mente: mette in fila le parole che ha visto spesso vicine, senza sapere se il risultato è vero.",
  },
];

export default function TextGenPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Laboratorio", href: "/laboratorio/" }, { label: "Generazione di testo" }]}
        eyebrow="Laboratorio"
        title="Una parola alla volta"
        lead="Un modello linguistico non scrive una frase intera: stima quale parola può venire dopo, ne sceglie una e ricomincia. Qui puoi guidare ogni passo."
      />

      <section aria-label="Simulatore di generazione di testo" className="wrap py-12 sm:py-16">
        <TextGenLab />
      </section>

      <section aria-labelledby="prova" className="border-t py-14 sm:py-20" style={{ borderColor: "var(--line)" }}>
        <div className="wrap">
          <h2 id="prova" className="h-section">Prova questo</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {EXPERIMENTS.map((e, i) => (
              <li key={e.title} className="card">
                <p className="font-mono text-xs text-cyan">Esperimento {i + 1}</p>
                <h3 className="h-card mt-2">{e.title}</h3>
                <p className="prose-ai mt-2 text-[0.9375rem]">{e.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <article aria-labelledby="spiegazione" className="border-t py-14 sm:py-20" style={{ borderColor: "var(--line)" }}>
        <div className="wrap-prose">
          <h2 id="spiegazione" className="h-section">Cosa succede dietro</h2>

          <div className="prose-ai mt-8">
            <h3 className="h-card mt-10">Next token prediction</h3>
            <p>
              Il compito di base di un modello linguistico è uno solo: dato un testo, stimare la probabilità di ogni possibile
              token successivo. Il risultato non è una parola, ma una <strong>distribuzione di probabilità</strong> su tutto il
              vocabolario: dopo «l&apos;intelligenza», per esempio, «artificiale» ha una probabilità altissima e quasi tutte le altre parole
              una probabilità minuscola. Le barre del simulatore mostrano i candidati migliori di questa
              distribuzione.
            </p>
            <p>
              Il nostro modello stima le probabilità contando: quante volte, nelle frasi di
              addestramento, una certa parola è venuta dopo le due precedenti (<strong>trigramma</strong>). Se quella
              coppia non l&apos;ha mai vista, guarda solo l&apos;ultima parola (<strong>bigramma</strong>); se non conosce nemmeno
              quella, usa la frequenza generale delle parole (<strong>unigramma</strong>). Questo passaggio a un contesto più corto
              si chiama <strong>backoff</strong>, e una piccola quota di probabilità viene sempre lasciata alle parole mai viste dopo
              quel contesto (<strong>smoothing</strong>), così nessuna ha probabilità zero. Un LLM reale invece calcola la
              distribuzione con un Transformer che guarda migliaia di token di contesto, non due.
            </p>

            <h3 className="h-card mt-10">Autoregressione: il testo si nutre di sé stesso</h3>
            <p>
              Scelto un token, il modello lo aggiunge al testo e ripete tutto da capo, usando come contesto anche quello che ha
              appena scritto. Si chiama generazione <strong>autoregressiva</strong>. Per questo un errore all&apos;inizio si
              trascina: ogni parola successiva viene costruita sopra di esso. È anche il motivo per cui le risposte di un chatbot
              compaiono un pezzo alla volta.
            </p>

            <h3 className="h-card mt-10">Temperatura</h3>
            <p>
              Prima di scegliere, le probabilità possono essere rimodellate. Con temperatura T ogni probabilità viene elevata alla
              1/T e poi il totale viene riportato a 100%. Con T minore di 1 le differenze si accentuano e il candidato più forte
              prende quasi tutto; con T maggiore di 1 si appiattiscono e le parole rare diventano più probabili. Una temperatura
              bassa dà testi sicuri ma ripetitivi, una alta testi vari ma incoerenti. Nel simulatore la tacca bianca su ogni barra
              mostra la probabilità originale, così vedi quanto la temperatura l&apos;ha spostata.
            </p>

            <h3 className="h-card mt-10">Top-k e top-p</h3>
            <p>
              Anche con una temperatura ragionevole, tra decine di migliaia di token ce ne sono tantissimi assurdi, ognuno con una
              probabilità minuscola. Messi insieme pesano, e prima o poi uno uscirebbe. Il <strong>top-k</strong> tiene solo i k
              candidati migliori e scarta il resto. Il <strong>top-p</strong> (o nucleus sampling), molto usato nei modelli reali,
              tiene invece i candidati più probabili finché la loro somma raggiunge una soglia, per esempio il 90%: se il modello è
              sicuro ne restano due o tre, se è incerto ne restano molti.
            </p>

            <h3 className="h-card mt-10">Perché i modelli «allucinano»</h3>
            <p>
              Il modello sceglie le parole più <strong>probabili</strong>, non quelle <strong>vere</strong>. Se nel testo di
              addestramento una data compare spesso vicino a certi nomi, il modello può combinarli in una frase fluida e sicura
              anche quando il fatto non è mai successo. Gli LLM reali sono enormemente più bravi del nostro modellino a restare
              coerenti, ma il meccanismo di fondo è lo stesso: per questo inventano citazioni, date o fonti, e le loro risposte
              vanno sempre verificate.
            </p>
          </div>
        </div>
      </article>

      <nav aria-labelledby="continua" className="border-t py-14 sm:py-20" style={{ borderColor: "var(--line)" }}>
        <div className="wrap">
          <h2 id="continua" className="h-section">Continua da qui</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <li><Link href={labHref("attention")} className="card block h-full"><span className="h-card block">Transformer e Self-Attention</span><span className="mt-2 block text-sm text-fg-muted">L&apos;altro simulatore: come i token si guardano tra loro.</span></Link></li>
            <li><Link href="/come-funziona-llm/" className="card block h-full"><span className="h-card block">Come funziona un LLM</span><span className="mt-2 block text-sm text-fg-muted">Il percorso completo, dai token alla risposta.</span></Link></li>
            <li><Link href={eraHref("transformer-llm")} className="card block h-full"><span className="h-card block">La nascita dei Large Language Models</span><span className="mt-2 block text-sm text-fg-muted">2017–2020: «Attention Is All You Need» e i primi GPT.</span></Link></li>
            <li><Link href={eraHref("ai-generativa")} className="card block h-full"><span className="h-card block">L&apos;esplosione dell&apos;AI generativa</span><span className="mt-2 block text-sm text-fg-muted">2020–2023: GPT-3, ChatGPT e i modelli di immagini.</span></Link></li>
          </ul>
        </div>
      </nav>
    </>
  );
}
