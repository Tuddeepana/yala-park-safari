import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { costPerPersonPage, contentPageHead } from "@/data/pages";

export const Route = createFileRoute("/yala-safari-cost-per-person")({
  head: () => contentPageHead(costPerPersonPage),
  component: () => <ContentPage page={costPerPersonPage} />,
});
