import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { contentPageHead, kataragamaPickupPage } from "@/data/pages";

export const Route = createFileRoute("/yala-safari-pickup/kataragama")({
  head: () => contentPageHead(kataragamaPickupPage),
  component: () => <ContentPage page={kataragamaPickupPage} />,
});

