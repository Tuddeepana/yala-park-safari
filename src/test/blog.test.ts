import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { allBlogPosts, getBlogPost } from "@/lib/blog";
import { sitePages } from "@/data/pages/registry";
import { blogIndexSchema, blogPostingSchema, faqPageSchema } from "@/data/seo-schemas";

const validRoutes = new Set([
  "/",
  ...sitePages.map((p) => p.path),
  ...allBlogPosts.map((p) => p.path),
]);

describe("SEO blog system", () => {
  it("loads valid blog posts with unique slugs and existing images", () => {
    expect(allBlogPosts.length).toBeGreaterThanOrEqual(1);
    const slugs = new Set<string>();

    for (const post of allBlogPosts) {
      expect(slugs.has(post.slug)).toBe(false);
      slugs.add(post.slug);
      expect(post.metaDescription.length).toBeLessThanOrEqual(160);
      expect(existsSync(resolve(process.cwd(), "public", post.featuredImage.slice(1)))).toBe(true);
      expect(existsSync(resolve(process.cwd(), "public", post.ogImageResolved.slice(1)))).toBe(
        true,
      );

      if (post.featuredImageSrcSet) {
        for (const entry of post.featuredImageSrcSet.split(",")) {
          const imgPath = entry.trim().split(/\s+/)[0]!;
          expect(
            existsSync(resolve(process.cwd(), "public", imgPath.slice(1))),
            `Missing srcSet asset: ${imgPath}`,
          ).toBe(true);
        }
      }
    }
  });

  it("has zero broken internal links across all blog posts", () => {
    for (const post of allBlogPosts) {
      const html = [post.introHtml, post.bodyHtml, post.closingSection?.html ?? ""].join("\n");
      for (const match of html.matchAll(/href="(\/[^"]*)"/g)) {
        const cleanPath = match[1]!.split("#")[0] || "/";
        expect(
          validRoutes.has(cleanPath),
          `Broken internal link "${match[1]}" in ${post.slug}`,
        ).toBe(true);
      }
      for (const rel of post.relatedPages) {
        expect(validRoutes.has(rel), `Broken relatedPage "${rel}" in ${post.slug}`).toBe(true);
      }
    }
  });

  it("includes the first post from best-safari-parks-sri-lanka.pdf with FAQs and JSON-LD", () => {
    const post = getBlogPost("best-safari-parks-sri-lanka");
    expect(post).toBeDefined();
    expect(post!.title).toBe(
      "Best Safari Parks in Sri Lanka: Yala vs Udawalawe vs Wilpattu vs Minneriya",
    );
    expect(post!.primaryKeyword).toBe("safari park sri lanka");
    expect(post!.faqs).toHaveLength(5);
    expect(post!.closingSection?.heading).toBe("Book your Yala safari");

    const articleSchema = blogPostingSchema(post!);
    expect(articleSchema["@type"]).toBe("BlogPosting");
    expect(articleSchema.wordCount).toBeGreaterThan(800);

    const faqSchema = faqPageSchema(post!.faqs);
    expect(faqSchema.mainEntity).toHaveLength(5);

    const indexSchema = blogIndexSchema(allBlogPosts);
    expect(indexSchema["@type"]).toBe("Blog");
    expect(indexSchema.blogPost).toHaveLength(allBlogPosts.length);
  });
});
