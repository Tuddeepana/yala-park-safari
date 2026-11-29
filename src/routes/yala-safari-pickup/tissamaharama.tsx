import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { contentPageHead, tissamaharamaPickupPage } from "@/data/pages";

export const Route = createFileRoute("/yala-safari-pickup/tissamaharama")({
  head: () => contentPageHead(tissamaharamaPickupPage),
  component: () => <ContentPage page={tissamaharamaPickupPage} />,
});

