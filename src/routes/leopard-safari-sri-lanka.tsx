import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { contentPageHead, leopardSafariPage } from "@/data/pages";

export const Route = createFileRoute("/leopard-safari-sri-lanka")({
  head: () => contentPageHead(leopardSafariPage),
  component: () => <ContentPage page={leopardSafariPage} />,
});

