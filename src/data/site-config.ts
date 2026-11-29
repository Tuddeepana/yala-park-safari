/**
 * Brand, domain, contact and mode settings.
 * Leave a value as "" when it is not known yet — unset contact links are hidden
 * in production and shown as placeholders in demo mode.
 */
export const siteConfig = {
  name: "Yala Park Safari",
  domain: "https://yalaparksafari.com",
  /** true = sample content is shown and labelled, and the page is noindex. */
  demoMode: false,
  /** International format, digits only, e.g. "94771234567". Empty = preview modal. */
  whatsappNumber: "94728650459",
  phone: "",
  email: "",
  location: "Yala National Park area, Sri Lanka",
  /**
   * Business address for structured data and Google Business Profile.
   * TODO(owner): confirm the real base town and fill street / postal code.
   */
  address: {
    street: "",
    locality: "Tissamaharama",
    region: "Southern Province",
    postalCode: "",
    country: "LK",
  },
  /** Sri Lanka Tourism (SLTDA) registration number, shown in About + footer when set. */
  sltdaLicence: "",
  /** Official social / review profiles (Google Business Profile, TripAdvisor, Facebook, Instagram…). */
  sameAs: [] as string[],
  timezone: "Asia/Colombo",
  currency: "LKR",
};

export const isValidWhatsapp = (n: string) => /^\d{8,15}$/.test(n);
export const whatsappReady = () => isValidWhatsapp(siteConfig.whatsappNumber);
export const whatsappUrl = (text: string) =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;
