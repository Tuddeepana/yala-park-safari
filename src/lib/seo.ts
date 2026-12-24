import { siteConfig } from "@/data/site-config";

/** Default social share image (1200×630) served from /public. */
export const OG_IMAGE = {
  url: `${siteConfig.domain}/og-yala-safari-tours.jpg`,
  width: 1200,
  height: 630,
  alt: "Yala safari tours – wild spotted deer in Yala National Park, Sri Lanka | Yala Park Safari",
};

export const absUrl = (path: string) =>
  /^https?:\/\//.test(path) ? path : `${siteConfig.domain}${path.startsWith("/") ? path : `/${path}`}`;

export const robotsContent = () =>
  siteConfig.demoMode
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

interface PageHeadInput {
  title: string;
  description: string;
  /** Canonical path, e.g. "/yala-safari-price" */
  path: string;
  /** JSON-LD objects to inject */
  schemas?: object[];
  ogType?: "website" | "article";
  image?: { url: string; width: number; height: number; alt: string };
  articleMeta?: {
    publishedTime: string;
    modifiedTime: string;
    section: string;
    tags: string[];
  };
}

/** Builds the TanStack `head()` payload: title, description, canonical, OG/Twitter, robots, JSON-LD. */
export function pageHead({
  title,
  description,
  path,
  schemas = [],
  ogType = "website",
  image = OG_IMAGE,
  articleMeta,
}: PageHeadInput) {
  const url = absUrl(path);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: ogType },
      { property: "og:url", content: url },
      { property: "og:image", content: image.url },
      { property: "og:image:width", content: String(image.width) },
      { property: "og:image:height", content: String(image.height) },
      { property: "og:image:alt", content: image.alt },
      ...(articleMeta
        ? [
            { property: "article:published_time", content: articleMeta.publishedTime },
            { property: "article:modified_time", content: articleMeta.modifiedTime },
            { property: "article:section", content: articleMeta.section },
            ...articleMeta.tags.map((tag) => ({ property: "article:tag", content: tag })),
          ]
        : []),
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image.url },
      { name: "twitter:image:alt", content: image.alt },
      { name: "robots", content: robotsContent() },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: schemas.map((schema) => ({
      type: "application/ld+json",
      children: JSON.stringify(schema),
    })),
  };
}

