import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { sitePages } from "@/data/pages/registry";
import { siteConfig } from "@/data/site-config";
import { buildLlmsFullTxt, buildLlmsTxt } from "@/lib/llms";

// The committed files must match the page data. After changing content or prices run
// `npm run llms` to regenerate public/llms.txt and public/llms-full.txt.
describe("llms.txt for AI assistants", () => {
  it("public/llms.txt is up to date", async () => {
    await expect(buildLlmsTxt()).toMatchFileSnapshot("../../public/llms.txt");
  });

  it("public/llms-full.txt is up to date", async () => {
    await expect(buildLlmsFullTxt()).toMatchFileSnapshot("../../public/llms-full.txt");
  });

  it("links every canonical page and only absolute site URLs", () => {
    const index = buildLlmsTxt();
    for (const page of sitePages) {
      expect(index, `llms.txt is missing ${page.path}`).toContain(
        `(${siteConfig.domain}${page.path === "/" ? "/" : page.path})`,
      );
    }
    for (const text of [index, buildLlmsFullTxt()]) {
      expect(text).not.toMatch(/\]\(\//);
      expect(text).not.toContain("undefined");
    }
  });

  it("lets AI search and assistant crawlers read the site", () => {
    const robots = readFileSync(resolve(process.cwd(), "public/robots.txt"), "utf-8");
    for (const bot of [
      "OAI-SearchBot",
      "ChatGPT-User",
      "GPTBot",
      "PerplexityBot",
      "ClaudeBot",
      "Claude-SearchBot",
      "Google-Extended",
    ]) {
      expect(robots, `robots.txt has no group for ${bot}`).toMatch(
        new RegExp(`User-agent: ${bot}\\r?\\nAllow: /`),
      );
    }
    expect(robots).not.toMatch(/^Disallow: \/\s*$/m);
  });
});
