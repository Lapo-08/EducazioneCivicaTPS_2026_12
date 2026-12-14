import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ClassifierLab } from "@/components/lab/ClassifierLab";
import { LabRelated } from "@/components/lab/LabRelated";

export const metadata: Metadata = {
  title: "Simulatore di Machine Learning",
  description:
    "Metti dei punti su un piano e addestra nel browser un modello lineare e una piccola rete neurale: confine di decisione, loss, accuratezza e il problema dello XOR.",
};

const STEPS: { term: string; text: string }[] = [
  {
    term: "I dati",
    text: "Ogni punto è un esempio con due misure (la posizione orizzontale e verticale) e un'etichetta: A o B. Il modello vede solo questi esempi, non la regola che li ha generati.",
  },
  {
    term: "La previsione",
    text: "Per ogni posizione del piano il modello calcola la probabilità che lì ci sia un punto B. Lo sfondo la disegna: blu dove pensa A, viola dove pensa B, più intenso quanto è più sicuro. La riga scura dove i colori si spengono è il confine di decisione.",
  },
  {
    term: "La loss",
    text: "Un numero che misura quanto il modello sbaglia, tenendo conto anche di quanto era sicuro (si chiama entropia incrociata). Chi tira a indovinare ottiene 0,69; un modello perfetto e sicuro si avvicina a 0.",
  },
  {
    term: "La discesa del gradiente",
    text: "A ogni epoca il programma calcola in che direzione spostare ciascun peso per far scendere la loss, e lo sposta di un piccolo passo: il learning rate. Con un passo troppo piccolo impara lentamente, con uno troppo grande salta avanti e indietro.",
  },
];

const EXPERIMENTS = [
  "Con «Separabili» e il modello lineare premi «Addestra»: di solito in qualche decina di epoche la retta si mette tra i due gruppi e l'accuratezza arriva al 100%.",
  "Carica «XOR» e addestra il modello lineare. Si blocca ben sotto il 100% (di solito tra il 40% e il 75%) e non migliora più: nessuna retta divide quei quattro quadranti. Poi passa a «Rete neurale» e riaddestra.",
  "Con «Cerchio» e la rete neurale porta il learning rate a 3, poi a 0,01. Guarda come cambia la curva della loss.",
  "Durante l'addestramento aggiungi qualche punto B dentro la zona blu: il confine si piega per inseguirlo. Con «Casuale» la rete prova a imparare a memoria un rumore che non ha regole.",
];

export default function Page() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Laboratorio", href: "/laboratorio/" }, { label: "Classificatore" }]}
        eyebrow="Laboratorio"
        title="Un modello che impara dai punti"
        lead="Metti punti blu e viola su un piano, poi lascia che un modello trovi da solo dove passa il confine tra le due categorie. Quello che vedi è un addestramento vero, che avviene nel tuo browser."
      >
        <div className="mt-8 flex max-w-2xl flex-col items-start gap-3 sm:flex-row sm:items-center">
          <span className="demo-badge shrink-0">Demo semplificata</span>
          <p className="text-sm text-fg-muted">
            Dimostrazione didattica: i modelli sono veri e si addestrano davvero, ma sono minuscoli (3 e 33 numeri) e lavorano su due sole misure, mentre i modelli reali ne usano migliaia o miliardi.
          </p>
        </div>
      </PageHeader>

      <section aria-label="Simulatore" className="wrap mt-10 sm:mt-14">
        <ClassifierLab />
      </section>

      <section aria-labelledby="cosa-succede" className="wrap mt-20 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div>
          <h2 id="cosa-succede" className="h-section">Cosa sta succedendo</h2>
          <p className="prose-ai mt-4">
            Nessuno scrive al modello la regola «sopra la diagonale è B». Il modello parte da pesi qualsiasi e li corregge da solo, migliaia di volte, guardando gli esempi. È l&apos;idea centrale del machine learning.
          </p>
        </div>
        <div>
          <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {STEPS.map((t) => (
              <div key={t.term}>
                <dt className="h-card">{t.term}</dt>
                <dd className="prose-ai mt-1.5">{t.text}</dd>
              </div>
            ))}
          </dl>
          <div className="prose-ai mt-10">
            <h3 className="h-card">Una retta non basta: lo XOR e il 1969</h3>
            <p className="mt-2">
              Il modello lineare è una regressione logistica, parente stretta del <strong>Perceptron</strong> di Frank Rosenblatt (1958): pesa le due misure, le somma e confronta il risultato con una soglia. Qualunque cosa impari, il suo confine è una retta.
            </p>
            <p>
              Nel 1969 Marvin Minsky e Seymour Papert, nel libro <em>Perceptrons</em>, dimostrarono in modo rigoroso questo limite: un perceptron a un solo strato non può risolvere nemmeno lo <strong>XOR</strong> («o l&apos;uno o l&apos;altro, ma non entrambi»), dove i punti della stessa categoria stanno in angoli opposti. Il libro contribuì a raffreddare per anni l&apos;interesse per le reti neurali.
            </p>
            <p>
              La via d&apos;uscita era già nota: aggiungere uno strato nascosto. Mancava un modo pratico per addestrarlo, finché nel 1986 Rumelhart, Hinton e Williams resero popolare la <strong>backpropagation</strong>, lo stesso calcolo che la rete neurale qui sopra esegue a ogni epoca. Con 8 neuroni nascosti piega il confine e risolve XOR e cerchio.
            </p>
          </div>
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

      <LabRelated other="rete-neurale" />
    </>
  );
}
