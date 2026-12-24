import { Marked, Renderer } from "marked";
import { z } from "zod";

export interface BlogHeading {
  id: string;
  text: string;
}

export interface BlogFaq {
  q: string;
  a: string;
}

const frontmatterSchema = z.object({
  title: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase kebab-case"),
  metaTitle: z.string().min(1),
  metaDescription: z.string().min(1).max(160),
  excerpt: z.string().min(1),
  author: z.string().min(1),
  publishDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  updatedDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  category: z.string().min(1),
  tags: z.array(z.string().min(1)).min(1),
  featuredImage: z.string().startsWith("/blog/images/"),
  featuredImageAlt: z.string().min(1),
  featuredImageWidth: z.number().int().positive().default(1200),
  featuredImageHeight: z.number().int().positive().default(800),
  featuredImageSrcSet: z.string().optional(),
  ogImage: z.string().startsWith("/blog/images/").optional(),
  primaryKeyword: z.string().min(1),
  secondaryKeywords: z.array(z.string().min(1)).default([]),
  relatedPages: z.array(z.string().startsWith("/")).default([]),
});

export type BlogFrontmatter = z.infer<typeof frontmatterSchema>;

export interface BlogPost extends BlogFrontmatter {
  path: string;
  ogImageResolved: string;
  /** Markdown body without frontmatter */
  markdown: string;
  /** HTML for opening paragraphs before the first H2 */
  introHtml: string;
  /** HTML for main article sections (from first H2 up to closing booking heading) */
  bodyHtml: string;
  /** Closing CTA heading & HTML (extracted from the final "## Book ..." section if present) */
  closingSection: { heading: string; html: string } | null;
  headings: BlogHeading[];
  faqs: BlogFaq[];
  wordCount: number;
  readingTimeMinutes: number;
}

function unquote(v: string): string {
  const s = v.trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1);
  }
  return s;
}

function parseFrontmatter(
  raw: string,
  filePath: string,
): { data: Record<string, unknown>; body: string } {
  const normalized = raw.replace(/\r\n/g, "\n");
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    throw new Error(`Missing YAML frontmatter in blog post: ${filePath}`);
  }
  const yaml = match[1]!;
  const body = match[2]!.trim();

  const data: Record<string, unknown> = {};
  let currentArrayKey: string | null = null;

  for (const rawLine of yaml.split("\n")) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    if (trimmed.startsWith("- ") && currentArrayKey) {
      const list = data[currentArrayKey];
      if (!Array.isArray(list)) {
        throw new Error(`Unexpected list item under "${currentArrayKey}" in ${filePath}`);
      }
      list.push(unquote(trimmed.slice(2)));
      continue;
    }

    const kv = rawLine.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!kv) {
      throw new Error(`Invalid frontmatter line "${rawLine}" in ${filePath}`);
    }
    const key = kv[1]!;
    const rest = kv[2]!.trim();

    if (rest === "") {
      currentArrayKey = key;
      data[key] = [];
    } else {
      currentArrayKey = null;
      if (/^\d+$/.test(rest)) {
        data[key] = Number(rest);
      } else {
        data[key] = unquote(rest);
      }
    }
  }

  return { data, body };
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function stripHtmlAndMd(text: string): string {
  return text
    .replace(/<[^>]+>/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .trim();
}

function extractFaqs(markdown: string): BlogFaq[] {
  const tokens = new Marked().lexer(markdown);
  const faqs: BlogFaq[] = [];
  let inFaqSection = false;
  let currentQ: string | null = null;
  let currentA: string[] = [];

  const flush = () => {
    if (currentQ && currentA.length > 0) {
      faqs.push({ q: currentQ, a: stripHtmlAndMd(currentA.join(" ")) });
    }
    currentQ = null;
    currentA = [];
  };

  for (const token of tokens) {
    if (token.type === "heading" && token.depth <= 2) {
      if (inFaqSection) {
        flush();
        break;
      }
      if (token.depth === 2 && token.text.trim().toLowerCase() === "frequently asked questions") {
        inFaqSection = true;
      }
      continue;
    }
    if (!inFaqSection) continue;

    if (token.type === "heading" && token.depth === 3) {
      flush();
      currentQ = stripHtmlAndMd(token.text);
    } else if (currentQ && "text" in token && typeof token.text === "string") {
      currentA.push(token.text.replace(/\s+/g, " ").trim());
    }
  }
  flush();
  return faqs;
}

function splitMarkdownSections(markdown: string): {
  introMd: string;
  bodyMd: string;
  closing: { heading: string; md: string } | null;
} {
  const firstH2 = markdown.search(/^## /m);
  if (firstH2 === -1) {
    return { introMd: markdown, bodyMd: "", closing: null };
  }
  const introMd = markdown.slice(0, firstH2).trim();
  const rest = markdown.slice(firstH2).trim();

  // Extract the final "## Book ..." section so the layout can attach booking buttons directly beneath it.
  const closingMatch = rest.match(/\n(## Book[^\n]*)\n([\s\S]*)$/);
  if (closingMatch && closingMatch.index !== undefined) {
    const bodyMd = rest.slice(0, closingMatch.index).trim();
    const heading = closingMatch[1]!.replace(/^##\s+/, "").trim();
    const md = closingMatch[2]!.trim();
    return { introMd, bodyMd, closing: { heading, md } };
  }

  return { introMd, bodyMd: rest, closing: null };
}

function renderMarkdown(markdown: string, collectHeadings?: BlogHeading[]): string {
  if (!markdown) return "";
  const seenIds = new Map<string, number>();
  const renderer = new Renderer();

  renderer.heading = function ({ tokens, depth }) {
    const inner = this.parser.parseInline(tokens);
    const plain = stripHtmlAndMd(inner);
    const base = slugifyHeading(plain) || `section-${depth}`;
    const count = seenIds.get(base) ?? 0;
    seenIds.set(base, count + 1);
    const id = count === 0 ? base : `${base}-${count + 1}`;
    if (depth === 2 && collectHeadings) {
      collectHeadings.push({ id, text: plain });
    }
    return `<h${depth} id="${id}">${inner}</h${depth}>\n`;
  };

  renderer.table = function (token) {
    const headerCells = token.header
      .map((cell) => {
        const align = cell.align ? ` style="text-align:${cell.align}"` : "";
        return `<th scope="col"${align}>${this.parser.parseInline(cell.tokens)}</th>`;
      })
      .join("");
    const bodyRows = token.rows
      .map((row) => {
        const cells = row
          .map((cell, i) => {
            const align = cell.align ? ` style="text-align:${cell.align}"` : "";
            const content = this.parser.parseInline(cell.tokens);
            return i === 0
              ? `<th scope="row"${align}>${content}</th>`
              : `<td${align}>${content}</td>`;
          })
          .join("");
        return `<tr>${cells}</tr>`;
      })
      .join("");
    return `<div class="blog-table-wrap"><table><thead><tr>${headerCells}</tr></thead><tbody>${bodyRows}</tbody></table></div>\n`;
  };

  renderer.link = function ({ href, title, tokens }) {
    const text = this.parser.parseInline(tokens);
    const titleAttr = title ? ` title="${title}"` : "";
    const external = /^https?:\/\//.test(href);
    const rel = external ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a href="${href}"${titleAttr}${rel}>${text}</a>`;
  };

  const instance = new Marked({ gfm: true, breaks: false, renderer });
  return instance.parse(markdown) as string;
}

function loadAllPosts(): BlogPost[] {
  const modules = import.meta.glob("../content/blog/*.md", {
    eager: true,
    query: "?raw",
    import: "default",
  }) as Record<string, string>;

  const seenSlugs = new Set<string>();
  const posts: BlogPost[] = [];

  for (const [filePath, raw] of Object.entries(modules)) {
    const fileName = filePath.split("/").pop() ?? "";
    if (fileName.startsWith("_")) continue;

    const { data, body } = parseFrontmatter(raw, filePath);
    const parsed = frontmatterSchema.parse(data);

    const expectedFile = `${parsed.slug}.md`;
    if (fileName !== expectedFile) {
      throw new Error(`Blog slug "${parsed.slug}" must match filename "${fileName}"`);
    }
    if (seenSlugs.has(parsed.slug)) {
      throw new Error(`Duplicate blog slug "${parsed.slug}"`);
    }
    seenSlugs.add(parsed.slug);

    const { introMd, bodyMd, closing } = splitMarkdownSections(body);
    const headings: BlogHeading[] = [];
    const introHtml = renderMarkdown(introMd);
    const bodyHtml = renderMarkdown(bodyMd, headings);
    const closingSection = closing
      ? { heading: closing.heading, html: renderMarkdown(closing.md) }
      : null;

    const plainText = stripHtmlAndMd(body);
    const wordCount = plainText.split(/\s+/).filter(Boolean).length;
    const readingTimeMinutes = Math.max(1, Math.ceil(wordCount / 200));

    posts.push({
      ...parsed,
      path: `/blog/${parsed.slug}`,
      ogImageResolved: parsed.ogImage ?? parsed.featuredImage,
      markdown: body,
      introHtml,
      bodyHtml,
      closingSection,
      headings,
      faqs: extractFaqs(body),
      wordCount,
      readingTimeMinutes,
    });
  }

  return posts.sort((a, b) => b.publishDate.localeCompare(a.publishDate));
}

export const allBlogPosts: BlogPost[] = loadAllPosts();

export function getBlogPost(slug: string): BlogPost | undefined {
  return allBlogPosts.find((p) => p.slug === slug);
}
