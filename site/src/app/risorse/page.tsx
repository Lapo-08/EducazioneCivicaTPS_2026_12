import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { ERAS, eraHref } from "@/data/site";
import { ERA_CONTENT } from "@/data/eras";
import { HOME_CREDITS } from "@/data/home-credits";
import type { ImageRef } from "@/data/types";

export const metadata: Metadata = {
  title: "Risorse",
  description:
    "I paper che hanno fatto la storia dell'AI, libri in italiano, corsi gratuiti e siti affidabili per approfondire, più i crediti di tutte le immagini del sito.",
};

type Ref = { year: string; title: string; authors: string; where: string; url: string; why: string };

const PAPERS: Ref[] = [
  { year: "1943", title: "A Logical Calculus of the Ideas Immanent in Nervous Activity", authors: "Warren McCulloch, Walter Pitts", where: "Bulletin of Mathematical Biophysics", url: "https://doi.org/10.1007/BF02478259", why: "Il primo modello matematico di neurone." },
  { year: "1950", title: "Computing Machinery and Intelligence", authors: "Alan Turing", where: "Mind", url: "https://doi.org/10.1093/mind/LIX.236.433", why: "«Le macchine possono pensare?» e il gioco dell'imitazione." },
  { year: "1955", title: "A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence", authors: "John McCarthy, Marvin Minsky, Nathaniel Rochester, Claude Shannon", where: "Proposta di ricerca", url: "http://jmc.stanford.edu/articles/dartmouth/dartmouth.pdf", why: "Il documento in cui compare per la prima volta l'espressione «intelligenza artificiale»." },
  { year: "1958", title: "The Perceptron: A Probabilistic Model for Information Storage and Organization in the Brain", authors: "Frank Rosenblatt", where: "Psychological Review", url: "https://doi.org/10.1037/h0042519", why: "Il primo neurone artificiale che impara dagli esempi." },
  { year: "1986", title: "Learning Representations by Back-propagating Errors", authors: "David Rumelhart, Geoffrey Hinton, Ronald Williams", where: "Nature", url: "https://doi.org/10.1038/323533a0", why: "La retropropagazione rende addestrabili le reti a più strati." },
  { year: "1997", title: "Long Short-Term Memory", authors: "Sepp Hochreiter, Jürgen Schmidhuber", where: "Neural Computation", url: "https://doi.org/10.1162/neco.1997.9.8.1735", why: "Le LSTM danno memoria a lungo termine alle reti ricorrenti." },
  { year: "1998", title: "Gradient-Based Learning Applied to Document Recognition", authors: "Yann LeCun, Léon Bottou, Yoshua Bengio, Patrick Haffner", where: "Proceedings of the IEEE", url: "https://doi.org/10.1109/5.726791", why: "LeNet: le reti convoluzionali leggono le cifre scritte a mano." },
  { year: "2012", title: "ImageNet Classification with Deep Convolutional Neural Networks", authors: "Alex Krizhevsky, Ilya Sutskever, Geoffrey Hinton", where: "NeurIPS (versione su Communications of the ACM, 2017)", url: "https://doi.org/10.1145/3065386", why: "AlexNet e le GPU: l'inizio dell'era del deep learning." },
  { year: "2013", title: "Efficient Estimation of Word Representations in Vector Space", authors: "Tomas Mikolov, Kai Chen, Greg Corrado, Jeffrey Dean", where: "arXiv", url: "https://arxiv.org/abs/1301.3781", why: "word2vec: le parole diventano vettori con un significato." },
  { year: "2014", title: "Generative Adversarial Networks", authors: "Ian Goodfellow e colleghi", where: "arXiv", url: "https://arxiv.org/abs/1406.2661", why: "Due reti in competizione generano immagini realistiche." },
  { year: "2014", title: "Neural Machine Translation by Jointly Learning to Align and Translate", authors: "Dzmitry Bahdanau, Kyunghyun Cho, Yoshua Bengio", where: "arXiv", url: "https://arxiv.org/abs/1409.0473", why: "Nasce il meccanismo di attention." },
  { year: "2015", title: "Deep Residual Learning for Image Recognition", authors: "Kaiming He, Xiangyu Zhang, Shaoqing Ren, Jian Sun", where: "arXiv", url: "https://arxiv.org/abs/1512.03385", why: "I collegamenti residui permettono reti con centinaia di strati." },
  { year: "2016", title: "Mastering the Game of Go with Deep Neural Networks and Tree Search", authors: "David Silver e colleghi", where: "Nature", url: "https://doi.org/10.1038/nature16961", why: "AlphaGo batte un campione europeo di Go." },
  { year: "2017", title: "Attention Is All You Need", authors: "Ashish Vaswani e colleghi", where: "arXiv", url: "https://arxiv.org/abs/1706.03762", why: "Il Transformer, base di tutti gli LLM moderni." },
  { year: "2018", title: "Improving Language Understanding by Generative Pre-Training", authors: "Alec Radford, Karthik Narasimhan, Tim Salimans, Ilya Sutskever", where: "OpenAI", url: "https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf", why: "Il primo GPT: pre-addestramento generativo più fine-tuning." },
  { year: "2018", title: "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding", authors: "Jacob Devlin, Ming-Wei Chang, Kenton Lee, Kristina Toutanova", where: "arXiv", url: "https://arxiv.org/abs/1810.04805", why: "Un Transformer che legge in due direzioni per capire il testo." },
  { year: "2020", title: "Scaling Laws for Neural Language Models", authors: "Jared Kaplan e colleghi", where: "arXiv", url: "https://arxiv.org/abs/2001.08361", why: "Più parametri, dati e calcolo migliorano i modelli in modo prevedibile." },
  { year: "2020", title: "Language Models are Few-Shot Learners", authors: "Tom Brown e colleghi", where: "arXiv", url: "https://arxiv.org/abs/2005.14165", why: "GPT-3: un modello enorme impara compiti da pochi esempi." },
  { year: "2020", title: "Denoising Diffusion Probabilistic Models", authors: "Jonathan Ho, Ajay Jain, Pieter Abbeel", where: "arXiv", url: "https://arxiv.org/abs/2006.11239", why: "I modelli di diffusione per generare immagini." },
  { year: "2021", title: "Highly Accurate Protein Structure Prediction with AlphaFold", authors: "John Jumper e colleghi", where: "Nature", url: "https://doi.org/10.1038/s41586-021-03819-2", why: "La previsione della struttura delle proteine." },
  { year: "2022", title: "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models", authors: "Jason Wei e colleghi", where: "arXiv", url: "https://arxiv.org/abs/2201.11903", why: "Far scrivere i passaggi intermedi migliora il ragionamento." },
  { year: "2022", title: "Training Language Models to Follow Instructions with Human Feedback", authors: "Long Ouyang e colleghi", where: "arXiv", url: "https://arxiv.org/abs/2203.02155", why: "InstructGPT e l'RLHF, la ricetta alla base di ChatGPT." },
  { year: "2022", title: "Training Compute-Optimal Large Language Models", authors: "Jordan Hoffmann e colleghi", where: "arXiv", url: "https://arxiv.org/abs/2203.15556", why: "Chinchilla: quanti dati servono per ogni parametro." },
  { year: "2022", title: "Constitutional AI: Harmlessness from AI Feedback", authors: "Yuntao Bai e colleghi", where: "arXiv", url: "https://arxiv.org/abs/2212.08073", why: "Allineare un modello con principi scritti e feedback di un'altra AI (RLAIF)." },
];

const BOOKS: { title: string; authors: string; publisher: string; note: string; url?: string }[] = [
  { title: "Intelligenza artificiale. Un approccio moderno", authors: "Stuart Russell, Peter Norvig", publisher: "Pearson", note: "Il manuale universitario di riferimento, in più volumi. Impegnativo ma completo." },
  { title: "L'intelligenza artificiale. Una guida per esseri umani pensanti", authors: "Melanie Mitchell", publisher: "Einaudi", note: "Che cosa sa fare davvero l'AI e dove si ferma, spiegato senza formule." },
  { title: "La scorciatoia. Come le macchine sono diventate intelligenti senza pensare in modo umano", authors: "Nello Cristianini", publisher: "Il Mulino", note: "Un informatico italiano racconta la svolta statistica dell'AI." },
  { title: "Né intelligente né artificiale. Il lato oscuro dell'IA", authors: "Kate Crawford", publisher: "Il Mulino", note: "Materie prime, lavoro e potere dietro i sistemi di AI." },
  { title: "Etica dell'intelligenza artificiale", authors: "Luciano Floridi", publisher: "Raffaello Cortina", note: "Principi e problemi etici, da uno dei filosofi più citati sul tema." },
  { title: "Deep Learning", authors: "Ian Goodfellow, Yoshua Bengio, Aaron Courville", publisher: "MIT Press (in inglese, gratuito online)", note: "Il testo di base sulle reti profonde, per chi conosce un po' di matematica.", url: "https://www.deeplearningbook.org/" },
];

const COURSES: { title: string; by: string; note: string; url: string }[] = [
  { title: "Elements of AI", by: "Università di Helsinki", note: "Corso introduttivo gratuito, in italiano, senza programmazione.", url: "https://course.elementsofai.com/it/" },
  { title: "Machine Learning Crash Course", by: "Google", note: "Le basi del machine learning con esercizi interattivi.", url: "https://developers.google.com/machine-learning/crash-course" },
  { title: "Machine Learning Specialization", by: "DeepLearning.AI e Stanford (Andrew Ng)", note: "Il corso più seguito al mondo sul tema, su Coursera.", url: "https://www.deeplearning.ai/courses/machine-learning-specialization/" },
  { title: "Neural Networks", by: "3Blue1Brown", note: "Video animati che mostrano reti neurali, backpropagation e Transformer.", url: "https://www.3blue1brown.com/topics/neural-networks" },
  { title: "Neural Networks: Zero to Hero", by: "Andrej Karpathy", note: "Costruire da zero un piccolo GPT, riga per riga, in Python.", url: "https://karpathy.ai/zero-to-hero.html" },
  { title: "Practical Deep Learning for Coders", by: "fast.ai", note: "Deep learning pratico per chi sa già programmare.", url: "https://course.fast.ai/" },
  { title: "LLM Course", by: "Hugging Face", note: "Come si usano e si adattano i modelli linguistici aperti.", url: "https://huggingface.co/learn/llm-course" },
  { title: "The Illustrated Transformer", by: "Jay Alammar", note: "La spiegazione illustrata più citata dell'architettura Transformer.", url: "https://jalammar.github.io/illustrated-transformer/" },
  { title: "AI Index Report", by: "Stanford HAI", note: "Il rapporto annuale con dati su ricerca, investimenti e impatto dell'AI.", url: "https://hai.stanford.edu/ai-index" },
  { title: "Artificial Intelligence", by: "Our World in Data", note: "Grafici affidabili sulla crescita dell'AI, del calcolo e dei dati.", url: "https://ourworldindata.org/artificial-intelligence" },
  { title: "Regolamento (UE) 2024/1689, AI Act", by: "EUR-Lex", note: "Il testo ufficiale della legge europea sull'intelligenza artificiale.", url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj" },
];

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const NEW_TAB = <span className="sr-only"> (si apre in una nuova scheda)</span>;

function CreditGroup({ title, href, images }: { title: string; href: string; images: ImageRef[] }) {
  return (
    <div className="border-t pt-8" style={{ borderColor: "var(--line)" }}>
      <h3 className="h-card"><Link href={href} className="hover:text-electric-soft">{title}</Link></h3>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((img) => (
          <li key={img.src} className="grid grid-cols-[6rem_1fr] gap-4">
            <Image src={img.src} alt={img.alt} width={img.width ?? 192} height={img.height ?? 144} className="aspect-[4/3] h-auto w-24 rounded-lg border object-cover" style={{ borderColor: "var(--line)" }} />
            <div className="min-w-0 text-sm">
              <p className="text-pretty text-fg-muted">{img.alt}</p>
              <p className="mt-1 text-xs break-words text-fg-dim">{img.credit}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function RisorsePage() {
  const creditGroups = [
    { title: "Home", href: "/", images: HOME_CREDITS },
    ...ERAS.map((e) => ({ title: `${e.num} · ${e.title}`, href: eraHref(e.slug), images: ERA_CONTENT[e.slug]?.images ?? [] })),
  ].filter((g) => g.images.length > 0);
  const totalImages = creditGroups.reduce((n, g) => n + g.images.length, 0);

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Approfondimenti", href: "/laboratorio/" }, { label: "Risorse" }]}
        eyebrow="Risorse"
        title="Per approfondire"
        lead="Gli articoli scientifici che hanno segnato la storia dell'AI, libri in italiano, corsi gratuiti e siti affidabili. In fondo, i crediti di tutte le immagini del sito."
      >
        <nav aria-label="In questa pagina" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {[["paper", "Paper"], ["libri", "Libri"], ["corsi", "Corsi e siti"], ["crediti", "Crediti immagini"]].map(([id, label]) => (
              <li key={id}><a href={`#${id}`} className="chip min-h-11 px-4 hover:text-fg">{label}</a></li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <div className="wrap space-y-24 py-16 sm:py-20">
        <section aria-labelledby="paper">
          <h2 id="paper" className="h-section scroll-mt-24">Paper fondamentali</h2>
          <p className="lead mt-4 max-w-2xl">In ordine cronologico. Quasi tutti sono in inglese; quelli su arXiv sono liberamente consultabili.</p>
          <ol className="mt-10 border-t" style={{ borderColor: "var(--line)" }}>
            {PAPERS.map((p) => (
              <li key={p.url} className="grid gap-1 border-b py-5 sm:grid-cols-[5rem_1fr] sm:gap-6" style={{ borderColor: "var(--line)" }}>
                <span className="font-mono text-sm text-cyan">{p.year}</span>
                <div>
                  <a href={p.url} {...ext} className="text-lg font-medium text-fg underline decoration-[var(--line-strong)] underline-offset-4 hover:decoration-cyan">
                    {p.title}{NEW_TAB}
                  </a>
                  <p className="mt-1 text-sm text-fg-dim">{p.authors}, <em>{p.where}</em></p>
                  <p className="mt-1.5 text-fg-muted">{p.why}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="libri">
          <h2 id="libri" className="h-section scroll-mt-24">Libri</h2>
          <ul className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {BOOKS.map((b) => (
              <li key={b.title} className="border-l-2 border-violet/50 pl-5">
                <p className="font-serif text-2xl leading-tight text-fg">
                  {b.url ? <a href={b.url} {...ext} className="underline decoration-[var(--line-strong)] underline-offset-4 hover:decoration-violet">{b.title}{NEW_TAB}</a> : b.title}
                </p>
                <p className="mt-1.5 text-sm text-fg-dim">{b.authors}, {b.publisher}</p>
                <p className="mt-2 text-fg-muted">{b.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="corsi">
          <h2 id="corsi" className="h-section scroll-mt-24">Corsi e siti affidabili</h2>
          <ul className="mt-10 grid gap-3 md:grid-cols-2">
            {COURSES.map((c) => (
              <li key={c.url}>
                <a href={c.url} {...ext} className="card block h-full">
                  <span className="h-card block">{c.title}{NEW_TAB}</span>
                  <span className="mt-0.5 block text-sm text-cyan">{c.by}</span>
                  <span className="mt-2 block text-fg-muted">{c.note}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="crediti">
          <h2 id="crediti" className="h-section scroll-mt-24">Crediti delle immagini</h2>
          <p className="lead mt-4 max-w-2xl">
            Tutte le immagini provengono da Wikimedia Commons, in pubblico dominio o con licenza Creative Commons.
            {totalImages > 0 && ` In tutto ${totalImages} immagini.`}
          </p>
          {creditGroups.length === 0 ? (
            <p className="prose-ai mt-8">Le immagini verranno elencate qui, con autore e licenza, appena saranno aggiunte alle pagine del sito.</p>
          ) : (
            <div className="mt-10 space-y-10">
              {creditGroups.map((g) => <CreditGroup key={g.href} {...g} />)}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
