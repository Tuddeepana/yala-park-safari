import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { contentPageHead, pickupHubPage } from "@/data/pages";

export const Route = createFileRoute("/yala-safari-pickup/")({
  head: () => contentPageHead(pickupHubPage),
  component: () => <ContentPage page={pickupHubPage} />,
});

