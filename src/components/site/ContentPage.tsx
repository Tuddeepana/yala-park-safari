import { bookingLink } from "@/lib/booking-links";
import { ChevronRight, Info, Lightbulb, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { SiteLayout, useOpenWhatsapp, WhatsAppContact } from "@/components/site/SiteLayout";
import { RichText } from "@/lib/rich-text";
import { pageLabel } from "@/data/pages/registry";
import type { Block, PageContent } from "@/data/pages/types";
import { cn } from "@/lib/utils";

/** Breadcrumb trail for a content page: Home › [parent] › current */
export const breadcrumbPaths = (page: Pick<PageContent, "path" | "parent">) => [
  "/",
  ...(page.parent ? [page.parent] : []),
  page.path,
];

const fmtUpdated = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return (
        <p className="mt-4 leading-relaxed">
          <RichText text={block.text} />
        </p>
      );
    case "h3":
      return <h3 className="mt-8 text-xl sm:text-2xl">{block.text}</h3>;
    case "list": {
      const Tag = block.ordered ? "ol" : "ul";
      return (
        <Tag
          className={cn(
            "mt-4 space-y-2 pl-5 leading-relaxed",
            block.ordered ? "list-decimal" : "list-disc",
          )}
        >
          {block.items.map((item, i) => (
            <li key={i} className="pl-1 marker:text-accent">
              <RichText text={item} />
            </li>
          ))}
        </Tag>
      );
    }
    case "table":
      return (
        <div className="mt-6 overflow-x-auto rounded-xl border border-border bg-card">
          <table className="w-full min-w-[520px] text-left text-sm">
            {block.caption && (
              <caption className="px-4 pt-4 text-left text-sm font-semibold text-primary">
                {block.caption}
              </caption>
            )}
            <thead>
              <tr className="border-b border-border">
                {block.head.map((h, i) => (
                  <th key={i} scope="col" className="px-4 py-3 font-semibold text-primary">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-b border-border/70 last:border-0">
                  {row.map((cell, c) =>
                    c === 0 ? (
                      <th key={c} scope="row" className="px-4 py-3 font-medium">
                        <RichText text={cell} />
                      </th>
                    ) : (
                      <td key={c} className="px-4 py-3 text-muted-foreground">
                        <RichText text={cell} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "callout": {
      const tone = block.tone ?? "info";
      const Icon = tone === "warning" ? TriangleAlert : tone === "tip" ? Lightbulb : Info;
      return (
        <aside
          className={cn(
            "mt-6 flex gap-3 rounded-xl border p-4 text-sm leading-relaxed",
            tone === "warning"
              ? "border-destructive/30 bg-destructive/5"
              : "border-accent/40 bg-gold-soft",
          )}
        >
          <Icon
            className={cn(
              "mt-0.5 h-5 w-5 shrink-0",
              tone === "warning" ? "text-destructive" : "text-accent",
            )}
            aria-hidden
          />
          <div>
            {block.title && <p className="font-semibold text-primary">{block.title}</p>}
            <p className={block.title ? "mt-1" : undefined}>
              <RichText text={block.text} />
            </p>
          </div>
        </aside>
      );
    }
    case "image":
      return (
        <figure className="mt-6">
          <img
            src={block.image.src}
            alt={block.image.alt}
            title={block.image.title}
            width={block.image.width ?? 1200}
            height={block.image.height ?? 800}
            loading="lazy"
            decoding="async"
            className="max-h-[520px] w-full rounded-xl object-cover"
          />
          {block.caption && (
            <figcaption className="mt-2 text-sm text-muted-foreground">{block.caption}</figcaption>
          )}
        </figure>
      );
  }
}

function CtaBand({ page }: { page: PageContent }) {
  const openWhatsapp = useOpenWhatsapp();
  if (!page.cta) return null;
  const msg = `Hello Yala Park Safari,\nI'm reading your "${page.breadcrumb}" page and would like to ask about a Yala safari.`;
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-4xl px-4 py-14 text-center">
        <h2 className="text-3xl text-primary-foreground sm:text-4xl">{page.cta.heading}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-primary-foreground/85">
          <RichText text={page.cta.text} />
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button variant="whatsapp" size="lg" onClick={() => openWhatsapp(msg, "content")}>
            <WhatsAppIcon className="h-5 w-5" /> Ask on WhatsApp
          </Button>
          <Button asChild variant="heroOutline" size="lg">
            <a href={bookingLink(page)}>Build your safari quote</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function ContentPage({ page }: { page: PageContent }) {
  const crumbs = breadcrumbPaths(page);
  const showToc = page.sections.length >= 4;

  return (
    <SiteLayout quoteHref={bookingLink(page)}>
      <article>
        {/* Hero */}
        <header className="bg-card">
          <div className="mx-auto max-w-6xl px-4 pb-12 pt-6">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
                {crumbs.map((p, i) => (
                  <li key={p} className="flex items-center gap-1">
                    {i > 0 && <ChevronRight className="h-3 w-3" aria-hidden />}
                    {i === crumbs.length - 1 ? (
                      <span aria-current="page" className="font-medium text-foreground">
                        {page.breadcrumb}
                      </span>
                    ) : (
                      <a href={p} className="hover:text-accent">
                        {pageLabel(p)}
                      </a>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
            <div
              className={cn("mt-8 grid items-center gap-10", page.heroImage && "md:grid-cols-2")}
            >
              <div>
                <p className="eyebrow">{page.eyebrow}</p>
                <h1 className="mt-3 text-4xl leading-tight sm:text-5xl">{page.h1}</h1>
                {page.intro.map((t, i) => (
                  <p key={i} className="mt-4 text-lg leading-relaxed text-muted-foreground">
                    <RichText text={t} />
                  </p>
                ))}
                {page.path === "/contact" && (
                  <div className="mt-4">
                    <WhatsAppContact source="contact" />
                  </div>
                )}
                <p className="mt-4 text-xs text-muted-foreground">
                  Last updated {fmtUpdated(page.updated)}
                </p>
              </div>
              {page.heroImage && (
                <img
                  src={page.heroImage.src}
                  srcSet={page.heroImage.srcSet}
                  sizes="(min-width: 1152px) 540px, (min-width: 768px) calc(50vw - 36px), calc(100vw - 32px)"
                  alt={page.heroImage.alt}
                  title={page.heroImage.title}
                  width={page.heroImage.width ?? 1200}
                  height={page.heroImage.height ?? 800}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/3] w-full rounded-xl object-cover shadow-[var(--shadow-card)]"
                />
              )}
            </div>
            {page.quickFacts && page.quickFacts.length > 0 && (
              <dl className="mt-10 grid gap-4 rounded-xl border border-border bg-background p-5 sm:grid-cols-2 lg:grid-cols-4">
                {page.quickFacts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-xs font-bold uppercase tracking-wide text-accent">
                      {f.label}
                    </dt>
                    <dd className="mt-1 font-medium">
                      <RichText text={f.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </header>

        {/* Body */}
        <div className="mx-auto max-w-3xl px-4 py-14">
          {showToc && (
            <nav
              aria-label="On this page"
              className="mb-12 rounded-xl border border-border bg-card p-5"
            >
              <p className="text-sm font-bold uppercase tracking-wide text-accent">On this page</p>
              <ol className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
                {page.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="hover:text-accent">
                      {s.heading}
                    </a>
                  </li>
                ))}
                {page.faqs && page.faqs.length > 0 && (
                  <li>
                    <a href="#faq" className="hover:text-accent">
                      Frequently asked questions
                    </a>
                  </li>
                )}
              </ol>
            </nav>
          )}

          {page.sections.map((s) => (
            <section key={s.id} id={s.id} className="mb-14 scroll-mt-24">
              <h2 className="text-3xl">{s.heading}</h2>
              {s.blocks.map((b, i) => (
                <BlockView key={i} block={b} />
              ))}
            </section>
          ))}

          {page.faqs && page.faqs.length > 0 && (
            <section id="faq" className="mb-14 scroll-mt-24">
              <h2 className="text-3xl">Frequently asked questions</h2>
              <Accordion type="single" collapsible className="mt-6">
                {page.faqs.map((f, i) => (
                  <AccordionItem key={i} value={`f${i}`}>
                    <AccordionTrigger className="text-left text-base font-semibold">
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent
                      forceMount
                      className="text-muted-foreground data-[state=closed]:hidden"
                    >
                      <RichText text={f.a} />
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          )}

          {page.related.length > 0 && (
            <nav aria-label="Related pages">
              <h2 className="text-2xl">Keep planning your Yala safari</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {page.related.map((p) => (
                  <li key={p}>
                    <a
                      href={p}
                      className="flex items-center justify-between rounded-xl border border-border bg-card p-4 font-medium hover:border-accent hover:text-accent"
                    >
                      {pageLabel(p)}
                      <ChevronRight className="h-4 w-4" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        <CtaBand page={page} />
      </article>
    </SiteLayout>
  );
}
