import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { contentPageHead, udawalawePickupPage } from "@/data/pages";

export const Route = createFileRoute("/yala-safari-pickup/udawalawe")({
  head: () => contentPageHead(udawalawePickupPage),
  component: () => <ContentPage page={udawalawePickupPage} />,
});

