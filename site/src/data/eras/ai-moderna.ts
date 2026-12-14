import type { Era } from "../types";
import { ERAS } from "../site";

// Fatti aggiornati al 14 dicembre 2026. Nomi e date dei modelli recenti cambiano in fretta:
// per le versioni più nuove consulta sempre i siti ufficiali dei produttori.
const era: Era = {
  ...ERAS.find((e) => e.slug === "ai-moderna")!,
  intro:
    "Dopo ChatGPT i modelli di linguaggio diventano più capaci, leggono anche immagini, audio e video e imparano a usare strumenti esterni. Dal 2024 compaiono i modelli che «ragionano» prima di rispondere, e gli agenti che portano a termine compiti in più passaggi. Intanto l'Unione europea approva il primo regolamento generale sull'AI.",
  context: [
    "Il 14 marzo 2023 OpenAI presenta GPT-4, un modello che accetta testo e immagini e supera molti esami professionali. Lo stesso giorno Anthropic lancia la prima versione di Claude. Google risponde con Gemini 1.0 (6 dicembre 2023), progettato fin dall'inizio per lavorare su testo, immagini, audio e video. Dal 2023 la gara riguarda tre cose: la qualità delle risposte, la lunghezza del testo che il modello riesce a considerare e il costo di utilizzo.",
    "Accanto ai modelli commerciali, accessibili solo tramite servizio online, cresce l'offerta di modelli «open-weight»: i parametri sono scaricabili e si possono far girare su proprio hardware. Meta pubblica Llama 2 il 18 luglio 2023, la francese Mistral AI i suoi primi modelli nel settembre 2023, la cinese Alibaba la famiglia Qwen (Qwen3, 28 aprile 2025, con licenza Apache 2.0). Il 20 gennaio 2025 DeepSeek rilascia R1, un modello di ragionamento con pesi aperti, che mostra come anche laboratori fuori dagli Stati Uniti possano arrivare ai livelli dei leader. «Open-weight» non significa «open source» in senso pieno: i dati di addestramento di solito non sono pubblici e alcune licenze (come quella di Llama) hanno restrizioni.",
    "Dal 12 settembre 2024, con o1-preview di OpenAI, diventa centrale un'idea nuova: invece di aumentare solo le dimensioni del modello, gli si concede più calcolo al momento della risposta, in modo che produca una lunga «catena di pensiero» interna prima di rispondere. Seguono i modelli di ragionamento di Google, Anthropic, DeepSeek, Alibaba e altri. Nello stesso periodo i modelli iniziano a usare strumenti (ricerca web, codice, programmi sul computer) e nascono gli «agenti», cioè sistemi che ripetono il ciclo osserva-decidi-agisci per completare un compito.",
    "Il ritmo di rilascio resta molto alto: a dicembre 2026 i principali laboratori pubblicano nuove versioni ogni pochi mesi, con nomi e numerazioni che cambiano (GPT-6 per OpenAI, Gemini 4 per Google, la serie 5 per Claude). Per questo i confronti sulle prestazioni invecchiano rapidamente e vanno letti con prudenza: molti risultati di benchmark sono dichiarati dagli stessi produttori. Sul piano normativo, l'AI Act europeo è in vigore dal 1° agosto 2024 e si applica a tappe; nel 2026 un regolamento di modifica ha rinviato gli obblighi sui sistemi ad alto rischio.",
  ],
  innovations: [
    {
      title: "Modelli multimodali",
      year: "2023–oggi",
      text: "Un solo modello elabora testo, immagini, audio e video.",
      detail:
        "I primi modelli di linguaggio leggevano solo testo. Un modello multimodale trasforma anche immagini, suoni e fotogrammi in sequenze di numeri (token) e li elabora insieme alle parole con la stessa architettura Transformer. Così può descrivere una foto, leggere un grafico, trascrivere una riunione o rispondere a voce. GPT-4 (14 marzo 2023) accettava immagini in ingresso; Gemini 1.0 (6 dicembre 2023) è stato presentato come multimodale fin dall'addestramento, invece di unire in seguito moduli separati. Il vantaggio è che il modello collega informazioni di tipo diverso, per esempio una domanda scritta e uno schema disegnato a mano. Il limite è che può sbagliare a leggere dettagli piccoli o ambigui, e va sempre controllato.",
    },
    {
      title: "Modelli di ragionamento",
      year: "2024",
      text: "Il modello «pensa» a lungo prima di rispondere, usando una catena di pensiero interna.",
      detail:
        "La «catena di pensiero» (chain of thought) è una serie di passaggi intermedi scritti dal modello prima della risposta finale, come i calcoli che uno studente scrive in brutta. Già nel 2022 si era visto che chiederla nel prompt migliora i risultati in matematica e logica. Con o1 (anteprima il 12 settembre 2024, versione completa il 5 dicembre 2024) OpenAI ha addestrato il modello con apprendimento per rinforzo a produrre catene utili: i passaggi che portano a risposte corrette vengono premiati. Il risultato è che la qualità cresce se si lascia al modello più tempo e calcolo in fase d'uso («test-time compute»). Il prezzo è maggiore lentezza e costo per risposta. Il testo dei ragionamenti interni non sempre corrisponde a ciò che il modello ha davvero «fatto» e non è una garanzia di correttezza.",
    },
    {
      title: "DeepSeek-R1 e i modelli open-weight",
      year: "2025",
      text: "Il 20 gennaio 2025 un laboratorio cinese pubblica con pesi aperti un modello di ragionamento competitivo.",
      detail:
        "DeepSeek, azienda cinese, ha rilasciato R1 il 20 gennaio 2025 con licenza MIT sui pesi del modello, accompagnandolo con una descrizione tecnica dell'addestramento basato su apprendimento per rinforzo. Poiché i pesi sono scaricabili, università e aziende possono eseguirlo su macchine proprie, studiarlo e adattarlo senza inviare dati a un servizio esterno. Nello stesso filone si collocano Llama (Meta), Mistral e Qwen (Alibaba). L'episodio ha attirato attenzione per i costi dichiarati, più bassi di quelli dei concorrenti, ma queste cifre non sono verificabili in modo indipendente. Dopo R1 DeepSeek ha pubblicato altre versioni (V3.2 il 1° dicembre 2025; V4 in anteprima il 24 aprile 2026). I modelli aperti riducono la dipendenza da pochi fornitori, ma pongono anche questioni di sicurezza, perché le protezioni si possono rimuovere.",
    },
    {
      title: "Uso di strumenti e agenti",
      year: "2023–oggi",
      text: "Il modello chiama programmi esterni (ricerca, calcolo, file) e li usa per completare compiti in più passaggi.",
      detail:
        "Un modello di linguaggio da solo produce testo. Con l'«uso di strumenti» (tool use) il testo prodotto può essere una richiesta strutturata, per esempio «cerca questa pagina» o «esegui questo codice»; il programma che circonda il modello la esegue e restituisce il risultato, che il modello legge per decidere il passo successivo. Ripetendo il ciclo si ottiene un agente. Nel novembre 2024 Anthropic ha pubblicato il Model Context Protocol (MCP), uno standard aperto per collegare i modelli a strumenti e dati, poi adottato anche da altri produttori. Gli agenti sono utili per compiti lunghi ma fanno più errori man mano che i passaggi aumentano, e possono compiere azioni reali: per questo si lasciano spesso richieste di conferma all'utente e permessi limitati.",
    },
    {
      title: "Computer use e agenti per programmare",
      year: "2024–oggi",
      text: "Modelli che usano un computer come una persona o scrivono ed eseguono codice su interi progetti.",
      detail:
        "Il 22 ottobre 2024 Anthropic ha introdotto in versione beta pubblica il «computer use»: il modello riceve immagini dello schermo e risponde con azioni come spostare il cursore, cliccare o digitare. Consente di usare anche programmi senza interfaccia per macchine. Più diffusi sono gli agenti per programmare: strumenti come Claude Code (presentato nel febbraio 2025 e reso disponibile a tutti nel maggio 2025), Codex di OpenAI o gli assistenti integrati negli editor leggono un progetto, modificano più file, eseguono i test e correggono gli errori in cicli successivi. Il lavoro resta soggetto a revisione umana: il codice generato può contenere errori o vulnerabilità e chi lo accetta ne è responsabile.",
    },
    {
      title: "Generazione di video e audio",
      year: "2024–oggi",
      text: "Dal testo a clip video e parlato realistici, con vantaggi creativi e rischi di abuso.",
      detail:
        "I modelli di generazione video usano in genere la diffusione: partono da rumore casuale e lo trasformano passo dopo passo in una sequenza di immagini coerenti nel tempo, guidati dal testo. OpenAI ha mostrato Sora il 15 febbraio 2024 e lo ha reso pubblico il 9 dicembre 2024; Google ha presentato Veo nel maggio 2024 e con Veo 3 (maggio 2025) ha aggiunto audio sincronizzato, come dialoghi ed effetti. Il campo è però instabile: OpenAI ha annunciato a marzo 2026 la chiusura di Sora, spenta come app il 26 aprile 2026 e come API il 24 settembre 2026. Gli stessi strumenti rendono facili i deepfake, per cui cresce l'attenzione a marchi di riconoscimento e obblighi di trasparenza.",
    },
    {
      title: "Modelli recenti e finestre di contesto lunghe",
      year: "2025–2026",
      text: "Modelli sempre più capaci, anche in compiti scientifici e di programmazione, e con più testo in memoria.",
      detail:
        "La «finestra di contesto» è la quantità di testo che il modello può considerare insieme, misurata in token. Dalle poche migliaia dei primi modelli si è passati a centinaia di migliaia o a milioni di token: un libro intero, o un grande progetto di codice, in una sola richiesta. Nel 2025 e 2026 le versioni si sono susseguite: GPT-5 (7 agosto 2025), Gemini 3 Pro (18 novembre 2025), Claude Opus 4.5 (24 novembre 2025), fino ai modelli di fine 2026. Molte novità riguardano l'efficienza: architetture «mixture of experts», in cui per ogni token si attiva solo una parte dei parametri, e versioni piccole che girano su telefoni e portatili. Contesti lunghi non garantiscono che il modello usi bene ogni parte del testo.",
    },
    {
      title: "AI Act, il regolamento europeo",
      year: "2024–2028",
      text: "Prima legge generale sull'AI: regole in proporzione al rischio, applicate a tappe.",
      detail:
        "L'AI Act (Regolamento UE 2024/1689) è entrato in vigore il 1° agosto 2024. Classifica i sistemi per livello di rischio: alcune pratiche sono vietate (dal 2 febbraio 2025), come certi usi di riconoscimento biometrico e la manipolazione dannosa; i sistemi ad alto rischio, per esempio in selezione del personale, istruzione o credito, devono rispettare requisiti di documentazione, qualità dei dati e supervisione umana; altri sistemi hanno solo obblighi di trasparenza, come dichiarare che un contenuto è generato da AI. Per i modelli di uso generale gli obblighi valgono dal 2 agosto 2025. Un regolamento di modifica del 2026 (il «digital omnibus» sull'AI) ha spostato gli obblighi per i sistemi ad alto rischio al 2 dicembre 2027 (casi dell'allegato III) e al 2 agosto 2028 (sistemi integrati in prodotti regolati). Le sanzioni arrivano a milioni di euro o a una percentuale del fatturato.",
    },
  ],
  people: [
    { name: "OpenAI", role: "Laboratorio di ricerca e azienda (ChatGPT, GPT, o1, Sora)", years: "dal 2015", text: "Ha lanciato GPT-4 (marzo 2023) e il primo modello di ragionamento commerciale, o1 (2024). Guidata da Sam Altman, ha cambiato nome e struttura societaria più volte." },
    { name: "Anthropic", role: "Laboratorio di ricerca e azienda (Claude)", years: "dal 2021", text: "Fondata da ex ricercatori di OpenAI, tra cui Dario e Daniela Amodei. Ha introdotto il computer use (2024), il protocollo MCP e Claude Code; punta su sicurezza e interpretabilità dei modelli." },
    { name: "Google DeepMind", role: "Laboratorio di ricerca (Gemini, Veo, AlphaFold)", years: "dal 2023 con questo nome", text: "Nasce dall'unione di DeepMind e Google Brain nell'aprile 2023, sotto la guida di Demis Hassabis. Sviluppa la famiglia Gemini e i modelli Veo per il video." },
    { name: "Meta AI e Mistral AI", role: "Laboratori con modelli a pesi aperti", years: "dal 2023", text: "Meta ha diffuso Llama (2023–2025). Mistral AI, società francese, ha pubblicato modelli aperti compatti ed efficienti, ed è un riferimento dell'AI europea." },
    { name: "DeepSeek e Alibaba (Qwen)", role: "Laboratori cinesi con modelli a pesi aperti", years: "2023–oggi", text: "DeepSeek ha reso aperto un modello di ragionamento con R1 (gennaio 2025); Alibaba ha rilasciato numerose versioni di Qwen, molte con licenza Apache 2.0." },
    { name: "Demis Hassabis e John Jumper", role: "Ricercatori di Google DeepMind", years: "Nobel per la Chimica 2024", text: "Hanno guidato lo sviluppo di AlphaFold, che prevede la struttura 3D delle proteine. Per questo hanno condiviso il Nobel per la Chimica 2024 con David Baker." },
  ],
  images: [
    { src: "/images/eras/ai-moderna-data-center.jpg", alt: "Corridoio di un data center con file di armadi per server", credit: "DOE/National Renewable Energy Laboratory (NREL), pubblico dominio, Wikimedia Commons", width: 1400, height: 906 },
    { src: "/images/eras/ai-moderna-dario-amodei.jpg", alt: "Dario Amodei, cofondatore e amministratore delegato di Anthropic, nel 2023", credit: "UK Prime Minister, CC BY 2.0, Wikimedia Commons", width: 875, height: 1400 },
  ],
  schema: {
    title: "Il ciclo di un agente AI",
    steps: [
      { label: "1. Obiettivo", text: "L'utente descrive il compito, per esempio «correggi questo errore nel programma»." },
      { label: "2. Pianificazione", text: "Il modello ragiona sul compito e decide il prossimo passo, spesso con una catena di pensiero." },
      { label: "3. Azione", text: "Il modello richiede l'uso di uno strumento: leggere un file, cercare sul web, eseguire codice." },
      { label: "4. Osservazione", text: "Il sistema esegue lo strumento e restituisce il risultato al modello, per esempio un messaggio di errore." },
      { label: "5. Verifica", text: "Il modello valuta se l'obiettivo è raggiunto: se no ripete dal passo 2; se sì, riferisce all'utente, che controlla il risultato." },
    ],
  },
  timeline: [
    { year: "14 mar 2023", title: "GPT-4 e primo Claude", text: "OpenAI presenta GPT-4, con ingresso di testo e immagini; Anthropic lancia la prima versione di Claude." },
    { year: "18 lug 2023", title: "Llama 2", text: "Meta pubblica Llama 2 con pesi scaricabili e licenza che consente molti usi commerciali." },
    { year: "6 dic 2023", title: "Gemini 1.0", text: "Google presenta la famiglia di modelli multimodali Gemini." },
    { year: "12 set 2024", title: "OpenAI o1-preview", text: "Primo modello di ragionamento a larga diffusione, basato su catena di pensiero." },
    { year: "22 ott 2024", title: "Computer use", text: "Anthropic introduce in beta pubblica un modello che usa il computer guardando lo schermo." },
    { year: "20 gen 2025", title: "DeepSeek-R1", text: "Modello di ragionamento a pesi aperti dal laboratorio cinese DeepSeek." },
    { year: "2 ago 2025", title: "AI Act: modelli di uso generale", text: "Iniziano gli obblighi per i fornitori di modelli di AI di uso generale." },
    { year: "7 ago 2025", title: "GPT-5", text: "OpenAI rilascia GPT-5; seguono Gemini 3 Pro (18 novembre 2025) e Claude Opus 4.5 (24 novembre 2025)." },
    { year: "2026", title: "Rinvio degli obblighi ad alto rischio", text: "Il regolamento (UE) 2026/1744 sposta le scadenze al 2 dicembre 2027 e al 2 agosto 2028." },
    { year: "dic 2026", title: "Stato attuale", text: "A dicembre 2026 sono recenti, tra gli altri, GPT-6 (da settembre), Gemini 4 (da fine settembre) e Claude Opus 5.5 (22 settembre) e Fable 5.2 (9 novembre)." },
  ],
  plain:
    "Dal 2023 i programmi di AI non si limitano più a scrivere testo: guardano immagini, ascoltano, usano altri programmi e, nei modelli di ragionamento, «pensano» a lungo prima di rispondere. Sono utili ma sbagliano ancora, quindi il risultato va controllato da una persona. Le regole, come l'AI Act europeo, cercano di dare limiti chiari in base al rischio.",
  related: [
    { href: "/come-funziona-llm/", label: "Come funziona un LLM" },
    { href: "/laboratorio/generazione-testo/", label: "Laboratorio: generazione di testo" },
    { href: "/laboratorio/attention/", label: "Laboratorio: Transformer e attention" },
    { href: "/confronto-modelli/", label: "Confronto tra modelli" },
    { href: "/applicazioni/", label: "Applicazioni pratiche" },
    { href: "/glossario/", label: "Glossario" },
  ],
};

export default era;
