import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { contentPageHead, yalaNationalParkPage } from "@/data/pages";

export const Route = createFileRoute("/yala-national-park")({
  head: () => contentPageHead(yalaNationalParkPage),
  component: () => <ContentPage page={yalaNationalParkPage} />,
});

