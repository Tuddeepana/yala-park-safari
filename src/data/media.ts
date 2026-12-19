import deer480 from "@/assets/deer-480.webp";
import deer800 from "@/assets/deer-800.webp";
import eagle480 from "@/assets/eagle-480.webp";
import langurs480 from "@/assets/langurs-480.webp";
import langurs800 from "@/assets/langurs-800.webp";
import fleet480 from "@/assets/fleet-480.webp";
import luxuryJeep from "@/assets/luxury-safari-jeep-yala-sri-lanka.webp";
import luxuryJeep480 from "@/assets/luxury-safari-jeep-yala-sri-lanka-480.webp";
import superLuxuryJeep from "@/assets/super-luxury-safari-jeep-toyota-hilux-yala.webp";
import superLuxuryJeep480 from "@/assets/super-luxury-safari-jeep-toyota-hilux-yala-480.webp";
import hero from "@/assets/hero-leopard.jpg";
import yalaSafariToursHero from "@/assets/yala-safari-tours-wildlife-sri-lanka.webp";
import halfDayPrivateYalaSafari from "@/assets/half-day-private-yala-safari-tour-sri-lanka.webp";
import sharedYalaSafariJeepTour from "@/assets/shared-yala-safari-jeep-tour-sri-lanka.webp";
import elephants from "@/assets/elephants.jpg";
import peacock from "@/assets/peacock.jpg";
import jeepSetting from "@/assets/jeep-setting.jpg";
import openViewing from "@/assets/open-viewing.jpg";
import slothBear from "@/assets/sloth-bear.jpg";
import yalaSafariJeepTourFleet from "@/assets/yala-safari-jeep-tour-operator-sri-lanka.webp";
import guestsAtEntrance from "@/assets/yala-safari-guests-at-yala-national-park-entrance.webp";
import guestsAtEntrance480 from "@/assets/yala-safari-guests-at-yala-national-park-entrance-480.webp";
import guestsAtEntrance800 from "@/assets/yala-safari-guests-at-yala-national-park-entrance-800.webp";

/** Replace images here. `sample: true` marks placeholder photos (labelled in demo, hidden in production for guest photos). */
export const media = {
  logo: { src: "/yala_park_safari.png", alt: "Yala Park Safari logo" },
  /** Real guests (not a stock photo) at the Yala National Park entrance before a private half-day safari. */
  guestsAtEntrance: {
    src: guestsAtEntrance,
    srcSet: `${guestsAtEntrance480} 480w, ${guestsAtEntrance800} 800w, ${guestsAtEntrance} 1187w`,
    alt: "Yala Park Safari guests holding a welcome sign beside their safari jeep at the Yala National Park entrance, Sri Lanka",
    title: "Our guests at the Yala National Park entrance",
    width: 1187,
    height: 810,
  },
  hero: {
    src: yalaSafariToursHero,
    srcSet: `${deer480} 480w, ${deer800} 800w, ${yalaSafariToursHero} 1280w`,
    alt: "Spotted deer grazing in Yala National Park",
    title: "Spotted deer in Yala",
    width: 1280,
    height: 853,
  },
  halfDaySafari: {
    src: halfDayPrivateYalaSafari,
    srcSet: `${eagle480} 480w, ${halfDayPrivateYalaSafari} 1280w`,
    alt: "Crested hawk-eagle perched among the leaves",
    title: "Crested hawk-eagle",
    width: 1280,
    height: 765,
  },
  sharedSafari: {
    src: sharedYalaSafariJeepTour,
    srcSet: `${langurs480} 480w, ${langurs800} 800w, ${sharedYalaSafariJeepTour} 1280w`,
    alt: "Grey langurs with an infant in Yala",
    title: "Grey langurs",
    width: 1280,
    height: 853,
  },
  elephants: {
    src: elephants,
    alt: "Sri Lankan elephants grazing beside a lagoon in Yala at dusk",
  },
  peacock: { src: peacock, alt: "Peacock displaying its feathers on a Yala safari track" },
  about: {
    src: yalaSafariJeepTourFleet,
    srcSet: `${fleet480} 480w, ${yalaSafariJeepTourFleet} 944w`,
    alt: "Open safari jeeps lined up near the park",
    title: "Our safari jeeps",
    width: 944,
    height: 619,
  },
};

/**
 * Real photos of our two private jeep types, so guests can see what they are booking.
 * Shown on the homepage jeep section, the booking form and the tours page.
 */
export const jeepTypes = [
  {
    id: "luxury" as const,
    model: "Mahindra 4x4 open safari jeep",
    image: {
      src: luxuryJeep,
      srcSet: `${luxuryJeep480} 480w, ${luxuryJeep} 960w`,
      thumb: luxuryJeep480,
      alt: "Luxury Safari Jeep: black Mahindra 4x4 with an open-sided safari cabin and sun roof, used for Yala safaris",
      title: "Luxury Safari Jeep",
      width: 960,
      height: 800,
    },
    features: [
      "Open sides for 360° wildlife viewing",
      "Raised padded seats behind the cab",
      "Hard sun roof for shade",
    ],
  },
  {
    id: "super-luxury" as const,
    model: "Toyota Hilux 4x4 safari jeep",
    image: {
      src: superLuxuryJeep,
      srcSet: `${superLuxuryJeep480} 480w, ${superLuxuryJeep} 960w`,
      thumb: superLuxuryJeep480,
      alt: "Super Luxury Safari Jeep: grey Toyota Hilux 4x4 with snorkel, open safari cabin and canopy, used for Yala safaris",
      title: "Super Luxury Safari Jeep",
      width: 960,
      height: 800,
    },
    features: [
      "Toyota Hilux with off-road tyres and snorkel",
      "High-back cushioned seats and extra legroom",
      "Smoother ride on rocky tracks",
    ],
  },
];

export const guestPhotos = [
  { src: openViewing, alt: "Travellers watching elephants from a jeep", sample: true },
  { src: hero, alt: "Leopard on a rock at sunset", sample: true },
  { src: slothBear, alt: "Sloth bear walking through dry scrub", sample: true },
  { src: elephants, alt: "Elephants near a lagoon", sample: true },
  { src: peacock, alt: "Peacock on a safari track", sample: true },
  { src: jeepSetting, alt: "Jeep on a red dirt track", sample: true },
];
