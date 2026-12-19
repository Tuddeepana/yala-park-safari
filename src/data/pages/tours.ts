import {
  standard,
  extended,
  fullDay,
  sharedDay,
  sharedMorning,
  formatLkr,
  jeepPrices,
  seatPrices,
  JEEP_CAPACITY,
  JEEP_CAPACITY_WORDS,
} from "@/data/offers";
import { jeepTypes, media } from "@/data/media";
import type { PageContent } from "./types";

export const yalaSafariToursPage: PageContent = {
  path: "/yala-safari-tours",
  title: "Compare Yala Safari Packages | Private Jeeps & Shared Seats",
  description: `Compare Yala jeep safaris by trip length, price and group size. See which shared seats include park entry and what a private jeep costs for up to ${JEEP_CAPACITY_WORDS} guests.`,
  breadcrumb: "Yala Safari Tours",
  eyebrow: "Private & Shared 4x4 Jeep Packages",
  h1: "Compare Private and Shared Yala Safari Packages",
  intro: [
    "Choose a private jeep for a flexible itinerary or a shared seat for a smaller group. Times include pickup and return from the [Tissamaharama area](/yala-safari-pickup/tissamaharama), travel to [Yala National Park](/yala-national-park) and ticket stops.",
    "Jeep hire includes a local driver and tracker service, fuel and hotel pickup in Tissamaharama, Kirinda, Debarawewa and Yoda Wewa. Private rates and LKR seat advances exclude park entry. Only the EUR shared rates include it. Meals and any extra transfers are separate.",
  ],
  heroImage: media.hero,
  quickFacts: [
    {
      label: "Full-day private",
      value: `[From ${formatLkr(fullDay.rates.luxury)} per jeep](/yala-safari-tours/full-day)`,
    },
    {
      label: "Extended morning",
      value: `[From ${formatLkr(extended.rates.luxury)} per jeep](/yala-safari-tours/half-day)`,
    },
    {
      label: "Standard half day",
      value: `[From ${formatLkr(standard.rates.luxury)} per jeep](/yala-safari-tours/half-day)`,
    },
    {
      label: "Shared seats",
      value: "[Compare morning and full-day rates](/yala-safari-tours/shared)",
    },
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
              `Private 4x4 Jeep (1–${JEEP_CAPACITY} guests)`,
              "13.5 Hours (5:00 AM – 6:30 PM)",
              jeepPrices(fullDay),
              "Dedicated [leopard tracking](/leopard-safari-sri-lanka), photographers & families wanting an unhurried full day",
            ],
            [
              "[7-Hour Extended Half-Day Safari](/yala-safari-tours/half-day)",
              `Private 4x4 Jeep (1–${JEEP_CAPACITY} guests)`,
              "7 Hours (5:00 AM – 12:00 PM)",
              jeepPrices(extended),
              "**Most popular:** Covers dawn peak + two quiet late-morning hours after 5h jeeps exit",
            ],
            [
              "[Standard Half-Day Safari](/yala-safari-tours/half-day)",
              `Private 4x4 Jeep (1–${JEEP_CAPACITY} guests)`,
              standard.timing,
              jeepPrices(standard),
              "Travellers on a tighter morning or afternoon itinerary",
            ],
            [
              "[Shared Group Safari](/yala-safari-tours/shared)",
              "Shared 4x4 Jeep (per seat)",
              "7h Morning or 13.5h Full Day",
              `Morning · ${seatPrices(sharedMorning)}. Full day · ${seatPrices(sharedDay)}.`,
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
            "**Luxury Safari Jeep (Mahindra 4x4):** Custom elevated three-tier forward-facing seats, 360° open sides, roll-down rain covers, canvas sun roof, and USB charging ports.",
            "**Super Luxury Safari Jeep (Toyota Hilux 4x4):** High-back quilted leather seats with extra cushioning, upgraded off-road suspension for long drives over rocky tracks, extra legroom, and padded camera rests for telephoto lenses.",
          ],
        },
        ...jeepTypes.map((j) => ({
          type: "image" as const,
          image: j.image,
          caption: `${j.image.title}: ${j.model}`,
        })),
      ],
    },
    {
      id: "meals-and-addons",
      heading: "Optional Safari Breakfast & Banana-Leaf Village Lunch Packs",
      blocks: [
        {
          type: "p",
          text: "A 5 am pickup can be too early for hotel breakfast. Request a meal pack when you enquire. Ask about refreshments for afternoon trips and confirm meals for shared departures.",
        },
        {
          type: "list",
          items: [
            `**Breakfast and water (+${formatLkr(extended.meal.price)} per person)** A packed breakfast with sandwiches, egg, fruit, a snack and chilled water.`,
            `**Full-day meals (+${formatLkr(fullDay.meal.price)} per person)** Breakfast, a Sri Lankan rice and curry lunch in a banana leaf, fruit and chilled water.`,
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Which Yala safari package is best for first-time visitors?",
      a: `The extended morning returns at noon, two hours later than the standard morning. A Luxury jeep costs ${formatLkr(extended.rates.luxury - standard.rates.luxury)} more for the extra time. Choose the earlier return if you have a checkout or onward journey.`,
    },
    {
      q: `Can groups larger than ${JEEP_CAPACITY} guests book multiple jeeps together?`,
      a: `Each jeep seats up to ${JEEP_CAPACITY_WORDS} guests. Send the total group size and your dates so we can check multiple jeeps and quote for the whole group.`,
    },
  ],
  cta: {
    heading: "Request a Yala Safari Quote",
    text: "See the [price guide](/yala-safari-price) or choose a jeep, meal pack and pickup location in the calculator.",
  },
  related: [
    "/yala-safari-tours/full-day",
    "/yala-safari-tours/half-day",
    "/yala-safari-tours/shared",
    "/yala-safari-price",
  ],
  updated: "2026-12-14",
};

export const fullDaySafariPage: PageContent = {
  path: "/yala-safari-tours/full-day",
  parent: "/yala-safari-tours",
  title: "Full-Day Yala Safari – 13.5 Hr Private Jeep Tour",
  description: `Plan a private full-day Yala safari from ${formatLkr(fullDay.rates.luxury)} per jeep for up to ${JEEP_CAPACITY_WORDS} guests. See the pickup schedule, lunch options and park entry costs.`,
  breadcrumb: "Full-Day Yala Safari",
  eyebrow: "13.5-Hour Private Expedition · 5:00 AM – 6:30 PM",
  h1: "Full-Day Private Yala Safari Tour (13.5 Hours)",
  intro: [
    "Spend the morning and afternoon looking for [Sri Lankan leopards](/leopard-safari-sri-lanka), sloth bears and elephants in [Yala National Park](/yala-national-park). A private jeep lets you spend longer at a sighting or wait quietly by a waterhole.",
    `The 13½-hour schedule allows for pickup, the ticket stop, a midday break and the return trip. Rates per jeep for up to ${JEEP_CAPACITY_WORDS} guests are ${jeepPrices(fullDay)}. Park tickets and meals cost extra.`,
  ],
  heroImage: media.hero,
  quickFacts: [
    { label: "Duration", value: "13.5 Hours (5:00 AM – 6:30 PM)" },
    {
      label: "Luxury 4x4 Jeep",
      value: `${formatLkr(fullDay.rates.luxury)} / jeep (1–${JEEP_CAPACITY} guests)`,
    },
    {
      label: "Super Luxury Jeep",
      value: `${formatLkr(fullDay.rates["super-luxury"])} / jeep (1–${JEEP_CAPACITY} guests)`,
    },
    { label: "Optional full-day meals", value: `+${formatLkr(fullDay.meal.price)} per person` },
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
            "**5 am hotel pickup** Pickup is included in [Tissamaharama, Kirinda, Debarawewa and Yoda Wewa](/yala-safari-pickup). Ask about the cost for other hotels, including Kataragama.",
            "**5:35 AM – Park Entrance & Ticket Assistance:** Arrive at Palatupana Gate (Block 1) or Katagamuwa Gate to purchase official DWC tickets and line up for the first 6:00 AM entry wave.",
            "**6:00 AM – 9:30 AM – Dawn Predator Patrol:** Track fresh leopard pugmarks along sandy tracks while spotted deer, junglefowl, peacocks, and elephants emerge in the cool morning light.",
            "**9:30 AM – 12:00 PM – Deep Park Exploration:** As 5-hour morning jeeps leave the park, your driver pushes deeper toward remote waterholes, rocky outcrops, and palu groves.",
            "**Noon to 2 pm lunch break** Take a break at a designated rest area. Bring lunch or request our optional full-day meal pack with rice and curry and fruit.",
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
              `Private 4x4 safari jeep exclusively for your group (up to ${JEEP_CAPACITY} guests)`,
              "Park entry, paid separately at the gate",
            ],
            [
              "Experienced local wildlife driver/tracker for the full 13.5 hours",
              `Full-day meals (+${formatLkr(fullDay.meal.price)} per person for breakfast, lunch, fruit and water)`,
            ],
            [
              "All fuel, park road coverage & free pickup in Tissamaharama / Kirinda",
              `Super Luxury upgrade (+${formatLkr(fullDay.rates["super-luxury"] - fullDay.rates.luxury)} per jeep)`,
            ],
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Do we pay extra for the full-day park ticket vs. a half-day park ticket?",
      a: "Park entry is separate from both private jeep prices. Ask about the current permit fee for your date and group before comparing the two trips.",
    },
    {
      q: "Is a 13.5-hour full-day safari too long for children?",
      a: "The full day includes a midday break, but it can still be a long trip for children. Ask about rest stops and an earlier return, or consider a half-day trip if your family prefers less time in the jeep.",
    },
  ],
  cta: {
    heading: "Ask About a Full-Day Safari",
    text: "Send us your date and group size to check availability and the final price for a private jeep.",
    safari: "full-day",
  },
  related: [
    "/yala-safari-tours/half-day",
    "/yala-safari-tours/shared",
    "/leopard-safari-sri-lanka",
    "/yala-safari-price",
  ],
  updated: "2026-12-14",
};

export const halfDaySafariPage: PageContent = {
  path: "/yala-safari-tours/half-day",
  parent: "/yala-safari-tours",
  title: "Half-Day Yala Safari – Morning & Afternoon Private Jeep",
  description: `Private Yala jeep safaris from ${formatLkr(standard.rates.luxury)} per jeep. Compare five and seven-hour mornings with a 4½-hour afternoon, including pickup and return.`,
  breadcrumb: "Half-Day Yala Safari",
  eyebrow: "Standard and extended private jeep trips",
  h1: "Half-Day Private Yala Safari Tour (Morning & Afternoon Options)",
  intro: [
    "Our **Half-Day Private Yala Safari** gives your family or group your own 4x4 open-top safari jeep and local wildlife tracker without committing an entire day of your Sri Lanka itinerary.",
    `The standard trip runs from 5 to 10 am (five hours) or 2 to 6:30 pm (4½ hours), from **${formatLkr(standard.rates.luxury)}**. The extended morning runs from 5 am to noon for **${formatLkr(extended.rates.luxury)}** in a Luxury jeep. Times include pickup and return. Park entry and meals cost extra.`,
  ],
  heroImage: media.halfDaySafari,
  quickFacts: [
    { label: "Standard Jeep", value: jeepPrices(standard) },
    { label: "Extended Jeep", value: jeepPrices(extended) },
    { label: "Sessions Available", value: "Morning (5 AM) or Afternoon (2 PM)" },
    { label: "Meal pack", value: `+${formatLkr(standard.meal.price)} per person` },
  ],
  sections: [
    {
      id: "7-hour-vs-5-hour",
      heading: "Morning and Afternoon Pickup and Return Times",
      blocks: [
        {
          type: "image",
          image: media.guestsAtEntrance,
          caption:
            "Our guests at the Yala National Park entrance before a private half-day safari.",
        },
        {
          type: "p",
          text: "Both morning trips start at the same time. Choose the longer window to spend more time at [Yala National Park](/yala-national-park) or pick an afternoon trip if you’re arriving that day.",
        },
        {
          type: "table",
          caption: "Comparing our three half-day private Yala safari sessions",
          head: [
            "Session",
            "Pickup – Drop-Off",
            "Luxury Jeep",
            "Super Luxury Jeep",
            "Key Advantage",
          ],
          rows: [
            [
              "**7-Hour Extended Morning**",
              "5:00 AM – 12:00 PM (Noon)",
              formatLkr(extended.rates.luxury),
              formatLkr(extended.rates["super-luxury"]),
              "Two extra hours to watch wildlife at the waterholes",
            ],
            [
              "**5-Hour Standard Morning**",
              "5:00 AM – 10:00 AM",
              formatLkr(standard.rates.luxury),
              formatLkr(standard.rates["super-luxury"]),
              "Earlier return for checkout or onward travel",
            ],
            [
              "**4½-Hour Afternoon Trip**",
              "2:00 PM – 6:30 PM",
              formatLkr(standard.rates.luxury),
              formatLkr(standard.rates["super-luxury"]),
              "A later start and a chance to see elephants by the water before sunset",
            ],
          ],
        },
      ],
    },
    {
      id: "extended-morning-safari",
      heading: "7-Hour Extended Private Morning Safari",
      blocks: [
        {
          type: "p",
          text: `The extended morning leaves at 5 am and returns around noon. It costs **${formatLkr(extended.rates.luxury)}** for a Luxury jeep or **${formatLkr(extended.rates["super-luxury"])}** for a Super Luxury jeep, for up to ${JEEP_CAPACITY_WORDS} guests. Park entry is paid separately at the gate.`,
        },
        {
          type: "p",
          text: "The extra two hours give your tracker time to wait at a waterhole or follow up a leopard or sloth bear report instead of turning back for a 10 am drop-off. It suits guests who want a longer search but not a [full day in the park](/yala-safari-tours/full-day).",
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
            "**Hotel pickup** Pickup is included in [Tissamaharama, Kirinda, Debarawewa and Yoda Wewa](/yala-safari-pickup/tissamaharama). Ask for the pickup cost from [Kataragama](/yala-safari-pickup/kataragama).",
            "**Park entry** Your driver can assist at the ticket counter. Entry costs extra.",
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
      q: "Does the half-day price cover the whole jeep?",
      a: `Yes. The price includes a private jeep and driver for up to ${JEEP_CAPACITY_WORDS} guests. See the [Yala safari price guide](/yala-safari-price) for group examples.`,
    },
  ],
  cta: {
    heading: "Ask About a Half-Day Private Safari",
    text: "Select your morning or afternoon trip and send an enquiry to check availability.",
    safari: "half-day",
  },
  related: [
    "/yala-safari-tours/full-day",
    "/yala-safari-tours/shared",
    "/yala-safari-price",
    "/yala-national-park",
  ],
  updated: "2026-12-19",
};

export const sharedSafariPage: PageContent = {
  path: "/yala-safari-tours/shared",
  parent: "/yala-safari-tours",
  title: "Shared Yala Safari | Morning and Full-Day Jeep Seats",
  description: `Compare shared Yala safari seats. Morning and full-day options start with a ${formatLkr(sharedMorning.advanceLkr)} seat advance or €${sharedMorning.withTicketEur} with park entry. Check dates and pickup.`,
  breadcrumb: "Shared Yala Safari",
  eyebrow: "Solo Travellers & Couples · Per-Person Pricing",
  h1: "Shared Yala Safaris for Solo Travellers and Couples",
  intro: [
    "Join other travellers in a shared 4x4. Choose a seven-hour morning or a full day. Both timings include local pickup and return. Ask us to check seat availability for your date.",
    "Prices are per person. With the LKR seat advance, you pay park entry at the gate. Confirm any remaining balance before booking. The EUR plan includes your seat and park ticket. Meals and any additional transfers are separate.",
  ],
  heroImage: media.sharedSafari,
  quickFacts: [
    { label: "Morning per person", value: seatPrices(sharedMorning) },
    { label: "Full day per person", value: seatPrices(sharedDay) },
    { label: "Pickup", value: "Around 5 am in Tissamaharama" },
    { label: "Capacity", value: `Up to ${JEEP_CAPACITY_WORDS} guests per jeep` },
  ],
  sections: [
    {
      id: "how-shared-safari-works",
      heading: "How Our Shared Group Yala Safari Works",
      blocks: [
        {
          type: "p",
          text: `Each shared jeep takes up to ${JEEP_CAPACITY_WORDS} guests on three elevated rows. If your group is larger, ask us to check how many seats and vehicles are available.`,
        },
        {
          type: "table",
          caption: "Shared Yala Safari pricing options (per person)",
          head: [
            "Shared Package Plan",
            "Duration & Pickup",
            "Price Per Person",
            "What Is Included",
          ],
          rows: [
            [
              "**7-Hour Morning – Seat and entry (EUR)**",
              "5:00 AM – 12:00 PM",
              `€${sharedMorning.withTicketEur} per person`,
              "Shared seat, tracker, Tissamaharama pickup and park entry",
            ],
            [
              "**7-Hour Morning – Seat Advance (LKR)**",
              "5:00 AM – 12:00 PM",
              `${formatLkr(sharedMorning.advanceLkr)} advance per seat`,
              "Shared seat, tracker and Tissamaharama pickup. Pay park entry separately.",
            ],
            [
              "**Full Day – Seat and entry (EUR)**",
              "5:00 AM – 6:30 PM",
              `€${sharedDay.withTicketEur} per person`,
              "Full-day seat, tracker, Tissamaharama pickup and park entry",
            ],
            [
              "**Full-Day Shared – Seat Advance (LKR)**",
              "5:00 AM – 6:30 PM",
              `${formatLkr(sharedDay.advanceLkr)} advance per seat`,
              "Full-day seat, tracker and Tissamaharama pickup. Pay park entry separately.",
            ],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: "Travelling together?",
          text: "Compare [private jeep hire](/yala-safari-tours/half-day) with the total for your shared seats. Check the same trip length and include each guest’s entry and meals in both quotes. See our [price comparison](/yala-safari-price).",
        },
      ],
    },
    {
      id: "daily-departures",
      heading: "Shared Pickup and Meal Options",
      blocks: [
        {
          type: "list",
          items: [
            "**Pickup Window (4:50 AM – 5:15 AM):** Our driver collects each guest from hotels and guesthouses across [Tissamaharama, Debarawewa, Yoda Wewa, and Kirinda](/yala-safari-pickup/tissamaharama).",
            "**Morning return** A 5 am pickup and noon return allow time for the gate and hotel stops. A full-day trip returns around 6:30 pm.",
            `**Optional meals** Request breakfast and water for ${formatLkr(sharedMorning.meal.price)} per person on the morning trip or full-day meals for ${formatLkr(sharedDay.meal.price)} per person. We’ll check availability.`,
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "What if nobody else has booked the shared jeep on my date?",
      a: "Send us your date and number of seats. Please wait for confirmation that a group is running before making plans.",
    },
    {
      q: "What does the EUR plan cover?",
      a: `The €${sharedMorning.withTicketEur} morning and €${sharedDay.withTicketEur} full-day rates cover a seat and park entry for one person. Meals and any additional transfers cost extra.`,
    },
  ],
  cta: {
    heading: "Check Shared Safari Availability",
    text: "Send your preferred date, trip length and number of seats to check whether a group is running.",
    safari: "shared",
  },
  related: [
    "/yala-safari-tours/half-day",
    "/yala-safari-tours/full-day",
    "/yala-safari-price",
    "/yala-safari-pickup/tissamaharama",
  ],
  updated: "2026-12-14",
};
