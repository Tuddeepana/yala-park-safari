import { pagesInGroup } from "@/data/pages/registry";
import type { PageContent } from "@/data/pages/types";
import type { SafariId } from "@/data/safaris";

const pickups = pagesInGroup("pickup");

export function bookingLink(page: PageContent) {
  const params = new URLSearchParams();
  if (page.cta?.safari) params.set("safari", page.cta.safari);
  const pickup = pickups.find((p) => p.path === page.path);
  if (pickup) params.set("pickup", pickup.path.split("/").pop()!);
  return params.size ? `/?${params}#book` : "/#book";
}

export function bookingSearch(search: Record<string, unknown>): {
  safari?: SafariId | undefined;
  pickup?: string | undefined;
} {
  const safari = search["safari"];
  const pickup = search["pickup"];
  // TanStack merges validated search over the raw parameters. Explicitly
  // override unknown values while leaving unrelated campaign parameters alone.
  return {
    safari:
      safari === "shared" || safari === "full-day" || safari === "half-day" ? safari : undefined,
    pickup:
      typeof pickup === "string" && pickups.some((p) => p.path === `/yala-safari-pickup/${pickup}`)
        ? pickup
        : undefined,
  };
}

export function pickupLabel(slug?: string) {
  return pickups.find((p) => p.path === `/yala-safari-pickup/${slug}`)?.label ?? "";
}
