/** Shared content types. Add a new era or page by adding data, not components. */

export type ImageRef = {
  /** Path under /public, e.g. "/images/eras/turing.jpg". */
  src: string;
  alt: string;
  /** Short licence credit shown in the page footer credits list. */
  credit: string;
  width?: number;
  height?: number;
};

export type Person = { name: string; role: string; years?: string; text: string };

export type Innovation = {
  title: string;
  year?: string;
  /** One-paragraph summary shown on the card. */
  text: string;
  /** Longer explanation revealed when the card is opened. */
  detail: string;
};

export type TimelineEvent = { year: string; title: string; text: string };

/** A simple step-by-step "how it works" schema drawn as connected boxes. */
export type Schema = { title: string; steps: { label: string; text: string }[] };

export type EraSummary = {
  slug: string;
  num: string; // "01"
  title: string;
  short: string; // menu label
  period: string; // "1940–1950"
  tagline: string; // one sentence
  accent: "electric" | "violet" | "cyan";
};

export type Era = EraSummary & {
  intro: string;
  context: string[]; // paragraphs: historical & technological context
  innovations: Innovation[];
  people: Person[];
  images: ImageRef[];
  schema: Schema;
  timeline: TimelineEvent[];
  /** Plain-language box: "In parole semplici". */
  plain: string;
  /** Links to lab pages or other topics. */
  related: { href: string; label: string }[];
};

export type GlossaryTerm = { term: string; slug: string; definition: string; see?: string[] };

export type SearchEntry = { title: string; href: string; section: string; text: string };
