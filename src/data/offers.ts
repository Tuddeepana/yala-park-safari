import { siteConfig } from "./site-config";
export type VehicleType = "luxury" | "super-luxury";
export const JEEP_CAPACITY = 6;
/** JEEP_CAPACITY spelled out for prose ("up to six guests"). Never hard-code the number in content. */
export const JEEP_CAPACITY_WORDS = [
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
][JEEP_CAPACITY - 1]!;
export const MAX_ENQUIRY_GUESTS = 8;
export const formatLkr = (amount: number) => `LKR ${amount.toLocaleString("en-US")}`;

/** Approximate USD for an LKR amount, e.g. "≈ USD 47". Empty when no rate is configured. */
export const approxUsd = (lkr: number) =>
  siteConfig.fx.lkrPerUsd > 0 ? `≈ USD ${Math.round(lkr / siteConfig.fx.lkrPerUsd)}` : "";

/** "LKR 14,000 (≈ USD 47)" when a rate is set, otherwise "LKR 14,000". */
export const formatLkrUsd = (lkr: number) => {
  const usd = approxUsd(lkr);
  return usd ? `${formatLkr(lkr)} (${usd})` : formatLkr(lkr);
};

export const vehicles = {
  luxury: "Luxury Safari Jeep",
  "super-luxury": "Super Luxury Jeep",
};

export const standardSessions = {
  Morning: "5 am – 10 am (5 hours)",
  Afternoon: "2 pm – 6:30 pm (4½ hours)",
};

const breakfast = { price: 820, description: "Packed breakfast and chilled water" };
const fullMeals = {
  price: 2000,
  description: "Packed breakfast, rice and curry lunch, fruit and 1 litre of water",
};

export const privatePackages = {
  "full-day": {
    id: "full-day",
    name: "Full-day private safari",
    short: "Full day",
    duration: "13½ hours",
    timing: "5 am – 6:30 pm",
    rates: { luxury: 28000, "super-luxury": 32000 },
    meal: fullMeals,
  },
  "half-day-7h": {
    id: "half-day-7h",
    name: "Extended private morning safari",
    short: "Extended",
    duration: "7 hours",
    timing: "5 am – noon",
    rates: { luxury: 17000, "super-luxury": 19000 },
    meal: breakfast,
  },
  "half-day-5h": {
    id: "half-day-5h",
    name: "Standard private half-day safari",
    short: "Standard",
    duration: "5h AM / 4½h PM",
    timing: "5 am – 10 am or 2 pm – 6:30 pm",
    rates: { luxury: 14000, "super-luxury": 17000 },
    meal: { price: breakfast.price, description: "Breakfast or afternoon refreshments with water" },
  },
} as const;

export const sharedPackages = {
  shared: {
    id: "shared",
    name: "Shared morning safari",
    duration: "7 hours",
    timing: privatePackages["half-day-7h"].timing,
    advanceLkr: 8000,
    withTicketEur: 45,
    meal: breakfast,
  },
  "shared-full-day": {
    id: "shared-full-day",
    name: "Shared full-day safari",
    duration: "13½ hours",
    timing: privatePackages["full-day"].timing,
    advanceLkr: 12000,
    withTicketEur: 65,
    meal: fullMeals,
  },
} as const;

export const packages = { ...privatePackages, ...sharedPackages };
export type PackageKey = keyof typeof packages;
export const standard = privatePackages["half-day-5h"];
export const extended = privatePackages["half-day-7h"];
export const fullDay = privatePackages["full-day"];
export const sharedMorning = sharedPackages.shared;
export const sharedDay = sharedPackages["shared-full-day"];

export function jeepPrices(pkg: (typeof privatePackages)[keyof typeof privatePackages]) {
  return `${formatLkr(pkg.rates.luxury)} Luxury / ${formatLkr(pkg.rates["super-luxury"])} Super Luxury`;
}

export function seatPrices(pkg: (typeof sharedPackages)[keyof typeof sharedPackages]) {
  return `${formatLkr(pkg.advanceLkr)} advance (entry extra) or €${pkg.withTicketEur} with park entry`;
}
