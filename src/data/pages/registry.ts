import type { SafariId } from "@/data/safaris";
import { allBlogPosts } from "@/lib/blog";

/**
 * Single source of truth for every indexable page.
 * Used by the header/footer navigation, related-link labels and the sitemap test
 * (src/test/app-routing.test.tsx checks exact canonical URLs and content dates).
 */
export type PageGroup = "home" | "tours" | "plan" | "guides" | "pickup" | "company";

export interface SitePage {
  path: string;
  label: string;
  group: PageGroup;
  priority: number;
  changefreq: "weekly" | "monthly";
}

export const sitePages: SitePage[] = [
  { path: "/", label: "Home", group: "home", priority: 1.0, changefreq: "weekly" },

  {
    path: "/yala-safari-tours",
    label: "Yala Safari Tours",
    group: "tours",
    priority: 0.9,
    changefreq: "monthly",
  },
  {
    path: "/yala-safari-tours/full-day",
    label: "Full-Day Yala Safari",
    group: "tours",
    priority: 0.8,
    changefreq: "monthly",
  },
  {
    path: "/yala-safari-tours/half-day",
    label: "Half-Day Yala Safari",
    group: "tours",
    priority: 0.8,
    changefreq: "monthly",
  },
  {
    path: "/yala-safari-tours/shared",
    label: "Shared Yala Safari",
    group: "tours",
    priority: 0.8,
    changefreq: "monthly",
  },
  {
    path: "/leopard-safari-sri-lanka",
    label: "Leopard Safari Sri Lanka",
    group: "tours",
    priority: 0.8,
    changefreq: "monthly",
  },
  {
    path: "/yala-safari-price",
    label: "Yala Safari Price",
    group: "tours",
    priority: 0.9,
    changefreq: "monthly",
  },

  {
    path: "/yala-national-park",
    label: "Yala National Park Guide",
    group: "plan",
    priority: 0.9,
    changefreq: "monthly",
  },
  {
    path: "/best-time-to-visit-yala",
    label: "Best Time to Visit Yala",
    group: "plan",
    priority: 0.7,
    changefreq: "monthly",
  },
  {
    path: "/yala-safari-pickup",
    label: "Hotel Pickup Locations",
    group: "plan",
    priority: 0.7,
    changefreq: "monthly",
  },

  {
    path: "/yala-safari-cost-per-person",
    label: "Yala Safari Cost Per Person",
    group: "guides",
    priority: 0.8,
    changefreq: "monthly",
  },
  {
    path: "/yala-block-1-vs-block-5",
    label: "Yala Block 1 vs Block 5",
    group: "guides",
    priority: 0.7,
    changefreq: "monthly",
  },
  {
    path: "/blog",
    label: "Safari Blog",
    group: "guides",
    priority: 0.8,
    changefreq: "weekly",
  },
  {
    path: "/yala-safari-with-kids",
    label: "Yala Safari With Kids",
    group: "guides",
    priority: 0.6,
    changefreq: "monthly",
  },
  {
    path: "/what-to-wear-on-yala-safari",
    label: "What to Wear on a Yala Safari",
    group: "guides",
    priority: 0.6,
    changefreq: "monthly",
  },

  {
    path: "/yala-safari-pickup/tissamaharama",
    label: "Tissamaharama",
    group: "pickup",
    priority: 0.6,
    changefreq: "monthly",
  },
  {
    path: "/yala-safari-pickup/kataragama",
    label: "Kataragama",
    group: "pickup",
    priority: 0.6,
    changefreq: "monthly",
  },
  {
    path: "/yala-safari-pickup/mirissa",
    label: "Mirissa",
    group: "pickup",
    priority: 0.6,
    changefreq: "monthly",
  },
  {
    path: "/yala-safari-pickup/udawalawe",
    label: "Udawalawe",
    group: "pickup",
    priority: 0.6,
    changefreq: "monthly",
  },
  {
    path: "/yala-safari-pickup/south-coast",
    label: "Bentota, Tangalle & South Coast",
    group: "pickup",
    priority: 0.6,
    changefreq: "monthly",
  },

  { path: "/about", label: "About Us", group: "company", priority: 0.6, changefreq: "monthly" },
  { path: "/contact", label: "Contact", group: "company", priority: 0.6, changefreq: "monthly" },
];

export const pageLabel = (path: string) =>
  sitePages.find((p) => p.path === path)?.label ??
  allBlogPosts.find((p) => p.path === path)?.title ??
  path;
export const pagesInGroup = (g: PageGroup) => sitePages.filter((p) => p.group === g);

/** Dedicated landing page for each bookable safari. */
export const safariPagePath: Record<SafariId, string> = {
  "full-day": "/yala-safari-tours/full-day",
  "half-day": "/yala-safari-tours/half-day",
  shared: "/yala-safari-tours/shared",
};
