import { sitePages } from "@/data/pages/registry";
import type { PackageKey } from "@/data/offers";
import { whatsappUrl } from "@/data/site-config";

export type WhatsappSource = "floating" | "homepage" | "content" | "footer" | "contact";

type Click = { source: WhatsappSource } | { source: "form"; packageKey: PackageKey };

// A local click signal only. Never include the draft, form fields, query or fragment.
export function trackWhatsappClick(click: Click) {
  const page = sitePages.find((p) => p.path === window.location.pathname);
  window.dispatchEvent(
    new CustomEvent("whatsapp_click", { detail: { ...click, path: page?.path ?? null } }),
  );
}

export function openEnquiry(message: string, click: Click) {
  window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  trackWhatsappClick(click);
}
