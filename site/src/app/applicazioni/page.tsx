import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { SectorExplorer, type Sector } from "@/components/pages/SectorExplorer";

export const metadata: Metadata = {
  title: "Applicazioni pratiche",
  description:
    "Come si usa davvero l'intelligenza artificiale in medicina, scuola, industria, finanza, trasporti, agricoltura, arte, scienza e pubblica amministrazione: esempi reali, benefici e rischi.",
};

const SECTORS: Sector[] = [
  {
    id: "medicina",
    name: "Medicina",
    summary: "Lettura di immagini diagnostiche, screening, supporto alle decisioni cliniche.",
    examples: [
      { title: "Diagnosi della retinopatia diabetica", text: "Nel 2018 la FDA statunitense ha autorizzato IDx-DR, il primo sistema di AI che analizza foto della retina e dà un esito senza bisogno che un medico interpreti l'immagine." },
      { title: "Screening del tumore al seno", text: "Lo studio svedese MASAI (The Lancet Oncology, 2023), su oltre 80.000 donne, ha mostrato che l'AI affiancata ai radiologi individua circa il 20% di tumori in più e riduce di quasi la metà il carico di lettura delle mammografie." },
    ],
    benefits: ["Diagnosi più rapide e screening su più persone.", "Supporto dove mancano specialisti.", "Meno lavoro ripetitivo per medici e radiologi."],
    risks: [
      "Pregiudizi nei dati: uno studio su Science (2019) ha mostrato che un algoritmo usato negli ospedali USA sottostimava i bisogni dei pazienti neri.",
      "Errori difficili da spiegare e responsabilità poco chiare.",
      "Privacy dei dati sanitari.",
    ],
  },
  {
    id: "istruzione",
    name: "Istruzione",
    summary: "Tutor personalizzati, esercizi adattivi, supporto agli insegnanti.",
    examples: [
      { title: "Tutor basati su LLM", text: "Nel 2023 Khan Academy ha lanciato Khanmigo, un tutor basato su GPT-4 pensato per guidare lo studente con domande invece di dare subito la soluzione." },
      { title: "Lingue straniere", text: "Duolingo Max (2023) usa GPT-4 per spiegare gli errori e far fare conversazioni simulate nella lingua che si studia." },
    ],
    benefits: ["Spiegazioni al ritmo di ciascuno, a qualsiasi ora.", "Più tempo per gli insegnanti da dedicare alle persone.", "Strumenti di accessibilità: sintesi vocale, trascrizioni, semplificazione dei testi."],
    risks: [
      "Copiare senza imparare: delegare il ragionamento indebolisce l'apprendimento.",
      "I rilevatori di testi scritti dall'AI non sono affidabili: OpenAI ha ritirato il suo nel 2023 per la bassa accuratezza.",
      "L'AI Act europeo considera ad alto rischio i sistemi che valutano gli studenti.",
    ],
  },
  {
    id: "industria",
    name: "Industria e manifattura",
    summary: "Manutenzione predittiva, controllo qualità con visione artificiale, ottimizzazione dei consumi.",
    examples: [
      { title: "Controllo qualità e manutenzione", text: "Telecamere e modelli di visione artificiale individuano difetti sui prodotti in linea; sensori su motori e macchinari segnalano un guasto prima che avvenga, riducendo i fermi di produzione." },
      { title: "Raffreddamento dei data center", text: "Nel 2016 Google DeepMind ha annunciato che un sistema di machine learning aveva ridotto fino al 40% l'energia usata per raffreddare i data center di Google." },
      { title: "Assistenti per la programmazione industriale", text: "Siemens e Microsoft hanno presentato nel 2023 l'Industrial Copilot, un assistente generativo che aiuta a scrivere il codice per i controllori delle macchine." },
    ],
    benefits: ["Meno sprechi ed energia.", "Meno fermi macchina e incidenti.", "Lavori pericolosi o ripetitivi affidati alle macchine."],
    risks: ["Trasformazione di molte mansioni e necessità di riqualificazione.", "Dipendenza da pochi fornitori tecnologici.", "Sicurezza informatica degli impianti connessi."],
  },
  {
    id: "finanza",
    name: "Finanza",
    summary: "Antifrode, valutazione del credito, assistenti per consulenti e clienti.",
    examples: [
      { title: "Rilevamento delle frodi", text: "I circuiti di pagamento come Visa e Mastercard analizzano ogni transazione con modelli di machine learning che stimano in tempo reale il rischio di frode e possono bloccare un pagamento sospetto." },
      { title: "Assistenti per i consulenti", text: "Nel 2023 Morgan Stanley ha messo a disposizione dei consulenti finanziari un assistente basato su GPT-4 che risponde consultando l'archivio di documenti interni della banca." },
    ],
    benefits: ["Frodi bloccate prima che il cliente se ne accorga.", "Risposte più rapide ai clienti.", "Analisi di grandi quantità di documenti."],
    risks: [
      "Decisioni sul credito opache o discriminatorie: l'AI Act classifica la valutazione del merito creditizio come uso ad alto rischio.",
      "Errori che si propagano velocemente quando molti usano modelli simili.",
      "Truffe più credibili con voci e testi generati.",
    ],
  },
  {
    id: "trasporti",
    name: "Trasporti",
    summary: "Guida autonoma, navigazione, previsione del traffico, logistica.",
    examples: [
      { title: "Taxi senza conducente", text: "Waymo offre corse completamente senza conducente al pubblico dal 2020 nell'area di Phoenix e in seguito in altre città statunitensi come San Francisco e Los Angeles." },
      { title: "Previsione dei tempi di viaggio", text: "Google Maps usa dal 2020 reti neurali sviluppate con DeepMind per stimare il traffico e i tempi di arrivo." },
    ],
    benefits: ["Potenziale riduzione degli incidenti causati da errore umano.", "Percorsi e consegne più efficienti.", "Mobilità per chi non può guidare."],
    risks: [
      "Incidenti e responsabilità: nel 2018, a Tempe in Arizona, un'auto a guida autonoma di Uber in fase di test ha investito e ucciso una pedona.",
      "Situazioni rare che il sistema non ha mai visto.",
      "Effetti sul lavoro di autisti e trasportatori.",
    ],
  },
  {
    id: "agricoltura",
    name: "Agricoltura",
    summary: "Trattamenti mirati, monitoraggio delle colture, previsioni meteo.",
    examples: [
      { title: "Diserbo mirato", text: "Il sistema See & Spray di John Deere usa telecamere e visione artificiale sulle barre irroratrici per riconoscere le erbacce e spruzzare il diserbante solo dove servono." },
      { title: "Previsioni meteo con l'AI", text: "GraphCast di Google DeepMind (Science, 2023) ha mostrato previsioni a 10 giorni competitive con i modelli tradizionali; dal 2025 il Centro europeo ECMWF usa operativamente un proprio modello di previsione basato sull'AI." },
    ],
    benefits: ["Meno pesticidi, acqua e fertilizzanti.", "Allerta precoce su malattie e meteo estremo.", "Rese più stabili."],
    risks: ["Costi elevati per le piccole aziende agricole.", "Chi controlla i dati raccolti nei campi.", "Dipendenza dalla connettività nelle zone rurali."],
  },
  {
    id: "arte",
    name: "Arte e media",
    summary: "Immagini, musica, video e testi generati; restauro e doppiaggio.",
    examples: [
      { title: "Un premio a un'immagine generata", text: "Nel 2022 «Théâtre D'opéra Spatial», creata da Jason Allen con Midjourney, ha vinto il concorso di arte digitale della Colorado State Fair, aprendo un dibattito su che cosa sia un'opera d'arte." },
      { title: "Restauro audio", text: "Per «Now and Then» dei Beatles (2023) è stato usato il machine learning per separare la voce di John Lennon dal pianoforte in una vecchia registrazione su cassetta." },
    ],
    benefits: ["Nuovi strumenti creativi accessibili a tutti.", "Restauro di archivi audio e video.", "Sottotitoli e traduzioni automatiche."],
    risks: [
      "Diritto d'autore: sono in corso cause come quella del New York Times contro OpenAI e Microsoft (2023) e di Getty Images contro Stability AI.",
      "Deepfake usati per disinformazione o per colpire persone reali.",
      "Effetti sul lavoro di illustratori, doppiatori e musicisti.",
    ],
  },
  {
    id: "scienza",
    name: "Scienza e ricerca",
    summary: "Struttura delle proteine, nuovi materiali, fisica, matematica.",
    examples: [
      { title: "AlphaFold e le proteine", text: "AlphaFold di Google DeepMind prevede la forma 3D delle proteine a partire dalla loro sequenza. Il suo database contiene oltre 200 milioni di strutture e nel 2024 Demis Hassabis e John Jumper hanno ricevuto per questo lavoro il Nobel per la chimica, insieme a David Baker." },
      { title: "Nuovi materiali", text: "Il progetto GNoME di DeepMind (Nature, 2023) ha previsto circa 2,2 milioni di nuovi cristalli, di cui circa 380.000 stimati come stabili." },
      { title: "Fusione nucleare", text: "Nel 2022 DeepMind e l'EPFL di Losanna hanno controllato il plasma di un reattore sperimentale (tokamak) con una rete addestrata tramite apprendimento per rinforzo." },
    ],
    benefits: ["Anni di esperimenti ridotti a settimane.", "Esplorazione di possibilità troppo numerose per i soli esseri umani.", "Strumenti messi a disposizione di tutti i laboratori."],
    risks: ["Previsioni da verificare sempre in laboratorio.", "Risultati difficili da riprodurre senza le stesse risorse di calcolo.", "Rischi di uso improprio in biologia e chimica."],
  },
  {
    id: "pa",
    name: "Pubblica amministrazione",
    summary: "Servizi ai cittadini, controlli fiscali, gestione dei documenti.",
    examples: [
      { title: "Controlli fiscali", text: "Le agenzie fiscali, compresa l'Agenzia delle Entrate, usano analisi dei dati e modelli di machine learning per scegliere quali posizioni controllare in base al rischio di evasione." },
      { title: "Uno scandalo che ha fatto scuola", text: "Nei Paesi Bassi un sistema automatico per individuare frodi sui sussidi per l'infanzia ha accusato ingiustamente migliaia di famiglie, usando anche la nazionalità come fattore di rischio. Nel 2021 il governo si è dimesso." },
      { title: "Le regole europee", text: "L'AI Act (Regolamento UE 2024/1689), in vigore dal 1° agosto 2024, vieta alcuni usi come il «punteggio sociale» dei cittadini e impone obblighi ai sistemi ad alto rischio usati nei servizi pubblici." },
    ],
    benefits: ["Pratiche più veloci e meno code.", "Informazioni ai cittadini a qualsiasi ora.", "Controlli più mirati."],
    risks: ["Decisioni automatiche ingiuste e difficili da contestare.", "Discriminazioni amplificate su larga scala.", "Trasparenza e diritto a una spiegazione."],
  },
  {
    id: "quotidiana",
    name: "Vita quotidiana",
    summary: "Spam, raccomandazioni, assistenti vocali, traduzione, fotocamera dello smartphone.",
    examples: [
      { title: "Filtri antispam", text: "Google dichiara che i filtri di Gmail, basati sul machine learning, bloccano oltre il 99,9% di spam, phishing e malware." },
      { title: "Traduzione automatica", text: "Dal 2016 Google Traduttore usa una rete neurale che traduce intere frasi invece di parola per parola, con un salto netto di qualità." },
      { title: "Raccomandazioni e assistenti", text: "Netflix, Spotify e YouTube suggeriscono contenuti con sistemi di raccomandazione; Siri (2011) e Alexa (2014) hanno portato gli assistenti vocali nelle case." },
    ],
    benefits: ["Meno tempo perso in compiti noiosi.", "Accesso a informazioni in molte lingue.", "Strumenti di accessibilità per persone con disabilità."],
    risks: ["Raccolta di dati personali.", "Bolle informative: vediamo soprattutto ciò che conferma i nostri gusti.", "Fiducia eccessiva in risposte non verificate."],
  },
];

export default function ApplicazioniPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Approfondimenti", href: "/laboratorio/" }, { label: "Applicazioni pratiche" }]}
        eyebrow="Approfondimento"
        title="L'intelligenza artificiale al lavoro"
        lead="Dieci settori in cui l'AI è già in uso, con esempi documentati, i benefici e i rischi. Scegli un settore o apri le voci che ti interessano."
      />
      <div className="wrap py-14 sm:py-20">
        <SectorExplorer sectors={SECTORS} />
      </div>
    </>
  );
}
