/** Homepage storytelling content. Texts live here so sections stay presentational. */

export type Fact = { year: string; text: string };

export type Chapter = {
  /** Era slug in src/data/site.ts: drives the anchor id and the "Approfondisci" link. */
  slug: string;
  title: string;
  lead: string;
  /** Range for the year counter. */
  yearFrom: number;
  yearTo: number;
  facts: Fact[];
};

export const CHAPTERS = {
  origini: {
    slug: "origini",
    title: "Prima delle idee, le macchine",
    lead:
      "Durante la Seconda guerra mondiale servono calcoli enormi: traiettorie, codici cifrati, tavole numeriche. Nascono i primi calcolatori elettronici, e con loro una domanda nuova: una macchina può pensare?",
    yearFrom: 1936,
    yearTo: 1950,
    facts: [
      { year: "1936", text: "Alan Turing descrive una macchina astratta capace di eseguire qualsiasi calcolo descrivibile come procedura: la «macchina di Turing»." },
      { year: "1941", text: "Konrad Zuse completa lo Z3, il primo calcolatore programmabile funzionante, costruito con relè elettromeccanici." },
      { year: "1943", text: "Warren McCulloch e Walter Pitts propongono il primo modello matematico di neurone. A Bletchley Park nasce Colossus, elettronico, per decifrare i messaggi tedeschi." },
      { year: "1946", text: "Viene presentato l'ENIAC: circa 18.000 valvole, 30 tonnellate, migliaia di somme al secondo." },
      { year: "1950", text: "Turing pubblica «Computing Machinery and Intelligence» e propone il gioco dell'imitazione, oggi noto come test di Turing." },
    ],
  },
  "nascita-ai": {
    slug: "nascita-ai",
    title: "Una disciplina con un nome",
    lead:
      "Nell'estate del 1956 un gruppo di ricercatori si riunisce al Dartmouth College con un'ipotesi audace: ogni aspetto dell'apprendimento si può descrivere così bene da farlo simulare a una macchina. L'Intelligenza Artificiale diventa un campo di ricerca.",
    yearFrom: 1950,
    yearTo: 1970,
    facts: [
      { year: "1955", text: "John McCarthy, Marvin Minsky, Nathaniel Rochester e Claude Shannon scrivono la proposta del seminario di Dartmouth e usano per la prima volta l'espressione «artificial intelligence»." },
      { year: "1956", text: "Newell, Simon e Shaw presentano il Logic Theorist, un programma che dimostra teoremi di logica." },
      { year: "1958", text: "Frank Rosenblatt presenta il Perceptron, una rete neurale elementare che impara dagli esempi. McCarthy crea il linguaggio LISP." },
      { year: "1966", text: "Joseph Weizenbaum realizza ELIZA, un programma che simula una conversazione con semplici regole di riformulazione." },
      { year: "1969", text: "Minsky e Papert mostrano i limiti del Perceptron a un solo strato: non può risolvere problemi come lo XOR." },
    ],
  },
  "sistemi-esperti": {
    slug: "sistemi-esperti",
    title: "La conoscenza scritta a regole",
    lead:
      "Negli anni '70 e '80 l'idea è chiedere agli esperti come ragionano e tradurlo in centinaia di regole SE… ALLORA. Funziona in campi ristretti, ma ogni caso imprevisto richiede una regola nuova. Quando le promesse superano i risultati, arrivano i tagli ai fondi: gli «inverni dell'AI».",
    yearFrom: 1970,
    yearTo: 1990,
    facts: [
      { year: "1973", text: "Il rapporto Lighthill critica i risultati dell'AI nel Regno Unito: i finanziamenti calano, inizia il primo inverno." },
      { year: "1976", text: "MYCIN, a Stanford, suggerisce antibiotici per le infezioni del sangue usando circa 600 regole." },
      { year: "1980", text: "XCON configura i computer VAX della Digital Equipment Corporation e fa risparmiare milioni di dollari l'anno." },
      { year: "1987", text: "Crolla il mercato delle macchine LISP: i sistemi esperti costano troppo da mantenere. Secondo inverno." },
    ],
  },
  "machine-learning": {
    slug: "machine-learning",
    title: "Dalle regole ai dati",
    lead:
      "Invece di scrivere le regole a mano, si mostrano al computer migliaia di esempi già etichettati e si lascia che un algoritmo statistico trovi da solo lo schema. Internet produce dati in abbondanza, e il Machine Learning entra nei filtri antispam, nei motori di ricerca e nei suggerimenti dei negozi online.",
    yearFrom: 1990,
    yearTo: 2010,
    facts: [
      { year: "1986", text: "Rumelhart, Hinton e Williams rendono popolare la backpropagation, il metodo per addestrare reti neurali a più strati." },
      { year: "1995", text: "Corinna Cortes e Vladimir Vapnik pubblicano le Support Vector Machine, a lungo tra i classificatori più usati." },
      { year: "1997", text: "Deep Blue di IBM batte il campione mondiale di scacchi Garry Kasparov, grazie soprattutto alla ricerca su enormi alberi di mosse." },
      { year: "2002", text: "I filtri antispam statistici imparano a riconoscere la posta indesiderata dalle parole che contiene." },
      { year: "2009", text: "Fei-Fei Li e colleghi presentano ImageNet: milioni di immagini etichettate a mano, il dataset che preparerà la svolta successiva." },
    ],
  },
  "deep-learning": {
    slug: "deep-learning",
    title: "Reti profonde che imparano a vedere",
    lead:
      "Le reti neurali esistevano da decenni, ma erano lente da addestrare. Le schede grafiche (GPU), nate per i videogiochi, eseguono in parallelo i calcoli di cui le reti hanno bisogno. Con molti strati e molti dati, le reti imparano da sole a riconoscere bordi, forme e oggetti.",
    yearFrom: 2010,
    yearTo: 2017,
    facts: [
      { year: "2012", text: "AlexNet vince la gara ImageNet con un errore top-5 del 15,3%, contro il 26,2% del secondo classificato." },
      { year: "2014", text: "Ian Goodfellow introduce le GAN, due reti che si sfidano: una genera immagini, l'altra prova a smascherarle." },
      { year: "2015", text: "Le ResNet superano i 100 strati e, sul test ImageNet, sbagliano meno di quanto si stimava per una persona." },
      { year: "2016", text: "AlphaGo di DeepMind batte Lee Sedol a Go per 4 a 1, un gioco considerato troppo complesso per i computer." },
    ],
  },
  "transformer-llm": {
    slug: "transformer-llm",
    title: "L'attenzione è tutto ciò che serve",
    lead:
      "Nel 2017 un gruppo di ricercatori di Google presenta il Transformer: invece di leggere le parole una alla volta, il modello le guarda tutte insieme e calcola quanto ognuna conta per le altre. Questa architettura scala benissimo e diventa la base di tutti i grandi modelli linguistici.",
    yearFrom: 2017,
    yearTo: 2020,
    facts: [
      { year: "2017", text: "Esce l'articolo «Attention Is All You Need» (Vaswani e colleghi), che introduce il Transformer." },
      { year: "2018", text: "Google presenta BERT, che capisce il contesto in entrambe le direzioni; OpenAI presenta il primo GPT." },
      { year: "2019", text: "GPT-2, con 1,5 miliardi di parametri, scrive testi così plausibili che il rilascio avviene per gradi." },
      { year: "2020", text: "GPT-3 arriva a 175 miliardi di parametri e risolve nuovi compiti partendo da pochi esempi scritti nel testo." },
    ],
  },
  "ai-generativa": {
    slug: "ai-generativa",
    title: "Le macchine iniziano a creare",
    lead:
      "In pochi anni gli stessi principi si applicano a ogni tipo di contenuto. I modelli non classificano più soltanto: producono testi, immagini, codice e voci a partire da una descrizione scritta. Con ChatGPT l'AI generativa arriva nelle mani di milioni di persone.",
    yearFrom: 2020,
    yearTo: 2023,
    facts: [
      { year: "2021", text: "OpenAI presenta DALL·E, che crea immagini da descrizioni testuali. GitHub Copilot suggerisce codice mentre si programma." },
      { year: "2022", text: "Midjourney e Stable Diffusion rendono la generazione di immagini alla portata di tutti; Whisper trascrive il parlato in decine di lingue." },
      { year: "2022", text: "Il 30 novembre esce ChatGPT: in due mesi raggiunge circa 100 milioni di utenti." },
      { year: "2023", text: "GPT-4 accetta anche immagini in ingresso; si moltiplicano i modelli aperti come Llama." },
    ],
  },
  "ai-moderna": {
    slug: "ai-moderna",
    title: "Modelli che vedono, ragionano e agiscono",
    lead:
      "Oggi un unico modello può leggere un documento, guardare una foto, ascoltare una domanda a voce e rispondere. I modelli di ragionamento si prendono il tempo di elaborare passaggi intermedi prima di rispondere, e gli agenti usano strumenti come la ricerca web o il computer per portare a termine compiti in più passi.",
    yearFrom: 2023,
    yearTo: 2026,
    facts: [
      { year: "2023", text: "Arrivano modelli multimodali come GPT-4 con visione e Gemini, addestrati fin dall'inizio su testo e immagini." },
      { year: "2024", text: "Si diffondono gli assistenti vocali in tempo reale e i primi modelli di ragionamento; la generazione di video fa un salto di qualità." },
      { year: "2025", text: "Gli agenti AI iniziano a usare il browser, scrivere ed eseguire codice e svolgere attività lunghe con poca supervisione." },
    ],
  },
} satisfies Record<string, Chapter>;

/** Transformer walkthrough. Token ids and numbers are illustrative, not from a real tokenizer. */
export const TRANSFORMER = {
  sentence: "Il gattino dorme sul",
  tokens: [
    { text: "Il", id: 412 },
    { text: "gatt", id: 9031 },
    { text: "ino", id: 2287 },
    { text: "dorme", id: 15402 },
    { text: "sul", id: 1876 },
  ],
  /** 6-dimensional toy embeddings, values in [-1, 1]. */
  vectors: [
    [0.2, -0.4, 0.1, 0.6, -0.2, 0.3],
    [0.8, 0.5, -0.3, 0.2, 0.7, -0.1],
    [0.6, 0.4, -0.2, 0.1, 0.5, 0.2],
    [-0.3, 0.9, 0.6, -0.5, 0.1, 0.4],
    [0.1, -0.6, -0.4, 0.3, -0.3, -0.7],
  ],
  /** How much "dorme" (index 3) attends to each token. */
  attentionFrom: 3,
  attention: [0.06, 0.42, 0.24, 0.18, 0.1],
  generated: ["divano", "di", "casa", "."],
  steps: [
    { title: "Tokenizzazione", text: "La frase viene spezzata in token: parole o pezzi di parola, ognuno con un numero identificativo." },
    { title: "Embedding", text: "Ogni token diventa un vettore di numeri. Qui ne vedi 6; nei modelli reali sono migliaia." },
    { title: "Self-attention", text: "Ogni token «guarda» gli altri e decide quanto contano. «dorme» presta più attenzione a «gattino»: è chi dorme." },
    { title: "Generazione", text: "Il modello prevede il token più probabile, lo aggiunge alla frase e ripete, un token alla volta." },
  ],
};

export const DEEP_STEPS = [
  { title: "Input", text: "I valori dei pixel di un'immagine entrano nel primo strato." },
  { title: "Strati nascosti", text: "Ogni neurone combina gli ingressi: i primi strati notano bordi, i successivi forme." },
  { title: "Connessioni e pesi", text: "Ogni collegamento ha un peso: l'addestramento consiste nel regolare milioni di questi numeri." },
  { title: "Il segnale attraversa la rete", text: "I valori passano da uno strato all'altro, trasformati a ogni passaggio." },
  { title: "Output", text: "L'ultimo strato assegna una probabilità a ogni categoria." },
];

export const DEEP_OUTPUT = [
  { label: "gatto", p: 0.92 },
  { label: "cane", p: 0.06 },
  { label: "auto", p: 0.02 },
];

export const EXPERT_RULES = [
  { cond: "SE febbre > 38 E rigidità nucale", then: "ALLORA sospetta meningite" },
  { cond: "SE coltura positiva E batterio gram-negativo", then: "ALLORA considera antibiotico B" },
  { cond: "SE paziente allergico alla penicillina", then: "ALLORA escludi antibiotico A" },
];

export const AGENT_TRACE = [
  { kind: "Obiettivo", text: "Trova tre fonti sugli inverni dell'AI e riassumile in un paragrafo." },
  { kind: "Ragiona", text: "Divido il compito: cercare, leggere, controllare le date, scrivere." },
  { kind: "Strumento", text: "Ricerca web: 12 risultati, ne scelgo 3 autorevoli." },
  { kind: "Legge", text: "Un articolo, un PDF con grafici, la trascrizione di una lezione." },
  { kind: "Verifica", text: "Le date del rapporto Lighthill coincidono nelle tre fonti: 1973." },
  { kind: "Risposta", text: "Riassunto di 90 parole con le tre fonti citate." },
];

export const MODALITIES = ["Testo", "Immagini", "Audio", "Video", "Codice", "Strumenti"];

export const FUTURE_THEMES = [
  { title: "AGI", text: "Un'intelligenza artificiale generale, capace di imparare qualsiasi compito intellettuale umano. Non esiste ancora, e non c'è accordo su quando o se arriverà." },
  { title: "Robotica", text: "Modelli che, oltre a parlare, percepiscono e muovono un corpo: robot domestici, logistica, assistenza." },
  { title: "Automazione", text: "Agenti che svolgono interi processi di lavoro. Alcune mansioni spariranno, altre cambieranno, altre nasceranno." },
  { title: "Superintelligenza", text: "Un sistema più capace degli esseri umani in quasi tutto. Per alcuni è un'ipotesi lontana, per altri un rischio da preparare oggi." },
  { title: "Nuove applicazioni", text: "Scoperta di farmaci, previsione del clima, tutor personali, diagnosi precoci, ricerca scientifica accelerata." },
];

export const FUTURE_QUESTIONS = [
  "Una macchina che prevede la parola giusta capisce davvero quello che dice?",
  "Chi è responsabile quando un agente automatico sbaglia?",
  "Come cambierà il lavoro, e chi ne trarrà vantaggio?",
  "Come distingueremo un contenuto vero da uno generato?",
  "Chi decide quali valori deve seguire un'intelligenza artificiale?",
];

/** Compact horizontal timeline for the overview. */
export const KEY_MILESTONES: Fact[] = [
  { year: "1943", text: "Neurone di McCulloch e Pitts" },
  { year: "1950", text: "Test di Turing" },
  { year: "1956", text: "Seminario di Dartmouth" },
  { year: "1958", text: "Perceptron" },
  { year: "1966", text: "ELIZA" },
  { year: "1980", text: "Sistemi esperti (XCON)" },
  { year: "1986", text: "Backpropagation" },
  { year: "1997", text: "Deep Blue batte Kasparov" },
  { year: "2012", text: "AlexNet" },
  { year: "2016", text: "AlphaGo" },
  { year: "2017", text: "Transformer" },
  { year: "2020", text: "GPT-3" },
  { year: "2022", text: "ChatGPT" },
  { year: "2024", text: "Modelli di ragionamento" },
];
