import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { whatToWearPage, contentPageHead } from "@/data/pages";

export const Route = createFileRoute("/what-to-wear-on-yala-safari")({
  head: () => contentPageHead(whatToWearPage),
  component: () => <ContentPage page={whatToWearPage} />,
});
