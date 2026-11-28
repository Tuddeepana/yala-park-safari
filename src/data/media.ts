import hero from "@/assets/hero-leopard.jpg";
import yalaSafariToursHero from "@/assets/yala-safari-tours-wildlife-sri-lanka.webp";
import halfDayPrivateYalaSafari from "@/assets/half-day-private-yala-safari-tour-sri-lanka.webp";
import sharedYalaSafariJeepTour from "@/assets/shared-yala-safari-jeep-tour-sri-lanka.webp";
import elephants from "@/assets/elephants.jpg";
import peacock from "@/assets/peacock.jpg";
import jeepSetting from "@/assets/jeep-setting.jpg";
import jeepSeating from "@/assets/jeep-seating.jpg";
import openViewing from "@/assets/open-viewing.jpg";
import slothBear from "@/assets/sloth-bear.jpg";
import yalaSafariJeepTourFleet from "@/assets/yala-safari-jeep-tour-operator-sri-lanka.webp";
import yalaSafariJeepExterior from "@/assets/yala-safari-4x4-luxury-jeep-exterior-sri-lanka.webp";
import yalaSafariOpenViewingArea from "@/assets/yala-safari-jeep-360-open-viewing-area-elephant-tour.webp";
import yalaSafariJeepOnTheTrail from "@/assets/yala-national-park-4x4-safari-jeep-on-the-trail.webp";

/** Replace images here. `sample: true` marks placeholder photos (labelled in demo, hidden in production for guest photos). */
export const media = {
  logo: { src: "/yala_park_safari.png", alt: "Yala Park Safari logo" },
  hero: {
    src: yalaSafariToursHero,
    alt: "Yala safari tours – herd of wild Sri Lankan spotted deer grazing in lush Yala National Park forest",
    title: "Yala Safari Tours in Yala National Park, Sri Lanka – Private & Shared Wildlife Jeep Safaris",
    width: 1280,
    height: 853,
  },
  halfDaySafari: {
    src: halfDayPrivateYalaSafari,
    alt: "Half-day private Yala safari tour – wild Sri Lankan crested hawk-eagle perched in Yala National Park foliage",
    title: "Half-Day Private Yala Safari Tour (5-Hour & 7-Hour 4x4 Jeep Drives) – Yala National Park, Sri Lanka",
    width: 1280,
    height: 765,
  },
  sharedSafari: {
    src: sharedYalaSafariJeepTour,
    alt: "Shared Yala safari jeep tour – troop of wild Sri Lankan tufted gray langur monkeys with baby in Yala National Park",
    title: "Shared Yala Safari Tour in Sri Lanka – Budget-Friendly Group 4x4 Jeep Safari in Yala National Park",
    width: 1280,
    height: 853,
  },
  elephants: { src: elephants, alt: "Sri Lankan elephants grazing beside a lagoon in Yala at dusk" },
  peacock: { src: peacock, alt: "Peacock displaying its feathers on a Yala safari track" },
  about: {
    src: yalaSafariJeepTourFleet,
    alt: "Fleet of private and shared 4x4 open-top Yala safari tour jeeps lined up near Yala National Park entrance in Sri Lanka",
    title: "Yala Park Safari – Independent Yala National Park Safari Tour & 4x4 Jeep Operator in Sri Lanka",
    width: 944,
    height: 619,
  },
};

export const jeepPhotos = [
  {
    src: yalaSafariJeepExterior,
    alt: "Yala safari 4x4 luxury Toyota Hilux open-top jeep exterior with elevated canopy roof and off-road tires in Sri Lanka",
    title: "Yala Safari 4x4 Luxury Jeep Exterior – Private & Shared Yala National Park Safari Tours",
    caption: "Jeep exterior",
    width: 960,
    height: 1280,
    sample: false,
  },
  {
    src: jeepSeating,
    alt: "Raised padded passenger seats inside an open safari jeep",
    title: "Yala Safari Jeep Passenger Seating – Elevated Cushioned Seats for Wildlife Viewing",
    caption: "Passenger seating",
    width: 1200,
    height: 912,
    sample: true,
  },
  {
    src: yalaSafariOpenViewingArea,
    alt: "Yala safari jeep 360-degree open viewing area with cushioned leather seats and wild Sri Lankan elephant in Yala National Park",
    title: "360° Open Viewing Area Inside Our Yala Safari Jeep with Wild Sri Lankan Elephant Sighting",
    caption: "Open viewing area",
    width: 960,
    height: 1280,
    sample: false,
  },
  {
    src: yalaSafariJeepOnTheTrail,
    alt: "Customized black 4x4 Yala safari tour jeep driving on a forest dirt trail in Yala National Park, Sri Lanka",
    title: "On the Trail in Yala National Park – 4x4 Open-Top Safari Jeep Tour in Sri Lanka",
    caption: "On the trail in Yala",
    width: 1200,
    height: 1600,
    sample: false,
  },
];

export const jeepFeatures = [
  "Luxury & Super Luxury options",
  "Open-sided 360° viewing",
  "Raised tiered seating",
  "Canvas sun roof & USB charging",
];

export const guestPhotos = [
  { src: openViewing, alt: "Travellers watching elephants from a jeep", sample: true },
  { src: hero, alt: "Leopard on a rock at sunset", sample: true },
  { src: slothBear, alt: "Sloth bear walking through dry scrub", sample: true },
  { src: elephants, alt: "Elephants near a lagoon", sample: true },
  { src: peacock, alt: "Peacock on a safari track", sample: true },
  { src: jeepSetting, alt: "Jeep on a red dirt track", sample: true },
];
