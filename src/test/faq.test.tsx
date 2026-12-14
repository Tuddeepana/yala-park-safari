import { renderToString } from "react-dom/server";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const HIDE_WHEN_CLOSED = "data-[state=closed]:hidden";

function Faq() {
  return (
    <Accordion type="single" collapsible>
      {["One", "Two"].map((q) => (
        <AccordionItem key={q} value={q}>
          <AccordionTrigger>{`Question ${q}`}</AccordionTrigger>
          <AccordionContent forceMount>{`Answer ${q}`}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

/** The element Radix toggles: the region holding the answer, carrying data-state. */
const region = (q: string) => screen.getByText(`Answer ${q}`).closest("[role=region]")!;

afterEach(cleanup);

describe("FAQ accordion", () => {
  it("keeps every answer in the server HTML for search engines", () => {
    const html = renderToString(<Faq />);
    expect(html).toContain("Answer One");
    expect(html).toContain("Answer Two");
  });

  it("hides closed answers on the element whose data-state changes", () => {
    render(<Faq />);
    for (const q of ["One", "Two"]) {
      expect(region(q)).toHaveAttribute("data-state", "closed");
      // Regression: the hide rule used to sit on the inner div, which never gets a
      // data-state, so every answer stayed visible and clicking did nothing.
      expect(region(q)).toHaveClass(HIDE_WHEN_CLOSED);
    }
  });

  it("opens one answer at a time and closes it again", () => {
    render(<Faq />);
    const toggle = (q: string) =>
      fireEvent.click(screen.getByRole("button", { name: `Question ${q}` }));

    toggle("One");
    expect(region("One")).toHaveAttribute("data-state", "open");
    expect(region("Two")).toHaveAttribute("data-state", "closed");

    toggle("Two");
    expect(region("One")).toHaveAttribute("data-state", "closed");
    expect(region("Two")).toHaveAttribute("data-state", "open");

    toggle("Two");
    expect(region("Two")).toHaveAttribute("data-state", "closed");
  });
});
