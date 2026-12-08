export type Service = {
  id: "website" | "leads" | "app" | "growth";
  name: string;
  line: string;
  includes: string[];
  /** "From" price in AED. Leave null until you decide: the price line is hidden. */
  priceFrom: number | null;
  /** Position of its node on the diagram (viewBox 600 × 420) */
  node: { x: number; y: number };
};

export const SERVICES: Service[] = [
  {
    id: "website",
    name: "Website",
    line: "Built to turn visitors into enquiries.",
    includes: ["Design + development", "Enquiry and WhatsApp on every page", "SEO-ready, fast"],
    priceFrom: null,
    node: { x: 110, y: 80 },
  },
  {
    id: "leads",
    name: "Lead system",
    line: "Every lead in one place, answered fast.",
    includes: ["CRM with auto routing", "WhatsApp + email automation", "Agent or team app"],
    priceFrom: null,
    node: { x: 490, y: 80 },
  },
  {
    id: "app",
    name: "Mobile app",
    line: "iOS and Android, from idea to the stores.",
    includes: ["Product + UX design", "React Native build", "App Store + Google Play launch"],
    priceFrom: null,
    node: { x: 110, y: 340 },
  },
  {
    id: "growth",
    name: "Growth",
    line: "Traffic that turns into customers.",
    includes: ["Meta + Google Ads", "Tracking and analytics", "Monthly results report"],
    priceFrom: null,
    node: { x: 490, y: 340 },
  },
];

/** Selection is handed to the contact form through sessionStorage under this key. */
export const SELECTION_KEY = "smehdi-services";
