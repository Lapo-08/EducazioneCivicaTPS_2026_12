import type { Era } from "../types";
import { ERAS } from "../site";

const era: Era = {
  ...ERAS.find((e) => e.slug === "deep-learning")!,
  intro:
    "Tra il 2010 e il 2017 le reti neurali con molti strati, addestrate su grandi raccolte di dati con le schede grafiche (GPU), superano i metodi precedenti nel riconoscimento di immagini, voce e testo. Il punto di svolta pubblico è il 2012, quando AlexNet vince la gara ImageNet con un margine mai visto. Da lì il deep learning diventa l'approccio dominante dell'AI.",
  context: [
    "Le idee di base erano vecchie. Le reti neurali e l'algoritmo di retropropagazione risalgono agli anni Ottanta, e Yann LeCun usava già reti convoluzionali per leggere i codici postali scritti a mano negli anni Novanta. Per quasi vent'anni, però, i metodi come le macchine a vettori di supporto davano risultati migliori con meno calcolo. Le reti profonde erano difficili da addestrare e servivano più dati e più potenza di quanti ne fossero disponibili.",
    "Dopo il 2005 cambiano tre condizioni insieme. Primo, i dati: Internet e le fotocamere dei telefoni producono miliardi di immagini, e nel 2009 il gruppo di Fei-Fei Li presenta ImageNet, un database di milioni di immagini etichettate a mano. Secondo, il calcolo: nel 2007 NVIDIA rilascia CUDA, che permette di usare le GPU, nate per i videogiochi, per fare in parallelo le moltiplicazioni di matrici di cui le reti hanno bisogno. Terzo, alcuni trucchi tecnici (la funzione di attivazione ReLU, il dropout, una migliore inizializzazione dei pesi) rendono stabile l'addestramento.",
    "Nel settembre 2012 la rete AlexNet vince la gara ImageNet (ILSVRC) con un errore top-5 del 15,3%, contro il 26,2% del secondo classificato. La comunità della visione artificiale cambia rotta nel giro di pochi mesi. Le grandi aziende (Google, Facebook, Microsoft, Baidu) assumono ricercatori e comprano laboratori: DeepMind viene acquisita da Google nel 2014.",
    "Il metodo si estende presto ad altri campi. Nel linguaggio arrivano i vettori di parole, le reti ricorrenti con memoria (LSTM) e il meccanismo di attenzione. Nel gioco, AlphaGo batte un campione mondiale di Go nel 2016, un risultato che molti esperti stimavano ancora lontano di anni. Entro il 2017 le librerie open source come TensorFlow e PyTorch rendono questi strumenti accessibili a chiunque abbia un computer e dei dati. Resta il limite principale: queste reti sono potenti ma poco interpretabili e richiedono molti esempi etichettati.",
  ],
  innovations: [
    {
      title: "Reti profonde e GPU",
      year: "2007–2012",
      text: "Molti strati di neuroni artificiali, addestrati in parallelo sulle schede grafiche.",
      detail:
        "Una rete neurale profonda è una sequenza di molti strati: ognuno trasforma i numeri ricevuti dal precedente e li passa al successivo. I primi strati riconoscono elementi semplici, per esempio bordi, quelli successivi li combinano in forme e poi in oggetti. Addestrarla significa regolare milioni di pesi, e il calcolo si riduce a enormi moltiplicazioni di matrici. Le GPU hanno migliaia di piccoli processori che lavorano insieme su operazioni di questo tipo. Con CUDA (NVIDIA, 2007) diventano programmabili per usi generali. Un addestramento che su una CPU richiedeva settimane poteva così ridursi a pochi giorni, e questo ha reso praticabile la sperimentazione.",
    },
    {
      title: "AlexNet",
      year: "2012",
      text: "La rete di Krizhevsky, Sutskever e Hinton che vince ImageNet e apre l'era del deep learning.",
      detail:
        "AlexNet è una rete convoluzionale con otto strati con pesi (cinque convoluzionali e tre completamente connessi) e circa 60 milioni di parametri. L'hanno costruita Alex Krizhevsky, Ilya Sutskever e Geoffrey Hinton all'Università di Toronto. Fu addestrata per alcuni giorni su due GPU NVIDIA GTX 580. Usava la funzione ReLU, che accelera l'apprendimento, e il dropout, che spegne a caso alcuni neuroni durante l'addestramento per ridurre il sovradattamento ai dati. Alla gara ILSVRC 2012 ottenne un errore top-5 del 15,3%, contro il 26,2% del secondo. La gara ILSVRC, basata sul database ImageNet (oltre 14 milioni di immagini etichettate, 1000 categorie nella gara), misurava i progressi con un solo numero; tra il 2010 e il 2017 l'errore top-5 è sceso dal 28% a circa il 2,3%. Non era una teoria nuova: era una combinazione di tecniche note, dati abbondanti e calcolo su GPU, con un risultato misurabile.",
    },
    {
      title: "Reti convoluzionali (CNN) e ResNet",
      year: "1989–2015",
      text: "Reti pensate per le immagini; ResNet permette di addestrarne di molto profonde.",
      detail:
        "In una CNN piccoli filtri scorrono sull'immagine e cercano lo stesso schema (un bordo, un angolo) in ogni posizione. Poiché il filtro è lo stesso ovunque, servono pochi parametri e la rete riconosce un oggetto anche se si sposta. Dopo i filtri, uno strato di pooling riduce la risoluzione e tiene l'informazione più importante. Aggiungendo strati la rete però smetteva di migliorare e talvolta peggiorava. Nel 2015 il gruppo di Kaiming He (Microsoft Research) propone le connessioni residue: il segnale di un blocco viene sommato direttamente all'uscita del blocco, saltando gli strati intermedi. Così si addestrano reti da 152 strati. ResNet ottenne un errore top-5 del 3,57% a ILSVRC 2015.",
    },
    {
      title: "Vettori di parole e reti ricorrenti",
      year: "2013–2014",
      text: "Word2vec rappresenta le parole come numeri; LSTM e seq2seq elaborano sequenze e traducono.",
      detail:
        "Word2vec (Tomas Mikolov e colleghi, Google, 2013) assegna a ogni parola un vettore di qualche centinaio di numeri, addestrato prevedendo le parole vicine in un testo. Parole usate in contesti simili finiscono in punti vicini dello spazio. Per elaborare frasi intere si usavano reti ricorrenti (RNN), che leggono una parola alla volta mantenendo uno stato interno. La variante LSTM, ideata da Hochreiter e Schmidhuber nel 1997, gestisce meglio le dipendenze a lunga distanza. Nel 2014 il modello sequence-to-sequence (Sutskever, Vinyals e Le; Cho e colleghi) unisce due reti: un codificatore legge la frase in ingresso, un decodificatore genera quella in uscita, per esempio la traduzione.",
    },
    {
      title: "Il meccanismo di attenzione",
      year: "2014",
      text: "Bahdanau, Cho e Bengio permettono al decodificatore di guardare le parti rilevanti della frase.",
      detail:
        "Nel modello seq2seq la frase in ingresso doveva essere compressa in un solo vettore di dimensione fissa, e con frasi lunghe la qualità peggiorava. Dzmitry Bahdanau, Kyunghyun Cho e Yoshua Bengio propongono nel 2014 di non comprimere tutto. Mentre produce ogni parola della traduzione, il decodificatore calcola un peso per ciascuna parola della frase originale e le combina in base a quanto sono utili in quel momento. È una media pesata, con pesi che la rete impara. Il meccanismo migliorò la traduzione automatica e mostrava anche quali parole la rete stava guardando. Tre anni dopo sarà il cuore del Transformer.",
    },
    {
      title: "AlphaGo e la mossa 37",
      year: "2016",
      text: "DeepMind batte Lee Sedol a Go combinando reti profonde, apprendimento per rinforzo e ricerca.",
      detail:
        "Il Go ha troppe posizioni possibili per essere risolto con la forza bruta, come si era fatto per gli scacchi. AlphaGo (DeepMind) usa due reti: una propone le mosse promettenti, l'altra stima chi è in vantaggio. Le reti furono addestrate prima su partite di giocatori esperti e poi facendo giocare il programma contro sé stesso (apprendimento per rinforzo). Una ricerca ad albero, detta Monte Carlo, le combina durante la partita. A Seul, nel marzo 2016, AlphaGo vinse 4 a 1 contro Lee Sedol. Nella seconda partita la mossa 37 sorprese i commentatori: secondo le stime del programma un giocatore umano l'avrebbe scelta con probabilità di circa una su diecimila. Lee Sedol vinse la quarta partita con la sua mossa 78.",
    },
    {
      title: "Reti generative avversarie (GAN)",
      year: "2014",
      text: "Due reti in competizione: una crea immagini, l'altra cerca di scoprire quali sono false.",
      detail:
        "Ian Goodfellow e colleghi (Università di Montréal) presentano le GAN nel 2014. Il generatore parte da numeri casuali e produce un'immagine. Il discriminatore riceve immagini vere e immagini prodotte dal generatore e deve dire quali sono false. Il discriminatore impara a distinguerle meglio, e il generatore impara a ingannarlo, perché riceve come segnale di errore proprio la valutazione dell'avversario. Alla fine il generatore produce immagini simili a quelle dei dati di addestramento, per esempio volti realistici. Le GAN sono state il primo grande metodo generativo del deep learning, ma l'addestramento è instabile. Dal 2021 sono state in gran parte sostituite dai modelli a diffusione.",
    },
    {
      title: "TensorFlow e PyTorch",
      year: "2015–2017",
      text: "Librerie open source che rendono la costruzione delle reti accessibile a chiunque.",
      detail:
        "Scrivere una rete da zero richiede di programmare a mano anche il calcolo dei gradienti, cioè di quanto cambiare ogni peso. Le librerie di deep learning lo fanno in automatico (differenziazione automatica) e portano il calcolo sulle GPU. Google Brain rilascia TensorFlow come software libero nel novembre 2015. Facebook AI Research presenta PyTorch nel 2016, con un'interfaccia più vicina al normale Python e grafi di calcolo costruiti mentre il programma gira. Nel giro di pochi anni PyTorch diventa lo strumento più usato nella ricerca. Con queste librerie uno studente può addestrare una rete che dieci anni prima richiedeva un gruppo di specialisti.",
    },
  ],
  people: [
    { name: "Geoffrey Hinton", role: "Informatico, Università di Toronto e Google", years: "n. 1947", text: "Sostenitore delle reti neurali nei decenni in cui erano marginali; coautore di AlexNet e della retropropagazione. Premio Turing 2018 con LeCun e Bengio, Nobel per la Fisica 2024 con John Hopfield." },
    { name: "Yann LeCun", role: "Informatico, Bell Labs, NYU, Meta", years: "n. 1960", text: "Ha sviluppato le reti convoluzionali (LeNet) per leggere cifre scritte a mano. Premio Turing 2018." },
    { name: "Yoshua Bengio", role: "Informatico, Università di Montréal", years: "n. 1964", text: "Ricerche su modelli del linguaggio neurali e sull'attenzione. Premio Turing 2018." },
    { name: "Fei-Fei Li", role: "Informatica, Stanford", years: "n. 1976", text: "Ha guidato la creazione di ImageNet, il database che ha reso possibile la gara ILSVRC." },
    { name: "Alex Krizhevsky e Ilya Sutskever", role: "Dottorandi di Hinton a Toronto", text: "Hanno costruito e addestrato AlexNet su due GPU. Sutskever ha poi contribuito a seq2seq e cofondato OpenAI nel 2015." },
    { name: "DeepMind", role: "Laboratorio di ricerca, acquisito da Google nel 2014", text: "Fondato nel 2010 da Demis Hassabis, Shane Legg e Mustafa Suleyman; autore di AlphaGo." },
  ],
  images: [
    {
      src: "/images/eras/deep-learning-cnn.jpg",
      alt: "Schema di una rete neurale convoluzionale: immagine in ingresso, strati di convoluzione e pooling, strato completamente connesso e classificazione in uscita.",
      credit: "Aphex34, CC BY-SA 4.0, Wikimedia Commons",
      width: 1040,
      height: 320,
    },
    {
      src: "/images/eras/deep-learning-alphago.jpg",
      alt: "Diagramma di una partita di Go: la quarta partita tra Lee Sedol (nero) e AlphaGo (bianco), con le mosse numerate sul goban.",
      credit: "Wesalius, CC BY-SA 4.0, Wikimedia Commons",
      width: 568,
      height: 625,
    },
    {
      src: "/images/eras/deep-learning-hinton.jpg",
      alt: "Ritratto di Geoffrey Hinton, fotografato nel 2024.",
      credit: "Arthur Petron, CC BY-SA 4.0, Wikimedia Commons",
      width: 1070,
      height: 1074,
    },
    {
      src: "/images/eras/deep-learning-resnet.jpg",
      alt: "Schema di un blocco residuo: l'ingresso passa attraverso due strati e viene sommato all'ingresso stesso tramite una scorciatoia.",
      credit: "Zhang, Lipton, Li, Smola (Dive into Deep Learning), CC BY-SA 4.0, Wikimedia Commons",
      width: 546,
      height: 346,
    },
  ],
  schema: {
    title: "Come una CNN riconosce un'immagine",
    steps: [
      { label: "Immagine", text: "La foto è una griglia di numeri: un valore di luminosità per ogni pixel e per ogni canale di colore." },
      { label: "Convoluzione", text: "Piccoli filtri scorrono sull'immagine e segnalano dove compare uno schema, come un bordo o una macchia." },
      { label: "Pooling", text: "Si riduce la risoluzione tenendo i valori più forti, così la rete tollera piccoli spostamenti." },
      { label: "Strati successivi", text: "Ripetendo i passaggi, i filtri passano da bordi a texture, parti di oggetti e oggetti interi." },
      { label: "Classificazione", text: "Uno strato finale trasforma i valori in probabilità per ogni categoria; vince la più alta." },
    ],
  },
  timeline: [
    { year: "2007", title: "CUDA", text: "NVIDIA rende le GPU programmabili per il calcolo generale." },
    { year: "2009", title: "ImageNet", text: "Il gruppo di Fei-Fei Li presenta il database di immagini etichettate." },
    { year: "2012", title: "AlexNet vince ILSVRC", text: "Errore top-5 del 15,3% contro il 26,2% del secondo classificato." },
    { year: "2013", title: "Word2vec", text: "Google pubblica un metodo efficiente per ottenere vettori di parole." },
    { year: "2014", title: "GAN, seq2seq e attenzione", text: "Tre idee decisive pubblicate nello stesso anno; Google acquisisce DeepMind." },
    { year: "2015", title: "ResNet e TensorFlow", text: "Reti da 152 strati; Google rende TensorFlow software libero." },
    { year: "2016", title: "AlphaGo batte Lee Sedol", text: "Vittoria per 4 a 1 a Seul, con la celebre mossa 37." },
    { year: "2016", title: "PyTorch", text: "Facebook AI Research presenta la libreria che diventerà la più usata in ricerca." },
    { year: "2017", title: "Fine di ILSVRC", text: "Gli errori top-5 dei migliori sistemi sono ormai attorno al 2,3%." },
    { year: "2018", title: "Premio Turing", text: "Hinton, LeCun e Bengio ricevono il premio (annunciato nel marzo 2019)." },
  ],
  plain:
    "Una rete profonda è una catena di molti strati che trasformano i dati un po' alla volta, dai dettagli semplici ai concetti complessi. Dopo il 2010 funziona bene perché ci sono moltissimi esempi e schede grafiche abbastanza veloci per addestrarla. Impara da sola quali caratteristiche contano, invece di ricevere regole scritte da una persona.",
  related: [
    { href: "/laboratorio/rete-neurale/", label: "Simulatore di rete neurale" },
    { href: "/applicazioni/", label: "Applicazioni pratiche" },
    { href: "/glossario/", label: "Glossario" },
  ],
};

export default era;
