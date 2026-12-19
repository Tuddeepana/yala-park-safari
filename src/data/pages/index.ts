import { breadcrumbPaths } from "@/components/site/ContentPage";
import { breadcrumbSchema, businessSchema, faqPageSchema, webPageSchema } from "@/data/seo-schemas";
import { pageHead } from "@/lib/seo";
import type { PageContent } from "./types";

export {
  yalaNationalParkPage,
  yalaSafariPricePage,
  leopardSafariPage,
  bestTimePage,
} from "./park-and-planning";
export {
  yalaSafariToursPage,
  fullDaySafariPage,
  halfDaySafariPage,
  sharedSafariPage,
} from "./tours";
export {
  pickupHubPage,
  tissamaharamaPickupPage,
  kataragamaPickupPage,
  mirissaPickupPage,
  udawalawePickupPage,
  southCoastPickupPage,
} from "./pickup";
export { aboutPage, contactPage } from "./company";
export {
  costPerPersonPage,
  block1VsBlock5Page,
  whatToWearPage,
  withKidsPage,
  yalaVsOtherParksPage,
} from "./guides";

/** Standard `head()` builder for any `PageContent` route. */
export function contentPageHead(page: PageContent, extraSchemas: object[] = []) {
  const schemas: object[] = [
    businessSchema(),
    webPageSchema({
      title: page.title,
      description: page.description,
      path: page.path,
      dateModified: page.updated,
      ...(page.heroImage ? { primaryImage: page.heroImage.src } : {}),
    }),
    breadcrumbSchema(breadcrumbPaths(page), page.breadcrumb),
    ...(page.faqs && page.faqs.length > 0 ? [faqPageSchema(page.faqs)] : []),
    ...extraSchemas,
  ];
  return pageHead({
    title: page.title,
    description: page.description,
    path: page.path,
    schemas,
  });
}

