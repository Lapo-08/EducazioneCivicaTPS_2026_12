# Architettura del sito "L'evoluzione dell'Intelligenza Artificiale"

Stack: Next.js 16 (App Router, `output: "export"` statico, `trailingSlash: true`), React 19, TypeScript,
Tailwind CSS v4 (token in `src/app/globals.css`), GSAP + ScrollTrigger (`gsap`, `@gsap/react`), Motion (`motion/react`).
Nessun D3/Three: grafici e simulatori in SVG/Canvas puri, per tenere il bundle leggero.

ATTENZIONE: Next 16 ha API diverse dal solito. Prima di usare un'API Next, leggi `node_modules/next/dist/docs/`.
In particolare: `params` nelle pagine dinamiche è una Promise (`const { slug } = await params`).

## Mappa delle pagine
| URL | File | Contenuto |
|---|---|---|
| `/` | `src/app/page.tsx` + `src/components/home/*` | Scroll storytelling (GSAP) |
| `/storia/` | `src/app/storia/page.tsx` | Timeline interattiva di tutte le epoche |
| `/storia/[slug]/` | `src/app/storia/[slug]/page.tsx` + `src/components/era/*` | Template unico per le 9 epoche, dati in `src/data/eras/<slug>.ts` |
| `/laboratorio/` | `src/app/laboratorio/page.tsx` | Indice simulatori |
| `/laboratorio/rete-neurale/` | `src/components/lab/NeuralNet*.tsx` | Simulatore rete neurale |
| `/laboratorio/classificatore/` | `src/components/lab/Classifier*.tsx` | Simulatore ML (modello reale che si addestra nel browser) |
| `/laboratorio/attention/` | `src/components/lab/Attention*.tsx` | Tokenizzazione + self-attention didattica |
| `/laboratorio/generazione-testo/` | `src/components/lab/TextGen*.tsx` | Next token prediction didattica |
| `/come-funziona-llm/` `/confronto-modelli/` `/applicazioni/` `/risorse/` `/glossario/` | `src/app/<nome>/page.tsx` | Approfondimenti |

## Dati (aggiungere contenuti = aggiungere dati)
- `src/data/types.ts`: tipi `Era`, `GlossaryTerm`, `ImageRef`, …
- `src/data/site.ts`: `ERAS` (elenco ordinato), `LAB`, `NAV`, helper `eraHref`, `labHref`.
- `src/data/eras/<slug>.ts`: `export default` un oggetto `Era`. Registrato in `src/data/eras/index.ts` (`ERA_CONTENT`).
- `src/data/glossary.ts`: `GLOSSARY`.
- `src/data/models.ts`: dati del confronto modelli, con data di verifica e fonte per ogni voce.
- `src/data/search.ts`: indice di ricerca generato dai dati sopra.

## Componenti condivisi (usali, non duplicarli)
- `@/components/layout/PageHeader` – intestazione pagine interne: `crumbs`, `eyebrow`, `title`, `lead`, `children`.
- `@/components/layout/Breadcrumb`
- `@/components/layout/MotionPreference` – `useMotionPref()` → `{ reduced }`. Ogni animazione JS deve rispettarlo (e anche `prefers-reduced-motion`, già gestito dentro `reduced`).
- Navbar, Footer, barra di avanzamento, torna-su, ricerca (Ctrl+K): già nel layout radice, non aggiungerli nelle pagine.

## Classi del design system (globals.css)
`wrap` (contenitore max-w-7xl), `wrap-prose`, `eyebrow`, `h-display`, `h-section`, `h-card`, `lead`, `prose-ai`,
`serif-accent`, `card` (su `<a>`/`<button>` si solleva di 2px in hover), `btn btn-primary`, `btn btn-ghost`, `chip`, `divider`,
`demo-badge` (OBBLIGATORIO su ogni simulazione semplificata), `bg-circuit`, `glow-electric`, `text-gradient`.
Colori Tailwind: `ink-950…ink-600` (fondi), `fg`, `fg-muted`, `fg-dim`, `electric`, `electric-soft`, `violet`, `cyan`,
`signal-ok`, `signal-warn`, `signal-bad`. Bordi sottili: `style={{ borderColor: "var(--line)" }}` oppure `var(--line-strong)`.
Font: `font-sans` (Geist), `font-mono` (Geist Mono, per date/dati), `font-serif` (Instrument Serif, solo accenti).

## Regole di qualità
- Testi in italiano, accurati, comprensibili a chi non è informatico. Niente frasi da brochure.
- Ogni pulsante funziona e ogni interazione produce un risultato visibile; niente interazioni decorative.
- Simulazioni: sempre `demo-badge` + frase esplicita che sono dimostrazioni semplificate e non modelli reali.
- Accessibilità: controlli con etichetta, focus visibile, target ≥ 44px, contrasto AA, alt sulle immagini.
- Responsive da 320px a 1440px+. Simulatori usabili col touch (pointer events).
- Animazioni: leggere, `transform`/`opacity`, nessun layout thrash; tutto resta visibile con animazioni ridotte.
- Non modificare `globals.css`, `layout.tsx`, `src/components/layout/*` o file di altri agenti: se serve una modifica condivisa, segnalala nel report.
- Verifica con `npx tsc --noEmit` e `npx eslint <i tuoi file>`. NON lanciare `next build` o `next dev` (altri agenti lavorano in parallelo sulla stessa cartella).
- Immagini: solo da Wikimedia Commons con licenza libera (pubblico dominio o CC BY/BY-SA), scaricate in `public/images/...`,
  ridimensionate a max 1400px di lato con `magick in -resize 1400x1400\> -quality 80 out.jpg`. Ogni immagine ha `credit`
  ("Autore, Licenza, Wikimedia Commons"). Verifica licenza e URL con l'API di Commons
  (`https://commons.wikimedia.org/w/api.php?action=query&titles=File:NOME&prop=imageinfo&iiprop=url|extmetadata&format=json`).
  Usa un User-Agent generico (es. `EduSiteBot/1.0`), senza dati personali.
