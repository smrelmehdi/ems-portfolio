export type Service = {
  id: "website" | "leads" | "app" | "growth";
  name: string;
  line: string;
  includes: string[];
  /** "From" price in AED. Leave null until you decide: the price line is hidden. */
  priceFrom: number | null;
};

export const SERVICES: Service[] = [
  {
    id: "website",
    name: "Website",
    line: "Built to turn visitors into enquiries.",
    includes: ["Design + development", "Enquiry and WhatsApp on every page", "SEO-ready, fast"],
    priceFrom: null,
  },
  {
    id: "leads",
    name: "Lead system",
    line: "Every lead in one place, answered fast.",
    includes: ["CRM with auto routing", "WhatsApp + email automation", "Agent or team app"],
    priceFrom: null,
  },
  {
    id: "app",
    name: "Mobile app",
    line: "iOS and Android, from idea to the stores.",
    includes: ["Product + UX design", "React Native build", "App Store + Google Play launch"],
    priceFrom: null,
  },
  {
    id: "growth",
    name: "Growth",
    line: "Traffic that turns into customers.",
    includes: ["Meta + Google Ads", "Tracking and analytics", "Monthly results report"],
    priceFrom: null,
  },
];

/** Selection is handed to the contact form through sessionStorage under this key. */
export const SELECTION_KEY = "smehdi-services";

/** Fired on window when a service is picked elsewhere on the page. */
export const SELECTION_EVENT = "smehdi:services";

/** Remember the chosen services and tell the contact form right away. */
export function pickServices(ids: Service["id"][]) {
  try {
    sessionStorage.setItem(SELECTION_KEY, JSON.stringify(ids));
  } catch {
    /* storage may be unavailable */
  }
  window.dispatchEvent(new CustomEvent(SELECTION_EVENT, { detail: ids }));
}
