import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { contentPageHead, yalaSafariPricePage } from "@/data/pages";
import { allTouristTripSchemas } from "@/data/seo-schemas";

export const Route = createFileRoute("/yala-safari-price")({
  head: () => contentPageHead(yalaSafariPricePage, allTouristTripSchemas()),
  component: () => <ContentPage page={yalaSafariPricePage} />,
});

