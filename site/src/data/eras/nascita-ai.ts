import type { Era } from "../types";
import { ERAS } from "../site";

const nascitaAi: Era = {
  ...ERAS.find((e) => e.slug === "nascita-ai")!,
  intro:
    "Nell'estate del 1956 un gruppo di ricercatori si riunisce al Dartmouth College e adotta il nome «intelligenza artificiale» per un campo di ricerca nuovo. Nei due decenni successivi nascono i primi programmi che dimostrano teoremi, giocano a dama e conversano, e il primo modello di rete neurale che impara da esempi.",
  context: [
    "Negli anni Cinquanta i computer sono ancora rari e costosi, ma sono ormai reali. Università, centri di ricerca e aziende come IBM li usano per calcoli scientifici. Per alcuni ricercatori sorge una domanda naturale: se la macchina esegue istruzioni, può eseguire anche quelle che descrivono ragionamento, gioco e linguaggio?",
    "Nel 1955 John McCarthy, Marvin Minsky, Nathaniel Rochester e Claude Shannon firmano la proposta per un workshop di due mesi a Dartmouth, nel New Hampshire. L'ipotesi di partenza è che ogni aspetto dell'apprendimento o dell'intelligenza possa essere descritto così precisamente da poter essere simulato da una macchina. Il workshop del 1956 non produce una teoria condivisa, ma riunisce le persone e dà un nome alla disciplina.",
    "Si affermano due approcci. Il primo, simbolico, rappresenta il ragionamento con simboli e regole: Logic Theorist, General Problem Solver e LISP ne fanno parte. Il secondo, connessionista, cerca di imitare in modo semplificato il cervello con reti di neuroni artificiali che regolano i propri pesi: il Perceptron di Rosenblatt è il primo esempio concreto.",
    "Le aspettative sono molto alte e spesso eccessive. Si prevedono traduzioni automatiche e macchine pensanti nel giro di pochi anni. Nel 1969 «Perceptrons» di Minsky e Papert mostra i limiti matematici dei modelli a un solo strato. Insieme alle difficoltà tecniche, riduce l'entusiasmo e i fondi per le reti neurali e prepara il periodo successivo.",
  ],
  innovations: [
    {
      title: "Il workshop di Dartmouth",
      year: "1956",
      text: "Nasce il nome «intelligenza artificiale» e con esso una comunità di ricerca.",
      detail:
        "La proposta per il «Dartmouth Summer Research Project on Artificial Intelligence» fu scritta nell'agosto 1955 da McCarthy, Minsky, Rochester e Shannon. È il primo documento in cui compare l'espressione «artificial intelligence», scelta da McCarthy anche per distinguere il campo dalla cibernetica di Wiener. Il workshop si tenne nell'estate del 1956 con una ventina di partecipanti che andavano e venivano, tra cui Allen Newell, Herbert Simon, Arthur Samuel, Ray Solomonoff e Oliver Selfridge. Gli organizzatori speravano in un progresso importante su linguaggio, reti neurali e autoapprendimento. Non ci furono risultati paragonabili alle attese, ma i contatti e il nome adottato resero Dartmouth il punto di partenza convenzionale della disciplina.",
    },
    {
      title: "Logic Theorist e General Problem Solver",
      year: "1955–1959",
      text: "I primi programmi che ragionano con simboli invece di fare solo calcoli.",
      detail:
        "Logic Theorist fu scritto da Allen Newell, Herbert Simon e Cliff Shaw tra il 1955 e il 1956 e presentato a Dartmouth. Partendo dagli assiomi dei «Principia Mathematica» di Whitehead e Russell, dimostrò 38 dei primi 52 teoremi del secondo capitolo; per uno di questi trovò una dimostrazione più breve di quella originale. Lavorava con una ricerca guidata da euristiche: regole pratiche che riducono il numero di strade da provare. Il General Problem Solver (1957) generalizzava l'idea con l'analisi mezzi-fini: confronta la situazione attuale con l'obiettivo e sceglie un'operazione che riduca la differenza. Funzionava su problemi ben definiti, come enigmi logici, ma non su problemi complessi del mondo reale.",
    },
    {
      title: "LISP",
      year: "1958",
      text: "Il linguaggio di programmazione che per decenni è stato lo strumento dell'AI.",
      detail:
        "McCarthy iniziò a progettare LISP (LISt Processor) al MIT nel 1958 e lo descrisse in un articolo del 1960. Il programma e i dati hanno la stessa forma, la lista, e questo permette a un programma di manipolare altri programmi, cosa utile per sistemi che rappresentano e trasformano conoscenza. Introdusse idee oggi comuni: funzioni come oggetti che si possono passare ad altre funzioni, ricorsione, gestione automatica della memoria (garbage collection) e espressioni condizionali. È il secondo linguaggio ad alto livello ancora in uso dopo Fortran. Per più di vent'anni fu il linguaggio principale della ricerca americana sull'AI, e nei decenni successivi furono costruiti computer progettati apposta per eseguirlo.",
    },
    {
      title: "Samuel, la dama e il «machine learning»",
      year: "1952–1959",
      text: "Un programma che migliora giocando contro se stesso.",
      detail:
        "Arthur Samuel, ricercatore IBM, iniziò nei primi anni Cinquanta a scrivere un programma di dama per l'IBM 701. Il programma valutava una posizione con una somma pesata di caratteristiche, per esempio il numero di pezzi e il controllo del centro, e cercava la mossa migliore guardando alcune mosse avanti. La novità era che modificava i pesi in base ai risultati, anche giocando contro versioni di se stesso, e memorizzava posizioni già analizzate. Nel 1959 pubblicò «Some Studies in Machine Learning Using the Game of Checkers»: è l'articolo in cui compare il termine «machine learning». Samuel definì l'obiettivo come far imparare ai computer senza programmarli esplicitamente. Nel 1962 il programma batté un buon giocatore dilettante, risultato che all'epoca ebbe molta risonanza.",
    },
    {
      title: "ELIZA",
      year: "1964–1966",
      text: "Un programma che simula uno psicoterapeuta usando solo trucchi linguistici.",
      detail:
        "Joseph Weizenbaum sviluppò ELIZA al MIT tra il 1964 e il 1966. Con lo script «DOCTOR» imitava uno psicoterapeuta rogersiano, che restituisce le frasi del paziente sotto forma di domanda. Il programma cercava parole chiave, applicava regole di sostituzione e, se non trovava niente, rispondeva con formule generiche come «Mi dica di più». Non c'era alcuna comprensione del significato. Eppure molti utenti si confidavano con ELIZA e attribuivano alla macchina empatia e capacità di capire; la segretaria di Weizenbaum chiese di restare sola con il programma. Weizenbaum rimase turbato da queste reazioni e ne trasse un libro critico, «Computer Power and Human Reason» (1976). L'effetto è oggi chiamato «effetto ELIZA».",
    },
    {
      title: "Il Perceptron di Rosenblatt",
      year: "1957–1958",
      text: "Il primo modello di rete neurale che impara regolando i propri pesi.",
      detail:
        "Frank Rosenblatt, psicologo al Cornell Aeronautical Laboratory, propose il Perceptron in un rapporto del 1957 e in un articolo del 1958. Il modello riceve numeri in ingresso, li moltiplica per un peso, li somma e produce 1 se il totale supera una soglia, altrimenti 0. L'apprendimento è una regola semplice: se la risposta è sbagliata, i pesi vengono corretti nella direzione che riduce l'errore. Rosenblatt dimostrò che, se le classi sono separabili con una linea, l'algoritmo converge. Costruì anche una macchina, il Mark I Perceptron, con una griglia di 400 fotocellule come «retina» e pesi regolati da motori elettrici. La stampa dell'epoca promise macchine che «camminano, parlano e vedono»: previsioni molto superiori a quanto il sistema sapeva fare.",
    },
    {
      title: "«Perceptrons» e il problema XOR",
      year: "1969",
      text: "Un libro matematico mette in luce ciò che un singolo strato non può imparare.",
      detail:
        "Nel libro «Perceptrons» (1969) Marvin Minsky e Seymour Papert analizzarono con rigore cosa potessero calcolare i perceptron a un solo strato. Il caso più citato è lo XOR (o esclusivo): l'uscita è 1 solo se i due ingressi sono diversi. I quattro punti dello XOR non si possono separare con una sola linea retta, quindi nessuna scelta di pesi risolve il problema. Gli autori sapevano che reti con più strati sono più potenti, ma non c'era ancora un metodo affidabile per addestrarle. Il libro fu letto da molti come una condanna dell'intero approccio e contribuì al calo di fondi e interesse per le reti neurali negli anni Settanta. Il metodo di addestramento per reti a più strati arrivò solo con la retropropagazione.",
    },
  ],
  people: [
    { name: "John McCarthy", role: "Informatico, MIT e Stanford", years: "1927–2011", text: "Coniò «intelligenza artificiale», organizzò Dartmouth e inventò LISP." },
    { name: "Marvin Minsky", role: "Matematico e informatico, MIT", years: "1927–2016", text: "Cofondatore del laboratorio di AI del MIT, costruì una delle prime macchine a reti neurali (SNARC, 1951) e fu poi tra i critici del Perceptron." },
    { name: "Allen Newell e Herbert Simon", role: "Ricercatori a Carnegie Mellon e RAND", text: "Autori con Cliff Shaw di Logic Theorist e del General Problem Solver; Simon ricevette il premio Nobel per l'economia nel 1978, Newell e Simon il premio Turing nel 1975." },
    { name: "Arthur Samuel", role: "Ricercatore IBM", years: "1901–1990", text: "Scrisse il programma di dama che impara dall'esperienza e usò per primo l'espressione «machine learning» in un articolo." },
    { name: "Frank Rosenblatt", role: "Psicologo, Cornell", years: "1928–1971", text: "Inventò il Perceptron e ne costruì una versione hardware." },
    { name: "Joseph Weizenbaum", role: "Informatico, MIT", years: "1923–2008", text: "Creatore di ELIZA e poi critico dell'uso delle macchine in ruoli che richiedono giudizio umano." },
  ],
  images: [
    {
      src: "/images/eras/nascita-ai-dartmouth.jpg",
      alt: "Dartmouth Hall, edificio storico del Dartmouth College a Hanover, nel New Hampshire.",
      credit: "Daderot, pubblico dominio, Wikimedia Commons",
      width: 1352,
      height: 901,
    },
    {
      src: "/images/eras/nascita-ai-eliza.jpg",
      alt: "Schermata di una conversazione con ELIZA nello script DOCTOR.",
      credit: "Autore sconosciuto, pubblico dominio, Wikimedia Commons",
      width: 751,
      height: 487,
    },
    {
      src: "/images/eras/nascita-ai-minsky.jpg",
      alt: "Marvin Minsky durante una conferenza.",
      credit: "Sethwoodworth, CC BY 3.0, Wikimedia Commons",
      width: 1024,
      height: 1025,
    },
    {
      src: "/images/eras/nascita-ai-mccarthy.jpg",
      alt: "John McCarthy a Stanford.",
      credit: "«null0», CC BY-SA 2.0, Wikimedia Commons",
      width: 1208,
      height: 1400,
    },
  ],
  schema: {
    title: "Come funziona un perceptron",
    steps: [
      { label: "Ingressi", text: "Il perceptron riceve alcuni numeri, per esempio la luminosità di ogni punto di una piccola immagine." },
      { label: "Pesi", text: "Ogni ingresso viene moltiplicato per un peso. All'inizio i pesi sono casuali o zero." },
      { label: "Somma e soglia", text: "Si sommano i prodotti. Se il totale supera la soglia l'uscita è 1, altrimenti 0." },
      { label: "Confronto", text: "L'uscita viene confrontata con la risposta corretta indicata da un esempio di addestramento." },
      { label: "Correzione", text: "Se la risposta è sbagliata, i pesi vengono aumentati o diminuiti di poco. Si ripete su molti esempi finché gli errori finiscono." },
    ],
  },
  timeline: [
    { year: "1950", title: "Test di Turing", text: "L'articolo di Turing apre il dibattito sull'intelligenza delle macchine." },
    { year: "1952", title: "Dama di Samuel", text: "Inizia lo sviluppo del programma di dama per IBM 701." },
    { year: "1956", title: "Workshop di Dartmouth", text: "Si adotta il nome «artificial intelligence». Newell e Simon presentano Logic Theorist." },
    { year: "1957", title: "Perceptron e GPS", text: "Rosenblatt descrive il Perceptron; Newell, Shaw e Simon presentano il General Problem Solver." },
    { year: "1958", title: "LISP", text: "McCarthy avvia al MIT lo sviluppo del linguaggio LISP." },
    { year: "1959", title: "«Machine learning»", text: "Samuel pubblica l'articolo sulla dama in cui compare il termine." },
    { year: "1966", title: "ELIZA", text: "Weizenbaum pubblica il programma che simula uno psicoterapeuta." },
    { year: "1969", title: "«Perceptrons»", text: "Minsky e Papert dimostrano i limiti dei perceptron a un solo strato." },
  ],
  plain:
    "Nel 1956 un gruppo di ricercatori decide di studiare come far fare alle macchine cose che richiedono intelligenza, e chiama il campo «intelligenza artificiale». I primi programmi ragionano con simboli e regole; il Perceptron, invece, impara correggendo i propri errori. Le promesse superano però i risultati, e nel 1969 un libro mostra che un perceptron semplice non sa risolvere problemi come lo XOR.",
  related: [
    { href: "/laboratorio/rete-neurale/", label: "Laboratorio: simulatore di rete neurale" },
    { href: "/storia/origini/", label: "Epoca precedente: le origini" },
    { href: "/storia/sistemi-esperti/", label: "Epoca successiva: sistemi esperti" },
    { href: "/glossario/", label: "Glossario dei termini" },
  ],
};

export default nascitaAi;
