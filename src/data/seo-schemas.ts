import {
  privatePackages,
  sharedPackages,
  vehicles,
  formatLkr,
  JEEP_CAPACITY_WORDS,
} from "./offers";
import { siteConfig } from "./site-config";
import { safaris, type Safari } from "./safaris";
import { safariPagePath, pageLabel } from "./pages/registry";
import type { Faq } from "./pages/types";
import type { BlogPost } from "@/lib/blog";
import { stripRich } from "@/lib/rich-text";
import { OG_IMAGE, absUrl } from "@/lib/seo";

/**
 * Structured data (JSON-LD) generators.
 * One business entity (`#business`) is referenced by every other schema via @id.
 * Do NOT add aggregateRating / Review until real, verifiable guest reviews exist.
 */

const D = siteConfig.domain;
export const BUSINESS_ID = `${D}/#business`;
export const WEBSITE_ID = `${D}/#website`;

/* ─── Business: tour operator (TravelAgency is a LocalBusiness subtype) ─── */
export function businessSchema() {
  const { address } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": BUSINESS_ID,
    name: siteConfig.name,
    alternateName: ["Yala Park Safari Tours", "Yala Park Safari Sri Lanka"],
    url: `${D}/`,
    logo: `${D}/yala_park_safari.png`,
    image: [OG_IMAGE.url],
    description:
      "Local Yala safari tour operator offering private full-day, half-day and shared 4x4 jeep safaris in Yala National Park, Sri Lanka, with hotel pickup from Tissamaharama, Kirinda and Kataragama.",
    ...(siteConfig.phone && { telephone: siteConfig.phone }),
    ...(siteConfig.email && { email: siteConfig.email }),
    ...(address.locality && {
      address: {
        "@type": "PostalAddress",
        ...(address.street && { streetAddress: address.street }),
        addressLocality: address.locality,
        addressRegion: address.region,
        ...(address.postalCode && { postalCode: address.postalCode }),
        addressCountry: address.country,
      },
    }),
    areaServed: [
      { "@type": "TouristDestination", name: "Yala National Park, Sri Lanka" },
      { "@type": "City", name: "Tissamaharama" },
      { "@type": "City", name: "Kirinda" },
      { "@type": "City", name: "Kataragama" },
    ],
    knowsAbout: [
      "Yala safari tours",
      "Yala National Park",
      "Sri Lankan leopard safari",
      "Wildlife jeep safari Sri Lanka",
    ],
    ...(siteConfig.sltdaLicence && {
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "license",
        name: `Sri Lanka Tourism (SLTDA) registration ${siteConfig.sltdaLicence}`,
      },
    }),
    ...(siteConfig.sameAs.length > 0 && { sameAs: siteConfig.sameAs }),
  };
}

/* ─── Website ─── */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    alternateName: "Yala Park Safari Tours",
    url: `${D}/`,
    publisher: { "@id": BUSINESS_ID },
    inLanguage: "en",
  };
}

/* ─── WebPage ─── */
export function webPageSchema(opts: {
  title: string;
  description: string;
  path: string;
  dateModified?: string;
  primaryImage?: string;
}) {
  const url = absUrl(opts.path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    name: opts.title,
    description: opts.description,
    url,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": BUSINESS_ID },
    inLanguage: "en",
    ...(opts.dateModified && { dateModified: opts.dateModified }),
    ...(opts.primaryImage && {
      primaryImageOfPage: { "@type": "ImageObject", url: absUrl(opts.primaryImage) },
    }),
  };
}

/* ─── Breadcrumb: pass the chain of paths, e.g. ["/", "/yala-safari-tours", "/yala-safari-tours/full-day"] ─── */
export function breadcrumbSchema(paths: string[], currentLabel?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: paths.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: i === paths.length - 1 && currentLabel ? currentLabel : pageLabel(p),
      item: absUrl(p),
    })),
  };
}

/* ─── FAQ ─── */
export function faqPageSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: stripRich(f.q),
      acceptedAnswer: { "@type": "Answer", text: stripRich(f.a) },
    })),
  };
}

/* ─── TouristTrip (one per bookable safari) ─── */
export function touristTripSchema(s: Safari) {
  const url = absUrl(safariPagePath[s.id]);
  const offer = {
    "@type": "Offer",
    url,
    seller: { "@id": BUSINESS_ID },
  };
  // A seat advance is not a confirmed full fare. Only mark up the seat + ticket price.
  const offers =
    s.id === "shared"
      ? Object.values(sharedPackages).map((pkg) => ({
          ...offer,
          name: `${pkg.name} with park entry`,
          price: pkg.withTicketEur,
          priceCurrency: "EUR",
          description: `Per person including park entry. Meals and additional transfers are separate. The alternative ${formatLkr(pkg.advanceLkr)} seat advance excludes entry.`,
        }))
      : Object.values(privatePackages)
          .filter((pkg) => (pkg.id === "full-day" ? "full-day" : "half-day") === s.id)
          .flatMap((pkg) =>
            (["luxury", "super-luxury"] as const).map((tier) => ({
              ...offer,
              name: `${pkg.name} – ${vehicles[tier]}`,
              price: pkg.rates[tier],
              priceCurrency: siteConfig.currency,
              description: `${pkg.timing}, including local pickup and return. Per jeep for up to ${JEEP_CAPACITY_WORDS} guests. Park entry, meals and additional transfers are separate.`,
            })),
          );
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "@id": `${url}#trip`,
    name: `${s.name} – Yala National Park, Sri Lanka`,
    description: s.description,
    url,
    image: absUrl(s.image.src),
    touristType:
      s.type === "Shared"
        ? ["Solo travellers", "Couples", "Budget travellers"]
        : ["Families", "Groups", "Wildlife photographers"],
    provider: { "@id": BUSINESS_ID },
    itinerary: {
      "@type": "ItemList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Hotel pickup (Tissamaharama / Kirinda area)" },
        {
          "@type": "ListItem",
          position: 2,
          name: `Yala National Park game drive – ${s.durationLabel}`,
        },
        { "@type": "ListItem", position: 3, name: "Drop-off at your hotel" },
      ],
    },
    offers,
  };
}

export const allTouristTripSchemas = () => safaris.map(touristTripSchema);

export function allHomepageSchemas(title: string, description: string, faqs: Faq[]) {
  return [
    businessSchema(),
    websiteSchema(),
    webPageSchema({
      title,
      description,
      path: "/",
      dateModified: "2026-12-19",
      primaryImage: OG_IMAGE.url,
    }),
    faqPageSchema(faqs),
    ...allTouristTripSchemas(),
  ];
}

/* ─── BlogPosting (single blog article) ─── */
export function blogPostingSchema(post: BlogPost) {
  const url = absUrl(post.path);
  const images = Array.from(new Set([absUrl(post.featuredImage), absUrl(post.ogImageResolved)]));
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.metaDescription,
    image: images,
    datePublished: post.publishDate,
    dateModified: post.updatedDate,
    author: {
      "@type": "Organization",
      "@id": BUSINESS_ID,
      name: post.author,
      url: absUrl("/about"),
    },
    publisher: { "@id": BUSINESS_ID },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${url}#webpage` },
    isPartOf: { "@id": WEBSITE_ID },
    articleSection: post.category,
    keywords: [post.primaryKeyword, ...post.secondaryKeywords, ...post.tags].join(", "),
    wordCount: post.wordCount,
    inLanguage: "en",
  };
}

/* ─── Blog index (/blog) ─── */
export function blogIndexSchema(posts: BlogPost[]) {
  const url = absUrl("/blog");
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${url}#blog`,
    name: `${siteConfig.name} Blog`,
    description:
      "Sri Lanka safari guides, national park comparisons and Yala travel planning tips from our local Tissamaharama team.",
    url,
    publisher: { "@id": BUSINESS_ID },
    inLanguage: "en",
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: absUrl(post.path),
      datePublished: post.publishDate,
      dateModified: post.updatedDate,
      image: absUrl(post.featuredImage),
      author: { "@type": "Organization", name: post.author, url: absUrl("/about") },
    })),
  };
}
