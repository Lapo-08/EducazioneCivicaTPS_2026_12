/**
 * Confronto tra famiglie di modelli linguistici (pagina /confronto-modelli/).
 *
 * COME AGGIORNARE QUESTI DATI
 * 1. Per ogni famiglia apri le fonti ufficiali in `sources` (note di rilascio, changelog,
 *    pagine "models overview"). Non usare classifiche o articoli di terzi come fonte primaria.
 * 2. Aggiorna `latest` e aggiungi la nuova versione in fondo a `timeline`
 *    (date in formato ISO: "AAAA-MM-GG", oppure "AAAA-MM" se il giorno non è certo).
 * 3. Aggiorna `verifiedAt` della famiglia con la data del controllo e, se hai controllato
 *    tutte le famiglie, anche `MODELS_VERIFIED_AT` (è la data mostrata nella pagina).
 * 4. Non inserire numeri di parametri o punteggi di benchmark che lo sviluppatore non ha
 *    dichiarato ufficialmente. Nel dubbio, lascia fuori il dato.
 * 5. Per aggiungere una famiglia (es. Mistral, Qwen) aggiungi un oggetto a `MODEL_FAMILIES`:
 *    la pagina la mostra in automatico.
 */

export type Support = "sì" | "no" | "parziale";

export type ModalityKey = "text" | "imageIn" | "audio" | "video" | "imageGen";

export const MODALITY_LABELS: Record<ModalityKey, string> = {
  text: "Testo",
  imageIn: "Immagini in input",
  audio: "Audio (voce)",
  video: "Video in input",
  imageGen: "Generazione di immagini",
};

export type ModelFamily = {
  id: string;
  name: string;
  developer: string;
  country: string;
  firstRelease: { date: string; name: string };
  latest: { name: string; date: string; note: string };
  access: { kind: "chiuso" | "open-weight" | "misto"; text: string };
  modalities: Record<ModalityKey, Support>;
  /** Spiega i "parziale" e i casi particolari delle modalità. */
  modalityNote: string;
  reasoning: string;
  highlights: string[];
  timeline: { date: string; name: string; note?: string }[];
  sources: { label: string; url: string }[];
  /** Data dell'ultima verifica delle informazioni di questa famiglia (AAAA-MM-GG). */
  verifiedAt: string;
};

/** Data mostrata nella nota "Dati verificati al …". */
export const MODELS_VERIFIED_AT = "2026-12-14";

export const MODEL_FAMILIES: ModelFamily[] = [
  {
    id: "gpt",
    name: "GPT",
    developer: "OpenAI",
    country: "Stati Uniti",
    firstRelease: { date: "2018-06", name: "GPT (il primo Generative Pre-trained Transformer)" },
    latest: {
      name: "GPT-6.3 Astra",
      date: "2026-12-11",
      note: "Disponibile nell'API; nella stessa generazione c'è GPT-6.2 Sol, il modello più leggero per l'uso quotidiano.",
    },
    access: {
      kind: "misto",
      text: "Modelli principali chiusi: si usano tramite ChatGPT e l'API di OpenAI (anche su Microsoft Azure e AWS Bedrock). Dal 2025 OpenAI pubblica anche due modelli open-weight, gpt-oss-120b e gpt-oss-20b, con licenza Apache 2.0.",
    },
    modalities: { text: "sì", imageIn: "sì", audio: "sì", video: "parziale", imageGen: "sì" },
    modalityNote:
      "In ChatGPT si può conversare a voce e mostrare la fotocamera o lo schermo durante la conversazione vocale; non è un'analisi completa di file video. ChatGPT genera immagini dal 2023 (con DALL·E 3) e dal 2025 con un modello di immagini integrato.",
    reasoning:
      "La serie «o» (o1 nel 2024, poi o3) ha introdotto modelli che ragionano a lungo prima di rispondere. Da GPT-5 (2025) ragionamento e risposta rapida sono unificati: in ChatGPT si sceglie tra modalità Instant e Thinking, nell'API si regola lo sforzo di ragionamento (basso, medio, alto).",
    highlights: [
      "ChatGPT (novembre 2022) ha portato gli LLM al grande pubblico.",
      "Con GPT-6 la famiglia si divide in varianti con nomi propri: Astra (la più capace), Sol, Terra e Luna (più leggere).",
      "Uso del computer, programmazione con Codex e configurazioni dedicate a settori come la sanità.",
    ],
    timeline: [
      { date: "2018-06", name: "GPT", note: "Primo modello pre-addestrato con un Transformer decoder." },
      { date: "2019-02", name: "GPT-2", note: "Rilasciato in più fasi per timore di abusi." },
      { date: "2020-05", name: "GPT-3", note: "175 miliardi di parametri; impara compiti da pochi esempi." },
      { date: "2022-11-30", name: "ChatGPT", note: "Basato su GPT-3.5, addestrato anche con RLHF." },
      { date: "2023-03-14", name: "GPT-4", note: "Accetta anche immagini in input." },
      { date: "2024-05-13", name: "GPT-4o", note: "Testo, immagini e voce in un unico modello." },
      { date: "2024-09-12", name: "o1-preview", note: "Primo modello di ragionamento di OpenAI." },
      { date: "2025-02-27", name: "GPT-4.5" },
      { date: "2025-04-16", name: "o3 e o4-mini" },
      { date: "2025-08-05", name: "gpt-oss-120b e gpt-oss-20b", note: "Modelli open-weight, licenza Apache 2.0." },
      { date: "2025-08-07", name: "GPT-5", note: "Unifica risposta rapida e ragionamento." },
      { date: "2026-09-03", name: "GPT-6 Astra" },
      { date: "2026-11-17", name: "GPT-6.2 Astra e GPT-6.2 Sol" },
      { date: "2026-12-11", name: "GPT-6.3 Astra" },
    ],
    sources: [
      { label: "OpenAI, Model Release Notes", url: "https://help.openai.com/en/articles/9624314-model-release-notes" },
      { label: "OpenAI, GPT-6 Astra", url: "https://openai.com/index/gpt-6-astra/" },
      { label: "OpenAI, Introducing GPT-6.2 Astra and Sol", url: "https://openai.com/index/introducing-gpt-6-2-astra-sol/" },
    ],
    verifiedAt: "2026-12-14",
  },
  {
    id: "claude",
    name: "Claude",
    developer: "Anthropic",
    country: "Stati Uniti",
    firstRelease: { date: "2023-03-14", name: "Claude" },
    latest: {
      name: "Claude Fable 5.2",
      date: "2026-11-09",
      note: "Il modello più capace disponibile a tutti. Claude Opus 5.5 (settembre 2026) è quello consigliato per la maggior parte degli usi; Claude Mythos 5.2 è riservato a organizzazioni verificate.",
    },
    access: {
      kind: "chiuso",
      text: "Modelli chiusi: si usano tramite l'app Claude (web, desktop, mobile) e l'API di Anthropic, anche su Amazon Bedrock, Google Cloud e Microsoft Foundry. Nessun modello open-weight.",
    },
    modalities: { text: "sì", imageIn: "sì", audio: "parziale", video: "no", imageGen: "no" },
    modalityNote:
      "Tutti i modelli attuali accettano testo e immagini (anche PDF) e rispondono in testo. Nelle app si può parlare a voce, ma l'audio viene trascritto: il modello non elabora direttamente il suono. Non genera immagini.",
    reasoning:
      "Claude 3.7 Sonnet (febbraio 2025) ha introdotto il «pensiero esteso». Dai modelli 4.6 il ragionamento è adattivo: il modello decide quanto pensare in base a un livello di sforzo; su Fable 5.2 e Opus 5.5 è sempre attivo.",
    highlights: [
      "Anthropic è stata fondata nel 2021 da ex ricercatori di OpenAI, con un forte accento sulla sicurezza.",
      "Allineamento con la «Constitutional AI»: il modello viene corretto anche in base a un elenco di principi scritti.",
      "Finestra di contesto di 1 milione di token su tutti i modelli attuali; molto usato per programmazione e lavoro con agenti.",
    ],
    timeline: [
      { date: "2023-03-14", name: "Claude" },
      { date: "2023-07-11", name: "Claude 2" },
      { date: "2024-03-04", name: "Claude 3 (Haiku, Sonnet, Opus)", note: "Prima generazione con immagini in input." },
      { date: "2024-06-20", name: "Claude 3.5 Sonnet" },
      { date: "2025-02-24", name: "Claude 3.7 Sonnet", note: "Introduce il pensiero esteso." },
      { date: "2025-05-22", name: "Claude Opus 4 e Claude Sonnet 4" },
      { date: "2025-11-24", name: "Claude Opus 4.5" },
      { date: "2026-02-05", name: "Claude Opus 4.6", note: "Contesto da 1 milione di token, ragionamento adattivo." },
      { date: "2026-06-09", name: "Claude Fable 5 e Claude Mythos 5" },
      { date: "2026-09-22", name: "Claude Opus 5.5" },
      { date: "2026-10-07", name: "Claude Haiku 5.5" },
      { date: "2026-11-09", name: "Claude Fable 5.2 e Claude Mythos 5.2" },
    ],
    sources: [
      { label: "Anthropic, Models overview", url: "https://platform.claude.com/docs/en/about-claude/models/overview" },
      { label: "Anthropic, Claude Fable 5 e Claude Mythos 5", url: "https://www.anthropic.com/news/claude-fable-5-mythos-5" },
      { label: "Anthropic, Newsroom", url: "https://www.anthropic.com/news" },
    ],
    verifiedAt: "2026-12-14",
  },
  {
    id: "gemini",
    name: "Gemini",
    developer: "Google (Google DeepMind)",
    country: "Stati Uniti / Regno Unito",
    firstRelease: { date: "2023-12-06", name: "Gemini 1.0 (Ultra, Pro, Nano)" },
    latest: {
      name: "Gemini 4 Neon",
      date: "2026-11-18",
      note: "Fa parte della generazione Gemini 4 con Carbon (ragionamento più profondo) e Hydrogen (il più veloce). Gemini 4 Argon, annunciato a settembre 2026, è il modello di frontiera con accesso graduale.",
    },
    access: {
      kind: "chiuso",
      text: "Modelli chiusi: si usano tramite l'app Gemini, i servizi Google (Workspace, Android) e l'API Gemini in Google AI Studio e Vertex AI. Google pubblica a parte una famiglia open-weight più piccola, Gemma (Gemma 4 ad aprile 2026).",
    },
    modalities: { text: "sì", imageIn: "sì", audio: "sì", video: "sì", imageGen: "sì" },
    modalityNote:
      "Gemini è nato multimodale: legge testo, immagini, audio e video lunghi. Le immagini sono generate da modelli della stessa famiglia (Nano Banana) integrati nell'app Gemini; i video da Veo.",
    reasoning:
      "I «thinking models» sono arrivati con Gemini 2.0 Flash Thinking (dicembre 2024) e Gemini 2.5 (2025). Nei modelli Gemini 4 si sceglie il livello di ragionamento; Carbon è la variante pensata per il ragionamento più lungo.",
    highlights: [
      "Finestre di contesto molto lunghe già dal 2024 (Gemini 1.5).",
      "Integrato nei prodotti Google usati da miliardi di persone: Ricerca, Gmail, Android.",
      "Addestrato e servito sulle TPU progettate da Google.",
    ],
    timeline: [
      { date: "2023-12-06", name: "Gemini 1.0" },
      { date: "2024-02-15", name: "Gemini 1.5", note: "Contesto fino a 1 milione di token." },
      { date: "2024-12-11", name: "Gemini 2.0 Flash" },
      { date: "2025-03-25", name: "Gemini 2.5 Pro", note: "Modello di ragionamento." },
      { date: "2025-11-18", name: "Gemini 3 Pro" },
      { date: "2026-02-19", name: "Gemini 3.1 Pro" },
      { date: "2026-05-19", name: "Gemini 3.5 Flash" },
      { date: "2026-09-30", name: "Gemini 4 Argon", note: "Accesso iniziale limitato." },
      { date: "2026-11-10", name: "Gemini 4 Carbon" },
      { date: "2026-11-12", name: "Gemini 4 Hydrogen" },
      { date: "2026-11-18", name: "Gemini 4 Neon" },
    ],
    sources: [
      { label: "Google AI Studio, Changelog dell'API Gemini", url: "https://aistudio.google.com/docs/changelog" },
      { label: "Google, Introducing Gemini 4 Neon", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/" },
      { label: "Google, Gemini 4 Argon", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/" },
    ],
    verifiedAt: "2026-12-14",
  },
  {
    id: "llama",
    name: "Llama / Muse",
    developer: "Meta",
    country: "Stati Uniti",
    firstRelease: { date: "2023-02-24", name: "LLaMA" },
    latest: {
      name: "Muse Wonder",
      date: "2026-10-12",
      note: "Dal 2026 i nuovi modelli di Meta si chiamano Muse. L'ultimo Llama resta Llama 4 (aprile 2025). Il più recente modello open-weight è Muse Glimmer (agosto 2026).",
    },
    access: {
      kind: "misto",
      text: "I modelli Llama sono open-weight con la Llama Community License, che pone alcune condizioni d'uso (non è una licenza open source in senso stretto). Muse Spark e Muse Wonder sono chiusi: si usano nell'app Meta AI, in WhatsApp, Instagram e tramite la Meta Model API. Muse Glimmer (30 miliardi di parametri) è open-weight con licenza Apache 2.0.",
    },
    modalities: { text: "sì", imageIn: "sì", audio: "parziale", video: "parziale", imageGen: "sì" },
    modalityNote:
      "Llama 4 accetta testo e immagini. Muse Spark 1.1 accetta anche audio e video; Muse Glimmer legge video ma senza l'audio. Le immagini sono generate nell'app Meta AI da un modello dedicato (Muse Image).",
    reasoning:
      "I modelli Llama non hanno una modalità di ragionamento dedicata. Muse Spark ha una modalità «Thinking» nell'app Meta AI; Muse Glimmer permette di regolare l'intensità del ragionamento.",
    highlights: [
      "Llama ha reso popolari i grandi modelli scaricabili: migliaia di varianti create da ricercatori e aziende.",
      "Llama 4 usa l'architettura Mixture of Experts ed è nativamente multimodale.",
      "Nel 2026 Meta ha spostato i modelli di punta su Muse, sviluppati da Meta Superintelligence Labs.",
    ],
    timeline: [
      { date: "2023-02-24", name: "LLaMA", note: "Pesi concessi solo per ricerca." },
      { date: "2023-07-18", name: "Llama 2", note: "Uso commerciale consentito." },
      { date: "2024-04-18", name: "Llama 3" },
      { date: "2024-07-23", name: "Llama 3.1", note: "Versione più grande da 405 miliardi di parametri." },
      { date: "2025-04-05", name: "Llama 4 Scout e Maverick", note: "Mixture of Experts, multimodale." },
      { date: "2026-04-08", name: "Muse Spark", note: "Primo modello Muse, chiuso." },
      { date: "2026-08-10", name: "Muse Glimmer", note: "Open-weight, licenza Apache 2.0." },
      { date: "2026-09-02", name: "Muse Spark 1.3" },
      { date: "2026-10-12", name: "Muse Wonder e Muse Wonder Full" },
    ],
    sources: [
      { label: "Meta, Introducing Muse Spark", url: "https://about.fb.com/news/2026/04/introducing-muse-spark-meta-superintelligence-labs/" },
      { label: "Meta AI, Research (elenco dei modelli Muse)", url: "https://ai.meta.com/research/" },
      { label: "Hugging Face, Muse Glimmer", url: "https://huggingface.co/blog/muse-glimmer" },
      { label: "Hugging Face, modelli Llama di Meta", url: "https://huggingface.co/meta-llama" },
    ],
    verifiedAt: "2026-12-14",
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    developer: "DeepSeek",
    country: "Cina",
    firstRelease: { date: "2023-11", name: "DeepSeek Coder e DeepSeek LLM" },
    latest: {
      name: "DeepSeek-V4.1-Flash (aggiornamento 1214)",
      date: "2026-12-14",
      note: "Aggiornamento del modello disponibile nell'API. Accanto c'è DeepSeek-V4-Pro, il modello più grande della generazione V4.",
    },
    access: {
      kind: "open-weight",
      text: "Pesi pubblicati su Hugging Face con licenza MIT (V4 e V4.1), scaricabili e usabili anche a fini commerciali. Si usa anche tramite l'app e l'API di DeepSeek.",
    },
    modalities: { text: "sì", imageIn: "sì", audio: "parziale", video: "no", imageGen: "no" },
    modalityNote:
      "Le immagini in input sono supportate da V4.1-Flash (settembre 2026). Trascrizione e sintesi vocale sono servizi separati dell'API, non capacità del modello linguistico.",
    reasoning:
      "DeepSeek-R1 (gennaio 2025) è stato il primo modello di ragionamento di alto livello con pesi aperti. Dalla V3.1 un solo modello ha due modalità, con e senza ragionamento; V4-Pro permette di scegliere lo sforzo (basso, alto, massimo).",
    highlights: [
      "Ha mostrato che modelli competitivi si possono addestrare con costi dichiarati molto più bassi dei concorrenti.",
      "Architettura Mixture of Experts: V4-Pro ha 1,6 bilioni di parametri totali, ma ne attiva 49 miliardi per token (dati dichiarati da DeepSeek).",
      "Contesto da 1 milione di token su tutta la generazione V4.",
    ],
    timeline: [
      { date: "2023-11", name: "DeepSeek Coder e DeepSeek LLM" },
      { date: "2024-05", name: "DeepSeek-V2", note: "Mixture of Experts." },
      { date: "2024-12-26", name: "DeepSeek-V3" },
      { date: "2025-01-20", name: "DeepSeek-R1", note: "Modello di ragionamento open-weight, licenza MIT." },
      { date: "2025-08", name: "DeepSeek-V3.1", note: "Modalità con e senza ragionamento nello stesso modello." },
      { date: "2026-04-24", name: "DeepSeek-V4 (Pro e Flash), anteprima" },
      { date: "2026-08-13", name: "DeepSeek-V4-Pro, versione definitiva" },
      { date: "2026-09-10", name: "DeepSeek-V4.1-Flash", note: "Comprensione delle immagini." },
      { date: "2026-12-14", name: "DeepSeek-V4.1-Flash, aggiornamento 1214" },
    ],
    sources: [
      { label: "DeepSeek API Docs, Updates", url: "https://api-docs.deepseek.com/updates/" },
      { label: "DeepSeek, V4 Preview Release", url: "https://api-docs.deepseek.com/news/news260424" },
      { label: "Hugging Face, DeepSeek-V4.1-Flash", url: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash" },
    ],
    verifiedAt: "2026-12-14",
  },
];

const MONTHS = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];

/** "2026-12-14" → "14 dicembre 2026", "2023-11" → "novembre 2023". No Intl, so server and client agree. */
export function formatItDate(iso: string) {
  const [y, m, d] = iso.split("-");
  const month = MONTHS[Number(m) - 1];
  return d ? `${Number(d)} ${month} ${y}` : `${month} ${y}`;
}
