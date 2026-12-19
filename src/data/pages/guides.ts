import {
  JEEP_CAPACITY,
  JEEP_CAPACITY_WORDS,
  extended,
  formatLkr,
  formatLkrUsd,
  fullDay,
  sharedDay,
  sharedMorning,
  standard,
} from "@/data/offers";
import { media } from "@/data/media";
import type { PageContent } from "./types";

const UPDATED = "2026-12-19";

const perPerson = (rate: number, guests: number) => formatLkrUsd(Math.round(rate / guests));
const groupSizes = Array.from({ length: JEEP_CAPACITY }, (_, i) => i + 1);

export const costPerPersonPage: PageContent = {
  path: "/yala-safari-cost-per-person",
  title: "Yala Safari Cost Per Person | Price for 1 to a Full Jeep",
  description: `How much does a Yala safari cost per person? Private jeep share for every group size, shared seats from €${sharedMorning.withTicketEur} with entry, and what park entry adds.`,
  breadcrumb: "Yala Safari Cost Per Person",
  parent: "/yala-safari-price",
  eyebrow: "Price per person · Private jeep vs shared seat",
  h1: "Yala Safari Cost Per Person",
  intro: [
    `A private jeep is priced per vehicle, so the cost per person falls as your group grows, up to ${JEEP_CAPACITY_WORDS} guests in one jeep. A shared seat is priced per person and can include park entry.`,
    "The tables below divide our Luxury jeep rates by group size. Park entry for private trips is paid separately at the gate. See the full [Yala safari price list](/yala-safari-price) for Super Luxury jeeps and meals.",
  ],
  heroImage: media.sharedSafari,
  quickFacts: [
    {
      label: "Solo, shared seat with entry",
      value: `€${sharedMorning.withTicketEur} morning · €${sharedDay.withTicketEur} full day`,
    },
    { label: "Private half-day jeep", value: `${formatLkr(standard.rates.luxury)} per jeep` },
    { label: "Private full-day jeep", value: `${formatLkr(fullDay.rates.luxury)} per jeep` },
    { label: "Jeep capacity", value: `Up to ${JEEP_CAPACITY_WORDS} guests` },
  ],
  sections: [
    {
      id: "private-cost-per-person",
      heading: "Private Yala Safari Cost Per Person by Group Size",
      blocks: [
        {
          type: "table",
          caption: "Luxury jeep price divided by group size, park entry and meals extra",
          head: ["Guests in the jeep", standard.name, extended.name, fullDay.name],
          rows: groupSizes.map((n) => [
            `**${n}**`,
            perPerson(standard.rates.luxury, n),
            perPerson(extended.rates.luxury, n),
            perPerson(fullDay.rates.luxury, n),
          ]),
        },
        {
          type: "callout",
          tone: "tip",
          title: "Travelling as one or two?",
          text: `A [shared seat](/yala-safari-tours/shared) at €${sharedMorning.withTicketEur} with park entry is usually the cheapest way to see Yala alone. Couples who want their own pace and stops can compare that with a [private half-day jeep](/yala-safari-tours/half-day).`,
        },
      ],
    },
    {
      id: "shared-cost-per-person",
      heading: "Shared Yala Safari Price Per Person",
      blocks: [
        {
          type: "table",
          caption: "Shared seats, per person, subject to availability",
          head: ["Shared trip", "Seat with park entry", "Seat advance, entry paid at the gate"],
          rows: [sharedMorning, sharedDay].map((pkg) => [
            `[${pkg.name}](/yala-safari-tours/shared)`,
            `€${pkg.withTicketEur}`,
            formatLkrUsd(pkg.advanceLkr),
          ]),
        },
      ],
    },
    {
      id: "what-is-included",
      heading: "What the Price Includes and What Costs Extra",
      blocks: [
        {
          type: "list",
          items: [
            "**Included with a private jeep** The jeep for your group only, a driver and tracker service, fuel, and pickup and return in Tissamaharama, Kirinda, Debarawewa and Yoda Wewa.",
            "**Extra** Park entry for each visitor (private trips and LKR seat advances), optional meals, transfers from hotels further away and tips.",
            "**Shared seats with entry** The € price covers your seat and park entry.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "How much is a Yala safari per person?",
      a: `With ${JEEP_CAPACITY_WORDS} guests in a private Luxury jeep, the standard half-day jeep costs about ${formatLkr(Math.round(standard.rates.luxury / JEEP_CAPACITY))} each before park entry. A solo traveller can join a shared morning seat for €${sharedMorning.withTicketEur} including park entry.`,
    },
    {
      q: "Is a shared or private Yala safari cheaper?",
      a: "For one or two travellers a shared seat is usually cheaper. For larger groups a private jeep often costs less per person and lets you choose your own pace. Remember to add park entry to private trips when you compare.",
    },
    {
      q: "Do Sri Lankans and foreign tourists pay the same jeep price?",
      a: "Yes. Our private jeep rates are the same for everyone. Park entry fees are set by the Department of Wildlife Conservation and differ by visitor category.",
    },
  ],
  cta: {
    heading: "Get an Exact Quote for Your Group",
    text: "Choose a trip in the calculator and send your group size on WhatsApp. We confirm the total for your date, including park entry.",
    safari: "half-day",
  },
  related: [
    "/yala-safari-price",
    "/yala-safari-tours/shared",
    "/yala-safari-tours/half-day",
    "/yala-safari-tours/full-day",
  ],
  updated: UPDATED,
};

export const block1VsBlock5Page: PageContent = {
  path: "/yala-block-1-vs-block-5",
  title: "Yala Block 1 vs Block 5 | Which Safari Zone Should You Choose?",
  description:
    "Yala Block 1 or Block 5? Compare crowds, scenery, leopard and elephant chances, entrances and travel time from Tissamaharama before you book a safari.",
  breadcrumb: "Yala Block 1 vs Block 5",
  parent: "/yala-national-park",
  eyebrow: "Yala National Park zones compared",
  h1: "Yala Block 1 vs Block 5: Which Is Better for Your Safari?",
  intro: [
    "Most visitors to [Yala National Park](/yala-national-park) see **Block 1**, the main zone near the coast. **Block 5** is a quieter area further inland. Both can be good for leopards and elephants. The right choice depends on what matters most to you: the classic Yala scenery or fewer jeeps.",
    "Open routes and entrances can change with the season and park notices, so ask us which zone is open for your date.",
  ],
  heroImage: media.hero,
  quickFacts: [
    { label: "Block 1", value: "Coastal plains, lagoons, rock outcrops · busiest" },
    { label: "Block 5", value: "Forest and riverine tracks · quieter" },
    { label: "Best for first visit", value: "Usually Block 1" },
    { label: "Best for fewer jeeps", value: "Usually Block 5" },
  ],
  sections: [
    {
      id: "comparison",
      heading: "Block 1 and Block 5 Compared",
      blocks: [
        {
          type: "table",
          caption: "Yala Block 1 vs Block 5 at a glance",
          head: ["", "Block 1", "Block 5"],
          rows: [
            [
              "**Landscape**",
              "Open plains, lagoons, granite outcrops and coastline",
              "Denser dry forest and tracks near the Menik Ganga",
            ],
            [
              "**Crowds**",
              "Busiest, especially at morning opening and in peak season",
              "Far fewer vehicles on most days",
            ],
            [
              "**Leopards**",
              "Well-known leopard territory; sightings are never guaranteed",
              "Leopards present; thicker cover can make them harder to spot",
            ],
            [
              "**Elephants and birds**",
              "Elephants near tanks; waterbirds at the lagoons",
              "Elephants and forest birds along the river",
            ],
            [
              "**Entrance**",
              "Palatupana, around 25 minutes from Tissamaharama",
              "Ask which entrance is open for your date",
            ],
          ],
        },
      ],
    },
    {
      id: "which-to-choose",
      heading: "Which Yala Block Should You Choose?",
      blocks: [
        {
          type: "list",
          items: [
            "**Choose Block 1** for a first safari, open views for photography and the best chance of seeing a wide range of animals in one drive.",
            "**Choose Block 5** if you dislike crowds, are returning to Yala or want a calmer forest drive.",
            "**Do both** with two half-day trips, or ask about a [full-day safari](/yala-safari-tours/full-day) that gives time to move between areas where routes allow.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Block 1 closure",
          text: "Parts of Yala, usually Block 1, can close for several weeks in the dry season, often around September and October. See [the best time to visit Yala](/best-time-to-visit-yala) and check the current notice before you travel.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Is Block 1 or Block 5 better for leopards in Yala?",
      a: "Block 1 has more open ground, which makes leopards easier to see when they are out. Block 5 has fewer jeeps, so sightings can be calmer. Neither guarantees a leopard. A longer drive gives you more chances. See our [leopard safari guide](/leopard-safari-sri-lanka).",
    },
    {
      q: "Does the safari price change between Block 1 and Block 5?",
      a: "Our jeep rates are the same. Park entry and travel time to the entrance can differ, so ask us for a quote for the block you want.",
    },
  ],
  cta: {
    heading: "Ask Which Yala Block Is Best for Your Date",
    text: "Tell us your date and what you want to see. Our trackers suggest the zone and trip length.",
  },
  related: [
    "/yala-national-park",
    "/leopard-safari-sri-lanka",
    "/best-time-to-visit-yala",
    "/yala-safari-tours",
  ],
  updated: UPDATED,
};

export const whatToWearPage: PageContent = {
  path: "/what-to-wear-on-yala-safari",
  title: "What to Wear and Bring on a Yala Safari | Packing List",
  description:
    "What to wear on a Yala safari: neutral colours, layers for the 5 am start, sun protection, binoculars and camera tips. A simple packing list for an open jeep.",
  breadcrumb: "What to Wear on a Yala Safari",
  parent: "/yala-national-park",
  eyebrow: "Yala safari packing list",
  h1: "What to Wear and Bring on a Yala Safari",
  intro: [
    "A Yala safari starts before sunrise in an open jeep and can end in strong midday sun. Dress in light layers and soft, neutral colours, and bring what you need to stay comfortable on dusty tracks.",
  ],
  heroImage: media.halfDaySafari,
  quickFacts: [
    { label: "Colours", value: "Khaki, olive, beige, grey" },
    { label: "Early morning", value: "Light jacket or long sleeves" },
    { label: "Midday", value: "Hat, sunglasses, sunscreen" },
    { label: "Must bring", value: "Passport or ID, water, camera" },
  ],
  sections: [
    {
      id: "what-to-wear",
      heading: "What to Wear on a Yala Jeep Safari",
      blocks: [
        {
          type: "list",
          items: [
            "**Neutral colours** Earth tones blend in better than white or bright colours, which show dust and can stand out to wildlife.",
            "**Layers** The open jeep can feel cool at a 5 am start. A light jacket or long-sleeved shirt you can take off later works well.",
            "**Breathable fabric** Cotton or quick-dry clothing is comfortable as the day warms up.",
            "**Closed shoes or sturdy sandals** You stay in the jeep, but you may walk at a rest stop.",
            "**Hat and sunglasses** A hat with a strap will not blow off while the jeep moves.",
            "**A scarf or buff** Useful against dust on dry tracks.",
          ],
        },
      ],
    },
    {
      id: "what-to-bring",
      heading: "What to Bring: Yala Safari Checklist",
      blocks: [
        {
          type: "list",
          items: [
            "Passport or national ID for the park ticket",
            "Sunscreen and insect repellent",
            "Binoculars",
            "A camera with a zoom lens, spare batteries and memory cards",
            "Water and snacks, or order a [breakfast or lunch pack](/yala-safari-price)",
            "Cash in LKR for tips or extras",
            "A small bag to keep gear clean from dust",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Respect the park",
          text: "Do not feed animals, leave litter or ask the driver to go off-track. Keep voices low near wildlife.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Is it cold on a morning safari in Yala?",
      a: "It is rarely cold, but the open jeep can feel cool at 5 am. A light layer is enough for most people.",
    },
    {
      q: "Can I wear shorts on a Yala safari?",
      a: "Yes. Shorts are fine. Long, light trousers give more protection from sun and insects.",
    },
  ],
  cta: {
    heading: "Ready to Book Your Yala Safari?",
    text: "Compare [safari packages](/yala-safari-tours) and ask about breakfast or lunch packs for your trip.",
  },
  related: [
    "/yala-safari-tours",
    "/yala-safari-price",
    "/best-time-to-visit-yala",
    "/yala-safari-with-kids",
  ],
  updated: UPDATED,
};

export const withKidsPage: PageContent = {
  path: "/yala-safari-with-kids",
  title: "Yala Safari With Kids | Family Jeep Safari Tips",
  description:
    "Planning a Yala safari with kids? Which trip length suits children, private jeep vs shared, what to pack and how to ask about child park entry.",
  breadcrumb: "Yala Safari With Kids",
  parent: "/yala-safari-tours",
  eyebrow: "Family safaris in Yala",
  h1: "Yala Safari With Kids: A Family Guide",
  intro: [
    "Children often love their first look at elephants, crocodiles and peacocks. A few choices make the day easier: the right trip length, a jeep your family has to itself and snacks for the drive.",
  ],
  heroImage: media.elephants,
  quickFacts: [
    { label: "Best trip for young children", value: "Standard morning or afternoon" },
    { label: "Best jeep", value: "Private, so you set the pace" },
    { label: "Family price", value: `From ${formatLkr(standard.rates.luxury)} per jeep` },
    { label: "Child park entry", value: "Ask us with each child’s age" },
  ],
  sections: [
    {
      id: "which-safari",
      heading: "Which Yala Safari Is Best for Families?",
      blocks: [
        {
          type: "list",
          items: [
            `**[Standard half-day](/yala-safari-tours/half-day)** A morning (5 am to 10 am) or afternoon (2 pm to 6:30 pm) trip suits most young children. The jeep costs ${formatLkr(standard.rates.luxury)} for your whole family.`,
            "**Afternoon** Easier if your children do not like very early starts.",
            "**Extended morning or full day** Better for older children and teenagers who enjoy wildlife and photography.",
            "**Private rather than shared** You can stop for a break, leave earlier if a child is tired and avoid sharing with strangers.",
          ],
        },
      ],
    },
    {
      id: "family-tips",
      heading: "Tips for a Safari With Children",
      blocks: [
        {
          type: "list",
          items: [
            "Pack snacks, water, hats and sunscreen.",
            "Give each child a pair of binoculars or a simple animal checklist.",
            "Tell us the ages of your children when you ask for a quote, so we can check the park entry that applies.",
            "Ask us about seating if you are travelling with a baby or toddler.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Is a Yala safari safe for children?",
      a: "Guests stay inside the jeep with an experienced driver, and drivers keep a safe distance from animals. Children should stay seated while the jeep moves.",
    },
    {
      q: "Do children pay for park entry in Yala?",
      a: "Child park entry rates are set by the Department of Wildlife Conservation and depend on age and visitor category. Send us each child’s age and we will include the correct fee in your quote.",
    },
  ],
  cta: {
    heading: "Plan a Family Safari",
    text: "Send us your dates and children’s ages on WhatsApp for a family quote with hotel pickup.",
    safari: "half-day",
  },
  related: [
    "/yala-safari-tours/half-day",
    "/yala-safari-cost-per-person",
    "/what-to-wear-on-yala-safari",
    "/yala-safari-price",
  ],
  updated: UPDATED,
};

export const yalaVsOtherParksPage: PageContent = {
  path: "/yala-vs-udawalawe-vs-wilpattu",
  title: "Yala vs Udawalawe vs Wilpattu | Best Safari in Sri Lanka",
  description:
    "Yala, Udawalawe or Wilpattu? Compare Sri Lanka’s top safari parks for leopards, elephants, crowds and location, and see how to combine Yala and Udawalawe.",
  breadcrumb: "Yala vs Udawalawe vs Wilpattu",
  parent: "/yala-national-park",
  eyebrow: "Sri Lanka safari parks compared",
  h1: "Yala vs Udawalawe vs Wilpattu: Which Safari Is Best?",
  intro: [
    "Sri Lanka has several national parks for jeep safaris. **Yala** is the best known for leopards, **Udawalawe** for elephants and **Wilpattu** for a quiet, wild feel. Where you stay on your trip often decides which park is easiest to visit.",
  ],
  heroImage: media.elephants,
  quickFacts: [
    { label: "Leopards", value: "Yala and Wilpattu" },
    { label: "Elephants", value: "Udawalawe, also common in Yala" },
    { label: "Fewest jeeps", value: "Wilpattu" },
    { label: "Easy from the south coast", value: "Yala and Udawalawe" },
  ],
  sections: [
    {
      id: "comparison",
      heading: "Sri Lanka Safari Parks Compared",
      blocks: [
        {
          type: "table",
          caption: "Yala, Udawalawe and Wilpattu at a glance",
          head: ["", "Yala", "Udawalawe", "Wilpattu"],
          rows: [
            [
              "**Location**",
              "South-east, near Tissamaharama",
              "South, inland from the coast",
              "North-west, near Puttalam and Anuradhapura",
            ],
            [
              "**Known for**",
              "Leopards, elephants, sloth bears, birds",
              "Large elephant herds in open grassland",
              "Leopards, sloth bears, natural lakes (villus)",
            ],
            ["**Crowds**", "Busiest park, especially Block 1", "Moderate", "Quiet"],
            [
              "**Landscape**",
              "Scrub, lagoons, rocks and coast",
              "Open grassland around a reservoir",
              "Dense forest and lakes",
            ],
            [
              "**Fits a route with**",
              "Mirissa, Tangalle, Ella",
              "Yala, Ella, the south coast",
              "Cultural Triangle, Negombo",
            ],
          ],
        },
      ],
    },
    {
      id: "which-to-choose",
      heading: "Which Park Should You Choose?",
      blocks: [
        {
          type: "list",
          items: [
            "**First safari in Sri Lanka, hoping for a leopard** Choose [Yala](/leopard-safari-sri-lanka).",
            "**Elephants are the priority** Udawalawe is excellent, and Yala also has elephants.",
            "**You want few other jeeps and are visiting the north** Wilpattu.",
            "**You have two days in the south** Combine Udawalawe and Yala. See our [Udawalawe to Yala transfer and safari](/yala-safari-pickup/udawalawe).",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Is Yala or Udawalawe better?",
      a: "Yala offers more variety, including leopards and sloth bears. Udawalawe is the easier place to see many elephants. If you have time, the two parks are about 1 hour 30 minutes apart and combine well.",
    },
    {
      q: "Is Wilpattu better than Yala for leopards?",
      a: "Wilpattu is quieter, but its thick forest can make leopards harder to spot. Yala has more open areas and is easier to reach from the south coast. Sightings are never guaranteed in either park.",
    },
  ],
  cta: {
    heading: "Book a Yala Safari",
    text: "Compare [private and shared safaris](/yala-safari-tours) and ask about transfers from Udawalawe, Ella or the south coast.",
  },
  related: [
    "/yala-national-park",
    "/leopard-safari-sri-lanka",
    "/yala-safari-pickup/udawalawe",
    "/yala-block-1-vs-block-5",
  ],
  updated: UPDATED,
};
