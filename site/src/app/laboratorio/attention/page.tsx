import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { AttentionLab } from "@/components/lab/AttentionLab";
import { eraHref, labHref } from "@/data/site";

export const metadata: Metadata = {
  title: "Transformer e Self-Attention: simulatore",
  description:
    "Scrivi una frase, guardala divisa in token e scopri come la self-attention collega le parole tra loro. Una dimostrazione didattica di come lavora un Transformer.",
};

const EXPERIMENTS = [
  {
    title: "Il soggetto che non si vede",
    text: "Con la prima frase di esempio e la testa «Riferimenti», tocca «era». La parola che riceve più attenzione è «gatto»: in italiano il soggetto è sottinteso, e l'attenzione serve proprio a recuperarlo.",
  },
  {
    title: "Dove le regole sbagliano",
    text: "Nella stessa frase sostituisci «stanco» con «alto». Ora «era» dovrebbe riferirsi al tavolo, ma le nostre regole indicano ancora il gatto. Un Transformer addestrato su miliardi di frasi impara a distinguere i due casi: è il motivo per cui i pesi si imparano dai dati e non si scrivono a mano.",
  },
  {
    title: "Concentrata o distribuita",
    text: "Porta la temperatura a 0,2 e poi a 3 mentre guardi gli archi. Con valori bassi quasi tutto il peso va a un solo token, con valori alti si distribuisce su tutta la frase. È la stessa softmax che decide anche quale parola generare.",
  },
  {
    title: "Vietato guardare avanti",
    text: "Attiva la maschera causale e tocca il primo token, poi l'ultimo. Il primo può guardare solo sé stesso, l'ultimo vede tutta la frase. Nella matrice compare un triangolo vuoto: sono i token futuri, che un modello GPT non può usare mentre genera.",
  },
];

export default function AttentionPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Laboratorio", href: "/laboratorio/" }, { label: "Transformer e Self-Attention" }]}
        eyebrow="Laboratorio"
        title="Come una frase si guarda da sola"
        lead="Un Transformer divide il testo in token e, per ognuno, decide quanto contano tutti gli altri. Scrivi una frase e tocca una parola per vedere a chi presta attenzione."
      />

      <section aria-label="Simulatore di self-attention" className="wrap py-12 sm:py-16">
        <AttentionLab />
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
          <h2 id="spiegazione" className="h-section">Cosa stai guardando</h2>

          <div className="prose-ai mt-8">
            <h3 className="h-card mt-10">Token: i pezzi del testo</h3>
            <p>
              Un modello linguistico non legge lettere né parole intere, ma <strong>token</strong>: pezzi di testo presi da un
              vocabolario fisso. Le parole comuni sono spesso un token solo, quelle lunghe o rare vengono spezzate in più pezzi, la
              punteggiatura è separata. Anche lo spazio prima di una parola fa parte del token, per questo «gatto» a inizio frase e
              « gatto» in mezzo alla frase hanno numeri diversi. I tokenizer reali (come il BPE) imparano quali pezzi usare
              contando le combinazioni più frequenti in enormi quantità di testo; qui li spezziamo con regole semplici.
            </p>
            <p>
              Ogni token ha un <strong>ID</strong>, cioè la sua posizione nel vocabolario. Il modello lavora solo con questi
              numeri: le parole le vedi tu.
            </p>

            <h3 className="h-card mt-10">Embedding: un token diventa un elenco di numeri</h3>
            <p>
              L&apos;ID viene trasformato in un <strong>embedding</strong>, un vettore di numeri. Nei modelli reali sono migliaia
              di numeri per token e vengono imparati durante l&apos;addestramento, in modo che parole con significati simili abbiano
              vettori simili. Nel simulatore ne mostriamo 8, ricavati dal testo del token: sono sempre uguali per lo stesso token,
              ma non hanno un significato.
            </p>

            <h3 className="h-card mt-10">Query, key e value: la biblioteca</h3>
            <p>
              Immagina di cercare un libro in biblioteca. Hai in mente una domanda (<strong>query</strong>), ogni libro ha
              un&apos;etichetta sul dorso (<strong>key</strong>) e un contenuto (<strong>value</strong>). Confronti la tua domanda
              con tutte le etichette: più si somigliano, più tempo passi su quel libro e più il suo contenuto entra nella tua
              risposta.
            </p>
            <p>
              Nel Transformer ogni token produce tutti e tre i vettori. La somiglianza tra la query di un token e la key di un altro
              si misura con il <strong>prodotto scalare</strong> q·k: un numero alto vuol dire «questo token mi interessa». Il
              nuovo significato di ogni token è la media dei value di tutti, pesata dall&apos;attenzione. Così «era» si arricchisce
              dell&apos;informazione che viene da «gatto».
            </p>

            <h3 className="h-card mt-10">Softmax: da punteggi a percentuali</h3>
            <p>
              I punteggi q·k possono essere qualsiasi numero. La <strong>softmax</strong> li trasforma in pesi positivi che sommano
              a 100%: esalta i punteggi alti e schiaccia quelli bassi. La temperatura regola quanto: divisi per un numero piccolo, i
              punteggi diventano molto distanti e vince quasi sempre uno solo; divisi per un numero grande, si avvicinano e i pesi si
              distribuiscono. Nel simulatore la softmax e il prodotto scalare sono veri; sono le query e le key a essere costruite
              con regole scritte a mano.
            </p>

            <h3 className="h-card mt-10">Multi-head: tante attenzioni insieme</h3>
            <p>
              Un solo schema di attenzione non basta. Un Transformer ha molte <strong>teste</strong> in ogni livello (GPT-3 ne ha 96
              per livello, su 96 livelli), ognuna con le sue query e key. Studiando i modelli addestrati, i ricercatori hanno trovato
              teste che guardano la parola precedente, teste che seguono la grammatica, teste che collegano i pronomi. Nessuno le ha
              programmate: sono emerse dall&apos;addestramento. Il selettore «testa di attenzione» imita tre di questi
              comportamenti.
            </p>

            <h3 className="h-card mt-10">Perché il Transformer lavora in parallelo</h3>
            <p>
              Le reti ricorrenti usate prima del 2017 leggevano una parola alla volta, passando un riassunto da un passo al
              successivo: lente da addestrare e smemorate con le frasi lunghe. Nella self-attention ogni token confronta la sua
              query con tutte le key nello stesso momento. Tutta la matrice che vedi si calcola in un colpo solo, con moltiplicazioni
              tra matrici che le GPU eseguono velocissime. Questo ha permesso di addestrare modelli su quantità di testo prima
              impensabili.
            </p>

            <h3 className="h-card mt-10">La maschera causale dei modelli GPT</h3>
            <p>
              I modelli che generano testo, come GPT, scrivono una parola dopo l&apos;altra. Durante l&apos;addestramento devono
              imparare a indovinare il token successivo senza sbirciarlo, quindi ogni token può guardare solo sé stesso e quelli
              precedenti. Si ottiene mettendo a meno infinito i punteggi verso i token futuri prima della softmax: il loro peso
              diventa zero. È il triangolo vuoto nella matrice quando attivi la maschera. Modelli come BERT, che non generano ma
              analizzano un testo già completo, non usano la maschera e guardano in entrambe le direzioni.
            </p>
          </div>
        </div>
      </article>

      <nav aria-labelledby="continua" className="border-t py-14 sm:py-20" style={{ borderColor: "var(--line)" }}>
        <div className="wrap">
          <h2 id="continua" className="h-section">Continua da qui</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <li><Link href={labHref("generazione-testo")} className="card block h-full"><span className="h-card block">Generazione di testo</span><span className="mt-2 block text-sm text-fg-muted">L&apos;altro simulatore: come un modello sceglie la parola successiva.</span></Link></li>
            <li><Link href="/come-funziona-llm/" className="card block h-full"><span className="h-card block">Come funziona un LLM</span><span className="mt-2 block text-sm text-fg-muted">Il percorso completo, dai token alla risposta.</span></Link></li>
            <li><Link href={eraHref("transformer-llm")} className="card block h-full"><span className="h-card block">La nascita dei Large Language Models</span><span className="mt-2 block text-sm text-fg-muted">2017–2020: «Attention Is All You Need» e i primi GPT.</span></Link></li>
            <li><Link href={eraHref("ai-generativa")} className="card block h-full"><span className="h-card block">L&apos;esplosione dell&apos;AI generativa</span><span className="mt-2 block text-sm text-fg-muted">2020–2023: GPT-3, ChatGPT e i modelli di immagini.</span></Link></li>
          </ul>
        </div>
      </nav>
    </>
  );
}
