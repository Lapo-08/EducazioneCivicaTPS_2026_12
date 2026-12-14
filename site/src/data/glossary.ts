import type { GlossaryTerm } from "./types";

/**
 * Glossario del sito, in ordine alfabetico (italiano).
 * Per aggiungere un termine: inseriscilo nella posizione alfabetica giusta,
 * usa uno `slug` kebab-case unico (diventa l'ancora /glossario/#slug)
 * e metti in `see` solo slug che esistono già in questo elenco.
 */
export const GLOSSARY: GlossaryTerm[] = [
  {
    term: "Addestramento",
    slug: "addestramento",
    definition:
      "La fase in cui un modello impara dai dati: gli si mostrano molti esempi e i suoi parametri vengono corretti poco alla volta per ridurre gli errori. In inglese si dice training. Per i modelli più grandi può durare settimane e richiedere migliaia di processori specializzati.",
    see: ["parametro", "funzione-di-perdita", "discesa-del-gradiente", "inferenza"],
  },
  {
    term: "Agente",
    slug: "agente",
    definition:
      "Un sistema di AI che non si limita a rispondere, ma compie azioni per raggiungere un obiettivo: cerca sul web, usa programmi, scrive file, controlla il risultato e decide il passo successivo. Gli agenti moderni sono costruiti attorno a un LLM che pianifica e usa strumenti esterni.",
    see: ["llm", "modello-di-ragionamento", "reinforcement-learning"],
  },
  {
    term: "AGI",
    slug: "agi",
    definition:
      "Artificial General Intelligence, intelligenza artificiale generale: un'ipotetica AI capace di imparare e svolgere qualsiasi compito intellettuale umano, non solo quelli per cui è stata costruita. Non esiste una definizione condivisa né un test accettato da tutti per dire quando sarà raggiunta.",
    see: ["intelligenza-artificiale", "test-di-turing"],
  },
  {
    term: "Algoritmo",
    slug: "algoritmo",
    definition:
      "Una sequenza finita di istruzioni precise per risolvere un problema, come una ricetta. Nel machine learning l'algoritmo è il procedimento con cui il modello impara dai dati; il risultato dell'apprendimento è il modello.",
    see: ["modello", "machine-learning"],
  },
  {
    term: "Allineamento",
    slug: "allineamento",
    definition:
      "L'insieme delle tecniche che servono a far sì che un'AI si comporti secondo le intenzioni e i valori delle persone: utile, onesta, senza causare danni. È sia un campo di ricerca sia una fase concreta dello sviluppo dei modelli, per esempio tramite RLHF.",
    see: ["rlhf", "fine-tuning", "bias"],
  },
  {
    term: "Allucinazione",
    slug: "allucinazione",
    definition:
      "Quando un modello linguistico produce un'informazione falsa con lo stesso tono sicuro di una vera: una citazione inventata, una data sbagliata, un libro che non esiste. Succede perché il modello genera testo plausibile, non consulta un archivio di fatti. Per questo le risposte importanti vanno verificate.",
    see: ["llm", "rag", "temperatura"],
  },
  {
    term: "Apprendimento non supervisionato",
    slug: "apprendimento-non-supervisionato",
    definition:
      "Un tipo di machine learning in cui i dati non hanno etichette: il modello deve trovare da solo strutture e somiglianze, per esempio raggruppando clienti con abitudini simili. È utile quando etichettare i dati costerebbe troppo.",
    see: ["clustering", "apprendimento-supervisionato", "machine-learning"],
  },
  {
    term: "Apprendimento supervisionato",
    slug: "apprendimento-supervisionato",
    definition:
      "Un tipo di machine learning in cui ogni esempio arriva con la risposta giusta (l'etichetta): «questa foto è un gatto», «questa email è spam». Il modello impara a collegare l'input alla risposta e poi la prevede su esempi nuovi. Classificazione e regressione sono i casi tipici.",
    see: ["etichetta", "classificazione", "regressione", "apprendimento-non-supervisionato"],
  },
  {
    term: "Attention",
    slug: "attention",
    definition:
      "Un meccanismo che permette a una rete neurale di decidere a quali parti dell'input dare più peso mentre elabora un elemento. Leggendo «la banca del fiume», per interpretare «banca» il modello presta più attenzione a «fiume». È il cuore dell'architettura Transformer.",
    see: ["self-attention", "transformer"],
  },
  {
    term: "Backpropagation",
    slug: "backpropagation",
    definition:
      "Retropropagazione dell'errore: il metodo con cui una rete neurale calcola quanto ogni peso ha contribuito all'errore finale, partendo dall'uscita e risalendo strato per strato verso l'ingresso. Fu reso popolare nel 1986 da Rumelhart, Hinton e Williams ed è ancora alla base dell'addestramento delle reti.",
    see: ["discesa-del-gradiente", "gradiente", "rete-neurale"],
  },
  {
    term: "Batch",
    slug: "batch",
    definition:
      "Un piccolo gruppo di esempi che il modello elabora insieme prima di aggiornare i propri pesi. Invece di correggersi dopo ogni singolo esempio o dopo tutto il dataset, si procede a lotti: è più rapido e sfrutta bene le GPU.",
    see: ["epoca", "discesa-del-gradiente", "gpu"],
  },
  {
    term: "Benchmark",
    slug: "benchmark",
    definition:
      "Una prova standard, con domande e risposte note, usata per misurare e confrontare i modelli: matematica, programmazione, comprensione di testi. I benchmark sono utili ma imperfetti: un modello può ottenere punteggi alti senza essere davvero migliore nell'uso reale, soprattutto se le domande sono finite nei dati di addestramento.",
    see: ["validazione", "overfitting"],
  },
  {
    term: "BERT",
    slug: "bert",
    definition:
      "Bidirectional Encoder Representations from Transformers, un modello presentato da Google nel 2018. Legge la frase in entrambe le direzioni ed è addestrato a indovinare parole nascoste: è bravo a capire il testo più che a generarlo. Ha migliorato molto la ricerca web e la classificazione di testi.",
    see: ["transformer", "encoder", "pre-training"],
  },
  {
    term: "Bias",
    slug: "bias",
    definition:
      "Una distorsione sistematica nei risultati di un modello. Spesso nasce dai dati: se un sistema per selezionare curriculum impara da assunzioni passate sbilanciate, tende a ripetere lo stesso squilibrio. Nelle reti neurali «bias» indica anche un numero aggiunto alla somma pesata di ogni neurone.",
    see: ["dataset", "allineamento", "neurone-artificiale"],
  },
  {
    term: "Catena di pensiero",
    slug: "catena-di-pensiero",
    definition:
      "In inglese chain of thought: il modello scrive i passaggi intermedi del ragionamento prima della risposta finale, come si fa risolvendo un problema su carta. Migliora i risultati in matematica e logica. I modelli di ragionamento lo fanno in modo sistematico.",
    see: ["modello-di-ragionamento", "prompt"],
  },
  {
    term: "Chatbot",
    slug: "chatbot",
    definition:
      "Un programma con cui si dialoga in linguaggio naturale. I primi, come ELIZA (1966), seguivano regole scritte a mano; quelli attuali, come ChatGPT, Claude o Gemini, sono basati su modelli linguistici di grandi dimensioni.",
    see: ["llm", "nlp"],
  },
  {
    term: "Classificazione",
    slug: "classificazione",
    definition:
      "Un compito in cui il modello deve assegnare ogni input a una categoria tra alcune possibili: spam o non spam, cane o gatto, tumore benigno o maligno. È uno dei problemi più comuni dell'apprendimento supervisionato.",
    see: ["apprendimento-supervisionato", "regressione", "etichetta"],
  },
  {
    term: "Clustering",
    slug: "clustering",
    definition:
      "Raggruppamento automatico di dati simili senza sapere in anticipo quali gruppi esistono. Un negozio online può usarlo per scoprire tipi di clienti con abitudini d'acquisto simili. È una tecnica di apprendimento non supervisionato.",
    see: ["apprendimento-non-supervisionato"],
  },
  {
    term: "CNN",
    slug: "cnn",
    definition:
      "Rete neurale convoluzionale: un tipo di rete pensato per le immagini. Fa scorrere piccoli filtri sull'immagine che riconoscono prima bordi e colori, poi forme e infine oggetti interi. Le CNN, come LeNet (1998) e AlexNet (2012), hanno dato il via al deep learning nella visione artificiale.",
    see: ["computer-vision", "deep-learning", "rete-neurale"],
  },
  {
    term: "Computer vision",
    slug: "computer-vision",
    definition:
      "Visione artificiale: il ramo dell'AI che insegna alle macchine a interpretare immagini e video, per esempio riconoscere volti, leggere targhe o individuare anomalie in una radiografia.",
    see: ["cnn", "multimodale"],
  },
  {
    term: "Context window",
    slug: "context-window",
    definition:
      "Finestra di contesto: la quantità massima di testo, misurata in token, che un modello linguistico può considerare in una volta, cioè la domanda, i documenti allegati e la conversazione fin lì. Ciò che sta fuori dalla finestra il modello non lo «vede». Nel 2026 molti modelli arrivano a circa un milione di token.",
    see: ["token", "llm", "rag"],
  },
  {
    term: "Dataset",
    slug: "dataset",
    definition:
      "Insieme di dati usato per addestrare o valutare un modello: immagini, testi, misure, ciascuno eventualmente con la sua etichetta. Qualità, quantità e varietà del dataset determinano gran parte della qualità del modello.",
    see: ["addestramento", "etichetta", "bias", "validazione"],
  },
  {
    term: "Decoder",
    slug: "decoder",
    definition:
      "La parte di un modello che genera l'uscita un pezzo alla volta. I modelli GPT sono Transformer «solo decoder»: leggono il testo precedente e producono il token successivo.",
    see: ["encoder", "transformer", "gpt"],
  },
  {
    term: "Deep Learning",
    slug: "deep-learning",
    definition:
      "Apprendimento profondo: machine learning fatto con reti neurali di molti strati. Ogni strato trasforma i dati in rappresentazioni sempre più astratte. Si è affermato dal 2012 grazie a grandi dataset e GPU, ed è alla base del riconoscimento di immagini e voce e degli LLM.",
    see: ["rete-neurale", "machine-learning", "cnn", "gpu"],
  },
  {
    term: "Deepfake",
    slug: "deepfake",
    definition:
      "Un video, un'immagine o un audio falsi ma realistici, creati con l'AI, in cui una persona sembra dire o fare cose che non ha mai detto o fatto. Possono servire per satira o cinema, ma anche per truffe e disinformazione.",
    see: ["gan", "diffusione"],
  },
  {
    term: "Diffusione",
    slug: "diffusione",
    definition:
      "I modelli di diffusione generano immagini (e anche audio e video) partendo da puro rumore casuale e togliendolo un passo alla volta, guidati dalla descrizione testuale. In addestramento imparano il processo inverso: come ripulire un'immagine a cui è stato aggiunto rumore. Stable Diffusion e DALL·E 2 usano questa tecnica.",
    see: ["gan", "multimodale", "deepfake"],
  },
  {
    term: "Discesa del gradiente",
    slug: "discesa-del-gradiente",
    definition:
      "Il metodo con cui si aggiustano i parametri di un modello per ridurre l'errore. Immagina di scendere da una collina nella nebbia: senti la pendenza sotto i piedi e fai un passo verso il basso, poi ripeti. La pendenza è il gradiente, la lunghezza del passo è il learning rate.",
    see: ["gradiente", "learning-rate", "funzione-di-perdita", "backpropagation"],
  },
  {
    term: "Distillazione",
    slug: "distillazione",
    definition:
      "Tecnica per creare un modello piccolo e veloce (lo «studente») che imita le risposte di un modello grande (il «maestro»). Lo studente perde un po' di qualità ma costa molto meno da usare.",
    see: ["quantizzazione", "parametro"],
  },
  {
    term: "Dropout",
    slug: "dropout",
    definition:
      "Una tecnica contro l'overfitting: durante l'addestramento si «spengono» a caso alcuni neuroni a ogni passaggio, così la rete non può fare affidamento su pochi neuroni specifici e impara rappresentazioni più robuste.",
    see: ["overfitting", "neurone-artificiale"],
  },
  {
    term: "Embedding",
    slug: "embedding",
    definition:
      "Una rappresentazione di una parola, di un token o di un'immagine come lista di numeri (un vettore). Gli embedding sono costruiti in modo che elementi dal significato simile abbiano vettori vicini: «gatto» è più vicino a «cane» che ad «automobile».",
    see: ["vettore", "token", "word2vec"],
  },
  {
    term: "Encoder",
    slug: "encoder",
    definition:
      "La parte di un modello che legge l'input e lo trasforma in una rappresentazione numerica ricca di significato. BERT è un Transformer «solo encoder»; il Transformer originale del 2017 aveva un encoder e un decoder.",
    see: ["decoder", "bert", "transformer"],
  },
  {
    term: "Epoca",
    slug: "epoca",
    definition:
      "Un passaggio completo del modello su tutto il dataset di addestramento. Spesso un modello viene addestrato per più epoche; troppe possono però portare all'overfitting.",
    see: ["batch", "overfitting", "addestramento"],
  },
  {
    term: "Etichetta",
    slug: "etichetta",
    definition:
      "La risposta corretta associata a un esempio nei dati di addestramento, in inglese label: «gatto» per una foto di gatto, il prezzo reale per una casa. Spesso le etichette vengono assegnate da persone, e il loro lavoro è una parte nascosta ma essenziale dell'AI.",
    see: ["apprendimento-supervisionato", "dataset"],
  },
  {
    term: "Feature",
    slug: "feature",
    definition:
      "Una caratteristica misurabile dei dati usata dal modello: per una casa possono essere metri quadri, piano, quartiere. Nel machine learning classico le feature erano scelte a mano; nel deep learning la rete impara da sola quali caratteristiche contano.",
    see: ["machine-learning", "deep-learning"],
  },
  {
    term: "Feed-forward",
    slug: "feed-forward",
    definition:
      "Una rete in cui l'informazione scorre in una sola direzione, dall'ingresso all'uscita, senza tornare indietro. In ogni blocco Transformer, dopo l'attention, c'è uno strato feed-forward che elabora ogni token separatamente.",
    see: ["transformer", "rete-neurale"],
  },
  {
    term: "Fine-tuning",
    slug: "fine-tuning",
    definition:
      "Rifinitura: si prende un modello già pre-addestrato e lo si addestra ancora su dati più specifici, per adattarlo a un compito (rispondere come assistente, scrivere codice, usare un linguaggio medico). Costa molto meno che addestrare da zero.",
    see: ["pre-training", "rlhf", "allineamento"],
  },
  {
    term: "Funzione di attivazione",
    slug: "funzione-di-attivazione",
    definition:
      "La funzione che ogni neurone artificiale applica alla somma pesata dei suoi ingressi per decidere quanto «attivarsi». Introduce la non linearità: senza di essa, una rete di molti strati equivarrebbe a un'unica operazione lineare. Esempi: ReLU, sigmoide, tangente iperbolica.",
    see: ["relu", "neurone-artificiale", "softmax"],
  },
  {
    term: "Funzione di perdita",
    slug: "funzione-di-perdita",
    definition:
      "In inglese loss function: un numero che misura quanto le previsioni del modello sono lontane da quelle corrette. L'addestramento consiste nel modificare i parametri per rendere questo numero il più piccolo possibile. Per gli LLM misura quanto il modello era «sorpreso» dal token vero.",
    see: ["discesa-del-gradiente", "addestramento"],
  },
  {
    term: "GAN",
    slug: "gan",
    definition:
      "Generative Adversarial Network, proposta da Ian Goodfellow nel 2014: due reti in competizione. Il generatore crea immagini false, il discriminatore cerca di distinguerle da quelle vere; sfidandosi, il generatore diventa sempre più bravo. Sono state la prima tecnica a produrre volti fotorealistici.",
    see: ["diffusione", "deepfake"],
  },
  {
    term: "GPT",
    slug: "gpt",
    definition:
      "Generative Pre-trained Transformer: la famiglia di modelli linguistici di OpenAI, dal primo GPT del 2018 fino alle versioni più recenti. Il nome riassume il metodo: un Transformer pre-addestrato su enormi quantità di testo per generare il token successivo.",
    see: ["transformer", "pre-training", "llm", "decoder"],
  },
  {
    term: "GPU",
    slug: "gpu",
    definition:
      "Graphics Processing Unit: un processore nato per la grafica dei videogiochi, capace di fare migliaia di calcoli semplici in parallelo. Si è rivelato perfetto per le moltiplicazioni tra matrici delle reti neurali ed è il motore hardware del deep learning.",
    see: ["tpu", "deep-learning"],
  },
  {
    term: "Gradiente",
    slug: "gradiente",
    definition:
      "Indica in quale direzione e quanto cambia l'errore se modifichi leggermente ogni parametro. È la «pendenza» che la discesa del gradiente segue per migliorare il modello.",
    see: ["discesa-del-gradiente", "backpropagation"],
  },
  {
    term: "Inferenza",
    slug: "inferenza",
    definition:
      "L'uso di un modello già addestrato per ottenere una risposta: quando scrivi una domanda a un chatbot, il modello fa inferenza. I parametri non cambiano più; si fanno solo i calcoli per produrre l'uscita.",
    see: ["addestramento", "token", "temperatura"],
  },
  {
    term: "Intelligenza artificiale",
    slug: "intelligenza-artificiale",
    definition:
      "Il campo dell'informatica che costruisce sistemi capaci di svolgere compiti che, fatti da una persona, richiederebbero intelligenza: capire il linguaggio, riconoscere immagini, prendere decisioni, imparare dall'esperienza. Il nome nasce alla conferenza di Dartmouth del 1956.",
    see: ["machine-learning", "agi", "sistema-esperto"],
  },
  {
    term: "Iperparametro",
    slug: "iperparametro",
    definition:
      "Una scelta fatta dalle persone prima dell'addestramento, che il modello non impara da solo: il numero di strati, la dimensione del batch, il learning rate, il numero di epoche. Si distinguono dai parametri, che invece sono appresi dai dati.",
    see: ["parametro", "learning-rate", "batch"],
  },
  {
    term: "Learning rate",
    slug: "learning-rate",
    definition:
      "Tasso di apprendimento: quanto è grande ogni passo di correzione durante la discesa del gradiente. Se è troppo grande il modello «salta» oltre la soluzione, se è troppo piccolo impara lentissimo.",
    see: ["discesa-del-gradiente", "iperparametro"],
  },
  {
    term: "LLM",
    slug: "llm",
    definition:
      "Large Language Model, modello linguistico di grandi dimensioni: una rete neurale, di solito un Transformer, con miliardi di parametri, addestrata su enormi quantità di testo a prevedere il token successivo. Da questo compito semplice emergono capacità come riassumere, tradurre, programmare e rispondere a domande.",
    see: ["transformer", "token", "pre-training", "gpt"],
  },
  {
    term: "LSTM",
    slug: "lstm",
    definition:
      "Long Short-Term Memory, proposta da Hochreiter e Schmidhuber nel 1997: un tipo di rete ricorrente con «porte» che decidono cosa ricordare e cosa dimenticare. Ha permesso di gestire sequenze lunghe ed è stata usata a lungo per traduzione e riconoscimento vocale, prima dei Transformer.",
    see: ["rnn", "transformer"],
  },
  {
    term: "Machine Learning",
    slug: "machine-learning",
    definition:
      "Apprendimento automatico: invece di scrivere a mano le regole, si fornisce al computer una grande quantità di esempi e un algoritmo che ricava da solo le regole dai dati. È l'approccio dominante nell'AI dagli anni Novanta.",
    see: ["deep-learning", "apprendimento-supervisionato", "reinforcement-learning"],
  },
  {
    term: "Mixture of Experts",
    slug: "mixture-of-experts",
    definition:
      "Miscela di esperti (MoE): un'architettura in cui il modello contiene molti sotto-reti specializzate, gli «esperti», e per ogni token ne attiva solo alcune. Così il modello può avere moltissimi parametri ma usarne solo una parte a ogni passo, risparmiando calcolo.",
    see: ["parametro", "transformer"],
  },
  {
    term: "Modello",
    slug: "modello",
    definition:
      "Il risultato dell'addestramento: un insieme di parametri e una struttura di calcolo che, ricevuto un input, produce un'uscita (una previsione, una categoria, un testo). Il modello è ciò che si usa; l'algoritmo è il modo in cui lo si è ottenuto.",
    see: ["algoritmo", "parametro", "inferenza"],
  },
  {
    term: "Modello di ragionamento",
    slug: "modello-di-ragionamento",
    definition:
      "Un LLM addestrato, spesso con reinforcement learning, a «pensare» più a lungo prima di rispondere, producendo una catena di passaggi intermedi. Funziona meglio su matematica, programmazione e problemi a più passi, ma è più lento e costoso. Il primo molto noto è stato o1 di OpenAI (2024).",
    see: ["catena-di-pensiero", "reinforcement-learning", "llm"],
  },
  {
    term: "Multimodale",
    slug: "multimodale",
    definition:
      "Un modello che lavora con più tipi di dati, o modalità: testo, immagini, audio, video. Un modello multimodale può, per esempio, descrivere una foto, rispondere a una domanda su un grafico o conversare a voce.",
    see: ["computer-vision", "llm", "embedding"],
  },
  {
    term: "Neurone artificiale",
    slug: "neurone-artificiale",
    definition:
      "L'unità di base di una rete neurale: riceve alcuni numeri, li moltiplica ciascuno per un peso, li somma, aggiunge un bias e applica una funzione di attivazione. È ispirato molto alla lontana al neurone biologico; il primo modello matematico è di McCulloch e Pitts (1943).",
    see: ["perceptron", "peso", "funzione-di-attivazione", "rete-neurale"],
  },
  {
    term: "NLP",
    slug: "nlp",
    definition:
      "Natural Language Processing, elaborazione del linguaggio naturale: il ramo dell'AI che si occupa di far capire e produrre ai computer il linguaggio umano. Comprende traduzione automatica, riassunti, analisi del sentimento, chatbot.",
    see: ["llm", "tokenizzazione", "chatbot"],
  },
  {
    term: "Open-weight",
    slug: "open-weight",
    definition:
      "Un modello di cui vengono pubblicati i pesi (i parametri addestrati), così chiunque può scaricarlo, eseguirlo sul proprio computer e modificarlo, nei limiti della licenza. Non sempre è «open source» in senso pieno: spesso i dati e il codice di addestramento restano privati.",
    see: ["peso", "parametro", "fine-tuning"],
  },
  {
    term: "Overfitting",
    slug: "overfitting",
    definition:
      "Sovradattamento: il modello impara a memoria i dati di addestramento, compresi i dettagli casuali, invece di coglierne le regole generali. Va benissimo sugli esempi già visti e male su quelli nuovi, come uno studente che ripete le risposte senza aver capito.",
    see: ["underfitting", "validazione", "dropout"],
  },
  {
    term: "Parametro",
    slug: "parametro",
    definition:
      "Un numero interno al modello che viene appreso durante l'addestramento, come i pesi e i bias di una rete neurale. Il numero di parametri indica la dimensione del modello: dai milioni delle prime reti alle centinaia di miliardi e oltre dei grandi LLM.",
    see: ["peso", "iperparametro", "llm"],
  },
  {
    term: "Perceptron",
    slug: "perceptron",
    definition:
      "Il primo neurone artificiale capace di imparare dagli esempi, ideato da Frank Rosenblatt nel 1958. Classifica gli input in due categorie regolando i suoi pesi quando sbaglia. Nel 1969 Minsky e Papert ne mostrarono i limiti (non sa risolvere problemi come lo XOR), contribuendo al primo «inverno» dell'AI.",
    see: ["neurone-artificiale", "rete-neurale"],
  },
  {
    term: "Peso",
    slug: "peso",
    definition:
      "Il numero che indica quanto conta un certo collegamento tra due neuroni. Un peso alto amplifica il segnale, uno vicino a zero lo ignora, uno negativo lo inverte. Addestrare una rete significa trovare i valori giusti per milioni o miliardi di pesi.",
    see: ["parametro", "neurone-artificiale", "open-weight"],
  },
  {
    term: "Pre-training",
    slug: "pre-training",
    definition:
      "Pre-addestramento: la prima e più costosa fase della creazione di un LLM, in cui il modello legge enormi quantità di testo (libri, siti web, codice) e impara a prevedere il token successivo. Ne esce un modello che conosce la lingua e molti fatti, ma non è ancora un buon assistente.",
    see: ["fine-tuning", "rlhf", "llm"],
  },
  {
    term: "Prompt",
    slug: "prompt",
    definition:
      "Il testo che si dà in ingresso a un modello generativo: una domanda, un'istruzione, un esempio, eventualmente dei documenti. La formulazione del prompt influenza molto la qualità della risposta.",
    see: ["prompt-engineering", "context-window", "zero-shot"],
  },
  {
    term: "Prompt engineering",
    slug: "prompt-engineering",
    definition:
      "L'insieme delle tecniche per scrivere prompt efficaci: dare il contesto, spiegare il formato atteso, mostrare esempi, chiedere di ragionare passo per passo. Con i modelli più recenti conta soprattutto essere chiari e completi.",
    see: ["prompt", "catena-di-pensiero", "zero-shot"],
  },
  {
    term: "Quantizzazione",
    slug: "quantizzazione",
    definition:
      "Ridurre la precisione dei numeri con cui sono salvati i parametri, per esempio da 16 a 4 bit. Il modello occupa molta meno memoria e gira più veloce, anche su un computer normale, con una piccola perdita di qualità.",
    see: ["parametro", "distillazione", "open-weight"],
  },
  {
    term: "RAG",
    slug: "rag",
    definition:
      "Retrieval-Augmented Generation, generazione aumentata dal recupero: prima di rispondere, il sistema cerca documenti pertinenti (in un archivio aziendale o sul web) e li inserisce nel prompt. Il modello risponde basandosi su quelle fonti, il che riduce le allucinazioni e permette di citare da dove viene l'informazione.",
    see: ["allucinazione", "embedding", "context-window"],
  },
  {
    term: "Regressione",
    slug: "regressione",
    definition:
      "Un compito in cui il modello deve prevedere un numero invece di una categoria: il prezzo di una casa, la temperatura di domani, il consumo di energia. È un caso tipico di apprendimento supervisionato.",
    see: ["classificazione", "apprendimento-supervisionato"],
  },
  {
    term: "Reinforcement Learning",
    slug: "reinforcement-learning",
    definition:
      "Apprendimento per rinforzo: un agente impara per tentativi, ricevendo una ricompensa quando fa bene e una penalità quando sbaglia, come si addestra un animale. È stato usato per AlphaGo (2016) e oggi per insegnare agli LLM a ragionare e a comportarsi come assistenti.",
    see: ["rlhf", "agente", "modello-di-ragionamento"],
  },
  {
    term: "ReLU",
    slug: "relu",
    definition:
      "Rectified Linear Unit: la funzione di attivazione più semplice e diffusa. Lascia passare i valori positivi così come sono e trasforma quelli negativi in zero. La sua semplicità ha reso molto più facile addestrare reti profonde.",
    see: ["funzione-di-attivazione", "deep-learning"],
  },
  {
    term: "Rete neurale",
    slug: "rete-neurale",
    definition:
      "Un modello fatto di tanti neuroni artificiali organizzati in strati collegati tra loro. Il segnale entra dallo strato di ingresso, viene trasformato dagli strati nascosti ed esce come risultato. La rete impara regolando i pesi dei collegamenti.",
    see: ["neurone-artificiale", "deep-learning", "backpropagation"],
  },
  {
    term: "RLHF",
    slug: "rlhf",
    definition:
      "Reinforcement Learning from Human Feedback: delle persone confrontano coppie di risposte del modello e indicano la migliore; da questi giudizi si addestra un «modello di ricompensa» che poi guida il modello linguistico verso risposte più utili e sicure. È stato decisivo per InstructGPT e ChatGPT (2022). La variante RLAIF usa giudizi prodotti da un'altra AI.",
    see: ["reinforcement-learning", "allineamento", "fine-tuning"],
  },
  {
    term: "RNN",
    slug: "rnn",
    definition:
      "Rete neurale ricorrente: una rete che legge una sequenza un elemento alla volta, conservando una «memoria» di ciò che ha visto prima. Adatta a testo e audio, ma lenta da addestrare e con poca memoria a lungo termine, problemi risolti in parte dalle LSTM e poi superati dai Transformer.",
    see: ["lstm", "transformer"],
  },
  {
    term: "Self-attention",
    slug: "self-attention",
    definition:
      "Auto-attenzione: ogni token della frase «guarda» tutti gli altri token della stessa frase e decide quanto ciascuno è rilevante per capire il proprio significato. Siccome tutte le parole vengono confrontate in parallelo, il calcolo sfrutta bene le GPU. È il meccanismo centrale del Transformer.",
    see: ["attention", "transformer", "token"],
  },
  {
    term: "Sistema esperto",
    slug: "sistema-esperto",
    definition:
      "Un programma degli anni Settanta e Ottanta che imita le decisioni di un esperto usando centinaia o migliaia di regole «se… allora…» scritte a mano, come MYCIN per le infezioni del sangue. Funzionava in ambiti ristretti, ma era costoso da aggiornare e fragile di fronte a casi imprevisti.",
    see: ["intelligenza-artificiale", "machine-learning"],
  },
  {
    term: "Softmax",
    slug: "softmax",
    definition:
      "Una funzione che trasforma una lista di punteggi qualsiasi in probabilità positive che sommano a 1. Negli LLM converte i punteggi di tutti i token possibili nella probabilità che ciascuno sia il successivo.",
    see: ["temperatura", "token", "funzione-di-attivazione"],
  },
  {
    term: "Temperatura",
    slug: "temperatura",
    definition:
      "Un'impostazione che regola quanto è casuale la scelta del token successivo. A temperatura bassa il modello sceglie quasi sempre il token più probabile (risposte prevedibili); a temperatura alta pesca più spesso anche quelli meno probabili (risposte più varie, ma anche più errori).",
    see: ["softmax", "inferenza", "allucinazione"],
  },
  {
    term: "Test di Turing",
    slug: "test-di-turing",
    definition:
      "Proposto da Alan Turing nel 1950 come «gioco dell'imitazione»: una persona conversa per iscritto con un umano e una macchina senza sapere chi è chi; se non riesce a distinguerli, la macchina supera il test. È un'idea storica importante, ma oggi non è considerato una misura sufficiente dell'intelligenza.",
    see: ["intelligenza-artificiale", "agi", "chatbot"],
  },
  {
    term: "Token",
    slug: "token",
    definition:
      "Il pezzo di testo su cui lavora un modello linguistico: può essere una parola intera, una parte di parola, un segno di punteggiatura o uno spazio. In italiano una parola corrisponde in media a poco più di un token. Lunghezza dei testi, limiti e costi dei modelli si misurano in token.",
    see: ["tokenizzazione", "embedding", "context-window"],
  },
  {
    term: "Tokenizzazione",
    slug: "tokenizzazione",
    definition:
      "Il primo passo dell'elaborazione del testo: spezzarlo in token e trasformare ciascuno in un numero, il suo indice nel vocabolario del modello. «Incredibile» potrebbe diventare «In» + «credi» + «bile». Ogni famiglia di modelli usa il proprio tokenizzatore.",
    see: ["token", "embedding", "nlp"],
  },
  {
    term: "TPU",
    slug: "tpu",
    definition:
      "Tensor Processing Unit: un chip progettato da Google apposta per i calcoli delle reti neurali, usato nei suoi data center dal 2015. Svolge un ruolo simile alle GPU, ma è specializzato su moltiplicazioni di matrici.",
    see: ["gpu", "deep-learning"],
  },
  {
    term: "Transformer",
    slug: "transformer",
    definition:
      "L'architettura di rete neurale presentata da Google nel 2017 con l'articolo «Attention Is All You Need». Elabora tutti i token di una frase in parallelo usando la self-attention, invece di leggerli uno alla volta. È la base di quasi tutti i modelli linguistici moderni, da BERT a GPT, Claude e Gemini.",
    see: ["self-attention", "attention", "llm", "feed-forward"],
  },
  {
    term: "Underfitting",
    slug: "underfitting",
    definition:
      "Sottoadattamento: il modello è troppo semplice o è stato addestrato troppo poco, e non riesce a cogliere nemmeno le regole presenti nei dati di addestramento. Sbaglia sia sugli esempi visti sia su quelli nuovi.",
    see: ["overfitting", "validazione"],
  },
  {
    term: "Validazione",
    slug: "validazione",
    definition:
      "Il controllo del modello su dati tenuti da parte, mai usati per l'addestramento, per capire se ha davvero imparato o solo memorizzato. Di solito il dataset si divide in tre parti: addestramento, validazione (per regolare le scelte) e test (per la verifica finale).",
    see: ["overfitting", "dataset", "benchmark"],
  },
  {
    term: "Vettore",
    slug: "vettore",
    definition:
      "Una lista ordinata di numeri, per esempio [0,2; −1,3; 0,7]. Si può immaginare come un punto in uno spazio con tante dimensioni quanti sono i numeri. Le reti neurali rappresentano parole, immagini e suoni come vettori, spesso con migliaia di dimensioni.",
    see: ["embedding", "word2vec"],
  },
  {
    term: "Word2vec",
    slug: "word2vec",
    definition:
      "Un metodo presentato da Google nel 2013 per calcolare embedding di parole a partire da grandi quantità di testo. Mostrò che le direzioni nello spazio dei vettori catturano relazioni di significato: «re» − «uomo» + «donna» dà un vettore vicino a «regina».",
    see: ["embedding", "vettore", "nlp"],
  },
  {
    term: "Zero-shot",
    slug: "zero-shot",
    definition:
      "Quando un modello svolge un compito senza aver ricevuto esempi nel prompt, solo l'istruzione. Se invece gli si mostrano alcuni esempi, si parla di few-shot. Il paper di GPT-3 (2020) mostrò che i modelli grandi imparano compiti nuovi anche solo da pochi esempi.",
    see: ["prompt", "prompt-engineering", "gpt"],
  },
];
