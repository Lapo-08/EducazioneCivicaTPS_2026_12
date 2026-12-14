import type { Era } from "../types";
import { ERAS } from "../site";

const origini: Era = {
  ...ERAS.find((e) => e.slug === "origini")!,
  intro:
    "Tra il 1940 e il 1950 nascono le prime macchine che calcolano in automatico e, quasi nello stesso momento, le prime domande serie su cosa significhi «pensare» per una macchina. In pochi anni compaiono i calcolatori elettromeccanici ed elettronici, la teoria della calcolabilità, la teoria dell'informazione e i primi modelli matematici del neurone.",
  context: [
    "La Seconda guerra mondiale accelera la ricerca. Servono tabelle balistiche per l'artiglieria, calcoli per la progettazione di armi e, soprattutto, la capacità di decifrare le comunicazioni nemiche. Governi ed eserciti finanziano macchine che prima sarebbero rimaste esperimenti di laboratorio.",
    "Le prime macchine sono elettromeccaniche: usano relè, cioè interruttori comandati da un elettromagnete. Il tedesco Konrad Zuse costruisce lo Z3 (1941) e Howard Aiken, con IBM, il Harvard Mark I (1944). I relè sono lenti e rumorosi. Le valvole termoioniche, che commutano senza parti in movimento, rendono possibili macchine molto più veloci: Colossus in Gran Bretagna (1943–1944) e ENIAC negli Stati Uniti (1945–1946).",
    "Sul piano teorico il passaggio decisivo è precedente. Nel 1936 Alan Turing descrive una macchina astratta capace di eseguire qualsiasi procedura di calcolo ben definita. Nel 1945 John von Neumann mette per iscritto l'idea di un calcolatore con programma memorizzato, nella stessa memoria dei dati. È l'architettura su cui si basano ancora oggi quasi tutti i computer.",
    "Nello stesso decennio matematici, ingegneri e neurofisiologi cominciano a ragionare sull'intelligenza come qualcosa che si può descrivere e costruire. McCulloch e Pitts propongono un neurone artificiale (1943), Wiener fonda la cibernetica (1948), Shannon definisce il bit e la quantità di informazione (1948). Nel 1950 Turing pubblica l'articolo in cui propone di sostituire la domanda «le macchine possono pensare?» con un test pratico.",
  ],
  innovations: [
    {
      title: "Calcolatori elettromeccanici: Z3 e Harvard Mark I",
      year: "1941–1944",
      text: "Le prime macchine programmabili funzionano con relè, non con valvole.",
      detail:
        "Lo Z3 di Konrad Zuse, presentato a Berlino nel 1941, usava circa duemila relè e lavorava in binario con numeri in virgola mobile. Il programma era letto da una pellicola perforata. Non aveva però un'istruzione di salto condizionato, quindi non era un computer universale nel senso moderno, anche se se ne è dimostrato in seguito l'equivalenza teorica. L'originale andò distrutto in un bombardamento nel 1943. Il Harvard Mark I (ASCC), progettato da Howard Aiken e costruito da IBM, entrò in servizio a Harvard nel 1944: era lungo oltre quindici metri, pesava circa cinque tonnellate e leggeva le istruzioni da un nastro di carta. Eseguiva una moltiplicazione in pochi secondi. Fu usato per calcoli militari, tra cui quelli del progetto Manhattan.",
    },
    {
      title: "Colossus a Bletchley Park",
      year: "1943–1944",
      text: "Un calcolatore a valvole costruito per decifrare i messaggi tedeschi.",
      detail:
        "Colossus fu progettato dall'ingegnere Tommy Flowers per il centro crittografico britannico di Bletchley Park. Il primo esemplare entrò in funzione alla fine del 1943, il Mark II nel giugno 1944. Non attaccava la macchina Enigma, ma il cifrario Lorenz, usato dall'alto comando tedesco per messaggi molto lunghi. Le valvole erano circa 1.600 nel Mark I e circa 2.400 nel Mark II; i dati arrivavano da un nastro di carta letto otticamente a grande velocità. La macchina contava e confrontava sequenze di simboli per scoprire le impostazioni del cifrario: era elettronica e programmabile in parte tramite pannelli e interruttori, ma non era un calcolatore generico. Il progetto restò segreto fino agli anni Settanta e per questo il suo ruolo fu riconosciuto con molto ritardo.",
    },
    {
      title: "ENIAC: il primo calcolatore elettronico generale",
      year: "1945–1946",
      text: "Circa 17.000 valvole, programmate spostando cavi e interruttori.",
      detail:
        "ENIAC (Electronic Numerical Integrator and Computer) fu realizzato all'Università della Pennsylvania da John Mauchly e J. Presper Eckert per l'esercito americano. Fu completato nel 1945 e presentato al pubblico nel febbraio 1946. Aveva circa 17.500 valvole, pesava una trentina di tonnellate e lavorava in notazione decimale. Era circa mille volte più veloce delle macchine elettromeccaniche. Non c'era un programma in memoria: per cambiare problema bisognava ricollegare cavi e impostare interruttori, un lavoro di giorni svolto da un gruppo di programmatrici, tra cui Betty Snyder, Jean Jennings, Kay McNulty, Marlyn Wescoff, Ruth Lichterman e Frances Bilas. Nato per calcolare tabelle di tiro, venne usato anche per simulazioni legate alle armi nucleari.",
    },
    {
      title: "Architettura di von Neumann ed EDVAC",
      year: "1945–1949",
      text: "Programma e dati stanno nella stessa memoria: nasce il calcolatore moderno.",
      detail:
        "Nel giugno 1945 John von Neumann redasse il «First Draft of a Report on the EDVAC», che descriveva un calcolatore con unità aritmetica, unità di controllo, memoria e dispositivi di ingresso e uscita. L'idea chiave è il programma memorizzato: le istruzioni sono numeri conservati nella stessa memoria dei dati, quindi si possono caricare, modificare e perfino generare da altri programmi. Il documento circolò prima di essere discusso con gli altri progettisti di ENIAC e questo alimentò dispute sul merito. La prima macchina a eseguire un programma memorizzato fu il Manchester Baby, il 21 giugno 1948, seguita dall'EDSAC di Cambridge nel 1949; l'EDVAC entrò in servizio dopo, nei primi anni Cinquanta.",
    },
    {
      title: "La macchina di Turing",
      year: "1936",
      text: "Un modello astratto che definisce cosa significa «calcolare».",
      detail:
        "Nell'articolo «On Computable Numbers» (1936) Alan Turing immagina una macchina con un nastro infinito diviso in celle, una testina che legge e scrive un simbolo alla volta e una tabella di regole del tipo «se sei nello stato A e leggi 1, scrivi 0, spostati a destra e passa allo stato B». Per quanto semplice, può eseguire qualsiasi procedura che si possa descrivere passo per passo. Turing mostrò anche che esiste una macchina universale, capace di simulare tutte le altre leggendo la loro descrizione dal nastro: è il principio del software. Dimostrò inoltre che alcuni problemi, come stabilire se un programma qualsiasi si fermerà, non possono essere risolti da nessun algoritmo. Lo stesso risultato fu raggiunto in modo indipendente da Alonzo Church.",
    },
    {
      title: "Test di Turing",
      year: "1950",
      text: "Se non distinguiamo una macchina da una persona in conversazione, che cosa possiamo dire?",
      detail:
        "Nell'articolo «Computing Machinery and Intelligence», pubblicato sulla rivista Mind nel 1950, Turing parte dalla domanda «le macchine possono pensare?» e la giudica troppo vaga. La sostituisce con un «gioco dell'imitazione»: un interrogatore comunica per iscritto con due interlocutori nascosti, una persona e una macchina, e deve capire chi è chi. Se sbaglia spesso, la macchina ha superato la prova. Turing prevedeva che entro circa cinquant'anni sarebbe stato possibile programmare macchine capaci di ingannare un interrogatore medio per cinque minuti circa il 30% delle volte. Nell'articolo discute anche nove obiezioni possibili, tra cui quella teologica e quella di Lady Lovelace, e introduce l'idea di macchine che imparano. Il test misura il comportamento, non la comprensione, ed è ancora oggi dibattuto.",
    },
    {
      title: "Neuroni artificiali, cibernetica e informazione",
      year: "1943–1949",
      text: "Quattro idee che preparano l'apprendimento automatico.",
      detail:
        "Nel 1943 Warren McCulloch e Walter Pitts descrivono un neurone semplificato: somma segnali in ingresso e produce 1 se superano una soglia, altrimenti 0. Mostrano che reti di questi elementi possono calcolare funzioni logiche. Nel 1948 Norbert Wiener pubblica «Cybernetics», sul controllo e la retroazione negli animali e nelle macchine. Nello stesso anno Claude Shannon, in «A Mathematical Theory of Communication», definisce il bit come unità di informazione e misura quanta informazione contiene un messaggio. Nel 1949 lo psicologo Donald Hebb propone che il collegamento tra due neuroni si rafforzi quando si attivano insieme: la «regola di Hebb», origine di molte regole di apprendimento successive.",
    },
  ],
  people: [
    { name: "Alan Turing", role: "Matematico e logico", years: "1912–1954", text: "Definì la macchina universale (1936), lavorò alla decifrazione di Enigma a Bletchley Park e propose il test che porta il suo nome." },
    { name: "Konrad Zuse", role: "Ingegnere tedesco", years: "1910–1995", text: "Costruì da solo lo Z1, lo Z3 e altre macchine, tra cui il linguaggio di programmazione Plankalkül." },
    { name: "John von Neumann", role: "Matematico", years: "1903–1957", text: "Formulò nel 1945 la descrizione del calcolatore a programma memorizzato su cui si basano ancora i computer attuali." },
    { name: "John Mauchly e J. Presper Eckert", role: "Progettisti di ENIAC", text: "Realizzarono ENIAC all'Università della Pennsylvania e poi fondarono una delle prime aziende di computer." },
    { name: "Claude Shannon", role: "Ingegnere e matematico", years: "1916–2001", text: "Mostrò come l'algebra di Boole descrive i circuiti a relè (1937) e fondò la teoria dell'informazione (1948)." },
    { name: "Warren McCulloch e Walter Pitts", role: "Neurofisiologo e logico", text: "Nel 1943 proposero il primo modello matematico di neurone artificiale." },
  ],
  images: [
    {
      src: "/images/eras/origini-eniac.jpg",
      alt: "Due programmatrici collegano i cavi di ENIAC nell'edificio 328 del Ballistic Research Laboratory.",
      credit: "Autore sconosciuto (US Army), pubblico dominio, Wikimedia Commons",
      width: 1340,
      height: 1024,
    },
    {
      src: "/images/eras/origini-colossus.jpg",
      alt: "Due operatrici al lavoro su Colossus, il calcolatore a valvole di Bletchley Park, con il nastro di carta a destra.",
      credit: "Autore sconosciuto, pubblico dominio, Wikimedia Commons",
      width: 1400,
      height: 934,
    },
    {
      src: "/images/eras/origini-z3.jpg",
      alt: "Ricostruzione dello Z3 di Konrad Zuse esposta al Deutsches Museum di Monaco.",
      credit: "Venusianer, CC BY-SA 3.0, Wikimedia Commons",
      width: 1400,
      height: 1050,
    },
    {
      src: "/images/eras/origini-turing.jpg",
      alt: "Alan Turing a sedici anni.",
      credit: "Attribuita ad Arthur Reginald Chaffin, pubblico dominio, Wikimedia Commons",
      width: 675,
      height: 919,
    },
  ],
  schema: {
    title: "Come funziona una macchina di Turing",
    steps: [
      { label: "Nastro", text: "Una striscia infinita divisa in celle, ognuna con un simbolo (per esempio 0, 1 o vuoto). Rappresenta la memoria." },
      { label: "Testina", text: "In ogni istante legge la cella davanti a sé. Può anche scrivere un nuovo simbolo al suo posto." },
      { label: "Stato", text: "La macchina si trova sempre in uno stato interno, tra un numero finito di stati possibili." },
      { label: "Tabella di regole", text: "Dati lo stato e il simbolo letto, la tabella dice cosa scrivere, se spostarsi a destra o a sinistra e quale sarà il nuovo stato." },
      { label: "Arresto", text: "Si ripete il ciclo finché la macchina entra in uno stato finale. Il contenuto del nastro è il risultato." },
    ],
  },
  timeline: [
    { year: "1936", title: "La macchina di Turing", text: "Turing definisce il calcolo con un modello astratto e dimostra l'esistenza di problemi non calcolabili." },
    { year: "1941", title: "Zuse Z3", text: "Primo calcolatore programmabile a relè in funzione, a Berlino." },
    { year: "1943", title: "McCulloch e Pitts", text: "Primo modello matematico di neurone artificiale. A Bletchley Park entra in funzione Colossus." },
    { year: "1944", title: "Harvard Mark I", text: "Il calcolatore elettromeccanico di Aiken e IBM entra in servizio a Harvard." },
    { year: "1946", title: "ENIAC", text: "Presentazione pubblica del calcolatore elettronico dell'Università della Pennsylvania." },
    { year: "1948", title: "Cibernetica e teoria dell'informazione", text: "Wiener pubblica «Cybernetics», Shannon introduce il bit. Il Manchester Baby esegue il primo programma memorizzato." },
    { year: "1949", title: "Regola di Hebb", text: "Hebb descrive come le connessioni tra neuroni si rafforzano con l'uso. Entra in funzione l'EDSAC a Cambridge." },
    { year: "1950", title: "Computing Machinery and Intelligence", text: "Turing propone il «gioco dell'imitazione», oggi chiamato test di Turing." },
  ],
  plain:
    "Negli anni Quaranta si costruiscono le prime macchine che eseguono calcoli da sole, e si capisce che un programma può essere conservato in memoria come un dato qualsiasi. Nello stesso periodo c'è chi si chiede se una macchina possa imitare il pensiero e propone modelli matematici di neuroni. Non esiste ancora «l'intelligenza artificiale», ma le idee di partenza ci sono già.",
  related: [
    { href: "/storia/nascita-ai/", label: "Epoca successiva: la nascita dell'AI" },
    { href: "/glossario/", label: "Glossario dei termini" },
    { href: "/storia/", label: "Timeline completa della storia dell'AI" },
  ],
};

export default origini;
