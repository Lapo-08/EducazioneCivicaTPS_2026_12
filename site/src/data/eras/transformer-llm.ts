import type { Era } from "../types";
import { ERAS } from "../site";

const era: Era = {
  ...ERAS.find((e) => e.slug === "transformer-llm")!,
  intro:
    "Nel giugno 2017 un gruppo di ricercatori di Google pubblica «Attention Is All You Need» e presenta il Transformer, un'architettura che elabora tutte le parole di un testo insieme usando solo il meccanismo di attenzione. In tre anni, con GPT, BERT e GPT-2, nasce il modello di linguaggio di grandi dimensioni (LLM). Nel 2020 le leggi di scala mostrano perché ingrandire i modelli funziona.",
  context: [
    "Fino al 2017 il linguaggio era affidato soprattutto alle reti ricorrenti (RNN, LSTM), che leggono il testo una parola alla volta. Il metodo ha due difetti: non si può parallelizzare, perché ogni passo aspetta il precedente, e le informazioni lontane si perdono. Addestrare modelli grandi su grandi testi era quindi lento. Il meccanismo di attenzione del 2014 aiutava, ma restava un'aggiunta a una rete ricorrente.",
    "Il Transformer elimina la ricorrenza. Ogni parola (più precisamente ogni token) viene confrontata con tutte le altre nello stesso istante, e questo calcolo si adatta bene alle GPU. Nell'articolo, firmato da otto autori (Vaswani, Shazeer, Parmar, Uszkoreit, Jones, Gomez, Kaiser, Polosukhin) tra Google Brain, Google Research e l'Università di Toronto, il modello batte i migliori sistemi di traduzione inglese-tedesco con un costo di addestramento molto minore.",
    "Pochi mesi dopo si capisce che il Transformer serve a molto più che tradurre. Il metodo è in due fasi: prima il pre-training su una grande quantità di testo non etichettato, con un compito semplice come prevedere la parola successiva o una parola nascosta; poi il fine-tuning su un compito specifico con pochi esempi. OpenAI pubblica GPT nel 2018, Google presenta BERT pochi mesi dopo, e in breve tempo quasi tutti i test di comprensione del testo sono dominati da modelli di questo tipo. Cambia anche il modo di lavorare: l'AI tradizionale costruiva un sistema per ogni compito (un classificatore di spam, un traduttore, un estrattore di nomi), ciascuno con i propri dati etichettati; un LLM è un unico modello generale, addestrato su testo di ogni tipo, che si adatta a compiti diversi con poco o nessun addestramento aggiuntivo.",
    "Nel 2019 GPT-2 (1,5 miliardi di parametri) scrive testi abbastanza coerenti da spingere OpenAI a rilasciarlo in più fasi, per timore di usi malevoli, come la disinformazione. Nel gennaio 2020 Kaplan e colleghi mostrano che la qualità di un modello migliora in modo regolare e prevedibile all'aumentare di parametri, dati e calcolo. Da lì la corsa è alla scala, e prepara GPT-3.",
  ],
  innovations: [
    {
      title: "Il Transformer",
      year: "2017",
      text: "Un'architettura senza ricorrenza che elabora tutti i token in parallelo grazie all'attenzione.",
      detail:
        "Il Transformer originale ha due blocchi: un codificatore, che legge il testo in ingresso, e un decodificatore, che produce il testo in uscita. Ogni blocco ripete più volte lo stesso schema: uno strato di attenzione, che mette in relazione i token tra loro, e una piccola rete neurale che elabora ogni token separatamente, con connessioni residue e normalizzazione per stabilizzare l'addestramento. Poiché non c'è un ordine di lettura, ai token si aggiunge un'informazione sulla posizione. Nel modello base di Vaswani e colleghi, 65 milioni di parametri, si ottenne un punteggio BLEU di 28,4 sulla traduzione inglese-tedesco WMT 2014, superando i risultati precedenti. Quasi tutti gli LLM attuali ne derivano.",
    },
    {
      title: "Self-attention: query, key e value",
      year: "2017",
      text: "Ogni token chiede agli altri quali sono rilevanti e ne combina le informazioni.",
      detail:
        "Per ogni token il modello calcola tre vettori: una query (cosa sto cercando), una key (cosa offro) e un value (che contenuto porto). Si può pensare a una ricerca in una biblioteca: la query è la domanda, le key sono le etichette sugli scaffali, i value sono i libri. Il modello confronta la query di un token con le key di tutti gli altri, ottenendo dei punteggi; li trasforma in pesi che sommano a 1; poi calcola la media dei value, pesata con quei valori. Nella frase «il gatto non beve il latte perché è freddo», l'attenzione può collegare «è» a «latte» o a «gatto». I tre vettori non sono scritti da nessuno: li impara la rete. Più teste di attenzione lavorano in parallelo, ciascuna su relazioni diverse.",
    },
    {
      title: "GPT-1 e il pre-training generativo",
      year: "2018",
      text: "OpenAI addestra un Transformer a prevedere la parola successiva e lo adatta a compiti diversi.",
      detail:
        "GPT-1 (Radford, Narasimhan, Salimans, Sutskever; OpenAI, giugno 2018) è un decodificatore Transformer con 12 strati e circa 117 milioni di parametri. Viene addestrato sul BookCorpus, circa 7000 libri inediti, con un compito unico: dati i token precedenti, prevedere il successivo. Non servono etichette, perché il testo stesso contiene la risposta. Dopo questa fase il modello viene adattato con un po' di fine-tuning a compiti come classificazione o risposta a domande, e batte molti sistemi costruiti apposta per ciascun compito. L'idea di fondo è che prevedere la parola successiva obblighi il modello a imparare grammatica, fatti e un po' di ragionamento. Nel 2018 sembrava ancora un risultato di ricerca, non un prodotto.",
    },
    {
      title: "BERT: leggere in entrambe le direzioni",
      year: "2018",
      text: "Un encoder che guarda il contesto a sinistra e a destra, addestrato a indovinare parole nascoste.",
      detail:
        "BERT (Devlin e colleghi, Google, ottobre 2018) usa solo la parte codificatore del Transformer. A differenza di GPT, che legge da sinistra a destra, BERT è bidirezionale: per capire una parola considera tutto il contesto, prima e dopo. Per addestrarlo, circa il 15% dei token viene nascosto (masked language modeling) e il modello deve indovinarli. Un secondo compito consisteva nel dire se due frasi fossero consecutive. BERT-base ha 110 milioni di parametri, BERT-large 340 milioni. Ottenne risultati molto migliori nei test di comprensione del testo ed è stato adottato in classificazione, ricerca e analisi dei documenti. Google lo ha usato nel suo motore di ricerca dal 2019. Non genera testo lungo: è adatto a capire, non a scrivere.",
    },
    {
      title: "GPT-2 e il rilascio graduale",
      year: "2019",
      text: "Un modello da 1,5 miliardi di parametri che genera testi coerenti e apre il dibattito sui rischi.",
      detail:
        "GPT-2 è un Transformer con fino a 1,5 miliardi di parametri, addestrato su WebText, circa 40 GB di pagine web raggiunte tramite link con buone valutazioni su Reddit. Senza fine-tuning, solo ricevendo l'inizio di un testo, continuava con paragrafi plausibili e svolgeva in parte compiti come riassunto o traduzione. Nel febbraio 2019 OpenAI non pubblicò il modello completo, motivando la scelta con il rischio di usi malevoli come spam e disinformazione. Il rilascio fu graduale: 124 milioni di parametri a febbraio, 355 milioni a maggio, 774 milioni ad agosto e la versione completa a novembre 2019. La scelta fu discussa: alcuni la giudicarono prudente, altri una mossa di comunicazione. Aprì comunque il dibattito sul rilascio responsabile dei modelli.",
    },
    {
      title: "Tokenizzazione e sottoparole (BPE)",
      year: "2015–2019",
      text: "Il testo viene spezzato in frammenti frequenti, né lettere né parole intere.",
      detail:
        "Un modello lavora con numeri, quindi il testo va convertito in unità dette token. Usare le parole intere richiederebbe un vocabolario enorme e non gestirebbe i termini nuovi; usare le singole lettere renderebbe le sequenze lunghe. Il Byte Pair Encoding (BPE), adattato alla traduzione automatica da Sennrich e colleghi nel 2015, parte dai caratteri e unisce ripetutamente la coppia di simboli più frequente, fino a ottenere un vocabolario di decine di migliaia di sottoparole. Una parola comune diventa un token solo, una parola rara viene divisa in pezzi: «incomprensibilmente» potrebbe diventare «in», «comprens», «ibil», «mente». GPT-2 usa una variante che lavora sui byte, così può rappresentare qualsiasi testo. Il numero di token, non di parole, determina quanto testo entra nel modello.",
    },
    {
      title: "Pre-training e fine-tuning",
      year: "2018–2019",
      text: "Prima si impara la lingua da testo non etichettato, poi ci si specializza con pochi esempi.",
      detail:
        "Nel pre-training il modello legge enormi quantità di testo e impara a prevedere parole mancanti o successive. Ne ricava una rappresentazione generale della lingua: sintassi, significati e un po' di conoscenza del mondo. È la fase costosa, con settimane di calcolo su molte GPU. Nel fine-tuning gli stessi pesi vengono addestrati ancora per poco tempo su un insieme piccolo di esempi etichettati, per esempio recensioni positive e negative o domande con risposta. Prima di questo approccio serviva un modello nuovo per ogni compito, con molti dati etichettati. Ora un solo modello pre-addestrato può essere riutilizzato in molti ambiti, e chi ha pochi dati può partire da un modello pubblico invece che da zero.",
    },
    {
      title: "Le leggi di scala",
      year: "2020",
      text: "La qualità cresce in modo regolare con parametri, dati e calcolo.",
      detail:
        "Nel gennaio 2020 Jared Kaplan e colleghi (OpenAI) pubblicano «Scaling Laws for Neural Language Models». Misurano l'errore di un modello di linguaggio al variare di tre fattori: numero di parametri, quantità di dati e calcolo usato. L'errore diminuisce secondo una legge di potenza, cioè in modo regolare e prevedibile, su molti ordini di grandezza, e dipende poco dai dettagli dell'architettura. Questo permette di stimare in anticipo che risultato si otterrà con un modello dieci volte più grande. Per un'azienda diventa una ragione economica per investire in calcolo. Nel 2022 il lavoro «Chinchilla» (DeepMind) corresse le proporzioni: per un dato budget conviene addestrare modelli più piccoli su più dati di quanto si facesse allora.",
    },
  ],
  people: [
    { name: "Ashish Vaswani e coautori", role: "Ricercatori di Google Brain e Google Research", text: "Otto autori dell'articolo sul Transformer: Vaswani, Shazeer, Parmar, Uszkoreit, Jones, Gomez, Kaiser, Polosukhin. Molti hanno poi lasciato Google per fondare altre aziende di AI." },
    { name: "Google (Brain, Research, AI Language)", role: "Azienda e laboratori", text: "Hanno sviluppato Transformer, BERT e T5 (2019), e pubblicato i modelli per la comunità." },
    { name: "OpenAI", role: "Laboratorio di ricerca, fondato nel 2015", text: "Autore di GPT-1, GPT-2 e delle leggi di scala. Alec Radford è il primo autore di GPT-1 e GPT-2." },
    { name: "Jacob Devlin", role: "Ricercatore, Google AI Language", text: "Primo autore di BERT, con Ming-Wei Chang, Kenton Lee e Kristina Toutanova." },
    { name: "Ilya Sutskever", role: "Cofondatore e capo scienziato di OpenAI", years: "n. 1986", text: "Dalla traduzione con seq2seq (2014) alla scala dei modelli GPT, ha sostenuto l'idea che reti più grandi addestrate su più dati funzionino meglio." },
    { name: "Jared Kaplan", role: "Fisico e ricercatore, Johns Hopkins e OpenAI", text: "Primo autore delle leggi di scala del 2020; ha poi cofondato Anthropic." },
  ],
  images: [
    {
      src: "/images/eras/transformer-llm-architettura.jpg",
      alt: "Schema dell'architettura Transformer completa: a sinistra il codificatore, a destra il decodificatore, con strati di attenzione e reti feed-forward.",
      credit: "dvgodoy, CC BY 4.0, Wikimedia Commons",
      width: 1331,
      height: 1400,
    },
    {
      src: "/images/eras/transformer-llm-attention-head.jpg",
      alt: "Diagramma del processo di una testa di attenzione: le matrici query, key e value producono i pesi di attenzione.",
      credit: "Shuang Zhang e coautori, CC BY 4.0, Wikimedia Commons",
      width: 1400,
      height: 1301,
    },
  ],
  schema: {
    title: "Dal testo alla parola successiva in un Transformer",
    steps: [
      { label: "Tokenizzazione", text: "Il testo viene diviso in token (sottoparole) e ogni token diventa un numero." },
      { label: "Embedding e posizione", text: "Ogni numero diventa un vettore; si aggiunge l'informazione sulla posizione nella frase." },
      { label: "Self-attention", text: "Ogni token calcola query, key e value e combina i value degli altri token in base ai pesi." },
      { label: "Rete feed-forward", text: "Ogni token passa in una piccola rete; i due passaggi si ripetono in decine di strati." },
      { label: "Output", text: "Il livello finale assegna una probabilità a ogni token del vocabolario; se ne sceglie uno." },
    ],
  },
  timeline: [
    { year: "2015", title: "BPE per la traduzione", text: "Sennrich e colleghi propongono le sottoparole." },
    { year: "2017", title: "«Attention Is All You Need»", text: "Google presenta il Transformer (giugno; NeurIPS a dicembre)." },
    { year: "2018", title: "GPT-1", text: "OpenAI, 117 milioni di parametri, pre-training generativo." },
    { year: "2018", title: "BERT", text: "Google, encoder bidirezionale; record su molti test di comprensione." },
    { year: "2019", title: "GPT-2 annunciato", text: "1,5 miliardi di parametri; a febbraio il modello completo non viene pubblicato." },
    { year: "2019", title: "T5 e rilascio completo di GPT-2", text: "Google propone di trattare ogni compito come testo; a novembre esce GPT-2 completo." },
    { year: "2019", title: "BERT nella ricerca di Google", text: "Il modello migliora la comprensione delle query in inglese." },
    { year: "2020", title: "Leggi di scala", text: "Kaplan e colleghi (OpenAI) misurano come l'errore scende con la scala." },
  ],
  plain:
    "Il Transformer legge un testo intero in una volta e, per ogni parola, decide a quali altre parole prestare attenzione. I modelli come GPT e BERT imparano la lingua leggendo tantissimo testo e provando a indovinare le parole mancanti. Poi si adattano a compiti specifici, e più sono grandi, meglio funzionano.",
  related: [
    { href: "/laboratorio/attention/", label: "Transformer e self-attention" },
    { href: "/laboratorio/generazione-testo/", label: "Generazione di testo" },
    { href: "/come-funziona-llm/", label: "Come funziona un LLM" },
    { href: "/glossario/", label: "Glossario" },
  ],
};

export default era;
