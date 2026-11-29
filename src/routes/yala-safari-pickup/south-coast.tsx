import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { contentPageHead, southCoastPickupPage } from "@/data/pages";

export const Route = createFileRoute("/yala-safari-pickup/south-coast")({
  head: () => contentPageHead(southCoastPickupPage),
  component: () => <ContentPage page={southCoastPickupPage} />,
});

