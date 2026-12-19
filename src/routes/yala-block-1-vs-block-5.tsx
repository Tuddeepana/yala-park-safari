import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { block1VsBlock5Page, contentPageHead } from "@/data/pages";

export const Route = createFileRoute("/yala-block-1-vs-block-5")({
  head: () => contentPageHead(block1VsBlock5Page),
  component: () => <ContentPage page={block1VsBlock5Page} />,
});
