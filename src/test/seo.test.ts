import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import * as allPages from "@/data/pages";
import type { PageContent } from "@/data/pages/types";
import { JEEP_CAPACITY, JEEP_CAPACITY_WORDS } from "@/data/offers";
import { faqs, priceSummaryRows } from "@/data/content";
import { contentPageHead, sharedSafariPage, yalaSafariPricePage } from "@/data/pages";
import { allHomepageSchemas, allTouristTripSchemas, businessSchema } from "@/data/seo-schemas";
import { siteConfig } from "@/data/site-config";
import { pageHead, robotsContent } from "@/lib/seo";
import { trackWhatsappClick } from "@/lib/whatsapp";

describe("Search metadata", () => {
  it("uses the served origin, one clean canonical and matching social URLs", () => {
    expect(siteConfig.domain).toBe("https://www.yalaparksafari.com");
    const home = pageHead({
      title: "Home",
      description: "Visit",
      path: "/",
      schemas: allHomepageSchemas("Home", "Visit", faqs),
    });
    for (const [head, path] of [
      [home, "/"],
      [contentPageHead(sharedSafariPage), sharedSafariPage.path],
    ] as const) {
      const href = siteConfig.domain + path;
      expect(head.links).toEqual([{ rel: "canonical", href }]);
      expect(head.meta).toContainEqual({ property: "og:url", content: href });
      expect(head.meta).toContainEqual({
        name: "robots",
        content: expect.stringMatching(/^index, follow/),
      });
      expect(JSON.stringify(head)).not.toContain("https://yalaparksafari.com");
      const schemas = head.scripts.map((script) => JSON.parse(script.children));
      expect(schemas).toContainEqual(
        expect.objectContaining({ "@type": "WebPage", url: href, "@id": href + "#webpage" }),
      );
    }
  });

  it("keeps demo mode out of search results", () => {
    const original = siteConfig.demoMode;
    try {
      siteConfig.demoMode = true;
      expect(robotsContent()).toBe("noindex, nofollow");
    } finally {
      siteConfig.demoMode = original;
    }
  });

  it("omits unconfirmed business fields and stock guarantees", () => {
    const business = businessSchema();
    for (const field of [
      "geo",
      "openingHoursSpecification",
      "currenciesAccepted",
      "priceRange",
      "aggregateRating",
    ]) {
      expect(business).not.toHaveProperty(field);
    }
    if (!siteConfig.address.locality) expect(business).not.toHaveProperty("address");
    expect(JSON.stringify(allTouristTripSchemas())).not.toMatch(/InStock|availability/);
  });

  it("publishes the private tiers and ticket-inclusive shared rates shown in the price tables", () => {
    const trips = allTouristTripSchemas();
    const priceTable = JSON.stringify(yalaSafariPricePage.sections);
    const summary = JSON.stringify(priceSummaryRows);
    expect(priceSummaryRows).toHaveLength(5);
    const expected = [
      ["LKR 28,000", "LKR 32,000"],
      ["LKR 14,000", "LKR 17,000", "LKR 17,000", "LKR 19,000"],
      ["€45", "€65"],
    ];
    for (const [index, trip] of trips.entries()) {
      const prices = trip.offers.map((o) => {
        const amount =
          o.priceCurrency === "EUR" ? `€${o.price}` : `LKR ${o.price.toLocaleString("en-US")}`;
        expect(summary).toContain(amount);
        expect(priceTable).toContain(amount);
        expect(o.url).toBe(trip.url);
        return amount;
      });
      expect(prices.sort()).toEqual(expected[index]);
    }
    expect(trips).toHaveLength(3);
    for (const advance of ["LKR 8,000", "LKR 12,000"]) {
      expect(summary).toContain(advance + " advance");
      expect(priceTable).toContain(advance);
    }
  });
});

describe("Content hygiene", () => {
  const content = Object.values(allPages).filter(
    (value): value is PageContent => typeof value === "object",
  );

  it("keeps every meta description short enough to avoid truncation", () => {
    for (const page of content) {
      expect(page.description.length, page.path).toBeLessThanOrEqual(160);
    }
  });

  it("never hard-codes the jeep capacity in page copy", () => {
    const dir = resolve(process.cwd(), "src/data");
    const files = ["content.ts", "safaris.ts", "seo-schemas.ts"]
      .map((f) => resolve(dir, f))
      .concat(readdirSync(resolve(dir, "pages")).map((f) => resolve(dir, "pages", f)));
    for (const file of files) {
      // The literal capacity (digit or word) must come from JEEP_CAPACITY / JEEP_CAPACITY_WORDS.
      const capacity = new RegExp(
        `\\b(?:${JEEP_CAPACITY}|${JEEP_CAPACITY_WORDS})\\)?\\s*(?:\\*\\*)?\\s*(?:guests|people|passengers)\\b`,
        "i",
      );
      expect(readFileSync(file, "utf-8"), file).not.toMatch(capacity);
    }
    expect(JEEP_CAPACITY_WORDS).toBe(
      ["one", "two", "three", "four", "five", "six"][JEEP_CAPACITY - 1],
    );
  });
});

describe("Analytics configuration", () => {
  it("configures a valid GA4 measurement ID and forwards whatsapp_click events to gtag", () => {
    expect(siteConfig.analytics.gtmId).toBe("");
    expect(siteConfig.analytics.gaMeasurementId).toMatch(/^G-[A-Z0-9]+$/);
    const calls: unknown[][] = [];
    const win = window as Window & { gtag?: (...args: unknown[]) => void };
    win.gtag = (...args: unknown[]) => calls.push(args);
    try {
      trackWhatsappClick({ source: "form", packageKey: "full-day" });
      expect(calls).toEqual([
        ["event", "whatsapp_click", { source: "form", packageKey: "full-day", path: "/" }],
      ]);
    } finally {
      delete win.gtag;
    }
  });
});
