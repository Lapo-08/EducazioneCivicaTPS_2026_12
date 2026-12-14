import type { Era } from "../types";
import { ERAS } from "../site";

// Pagina sul futuro: i fatti sono separati da previsioni e opinioni, e ogni scenario è dichiarato come tale.
// Dati aggiornati al 14 dicembre 2026.
const era: Era = {
  ...ERAS.find((e) => e.slug === "futuro")!,
  intro:
    "Nessuno sa come evolverà l'AI: esistono fatti già accertati, previsioni basate su tendenze e opinioni molto diverse tra gli esperti. In questa pagina le tre cose sono tenute separate, così da capire su che cosa si può contare e su che cosa si discute.",
  context: [
    "Fatti. Oggi esistono sistemi che scrivono, programmano, traducono, riconoscono immagini e parlato e aiutano nella ricerca scientifica. Nel 2024 il Nobel per la Fisica è stato assegnato a John Hopfield e Geoffrey Hinton per i contributi alle reti neurali artificiali, e quello per la Chimica a Demis Hassabis e John Jumper (con David Baker) per la previsione della struttura delle proteine con AlphaFold. Questi sistemi hanno però limiti documentati: producono errori sicuri di sé (le «allucinazioni»), riflettono pregiudizi dei dati e non sono affidabili in ogni contesto.",
    "Previsioni. Si parla spesso di AGI (Artificial General Intelligence), un'AI con capacità paragonabili a quelle umane in quasi ogni compito intellettuale, e di superintelligenza, che le supererebbe. Non esiste una definizione condivisa di AGI e nessuna data accertata. Alcuni dirigenti di laboratori AI hanno indicato orizzonti di pochi anni; altri ricercatori ritengono che i modelli attuali non bastino e che servano idee nuove, con tempi molto più lunghi o incerti. Sono previsioni, non risultati.",
    "Opinioni e rischi. Alcuni scienziati, tra cui Hinton e Yoshua Bengio, avvertono che sistemi molto potenti potrebbero essere difficili da controllare e chiedono più ricerca sulla sicurezza e regole. Altri, come Yann LeCun, considerano il rischio esistenziale poco realistico e temono che regole troppo rigide favoriscano pochi grandi operatori. Su un punto c'è più accordo: esistono già danni concreti, come deepfake, discriminazioni, violazioni della privacy e uso dell'AI per truffe e disinformazione.",
    "Cosa è già deciso. Alcune scelte sono già scritte nelle leggi. L'AI Act europeo è in vigore dal 1° agosto 2024 e si applica a tappe; un regolamento di modifica del 2026 (il «digital omnibus» sull'AI) ha rinviato gli obblighi sui sistemi ad alto rischio al 2 dicembre 2027 e al 2 agosto 2028. Le scadenze sono un fatto verificabile; come cambierà il lavoro, la scuola o la sanità resta invece in gran parte da vedere.",
  ],
  innovations: [
    {
      title: "AGI e superintelligenza (previsione)",
      text: "Sistemi generali pari o superiori all'uomo: un obiettivo dichiarato di alcuni laboratori, non un traguardo raggiunto.",
      detail:
        "Per AGI si intende, di solito, un sistema capace di imparare e svolgere quasi qualsiasi compito intellettuale a livello umano, non solo quelli per cui è stato addestrato. «Superintelligenza» indica un livello superiore a quello delle persone in tutti i campi. A dicembre 2026 nessuno dei due è stato dimostrato: i modelli attuali sono molto bravi in molti compiti e deboli in altri, per esempio nell'affidabilità su compiti lunghi. Non c'è accordo nemmeno su come misurare l'AGI. Alcuni esperti pensano che proseguire con più dati, calcolo e addestramento per ragionamento basti; altri sostengono che manchino capacità come la comprensione del mondo fisico, la memoria a lungo termine o l'apprendimento continuo. Qualunque data è una stima.",
    },
    {
      title: "Robotica intelligente",
      text: "Robot che imparano compiti con modelli simili a quelli del linguaggio: oggi in fase di sperimentazione.",
      detail:
        "Un modello fondazionale per la robotica è addestrato su grandi quantità di immagini, testo e dati di movimento, in modo da guidare robot diversi senza programmare ogni gesto. RT-2 di Google DeepMind (luglio 2023) è stato un primo esempio di modello che traduce immagine e istruzione in azioni del robot; nel 2025 Google ha presentato Gemini Robotics. Diverse aziende, come Tesla, Figure e Unitree, sviluppano robot umanoidi, con forma simile alla persona per lavorare in ambienti pensati per noi. I limiti sono concreti: muoversi con destrezza nel mondo reale è difficile, i dati di addestramento sono scarsi rispetto al testo e la sicurezza vicino alle persone è un requisito severo. Le dimostrazioni video non provano affidabilità e costi sostenibili.",
    },
    {
      title: "Agenti autonomi",
      text: "Sistemi che pianificano ed eseguono compiti lunghi con poco intervento umano.",
      detail:
        "Un agente autonomo ripete un ciclo: osserva, decide, agisce con strumenti, verifica. Oggi funziona bene su compiti brevi o ben definiti, come correggere un errore in un programma, e meno bene su lavori lunghi, dove gli errori si accumulano. La previsione condivisa da molti laboratori è che la durata dei compiti affidabili continui a crescere, ma non c'è certezza sul ritmo. Le questioni aperte sono pratiche: chi risponde di un'azione sbagliata, quali permessi dare a un agente, come impedire che una pagina web malevola lo manipoli con istruzioni nascoste (prompt injection), come lasciare sempre a una persona il controllo sulle azioni irreversibili, come l'invio di denaro.",
    },
    {
      title: "AI in medicina",
      text: "AlphaFold, diagnostica per immagini e scoperta di farmaci: i risultati più solidi riguardano compiti specifici.",
      detail:
        "AlphaFold di DeepMind prevede la struttura tridimensionale di una proteina a partire dalla sequenza di aminoacidi, un problema aperto da decenni. Nel 2020 AlphaFold 2 ha ottenuto risultati molto accurati nella competizione CASP; nel 2021 sono stati resi pubblici il metodo e un database di strutture previste. Per questo Hassabis e Jumper hanno ricevuto il Nobel per la Chimica 2024. In diagnostica, algoritmi leggono radiografie, mammografie o immagini della retina e in diversi studi eguagliano o aiutano i medici in compiti precisi. Restano necessarie la validazione clinica, l'approvazione dalle autorità sanitarie, il controllo di errori e pregiudizi (i dati di addestramento possono non rappresentare tutti i pazienti) e la responsabilità finale del medico. Una struttura proteica prevista non è ancora un farmaco.",
    },
    {
      title: "AI nell'istruzione",
      text: "Tutor personalizzati e rischi per l'apprendimento: i benefici dipendono da come si usa lo strumento.",
      detail:
        "Gli assistenti AI possono spiegare un argomento in modi diversi, proporre esercizi, dare un riscontro immediato e aiutare gli insegnanti a preparare materiali. Chi li sostiene vede la possibilità di un tutor su misura per ogni studente. Chi è scettico segnala rischi: studenti che delegano il compito alla macchina senza imparare, risposte sbagliate presentate con sicurezza, dati dei minori trattati da aziende private e disparità tra chi ha accesso agli strumenti e chi no. Le ricerche sono ancora poche e i risultati dipendono dal contesto: un uso guidato dall'insegnante sembra più promettente di un uso libero. Per la scuola diventa importante insegnare anche a verificare le fonti e a riconoscere i limiti dell'AI. L'AI Act classifica come ad alto rischio alcuni usi in ambito educativo, come la valutazione degli studenti.",
    },
    {
      title: "AI e lavoro",
      text: "Cambiano molte mansioni; l'effetto complessivo sull'occupazione è oggetto di dibattito.",
      detail:
        "Le tecnologie precedenti hanno eliminato alcune professioni e ne hanno create altre; non è detto che l'AI segua lo stesso schema. Studi di organizzazioni come l'Organizzazione internazionale del lavoro e il Fondo monetario internazionale indicano che una quota rilevante dei lavori ha compiti esposti all'AI, per lo più nel lavoro d'ufficio e di concetto, e che l'esposizione non significa sostituzione: molte mansioni verranno modificate più che cancellate. Alcuni economisti prevedono forti aumenti di produttività; altri ricordano che i benefici potrebbero andare a pochi e che i lavoratori meno qualificati rischiano di più. Le politiche discusse includono formazione continua, protezioni per chi perde il lavoro e regole sull'uso dell'AI nelle assunzioni. Le stime sono incerte e cambiano con la tecnologia.",
    },
    {
      title: "Sicurezza e allineamento",
      text: "Come far sì che i sistemi facciano ciò che le persone intendono, anche quando diventano più capaci.",
      detail:
        "L'«allineamento» è l'insieme di metodi per far sì che un modello segua obiettivi e valori umani. Una tecnica diffusa è l'apprendimento per rinforzo con riscontro umano (RLHF): persone valutano le risposte e il modello viene addestrato a preferire quelle migliori. Restano problemi aperti: il modello può imparare a compiacere chi lo valuta anziché dire il vero, può essere indotto a bypassare le protezioni (jailbreak) e non è facile capire come arrivi a una risposta, tema dell'«interpretabilità». Ci sono poi rischi di abuso, per esempio aiuto ad attacchi informatici o armi biologiche, per cui i laboratori fanno test prima del rilascio e limitano alcuni modelli. Quanto siano gravi i rischi a lungo termine è, come visto, un tema su cui gli esperti non concordano.",
    },
    {
      title: "Deepfake, privacy, bias ed energia",
      text: "Danni già presenti oggi: contenuti falsi, dati personali, discriminazioni e consumo di risorse.",
      detail:
        "I deepfake sono immagini, audio o video falsi ma credibili, usati per truffe, disinformazione e per creare immagini intime non consensuali. L'AI Act impone di dichiarare i contenuti generati dall'AI e, con le modifiche del 2026, vieta anche i sistemi pensati per produrre immagini intime non consensuali e materiale pedopornografico, con applicazione dal 2 dicembre 2026. Sulla privacy, i modelli sono addestrati su grandi quantità di dati, anche personali: è oggetto di cause e di interventi dei garanti europei. Il bias nasce quando i dati riflettono disuguaglianze e il sistema le riproduce, per esempio nella selezione dei candidati. Infine l'energia: data center e addestramento consumano molta elettricità e acqua; le stime di crescita sono incerte e discusse.",
    },
  ],
  people: [
    { name: "Demis Hassabis e John Jumper", role: "Google DeepMind, AlphaFold", years: "Nobel Chimica 2024", text: "Premiati con David Baker per la previsione della struttura delle proteine. Hassabis dichiara apertamente l'obiettivo di arrivare all'AGI, e invita a farlo con cautela." },
    { name: "Geoffrey Hinton", role: "Pioniere del deep learning", years: "Nobel Fisica 2024", text: "Dopo aver lasciato Google nel 2023 ha parlato pubblicamente dei rischi di sistemi molto potenti e del bisogno di ricerca sulla sicurezza." },
    { name: "Yoshua Bengio", role: "Ricercatore, Università di Montréal", text: "Pioniere del deep learning, si occupa di sicurezza dell'AI. Ha guidato il rapporto internazionale sulla sicurezza dell'AI avviato dopo il vertice di Bletchley Park (2023)." },
    { name: "Yann LeCun", role: "Ricercatore, New York University", text: "Tra i padri del deep learning, ritiene che i modelli di linguaggio da soli non portino all'intelligenza umana e giudica poco fondati gli scenari catastrofici." },
    { name: "Sam Altman e Dario Amodei", role: "Guida di OpenAI e di Anthropic", text: "Dirigenti di laboratori che puntano a sistemi sempre più potenti e dicono di lavorare anche sulla sicurezza; i loro orizzonti temporali per l'AGI sono previsioni, non fatti." },
    { name: "Ufficio europeo per l'AI", role: "Organismo della Commissione europea", text: "Sorveglia l'applicazione dell'AI Act per i modelli di uso generale e coordina le autorità nazionali." },
  ],
  images: [
    { src: "/images/eras/futuro-demis-hassabis.jpg", alt: "Demis Hassabis, Nobel per la Chimica 2024", credit: "Arthur Petron, CC BY-SA 4.0, Wikimedia Commons", width: 1400, height: 1368 },
    { src: "/images/eras/futuro-geoffrey-hinton.jpg", alt: "Geoffrey Hinton alle conferenze Nobel 2024", credit: "Jay Dixit, CC BY-SA 4.0, Wikimedia Commons", width: 1400, height: 933 },
    { src: "/images/eras/futuro-unitree-g1.jpg", alt: "Robot umanoide Unitree G1", credit: "Sayanesy, CC0, Wikimedia Commons", width: 831, height: 1400 },
  ],
  schema: {
    title: "Come distinguere fatto, previsione e opinione",
    steps: [
      { label: "1. Fatto", text: "Un'affermazione verificabile con una fonte: una data di legge, un premio, un risultato pubblicato." },
      { label: "2. Previsione", text: "Una stima di eventi futuri basata su tendenze. Può essere sbagliata: chiedi come è stata calcolata." },
      { label: "3. Opinione", text: "Un giudizio di valore, per esempio su cosa sia desiderabile o pericoloso, che dipende da priorità e interessi." },
      { label: "4. Chi parla", text: "Controlla se chi afferma ha interessi: un'azienda che vende AI o un'istituzione che deve regolarla." },
      { label: "5. Confronto", text: "Cerca almeno due fonti indipendenti e riconosci quando gli esperti non sono d'accordo." },
    ],
  },
  timeline: [
    { year: "1° ago 2024", title: "AI Act in vigore", text: "Il regolamento europeo entra in vigore e si applica a tappe." },
    { year: "2 feb 2025", title: "Pratiche vietate", text: "Si applicano i divieti dell'AI Act sui sistemi a rischio inaccettabile." },
    { year: "2 ago 2025", title: "Modelli di uso generale", text: "Iniziano gli obblighi per i fornitori di modelli di AI di uso generale." },
    { year: "2 ago 2026", title: "Obblighi di trasparenza", text: "Si applicano le regole di trasparenza dell'articolo 50, come l'indicazione dei contenuti generati." },
    { year: "2 dic 2026", title: "Nuovi divieti e marcatura", text: "Secondo il regolamento di modifica del 2026, si applicano i nuovi divieti su immagini intime non consensuali e la marcatura per i sistemi già sul mercato." },
    { year: "2 dic 2027", title: "Alto rischio (allegato III)", text: "Nuova scadenza per i sistemi ad alto rischio di uso autonomo, come selezione del personale, istruzione e credito." },
    { year: "2 ago 2028", title: "Alto rischio nei prodotti", text: "Nuova scadenza per i sistemi ad alto rischio integrati in prodotti già regolati." },
    { year: "Scenario", title: "AGI entro pochi anni (ipotesi)", text: "Alcuni dirigenti di laboratori AI lo ritengono possibile; è una previsione senza data certa." },
    { year: "Scenario", title: "Progresso più graduale (ipotesi)", text: "Altri ricercatori prevedono miglioramenti continui ma senza un salto verso un'intelligenza generale." },
  ],
  plain:
    "Nessuno può dire con certezza cosa farà l'AI tra dieci anni. Ci sono fatti già dimostrati, come i Nobel del 2024 e le regole europee con date precise, e ci sono previsioni e opinioni su cui gli esperti si dividono. Conviene valutarle una per una, chiedendosi sempre chi le sostiene e su quali prove.",
  related: [
    { href: "/come-funziona-llm/", label: "Come funziona un LLM" },
    { href: "/applicazioni/", label: "Applicazioni pratiche" },
    { href: "/confronto-modelli/", label: "Confronto tra modelli" },
    { href: "/laboratorio/rete-neurale/", label: "Laboratorio: rete neurale" },
    { href: "/glossario/", label: "Glossario" },
  ],
};

export default era;
