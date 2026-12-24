import { createFileRoute } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { BlogCard } from "@/components/blog/BlogCard";
import { BOOKING_FORM_HREF, InlineBookingCta } from "@/components/blog/BookingCta";
import { allBlogPosts } from "@/lib/blog";
import { pageHead } from "@/lib/seo";
import {
  blogIndexSchema,
  breadcrumbSchema,
  businessSchema,
  webPageSchema,
} from "@/data/seo-schemas";

const BLOG_TITLE = "Yala Safari Blog & Sri Lanka Wildlife Guides | Yala Park Safari";
const BLOG_DESC =
  "Local guides to Sri Lanka safari parks, leopard tracking in Yala National Park, seasonal travel tips and jeep safari planning from our Tissamaharama team.";

const latestUpdated = allBlogPosts[0]?.updatedDate ?? "2026-12-24";

export const Route = createFileRoute("/blog/")({
  head: () =>
    pageHead({
      title: BLOG_TITLE,
      description: BLOG_DESC,
      path: "/blog",
      schemas: [
        businessSchema(),
        webPageSchema({
          title: BLOG_TITLE,
          description: BLOG_DESC,
          path: "/blog",
          dateModified: latestUpdated,
        }),
        breadcrumbSchema(["/", "/blog"], "Blog"),
        blogIndexSchema(allBlogPosts),
      ],
    }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <SiteLayout quoteHref={BOOKING_FORM_HREF}>
      <header className="bg-card">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-6">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
              <li>
                <a href="/" className="hover:text-accent">
                  Home
                </a>
              </li>
              <li className="flex items-center gap-1">
                <ChevronRight className="h-3 w-3" aria-hidden />
                <span aria-current="page" className="font-medium text-foreground">
                  Blog
                </span>
              </li>
            </ol>
          </nav>

          <p className="eyebrow mt-8">Local wildlife &amp; safari guides</p>
          <h1 className="mt-3 text-4xl leading-tight sm:text-5xl">
            Yala Safari Blog &amp; Park Guides
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Practical guides written by our Tissamaharama driver and tracker team to help you
            compare Sri Lanka&apos;s national parks, time your visit and plan a smooth Yala jeep
            safari.
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {allBlogPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>

        <InlineBookingCta className="mt-12" />
      </section>
    </SiteLayout>
  );
}
