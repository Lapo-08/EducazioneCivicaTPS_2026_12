import type { Era } from "../types";
import { ERAS } from "../site";

const era: Era = {
  ...ERAS.find((e) => e.slug === "ai-generativa")!,
  intro:
    "Tra il 2020 e il 2023 i modelli generativi passano dai laboratori al grande pubblico. GPT-3 mostra che un modello molto grande può svolgere compiti nuovi a partire da pochi esempi nel testo, i modelli a diffusione producono immagini da una descrizione e ChatGPT, il 30 novembre 2022, porta un assistente conversazionale a milioni di persone. GPT-4, nel marzo 2023, chiude il periodo.",
  context: [
    "Nel 2020 la strada indicata dalle leggi di scala è chiara: modelli più grandi, più dati, più calcolo. OpenAI presenta GPT-3 con 175 miliardi di parametri, oltre cento volte GPT-2. Il modello non viene rilasciato ma offerto tramite un'API: chi vuole usarlo invia un testo e riceve la continuazione. Sviluppatori e aziende iniziano a costruire prodotti sopra modelli che non possiedono né addestrano.",
    "Parallelamente matura la generazione di immagini. Dopo le GAN, nel 2020 un articolo di Ho, Jain e Abbeel dimostra che i modelli a diffusione, un'idea del 2015, producono immagini di alta qualità. Nel 2021 OpenAI pubblica CLIP, che collega testi e immagini, e il primo DALL·E. Nel 2022 arrivano DALL·E 2, Midjourney e Stable Diffusion, quest'ultimo con i pesi del modello scaricabili da chiunque. Per la prima volta chiunque può ottenere un'immagine da una frase.",
    "Il passaggio al grande pubblico riguarda però il modo di usare i modelli. GPT-3 continua un testo, non obbedisce a istruzioni. Con InstructGPT (gennaio-marzo 2022) OpenAI addestra il modello con il feedback di valutatori umani, e ChatGPT, basato su un modello della famiglia GPT-3.5, viene aperto gratuitamente il 30 novembre 2022 come anteprima di ricerca. In cinque giorni supera il milione di utenti; a gennaio 2023 stime di analisti, riportate dalla stampa, indicano circa 100 milioni di utenti attivi al mese, tra le crescite più rapide per un servizio online.",
    "Nei mesi successivi le grandi aziende rispondono: Microsoft integra i modelli OpenAI in Bing, Google presenta Bard, Meta pubblica LLaMA per i ricercatori. Il 14 marzo 2023 esce GPT-4, che accetta anche immagini in ingresso. Emergono con la diffusione anche i problemi: risposte inventate con tono sicuro (le cosiddette allucinazioni), pregiudizi nei dati, cause legali sul diritto d'autore dei dati di addestramento, usi scorretti a scuola e nel lavoro.",
  ],
  innovations: [
    {
      title: "GPT-3 e l'apprendimento few-shot",
      year: "2020",
      text: "175 miliardi di parametri e la capacità di imparare un compito da pochi esempi scritti nel prompt.",
      detail:
        "GPT-3 (Brown e colleghi, OpenAI, 2020) è un Transformer decodificatore con 96 strati e 175 miliardi di parametri, addestrato su circa 300 miliardi di token provenienti da pagine web, libri e Wikipedia. La novità è l'apprendimento in contesto. Se nel prompt si scrivono due o tre esempi, per esempio coppie «parola inglese, traduzione francese», il modello continua lo schema per l'esempio successivo, senza modificare i propri pesi. Si chiama few-shot; con un solo esempio è one-shot, senza esempi zero-shot. Non è affidabile: sbaglia aritmetica e fatti, e dipende molto da come è scritto il prompt. Mostrò però che un modello grande, addestrato solo a prevedere la parola successiva, poteva svolgere compiti per cui non era stato addestrato.",
    },
    {
      title: "Codex e GitHub Copilot",
      year: "2021",
      text: "Un modello addestrato anche sul codice che completa programmi da una descrizione.",
      detail:
        "Codex è una versione di GPT-3 sottoposta a ulteriore addestramento su miliardi di righe di codice pubblico, soprattutto da GitHub. Descritto da Chen e colleghi (OpenAI, 2021), riceve un commento o l'inizio di una funzione e propone il resto del programma. Nel test HumanEval, che richiede di scrivere funzioni Python verificate da test automatici, il modello più grande risolveva circa il 28% dei problemi al primo tentativo e circa il 70% generando cento tentativi. GitHub Copilot, basato su Codex, è stato presentato in anteprima nel giugno 2021 come estensione dell'editor di codice ed è diventato disponibile a pagamento nel giugno 2022. Il codice proposto va controllato: può contenere errori e vulnerabilità.",
    },
    {
      title: "DALL·E e DALL·E 2",
      year: "2021–2022",
      text: "Da una descrizione scritta a un'immagine originale.",
      detail:
        "Il primo DALL·E (gennaio 2021) era un modello da 12 miliardi di parametri, derivato da GPT-3, che generava un'immagine come sequenza di piccoli blocchi, nello stesso modo in cui GPT genera parole. DALL·E 2 (aprile 2022) cambia metodo. Usa CLIP, un modello addestrato su centinaia di milioni di coppie immagine-didascalia per associare testi e immagini, e un modello a diffusione che produce l'immagine a partire dal significato del testo. Permette anche di modificare parti di un'immagine esistente. L'accesso fu limitato a una lista d'attesa fino al settembre 2022, con filtri su contenuti violenti e su volti di persone reali. Mostrò che descrivere a parole una scena inedita e ottenerla era diventato possibile.",
    },
    {
      title: "Midjourney",
      year: "2022",
      text: "Un servizio di generazione di immagini usato tramite chat, con uno stile riconoscibile.",
      detail:
        "Midjourney è un laboratorio indipendente fondato da David Holz, che ha aperto la beta pubblica nel luglio 2022. Si usa scrivendo i comandi in un server Discord: l'utente invia una descrizione e riceve quattro varianti tra cui scegliere. Il modello non è pubblico e i dettagli tecnici non sono stati dichiarati. Le versioni successive hanno migliorato la resa di mani, testo e luce. Nell'agosto 2022 un'opera creata con Midjourney, «Théâtre D'opéra Spatial» di Jason Allen, ha vinto un premio di categoria alla fiera statale del Colorado, e ha riaperto il dibattito su che cosa sia arte e chi sia l'autore di un'immagine generata. Nel 2023 lo US Copyright Office ha stabilito che le immagini generate dall'AI senza sufficiente intervento umano non sono protette.",
    },
    {
      title: "Stable Diffusion e la diffusione",
      year: "2022",
      text: "Un modello a diffusione i cui pesi si possono scaricare ed eseguire su un computer personale.",
      detail:
        "Un modello a diffusione impara a togliere rumore. In addestramento si prende un'immagine vera e si aggiunge rumore casuale a passi successivi fino a ottenere solo rumore; la rete impara a prevedere il rumore aggiunto a ogni passo, cioè a invertire il processo. In generazione si parte da rumore puro e, passo dopo passo, la rete lo trasforma in un'immagine, guidata dal testo. Stable Diffusion (Stability AI con CompVis, LMU Monaco, e Runway; 22 agosto 2022) esegue questo lavoro in uno spazio compresso, detto latente (Rombach e colleghi, 2022), quindi richiede molta meno memoria. Pesi e codice sono pubblici con una licenza che pone limiti d'uso (non è una licenza open source in senso stretto). Fu addestrato su un sottoinsieme di LAION-5B, e questo ha causato cause per violazione del diritto d'autore.",
    },
    {
      title: "InstructGPT e RLHF",
      year: "2022",
      text: "Il modello viene allineato alle istruzioni usando il giudizio di valutatori umani.",
      detail:
        "Un modello addestrato solo a prevedere testo non sa che deve rispondere a una richiesta: la può continuare con altre domande o con testo irrilevante. Il metodo di InstructGPT (Ouyang e colleghi, OpenAI, 2022) ha tre fasi. Prima, persone scrivono risposte esemplari e il modello viene addestrato a imitarle (fine-tuning supervisionato). Poi, persone ordinano più risposte del modello dalla migliore alla peggiore, e con questi giudizi si addestra un modello di ricompensa che stima quanto una risposta piaccia. Infine il modello viene ottimizzato per ottenere punteggi alti (apprendimento per rinforzo, algoritmo PPO). Questo si chiama RLHF, rinforzo con feedback umano. Nei test, i valutatori preferivano le risposte di InstructGPT da 1,3 miliardi di parametri a quelle di GPT-3 da 175 miliardi.",
    },
    {
      title: "ChatGPT",
      year: "2022",
      text: "Un assistente conversazionale gratuito basato su GPT-3.5 e RLHF.",
      detail:
        "ChatGPT è stato lanciato da OpenAI il 30 novembre 2022 come anteprima di ricerca gratuita. Si basa su un modello della famiglia GPT-3.5, addestrato con RLHF su conversazioni, e ha un'interfaccia semplice: una chat. Il sistema ricorda la conversazione perché i messaggi precedenti vengono reinseriti nel testo di ingresso, entro un limite di lunghezza. Oltre un milione di utenti in cinque giorni, secondo il capo di OpenAI Sam Altman; circa 100 milioni di utenti attivi mensili a gennaio 2023 secondo stime di analisti. Non c'era un'invenzione tecnica del tutto nuova, ma tecniche già note, rese semplici da usare. Scuole, aziende e legislatori hanno dovuto occuparsi di AI generativa a partire da quel momento.",
    },
    {
      title: "GPT-4, fine-tuning e limiti",
      year: "2023",
      text: "Un modello più capace e multimodale; restano allucinazioni e altri limiti.",
      detail:
        "GPT-4, presentato da OpenAI il 14 marzo 2023, accetta testo e immagini in ingresso e produce testo. OpenAI dichiarò risultati migliori nei test accademici e professionali, tra cui un punteggio tra il 10% migliore dei candidati all'esame di abilitazione forense statunitense (bar exam), ma non ha reso noti dimensioni, dati e dettagli dell'architettura. Un modello può poi essere adattato con fine-tuning: ulteriore addestramento su dati propri, per un compito o uno stile. Restano limiti importanti. Le allucinazioni sono risposte plausibili ma false, perché il modello genera testo probabile e non consulta fatti verificati. Contano anche la data limite dei dati di addestramento, i pregiudizi ereditati dai testi e la scarsa trasparenza. Le risposte su fatti importanti vanno verificate.",
    },
  ],
  people: [
    { name: "OpenAI", role: "Laboratorio e azienda, San Francisco", text: "Autore di GPT-3, Codex, DALL·E, InstructGPT, ChatGPT e GPT-4. Guidata da Sam Altman, con Ilya Sutskever come capo scienziato fino al 2024." },
    { name: "Sam Altman", role: "Amministratore delegato di OpenAI", years: "n. 1985", text: "Ha guidato la trasformazione di OpenAI in azienda con prodotti commerciali e la partnership con Microsoft." },
    { name: "Stability AI, CompVis e Runway", role: "Azienda e gruppi di ricerca", text: "Insieme hanno sviluppato Stable Diffusion; Robin Rombach e il gruppo CompVis (Università di Monaco) hanno ideato la diffusione latente." },
    { name: "David Holz", role: "Fondatore di Midjourney", text: "Guida il laboratorio indipendente dietro Midjourney, aperto alla beta pubblica nel luglio 2022." },
    { name: "Microsoft e GitHub", role: "Aziende", text: "Microsoft ha investito in OpenAI (1 miliardo di dollari nel 2019, ulteriori investimenti nel 2023) e con GitHub ha lanciato Copilot." },
    { name: "Dario Amodei e Anthropic", role: "Azienda di ricerca, fondata nel 2021", text: "Fondata da ex ricercatori di OpenAI; sviluppa Claude e ha pubblicato metodi di allineamento come Constitutional AI (2022)." },
  ],
  images: [
    {
      src: "/images/eras/ai-generativa-diffusione.jpg",
      alt: "Esempio di modello a diffusione: una sequenza di immagini in cui il rumore viene progressivamente rimosso fino a ottenere un'immagine nitida.",
      credit: "MrAlanKoh, CC BY-SA 4.0, Wikimedia Commons",
      width: 1400,
      height: 990,
    },
    {
      src: "/images/eras/ai-generativa-midjourney.jpg",
      alt: "«Théâtre D'opéra Spatial»: immagine generata con Midjourney che mostra una grande sala dalle tinte arancio con tre donne in lunghe vesti davanti a un'ampia apertura circolare luminosa.",
      credit: "Jason M. Allen (generata con Midjourney), pubblico dominio, Wikimedia Commons",
      width: 1400,
      height: 933,
    },
    {
      src: "/images/eras/ai-generativa-sutskever-altman.jpg",
      alt: "Ilya Sutskever e Sam Altman in un incontro all'Università di Tel Aviv.",
      credit: "Eladkarmel, CC BY-SA 4.0, Wikimedia Commons",
      width: 768,
      height: 1024,
    },
  ],
  schema: {
    title: "Come un modello a diffusione crea un'immagine",
    steps: [
      { label: "Testo", text: "La descrizione scritta viene convertita in numeri che ne rappresentano il significato." },
      { label: "Rumore", text: "Si parte da un'immagine fatta solo di rumore casuale, nello spazio compresso (latente)." },
      { label: "Rimozione del rumore", text: "A ogni passo la rete stima il rumore presente, guidata dal testo, e ne toglie una parte." },
      { label: "Ripetizione", text: "Il passaggio si ripete per decine di passi: dalla macchia informe emergono forme e dettagli." },
      { label: "Decodifica", text: "Un decodificatore trasforma la rappresentazione compressa nell'immagine finale a piena risoluzione." },
    ],
  },
  timeline: [
    { year: "2020", title: "GPT-3", text: "175 miliardi di parametri; l'API apre in beta a giugno." },
    { year: "2020", title: "Modelli a diffusione (DDPM)", text: "Ho, Jain e Abbeel mostrano immagini di alta qualità con la diffusione." },
    { year: "2021", title: "DALL·E e CLIP", text: "OpenAI presenta i modelli per collegare testo e immagini (gennaio)." },
    { year: "2021", title: "GitHub Copilot", text: "Anteprima basata su Codex a giugno; disponibilità generale a giugno 2022." },
    { year: "2022", title: "DALL·E 2 e InstructGPT", text: "Aprile: DALL·E 2; la ricerca su InstructGPT esce a gennaio-marzo." },
    { year: "2022", title: "Midjourney, beta pubblica", text: "Luglio: apertura a chiunque tramite Discord." },
    { year: "2022", title: "Stable Diffusion", text: "22 agosto: pesi del modello pubblici." },
    { year: "2022", title: "ChatGPT", text: "30 novembre: lancio gratuito; un milione di utenti in cinque giorni." },
    { year: "2023", title: "GPT-4", text: "14 marzo: modello multimodale che accetta testo e immagini." },
  ],
  plain:
    "I modelli generativi creano testi, immagini e codice che non esistevano, imparando dai dati le regolarità del linguaggio e delle immagini. ChatGPT ha mostrato a tutti che si può parlare con un'AI come in una chat, perché il modello è stato addestrato anche con il giudizio di persone sulle sue risposte. Può però sbagliare con tono sicuro: va verificato.",
  related: [
    { href: "/laboratorio/generazione-testo/", label: "Generazione di testo" },
    { href: "/come-funziona-llm/", label: "Come funziona un LLM" },
    { href: "/confronto-modelli/", label: "Confronto tra modelli" },
    { href: "/applicazioni/", label: "Applicazioni pratiche" },
    { href: "/glossario/", label: "Glossario" },
  ],
};

export default era;
