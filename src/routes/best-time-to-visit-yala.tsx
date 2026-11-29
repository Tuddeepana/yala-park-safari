import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { bestTimePage, contentPageHead } from "@/data/pages";

export const Route = createFileRoute("/best-time-to-visit-yala")({
  head: () => contentPageHead(bestTimePage),
  component: () => <ContentPage page={bestTimePage} />,
});

