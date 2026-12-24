import { Calendar, ChevronRight, Clock, User } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import {
  BOOKING_FORM_HREF,
  ClosingBookingButtons,
  InlineBookingCta,
  MobileStickyBookingBar,
  SidebarBookingCta,
} from "@/components/blog/BookingCta";
import { BlogCard } from "@/components/blog/BlogCard";
import { pageLabel } from "@/data/pages/registry";
import type { BlogPost } from "@/lib/blog";

const fmtDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export function BlogPostLayout({ post, morePosts }: { post: BlogPost; morePosts: BlogPost[] }) {
  return (
    <SiteLayout quoteHref={BOOKING_FORM_HREF}>
      <article className="pb-20 lg:pb-0">
        {/* Header */}
        <header className="bg-card">
          <div className="mx-auto max-w-4xl px-4 pb-10 pt-6">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
                <li className="flex items-center gap-1">
                  <a href="/" className="hover:text-accent">
                    Home
                  </a>
                </li>
                <li className="flex items-center gap-1">
                  <ChevronRight className="h-3 w-3" aria-hidden />
                  <a href="/blog" className="hover:text-accent">
                    Blog
                  </a>
                </li>
                <li className="flex items-center gap-1">
                  <ChevronRight className="h-3 w-3" aria-hidden />
                  <span aria-current="page" className="font-medium text-foreground">
                    {post.title}
                  </span>
                </li>
              </ol>
            </nav>

            <div className="mt-6">
              <span className="demo-badge">{post.category}</span>
              <h1 className="mt-3 text-3xl leading-tight sm:text-4xl lg:text-5xl">{post.title}</h1>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-4 w-4 text-accent" aria-hidden />
                  By{" "}
                  <a
                    href="/about"
                    className="font-medium text-primary underline decoration-accent/60 underline-offset-2 hover:text-accent"
                  >
                    {post.author}
                  </a>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-accent" aria-hidden />
                  Published <time dateTime={post.publishDate}>{fmtDate(post.publishDate)}</time>
                  {post.updatedDate !== post.publishDate && (
                    <>
                      {" "}
                      · Updated <time dateTime={post.updatedDate}>{fmtDate(post.updatedDate)}</time>
                    </>
                  )}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-accent" aria-hidden />
                  {post.readingTimeMinutes} min read
                </span>
              </div>
            </div>

            <figure className="mt-8">
              <img
                src={post.featuredImage}
                srcSet={post.featuredImageSrcSet}
                sizes="(min-width: 960px) 864px, calc(100vw - 32px)"
                alt={post.featuredImageAlt}
                width={post.featuredImageWidth}
                height={post.featuredImageHeight}
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/3] w-full rounded-xl object-cover shadow-[var(--shadow-card)]"
              />
              <figcaption className="mt-2 text-xs text-muted-foreground">
                {post.featuredImageAlt}
              </figcaption>
            </figure>
          </div>
        </header>

        {/* Body + Sticky Sidebar */}
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0 max-w-3xl">
            {/* Opening paragraphs + inline booking CTA */}
            <div className="blog-prose" dangerouslySetInnerHTML={{ __html: post.introHtml }} />
            <InlineBookingCta />

            {/* Mobile Table of Contents */}
            {post.headings.length > 0 && (
              <nav
                aria-label="On this page"
                className="my-8 rounded-xl border border-border bg-card p-5 lg:hidden"
              >
                <p className="text-xs font-bold uppercase tracking-wide text-accent">
                  On this page
                </p>
                <ol className="mt-3 space-y-1.5 text-sm">
                  {post.headings.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="hover:text-accent">
                        {h.text}
                      </a>
                    </li>
                  ))}
                  {post.closingSection && (
                    <li>
                      <a href="#book-your-yala-safari" className="hover:text-accent">
                        {post.closingSection.heading}
                      </a>
                    </li>
                  )}
                </ol>
              </nav>
            )}

            {/* Main article body */}
            <div className="blog-prose" dangerouslySetInnerHTML={{ __html: post.bodyHtml }} />

            {/* Closing booking section */}
            {post.closingSection && (
              <section
                id="book-your-yala-safari"
                className="mt-12 scroll-mt-24 rounded-2xl border border-accent/40 bg-gold-soft p-6 sm:p-8"
              >
                <h2 className="text-2xl sm:text-3xl">{post.closingSection.heading}</h2>
                <div
                  className="blog-prose mt-3"
                  dangerouslySetInnerHTML={{ __html: post.closingSection.html }}
                />
                <ClosingBookingButtons postTitle={post.title} />
              </section>
            )}

            {/* Tags */}
            <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-border pt-6">
              <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                Topics:
              </span>
              {post.tags.map((tag) => (
                <span key={tag} className="demo-badge">
                  {tag}
                </span>
              ))}
            </div>

            {/* Related site guides */}
            {post.relatedPages.length > 0 && (
              <nav aria-label="Related guides" className="mt-10">
                <h2 className="text-2xl">Keep planning your Yala safari</h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {post.relatedPages.map((p) => (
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

            {/* More blog posts when available */}
            {morePosts.length > 0 && (
              <section aria-label="More from our blog" className="mt-12">
                <h2 className="text-2xl">More from our safari blog</h2>
                <div className="mt-5 grid gap-6 sm:grid-cols-2">
                  {morePosts.map((other) => (
                    <BlogCard key={other.slug} post={other} />
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Desktop sticky sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
              {post.headings.length > 0 && (
                <nav
                  aria-label="On this page"
                  className="rounded-xl border border-border bg-card p-5"
                >
                  <p className="text-xs font-bold uppercase tracking-wide text-accent">
                    On this page
                  </p>
                  <ol className="mt-3 space-y-2 text-sm">
                    {post.headings.map((h) => (
                      <li key={h.id}>
                        <a href={`#${h.id}`} className="text-muted-foreground hover:text-accent">
                          {h.text}
                        </a>
                      </li>
                    ))}
                    {post.closingSection && (
                      <li>
                        <a
                          href="#book-your-yala-safari"
                          className="font-medium text-primary hover:text-accent"
                        >
                          {post.closingSection.heading}
                        </a>
                      </li>
                    )}
                  </ol>
                </nav>
              )}
              <SidebarBookingCta />
            </div>
          </aside>
        </div>
      </article>
      <MobileStickyBookingBar />
    </SiteLayout>
  );
}
