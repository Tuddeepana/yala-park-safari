import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { yalaVsOtherParksPage, contentPageHead } from "@/data/pages";

export const Route = createFileRoute("/yala-vs-udawalawe-vs-wilpattu")({
  head: () => contentPageHead(yalaVsOtherParksPage),
  component: () => <ContentPage page={yalaVsOtherParksPage} />,
});
