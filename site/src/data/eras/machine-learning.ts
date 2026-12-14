import type { Era } from "../types";
import { ERAS } from "../site";

const machineLearning: Era = {
  ...ERAS.find((e) => e.slug === "machine-learning")!,
  intro:
    "Tra il 1990 e il 2010 l'attenzione passa dalle regole scritte a mano ai modelli che si ricavano dai dati. Algoritmi come le macchine a vettori di supporto e i classificatori bayesiani entrano nei prodotti di tutti i giorni, mentre Internet fornisce dati e la legge di Moore fornisce potenza di calcolo.",
  context: [
    "Dopo il secondo inverno dell'AI molti ricercatori evitano il termine «intelligenza artificiale» e parlano di machine learning, riconoscimento di pattern o data mining. L'obiettivo diventa più modesto e misurabile: costruire programmi che migliorano un compito, per esempio riconoscere cifre scritte a mano, con l'esperienza. Tom Mitchell nel 1997 lo formula così: un programma impara da un'esperienza E rispetto a un compito T e a una misura di prestazione P se la sua prestazione su T, misurata con P, migliora con E.",
    "Cambia il metodo scientifico. Si dividono i dati in un insieme per addestrare e uno per verificare, si confrontano gli algoritmi su benchmark pubblici e si usa la statistica per misurare gli errori. La teoria dell'apprendimento statistico di Vladimir Vapnik e altri fornisce garanzie su quanto un modello addestrato su un campione funzioni su dati nuovi.",
    "Tre fattori rendono possibile la crescita. Il primo è la potenza di calcolo: secondo la «legge di Moore», formulata nel 1965 e rivista nel 1975, il numero di transistor in un chip raddoppia circa ogni due anni. Il secondo sono i dati: il Web, nato nel 1991 e diffuso dalla metà degli anni Novanta, e i motori di ricerca producono enormi quantità di testi, immagini e comportamenti degli utenti. Il terzo sono le applicazioni commerciali: filtri antispam, raccomandazioni, ricerca web, lettura automatica di assegni.",
    "In questi anni le reti neurali convivono con altri metodi e per lungo tempo non sono quelli dominanti. Su molti problemi, SVM, alberi e metodi di insieme danno risultati migliori con meno dati e meno calcolo. Ma due lavori, la rete convoluzionale LeNet e la memoria LSTM, e un dataset, ImageNet, preparano la svolta del deep learning dopo il 2010.",
  ],
  innovations: [
    {
      title: "Apprendimento supervisionato e non supervisionato",
      year: "anni Novanta",
      text: "Imparare da esempi con risposta oppure trovare struttura in dati senza etichette.",
      detail:
        "Nell'apprendimento supervisionato ogni esempio di addestramento ha una risposta corretta, detta etichetta. Esempi quotidiani: un filtro antispam addestrato su email segnate come «spam» o «non spam», un sistema che stima il prezzo di una casa da metratura e zona, la lettura del codice postale su una busta. Il modello impara una funzione dall'ingresso all'etichetta e la applica a casi nuovi. Nell'apprendimento non supervisionato non ci sono etichette e si cerca una struttura: raggruppare i clienti di un negozio per abitudini d'acquisto, trovare notizie simili, comprimere dati. Esiste anche l'apprendimento per rinforzo, in cui un agente impara da ricompense: TD-Gammon (1992) imparò a giocare a backgammon giocando contro se stesso.",
    },
    {
      title: "Algoritmi di classificazione classici",
      year: "1990–2005",
      text: "Alberi di decisione, SVM, Naive Bayes, k-NN e k-means.",
      detail:
        "Un albero di decisione pone una serie di domande («reddito sopra 30.000?») fino a una foglia con la risposta; ID3 e C4.5 di Ross Quinlan sono tra i più noti. Le macchine a vettori di supporto (SVM, Cortes e Vapnik 1995) cercano la linea di separazione con il margine più ampio tra le classi e, con i «kernel», funzionano anche su dati non separabili da una retta. Naive Bayes applica il teorema di Bayes assumendo, in modo ingenuo, che le parole di un testo siano indipendenti: è alla base di molti filtri antispam di inizio anni Duemila. Il k-NN classifica un esempio guardando i k più vicini. Il k-means, che non usa etichette, divide i dati in k gruppi spostando i centri finché si stabilizzano.",
    },
    {
      title: "Reti neurali: LeNet e LSTM",
      year: "1989–1998",
      text: "Riconoscere cifre su assegni bancari e ricordare sequenze lunghe.",
      detail:
        "Yann LeCun e i colleghi dei Bell Labs usarono la retropropagazione su una rete convoluzionale, in cui piccoli filtri scorrono sull'immagine per trovare tratti come bordi e curve. Da questo lavoro, iniziato nel 1989, nacque LeNet-5 (1998), che leggeva cifre scritte a mano. Versioni del sistema furono impiegate dalle banche per leggere gli importi sugli assegni, e il dataset MNIST, usato come banco di prova, ne deriva. Nel 1997 Sepp Hochreiter e Jürgen Schmidhuber introdussero la LSTM (Long Short-Term Memory), una rete ricorrente con porte che decidono cosa ricordare e cosa dimenticare. Risolveva il problema per cui il segnale di errore svaniva su sequenze lunghe, e anni dopo divenne molto usata per il parlato e la traduzione.",
    },
    {
      title: "Deep Blue contro Kasparov",
      year: "1996–1997",
      text: "Un computer batte il campione del mondo di scacchi, ma senza imparare.",
      detail:
        "Nel febbraio 1996 a Filadelfia Deep Blue vinse una partita contro Garry Kasparov, ma perse l'incontro 4–2. Nel maggio 1997 a New York la versione migliorata vinse 3,5 a 2,5: era la prima volta che un computer batteva un campione del mondo in carica in un incontro ufficiale. Non era machine learning. Il sistema, sviluppato da IBM con Feng-hsiung Hsu, Murray Campbell e altri, usava la ricerca esaustiva: un albero di mosse esplorato con l'algoritmo alpha-beta, che scarta i rami inutili, a circa 200 milioni di posizioni al secondo grazie a chip dedicati. Una funzione di valutazione scritta con consulenti umani dava un punteggio alle posizioni, e un libro di aperture completava il sistema. È quindi un esempio di forza di calcolo e conoscenza codificata, più vicino ai sistemi esperti che ai metodi di apprendimento.",
    },
    {
      title: "Potenza di calcolo e legge di Moore",
      year: "1965–2010",
      text: "Il costo del calcolo cala di milioni di volte e rende fattibili modelli più grandi.",
      detail:
        "Nel 1965 Gordon Moore osservò che il numero di componenti per chip raddoppiava ogni anno; nel 1975 corresse il ritmo a circa due anni. Non è una legge fisica ma una tendenza dell'industria, sostenuta da investimenti. Tra il 1990 e il 2010 i processori passarono da centinaia di migliaia a centinaia di milioni di transistor. Memorie più capienti e dischi meno costosi permisero di tenere insieme grandi dataset. Alla fine del periodo le schede grafiche (GPU), nate per i videogiochi e ottime a fare molti calcoli in parallelo, furono usate per addestrare reti neurali: un passaggio decisivo per il decennio successivo.",
    },
    {
      title: "Internet, dati e ImageNet",
      year: "1991–2009",
      text: "Il Web fornisce testi e immagini; ImageNet li organizza per l'addestramento.",
      detail:
        "Il Web, proposto da Tim Berners-Lee nel 1989 e reso pubblico nel 1991, e le piattaforme che seguirono produssero testi, foto e tracce d'uso in quantità prima inimmaginabili. Gli algoritmi di ricerca e di raccomandazione si addestravano su questi dati. Nel 2009 un gruppo guidato da Fei-Fei Li presentò ImageNet: milioni di immagini raccolte dal Web e classificate da lavoratori umani secondo la gerarchia di parole di WordNet, in decine di migliaia di categorie. Dal 2010 la sfida annuale ILSVRC misurò quanto bene i programmi riconoscessero mille categorie di oggetti. Mostrò che, in certe condizioni, la quantità di dati etichettati conta quanto l'algoritmo.",
    },
    {
      title: "Il Netflix Prize",
      year: "2006–2009",
      text: "Un concorso da un milione di dollari per migliorare le raccomandazioni.",
      detail:
        "Nell'ottobre 2006 Netflix pubblicò circa cento milioni di valutazioni anonime di film e offrì un milione di dollari a chi avesse migliorato di almeno il 10% l'errore di previsione del proprio sistema, Cinematch. Parteciparono migliaia di squadre. Le tecniche vincenti combinavano decine di modelli diversi, tra cui la fattorizzazione di matrici, che descrive utenti e film con pochi numeri nascosti, come «quanto piacciono i film d'azione». Nel settembre 2009 vinse il gruppo BellKor's Pragmatic Chaos. Netflix usò solo in parte la soluzione completa, perché troppo complessa da mettere in produzione. Il concorso mostrò il valore delle gare aperte e dei metodi di insieme, e sollevò questioni di privacy sui dati anonimizzati.",
    },
  ],
  people: [
    { name: "Vladimir Vapnik", role: "Statistico", years: "1936–", text: "Sviluppò la teoria dell'apprendimento statistico e, con Corinna Cortes, le macchine a vettori di supporto." },
    { name: "Yann LeCun", role: "Ricercatore, Bell Labs", years: "1960–", text: "Autore di LeNet, la prima rete convoluzionale di successo, usata per la lettura di assegni." },
    { name: "Sepp Hochreiter e Jürgen Schmidhuber", role: "Informatici", text: "Inventori della LSTM (1997)." },
    { name: "Ross Quinlan", role: "Informatico australiano", text: "Creatore degli algoritmi ID3 e C4.5 per gli alberi di decisione." },
    { name: "Fei-Fei Li", role: "Informatica, Stanford", years: "1976–", text: "Guidò il progetto ImageNet (2009)." },
    { name: "IBM e il team di Deep Blue", role: "Azienda e gruppo di ricerca", text: "Feng-hsiung Hsu, Murray Campbell e colleghi costruirono la macchina che nel 1997 batté Kasparov." },
  ],
  images: [
    {
      src: "/images/eras/machine-learning-moore.jpg",
      alt: "Grafico della legge di Moore: numero di transistor per microprocessore dal 1970 al 2020, su scala logaritmica.",
      credit: "Max Roser, Hannah Ritchie (Our World in Data), CC BY 4.0, Wikimedia Commons",
    },
    {
      src: "/images/eras/machine-learning-deep-blue.jpg",
      alt: "Un armadio IBM RS/6000 SP di Deep Blue, il computer per gli scacchi, esposto in un museo.",
      credit: "James the photographer, CC BY 2.0, Wikimedia Commons",
      width: 400,
      height: 601,
    },
  ],
  schema: {
    title: "Come funziona una pipeline di machine learning",
    steps: [
      { label: "Dati", text: "Si raccolgono esempi, per esempio email già segnate come spam o non spam, e si dividono in dati di addestramento e di verifica." },
      { label: "Caratteristiche", text: "Ogni esempio è descritto da numeri: quante volte compaiono certe parole, la lunghezza del messaggio, il mittente." },
      { label: "Addestramento", text: "L'algoritmo (albero, SVM, Naive Bayes, rete) regola i propri parametri per sbagliare il meno possibile sugli esempi di addestramento." },
      { label: "Valutazione", text: "Si misura l'errore su dati mai visti. Se è molto più alto che in addestramento, il modello ha memorizzato invece di generalizzare." },
      { label: "Uso e aggiornamento", text: "Il modello classifica casi nuovi. Con nuovi dati si riaddestra, perché il mondo cambia, per esempio con nuovi tipi di spam." },
    ],
  },
  timeline: [
    { year: "1992", title: "TD-Gammon", text: "Un programma impara a giocare a backgammon giocando contro se stesso." },
    { year: "1995", title: "Support Vector Machine", text: "Cortes e Vapnik pubblicano l'algoritmo SVM." },
    { year: "1996", title: "Prima sfida Deep Blue–Kasparov", text: "Kasparov vince l'incontro 4–2, ma Deep Blue vince una partita." },
    { year: "1997", title: "Deep Blue batte Kasparov", text: "3,5–2,5 a New York. Nello stesso anno Hochreiter e Schmidhuber presentano la LSTM." },
    { year: "1998", title: "LeNet-5", text: "LeCun e colleghi pubblicano la rete per il riconoscimento di cifre scritte a mano." },
    { year: "2001", title: "Random forest", text: "Leo Breiman descrive le foreste casuali, insiemi di alberi di decisione." },
    { year: "2006", title: "Netflix Prize", text: "Inizia il concorso per migliorare le raccomandazioni di film." },
    { year: "2009", title: "ImageNet", text: "Viene presentato il dataset di milioni di immagini etichettate. Si conclude il Netflix Prize." },
  ],
  plain:
    "Negli anni Novanta e Duemila invece di scrivere le regole a mano si mostrano al computer molti esempi e si lascia che trovi da solo come distinguerli: per esempio, email di spam e non spam. Funziona perché ci sono più dati, da Internet, e computer più potenti. Il famoso Deep Blue che batte Kasparov, invece, non impara: cerca tra moltissime mosse e le valuta con regole scritte da persone.",
  related: [
    { href: "/laboratorio/classificatore/", label: "Laboratorio: classificatore che si addestra nel browser" },
    { href: "/storia/sistemi-esperti/", label: "Epoca precedente: sistemi esperti" },
    { href: "/storia/deep-learning/", label: "Epoca successiva: il deep learning" },
    { href: "/glossario/", label: "Glossario dei termini" },
  ],
};

export default machineLearning;
