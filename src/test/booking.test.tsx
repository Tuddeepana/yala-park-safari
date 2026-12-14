import { useState } from "react";
import { renderToString } from "react-dom/server";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BookingForm } from "@/components/site/BookingForm";
import { defaultPackage } from "@/data/safaris";
import type { PackageKey } from "@/data/offers";
import { siteConfig } from "@/data/site-config";
import { calculateQuote, type QuoteOptions } from "@/lib/quote";

const defaults: QuoteOptions = {
  packageKey: "half-day-7h",
  guests: 2,
  session: "Morning",
  sharedPayment: "eur",
  vehicle: "luxury",
  meals: true,
};

describe("Price scope and calculations", () => {
  it.each([
    ["half-day-5h", "LKR 14,000", "LKR 21,920"],
    ["half-day-7h", "LKR 17,000", "LKR 23,920"],
    ["full-day", "LKR 28,000", "LKR 44,000"],
  ] as const)("uses one %s jeep and charges meals per guest", (packageKey, base, upgraded) => {
    const options = { ...defaults, packageKey, guests: 6 };
    expect(calculateQuote({ ...options, meals: false }).amount).toBe(base);
    const quote = calculateQuote({ ...options, vehicle: "super-luxury" });
    expect(quote.amount).toBe(upgraded);
    expect(quote.notes).toMatch(/Park entry costs extra/);
  });

  it.each([
    ["shared", "€90", "LKR 16,000", "LKR 1,640"],
    ["shared-full-day", "€130", "LKR 24,000", "LKR 4,000"],
  ] as const)("keeps %s meals separate from both per-seat plans", (packageKey, eur, lkr, meals) => {
    const seats = calculateQuote({ ...defaults, packageKey });
    expect(seats.amount).toBe(eur);
    expect(seats.notes).toMatch(/entry included/);
    const advance = calculateQuote({ ...defaults, packageKey, sharedPayment: "lkr" });
    expect(advance.amount).toBe(lkr);
    expect(advance.label).toMatch(/advance only/);
    expect(advance.notes).toMatch(/entry costs extra/);
    for (const quote of [seats, advance]) {
      expect(quote.details.join(" ")).toContain(`Requested separately`);
      expect(quote.details.join(" ")).toContain(meals);
    }
  });

  it("requires multiple jeeps above capacity and rejects invalid counts", () => {
    for (const guests of [7, 8]) {
      expect(calculateQuote({ ...defaults, guests }).amount).toBe("Group quote on request");
    }
    for (const guests of [0, 1.5, 9, NaN]) {
      expect(() => calculateQuote({ ...defaults, guests })).toThrow(RangeError);
    }
  });
});

function Form() {
  const [selected, select] = useState<PackageKey>(defaultPackage["half-day"]);
  return <BookingForm selected={selected} onSelect={select} initialPickup="Mirissa" />;
}

const choose = (name: RegExp) => fireEvent.click(screen.getByRole("button", { name }));
const submit = () => choose(/Check availability on WhatsApp/i);

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("Booking enquiry", () => {
  it("opens the half-day card on the advertised 'From' price, without meals", () => {
    // The homepage Half-Day card advertises "From LKR 14,000": the form must start there.
    expect(defaultPackage["half-day"]).toBe("half-day-5h");
    const container = document.createElement("div");
    container.innerHTML = renderToString(<Form />);
    document.body.appendChild(container);
    const summary = () => container.querySelector("[aria-live]");
    expect(summary()).toHaveTextContent("LKR 14,000");
    expect(summary()).toHaveTextContent("No meal pack requested");
    render(<Form />, { container, hydrate: true });
    expect(summary()).toHaveTextContent("LKR 14,000");
    choose(/Jeep \+ meals/);
    expect(summary()).toHaveTextContent("LKR 15,640");
  });

  it("hydrates the same default and preserves the clicked extended trip", () => {
    const { container } = render(<Form />);
    for (const from of [/Shared jeep/, /Full day/]) {
      choose(from);
      choose(/Extended/);
      expect(screen.getByRole("button", { name: /Extended/ })).toHaveAttribute(
        "aria-pressed",
        "true",
      );
      expect(container.querySelector("[aria-live]")).toHaveTextContent("LKR 17,000");
    }
  });

  it("numbers the private steps consistently and clears an error once the field is edited", () => {
    render(<Form />);
    const legends = () => Array.from(document.querySelectorAll("legend"), (l) => l.textContent);
    expect(legends()).toEqual([
      "1. Select a package",
      "2. Choose pickup and return",
      expect.stringMatching(/^3\. Choose a jeep/),
      expect.stringMatching(/^4\. Choose meals/),
    ]);
    choose(/Extended/);
    expect(legends().slice(1)).toEqual([
      expect.stringMatching(/^2\. Choose a jeep/),
      expect.stringMatching(/^3\. Choose meals/),
    ]);
    submit();
    expect(screen.getByText("Please enter your name.")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/Your Name/i), { target: { value: "A" } });
    expect(screen.queryByText("Please enter your name.")).not.toBeInTheDocument();
    expect(screen.getByText("Please choose a safari date.")).toBeInTheDocument();
  });

  it("keeps eight guests in the form and draft, without a one-jeep subtotal or personal analytics", () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    const clicks: unknown[] = [];
    const listener = (event: Event) => clicks.push((event as CustomEvent).detail);
    window.addEventListener("whatsapp_click", listener);
    try {
      const { container } = render(<Form />);
      submit();
      expect(open).not.toHaveBeenCalled();
      expect(clicks).toHaveLength(0);
      expect(document.getElementById("bf-date")).toHaveFocus();
      choose(/Shared jeep/);
      fireEvent.change(screen.getByRole("combobox"), { target: { value: "8" } });
      choose(/Standard/);
      choose(/Afternoon/);
      expect(screen.getByRole("combobox")).toHaveValue("8");
      const summary = container.querySelector("[aria-live]");
      expect(summary).toHaveTextContent("8 guests");
      expect(summary).toHaveTextContent("Group quote on request");
      fireEvent.change(screen.getByLabelText(/Safari Date/i), { target: { value: "2099-01-01" } });
      fireEvent.change(screen.getByLabelText(/Your Name/i), { target: { value: "Test & Guest" } });
      submit();
      expect(open).toHaveBeenCalledTimes(1);
      const url = new URL(String(open.mock.calls[0]?.[0]));
      expect(url.origin + url.pathname).toBe(`https://wa.me/${siteConfig.whatsappNumber}`);
      const draft = url.searchParams.get("text");
      for (const text of [
        "Test & Guest",
        "Mirissa",
        "Afternoon",
        "4½ hours",
        "8 guests",
        "Group quote on request",
      ]) {
        expect(draft).toContain(text);
      }
      expect(draft).not.toMatch(/subtotal|all-inclusive|instant confirmation/i);
      expect(clicks).toEqual([{ source: "form", packageKey: "half-day-5h", path: "/" }]);
    } finally {
      window.removeEventListener("whatsapp_click", listener);
    }
  });

  it("keeps the copyable fallback if no valid WhatsApp number is configured", () => {
    const original = siteConfig.whatsappNumber;
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    try {
      siteConfig.whatsappNumber = "";
      render(<Form />);
      fireEvent.change(screen.getByLabelText(/Safari Date/i), { target: { value: "2099-01-01" } });
      fireEvent.change(screen.getByLabelText(/Your Name/i), { target: { value: "Preview user" } });
      submit();
      expect(screen.getByRole("dialog")).toHaveTextContent("LKR 14,000");
      expect(open).not.toHaveBeenCalled();
    } finally {
      siteConfig.whatsappNumber = original;
    }
  });
});
