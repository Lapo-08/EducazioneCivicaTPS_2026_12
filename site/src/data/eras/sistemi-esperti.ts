import type { Era } from "../types";
import { ERAS } from "../site";

const sistemiEsperti: Era = {
  ...ERAS.find((e) => e.slug === "sistemi-esperti")!,
  intro:
    "Tra il 1970 e il 1990 l'AI abbandona le ambizioni generali e si concentra su compiti specialistici, rappresentando la conoscenza di un esperto come regole «se… allora…». I sistemi esperti arrivano nelle aziende, ma i limiti tecnici e le promesse mancate portano a due periodi di forte calo di fondi e interesse, chiamati «inverni dell'AI».",
  context: [
    "Alla fine degli anni Sessanta i programmi che cercavano di ragionare in modo generale, come il General Problem Solver, si scontrano con la complessità dei problemi reali. Una nuova idea guadagna terreno: invece di un metodo universale, serve molta conoscenza specifica di un dominio. Un programma che sa molto di infezioni batteriche o di struttura delle molecole può eguagliare un esperto in quel campo ristretto.",
    "Nasce così l'ingegneria della conoscenza. Un «ingegnere della conoscenza» intervista gli specialisti e traduce il loro sapere in regole, che vengono inserite in una base di conoscenza. Un motore inferenziale applica le regole ai dati del caso concreto e produce una conclusione, con la possibilità di spiegare quali regole ha usato. Negli anni Ottanta le imprese comprano sistemi esperti e strumenti per costruirli, e si sviluppa un mercato di software e di computer specializzati nel linguaggio LISP.",
    "Le aspettative superano ancora una volta i risultati. Il rapporto Lighthill (1973), commissionato dal governo britannico, giudica deludenti i progressi dell'AI e porta a tagli ai finanziamenti nel Regno Unito. In America l'agenzia DARPA riduce alcuni programmi di ricerca a metà anni Settanta: è il primo inverno dell'AI. Il Giappone lancia nel 1982 il progetto dei computer di quinta generazione, e questo spinge Stati Uniti ed Europa a rilanciare gli investimenti.",
    "Alla fine degli anni Ottanta il quadro cambia. I sistemi esperti sono costosi da costruire e da aggiornare, falliscono fuori dal loro ambito ristretto e non imparano dai dati. Nel 1987 crolla il mercato delle macchine LISP, sostituite da workstation e personal computer più economici. I fondi calano di nuovo: è il secondo inverno. Nel frattempo, nel 1986, la retropropagazione ridà impulso alle reti neurali, ma i suoi effetti si vedranno più tardi.",
  ],
  innovations: [
    {
      title: "Sistemi basati su regole",
      year: "anni Settanta–Ottanta",
      text: "Conoscenza esplicita in regole se-allora, più un motore che le applica.",
      detail:
        "Un sistema esperto ha di solito tre parti. La base di conoscenza contiene fatti e regole del tipo «SE il paziente ha febbre e l'esame colturale è positivo ALLORA è probabile un'infezione batterica». La memoria di lavoro contiene i dati del caso in esame. Il motore inferenziale sceglie quali regole applicare e quante volte. Può procedere in avanti, dai dati verso le conclusioni (forward chaining), oppure all'indietro, da un'ipotesi verso i dati che la sostengono (backward chaining). Un vantaggio importante è la trasparenza: il sistema può mostrare la catena di regole usata. Lo svantaggio è che ogni regola va scritta da una persona, e le eccezioni sono molte.",
    },
    {
      title: "DENDRAL",
      year: "dal 1965",
      text: "Considerato il primo sistema esperto: deduce la struttura di molecole organiche.",
      detail:
        "DENDRAL nacque a Stanford a metà degli anni Sessanta da una collaborazione tra Edward Feigenbaum, il genetista Joshua Lederberg, Bruce Buchanan e il chimico Carl Djerassi. Il problema era capire quale molecola organica produca un dato spettro di massa, un grafico che mostra i frammenti in cui la molecola si rompe. Una parte del programma generava tutte le strutture chimicamente possibili; un'altra, basata su regole fornite da chimici, scartava quelle incompatibili con lo spettro. Il risultato era una breve lista di candidati. Il progetto mostrò che la conoscenza di un dominio conta più di un metodo di ricerca generale, ed è considerato il punto di partenza dei sistemi esperti.",
    },
    {
      title: "MYCIN",
      year: "primi anni Settanta",
      text: "Diagnosi di infezioni del sangue con circa 600 regole e fattori di certezza.",
      detail:
        "MYCIN fu sviluppato a Stanford dall'inizio degli anni Settanta, nella tesi di Edward Shortliffe (1974) con Bruce Buchanan e altri. Aiutava a individuare i batteri responsabili di infezioni gravi, come meningiti e batteriemie, e a proporre l'antibiotico e la dose. Aveva circa 600 regole, scritte in LISP, e faceva domande al medico su sintomi ed esami. Poiché in medicina le conclusioni sono incerte, ogni regola e ogni conclusione aveva un fattore di certezza, un numero tra −1 e +1. In una valutazione degli anni Settanta i giudizi di esperti esterni sulle sue raccomandazioni furono pari o migliori di quelli dei medici dell'ospedale. MYCIN non fu mai usato in clinica: pesavano questioni di responsabilità legale, la lentezza dei computer dell'epoca e la mancanza di integrazione con le cartelle cliniche.",
    },
    {
      title: "XCON (R1) di Digital Equipment",
      year: "1980",
      text: "Il sistema esperto che ha fatto risparmiare davvero denaro a un'azienda.",
      detail:
        "XCON, inizialmente R1, fu scritto da John McDermott alla Carnegie Mellon e adottato dalla Digital Equipment Corporation (DEC) dal 1980. Controllava gli ordini dei computer VAX e decideva quali componenti, cavi e armadi servissero per far funzionare ogni sistema; prima di allora questo lavoro era fatto a mano e producevano errori che richiedevano spedizioni aggiuntive. XCON partì con poche centinaia di regole e arrivò a migliaia nel corso degli anni Ottanta. Secondo i resoconti dell'azienda fece risparmiare decine di milioni di dollari l'anno. Fu anche un esempio dei costi di manutenzione: ogni nuovo prodotto richiedeva nuove regole, e un gruppo di persone doveva aggiornare e correggere il sistema di continuo.",
    },
    {
      title: "Lighthill Report e primo inverno dell'AI",
      year: "1973–1974",
      text: "Un giudizio critico di un matematico britannico taglia i fondi alla ricerca.",
      detail:
        "Nel 1973 il matematico James Lighthill fu incaricato dal Science Research Council britannico di valutare lo stato della ricerca sull'AI. Nel suo rapporto sostenne che in molti settori i risultati non corrispondevano alle promesse, a causa della «esplosione combinatoria»: il numero di possibilità da esaminare cresce così in fretta che i metodi funzionanti su casi giocattolo non reggono problemi reali. Salvò in parte la robotica e i lavori sul cervello. Il rapporto ebbe un forte effetto sui finanziamenti in Gran Bretagna e fu seguito da riduzioni di fondi negli Stati Uniti, in particolare di DARPA per alcuni programmi di riconoscimento del parlato. Il periodo è ricordato come il primo «inverno dell'AI».",
    },
    {
      title: "Quinta generazione e crollo delle macchine LISP",
      year: "1982–1987",
      text: "Un grande progetto giapponese e un mercato hardware che scompare.",
      detail:
        "Nel 1982 il ministero giapponese MITI avviò il progetto dei computer di quinta generazione, della durata prevista di dieci anni: macchine parallele che usavano il linguaggio Prolog e la logica per ragionare, dialogare in linguaggio naturale e tradurre. Spinse Stati Uniti e Europa a lanciare programmi concorrenti. Il progetto si concluse nel 1992 senza raggiungere gli obiettivi più ambiziosi. Intanto le aziende americane come Symbolics e LMI vendevano macchine LISP, computer da decine di migliaia di dollari costruiti per eseguire LISP. Quando workstation generiche, come quelle di Sun, e personal computer diventarono abbastanza veloci e molto più economici, il mercato crollò nel 1987. Cominciò il secondo inverno dell'AI.",
    },
    {
      title: "Retropropagazione",
      year: "1986",
      text: "Il metodo per addestrare reti a più strati: un seme per il futuro.",
      detail:
        "Nel 1986 David Rumelhart, Geoffrey Hinton e Ronald Williams pubblicarono su Nature l'articolo «Learning representations by back-propagating errors». L'algoritmo calcola quanto ogni peso di una rete a più strati ha contribuito all'errore finale e lo corregge un po', procedendo dall'uscita verso gli strati iniziali. L'idea di base esisteva già: era stata descritta da Seppo Linnainmaa (1970) e applicata alle reti da Paul Werbos (1974). Il lavoro del 1986 la rese nota alla comunità, mostrando che le reti con strati nascosti imparavano rappresentazioni utili e superavano il limite dello XOR. Con i computer dell'epoca le reti restarono piccole, ma l'algoritmo è lo stesso che oggi addestra le reti molto più grandi.",
    },
  ],
  people: [
    { name: "Edward Feigenbaum", role: "Informatico, Stanford", years: "1936–", text: "Considerato il «padre dei sistemi esperti»: guidò i progetti DENDRAL e MYCIN e ricevette il premio Turing nel 1994." },
    { name: "Edward Shortliffe e Bruce Buchanan", role: "Ricercatori di Stanford", text: "Sviluppatori di MYCIN: Shortliffe, medico e informatico, ne fece la sua tesi di dottorato." },
    { name: "John McDermott", role: "Informatico, Carnegie Mellon", text: "Autore di R1/XCON, il sistema usato da DEC per configurare i computer VAX." },
    { name: "James Lighthill", role: "Matematico britannico", years: "1924–1998", text: "Autore del rapporto del 1973 che criticò i risultati della ricerca sull'AI." },
    { name: "Geoffrey Hinton, David Rumelhart e Ronald Williams", role: "Ricercatori in psicologia e informatica", text: "Autori dell'articolo del 1986 sulla retropropagazione dell'errore." },
    { name: "Symbolics e LMI", role: "Aziende di macchine LISP", text: "Spin-off del MIT che vendettero computer specializzati per l'AI fino al crollo del mercato nel 1987." },
  ],
  images: [
    {
      src: "/images/eras/sistemi-esperti-lisp-machines.jpg",
      alt: "Macchine LISP esposte al Computer History Museum.",
      credit: "Jason Riedy, CC BY 2.0, Wikimedia Commons",
    },
    {
      src: "/images/eras/sistemi-esperti-symbolics.jpg",
      alt: "Un computer Symbolics 3600, macchina progettata per eseguire LISP.",
      credit: "Retro-Computing Society of Rhode Island, CC BY-SA 3.0, Wikimedia Commons",
    },
  ],
  schema: {
    title: "Come funziona un sistema esperto come MYCIN",
    steps: [
      { label: "Base di conoscenza", text: "Circa 600 regole scritte con l'aiuto di medici, per esempio: SE l'organismo è gram-negativo e ha forma di bastoncino ALLORA è probabilmente una enterobatteriacea." },
      { label: "Dati del paziente", text: "Il sistema pone domande al medico (sintomi, esami di laboratorio) e registra le risposte come fatti." },
      { label: "Motore inferenziale", text: "Parte da un obiettivo, per esempio «quale batterio causa l'infezione?», e cerca le regole che possono dimostrarlo." },
      { label: "Fattori di certezza", text: "Ogni regola ha un grado di fiducia tra −1 e +1. I valori delle regole usate si combinano in una certezza complessiva." },
      { label: "Raccomandazione e spiegazione", text: "Il sistema indica le cause più probabili e un trattamento. Su richiesta mostra le regole applicate." },
    ],
  },
  timeline: [
    { year: "1965", title: "DENDRAL", text: "A Stanford inizia il programma che deduce strutture molecolari da spettri di massa." },
    { year: "1973", title: "Rapporto Lighthill", text: "La critica britannica ai risultati dell'AI porta al primo inverno." },
    { year: "1974", title: "Tesi su MYCIN", text: "Shortliffe presenta il sistema di diagnosi di infezioni basato su regole." },
    { year: "1980", title: "XCON in DEC", text: "Il sistema di configurazione dei VAX entra in uso industriale." },
    { year: "1982", title: "Quinta generazione", text: "Il Giappone avvia il progetto decennale dei computer per l'AI." },
    { year: "1986", title: "Retropropagazione", text: "Rumelhart, Hinton e Williams pubblicano l'algoritmo su Nature." },
    { year: "1987", title: "Crollo delle macchine LISP", text: "Workstation e PC più economici sostituiscono l'hardware specializzato; inizia il secondo inverno." },
    { year: "1992", title: "Fine del progetto giapponese", text: "Il programma della quinta generazione si chiude senza raggiungere gli obiettivi principali." },
  ],
  plain:
    "Negli anni Settanta e Ottanta si prova a mettere la conoscenza di un esperto dentro un programma, scritta come regole «se succede questo, allora fai quello». Funziona in campi ristretti e alcune aziende ci guadagnano, ma le regole vanno scritte a mano, il sistema non impara da solo e si blocca davanti all'imprevisto. Quando i risultati restano sotto le promesse, i fondi calano: sono i due «inverni dell'AI».",
  related: [
    { href: "/storia/nascita-ai/", label: "Epoca precedente: la nascita dell'AI" },
    { href: "/storia/machine-learning/", label: "Epoca successiva: il machine learning" },
    { href: "/laboratorio/rete-neurale/", label: "Laboratorio: simulatore di rete neurale" },
    { href: "/glossario/", label: "Glossario dei termini" },
  ],
};

export default sistemiEsperti;
