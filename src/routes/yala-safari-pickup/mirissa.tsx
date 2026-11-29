import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { contentPageHead, mirissaPickupPage } from "@/data/pages";

export const Route = createFileRoute("/yala-safari-pickup/mirissa")({
  head: () => contentPageHead(mirissaPickupPage),
  component: () => <ContentPage page={mirissaPickupPage} />,
});

