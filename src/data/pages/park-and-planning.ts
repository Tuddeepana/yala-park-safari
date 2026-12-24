import {
  standard,
  extended,
  fullDay,
  sharedDay,
  sharedMorning,
  formatLkr,
  formatLkrUsd,
  seatPrices,
  JEEP_CAPACITY,
  JEEP_CAPACITY_WORDS,
} from "@/data/offers";
import { media } from "@/data/media";
import { siteConfig } from "@/data/site-config";
import type { Block, PageContent } from "./types";

/** Official park entry table, shown only once the owner has entered the current DWC tariff. */
const parkEntryBlocks = (): Block[] =>
  siteConfig.parkEntry.rows.length === 0
    ? []
    : [
        {
          type: "table",
          caption: `Yala National Park entry per person${siteConfig.parkEntry.checked ? ` (checked ${siteConfig.parkEntry.checked})` : ""}`,
          head: ["Visitor", "Park entry fee"],
          rows: siteConfig.parkEntry.rows.map((r) => [r.visitor, r.fee]),
        },
        { type: "p", text: siteConfig.parkEntry.note },
      ];

/** Note under price tables explaining approximate USD amounts. */
const fxNote = (): Block[] =>
  siteConfig.fx.lkrPerUsd > 0
    ? [
        {
          type: "p",
          text: `USD amounts are approximate, at LKR ${siteConfig.fx.lkrPerUsd} per US dollar${siteConfig.fx.checked ? ` (checked ${siteConfig.fx.checked})` : ""}. You can pay in LKR, USD or EUR on the day.`,
        },
      ]
    : [];

export const yalaNationalParkPage: PageContent = {
  path: "/yala-national-park",
  title: "Yala National Park, Sri Lanka | Visitor and Safari Guide",
  description:
    "Yala National Park, Sri Lanka visitor guide: blocks 1–5, Palatupana and Katagamuwa gates, wildlife, leopards, opening hours and safari prices.",
  breadcrumb: "Yala National Park Guide",
  eyebrow: "Yala National Park · Sri Lanka (Yala NP)",
  h1: "Yala National Park Sri Lanka: Complete Visitor & Safari Guide",
  intro: [
    "**Yala National Park**, also called Ruhuna National Park, spans 979 km² of dry forest, scrub, lagoons and Indian Ocean coastline across Sri Lanka’s Southern and Uva provinces.",
    "Whether you are planning a [half-day safari](/yala-safari-tours/half-day), a [full day](/yala-safari-tours/full-day) or a [shared jeep](/yala-safari-tours/shared), use this guide to compare entrances, wildlife, park entry and pickup times.",
  ],
  heroImage: media.hero,
  quickFacts: [
    { label: "Total Area", value: "979 km² (5 Blocks)" },
    { label: "Main Entrances", value: "Palatupana (Block 1) & Katagamuwa" },
    { label: "Typical park hours", value: "6 am to 6 pm, subject to closures" },
    {
      label: "Nearest Base Town",
      value: "[Tissamaharama](/yala-safari-pickup/tissamaharama) (25 mins)",
    },
  ],
  sections: [
    {
      id: "blocks-and-gates",
      heading: "Yala National Park Blocks & Entrance Gates Explained",
      blocks: [
        {
          type: "p",
          text: "Yala Park Sri Lanka is divided into five administrative blocks (Blocks 1 to 5), bordered by Lunugamwehera National Park to the northwest and Kumana National Park (Yala East) to the east. Knowing which block and gate your jeep uses makes a major difference to wildlife sightings and crowd levels.",
        },
        {
          type: "table",
          caption: "Yala National Park blocks & entry gates compared",
          head: ["Zone / Block", "Entrance Gate", "Best For", "Drive from Tissamaharama"],
          rows: [
            [
              "**Block 1 (Ruhuna Main Zone)**",
              "Palatupana Gate & Katagamuwa Gate",
              "Coastal lagoons, leopards, sloth bears and elephants",
              "25 mins to Palatupana / 35 mins to Katagamuwa",
            ],
            [
              "**Block 5 (Weheragala Zone)**",
              "Confirm the open entrance for your date",
              "Quieter tracks, riverine forest along Menik Ganga, leopards & birdlife",
              "35–45 mins via Kataragama Road",
            ],
            [
              "**Block 2**",
              "Via Block 1 (restricted tracks)",
              "Coastal dunes, Menik Ganga estuary, seasonal wildlife corridors",
              "Check restrictions before planning a trip",
            ],
            [
              "**Blocks 3 & 4**",
              "Galge / strictly limited",
              "Remote dry forest buffer zones with lower vehicle traffic",
              "45–60 mins via Buttala–Kataragama Road",
            ],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          title: "Local tracker tip: Palatupana vs. Katagamuwa Gate",
          text: "From [Tissamaharama or Kirinda](/yala-safari-pickup/tissamaharama), allow around 20–30 minutes to Palatupana. If you’re in [Kataragama](/yala-safari-pickup/kataragama), ask about Katagamuwa. Check which entrance serves your route before arranging transport.",
        },
      ],
    },
    {
      id: "wildlife",
      heading: "Wildlife in Yala National Park (Leopards, Elephants, Sloth Bears & Birds)",
      blocks: [
        {
          type: "p",
          text: "Look for wildlife in the open grasslands, near granite outcrops and around the park’s lagoons and waterholes. What you see depends on water levels, vegetation and the time of day.",
        },
        {
          type: "list",
          items: [
            "**Sri Lankan leopard (Panthera pardus kotiya)** Ask your driver to look for paw prints along sandy tracks early in the day. Read our [guide to watching leopards in Yala](/leopard-safari-sri-lanka).",
            "**Sri Lankan elephant (Elephas maximus maximus)** Look for herds near the tanks at Buttuwa, Mahaseelawa and Sithulpawwa. You may also spot a solitary elephant in the scrub.",
            "**Sri Lankan sloth bear (Melursus ursinus inornatus)** From May to July, look for bears feeding on ripe palu berries.",
            "**Other Mammals:** Spotted deer (chital), sambar deer, wild water buffalo, golden jackal, ruddy and stripe-necked mongoose, tufted gray langur, toque macaque, and wild boar.",
            "**Reptiles & Birdlife:** Large mugger and saltwater crocodiles, painted storks, Malabar pied hornbills, Sri Lanka junglefowl, crested hawk-eagles, and winter migrant shorebirds.",
          ],
        },
      ],
    },
    {
      id: "safari-timings",
      heading: "Yala Safari Opening Hours & Best Daily Game Drive Windows",
      blocks: [
        {
          type: "p",
          text: "Typical park hours are **6 am to 6 pm**. Confirm opening times and access for your date. The trip windows below include hotel pickup, travel, ticket collection and return.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Standard morning, 5 am to 10 am** Leave early to reach the gate around opening time and look for fresh tracks before the day warms up.",
            "**Extended morning, 5 am to noon** This [half-day private safari](/yala-safari-tours/half-day) gives you two extra hours to watch waterholes or stop for birds.",
            "**Afternoon trip (2 pm to 6:30 pm)** This 4½-hour option gives you time to watch the lagoons for elephants and crocodiles in the late afternoon.",
            "**Full-Day 13.5-Hour Expedition (5:00 AM pickup – 6:30 PM):** Our flagship [full-day Yala safari](/yala-safari-tours/full-day) covers both morning and late-afternoon peaks with a shaded midday break by the beach or river.",
          ],
        },
      ],
    },
    {
      id: "tickets-and-rules",
      heading: "Park Entrance Fees, Rules & Ethical Wildlife Viewing",
      blocks: [
        {
          type: "p",
          text: "Park entry is required for each visitor. With a private jeep or an LKR shared seat advance, pay at the gate. The shared EUR plans include entry. See [how park tickets affect your budget](/yala-safari-price).",
        },
        {
          type: "p",
          text: "*(Note: Travellers searching for **Yalla Sri Lanka** or **Yala NP Sri Lanka** are looking for the same reserve—Yala National Park in Hambantota and Monaragala districts.)*",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Where is Yala National Park located in Sri Lanka?",
      a: "Yala National Park is in southeastern Sri Lanka, spanning Hambantota District (Southern Province) and Monaragala District (Uva Province). The main Palatupana entrance gate is 20 km (25 minutes) from [Tissamaharama](/yala-safari-pickup/tissamaharama) and about 3.5 to 4 hours from Colombo or 2 hours 15 minutes from [Mirissa](/yala-safari-pickup/mirissa) via the Southern Expressway (E01).",
    },
    {
      q: "Does Yala National Park close during September and October?",
      a: "Access can change during the dry season. Check current Department of Wildlife Conservation (DWC) notices and confirm the open entrance for your date. See our [month-by-month guide](/best-time-to-visit-yala).",
    },
    {
      q: "How many days do I need for a Yala safari?",
      a: "We recommend either one [Full-Day Private Safari](/yala-safari-tours/full-day) (13.5 hours) or two separate [Half-Day Safaris](/yala-safari-tours/half-day) (one 7-hour morning drive and one afternoon drive) to maximize your chances of spotting leopards, sloth bears, and elephants without rushing.",
    },
  ],
  cta: {
    heading: "Ask About a Safari With a Local Tracker",
    text: "Compare [Yala safari tours](/yala-safari-tours) or send a WhatsApp enquiry about dates, entrances and pickup.",
  },
  related: [
    "/yala-safari-tours",
    "/yala-safari-price",
    "/leopard-safari-sri-lanka",
    "/blog/best-safari-parks-sri-lanka",
  ],
  updated: "2026-12-14",
};

export const yalaSafariPricePage: PageContent = {
  path: "/yala-safari-price",
  title: "Yala Safari Prices | Jeep Hire, Shared Seats and Park Entry",
  description: `Compare Yala safari prices from ${formatLkr(standard.rates.luxury)} per private jeep, shared seats with or without park entry, meal costs and examples for couples and families.`,
  breadcrumb: "Yala Safari Price",
  eyebrow: "Private jeep and shared seat rates",
  h1: "Yala Safari Prices and Park Entry Costs",
  intro: [
    "Start with your jeep or seat price, then check park entry, optional meals and travel from your hotel. Jeep hire and shared seat advances are in Sri Lankan rupees (LKR). Shared seats with park entry are priced in euros.",
    "Use the [quote form](/#book) to see your subtotal. Ask us to confirm the final amount for your dates, including any extra transfers and the balance due on a seat advance.",
  ],
  heroImage: media.about,
  quickFacts: [
    {
      label: "Half-day private jeep",
      value: `From ${formatLkrUsd(standard.rates.luxury)} per jeep`,
    },
    {
      label: "Full-day private jeep",
      value: `From ${formatLkrUsd(fullDay.rates.luxury)} per jeep`,
    },
    { label: "Shared morning seat", value: seatPrices(sharedMorning) },
    { label: "Shared full-day seat", value: seatPrices(sharedDay) },
  ],
  sections: [
    {
      id: "jeep-hire-prices",
      heading: "Private and Shared Yala Safari Prices",
      blocks: [
        {
          type: "p",
          text: `Private hire covers one jeep for up to ${JEEP_CAPACITY_WORDS} people, a driver and tracker service, fuel and pickup from [Tissamaharama](/yala-safari-pickup/tissamaharama), Kirinda, Debarawewa or Yoda Wewa. Park entry costs extra. Times include local pickup and return.`,
        },
        {
          type: "table",
          caption: "Private hire per jeep, excluding park entry",
          head: [
            "Private trip",
            "Pickup and return",
            "Luxury",
            "Super Luxury",
            "Optional meals per person",
          ],
          rows: [standard, extended, fullDay].map((pkg) => [
            `[${pkg.name}](/yala-safari-tours/${pkg.id === "full-day" ? "full-day" : "half-day"})`,
            pkg.timing,
            formatLkrUsd(pkg.rates.luxury),
            formatLkrUsd(pkg.rates["super-luxury"]),
            `${formatLkr(pkg.meal.price)} · ${pkg.meal.description}`,
          ]),
        },
        {
          type: "table",
          caption: "Shared trips per person, subject to availability",
          head: [
            "Shared trip",
            "Pickup and return",
            "Seat advance, entry extra",
            "Seat with entry",
            "Optional meals on request",
          ],
          rows: [sharedMorning, sharedDay].map((pkg) => [
            `[${pkg.name}](/yala-safari-tours/shared)`,
            pkg.timing,
            formatLkrUsd(pkg.advanceLkr),
            `€${pkg.withTicketEur}`,
            `${formatLkr(pkg.meal.price)} · ${pkg.meal.description}`,
          ]),
        },
        ...fxNote(),
        {
          type: "p",
          text: "See the [Yala safari cost per person](/yala-safari-cost-per-person) for every group size from one guest to a full jeep.",
        },
      ],
    },
    {
      id: "park-entry-tickets",
      heading: "Park Entry for Sri Lankan and International Visitors",
      blocks: [
        {
          type: "p",
          text: "For private hire and shared seat advances, your driver can help you at the Department of Wildlife Conservation (DWC) ticket counter. The EUR shared plans already cover entry. Check the current charge before you travel.",
        },
        ...parkEntryBlocks(),
        {
          type: "list",
          items: [
            "**Adults** Ask for the fee for each visitor category in your group.",
            "**Children** Include ages when requesting a quote so the team can check which rates apply.",
            "**Groups** Give the full headcount, even if you’ll need more than one jeep.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Comparing prices for different group sizes",
          text: "Ask for a breakdown of visitor tickets, any vehicle or group charges and applicable taxes. Divide the group quote by the number of travellers only after checking what it includes.",
        },
      ],
    },
    {
      id: "jeep-price-for-locals",
      heading: "Yala Safari Jeep Price for Locals in Sri Lanka",
      blocks: [
        {
          type: "p",
          text: `Sri Lankan and international visitors pay the same private jeep rates. The amounts below show the approximate jeep cost per person when ${JEEP_CAPACITY_WORDS} guests share a Luxury jeep. Park entry and meals are separate.`,
        },
        {
          type: "list",
          items: [
            ...[standard, extended, fullDay].map(
              (pkg) =>
                `**${pkg.name}** ${formatLkr(pkg.rates.luxury)} per jeep, about ${formatLkr(Math.round(pkg.rates.luxury / JEEP_CAPACITY))} per person for ${JEEP_CAPACITY_WORDS} guests.`,
            ),
            "**Park entry** Ask which visitor rate applies to you and what identification to bring to the gate.",
          ],
        },
      ],
    },
    {
      id: "total-cost-examples",
      heading: "Sample Safari Costs for Couples, Families and Solo Travellers",
      blocks: [
        {
          type: "p",
          text: "These examples use Luxury jeeps or a shared seat. Add any extra transfers and, for private trips, your group’s current park entry fees.",
        },
        {
          type: "list",
          items: [
            `**Two guests, extended morning** ${formatLkr(extended.rates.luxury)} for the jeep plus two breakfasts at ${formatLkr(extended.meal.price)} each gives a subtotal of **${formatLkr(extended.rates.luxury + 2 * extended.meal.price)}**.`,
            `**Family of four, standard morning** ${formatLkr(standard.rates.luxury)} for the jeep plus ${formatLkr(standard.meal.price * 4)} for four breakfasts gives a subtotal of **${formatLkr(standard.rates.luxury + 4 * standard.meal.price)}**.`,
            `**Solo traveller, shared morning** **€${sharedMorning.withTicketEur}** for one seat with park entry. A breakfast pack is an optional ${formatLkr(sharedMorning.meal.price)} extra.`,
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "How do I pay for my Yala safari jeep and park tickets?",
      a: "The listed currencies for payment on the day are Sri Lankan rupees, US dollars and euros. Confirm the currency, any advance and the balance due for your trip. Your driver can assist with separate tickets at the gate. Check cancellation and refund terms before paying.",
    },
    {
      q: "Are there any hidden charges for hotel pickup in Tissamaharama or Kirinda?",
      a: "Pickup and drop-off are included in [Tissamaharama, Kirinda, Debarawewa and Yoda Wewa](/yala-safari-pickup/tissamaharama). Check the cost for other hotels. Transfers from [Mirissa](/yala-safari-pickup/mirissa), [Udawalawe](/yala-safari-pickup/udawalawe) or [Bentota and Tangalle](/yala-safari-pickup/south-coast) are quoted separately.",
    },
    {
      q: "Is tipping the safari driver mandatory?",
      a: "Tipping is optional. The calculator leaves gratuities out of the subtotal.",
    },
  ],
  cta: {
    heading: "Ask for a Safari Quote",
    text: "Select a trip in the calculator, then ask our team to confirm prices and availability for your group.",
  },
  related: [
    "/yala-safari-tours",
    "/yala-safari-tours/half-day",
    "/yala-safari-tours/full-day",
    "/yala-safari-tours/shared",
  ],
  updated: "2026-12-14",
};

export const leopardSafariPage: PageContent = {
  path: "/leopard-safari-sri-lanka",
  title: "Sri Lanka Leopard Safari in Yala | Best Park, Time & Tours",
  description:
    "Plan a Sri Lanka leopard safari in Yala, the park with the best odds of seeing leopards. Compare safari times, where to look and private jeep tours.",
  breadcrumb: "Leopard Safari Sri Lanka",
  eyebrow: "Panthera pardus kotiya · Yala Block 1 & Block 5",
  h1: "Sri Lanka Leopard Safari: Where and When to See Leopards",
  intro: [
    "A Sri Lanka leopard safari is your chance to see the **Sri Lankan leopard (Panthera pardus kotiya)**, which lives only on this island. In Yala, look along sandy tracks, in the shade beneath trees and on the park’s granite outcrops.",
    "Listen for alarm calls from deer and langurs. They can be a reason to pause and watch the forest edge, though they don’t guarantee a sighting.",
  ],
  heroImage: media.hero,
  quickFacts: [
    { label: "Subspecies", value: "Panthera pardus kotiya (Endemic)" },
    { label: "Prime Zone", value: "Yala Block 1 & Block 5 (Weheragala)" },
    {
      label: "Best Safari Choice",
      value:
        "[7h Extended](/yala-safari-tours/half-day#extended-morning-safari) or [13.5h Full-Day](/yala-safari-tours/full-day)",
    },
    { label: "Drier months for waterhole viewing", value: "February – August, conditions vary" },
  ],
  sections: [
    {
      id: "where-to-see-leopards-in-sri-lanka",
      heading: "Where to See Leopards in Sri Lanka",
      blocks: [
        {
          type: "p",
          text: "Leopards live across much of Sri Lanka, from the dry lowlands to the cloud forests of the hill country. Living somewhere is not the same as being easy to see, though. For most visitors, the choice of park makes the biggest difference to the chance of a sighting.",
        },
        {
          type: "table",
          caption: "Comparing Sri Lankan national parks for a leopard safari",
          head: ["Park", "Chance of a leopard sighting", "Best months", "From the south coast"],
          rows: [
            [
              "[Yala National Park](/yala-national-park)",
              "**Best in Sri Lanka**, especially in Block 1",
              "February – August",
              "About 2 hr 15 min from [Mirissa](/yala-safari-pickup/mirissa)",
            ],
            [
              "Wilpattu National Park",
              "Good, but thick forest makes leopards harder to spot",
              "February – September",
              "About 6–7 hours by road",
            ],
            [
              "Kumana National Park",
              "Low to moderate; best known for birds",
              "April – September",
              "About 5 hours, via Arugam Bay",
            ],
            [
              "Horton Plains National Park",
              "Very low; walking trails only, no jeep safaris",
              "January – March (clearer weather)",
              "About 4–5 hours into the hills",
            ],
          ],
        },
        {
          type: "h3",
          text: "Why Yala Gives the Best Odds",
        },
        {
          type: "p",
          text: "**Yala Block 1** has one of the highest leopard densities recorded anywhere in the world. Leopards are the top predator here, so many are relaxed around jeeps. They often rest in the open on granite outcrops, cross sandy tracks or lie up in the shade near waterholes.",
        },
        {
          type: "p",
          text: "The landscape helps too. Yala mixes open plains, lagoons and low scrub, so there are long sightlines and fewer places for a cat to stay hidden than in the dense forest of Wilpattu. Experienced local trackers drive these tracks every day and share fresh paw prints and alarm calls with each other, which raises the odds further.",
        },
        {
          type: "p",
          text: "Location matters as well. Yala is the only one of these parks you can easily reach from the south coast beaches, with free pickup in Tissamaharama, Kirinda, Debarawewa and Yoda Wewa, and transfers from Mirissa, Tangalle and [Udawalawe](/yala-safari-pickup/udawalawe). Wilpattu suits travellers on the west coast or in the Cultural Triangle. Its forest gives a quieter, wilder feel but fewer sightings. See our [Sri Lanka safari parks comparison](/blog/best-safari-parks-sri-lanka) for more detail.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Leopards are wild and no park can guarantee a sighting. More time in the park gives you more chances, so a [full-day safari](/yala-safari-tours/full-day) or an [extended morning](/yala-safari-tours/half-day#extended-morning-safari) gives better odds than a single short drive.",
        },
      ],
    },
    {
      id: "best-time-for-leopard-safari",
      heading: "Best Time for a Sri Lanka Leopard Safari",
      blocks: [
        {
          type: "p",
          text: "Leopards can be seen in Yala all year, but the drier months from **February to August** usually give the best odds. As the waterholes shrink, wildlife gathers around fewer sources of water. The scrub thins out, and leopards are easier to pick out on rocks and along the tracks. May to July can be especially rewarding as the dry season builds.",
        },
        {
          type: "p",
          text: "From November to January the northeast monsoon brings heavy showers. The park turns green and the bush gets thick, which makes cats harder to spot. It is a beautiful time for birds and there are fewer jeeps, but expect some muddy, closed tracks.",
        },
        {
          type: "h3",
          text: "Morning or Afternoon?",
        },
        {
          type: "p",
          text: "Both can be excellent. A **morning safari** reaches the gate before it opens at 6 am, so you are in the park while the sand still shows fresh paw prints from the night and leopards are still active before the heat. An **afternoon safari** catches leopards coming out to rocks and waterholes as the day cools, in warm golden light that suits photography.",
        },
        {
          type: "p",
          text: "If seeing a leopard is your main goal, choose a full day or book two drives. Midday is quiet, but a full day lets you wait at a waterhole while most jeeps leave the park.",
        },
        {
          type: "h3",
          text: "The Yearly Block 1 Closure",
        },
        {
          type: "p",
          text: "In most years, Block 1 of Yala, the main leopard area, closes for several weeks around **September to mid-October**. The break helps the wildlife through the peak of the drought. The Department of Wildlife Conservation sets the dates each year. During the closure, safaris use other blocks such as Block 5, where leopards are still seen. Check our [month-by-month guide to the best time to visit Yala](/best-time-to-visit-yala) and ask us which entrances are open for your dates.",
        },
      ],
    },
    {
      id: "why-yala-has-highest-leopard-density",
      heading: "Where to Watch for Leopards in Yala",
      blocks: [
        {
          type: "p",
          text: "In [Yala National Park](/yala-national-park), switch between scanning the open plains and looking closely at cover. A leopard resting in the shade can be easy to miss.",
        },
        {
          type: "list",
          items: [
            "**Sandy tracks** Look along the edges of the road for paw prints and watch the gaps between bushes.",
            "**Plains and lagoons** Notice where spotted deer, sambar and wild boar gather. A sudden change in their behaviour can draw your attention to a predator.",
            "**Rock outcrops and waterholes** Scan the edge of the rocks and the shaded ground underneath them, especially as the afternoon cools.",
          ],
        },
      ],
    },
    {
      id: "how-our-trackers-find-leopards",
      heading: "What to Look and Listen For on a Game Drive",
      blocks: [
        {
          type: "p",
          text: "Watch how spotted deer and langurs react to movement along the forest edge. A driver may stop to listen for alarm calls or look for paw prints on a sandy track.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**First-Wave Gate Entry (5:00 AM Pickup):** Being near the front of the Palatupana or Katagamuwa queue at 6:00 AM lets your driver inspect fresh pugmarks (paw prints) in the damp morning sand before vehicle traffic erases them.",
            "**Listening to Forest Alarm Calls:** Barking spotted deer, coughing Hanuman langurs, and agitated peacocks or junglefowl reveal a moving predator long before it steps onto a track.",
            "**Patience During the 9:30 AM – 12:00 PM Window:** Most standard 5-hour hotel jeeps head toward the exit by 9:30 AM. Booking our **7-hour extended morning safari** or **13.5-hour full-day safari** lets you wait quietly near shaded waterholes when leopards come down to drink.",
          ],
        },
      ],
    },
    {
      id: "best-packages-for-leopards",
      heading: "Comparing Safari Times for Leopard Watching",
      blocks: [
        {
          type: "table",
          caption: "Comparing Yala safari packages for leopard sightings & photography",
          head: ["Safari Package", "Time Inside Park", "Leopard Strategy", "Price"],
          rows: [
            [
              "[Full-Day Private Safari (13.5h)](/yala-safari-tours/full-day)",
              "6:00 AM – 6:00 PM",
              "Morning and afternoon viewing with a break at midday",
              `From ${formatLkr(fullDay.rates.luxury)} per jeep`,
            ],
            [
              "[Extended 7-Hour Morning Safari](/yala-safari-tours/half-day#extended-morning-safari)",
              "6:00 AM – 11:30 AM",
              "Two extra hours compared with the standard morning",
              `From ${formatLkr(extended.rates.luxury)} per jeep`,
            ],
            [
              "[Standard Afternoon Safari](/yala-safari-tours/half-day)",
              "2:30 PM – 6:00 PM",
              "**Great golden light:** Ideal for leopards emerging onto rocky outcrops as the afternoon cools",
              `From ${formatLkr(standard.rates.luxury)} per jeep`,
            ],
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Are leopard sightings guaranteed on a Yala safari?",
      a: "No. Leopards are wild and sightings depend on the conditions that day. An extended morning or a full day gives you more time to wait and watch.",
    },
    {
      q: "Is Yala Block 1 or Block 5 better for a leopard safari in Sri Lanka?",
      a: "Block 1 has open coastal plains while Block 5 has forest roads. Ask which routes and entrances are open for your dates before choosing an itinerary.",
    },
    {
      q: "What camera lens is best for leopard photography in Yala?",
      a: "A 100–400mm or 200–600mm zoom lens is ideal. Leopards occasionally walk within 10 metres of the jeep, where a 70–200mm lens works well, while rock-outcrop sightings benefit from 400mm+ reach. Our **Super Luxury Jeep** offers elevated cushioned seating and stable padded rails for telephoto lenses.",
    },
  ],
  cta: {
    heading: "Plan Your Sri Lanka Leopard Safari With a Dedicated Tracker",
    text: "Compare a [full-day private safari](/yala-safari-tours/full-day) with a [seven-hour morning](/yala-safari-tours/half-day). Ask which routes are open for your date.",
    safari: "full-day",
  },
  related: [
    "/yala-safari-tours/full-day",
    "/yala-safari-tours/half-day",
    "/yala-national-park",
    "/best-time-to-visit-yala",
  ],
  updated: "2026-12-19",
};

export const bestTimePage: PageContent = {
  path: "/best-time-to-visit-yala",
  title: "Best Time to Visit Yala National Park (Month by Month)",
  description:
    "Best time to visit Yala for leopards, sloth bears and elephants: month-by-month weather, water levels, palu berry season and park closures.",
  breadcrumb: "Best Time to Visit Yala",
  eyebrow: "Seasonal Wildlife Calendar · Jan – Dec",
  h1: "Best Time to Visit Yala National Park: Month-by-Month Safari Calendar",
  intro: [
    "Yala’s dry forests and lagoons change with the rains. When water is scarce, watching a waterhole can be rewarding. In wetter months, look for birds around the lagoons. Check access before arranging a [safari](/).",
    "Use this calendar as a guide. Water levels, fruiting times and the arrival of migratory birds can vary each year.",
  ],
  heroImage: media.halfDaySafari,
  quickFacts: [
    { label: "Drier months for waterhole viewing", value: "February – August, conditions vary" },
    { label: "Sloth Bear (Palu) Season", value: "May – July" },
    { label: "Birdwatching & Lush Green", value: "November – March" },
    { label: "Best Daily Entry Time", value: "6:00 AM Gate Opening (5 AM Pickup)" },
  ],
  sections: [
    {
      id: "monthly-calendar",
      heading: "Yala National Park Month-by-Month Wildlife & Weather Table",
      blocks: [
        {
          type: "table",
          caption: "Yala National Park seasonal guide by month",
          head: ["Months", "Weather & Landscape", "Wildlife Highlights", "Recommended Safari"],
          rows: [
            [
              "**Dec – Jan**",
              "Lush emerald foliage after northeast rains; full lagoons & mild mornings (24–29°C)",
              "Migratory birds, peacocks in full display, newborn spotted deer fawns, active leopards on dry roadbeds",
              "[7-Hour Extended Morning](/yala-safari-tours/half-day) or [Full-Day Safari](/yala-safari-tours/full-day)",
            ],
            [
              "**Feb – Apr**",
              "Warm, sunny dry weather; receding lagoons concentrate animals around permanent tanks",
              "Prime all-round sightings of leopards, large elephant herds, mugger crocodiles & waterbirds",
              "[Full-Day Private Safari](/yala-safari-tours/full-day) or [Shared 7h Morning](/yala-safari-tours/shared)",
            ],
            [
              "**May – Jul**",
              "Dry season with coastal breeze; palu (Manilkara hexandra) trees ripen across Block 1",
              "Look for sloth bears feeding on palu berries and watch for leopards near water.",
              "[Full-Day Private Safari](/yala-safari-tours/full-day) (best for bears + leopards)",
            ],
            [
              "**Aug – Sep**",
              "Peak dry season; very low water levels draw wildlife to the last waterholes",
              "Look for elephants and leopards near water. Check for temporary closures before travelling.",
              "[7-Hour Morning Safari](/yala-safari-tours/half-day) (Block 1 or Block 5)",
            ],
            [
              "**Oct – Nov**",
              "Inter-monsoon & early northeast showers refresh the scrub; quietest tourist months",
              "Uncrowded tracks, dramatic photography light, returning winter migrant birds & active big cats",
              "[5-Hour or 7-Hour Private Jeep](/yala-safari-tours/half-day)",
            ],
          ],
        },
      ],
    },
    {
      id: "morning-vs-afternoon",
      heading: "Morning vs. Afternoon Yala Safari: Which Time of Day Is Best?",
      blocks: [
        {
          type: "p",
          text: "Even more important than the month you visit is **what time of day you enter the park**:",
        },
        {
          type: "list",
          items: [
            "**Morning Safari (5:00 AM Pickup / 6:00 AM Gate Entry):** The #1 choice for [leopard safaris](/leopard-safari-sri-lanka), sloth bears, and birdlife. Temperatures are cool, predators are still moving along the tracks, and fresh tracks in the sand guide your tracker.",
            "**Extended 7-Hour Morning Drive (5:00 AM – 12:00 PM):** Adds the crucial 9:30 AM – 11:30 AM window when 5-hour jeeps exit and leopards walk down to waterholes in peace.",
            "**Afternoon Safari (2:00 PM – 6:30 PM):** Best if you arrive in [Tissamaharama](/yala-safari-pickup/tissamaharama) at midday. Elephants gather at lagoons to bathe, crocodiles bask on tank bunds, and leopards emerge for evening hunts between 4:30 PM and 6:00 PM.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Is Yala National Park open in September and October?",
      a: "Access can vary. Drought or maintenance may lead to temporary closures. Check the latest park notices and confirm the entrance and route for your travel dates.",
    },
    {
      q: "What is the best month to see sloth bears in Yala?",
      a: "**May, June, and early July** are the best months for Sri Lankan sloth bears. During these weeks, the sweet yellow berries of the palu tree ripen, and sloth bears feed in the branches during daylight hours.",
    },
  ],
  cta: {
    heading: "Check Yala Park Conditions for Your Travel Dates",
    text: "Message our Tissamaharama team on WhatsApp to ask about current sightings, water levels, and the best block for your dates.",
  },
  related: [
    "/yala-national-park",
    "/leopard-safari-sri-lanka",
    "/yala-safari-tours",
    "/yala-safari-price",
  ],
  updated: "2026-12-14",
};
