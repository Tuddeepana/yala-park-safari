/**
 * Brand, domain, contact and mode settings.
 * Leave a value as "" when it is not known yet — unset contact links are hidden
 * in production and shown as placeholders in demo mode.
 */
export const siteConfig = {
  name: "Yala Park Safari",
  domain: "https://www.yalaparksafari.com",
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
    locality: "",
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
  /**
   * Google Tag Manager & Google Analytics 4 IDs.
   * GTM container ID starts with "GTM-"; GA4 Measurement ID starts with "G-".
   * Disabled automatically when `demoMode` is true.
   */
  analytics: {
    gtmId: "",
    gaMeasurementId: "G-CFHC3Z6D2Z",
  },
  /**
   * Exchange rates used to show approximate USD / EUR next to LKR prices.
   * TODO(owner): set the current rate and the date you checked it. 0 = hidden.
   */
  fx: {
    lkrPerUsd: 0,
    lkrPerEur: 0,
    /** ISO date the rates were checked, e.g. "2026-12-19" */
    checked: "",
  },
  /**
   * Official DWC Yala park entry fees per person, shown on the price page.
   * TODO(owner): copy the current tariff from the DWC ticket office. Empty rows = table hidden.
   * Example row: { visitor: "Foreign adult", fee: "USD 00 + taxes" }
   */
  parkEntry: {
    rows: [] as { visitor: string; fee: string }[],
    /** ISO date the tariff was checked */
    checked: "",
    note: "Fees are set by the Department of Wildlife Conservation and paid at the gate. Taxes and vehicle charges can be added.",
  },
};

export const isValidWhatsapp = (n: string) => /^\d{8,15}$/.test(n);
export const whatsappReady = () => isValidWhatsapp(siteConfig.whatsappNumber);
export const whatsappUrl = (text: string) =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;
