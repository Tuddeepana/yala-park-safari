import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { contentPageHead, sharedSafariPage } from "@/data/pages";
import { getSafari } from "@/data/safaris";
import { touristTripSchema } from "@/data/seo-schemas";

export const Route = createFileRoute("/yala-safari-tours/shared")({
  head: () => contentPageHead(sharedSafariPage, [touristTripSchema(getSafari("shared"))]),
  component: () => <ContentPage page={sharedSafariPage} />,
});

