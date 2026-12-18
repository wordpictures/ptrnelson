import type manifest from "./media-manifest.json";

/** Every asset key produced by scripts/fetch-media.mjs. */
export type MediaKey = keyof typeof manifest;

/**
 * Inline rich text: plain text with `**bold**` and `[label](href)` links.
 * A newline renders as a line break.
 */
export type RichText = string;

/** Mirrors Framer breakpoint-specific items (e.g. a slide that only exists on mobile). */
export type Visibility = "mobile" | "not-mobile";

export type GalleryItem = { media: MediaKey; only?: Visibility };

export type Block =
  | { type: "p"; text: RichText }
  | { type: "h3"; text: string }
  | { type: "ul" | "ol"; items: RichText[] }
  | { type: "image"; media: MediaKey }
  | { type: "illustration"; media: MediaKey }
  | { type: "gallery"; label: string; items: GalleryItem[]; size?: "thumb" }
  /** A visible divider between sub-groups inside one section, as in the source. */
  | { type: "divider" }
  | { type: "quote"; lines: string[]; cite: string }
  | { type: "vimeo"; id: string; title: string }
  | { type: "code"; code: string }

export type HeroMedia =
  | { type: "image"; media: MediaKey }
  | { type: "vimeo"; id: string; title: string }
  /** A media slot that exists in the source but has no asset (labeled placeholder). */
  | { type: "placeholder"; label: string };

export type CaseStudySection = {
  eyebrow: string;
  heading: string;
  blocks: Block[];
};

export type CaseStudy = {
  slug: string;
  company: "amazon" | "threshold";
  title: string;
  subtitle: string;
  companyName: string;
  years: string;
  hero: HeroMedia | null;
  tldr: { product: string; role: string; problem: string; outcome: string };
  sections: CaseStudySection[];
};

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
  avatar: MediaKey;
};

export type ExperienceEntry = {
  id: "amazon" | "threshold";
  company: string;
  role: string;
  dates: string;
  video: MediaKey;
  description: string;
  caseStudies: { project: string; title: string; href: string }[];
};
