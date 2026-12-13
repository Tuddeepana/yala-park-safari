import {
  formatLkr,
  JEEP_CAPACITY,
  MAX_ENQUIRY_GUESTS,
  packages,
  standardSessions,
  vehicles,
  type PackageKey,
  type VehicleType,
} from "@/data/offers";

export interface QuoteOptions {
  packageKey: PackageKey;
  guests: number;
  session: keyof typeof standardSessions;
  vehicle: VehicleType;
  sharedPayment: "eur" | "lkr";
  meals: boolean;
}

export const validGuestCount = (n: number) =>
  Number.isInteger(n) && n >= 1 && n <= MAX_ENQUIRY_GUESTS;

export function calculateQuote({
  packageKey,
  guests,
  vehicle,
  sharedPayment,
  session,
  meals,
}: QuoteOptions) {
  if (!validGuestCount(guests)) throw new RangeError("Invalid group size");
  const pkg = packages[packageKey];
  const shared = "advanceLkr" in pkg;
  const withTicket = shared && sharedPayment === "eur";
  const group = guests > JEEP_CAPACITY;
  const mealCost = meals ? pkg.meal.price * guests : 0;
  const mealLine = meals
    ? `${pkg.meal.description} · ${formatLkr(pkg.meal.price)} × ${guests} = ${formatLkr(mealCost)}`
    : "No meal pack requested";
  const entry = withTicket
    ? "Park entry included with each seat."
    : "Park entry costs extra at the gate. Please confirm the fee for each visitor.";
  const notes = [
    entry,
    "Confirm hotel pickup time and any extra transfer costs separately.",
    ...(group
      ? [`Up to ${JEEP_CAPACITY} guests per jeep. Please confirm transport for the whole group.`]
      : []),
  ];
  const timing =
    pkg.id === "half-day-5h"
      ? `${session} · ${standardSessions[session]}`
      : `${pkg.timing} (${pkg.duration})`;
  const details = [
    `${guests} ${guests === 1 ? "guest" : "guests"} · ${timing} including local pickup and return`,
  ];
  let amount: string;
  let label: string;
  if (shared) {
    const rate = withTicket ? `€${pkg.withTicketEur}` : formatLkr(pkg.advanceLkr);
    details.push(`${withTicket ? "Seat + park entry" : "Seat advance"} · ${rate} × ${guests}`);
    details.push(meals ? `Requested separately · ${mealLine}` : mealLine);
    amount = withTicket ? `€${pkg.withTicketEur * guests}` : formatLkr(pkg.advanceLkr * guests);
    label = withTicket ? "Seats with park entry" : "Seat advance only";
    if (!withTicket) notes.push("Please confirm any remaining balance.");
    notes.push("Shared departures and meal requests depend on availability.");
  } else {
    details.push(`${vehicles[vehicle]} · ${formatLkr(pkg.rates[vehicle])} per jeep`, mealLine);
    amount = group ? "Group quote on request" : formatLkr(pkg.rates[vehicle] + mealCost);
    label = group ? "Multiple jeeps needed" : meals ? "Jeep + meals subtotal" : "Jeep subtotal";
  }
  return { name: pkg.name, details, amount, label, notes: notes.join(" ") };
}

export function enquiryMessage(
  quote: ReturnType<typeof calculateQuote>,
  contact: { date: string; name: string; pickup: string },
) {
  return [
    "Hello Yala Park Safari, could you check availability for this trip?",
    quote.name,
    `Preferred date: ${contact.date}`,
    `Lead guest: ${contact.name.trim()}`,
    `Pickup: ${contact.pickup.trim() || "To be confirmed"}`,
    ...quote.details,
    `${quote.label}: ${quote.amount}`,
    quote.notes,
    "Please confirm the final price, pickup time and booking terms. Thank you!",
  ].join("\n");
}
