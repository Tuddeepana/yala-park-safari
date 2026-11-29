import { media } from "@/data/media";
import type { PageContent } from "./types";

export const yalaSafariToursPage: PageContent = {
  path: "/yala-safari-tours",
  title: "Yala Safari Packages – Full-Day, Half-Day & Shared Jeeps",
  description:
    "Compare all Yala safari tours and packages in Sri Lanka: 13.5-hour Full-Day Private Safari, 5h & 7h Half-Day Private Jeeps, and Shared Group Safaris from Rs. 8,000.",
  breadcrumb: "Yala Safari Tours",
  eyebrow: "Private & Shared 4x4 Jeep Packages",
  h1: "Yala Safari Tours & Jeep Safari Packages in Sri Lanka",
  intro: [
    "At [Yala Park Safari](/), we run four clearly priced **Yala safari tour packages** from our base in [Tissamaharama](/yala-safari-pickup/tissamaharama)—25 minutes from the Palatupana (Block 1) entrance of [Yala National Park](/yala-national-park).",
    "Every package includes a custom open-sided 4x4 safari cruiser, an experienced local wildlife driver/tracker, fuel, and free hotel pickup in Tissamaharama, Kirinda, and Debarawewa.",
  ],
  heroImage: media.hero,
  quickFacts: [
    { label: "Full-Day Private (13.5h)", value: "[From Rs. 28,000 / jeep](/yala-safari-tours/full-day)" },
    { label: "Extended Half-Day (7h)", value: "[From Rs. 17,000 / jeep](/yala-safari-tours/half-day)" },
    { label: "Standard Half-Day (5h)", value: "[From Rs. 14,000 / jeep](/yala-safari-tours/half-day)" },
    { label: "Shared Safari Seat", value: "[From Rs. 8,000 or €45](/yala-safari-tours/shared)" },
  ],
  sections: [
    {
      id: "compare-packages",
      heading: "Compare Our 4 Yala Safari Tour Packages Side by Side",
      blocks: [
        {
          type: "table",
          caption: "All Yala Park Safari packages compared",
          head: ["Package", "Type & Capacity", "Duration & Pickup", "Starting Price", "Best For"],
          rows: [
            [
              "[Full-Day Private Safari](/yala-safari-tours/full-day)",
              "Private 4x4 Jeep (1–6 guests)",
              "13.5 Hours (5:00 AM – 6:30 PM)",
              "Rs. 28,000 Luxury / Rs. 32,000 Super Luxury",
              "Dedicated [leopard tracking](/leopard-safari-sri-lanka), photographers & families wanting an unhurried full day",
            ],
            [
              "[7-Hour Extended Half-Day Safari](/yala-safari-tours/half-day)",
              "Private 4x4 Jeep (1–6 guests)",
              "7 Hours (5:00 AM – 12:00 PM)",
              "Rs. 17,000 Luxury / Rs. 19,000 Super Luxury",
              "**Most popular:** Covers dawn peak + two quiet late-morning hours after 5h jeeps exit",
            ],
            [
              "[5-Hour Standard Half-Day Safari](/yala-safari-tours/half-day)",
              "Private 4x4 Jeep (1–6 guests)",
              "5 Hours (5–10 AM or 2–6:30 PM)",
              "Rs. 14,000 Luxury / Rs. 17,000 Super Luxury",
              "Travellers on a tighter morning or afternoon itinerary",
            ],
            [
              "[Shared Group Safari](/yala-safari-tours/shared)",
              "Shared 4x4 Jeep (per seat)",
              "7h Morning or 13.5h Full Day",
              "Rs. 8,000 seat advance or €45 / €65 All-Inc",
              "Solo travellers & couples wanting per-person pricing",
            ],
          ],
        },
      ],
    },
    {
      id: "vehicle-tiers",
      heading: "Luxury Safari Jeep vs. Super Luxury Safari Jeep",
      blocks: [
        {
          type: "p",
          text: "On any private Yala safari tour, you can select between two 4x4 open-top vehicle tiers:",
        },
        {
          type: "list",
          items: [
            "**Luxury Safari Jeep (Standard 4x4 Cruiser):** Custom elevated three-tier forward-facing seats, 360° open sides, roll-down rain covers, canvas sun roof, and USB charging ports.",
            "**Super Luxury Safari Jeep (Extra-Comfort Cruiser):** High-back quilted leather seats with extra cushioning, upgraded off-road suspension for long drives over rocky tracks, extra legroom, and padded camera rests for telephoto lenses.",
          ],
        },
      ],
    },
    {
      id: "meals-and-addons",
      heading: "Optional Safari Breakfast & Banana-Leaf Village Lunch Packs",
      blocks: [
        {
          type: "p",
          text: "Because a 5:00 AM pickup leaves before most hotel breakfast buffets open, you can add freshly prepared meals directly in our booking form:",
        },
        {
          type: "list",
          items: [
            "**Half-Day Breakfast & Water Pack (+Rs. 820 / person):** Packed safari breakfast (sandwiches, boiled egg, tropical fruit, sweet snack) + chilled mineral water bottle enjoyed at the beach or river rest area.",
            "**Full-Day Complete Meals & Drinks Pack (+Rs. 2,000 / person):** Packed morning breakfast + authentic Sri Lankan village rice & curry lunch wrapped in banana leaf + fresh seasonal fruit dessert + chilled 1L mineral water.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Which Yala safari package is best for first-time visitors?",
      a: "Our **7-Hour Extended Half-Day Private Safari (5:00 AM – 12:00 PM)** is our #1 recommendation for most visitors. For only Rs. 3,000 more per jeep than the 5-hour drive, you get two extra morning hours inside the park after the early rush leaves.",
    },
    {
      q: "Can groups larger than 6 guests book multiple jeeps together?",
      a: "Yes. Each safari jeep seats up to 6 passengers so every guest has an unobstructed window seat. For groups of 7 to 30+ travellers, we dispatch multiple private jeeps that travel in radio contact with each other.",
    },
  ],
  cta: {
    heading: "Select Your Yala Safari Package & Reserve on WhatsApp",
    text: "Check our [2027 Yala Safari Price breakdown](/yala-safari-price) or open the homepage calculator to customize your jeep tier, meals, and pickup hotel.",
  },
  related: [
    "/yala-safari-tours/full-day",
    "/yala-safari-tours/half-day",
    "/yala-safari-tours/shared",
    "/yala-safari-price",
  ],
  updated: "2026-11-29",
};

export const fullDaySafariPage: PageContent = {
  path: "/yala-safari-tours/full-day",
  parent: "/yala-safari-tours",
  title: "Full-Day Yala Safari – 13.5 Hr Private Jeep Tour",
  description:
    "Book a 13.5-hour Full-Day Private Yala Safari (5:00 AM – 6:30 PM) from Rs. 28,000 per jeep (up to 6 guests). Maximum leopard, sloth bear & elephant tracking in Yala National Park.",
  breadcrumb: "Full-Day Yala Safari",
  eyebrow: "13.5-Hour Private Expedition · 5:00 AM – 6:30 PM",
  h1: "Full-Day Private Yala Safari Tour (13.5 Hours)",
  intro: [
    "Our **Full-Day Private Yala Safari** is a dawn-to-dusk 13.5-hour wildlife expedition designed for travellers, families, and wildlife photographers who want the highest possible chance of spotting [Sri Lankan leopards](/leopard-safari-sri-lanka), sloth bears, and elephant herds across [Yala National Park](/yala-national-park).",
    "Priced per jeep for up to 6 guests (**Rs. 28,000 LKR / ~$92 USD** for a Luxury Jeep or **Rs. 32,000 LKR / ~$105 USD** for a Super Luxury Jeep), you have exclusive control over your pace, route, and stops from 6:00 AM gate opening until 6:00 PM gate close.",
  ],
  heroImage: media.hero,
  quickFacts: [
    { label: "Duration", value: "13.5 Hours (5:00 AM – 6:30 PM)" },
    { label: "Luxury 4x4 Jeep", value: "Rs. 28,000 (~$92) / jeep (1–6 guests)" },
    { label: "Super Luxury Jeep", value: "Rs. 32,000 (~$105) / jeep (1–6 guests)" },
    { label: "Full-Day Meals Pack", value: "+Rs. 2,000 / person (Breakfast + Lunch)" },
  ],
  sections: [
    {
      id: "hour-by-hour-itinerary",
      heading: "Full-Day Yala Safari Hour-by-Hour Itinerary",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**5:00 AM – Complimentary Hotel Pickup:** Your tracker meets you at your hotel in [Tissamaharama, Kirinda, or Kataragama](/yala-safari-pickup) in your private open-top 4x4 jeep.",
            "**5:35 AM – Park Entrance & Ticket Assistance:** Arrive at Palatupana Gate (Block 1) or Katagamuwa Gate to purchase official DWC tickets and line up for the first 6:00 AM entry wave.",
            "**6:00 AM – 9:30 AM – Dawn Predator Patrol:** Track fresh leopard pugmarks along sandy tracks while spotted deer, junglefowl, peacocks, and elephants emerge in the cool morning light.",
            "**9:30 AM – 12:00 PM – Deep Park Exploration:** As 5-hour morning jeeps leave the park, your driver pushes deeper toward remote waterholes, rocky outcrops, and *palu* groves.",
            "**12:00 PM – 2:00 PM – Shaded Midday Break & Village Lunch:** Relax at the designated Patanangala beach rest area or Menik Ganga riverbank with your freshly prepared Sri Lankan banana-leaf rice & curry lunch and tropical fruit.",
            "**2:00 PM – 6:00 PM – Afternoon Waterholes & Golden Hour:** Explore lagoons as elephants come to bathe and track leopards emerging onto granite boulders in late-afternoon golden light.",
            "**6:00 PM – 6:30 PM – Exit & Hotel Drop-Off:** Exit at park closing and return comfortably to your hotel.",
          ],
        },
      ],
    },
    {
      id: "whats-included",
      heading: "What Is Included & Excluded in the Full-Day Private Safari",
      blocks: [
        {
          type: "table",
          caption: "Full-Day Private Yala Safari inclusions & optional extras",
          head: ["Included in Base Jeep Rate", "Optional Add-Ons / Paid at Gate"],
          rows: [
            [
              "Private 4x4 safari jeep exclusively for your group (up to 6 guests)",
              "Official DWC park entrance ticket (~Rs. 15,000 / ~$45 per foreign adult at gate)",
            ],
            [
              "Experienced local wildlife driver/tracker for the full 13.5 hours",
              "Full-Day Meals & Drinks Pack (+Rs. 2,000 / person: breakfast + rice & curry lunch + fruit + 1L water)",
            ],
            [
              "All fuel, park road coverage & free pickup in Tissamaharama / Kirinda",
              "Upgrade to Super Luxury Jeep (+Rs. 4,000 per jeep)",
            ],
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Do we pay extra for the full-day park ticket vs. a half-day park ticket?",
      a: "The official DWC Yala National Park permit is a single day-entry ticket valid from 6:00 AM to 6:00 PM, so foreign visitors pay the same single-day DWC ticket fee (~$45 USD per adult) whether staying for 5 hours or the full 12 hours inside the park.",
    },
    {
      q: "Is a 13.5-hour full-day safari too long for children?",
      a: "Because your jeep is 100% private, you set the pace. We stop at clean rest areas with washrooms at mid-morning and for a 1.5–2 hour shaded lunch break by the ocean or river at midday—and if your family ever wishes to return earlier in the afternoon, your driver adjusts immediately.",
    },
  ],
  cta: {
    heading: "Book Your Full-Day Private Yala Safari",
    text: "Lock in your 13.5-hour private 4x4 jeep and tracker from Rs. 28,000 LKR per jeep via WhatsApp.",
    safari: "full-day",
  },
  related: [
    "/yala-safari-tours/half-day",
    "/yala-safari-tours/shared",
    "/leopard-safari-sri-lanka",
    "/yala-safari-price",
  ],
  updated: "2026-11-29",
};

export const halfDaySafariPage: PageContent = {
  path: "/yala-safari-tours/half-day",
  parent: "/yala-safari-tours",
  title: "Half-Day Yala Safari – Morning & Afternoon Private Jeep",
  description:
    "Book a Half-Day Private Yala Safari from Rs. 14,000 per jeep (up to 6 guests). Choose our 7-hour extended morning drive (5 AM–12 PM) or 5-hour morning or afternoon game drive.",
  breadcrumb: "Half-Day Yala Safari",
  eyebrow: "5-Hour Standard or 7-Hour Extended Private Jeep",
  h1: "Half-Day Private Yala Safari Tour (Morning & Afternoon Options)",
  intro: [
    "Our **Half-Day Private Yala Safari** gives your family or group your own 4x4 open-top safari jeep and local wildlife tracker without committing an entire day of your Sri Lanka itinerary.",
    "You can choose between two half-day durations: our **7-Hour Extended Morning Safari (5:00 AM – 12:00 PM)** from **Rs. 17,000 LKR (~$56 USD)** per jeep, or our **5-Hour Standard Half-Day Safari** (Morning 5:00–10:00 AM or Afternoon 2:00–6:30 PM) from **Rs. 14,000 LKR (~$46 USD)** per jeep for up to 6 guests.",
  ],
  heroImage: media.halfDaySafari,
  quickFacts: [
    { label: "5-Hour Standard Jeep", value: "Rs. 14,000 Luxury / Rs. 17,000 Super Luxury" },
    { label: "7-Hour Extended Jeep", value: "Rs. 17,000 Luxury / Rs. 19,000 Super Luxury" },
    { label: "Sessions Available", value: "Morning (5 AM) or Afternoon (2 PM)" },
    { label: "Breakfast Add-On", value: "+Rs. 820 / person (Packed Breakfast + Water)" },
  ],
  sections: [
    {
      id: "7-hour-vs-5-hour",
      heading: "7-Hour Extended Morning vs. 5-Hour Standard Half-Day Safari",
      blocks: [
        {
          type: "p",
          text: "Why do most of our guests choose the **7-hour extended morning drive** over the standard 5-hour drive? The difference comes down to what happens inside [Yala Block 1](/yala-national-park) after 9:30 AM:",
        },
        {
          type: "table",
          caption: "Comparing our three half-day private Yala safari sessions",
          head: ["Session", "Pickup – Drop-Off", "Luxury Jeep", "Super Luxury Jeep", "Key Advantage"],
          rows: [
            [
              "**7-Hour Extended Morning** *(Most Popular)*",
              "5:00 AM – 12:00 PM (Noon)",
              "**Rs. 17,000** (~$56)",
              "**Rs. 19,000** (~$62)",
              "Stays two extra hours after 5h jeeps exit at 9:30 AM—quietest waterhole leopard viewing",
            ],
            [
              "**5-Hour Standard Morning**",
              "5:00 AM – 10:00 AM",
              "**Rs. 14,000** (~$46)",
              "**Rs. 17,000** (~$56)",
              "First-wave 6:00 AM entry; back at your hotel in time for late checkout or onward travel",
            ],
            [
              "**5-Hour Afternoon Drive**",
              "2:00 PM – 6:30 PM",
              "**Rs. 14,000** (~$46)",
              "**Rs. 17,000** (~$56)",
              "No early alarm; great for bathing elephant herds and golden-hour leopards until 6:00 PM close",
            ],
          ],
        },
      ],
    },
    {
      id: "itinerary",
      heading: "What to Expect on Your Half-Day Private Safari",
      blocks: [
        {
          type: "list",
          items: [
            "**Complimentary Hotel Pickup:** Free pickup from any hotel or guesthouse in [Tissamaharama, Kirinda, Debarawewa, or Yoda Wewa](/yala-safari-pickup/tissamaharama) (or [Kataragama](/yala-safari-pickup/kataragama) for Katagamuwa Gate).",
            "**Official Ticket Counter Stop:** Your driver assists you at the DWC counter (~Rs. 15,000 LKR / ~$45 USD per foreign adult; local NIC rate for Sri Lankans).",
            "**Focused Wildlife Game Drive:** Track leopards, elephants, sloth bears, crocodiles, and birdlife with a 20-minute beach or river refreshment pause.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Is the morning or afternoon half-day Yala safari better?",
      a: "Both sessions offer great wildlife, but the **morning session (5:00 AM pickup)** has a slight edge for [leopard tracking](/leopard-safari-sri-lanka) and birdlife because animals are active right at 6:00 AM gate opening. The **afternoon session (2:00 PM pickup)** is ideal if you travel into Tissamaharama from [Mirissa](/yala-safari-pickup/mirissa), Ella, or [Udawalawe](/yala-safari-pickup/udawalawe) the same morning.",
    },
    {
      q: "Is the Rs. 14,000 / Rs. 17,000 price for the whole jeep?",
      a: "Yes! That price covers the entire private 4x4 jeep and tracker for up to 6 guests—not per person. See our full [Yala Safari Price 2027 guide](/yala-safari-price) for sample group totals.",
    },
  ],
  cta: {
    heading: "Reserve Your Half-Day Private Yala Safari Jeep",
    text: "Pick your 5-hour or 7-hour session in the booking calculator and confirm directly with our local team on WhatsApp.",
    safari: "half-day",
  },
  related: [
    "/yala-safari-tours/full-day",
    "/yala-safari-tours/shared",
    "/yala-safari-price",
    "/yala-national-park",
  ],
  updated: "2026-11-29",
};

export const sharedSafariPage: PageContent = {
  path: "/yala-safari-tours/shared",
  parent: "/yala-safari-tours",
  title: "Shared Yala Safari – Join a Group Jeep from Rs. 8,000",
  description:
    "Book a Shared Yala Safari seat for solo travellers & couples. Join a 7-hour morning or full-day 4x4 group jeep in Yala National Park from Rs. 8,000 / seat or €45 all-inclusive.",
  breadcrumb: "Shared Yala Safari",
  eyebrow: "Solo Travellers & Couples · Per-Person Pricing",
  h1: "Shared Yala Safari Tour: Budget-Friendly Group Jeep Seats",
  intro: [
    "Travelling solo or as a couple and want to split the cost of a 4x4 jeep and park permit? Our **Shared Yala Safari** lets you reserve individual window seats in an open-top safari jeep alongside other friendly travellers.",
    "Choose either our **Rs. 8,000 LKR (~$26 USD) seat advance option** (pay your park ticket at the gate) or our convenient **€45 EUR All-Inclusive 7-Hour Morning Safari** (**€65 EUR for Full Day**) with your official Yala National Park entrance ticket included.",
  ],
  heroImage: media.sharedSafari,
  quickFacts: [
    { label: "7h Morning Seat Only", value: "Rs. 8,000 (~$26) / person + gate ticket" },
    { label: "7h Morning All-Inclusive", value: "€45 EUR / person (Ticket Included)" },
    { label: "Full-Day Shared Options", value: "Rs. 12,000 / seat or €65 All-Inclusive" },
    { label: "Max Passengers", value: "Guaranteed window seat (max 6 guests)" },
  ],
  sections: [
    {
      id: "how-shared-safari-works",
      heading: "How Our Shared Group Yala Safari Works",
      blocks: [
        {
          type: "p",
          text: "Unlike overcrowded budget trucks, we cap every shared 4x4 safari jeep at a maximum of **6 guests** on three elevated forward-facing rows—so every passenger gets an unobstructed side view for wildlife spotting and photography.",
        },
        {
          type: "table",
          caption: "Shared Yala Safari pricing options (per person)",
          head: ["Shared Package Plan", "Duration & Pickup", "Price Per Person", "What Is Included"],
          rows: [
            [
              "**7-Hour Morning – All-Inclusive (EUR)**",
              "5:00 AM – 12:00 PM",
              "**€45 EUR / person**",
              "Shared 4x4 jeep seat, tracker, free Tissa pickup **+ Official DWC Park Entry Ticket INCLUDED**",
            ],
            [
              "**7-Hour Morning – Seat Advance (LKR)**",
              "5:00 AM – 12:00 PM",
              "**Rs. 8,000 LKR / seat**",
              "Shared 4x4 jeep seat, tracker & free Tissa pickup (DWC ticket ~Rs. 15,000 paid at gate)",
            ],
            [
              "**Full-Day Shared – All-Inclusive (EUR)**",
              "5:00 AM – 6:30 PM",
              "**€65 EUR / person**",
              "13.5-hour shared jeep seat, tracker, Tissa pickup **+ Official DWC Park Entry Ticket INCLUDED**",
            ],
            [
              "**Full-Day Shared – Seat Advance (LKR)**",
              "5:00 AM – 6:30 PM",
              "**Rs. 12,000 LKR / seat**",
              "13.5-hour shared jeep seat, tracker & Tissa pickup (DWC ticket paid at gate)",
            ],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: "Travelling as 3 or more guests? Compare private vs. shared cost!",
          text: "If you have **3 or more people** in your group, booking a [Half-Day Private Safari](/yala-safari-tours/half-day) (Rs. 14,000–17,000 for the whole jeep) is actually **cheaper per person** than buying 3 individual shared seats—and you get the entire jeep to yourselves! See our [Yala Safari Price comparison](/yala-safari-price).",
        },
      ],
    },
    {
      id: "daily-departures",
      heading: "Daily 5:00 AM Shared Jeep Departures from Tissamaharama",
      blocks: [
        {
          type: "list",
          items: [
            "**Pickup Window (4:50 AM – 5:15 AM):** Our driver collects each guest from hotels and guesthouses across [Tissamaharama, Debarawewa, Yoda Wewa, and Kirinda](/yala-safari-pickup/tissamaharama).",
            "**7-Hour Morning Game Drive (6:00 AM – 11:30 AM inside park):** Instead of cutting the drive short at 9:30 AM, our standard shared morning departure runs for the full **7-hour extended window** until noon.",
            "**Optional Breakfast Pack (+Rs. 820 / person):** Add a packed safari breakfast and chilled mineral water bottle when booking.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "What if nobody else has booked the shared jeep on my date?",
      a: "We coordinate daily shared departures from Tissamaharama year-round. Message us on WhatsApp with your preferred date and guest count (1 or 2 seats) and we will confirm existing group availability immediately.",
    },
    {
      q: "Why is the €45 All-Inclusive shared package such good value?",
      a: "Because the official DWC gate permit includes a per-jeep service charge that is split across all passengers in the vehicle, our **€45 EUR all-inclusive package** covers both your 7-hour jeep seat and your official national park entrance ticket in one fixed price.",
    },
  ],
  cta: {
    heading: "Reserve Your Shared Yala Safari Seat on WhatsApp",
    text: "Send your date and number of seats (1 or 2 guests) via our booking form to join our next 5:00 AM shared departure.",
    safari: "shared",
  },
  related: [
    "/yala-safari-tours/half-day",
    "/yala-safari-tours/full-day",
    "/yala-safari-price",
    "/yala-safari-pickup/tissamaharama",
  ],
  updated: "2026-11-29",
};

