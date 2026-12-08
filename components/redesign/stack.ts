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
};

export type PlacedTool = StackTool & { x: number; y: number; size: number; rot: number; depth: number };

// Logo files go in /public/stack with these names. Add `logo: "/stack/<file>"` once a file is there.
export const TOOLS: StackTool[] = [
  // Build
  { name: "Next.js", key: true, mono: "N", color: "#111111", logo: "/stack/nextjs.svg" },
  { name: "React", key: true, mono: "R", color: "#0EA5C6", logo: "/stack/react.svg" },
  { name: "TypeScript", mono: "TS", color: "#3178C6", logo: "/stack/typescript.svg" },
  { name: "Flutter", mono: "Fl", color: "#02569B", logo: "/stack/flutter.svg" },
  { name: "Expo", mono: "Ex", color: "#3B3B45", logo: "/stack/expo.svg" },
  { name: "Supabase", key: true, mono: "Sb", color: "#16A34A", logo: "/stack/supabase.svg" },
  { name: "GitHub", mono: "Gh", color: "#181717", logo: "/stack/github.svg" },
  { name: "Vercel", mono: "V", color: "#111111", logo: "/stack/vercel.svg" },
  // AI
  { name: "Claude", key: true, mono: "Cl", color: "#C15F3C", logo: "/stack/claude.svg" },
  // Marketing
  { name: "Meta", mono: "M", color: "#0866FF", logo: "/stack/meta.svg" },
  { name: "Google Ads", mono: "G", color: "#EA4335", logo: "/stack/google-ads.svg" },
  { name: "WhatsApp", mono: "Wa", color: "#16A34A", logo: "/stack/whatsapp.svg" },
  { name: "Google Analytics", mono: "GA", color: "#E37400", logo: "/stack/google-analytics.svg" },
  // Stores
  { name: "App Store", mono: "A", color: "#0D84FF", logo: "/stack/app-store.svg" },
  { name: "Google Play", mono: "▶", color: "#01875F", logo: "/stack/google-play.svg" },
  // Design
  { name: "Figma", mono: "Fi", color: "#A259FF", logo: "/stack/figma.svg" },
];

/** Change the seed to reshuffle the whole layout. */
const SEED = 245;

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
  const inText = (x: number, y: number) => x > 27 && x < 73 && y > 24 && y < 80;
  const inCorner = (x: number, y: number) => x < 16 && y < 14;
  for (const tool of tools) {
    let x = 50, y = 50;
    for (let tries = 0; tries < 400; tries++) {
      x = 5 + r() * 90;
      y = 8 + r() * 84;
      if (inText(x, y) || inCorner(x, y) || (x > 36 && x < 64 && y > 78)) continue;
      // keep some breathing room between tools (aspect-corrected)
      if (placed.some((p) => Math.hypot((p.x - x) * 1.6, p.y - y) < 17)) continue;
      break;
    }
    const min = tool.key ? 64 : 36;
    const size = Math.round(min + r() * (96 - min)); // no link to distance
    placed.push({ ...tool, x, y, size, rot: Math.round(-5 + r() * 10), depth: 0.5 + size / 96 });
  }
  return placed;
}

export const STACK = scatter(TOOLS);
