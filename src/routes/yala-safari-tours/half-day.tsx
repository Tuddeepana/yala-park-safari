import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { contentPageHead, halfDaySafariPage } from "@/data/pages";
import { getSafari } from "@/data/safaris";
import { touristTripSchema } from "@/data/seo-schemas";

export const Route = createFileRoute("/yala-safari-tours/half-day")({
  head: () => contentPageHead(halfDaySafariPage, [touristTripSchema(getSafari("half-day"))]),
  component: () => <ContentPage page={halfDaySafariPage} />,
});

