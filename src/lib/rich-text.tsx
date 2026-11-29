import { Fragment, type ReactNode } from "react";

/**
 * Tiny inline formatter for content strings:
 *   [anchor](/path)  → <a>
 *   **bold**         → <strong>
 * Keeps content files plain TypeScript while allowing contextual internal links.
 */
const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

export function RichText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const m of text.matchAll(TOKEN)) {
    const idx = m.index ?? 0;
    if (idx > last) out.push(text.slice(last, idx));
    if (m[1] !== undefined && m[2] !== undefined) {
      const href = m[2];
      const external = /^https?:\/\//.test(href);
      out.push(
        <a
          key={key++}
          href={href}
          className="font-medium text-primary underline decoration-accent/60 underline-offset-2 hover:text-accent"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {m[1]}
        </a>,
      );
    } else if (m[3] !== undefined) {
      out.push(<strong key={key++}>{m[3]}</strong>);
    }
    last = idx + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <Fragment>{out}</Fragment>;
}

/** Plain-text version (for meta tags and JSON-LD). */
export const stripRich = (text: string) =>
  text.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");

