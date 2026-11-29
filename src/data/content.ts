export const about =
  "Yala Park Safari is an independent local safari operator based in Tissamaharama near the Palatupana and Katagamuwa entrances of Yala National Park, Sri Lanka. We organize private full-day and half-day 4x4 jeep safaris as well as budget-friendly shared group safaris led by experienced local wildlife drivers and trackers. Because you book directly with our Tissamaharama operations desk on WhatsApp, you get transparent LKR, USD, and EUR rates, well-maintained open-sided safari cruisers, and punctual free hotel pickup.";

export const aboutHighlights = [
  "Based in Tissamaharama — 20–30 minutes from Yala Block 1 (Palatupana Gate)",
  "Experienced local wildlife trackers who know leopard territories, waterholes & birding trails",
  "Choice of Luxury and Super Luxury 4x4 open-top jeeps with raised tiered seating",
  "Direct WhatsApp reservation with no middleman commissions or hidden fees",
];

export const parkAtAGlance = {
  intro:
    "Located in Sri Lanka's southeastern dry zone, Yala National Park (Ruhuna National Park) spans 979 km² of monsoon forest, scrub jungle, freshwater lagoons, and rocky granitic outcrops along the Indian Ocean. Yala Block 1 holds one of the highest densities of wild leopards (Panthera pardus kotiya) in the world, alongside Sri Lankan elephants, sloth bears, mugger crocodiles, spotted deer, wild water buffalo, and over 215 bird species.",
  stats: [
    { label: "Flagship Wildlife", value: "Sri Lankan Leopard, Elephant & Sloth Bear" },
    { label: "Main Safari Zones", value: "Block 1 (Palatupana) & Block 5 (Katagamuwa)" },
    { label: "Park Opening Hours", value: "6:00 AM – 6:00 PM Daily" },
    { label: "Peak Leopard Season", value: "February – July (Open Year-Round)" },
  ],
};

export const priceSummaryRows = [
  {
    package: "Half-Day Private Safari (5 Hours)",
    url: "/yala-safari-tours/half-day",
    timing: "5:00 AM – 10:00 AM or 2:00 PM – 6:30 PM",
    luxuryPrice: "Rs. 14,000 / jeep (~$46)",
    superLuxuryPrice: "Rs. 17,000 / jeep (~$56)",
    ticketNote: "+ Park ticket at gate (~$45 / adult)",
  },
  {
    package: "Extended Half-Day Private Safari (7 Hours)",
    url: "/yala-safari-tours/half-day",
    timing: "5:00 AM – 12:00 PM (Noon)",
    luxuryPrice: "Rs. 17,000 / jeep (~$56)",
    superLuxuryPrice: "Rs. 19,000 / jeep (~$62)",
    ticketNote: "+ Park ticket at gate (~$45 / adult)",
  },
  {
    package: "Full-Day Private Safari (13.5 Hours)",
    url: "/yala-safari-tours/full-day",
    timing: "5:00 AM – 6:30 PM",
    luxuryPrice: "Rs. 28,000 / jeep (~$92)",
    superLuxuryPrice: "Rs. 32,000 / jeep (~$105)",
    ticketNote: "+ Park ticket at gate (~$45 / adult)",
  },
  {
    package: "Shared Group Safari (7 Hours Morning)",
    url: "/yala-safari-tours/shared",
    timing: "5:00 AM – 12:00 PM",
    luxuryPrice: "Rs. 8,000 / seat (~$26)",
    superLuxuryPrice: "€45 / person (All-Inclusive)",
    ticketNote: "Ticket included in €45 plan",
  },
];

export const pickupLocations = [
  {
    town: "Tissamaharama & Kirinda",
    url: "/yala-safari-pickup/tissamaharama",
    driveTime: "20–30 mins to Palatupana Gate",
    transferCost: "Free hotel pickup & drop-off included",
  },
  {
    town: "Kataragama",
    url: "/yala-safari-pickup/kataragama",
    driveTime: "20–25 mins to Katagamuwa Gate",
    transferCost: "Free / low-cost pickup near Katagamuwa entrance",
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
  { icon: "users", title: "Private and shared options", text: "Book a private jeep for your family or group, or join a budget shared jeep." },
  { icon: "tag", title: "Transparent, honest pricing", text: "Clear LKR rates with USD/EUR references. No hidden driver or booking fees." },
  { icon: "message", title: "Direct WhatsApp booking", text: "Talk to our local team directly on WhatsApp — fast, personal, and reliable." },
  { icon: "map", title: "Customized for your comfort", text: "Choose Luxury or Super Luxury jeeps, 5h or 7h drives, and delicious local meals." },
] as const;

/** sample: true = fictional demo testimonial. Hidden when demoMode is false. */
export const reviews = [
  { name: "Sample guest A", from: "Demo review", text: "Booking over WhatsApp was easy and the half-day drive fitted our schedule well.", sample: true },
  { name: "Sample guest B", from: "Demo review", text: "We chose the private jeep for our family and liked having the time to stop wherever we wanted.", sample: true },
  { name: "Sample guest C", from: "Demo review", text: "The shared safari was a great option travelling solo. Clear information before the day.", sample: true },
];

export const faqs = [
  {
    q: "How much does a Yala safari cost in Sri Lanka?",
    a: "Private half-day Yala safari tours start at Rs. 14,000 LKR (~$46 USD) for a 5-hour drive or Rs. 17,000 LKR (~$56 USD) for a 7-hour extended morning drive per jeep (up to 6 guests). Full-day private safaris start at Rs. 28,000 LKR (~$92 USD) for a Luxury Jeep and Rs. 32,000 LKR (~$105 USD) for a Super Luxury Jeep. Shared safari seats start at Rs. 8,000 LKR (~$26 USD) seat advance or €45 per person all-inclusive with national park entry tickets.",
  },
  {
    q: "Are Yala National Park entrance tickets included in the jeep price?",
    a: "For private jeep safaris, our rates cover the private 4x4 safari jeep, experienced driver/tracker, fuel, and free hotel pickup in Tissamaharama or Kirinda. Official Department of Wildlife Conservation (DWC) park entry tickets (~Rs. 15,000 LKR / ~$45 USD per foreign adult) are paid at the park ticket counter on arrival with our driver's assistance. For shared safaris, you can select our €45 (7-hour) or €65 (full-day) all-inclusive package with tickets included.",
  },
  {
    q: "What is the best time for a Yala safari tour to see leopards?",
    a: "Early morning (entering the park at 6:00 AM after a 5:00 AM hotel pickup) is the prime window for spotting Sri Lankan leopards, sloth bears, and elephants before the midday heat. Our 7-hour extended morning drive (5:00 AM – 12:00 PM) and 13.5-hour full-day safari give you extra time inside Yala Block 1 after shorter 5-hour jeeps exit.",
  },
  {
    q: "What is the difference between a Luxury Jeep and a Super Luxury Jeep?",
    a: "Our Luxury Safari Jeep is a custom 4x4 open-top safari cruiser (such as a Toyota Hilux) with elevated tiered seats, canvas sun canopy, safety rails, and 360° viewing. Our Super Luxury Jeep features extra-cushioned high-back leather seats, upgraded suspension for rough tracks, extra legroom, and optimal camera angles for wildlife photography.",
  },
  {
    q: "Can you arrange pickup from Tissamaharama, Kataragama, Mirissa, or Udawalawe?",
    a: "Yes. We provide free hotel pickup and drop-off in Tissamaharama, Kirinda, Debarawewa, and Yoda Wewa for the Palatupana gate, and pickup from Kataragama for the Katagamuwa gate. We also arrange private A/C car and van transfers for day-trip guests travelling from Mirissa, Weligama, Tangalle, Udawalawe, Ella, and Bentota.",
  },
  {
    q: "Do you offer Yala safari jeep prices for Sri Lankan locals?",
    a: "Yes! Our private 4x4 jeep hire rates (from Rs. 14,000 LKR per jeep for up to 6 passengers) are the same for Sri Lankan and foreign guests, and Sri Lankan citizens pay the discounted local DWC national park entrance ticket fee at the gate upon showing a valid NIC.",
  },
  {
    q: "Can I add breakfast or lunch to my Yala safari package?",
    a: "Yes. You can select our All-Inclusive Meals & Drinks option directly in the booking calculator: Rs. 820 per person on half-day drives (packed safari breakfast + chilled mineral water) or Rs. 2,000 per person on full-day safaris (packed breakfast + traditional Sri Lankan village rice & curry lunch wrapped in banana leaf + fresh fruit dessert + chilled 1L water).",
  },
  {
    q: "How do I book my Yala safari tour?",
    a: "Select your package, vehicle tier, date, and guest count in our booking form and tap 'Book Package via WhatsApp'. Your complete itinerary and itemized price quote are sent straight to our Tissamaharama reservation team for fast confirmation with no upfront booking fee required to enquire.",
  },
];
