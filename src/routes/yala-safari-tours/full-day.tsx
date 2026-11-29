import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { contentPageHead, fullDaySafariPage } from "@/data/pages";
import { getSafari } from "@/data/safaris";
import { touristTripSchema } from "@/data/seo-schemas";

export const Route = createFileRoute("/yala-safari-tours/full-day")({
  head: () => contentPageHead(fullDaySafariPage, [touristTripSchema(getSafari("full-day"))]),
  component: () => <ContentPage page={fullDaySafariPage} />,
});

