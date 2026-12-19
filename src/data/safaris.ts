import { media } from "./media";
import type { ImageRef } from "./pages/types";
import {
  JEEP_CAPACITY,
  standard,
  fullDay,
  sharedMorning,
  sharedDay,
  type PackageKey,
} from "./offers";

export type SafariId = "full-day" | "half-day" | "shared";
export type PriceBasis = "per-jeep" | "per-person";
export const defaultPackage: Record<SafariId, PackageKey> = {
  "full-day": "full-day",
  "half-day": "half-day-5h",
  shared: "shared",
};

export interface Safari {
  id: SafariId;
  name: string;
  short: string;
  type: "Private" | "Shared";
  description: string;
  price: number;
  basis: PriceBasis;
  durationLabel: string;
  timingLabel: string;
  inclusions: string[];
  image: ImageRef;
}

export const safaris: Safari[] = [
  {
    id: "full-day",
    name: "Full-Day Private Safari",
    short: "Full Day",
    type: "Private",
    description:
      "Travel by private jeep from a 5 am pickup to a 6:30 pm return. With time for morning and afternoon drives, you can pause at waterholes and look for leopards, elephants and sloth bears.",
    price: fullDay.rates.luxury,
    basis: "per-jeep",
    durationLabel: "13.5 Hours",
    timingLabel: "5:00 AM pickup – 6:30 PM drop-off",
    inclusions: [
      "Private 4x4 safari jeep exclusively for your group",
      `Up to ${JEEP_CAPACITY} guests included per jeep`,
      "Experienced local wildlife driver/tracker",
      "Full-day park patrol service & fuel",
    ],
    image: {
      ...media.hero,
      alt: "Herd of spotted deer seen on a full-day private Yala safari jeep tour",
      title: "Full-day private Yala safari",
    },
  },
  {
    id: "half-day",
    name: "Half-Day Private Safari",
    short: "Half Day",
    type: "Private",
    description:
      "Choose a five-hour morning, an extended seven-hour morning or a shorter afternoon trip. Times include pickup and return.",
    price: standard.rates.luxury,
    basis: "per-jeep",
    durationLabel: "4½, 5 or 7 hours",
    timingLabel: "Morning (5 AM) or Afternoon (2 PM)",
    inclusions: [
      "Private 4x4 safari jeep exclusively for your group",
      `Up to ${JEEP_CAPACITY} guests included per jeep`,
      "Experienced local wildlife driver/tracker",
      "Morning or afternoon pickup",
    ],
    image: media.halfDaySafari,
  },
  {
    id: "shared",
    name: "Shared Safari",
    short: "Shared",
    type: "Shared",
    description:
      "Join other travellers in a shared open safari jeep. A budget-friendly and sociable way for solo travellers and couples to experience Yala with transparent per-person pricing.",
    price: sharedMorning.advanceLkr,
    basis: "per-person",
    durationLabel: "7 Hours or Full Day",
    timingLabel: "Morning 5:00 AM pickup",
    inclusions: [
      "Individual seat in a shared 4x4 safari jeep",
      "Experienced local wildlife driver/tracker",
      "7-Hour morning or Full-Day drive options",
      `Seats with park entry (€${sharedMorning.withTicketEur} morning or €${sharedDay.withTicketEur} full day)`,
    ],
    image: media.sharedSafari,
  },
];

export const getSafari = (id: SafariId) => safaris.find((s) => s.id === id)!;
