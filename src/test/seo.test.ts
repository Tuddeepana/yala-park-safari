import { describe, expect, it } from "vitest";
import { faqs, priceSummaryRows } from "@/data/content";
import { contentPageHead, sharedSafariPage, yalaSafariPricePage } from "@/data/pages";
import { allHomepageSchemas, allTouristTripSchemas, businessSchema } from "@/data/seo-schemas";
import { siteConfig } from "@/data/site-config";
import { pageHead, robotsContent } from "@/lib/seo";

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
