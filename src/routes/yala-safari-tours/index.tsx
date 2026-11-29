import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { contentPageHead, yalaSafariToursPage } from "@/data/pages";
import { allTouristTripSchemas } from "@/data/seo-schemas";

export const Route = createFileRoute("/yala-safari-tours/")({
  head: () => contentPageHead(yalaSafariToursPage, allTouristTripSchemas()),
  component: () => <ContentPage page={yalaSafariToursPage} />,
});

