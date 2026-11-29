import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { sitePages } from "@/data/pages/registry";
import { siteConfig } from "@/data/site-config";
import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing & SEO sitemap coverage", () => {
  it("matches every registered SEO page instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    for (const page of sitePages) {
      const matches = router.matchRoutes(page.path);
      expect(matches.at(-1)?.routeId, `Route missing for ${page.path}`).not.toBe(rootRouteId);
    }
  });

  it("includes every registered SEO page in public/sitemap.xml", () => {
    const sitemap = readFileSync(resolve(process.cwd(), "public/sitemap.xml"), "utf-8");
    for (const page of sitePages) {
      const expectedLoc = `<loc>${siteConfig.domain}${page.path}</loc>`;
      expect(sitemap).toContain(expectedLoc);
    }
  });
});
