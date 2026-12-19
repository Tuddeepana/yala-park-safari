import { JEEP_CAPACITY } from "@/data/offers";
import { media } from "@/data/media";
import { siteConfig } from "@/data/site-config";
import type { PageContent } from "./types";

export const aboutPage: PageContent = {
  path: "/about",
  title: "About Yala Park Safari | Local Drivers, Trackers and Jeeps",
  description:
    "Meet Yala Park Safari, an independent operator running private and shared jeep safaris in Sri Lanka. Learn about our jeeps and local trackers.",
  breadcrumb: "About Us",
  eyebrow: "Independent safari operator in Sri Lanka",
  h1: "About Yala Park Safari",
  intro: [
    "**Yala Park Safari** runs private and shared jeep trips in [Yala National Park, Sri Lanka](/yala-national-park). Pickup is free in Tissamaharama, Kirinda, Debarawewa and Yoda Wewa, and we arrange transfers from farther afield.",
    "Tell our team what you’d like to see, how much time you have and where you’re staying. We can help compare a shared seat with a private jeep and plan a pickup around your other travel.",
  ],
  heroImage: media.about,
  quickFacts: [
    { label: "Pickup areas", value: "Tissamaharama, Kirinda, Debarawewa and Yoda Wewa" },
    { label: "Vehicle Fleet", value: "Luxury & Super Luxury 4x4 Open Jeeps" },
    { label: "Entrances", value: "Palatupana and Katagamuwa, subject to access" },
    { label: "Enquiries", value: "Direct via WhatsApp" },
  ],
  sections: [
    {
      id: "what-sets-us-apart",
      heading: "What Makes Our Yala Safari Tours Different",
      blocks: [
        {
          type: "list",
          items: [
            "**Local wildlife tracking** On a game drive, listen for alarm calls from spotted deer and langurs. Ask your driver how to spot paw prints on sandy tracks or identify birds by their calls.",
            "**Ethical, Uncrowded Wildlife Viewing:** We strictly follow Department of Wildlife Conservation (DWC) speed limits, never off-road or corner animals, and switch off engines at sightings so you can watch and photograph wildlife in peace.",
            "**Custom-Built 4x4 Open-Top Cruisers:** Our fleet includes both **Luxury Safari Jeeps** (elevated three-tier padded seating, 360° open view, sun canopy, USB charging) and **Super Luxury Jeeps** (quilted high-back seats, upgraded suspension, extra legroom).",
            "**Prices** Compare [jeep hire, meal packs and shared seats](/yala-safari-price). Check which options include park entry before you choose.",
          ],
        },
      ],
    },
    {
      id: "our-jeeps",
      heading: "Inside Our 4x4 Yala Safari Jeep Fleet",
      blocks: [
        {
          type: "p",
          text: `Each of our 4x4 safari vehicles seats a maximum of **${JEEP_CAPACITY} passengers** across three elevated forward-facing rows behind the driver's cab, with a view to the sides for photography and birdwatching.`,
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Do I speak to the safari operator directly?",
      a: "Yes. When you message Yala Park Safari on WhatsApp, you speak directly to our local team.",
    },
  ],
  cta: {
    heading: "Plan a Trip With Our Team",
    text: "Compare our [Yala safari tour packages](/yala-safari-tours) or send us a message on WhatsApp to ask about dates and hotel pickup.",
  },
  related: ["/yala-safari-tours", "/yala-safari-price", "/yala-national-park", "/contact"],
  updated: "2026-12-19",
};

export const contactPage: PageContent = {
  path: "/contact",
  title: "Contact Yala Park Safari | WhatsApp Enquiries and Pickup",
  description:
    "Ask Yala Park Safari about private and shared jeep availability, pickup from your hotel, park tickets or a quote for a larger group in Sri Lanka.",
  breadcrumb: "Contact",
  eyebrow: "Direct WhatsApp enquiries",
  h1: "Contact Yala Park Safari",
  intro: [
    "Ask about [safari options](/yala-safari-tours), [jeep prices and park entry](/yala-safari-price), [hotel pickup](/yala-safari-pickup) or multiple jeeps for a larger group.",
    "The [quote form](/#book) opens WhatsApp with your name and trip details in a draft. Review the details before sending. Wait for confirmation of availability and the full price, including any transfer costs.",
  ],
  heroImage: media.about,
  quickFacts: [
    { label: "Service area", value: siteConfig.location },
    { label: "Typical full-day trip", value: "5 am pickup to 6:30 pm return" },
    { label: "Before paying", value: "Confirm payment, cancellation and refund terms" },
    {
      label: "Included pickup",
      value: "[Tissamaharama, Kirinda, Debarawewa and Yoda Wewa](/yala-safari-pickup)",
    },
  ],
  sections: [
    {
      id: "what-to-send",
      heading: "What Details to Include When You Message Us",
      blocks: [
        {
          type: "p",
          text: "Please include these details so we can check availability and prepare a quote.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Preferred Safari Date & Session:** Morning (5:00 AM pickup), Extended 7-Hour Morning (5:00 AM – 12:00 PM), Afternoon (2:00 PM pickup), or Full-Day (5:00 AM – 6:30 PM).",
            "**Package Type:** [Full-Day Private](/yala-safari-tours/full-day), [Half-Day Private](/yala-safari-tours/half-day) (Luxury or Super Luxury Jeep), or [Shared Group Safari](/yala-safari-tours/shared).",
            "**Number of Guests:** Adults and any children (plus ages if under 12 for DWC park ticket guidance).",
            "**Your Hotel Name & Town:** e.g., [Tissamaharama, Kirinda](/yala-safari-pickup/tissamaharama), [Kataragama](/yala-safari-pickup/kataragama), [Mirissa](/yala-safari-pickup/mirissa), [Udawalawe](/yala-safari-pickup/udawalawe), or [Tangalle / Bentota](/yala-safari-pickup/south-coast).",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "How far in advance should I book my Yala safari?",
      a: "During busy periods, try to enquire two to seven days ahead. If you’re already near the park, send your preferred date and ask what is still available.",
    },
  ],
  cta: {
    heading: "Message Yala Park Safari on WhatsApp Now",
    text: "Tap below to start a WhatsApp chat with our local team or build your custom safari package in our online calculator.",
  },
  related: ["/yala-safari-tours", "/yala-safari-price", "/yala-safari-pickup", "/about"],
  updated: "2026-12-19",
};
