import deer480 from "@/assets/deer-480.webp";
import deer800 from "@/assets/deer-800.webp";
import eagle480 from "@/assets/eagle-480.webp";
import langurs480 from "@/assets/langurs-480.webp";
import langurs800 from "@/assets/langurs-800.webp";
import fleet480 from "@/assets/fleet-480.webp";
import exterior480 from "@/assets/exterior-480.webp";
import view480 from "@/assets/view-480.webp";
import trail480 from "@/assets/trail-480.webp";
import trail800 from "@/assets/trail-800.webp";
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

export const jeepPhotos = [
  {
    src: yalaSafariJeepExterior,
    srcSet: `${exterior480} 480w, ${yalaSafariJeepExterior} 960w`,
    alt: "Safari jeep with a raised canopy",
    title: "Jeep exterior",
    caption: "Jeep exterior",
    width: 960,
    height: 1280,
    sample: false,
  },
  {
    src: jeepSeating,
    alt: "Raised padded passenger seats inside an open safari jeep",
    title: "Passenger seating",
    caption: "Passenger seating",
    width: 1200,
    height: 912,
    sample: true,
  },
  {
    src: yalaSafariOpenViewingArea,
    srcSet: `${view480} 480w, ${yalaSafariOpenViewingArea} 960w`,
    alt: "View of an elephant from the open passenger seats",
    title: "Open viewing area",
    caption: "Open viewing area",
    width: 960,
    height: 1280,
    sample: false,
  },
  {
    src: yalaSafariJeepOnTheTrail,
    srcSet: `${trail480} 480w, ${trail800} 800w, ${yalaSafariJeepOnTheTrail} 1200w`,
    alt: "Black safari jeep on a forest track in Yala",
    title: "On the trail in Yala",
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
