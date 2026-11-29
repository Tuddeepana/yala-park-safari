import { media } from "@/data/media";
import { siteConfig } from "@/data/site-config";
import type { PageContent } from "./types";

export const aboutPage: PageContent = {
  path: "/about",
  title: "About Yala Park Safari – Local Tissamaharama Operator",
  description:
    "Meet Yala Park Safari, an independent local Yala safari tour operator based in Tissamaharama, Sri Lanka. Learn about our wildlife trackers, 4x4 jeep fleet & ethical safari standards.",
  breadcrumb: "About Us",
  eyebrow: "Independent Local Operator · Tissamaharama, Sri Lanka",
  h1: "About Yala Park Safari: Local Trackers & Custom 4x4 Safari Jeeps",
  intro: [
    "**Yala Park Safari** is an independent local safari operator based in **Tissamaharama**, 25 minutes from the Palatupana (Block 1) and Katagamuwa entrances of [Yala National Park, Sri Lanka](/yala-national-park).",
    "We started with a simple mission: give international and Sri Lankan travellers a direct, transparent way to book well-maintained 4x4 safari jeeps and experienced local wildlife trackers on WhatsApp—without hotel markups, middleman commissions, or rushed drives.",
  ],
  heroImage: media.about,
  quickFacts: [
    { label: "Home Base", value: "Tissamaharama, Southern Province" },
    { label: "Vehicle Fleet", value: "Luxury & Super Luxury 4x4 Open Jeeps" },
    { label: "Gates Covered", value: "Palatupana (Block 1) & Katagamuwa (Block 5)" },
    { label: "Booking Model", value: "Direct WhatsApp Reservation · Transparent LKR/USD/EUR" },
  ],
  sections: [
    {
      id: "what-sets-us-apart",
      heading: "What Makes Our Yala Safari Tours Different",
      blocks: [
        {
          type: "list",
          items: [
            "**Experienced Local Wildlife Drivers & Trackers:** Our drivers grew up in the villages bordering Yala National Park. They read alarm calls from spotted deer and langurs, recognize individual leopard territories across Block 1 and Block 5, and share insights on Sri Lanka's birdlife and flora.",
            "**Ethical, Uncrowded Wildlife Viewing:** We strictly follow Department of Wildlife Conservation (DWC) speed limits, never off-road or corner animals, and switch off engines at sightings so you can watch and photograph wildlife in peace.",
            "**Custom-Built 4x4 Open-Top Cruisers:** Our fleet includes both **Luxury Safari Jeeps** (elevated three-tier padded seating, 360° open view, sun canopy, USB charging) and **Super Luxury Jeeps** (quilted high-back seats, upgraded suspension, extra legroom).",
            "**Published, Honest Pricing:** Every rate on our [Yala Safari Price page](/yala-safari-price) and homepage calculator is listed clearly in LKR with USD and EUR equivalents.",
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
          text: "Each of our 4x4 safari vehicles seats a maximum of **6 passengers** across three elevated forward-facing rows behind the driver's cab, guaranteeing every guest a side window seat and clear sightlines for binoculars and cameras.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Are you a broker or a local Tissamaharama safari operator?",
      a: "We are an independent local operator based directly in the Tissamaharama / Yala National Park area. When you message us on WhatsApp, you speak directly with our local dispatch and reservation desk.",
    },
  ],
  cta: {
    heading: "Plan Your Safari Directly With Our Tissamaharama Team",
    text: "Compare our [Yala safari tour packages](/yala-safari-tours) or send us a message on WhatsApp to ask about dates and hotel pickup.",
  },
  related: [
    "/yala-safari-tours",
    "/yala-safari-price",
    "/yala-national-park",
    "/contact",
  ],
  updated: "2026-11-29",
};

export const contactPage: PageContent = {
  path: "/contact",
  title: "Contact Yala Park Safari – WhatsApp Booking & Location",
  description:
    "Contact Yala Park Safari in Tissamaharama, Sri Lanka. Book your private or shared Yala National Park jeep safari on WhatsApp, check pickup times, or request a group quote.",
  breadcrumb: "Contact",
  eyebrow: "Direct WhatsApp Reservation Desk · Tissamaharama",
  h1: "Contact Yala Park Safari",
  intro: [
    "Have a question about our [Yala safari tours](/yala-safari-tours), [2027 jeep & ticket prices](/yala-safari-price), [hotel pickup times](/yala-safari-pickup), or multi-jeep group bookings? Our Tissamaharama reservation desk replies quickly on WhatsApp seven days a week.",
    "For the fastest itemized quote, you can also fill out the interactive calculator on our [homepage booking form](/#book), which formats your full itinerary and price breakdown for WhatsApp in one tap.",
  ],
  heroImage: media.about,
  quickFacts: [
    { label: "Base Location", value: siteConfig.location },
    { label: "Safari Operating Hours", value: "5:00 AM – 6:30 PM Daily" },
    { label: "WhatsApp Desk", value: "Fast Direct Response (7 Days)" },
    { label: "Free Pickup Area", value: "[Tissamaharama, Kirinda & Kataragama](/yala-safari-pickup)" },
  ],
  sections: [
    {
      id: "what-to-send",
      heading: "What Details to Include When You Message Us",
      blocks: [
        {
          type: "p",
          text: "To help our team confirm jeep availability and give you an exact pickup time on the first reply, let us know:",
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
      a: "During peak travel months (December to April and July to August), we recommend reserving your private or shared jeep at least 2 to 7 days in advance. Last-minute next-morning bookings are also welcome—message us on WhatsApp before 9:00 PM the evening prior.",
    },
  ],
  cta: {
    heading: "Message Yala Park Safari on WhatsApp Now",
    text: "Tap below to start a WhatsApp chat with our local team or build your custom safari package in our online calculator.",
  },
  related: [
    "/yala-safari-tours",
    "/yala-safari-price",
    "/yala-safari-pickup",
    "/about",
  ],
  updated: "2026-11-29",
};

