import { sitePages } from "@/data/pages/registry";
import type { PackageKey } from "@/data/offers";
import { whatsappUrl } from "@/data/site-config";
import { allBlogPosts } from "@/lib/blog";

export type WhatsappSource = "floating" | "homepage" | "content" | "footer" | "contact";

type Click = { source: WhatsappSource } | { source: "form"; packageKey: PackageKey };

// A local click signal only. Never include the draft, form fields, query or fragment.
export function trackWhatsappClick(click: Click) {
  const path =
    sitePages.find((p) => p.path === window.location.pathname)?.path ??
    allBlogPosts.find((p) => p.path === window.location.pathname)?.path ??
    null;
  const detail = { ...click, path };
  window.dispatchEvent(new CustomEvent("whatsapp_click", { detail }));

  const win = window as Window & {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  };
  if (typeof win.gtag === "function") {
    win.gtag("event", "whatsapp_click", detail);
  } else if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push({ event: "whatsapp_click", ...detail });
  }
}

export function openEnquiry(message: string, click: Click) {
  window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  trackWhatsappClick(click);
}
