import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { withKidsPage, contentPageHead } from "@/data/pages";

export const Route = createFileRoute("/yala-safari-with-kids")({
  head: () => contentPageHead(withKidsPage),
  component: () => <ContentPage page={withKidsPage} />,
});
