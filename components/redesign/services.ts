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
    line: "A site that brings you customers, not just visitors.",
    includes: ["Designed to make people contact you", "WhatsApp and enquiry buttons on every page", "Fast, and easy to find on Google"],
    priceFrom: null,
  },
  {
    id: "leads",
    name: "Lead system",
    line: "No lead waits. No lead gets lost.",
    includes: ["Leads from ads, WhatsApp, calls and email in one CRM", "Sent to the right agent in seconds", "Automatic follow-ups by WhatsApp and email"],
    priceFrom: null,
  },
  {
    id: "app",
    name: "Mobile app",
    line: "Your app, live on the App Store and Google Play.",
    includes: ["Simple, clean design people enjoy using", "One build for iPhone and Android", "Published to both stores for you"],
    priceFrom: null,
  },
  {
    id: "growth",
    name: "Growth",
    line: "More customers from every dirham you spend.",
    includes: ["Meta and Google ads aimed at real buyers", "Tracking that shows what brings sales", "A clear report every month"],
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
