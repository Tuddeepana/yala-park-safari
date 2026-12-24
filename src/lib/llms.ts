/**
 * Builds /llms.txt and /llms-full.txt (https://llmstxt.org) from the same data the
 * pages render, so AI assistants (ChatGPT search, Perplexity, Claude, Gemini,
 * Copilot…) read the same prices, pages and answers as human visitors.
 *
 * Do not edit public/llms.txt or public/llms-full.txt by hand. Change the page data,
 * then run `npm run llms` to regenerate. src/test/llms.test.ts fails when the
 * committed files are out of date.
 */
import * as pages from "@/data/pages";
import type { Block, PageContent } from "@/data/pages/types";
import { sitePages, type PageGroup } from "@/data/pages/registry";
import { allBlogPosts, type BlogPost } from "@/lib/blog";
import { siteConfig } from "@/data/site-config";
import { faqs as homeFaqs, parkAtAGlance, pickupLocations, priceSummaryRows } from "@/data/content";
import {
  JEEP_CAPACITY_WORDS,
  extended,
  formatLkr,
  fullDay,
  sharedDay,
  sharedMorning,
  standard,
} from "@/data/offers";

const D = siteConfig.domain;

const contentPages = Object.values(pages).filter(
  (value): value is PageContent => typeof value === "object" && value !== null && "path" in value,
);

/** Content pages in sitemap order. */
const orderedPages = sitePages.flatMap((entry) => {
  const page = contentPages.find((p) => p.path === entry.path);
  return page ? [{ entry, page }] : [];
});

const lastUpdated = contentPages
  .map((p) => p.updated)
  .sort()
  .at(-1)!;

const url = (path: string) => (path === "/" ? `${D}/` : `${D}${path}`);

/** Rich text → Markdown with absolute links (AI tools often quote links out of context). */
const md = (text: string) =>
  text.replace(/\]\((\/[^)\s]*)\)/g, (_, path: string) => `](${url(path)})`);

const cell = (text: string) => md(text).replace(/\|/g, "\\|").replace(/\n/g, " ");

const whatsappDisplay = siteConfig.whatsappNumber.replace(
  /^(\d{2})(\d{2})(\d{3})(\d{4})$/,
  "+$1 $2 $3 $4",
);

function table(head: string[], rows: string[][], caption?: string) {
  return [
    ...(caption ? [`**${md(caption)}**`, ""] : []),
    `| ${head.map(cell).join(" | ")} |`,
    `| ${head.map(() => "---").join(" | ")} |`,
    ...rows.map((row) => `| ${row.map(cell).join(" | ")} |`),
  ].join("\n");
}

function block(b: Block): string | null {
  switch (b.type) {
    case "p":
      return md(b.text);
    case "h3":
      return `### ${b.text}`;
    case "list":
      return b.items.map((item, i) => `${b.ordered ? `${i + 1}.` : "-"} ${md(item)}`).join("\n");
    case "table":
      return table(b.head, b.rows, b.caption);
    case "callout":
      return `> ${b.title ? `**${b.title}:** ` : ""}${md(b.text)}`;
    case "image":
      return null;
  }
}

const stat = (label: string) => {
  const found = parkAtAGlance.stats.find((s) => s.label === label);
  if (!found) throw new Error(`parkAtAGlance stat "${label}" is missing`);
  return found.value;
};

/** Facts an assistant can quote directly. Every number comes from src/data/offers.ts. */
function keyFacts() {
  return [
    `- **Business:** ${siteConfig.name}, a local safari tour operator for Yala National Park (Ruhuna National Park), Southern Province, Sri Lanka.`,
    `- **Website:** ${D}/`,
    `- **Bookings and questions:** WhatsApp ${whatsappDisplay} (https://wa.me/${siteConfig.whatsappNumber}) or the form at ${D}/contact. The team confirms availability and the final price before a trip is booked.`,
    `- **Private jeep safaris** (price per jeep, up to ${JEEP_CAPACITY_WORDS} guests, Luxury / Super Luxury jeep): half day ${formatLkr(standard.rates.luxury)} / ${formatLkr(standard.rates["super-luxury"])}; extended morning ${formatLkr(extended.rates.luxury)} / ${formatLkr(extended.rates["super-luxury"])}; full day ${formatLkr(fullDay.rates.luxury)} / ${formatLkr(fullDay.rates["super-luxury"])}. Park entry tickets are extra.`,
    `- **Shared safaris** (price per person): morning seat ${formatLkr(sharedMorning.advanceLkr)} advance without park entry, or €${sharedMorning.withTicketEur} with park entry; full-day seat ${formatLkr(sharedDay.advanceLkr)} advance without park entry, or €${sharedDay.withTicketEur} with park entry.`,
    `- **Meals (optional, per person):** breakfast pack ${formatLkr(extended.meal.price)}; full-day meals ${formatLkr(fullDay.meal.price)}.`,
    `- **Times:** morning pickup 5:00 am, afternoon pickup 2:00 pm, full day 5:00 am – 6:30 pm.`,
    `- **Free hotel pickup:** Tissamaharama, Kirinda, Debarawewa and Yoda Wewa. Pickup from Kataragama, and transfers from Mirissa, Weligama, Tangalle, Udawalawe, Ella and Bentota, are quoted on request.`,
    `- **Park entrances:** Palatupana (Block 1) and Katagamuwa. Typical park hours: ${stat("Typical park hours")}.`,
    `- **Wildlife:** ${stat("Flagship Wildlife")}, plus mugger crocodiles, spotted deer, water buffalo and around 215 bird species.`,
    `- **Prices last checked:** ${lastUpdated}. Prices are in Sri Lankan rupees (LKR) unless marked €.`,
  ].join("\n");
}

const groupTitles: Record<Exclude<PageGroup, "home">, string> = {
  tours: "Safari tours and prices",
  plan: "Plan a visit to Yala National Park",
  guides: "Yala safari guides",
  pickup: "Hotel pickup and transfers",
  company: "Company",
};

const header = () =>
  [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.name} (${D}) is a local operator running private and shared 4x4 jeep safaris in Yala National Park, Sri Lanka, best known for leopard, elephant and sloth bear sightings. Private jeeps start at ${formatLkr(standard.rates.luxury)} for up to ${JEEP_CAPACITY_WORDS} guests, shared seats are sold per person, and guests book directly with the local team on WhatsApp.`,
    "",
  ].join("\n");

/** /llms.txt: short summary plus a link index of every canonical page. */
export function buildLlmsTxt() {
  const groups = (Object.keys(groupTitles) as (keyof typeof groupTitles)[]).map((group) => {
    const links = orderedPages
      .filter(({ entry }) => entry.group === group)
      .map(({ page }) => `- [${page.breadcrumb}](${url(page.path)}): ${page.description}`);
    return [`## ${groupTitles[group]}`, "", ...links].join("\n");
  });
  const blogLinks = [
    `- [Safari Blog](${url("/blog")}): Local guides to Sri Lanka safari parks, wildlife tracking and trip planning.`,
    ...allBlogPosts.map(
      (post) => `- [${post.title}](${url(post.path)}): ${post.metaDescription}`,
    ),
  ];
  return [
    header(),
    "## Key facts",
    "",
    keyFacts(),
    "",
    "## Homepage",
    "",
    `- [${siteConfig.name}](${D}/): Book private or shared Yala safaris, compare packages and send a WhatsApp enquiry.`,
    "",
    ...groups.flatMap((g) => [g, ""]),
    "## Safari blog",
    "",
    ...blogLinks,
    "",
    "## Optional",
    "",
    `- [Full text of every page](${D}/llms-full.txt): All page content, prices, pickup details and FAQs in one Markdown file.`,
    `- [Sitemap](${D}/sitemap.xml)`,
    "",
  ].join("\n");
}

function pageMarkdown(page: PageContent) {
  const parts = [
    `## ${page.h1}`,
    "",
    `URL: ${url(page.path)}  `,
    `Last updated: ${page.updated}`,
    "",
    ...page.intro.map((p) => `${md(p)}\n`),
  ];
  if (page.quickFacts?.length) {
    parts.push(page.quickFacts.map((f) => `- **${f.label}:** ${md(f.value)}`).join("\n"), "");
  }
  for (const section of page.sections) {
    parts.push(`### ${section.heading}`, "");
    for (const b of section.blocks) {
      const out = block(b);
      // Section headings are H3 here, so demote any in-section H3 to H4.
      if (out) parts.push(out.startsWith("### ") ? `#${out}` : out, "");
    }
  }
  if (page.faqs?.length) {
    parts.push("### Frequently asked questions", "");
    for (const f of page.faqs) parts.push(`**Q: ${md(f.q)}**`, "", `A: ${md(f.a)}`, "");
  }
  return parts.join("\n");
}

function blogPostMarkdown(post: BlogPost) {
  const body = md(post.markdown).replace(/^## /gm, "### ").replace(/^### /gm, "#### ");
  return [
    `## ${post.title}`,
    "",
    `URL: ${url(post.path)}  `,
    `Published: ${post.publishDate} · Last updated: ${post.updatedDate}`,
    "",
    body,
    "",
  ].join("\n");
}

/** /llms-full.txt: the complete site as one Markdown document. */
export function buildLlmsFullTxt() {
  const prices = table(
    [
      "Package",
      "Times",
      "Luxury jeep / shared advance",
      "Super Luxury jeep / shared with entry",
      "Park entry",
    ],
    priceSummaryRows.map((r) => [
      `[${r.package}](${r.url})`,
      r.timing,
      r.luxuryPrice,
      r.superLuxuryPrice,
      r.ticketNote,
    ]),
  );
  const pickups = table(
    ["Pickup area", "Drive time", "Transfer"],
    pickupLocations.map((p) => [`[${p.town}](${p.url})`, p.driveTime, p.transferCost]),
  );
  return [
    header(),
    "## Key facts",
    "",
    keyFacts(),
    "",
    "## Yala safari prices",
    "",
    prices,
    "",
    "## Hotel pickup areas",
    "",
    pickups,
    "",
    "## Frequently asked questions",
    "",
    ...homeFaqs.flatMap((f) => [`**Q: ${md(f.q)}**`, "", `A: ${md(f.a)}`, ""]),
    ...orderedPages.map(({ page }) => pageMarkdown(page)),
    ...allBlogPosts.map((post) => blogPostMarkdown(post)),
  ].join("\n");
}
