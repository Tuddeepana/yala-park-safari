import type { SafariId } from "@/data/safaris";

/**
 * Content model for SEO landing pages (park guide, prices, packages, pickup towns…).
 *
 * Rich text: any `text` / `items` / table cell string may contain
 *   - internal or external links: [anchor text](/path)  or  [anchor](https://…)
 *   - bold: **important words**
 * FAQ answers support the same syntax; links/bold are stripped for JSON-LD.
 */
export interface ImageRef {
  src: string;
  srcSet?: string;
  alt: string;
  title?: string;
  width?: number;
  height?: number;
}

export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "table"; caption?: string; head: string[]; rows: string[][] }
  | { type: "callout"; tone?: "info" | "tip" | "warning"; title?: string; text: string }
  | { type: "image"; image: ImageRef; caption?: string };

export interface PageSection {
  /** Anchor id, kebab-case, unique within the page */
  id: string;
  /** H2 text (keyword-rich, natural language) */
  heading: string;
  blocks: Block[];
}

export interface Faq {
  q: string;
  a: string;
}

export interface PageContent {
  /** Canonical path, e.g. "/yala-national-park" */
  path: string;
  /** <title>, ideally ≤ 65 characters */
  title: string;
  /** Meta description, ~140–160 characters */
  description: string;
  /** Short label used in breadcrumbs, footer and related links */
  breadcrumb: string;
  /** Parent page path for breadcrumbs (omit for top-level pages) */
  parent?: string;
  eyebrow: string;
  h1: string;
  /** Intro paragraphs under the H1 (rich text) */
  intro: string[];
  heroImage?: ImageRef;
  /** Optional "at a glance" fact strip */
  quickFacts?: { label: string; value: string }[];
  sections: PageSection[];
  faqs?: Faq[];
  /** Booking call-to-action. `safari` preselects a package on the homepage form. */
  cta?: { heading: string; text: string; safari?: SafariId };
  /** Paths of related pages to cross-link (2–4) */
  related: string[];
  /** ISO date (YYYY-MM-DD) – shown as "Last updated" and used in the sitemap */
  updated: string;
}
