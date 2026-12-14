import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { NeuralNetLab } from "@/components/lab/NeuralNetLab";
import { LabRelated } from "@/components/lab/LabRelated";
import { labHref } from "@/data/site";

export const metadata: Metadata = {
  title: "Simulatore di rete neurale",
  description:
    "Una piccola rete neurale che decide se un frutto è maturo: sposta gli input, cambia pesi, bias e funzione di attivazione e guarda il calcolo vero, neurone per neurone.",
};

const TERMS: { term: string; text: React.ReactNode }[] = [
  {
    term: "Neurone artificiale",
    text: "Una piccola formula. Riceve dei numeri, li moltiplica ciascuno per un peso, somma tutto, aggiunge il bias e passa il risultato a una funzione di attivazione. Il numero che esce va ai neuroni del livello dopo.",
  },
  {
    term: "Peso",
    text: "Dice quanto conta un ingresso e in che direzione. Un peso positivo (linea blu) spinge il neurone ad accendersi, uno negativo (linea viola) lo frena. Più la linea è spessa, più il peso è forte.",
  },
  {
    term: "Bias",
    text: "Un numero che si aggiunge sempre, qualunque sia l'ingresso. Sposta la soglia: con un bias alto il neurone si accende facilmente, con uno molto negativo servono ingressi forti.",
  },
  {
    term: "Funzione di attivazione",
    text: "Trasforma la somma in un valore finale. Senza di lei la rete, per quanti livelli abbia, farebbe solo una grande somma pesata: sarebbe come un unico neurone. È questa piega non lineare che permette di riconoscere forme complicate.",
  },
  {
    term: "Perché «profonda»",
    text: "Profonda vuol dire con più livelli nascosti uno dopo l'altro. Ogni livello lavora sui risultati del precedente: i primi colgono segnali semplici, i successivi li combinano. Le reti del deep learning ne hanno decine o centinaia, con milioni o miliardi di pesi; questa ne ha due, con 39 numeri in tutto (30 pesi e 9 bias).",
  },
];

const EXPERIMENTS = [
  "Porta colore, morbidezza e profumo a 0: la rete risponde «acerbo». Ora alzali uno alla volta e trova il punto in cui cambia idea.",
  "Con gli stessi input passa da sigmoide a ReLU e poi a tanh. I pesi non cambiano, ma la risposta sì: la funzione di attivazione fa parte del modello.",
  "Tocca il neurone «Maturo» in uscita e porta a 0 il peso che arriva dal primo neurone di Hidden 2. Quanto conta quella singola connessione?",
  "Premi «Pesi casuali» qualche volta: la rete risponde comunque, con sicurezza, ma a caso. Una rete vale quanto i suoi pesi, ed è l'addestramento a trovarli.",
];

export default function Page() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Laboratorio", href: "/laboratorio/" }, { label: "Rete neurale" }]}
        eyebrow="Laboratorio"
        title="Dentro una rete neurale"
        lead="Una rete minuscola deve dire se un frutto è maturo. Sposta gli input, apri un neurone e guarda il conto che fa: moltiplicazioni, una somma e una funzione."
      >
        <div className="mt-8 flex max-w-2xl flex-col items-start gap-3 sm:flex-row sm:items-center">
          <span className="demo-badge shrink-0">Demo semplificata</span>
          <p className="text-sm text-fg-muted">
            Dimostrazione didattica: i calcoli sono veri, ma i pesi li abbiamo scelti a mano (o li estrai a caso) e la rete non impara dai dati.
          </p>
        </div>
      </PageHeader>

      <section aria-label="Simulatore" className="wrap mt-10 sm:mt-14">
        <NeuralNetLab />
      </section>

      <section aria-labelledby="cosa-succede" className="wrap mt-20 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div>
          <h2 id="cosa-succede" className="h-section">Cosa sta succedendo</h2>
          <p className="prose-ai mt-4">
            Gli slider sono tre misure del frutto. Il segnale attraversa la rete da sinistra a destra: ogni neurone fa il suo calcolo e passa il risultato avanti. In fondo, la funzione softmax trasforma i due punteggi in probabilità che sommano a 100%.
          </p>
        </div>
        <div>
          <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {TERMS.map((t) => (
              <div key={t.term}>
                <dt className="h-card">{t.term}</dt>
                <dd className="prose-ai mt-1.5">{t.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 rounded-xl border p-4 text-fg-muted sm:p-5" style={{ borderColor: "var(--line-strong)" }}>
            <strong className="text-fg">Questa rete non si addestra.</strong> In una rete vera nessuno sceglie i pesi a mano: si parte da valori casuali e un algoritmo (la discesa del gradiente con la backpropagation) li corregge poco alla volta confrontando le risposte con esempi già etichettati. Per vederlo succedere davvero, apri il{" "}
            <Link href={labHref("classificatore")} className="text-electric-soft underline decoration-electric/40 underline-offset-4 hover:decoration-electric-soft">
              simulatore di machine learning
            </Link>
            .
          </p>
        </div>
      </section>

      <section aria-labelledby="prova" className="wrap mt-20 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <h2 id="prova" className="h-section">Prova questo</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {EXPERIMENTS.map((e) => (
            <li key={e} className="border-l-2 border-cyan/60 pl-4 text-fg-muted">{e}</li>
          ))}
        </ul>
      </section>

      <LabRelated other="classificatore" />
    </>
  );
}
