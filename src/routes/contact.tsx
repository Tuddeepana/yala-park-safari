import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/site/ContentPage";
import { contactPage, contentPageHead } from "@/data/pages";

export const Route = createFileRoute("/contact")({
  head: () => contentPageHead(contactPage),
  component: () => <ContentPage page={contactPage} />,
});

