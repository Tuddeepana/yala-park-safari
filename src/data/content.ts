import {
  extended,
  formatLkr,
  fullDay,
  sharedDay,
  sharedMorning,
  standard,
  seatPrices,
  JEEP_CAPACITY_WORDS,
} from "./offers";
import { safariPagePath } from "./pages/registry";

export const about =
  "Yala Park Safari organises private and shared 4x4 jeep safaris in Sri Lanka. Our drivers and trackers collect guests from hotels near the park. Tell us where you’re staying and what you hope to see so we can suggest a pickup time, entrance and length of trip.";

export const aboutHighlights = [
  "Free hotel pickup in Tissamaharama, Kirinda, Debarawewa and Yoda Wewa",
  "Experienced local wildlife trackers who know leopard territories, waterholes & birding trails",
  "Choice of Luxury and Super Luxury 4x4 open-top jeeps with raised tiered seating",
  "Ask our team about availability and costs on WhatsApp",
];

export const parkAtAGlance = {
  intro:
    "Located in Sri Lanka's southeastern dry zone, Yala National Park (Ruhuna National Park) spans 979 km² of monsoon forest, scrub jungle, freshwater lagoons, and rocky granitic outcrops along the Indian Ocean. Watch for leopards, Sri Lankan elephants, sloth bears, mugger crocodiles, spotted deer and water buffalo. The lagoons are good places to look for birds.",
  stats: [
    { label: "Flagship Wildlife", value: "Sri Lankan Leopard, Elephant & Sloth Bear" },
    { label: "Entrances", value: "Palatupana and Katagamuwa" },
    { label: "Typical park hours", value: "6 am to 6 pm, subject to closures" },
    { label: "Wildlife viewing", value: "Early morning and late afternoon" },
  ],
};

export const priceSummaryRows = [
  ...[standard, extended, fullDay].map((pkg) => ({
    package: pkg.name,
    url:
      pkg.id === "full-day"
        ? safariPagePath["full-day"]
        : pkg.id === extended.id
          ? `${safariPagePath["half-day"]}#extended-morning-safari`
          : safariPagePath["half-day"],
    timing: pkg.timing,
    luxuryPrice: `${formatLkr(pkg.rates.luxury)} / jeep`,
    superLuxuryPrice: `${formatLkr(pkg.rates["super-luxury"])} / jeep`,
    ticketNote: "Paid separately at the gate",
  })),
  ...[sharedMorning, sharedDay].map((pkg) => ({
    package: pkg.name,
    url: safariPagePath.shared,
    timing: pkg.timing,
    luxuryPrice: `${formatLkr(pkg.advanceLkr)} advance / seat`,
    superLuxuryPrice: `€${pkg.withTicketEur} / person`,
    ticketNote: "Included in the EUR price only",
  })),
];

export const pickupLocations = [
  {
    town: "Tissamaharama & Kirinda",
    url: "/yala-safari-pickup/tissamaharama",
    driveTime: "20–30 mins to Palatupana Gate",
    transferCost: "Free hotel pickup & drop-off, including Debarawewa & Yoda Wewa",
  },
  {
    town: "Kataragama",
    url: "/yala-safari-pickup/kataragama",
    driveTime: "20–25 mins to Katagamuwa Gate",
    transferCost: "Confirm the pickup price for your hotel",
  },
  {
    town: "Mirissa & Weligama",
    url: "/yala-safari-pickup/mirissa",
    driveTime: "2 hr 15 mins via Southern Expressway (E01)",
    transferCost: "Private A/C car or van transfer arranged on request",
  },
  {
    town: "Udawalawe",
    url: "/yala-safari-pickup/udawalawe",
    driveTime: "1 hr 30 mins via Thanamalwila Road",
    transferCost: "Direct hotel-to-park transfer & luggage storage",
  },
  {
    town: "Tangalle, Bentota & South Coast",
    url: "/yala-safari-pickup/south-coast",
    driveTime: "1 hr 15 mins (Tangalle) – 3 hrs (Bentota)",
    transferCost: "Private coastal pickup & same-day return available",
  },
];

export const benefits = [
  {
    icon: "users",
    title: "Private and shared options",
    text: "Book a private jeep for your family or group, or join a budget shared jeep.",
  },
  {
    icon: "tag",
    title: "Transparent, honest pricing",
    text: "Compare private jeep hire with shared seat rates, meals and entry options.",
  },
  {
    icon: "message",
    title: "Direct WhatsApp enquiries",
    text: "Talk to our local team directly on WhatsApp — fast, personal, and reliable.",
  },
  {
    icon: "map",
    title: "Customized for your comfort",
    text: "Choose Luxury or Super Luxury jeeps, morning or afternoon trips, and delicious local meals.",
  },
] as const;

/** sample: true = fictional demo testimonial. Hidden when demoMode is false. */
export const reviews = [
  {
    name: "Sample guest A",
    from: "Demo review",
    text: "Booking over WhatsApp was easy and the half-day drive fitted our schedule well.",
    sample: true,
  },
  {
    name: "Sample guest B",
    from: "Demo review",
    text: "We chose the private jeep for our family and liked having the time to stop wherever we wanted.",
    sample: true,
  },
  {
    name: "Sample guest C",
    from: "Demo review",
    text: "The shared safari was a great option travelling solo. Clear information before the day.",
    sample: true,
  },
];

export const faqs = [
  {
    q: "How much does a Yala safari cost in Sri Lanka?",
    a: `A standard half-day jeep starts at ${formatLkr(standard.rates.luxury)}. An extended morning starts at ${formatLkr(extended.rates.luxury)} and a full day at ${formatLkr(fullDay.rates.luxury)} per jeep. For a shared morning seat, choose a ${seatPrices(sharedMorning)}.`,
  },
  {
    q: "Are Yala National Park entrance tickets included in the jeep price?",
    a: `Private hire includes the jeep, driver and tracker service, fuel and pickup in Tissamaharama, Kirinda, Debarawewa and Yoda Wewa. Park entry is extra for private trips and LKR shared seat advances. The €${sharedMorning.withTicketEur} morning and €${sharedDay.withTicketEur} full-day shared rates include entry.`,
  },
  {
    q: "What is the best time for a Yala safari tour to see leopards?",
    a: "Early morning (entering the park at 6:00 AM after a 5:00 AM hotel pickup) is the prime window for spotting Sri Lankan leopards, sloth bears, and elephants before the midday heat. Our 7-hour extended morning drive (5:00 AM – 12:00 PM) and 13.5-hour full-day safari give you extra time inside Yala Block 1 after shorter 5-hour jeeps exit.",
  },
  {
    q: "What is the difference between a Luxury Jeep and a Super Luxury Jeep?",
    a: "Our Luxury Safari Jeep is a Mahindra 4x4 with an open-sided safari cabin, raised padded seats, a sun roof and 360° viewing. Our Super Luxury Jeep is a Toyota Hilux 4x4 with high-back cushioned seats, extra legroom and a smoother ride on rocky tracks. Both are private to your group. See photos of both jeeps above.",
  },
  {
    q: "Can you arrange pickup from Tissamaharama, Kataragama, Mirissa, or Udawalawe?",
    a: "Yes. We provide free hotel pickup and drop-off in Tissamaharama, Kirinda, Debarawewa, and Yoda Wewa for the Palatupana gate, and can quote for pickup from Kataragama. We also arrange private A/C car and van transfers for day-trip guests travelling from Mirissa, Weligama, Tangalle, Udawalawe, Ella, and Bentota.",
  },
  {
    q: "Do you offer Yala safari jeep prices for Sri Lankan locals?",
    a: `Private jeeps start at ${formatLkr(standard.rates.luxury)} for up to ${JEEP_CAPACITY_WORDS} guests. Jeep rates are the same for Sri Lankan and overseas visitors. Ask which identification to bring and which entry fee applies to you.`,
  },
  {
    q: "Can I add breakfast or lunch to my Yala safari package?",
    a: `You can add breakfast and water on morning trips for ${formatLkr(extended.meal.price)} per person. Full-day meals cost ${formatLkr(fullDay.meal.price)} per person and include breakfast, a rice and curry lunch, fruit and water. Ask about afternoon refreshments. Shared meal requests are priced separately and need confirmation.`,
  },
  {
    q: "How do I book my Yala safari tour?",
    a: "Choose a trip, date and group size. Select ‘Check availability on WhatsApp’, review the draft and send it. Wait for our team to confirm the arrangements and final cost before treating your trip as booked.",
  },
];
