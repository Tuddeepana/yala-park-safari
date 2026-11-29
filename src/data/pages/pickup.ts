import { media } from "@/data/media";
import type { PageContent } from "./types";

export const pickupHubPage: PageContent = {
  path: "/yala-safari-pickup",
  title: "Yala Safari Hotel Pickup Locations & Transfers",
  description:
    "Free hotel pickup in Tissamaharama, Kirinda & Kataragama for Yala safari tours, plus private day-trip transfers from Mirissa, Udawalawe, Tangalle, Bentota & Ella.",
  breadcrumb: "Hotel Pickup Locations",
  eyebrow: "Door-to-Park Transfers · Southern & Uva Provinces",
  h1: "Yala Safari Hotel Pickup Locations & Day-Trip Transfers",
  intro: [
    "Where you stay the night before your [Yala safari tour](/) determines your wake-up time, which entrance gate your 4x4 jeep uses, and whether you need a highway transfer.",
    "We provide **free 4x4 safari jeep pickup and drop-off** from hotels in **Tissamaharama, Kirinda, Debarawewa, Yoda Wewa, and Kataragama**, and we arrange private A/C car or van transfers for guests travelling from **Mirissa, Weligama, Tangalle, Udawalawe, Bentota, Ahungalla, and Ella**.",
  ],
  heroImage: media.about,
  quickFacts: [
    { label: "Free Jeep Pickup Zone", value: "[Tissamaharama & Kirinda](/yala-safari-pickup/tissamaharama) (25 mins)" },
    { label: "North Gate Pickup", value: "[Kataragama](/yala-safari-pickup/kataragama) (20 mins to Katagamuwa)" },
    { label: "Closest Wildlife Combo", value: "[Udawalawe to Yala](/yala-safari-pickup/udawalawe) (1 hr 30 mins)" },
    { label: "South Coast Beaches", value: "[Mirissa](/yala-safari-pickup/mirissa) & [Tangalle / Bentota](/yala-safari-pickup/south-coast)" },
  ],
  sections: [
    {
      id: "comparison-table",
      heading: "Yala National Park Distance, Drive Time & Pickup Options by Town",
      blocks: [
        {
          type: "table",
          caption: "Comparing departure towns for a Yala National Park safari",
          head: ["Departure Town", "Distance & Route", "One-Way Drive Time", "Recommended Departure", "Transfer Type"],
          rows: [
            [
              "[Tissamaharama & Kirinda](/yala-safari-pickup/tissamaharama)",
              "20–24 km via Kirinda–Palatupana Rd (B464)",
              "**20–30 minutes**",
              "5:00 AM (Morning) / 2:00 PM (Afternoon)",
              "**FREE** direct in your 4x4 safari jeep",
            ],
            [
              "[Kataragama](/yala-safari-pickup/kataragama)",
              "14–18 km via Katagamuwa Road",
              "**20–25 minutes**",
              "5:15 AM (Morning) / 2:00 PM (Afternoon)",
              "**FREE / Low-cost** direct in your 4x4 safari jeep",
            ],
            [
              "[Udawalawe](/yala-safari-pickup/udawalawe)",
              "75 km via Thanamalwila–Wellawaya–Tissa (A2 / B424)",
              "**1 hr 30 mins**",
              "3:45 AM (Morning) / 12:15 PM (Afternoon)",
              "Private A/C car or van to Tissa jeep hub (luggage stored safely)",
            ],
            [
              "[Mirissa & Weligama](/yala-safari-pickup/mirissa)",
              "135 km via Southern Expressway (E01) to Mattala/Kasagala",
              "**2 hrs 15 mins**",
              "3:00 AM (Morning) / 11:30 AM (Afternoon)",
              "Private A/C car or van to Tissa + 4x4 safari jeep at park",
            ],
            [
              "[Tangalle, Bentota & South Coast](/yala-safari-pickup/south-coast)",
              "70 km (Tangalle) to 215 km (Bentota/Ahungalla) via A2 & E01",
              "**1 hr 15 mins – 3 hrs**",
              "2:30–4:00 AM (Morning) or Afternoon drive",
              "Private A/C coastal transfer + 4x4 safari jeep",
            ],
          ],
        },
      ],
    },
    {
      id: "luggage-and-one-way-transfers",
      heading: "Travelling Between Destinations? Do a Yala Safari En Route With Luggage Storage",
      blocks: [
        {
          type: "p",
          text: "Many travellers visit Yala while moving between **Ella / Udawalawe** and the **South Coast beaches (Tangalle, Hiriketiya, Mirissa, Unawatuna, Bentota)**. You do not need to backtrack: our private A/C transfer driver picks you up with your suitcases, stores your luggage securely at our Tissamaharama base during your 4x4 game drive, and drops you at your next beach or hill-country hotel afterward.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Which town is the best place to stay overnight before a Yala safari?",
      a: "[Tissamaharama or Kirinda](/yala-safari-pickup/tissamaharama) is the #1 base for Yala Block 1 (Palatupana Gate), giving you a relaxed 5:00 AM complimentary jeep pickup. [Kataragama](/yala-safari-pickup/kataragama) is the best base for Katagamuwa Gate (Block 1 North and Block 5).",
    },
  ],
  cta: {
    heading: "Tell Us Your Hotel Name for an Instant Pickup Schedule",
    text: "Enter your hotel or town in our booking form or message us on WhatsApp and we will confirm your exact pickup time and route.",
  },
  related: [
    "/yala-safari-pickup/tissamaharama",
    "/yala-safari-pickup/kataragama",
    "/yala-safari-pickup/mirissa",
    "/yala-safari-pickup/udawalawe",
  ],
  updated: "2026-11-29",
};

export const tissamaharamaPickupPage: PageContent = {
  path: "/yala-safari-pickup/tissamaharama",
  parent: "/yala-safari-pickup",
  title: "Tissamaharama Safari – Free Hotel Pickup to Yala",
  description:
    "Book a Tissamaharama safari to Yala National Park with 100% free 4x4 jeep pickup from Tissamaharama, Kirinda, Debarawewa & Yoda Wewa hotels. 25 mins to Palatupana Gate.",
  breadcrumb: "Tissamaharama",
  eyebrow: "Free 4x4 Jeep Pickup · 25 Mins to Palatupana Gate",
  h1: "Tissamaharama to Yala National Park: Free Hotel Pickup & Safari Tours",
  intro: [
    "**Tissamaharama** (locally called **Tissa**) and nearby **Kirinda** form the main gateway hub for [Yala National Park](/yala-national-park). Located just 20–24 km from **Palatupana Gate (Block 1)**, staying in Tissamaharama lets you wake up at 4:45 AM, step straight into your open-top 4x4 safari jeep at your hotel lobby at 5:00 AM, and reach the park entrance for the first 6:00 AM wildlife wave.",
    "Because [Yala Park Safari](/) is headquartered in Tissamaharama, **hotel pickup and drop-off are 100% free** across Tissamaharama town, Tissa Wewa, Yoda Wewa, Debarawewa, Weerawila, and Kirinda.",
  ],
  heroImage: media.about,
  quickFacts: [
    { label: "Distance to Palatupana Gate", value: "20–24 km (20–30 minutes)" },
    { label: "Pickup Cost", value: "100% Free in your 4x4 Safari Jeep" },
    { label: "Morning Pickup Time", value: "5:00 AM (5:15 AM in Kirinda)" },
    { label: "Afternoon Pickup Time", value: "2:00 PM (2:15 PM in Kirinda)" },
  ],
  sections: [
    {
      id: "pickup-zones-in-tissa",
      heading: "Tissamaharama & Kirinda Hotel Pickup Zones & Exact Timings",
      blocks: [
        {
          type: "table",
          caption: "Free safari jeep pickup schedule by Tissamaharama neighbourhood",
          head: ["Hotel Zone / Area", "Distance to Palatupana", "Morning Pickup", "Afternoon Pickup"],
          rows: [
            [
              "**Kirinda & Palatupana Buffer Zone** (Cinnamon Wild, Jetwing Yala, Chena Huts, Wild Coast, Laya Safari)",
              "4–12 km along B464",
              "**5:15 – 5:25 AM**",
              "**2:15 – 2:25 PM**",
            ],
            [
              "**Tissa Wewa & Town Centre** (Kithala Resort, EKHO Safari, Chaarya, Priyankara, Lakeside hotels)",
              "20–22 km via Kirinda Rd",
              "**5:00 AM**",
              "**2:00 PM**",
            ],
            [
              "**Yoda Wewa & Debarawewa** (Guesthouses & eco-lodges around Yoda Lake)",
              "22–25 km",
              "**4:55 – 5:00 AM**",
              "**1:55 – 2:00 PM**",
            ],
            [
              "**Weerawila & Mattala Approach** (DoubleTree by Hilton Weerawila, Flameback Eco Lodge)",
              "28–32 km",
              "**4:45 – 4:50 AM**",
              "**1:45 – 1:50 PM**",
            ],
          ],
        },
      ],
    },
    {
      id: "route-to-yala",
      heading: "The Route from Tissamaharama to Yala National Park (B464)",
      blocks: [
        {
          type: "p",
          text: "From Tissamaharama town, our jeeps drive south along the **Tissamaharama–Kirinda Road (B464)** past Tissa Wewa and Yoda Wewa wetlands, where you frequently spot painted storks, pelicans, and buffaloes even before reaching the park. After passing the coastal temple town of Kirinda and the salt pans of Palatupana, we arrive at the **DWC Palatupana Ticket Counter** at 5:35 AM so your jeep enters Block 1 as soon as the barrier lifts at 6:00 AM.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Should I stay in Tissamaharama or Kirinda for a Yala safari?",
      a: "Both are in our free 4x4 jeep pickup zone. **Tissamaharama** offers calm lakeside hotels around Tissa Wewa, supermarkets, ATMs, and local restaurants at great value. **Kirinda and Palatupana** offer beachfront luxury lodges 10–15 minutes closer to the Palatupana park gate.",
    },
    {
      q: "Can I join a shared Yala safari if I stay in Tissamaharama?",
      a: "Yes! Tissamaharama and Kirinda are the primary pickup hubs for our daily [Shared Group Safari](/yala-safari-tours/shared) (from Rs. 8,000 LKR seat advance or €45 EUR all-inclusive with park ticket).",
    },
  ],
  cta: {
    heading: "Staying in Tissamaharama or Kirinda? Book Free Jeep Pickup",
    text: "Choose your [Half-Day](/yala-safari-tours/half-day), [Full-Day](/yala-safari-tours/full-day), or [Shared Safari](/yala-safari-tours/shared) and enter your Tissamaharama hotel name for complimentary door-to-door pickup.",
  },
  related: [
    "/yala-safari-tours",
    "/yala-safari-price",
    "/yala-safari-pickup/kataragama",
    "/yala-national-park",
  ],
  updated: "2026-11-29",
};

export const kataragamaPickupPage: PageContent = {
  path: "/yala-safari-pickup/kataragama",
  parent: "/yala-safari-pickup",
  title: "Yala Safari from Kataragama – Pickup & Jeep Tours",
  description:
    "Travelling from Kataragama to Yala? Book a private 4x4 Yala safari from Kataragama entering via Katagamuwa Gate (20 mins) into Yala Block 1 & quieter Block 5.",
  breadcrumb: "Kataragama",
  eyebrow: "Katagamuwa Gate Access · Block 1 & Block 5",
  h1: "Kataragama to Yala National Park: Katagamuwa Gate Safari Tours",
  intro: [
    "Staying in the sacred pilgrimage town of **Kataragama** puts you right at the northern doorstep of [Yala National Park](/yala-national-park). Instead of driving all the way south to Palatupana, our **Kataragama Yala safari** jeeps pick you up directly at your Kataragama hotel and enter through **Katagamuwa Gate** (only 14–18 km / 20 minutes from Kataragama town) or **Galge Gate**.",
    "Entering via Katagamuwa is a secret advantage for wildlife lovers: it skips the main Palatupana queue and gives you immediate access to **both northern Block 1 and the peaceful riverine forests of Block 5 (Weheragala)**.",
  ],
  heroImage: media.halfDaySafari,
  quickFacts: [
    { label: "Distance to Katagamuwa Gate", value: "14–18 km (20–25 minutes)" },
    { label: "Blocks Accessible", value: "Yala Block 1 (North) & Block 5" },
    { label: "Morning Pickup in Kataragama", value: "5:15 AM at your hotel" },
    { label: "Best Combine With", value: "Kataragama Maha Devale & Sithulpawwa" },
  ],
  sections: [
    {
      id: "why-katagamuwa-gate",
      heading: "Why Enter Yala via Katagamuwa Gate from Kataragama?",
      blocks: [
        {
          type: "list",
          items: [
            "**Shorter Morning Queue:** While most southern resort jeeps line up at Palatupana Gate, Katagamuwa Gate handles a fraction of the morning traffic, getting you onto the forest trails faster at 6:00 AM.",
            "**Direct Access to Block 1 & Block 5:** From Katagamuwa, your tracker can drive south into core Block 1 leopard territories around Sithulpawwa and Menik Ganga, or cross into **Block 5 (Weheragala)** for uncrowded leopard, elephant, and bird sightings.",
            "**Combine Wildlife & Culture:** Do our [7-Hour Extended Morning Safari](/yala-safari-tours/half-day) (5:15 AM – 12:00 PM) and still have the afternoon and evening free to visit the historic **Ruhunu Maha Kataragama Devalaya** and Kiri Vehera stupa.",
          ],
        },
      ],
    },
    {
      id: "schedule-and-pricing",
      heading: "Kataragama to Yala Safari Schedule & Jeep Prices",
      blocks: [
        {
          type: "table",
          caption: "Private 4x4 safari departures from Kataragama hotels",
          head: ["Safari Option", "Kataragama Pickup – Drop-Off", "Entrance Gate", "Private Jeep Rate (1–6 Guests)"],
          rows: [
            [
              "[5-Hour Half-Day Safari](/yala-safari-tours/half-day)",
              "5:15–10:15 AM or 2:00–6:30 PM",
              "Katagamuwa Gate (Block 1 / Block 5)",
              "Rs. 14,000 Luxury / Rs. 17,000 Super Luxury",
            ],
            [
              "[7-Hour Extended Morning Safari](/yala-safari-tours/half-day)",
              "5:15 AM – 12:15 PM",
              "Katagamuwa Gate (Block 1 & Block 5)",
              "Rs. 17,000 Luxury / Rs. 19,000 Super Luxury",
            ],
            [
              "[13.5-Hour Full-Day Safari](/yala-safari-tours/full-day)",
              "5:15 AM – 6:30 PM",
              "Katagamuwa Gate (Full Block 1 traverse)",
              "Rs. 28,000 Luxury / Rs. 32,000 Super Luxury",
            ],
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "How far is Kataragama from Yala National Park?",
      a: "Kataragama town is only **14 to 18 km (20–25 minutes)** from **Katagamuwa Gate** on the northwestern boundary of Yala Block 1, and about 38 km (45 minutes) from Palatupana Gate via Tissamaharama.",
    },
    {
      q: "Can we see leopards when entering from Kataragama / Katagamuwa Gate?",
      a: "Yes! Katagamuwa Gate opens directly into northern Yala Block 1 and Block 5 along the Menik Ganga river corridor and rocky inselbergs near Sithulpawwa, which are prime territories for [Sri Lankan leopards](/leopard-safari-sri-lanka) and sloth bears.",
    },
  ],
  cta: {
    heading: "Book Your Kataragama Yala Safari With Hotel Pickup",
    text: "Enter your Kataragama hotel name in the booking calculator or message us on WhatsApp to reserve your Katagamuwa Gate 4x4 jeep.",
  },
  related: [
    "/yala-national-park",
    "/yala-safari-tours/half-day",
    "/yala-safari-pickup/tissamaharama",
    "/yala-safari-price",
  ],
  updated: "2026-11-29",
};

export const mirissaPickupPage: PageContent = {
  path: "/yala-safari-pickup/mirissa",
  parent: "/yala-safari-pickup",
  title: "Mirissa to Yala National Park – Safari Day Trip",
  description:
    "Plan a seamless Mirissa to Yala National Park safari day trip (2 hrs 15 mins via E01 Expressway). Private A/C hotel pickup in Mirissa & Weligama + 4x4 Yala jeep safari.",
  breadcrumb: "Mirissa",
  eyebrow: "Southern Expressway (E01) Day Trip · 2 Hrs 15 Mins",
  h1: "Mirissa to Yala National Park: Day-Trip Safari & Transfer Guide",
  intro: [
    "Thanks to the **Southern Expressway (E01) extension to Mattala/Hambantota**, travelling from **Mirissa or Weligama to Yala National Park** now takes just **2 hours to 2 hours 15 minutes** (135 km)—making a same-day **Yala safari from Mirissa** easy without changing hotels if you are based on the south coast.",
    "We arrange your door-to-door private A/C car or van from your Mirissa, Weligama, Ahangama, or Matara hotel to our Tissamaharama jeep hub, where you transfer directly into your open-top 4x4 safari jeep for a morning, afternoon, or full-day drive in [Yala Block 1](/yala-national-park).",
  ],
  heroImage: media.hero,
  quickFacts: [
    { label: "Distance (Mirissa – Yala)", value: "~135 km via E01 Expressway" },
    { label: "One-Way Travel Time", value: "2 hrs – 2 hrs 15 mins" },
    { label: "Morning Safari Pickup", value: "3:00 – 3:15 AM in Mirissa" },
    { label: "Afternoon Safari Pickup", value: "11:30 AM in Mirissa" },
  ],
  sections: [
    {
      id: "two-day-trip-schedules",
      heading: "Choose Your Mirissa to Yala Safari Day-Trip Schedule",
      blocks: [
        {
          type: "p",
          text: "Depending on whether you prefer an early start for peak morning leopard activity or a relaxed late-morning departure from your beach hotel, we offer two proven day-trip itineraries from Mirissa and Weligama:",
        },
        {
          type: "table",
          caption: "Mirissa to Yala National Park day-trip itineraries compared",
          head: ["Itinerary Option", "Mirissa Hotel Pickup", "Time Inside Yala Park", "Return to Mirissa", "Why Guests Love It"],
          rows: [
            [
              "**Option A: 7-Hour Extended Morning Safari** *(Best for Leopards)*",
              "**3:00 AM** private A/C transfer via E01",
              "**6:00 AM – 11:30 AM** ([7h Extended Jeep](/yala-safari-tours/half-day))",
              "**~2:30 PM** back at your Mirissa beach hotel",
              "Enters at 6:00 AM dawn peak + two quiet late-morning hours; back on the beach by afternoon",
            ],
            [
              "**Option B: Afternoon Golden-Hour Safari** *(No Early Alarm)*",
              "**11:30 AM** after hotel breakfast",
              "**2:30 PM – 6:00 PM** ([5h Afternoon Jeep](/yala-safari-tours/half-day))",
              "**~8:30 PM** back in Mirissa",
              "Sleep in at your beach hotel; see bathing elephants and golden-hour leopards until 6:00 PM close",
            ],
            [
              "**Option C:Mirissa → Yala Safari → Ella One-Way Transfer**",
              "**3:00 AM** or **11:00 AM** with luggage",
              "5-hour or 7-hour private jeep safari",
              "**Drop-off in Ella** (~2 hrs from Yala)",
              "Turns your travel day between Mirissa and Ella into a Yala safari with safe luggage storage",
            ],
          ],
        },
      ],
    },
    {
      id: "route-details",
      heading: "How to Get from Mirissa to Yala National Park (Highway vs. Coastal Road)",
      blocks: [
        {
          type: "list",
          items: [
            "**Fastest Route – Southern Expressway E01 (2 hrs 15 mins):** Join the E01 at **Godagama (Matara) or Kokmaduwa (Weligama) Interchange**, cruise on the expressway to **Kasagala or Mattala exit**, and continue via Tissamaharama to Palatupana Gate. All our private A/C day-trip transfers use the E01 expressway.",
            "**Scenic Coastal Route – A2 Highway via Tangalle & Hambantota (3 hrs):** Follows the ocean through Dondra, Dickwella, Tangalle, and Bundala salt pans. Great if you stop for sightseeing en route.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Why do we switch from an A/C car/van to an open 4x4 safari jeep in Tissamaharama?",
      a: "Open-sided 4x4 safari jeeps are built for off-road forest tracks and 360° wildlife viewing, not 100 km/h highway driving. Travelling from Mirissa to Tissamaharama in a quiet, air-conditioned car or van lets you sleep comfortably during the 2-hour highway drive before stepping fresh into your 4x4 safari cruiser 25 minutes from the park gate.",
    },
    {
      q: "Can we do Mirissa whale watching and a Yala safari on the same day?",
      a: "Yes! Many guests do a morning whale-watching boat trip in Mirissa (returning to Mirissa harbour around 11:00–11:30 AM), hop into our waiting A/C transfer vehicle at 11:30 AM, and arrive at Yala for the **2:00 PM – 6:30 PM Afternoon Private Safari**.",
    },
  ],
  cta: {
    heading: "Get a Combined Mirissa Transfer + Yala Safari Quote",
    text: "Message us on WhatsApp with your Mirissa/Weligama hotel name, date, and guest count for a door-to-door A/C transfer + private 4x4 jeep price.",
    safari: "half-day",
  },
  related: [
    "/yala-safari-tours/half-day",
    "/yala-safari-pickup/south-coast",
    "/yala-safari-pickup/udawalawe",
    "/yala-safari-price",
  ],
  updated: "2026-11-29",
};

export const udawalawePickupPage: PageContent = {
  path: "/yala-safari-pickup/udawalawe",
  parent: "/yala-safari-pickup",
  title: "Udawalawe to Yala – Transfer & Safari Combo",
  description:
    "Travelling from Udawalawe to Yala (or Yala to Udawalawe)? Only 1 hr 30 mins apart (75 km). Book a direct hotel transfer + private Yala leopard safari with luggage storage.",
  breadcrumb: "Udawalawe",
  eyebrow: "75 km via Thanamalwila · 1 Hr 30 Mins",
  h1: "Udawalawe to Yala (and Yala to Udawalawe): Transfer & Safari Guide",
  intro: [
    "Separated by just **75 km (1 hour 30 minutes)** along the scenic Thanamalwila–Tissamaharama road, **Udawalawe and Yala National Park** are Sri Lanka's ultimate back-to-back wildlife pairing: Udawalawe is famous for guaranteed close-up elephant herds around its reservoir, while **Yala Block 1 is the world capital for wild [Sri Lankan leopards](/leopard-safari-sri-lanka) and sloth bears**.",
    "Whether you are travelling **from Udawalawe to Yala** or **from Yala to Udawalawe**, we coordinate your private A/C transfer, store your luggage safely at our Tissamaharama operations base, and take you into Yala in an open-top 4x4 safari cruiser.",
  ],
  heroImage: media.halfDaySafari,
  quickFacts: [
    { label: "Distance (Udawalawe – Yala)", value: "75 km via Thanamalwila (B424)" },
    { label: "Drive Time", value: "1 hour 25 mins – 1 hour 35 mins" },
    { label: "Morning Yala Pickup", value: "3:45 AM at your Udawalawe hotel" },
    { label: "Afternoon Yala Pickup", value: "12:15 PM at your Udawalawe hotel" },
  ],
  sections: [
    {
      id: "yala-vs-udawalawe",
      heading: "Yala vs. Udawalawe: Why Doing Both Parks Is Worth It",
      blocks: [
        {
          type: "table",
          caption: "Comparing Yala National Park and Udawalawe National Park",
          head: ["Feature", "Yala National Park (Block 1 & 5)", "Udawalawe National Park"],
          rows: [
            [
              "**Signature Wildlife**",
              "**Sri Lankan Leopard**, **Sloth Bear**, Elephant, Mugger Crocodile & 215 bird species",
              "Large herds of Sri Lankan Elephants & waterbirds",
            ],
            [
              "**Landscape**",
              "Coastal lagoons, granite rock outcrops (*gala*), monsoon forest & Indian Ocean beach",
              "Open grassland & scrub around the Udawalawe reservoir",
            ],
            [
              "**Best Strategy**",
              "[7-Hour Extended Morning](/yala-safari-tours/half-day) or [13.5-Hour Full-Day](/yala-safari-tours/full-day) for leopards & bears",
              "3–4 hour morning or afternoon drive for elephants",
            ],
          ],
        },
      ],
    },
    {
      id: "combo-itinerary",
      heading: "How to Do Both Parks in 1 or 2 Days (Udawalawe ↔ Yala)",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**Morning in Udawalawe → Afternoon in Yala:** Finish your morning drive in Udawalawe by 10:30 AM, check out at 12:00 PM, take our 1.5-hour A/C transfer via Thanamalwila to Tissamaharama, and enter Yala at **2:00 PM for our Afternoon Private Safari** until 6:00 PM.",
            "**Early Morning Transfer from Udawalawe for 6:00 AM Yala Leopard Safari:** Depart your Udawalawe lodge at **3:45 AM** in our private A/C vehicle, arrive in Tissamaharama at 5:15 AM, and enter Yala Palatupana Gate at **6:00 AM** on our [7-Hour Extended Morning Safari](/yala-safari-tours/half-day).",
            "**Yala to Udawalawe Onward Transfer:** After your morning Yala safari ends at 10:00 AM or 12:00 PM in Tissamaharama, our private A/C car or van drives you straight to your Udawalawe, Ella, or Ratnapura hotel.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "How long does it take to drive from Udawalawe to Yala?",
      a: "The drive from Udawalawe town to Tissamaharama (Yala's gateway town) takes **1 hour 25 minutes to 1 hour 35 minutes** (75 km) along the smooth flat road via **Thanamalwila and Lunugamwehera**.",
    },
    {
      q: "Can we store our suitcases while we do the Yala safari en route from Udawalawe to the South Coast?",
      a: "Yes. Your suitcases stay safely locked at our Tissamaharama office (or with your private transfer driver) while you enjoy your open-jeep Yala safari, and you continue straight to Tangalle, Mirissa, or Galle afterward.",
    },
  ],
  cta: {
    heading: "Plan Your Udawalawe to Yala Transfer & Leopard Safari",
    text: "Message us on WhatsApp with your Udawalawe hotel and onward destination for a combined A/C transfer + Yala 4x4 safari quote.",
    safari: "half-day",
  },
  related: [
    "/leopard-safari-sri-lanka",
    "/yala-safari-tours/half-day",
    "/yala-safari-pickup/tissamaharama",
    "/yala-safari-pickup/mirissa",
  ],
  updated: "2026-11-29",
};

export const southCoastPickupPage: PageContent = {
  path: "/yala-safari-pickup/south-coast",
  parent: "/yala-safari-pickup",
  title: "Yala Safari from Bentota, Tangalle & South Coast",
  description:
    "Book a Yala National Park safari day trip from Tangalle (1 hr 15 mins), Dickwella, Hiriketiya, Galle, Bentota & Ahungalla with private Southern Expressway A/C transfers.",
  breadcrumb: "Bentota, Tangalle & South Coast",
  eyebrow: "Tangalle · Hiriketiya · Galle · Bentota · Ahungalla",
  h1: "Yala Safari from Tangalle, Bentota, Ahungalla & the South Coast",
  intro: [
    "Staying at a beach resort in **Tangalle, Hiriketiya, Dickwella, Galle, Unawatuna, Bentota, or Ahungalla**? The **Southern Expressway (E01)** connects Sri Lanka's southwestern and southern coastline directly to Mattala/Hambantota near [Yala National Park](/yala-national-park).",
    "We arrange private door-to-door A/C cars and minivans from your coastal resort straight to our Tissamaharama jeep station, paired with your choice of a [5-hour, 7-hour](/yala-safari-tours/half-day), or [13.5-hour private 4x4 Yala safari](/yala-safari-tours/full-day).",
  ],
  heroImage: media.about,
  quickFacts: [
    { label: "From Tangalle / Hiriketiya", value: "1 hr 15 mins – 1 hr 30 mins (70–85 km)" },
    { label: "From Galle / Unawatuna", value: "2 hrs 25 mins via E01 (160 km)" },
    { label: "From Ahungalla", value: "2 hrs 45 mins via E01 (195 km)" },
    { label: "From Bentota", value: "3 hrs via Welipenna E01 (215 km)" },
  ],
  sections: [
    {
      id: "coastal-pickup-times",
      heading: "Drive Times & Recommended Pickup Hours by Coastal Resort Town",
      blocks: [
        {
          type: "table",
          caption: "South and West Coast transfer times to Yala National Park (Palatupana Gate)",
          head: ["Coastal Town", "Distance & Highway Route", "One-Way Drive Time", "Pickup for 6 AM Morning Safari", "Pickup for 2 PM Afternoon Safari"],
          rows: [
            [
              "**Tangalle & Rekawa**",
              "70 km via A2 / Beliatta–Mattala E01",
              "**1 hr 15 mins**",
              "4:00 AM",
              "12:30 PM",
            ],
            [
              "**Hiriketiya & Dickwella**",
              "88 km via Beliatta Interchange (E01)",
              "**1 hr 30 mins**",
              "3:45 AM",
              "12:15 PM",
            ],
            [
              "**Galle, Unawatuna & Koggala**",
              "160 km via Pinnaduwa / Imaduwa (E01)",
              "**2 hrs 25 mins**",
              "2:50 AM",
              "11:15 AM",
            ],
            [
              "**Ahungalla & Balapitiya**",
              "195 km via Kurundugahahetekma (E01)",
              "**2 hrs 45 mins**",
              "2:30 AM",
              "10:45 AM",
            ],
            [
              "**Bentota, Induruwa & Beruwala**",
              "215 km via Welipenna Interchange (E01)",
              "**3 hours**",
              "2:15 AM",
              "10:30 AM",
            ],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: "Travelling from Bentota or Ahungalla? Consider the Afternoon Safari or 1-Night Stay",
          text: "From **Tangalle or Hiriketiya** (1 hr 15 mins), a 4:00 AM departure for the 6:00 AM morning safari is effortless. If you are coming from **Bentota or Ahungalla** (2.75–3 hours), many families prefer departing after hotel breakfast at 10:30 AM for our **2:00 PM – 6:30 PM Afternoon Private Safari** (or stopping at Galle Fort en route), rather than waking at 2:15 AM.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "How far is Bentota to Yala National Park?",
      a: "Bentota is approximately **215 km from Yala National Park**. Entering the **Southern Expressway (E01) at Welipenna Interchange** and driving to the Mattala/Kasagala exit takes right around **3 hours** in a private A/C vehicle.",
    },
    {
      q: "How far is Ahungalla to Yala National Park?",
      a: "From Ahungalla beach resorts (such as RIU Sri Lanka or Heritance Ahungalla), you join the E01 Expressway at **Kurundugahahetekma Interchange** (20 mins inland) and reach Tissamaharama/Yala in **2 hours 45 minutes** (195 km).",
    },
    {
      q: "How long is a Yala safari from Tangalle?",
      a: "Tangalle is the closest south-coast beach town to Yala—only **70 km (1 hour 15 minutes)** via the A2 highway through Ambalantota and Hambantota, making it easy to do either a 6:00 AM morning safari or a 2:00 PM afternoon safari.",
    },
  ],
  cta: {
    heading: "Request a Door-to-Door South Coast Transfer + Yala Jeep Quote",
    text: "Message our reservation desk on WhatsApp with your hotel in Tangalle, Hiriketiya, Galle, Ahungalla, or Bentota and we will send an instant transfer + safari quote.",
    safari: "half-day",
  },
  related: [
    "/yala-safari-pickup/mirissa",
    "/yala-safari-pickup/tissamaharama",
    "/yala-safari-tours/half-day",
    "/yala-safari-price",
  ],
  updated: "2026-11-29",
};

