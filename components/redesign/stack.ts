export type StackTool = {
  /** Used for screen readers and the tooltip */
  name: string;
  /** Initials shown until a logo file is added */
  mono: string;
  /** Brand colour for the placeholder and the hover glow */
  color: string;
  /** Path to the official logo in /public/stack, e.g. "/stack/meta.svg" */
  logo?: string;
  /** Key tools never get a small size */
  key?: boolean;
  /** Optical size correction: solid/square marks look bigger than thin ones */
  optical?: number;
};

export type PlacedTool = StackTool & { x: number; y: number; size: number; rot: number; depth: number };

// Logo files go in /public/stack with these names. Add `logo: "/stack/<file>"` once a file is there.
export const TOOLS: StackTool[] = [
  // Build
  { name: "Next.js", optical: 0.86, key: true, mono: "N", color: "#111111", logo: "/stack/nextjs.svg" },
  { name: "React", optical: 1.05, key: true, mono: "R", color: "#0EA5C6", logo: "/stack/react.svg" },
  { name: "TypeScript", optical: 0.8, mono: "TS", color: "#3178C6", logo: "/stack/typescript.svg" },
  { name: "Flutter", optical: 1, mono: "Fl", color: "#02569B", logo: "/stack/flutter.svg" },
  { name: "Expo", optical: 0.9, mono: "Ex", color: "#3B3B45", logo: "/stack/expo.svg" },
  { name: "Supabase", optical: 1, key: true, mono: "Sb", color: "#16A34A", logo: "/stack/supabase.svg" },
  { name: "GitHub", optical: 0.9, mono: "Gh", color: "#181717", logo: "/stack/github.svg" },
  { name: "Vercel", optical: 0.88, mono: "V", color: "#111111", logo: "/stack/vercel.svg" },
  // AI
  { name: "Claude", optical: 1.12, key: true, mono: "Cl", color: "#C15F3C", logo: "/stack/claude.svg" },
  // Marketing
  { name: "Meta", optical: 1.08, mono: "M", color: "#0866FF", logo: "/stack/meta.svg" },
  { name: "Google Ads", optical: 1, mono: "G", color: "#EA4335", logo: "/stack/google-ads.svg" },
  { name: "WhatsApp", optical: 0.92, mono: "Wa", color: "#16A34A", logo: "/stack/whatsapp.svg" },
  { name: "Google Analytics", optical: 1, mono: "GA", color: "#E37400", logo: "/stack/google-analytics.svg" },
  // Stores
  { name: "App Store", optical: 1, mono: "A", color: "#0D84FF", logo: "/stack/app-store.svg" },
  { name: "Google Play", optical: 0.95, mono: "▶", color: "#01875F", logo: "/stack/google-play.svg" },
  // Design
  { name: "Figma", optical: 0.95, mono: "Fi", color: "#A259FF", logo: "/stack/figma.svg" },
];

/** Change the seed to reshuffle the whole layout. */
const SEED = 250;

function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Scatters the tools at random (but the same on every load), keeping clear of
 * the headline area, the logo in the top-left corner and the screen edges.
 */
function scatter(tools: StackTool[]): PlacedTool[] {
  const r = rng(SEED);
  const placed: PlacedTool[] = [];
  const inText = (x: number, y: number) => x > 23 && x < 77 && y > 20 && y < 84;
  const inCorner = (x: number, y: number) => x < 16 && y < 14;
  for (const tool of tools) {
    let x = 50, y = 50;
    for (let tries = 0; tries < 400; tries++) {
      x = 5 + r() * 90;
      y = 8 + r() * 84;
      if (inText(x, y) || inCorner(x, y) || (x > 34 && x < 66 && y < 26) || (x > 36 && x < 64 && y > 78)) continue;
      // keep some breathing room between tools (aspect-corrected)
      if (placed.some((p) => Math.hypot((p.x - x) * 1.6, p.y - y) < 17)) continue;
      break;
    }
    const min = tool.key ? 60 : 44;
    const size = Math.round((min + r() * (76 - min)) * (tool.optical ?? 1)); // no link to distance
    placed.push({ ...tool, x, y, size, rot: Math.round(-5 + r() * 10), depth: 0.5 + size / 76 });
  }
  return placed;
}

export const STACK = scatter(TOOLS);

/**
 * Phone layout: fewer, smaller logos, kept in a band above the availability
 * line and a band below the buttons, so they never touch the text.
 */
function scatterPhone(tools: StackTool[]): PlacedTool[] {
  const r = rng(SEED + 7);
  const placed: PlacedTool[] = [];
  const ok = (x: number, y: number) => {
    const top = y > 10 && y < 25 && !(x > 30 && x < 70 && y < 13);
    const bottom = y > 71 && y < 93 && !(x > 34 && x < 66 && y > 82);
    return top || bottom;
  };
  for (const tool of tools) {
    let x = 50, y = 50, found = false;
    for (let tries = 0; tries < 600; tries++) {
      x = 9 + r() * 82;
      y = 10 + r() * 83;
      if (!ok(x, y)) continue;
      // a phone is tall, so one % of width is about half a % of height
      if (placed.some((p) => Math.hypot((p.x - x) * 0.46, p.y - y) < 9.5)) continue;
      found = true;
      break;
    }
    if (!found) continue;
    const min = tool.key ? 38 : 30;
    const size = Math.round((min + r() * (46 - min)) * (tool.optical ?? 1));
    placed.push({ ...tool, x, y, size, rot: Math.round(-5 + r() * 10), depth: 0.5 + size / 46 });
  }
  return placed;
}

export const STACK_PHONE = scatterPhone(TOOLS);
