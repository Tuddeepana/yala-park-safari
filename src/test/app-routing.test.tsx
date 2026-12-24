import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import * as pages from "@/data/pages";
import type { PageContent } from "@/data/pages/types";
import { allHomepageSchemas } from "@/data/seo-schemas";
import { allBlogPosts } from "@/lib/blog";
import { bookingLink, bookingSearch, pickupLabel } from "@/lib/booking-links";
import { sitePages } from "@/data/pages/registry";
import { siteConfig } from "@/data/site-config";
import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing & SEO sitemap coverage", () => {
  it("matches every registered SEO page and blog post instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    for (const page of sitePages) {
      const matches = router.matchRoutes(page.path);
      expect(matches.at(-1)?.routeId, `Route missing for ${page.path}`).not.toBe(rootRouteId);
    }
    for (const post of allBlogPosts) {
      const matches = router.matchRoutes(post.path);
      expect(matches.at(-1)?.routeId, `Blog route missing for ${post.path}`).not.toBe(rootRouteId);
    }
  });

  it("matches the exact canonical set and reviewed content dates in valid XML", () => {
    const source = readFileSync(resolve(process.cwd(), "public/sitemap.xml"), "utf-8");
    const xml = new DOMParser().parseFromString(source, "application/xml");
    expect(xml.querySelector("parsererror")).toBeNull();
    const ns = "http://www.sitemaps.org/schemas/sitemap/0.9";
    expect(xml.documentElement.namespaceURI).toBe(ns);
    const urls = Array.from(xml.getElementsByTagNameNS(ns, "url"));
    const locations = urls.map((entry) => entry.getElementsByTagNameNS(ns, "loc")[0]?.textContent);
    expect(new Set(locations).size).toBe(urls.length);
    const expectedPaths = [...sitePages.map((p) => p.path), ...allBlogPosts.map((p) => p.path)];
    expect(locations.sort()).toEqual(expectedPaths.map((p) => siteConfig.domain + p).sort());
    const homeDate = allHomepageSchemas("Home", "Description", []).flatMap((schema) =>
      "dateModified" in schema ? [schema.dateModified] : [],
    )[0];
    const latestBlogDate = allBlogPosts[0]?.updatedDate;
    const content = Object.values(pages).filter(
      (value): value is PageContent => typeof value === "object",
    );
    const today = new Intl.DateTimeFormat("en-CA", { timeZone: siteConfig.timezone }).format(
      new Date(),
    );
    for (const entry of urls) {
      const path = new URL(entry.getElementsByTagNameNS(ns, "loc")[0]!.textContent!).pathname;
      const date = entry.getElementsByTagNameNS(ns, "lastmod")[0]?.textContent;
      const expectedDate =
        path === "/"
          ? homeDate
          : path === "/blog"
            ? latestBlogDate
            : allBlogPosts.find((p) => p.path === path)?.updatedDate ??
              content.find((page) => page.path === path)?.updated;
      expect(date).toBe(expectedDate);
      expect(new Date(date!).toISOString().slice(0, 10)).toBe(date);
      expect(date! <= today).toBe(true);
    }
    expect(readFileSync(resolve(process.cwd(), "public/robots.txt"), "utf-8")).toContain(
      `Sitemap: ${siteConfig.domain}/sitemap.xml`,
    );
  });

  it("preserves only an allowed package and registered pickup town on quote links", () => {
    expect(bookingLink(pages.sharedSafariPage)).toBe("/?safari=shared#book");
    expect(bookingLink(pages.fullDaySafariPage)).toBe("/?safari=full-day#book");
    expect(bookingLink(pages.mirissaPickupPage)).toBe("/?safari=half-day&pickup=mirissa#book");
    expect(bookingLink(pages.aboutPage)).toBe("/#book");
    const search = bookingSearch({ safari: "half-day", pickup: "mirissa", notes: "private" });
    expect(search).toEqual({ safari: "half-day", pickup: "mirissa" });
    expect(pickupLabel(search.pickup)).toBe("Mirissa");
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes("/", {
      safari: "unknown",
      pickup: "hotel and guest details",
      utm_source: "check",
    });
    expect(matches.at(-1)?.search).toStrictEqual({
      safari: undefined,
      pickup: undefined,
      utm_source: "check",
    });
    expect(bookingSearch({ safari: ["shared"], pickup: "mirissa#other" })).toStrictEqual({
      safari: undefined,
      pickup: undefined,
    });
  });
});
