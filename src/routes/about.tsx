import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { aboutPage, contentPageHead } from "@/data/pages";

export const Route = createFileRoute("/about")({
  head: () => contentPageHead(aboutPage),
  component: () => <ContentPage page={aboutPage} />,
});

