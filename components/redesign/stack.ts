export type StackTool = {
  /** Used for screen readers and the tooltip */
  name: string;
  /** Initials shown until a logo file is added */
  mono: string;
  /** Brand colour for the placeholder and the hover glow */
  color: string;
  /** Path to the official logo in /public/stack, e.g. "/stack/meta.svg" */
  logo?: string;
};

export type PlacedTool = StackTool & { x: number; y: number; size: number; rot: number; depth: number };

export const TOOLS: StackTool[] = [
  { name: "Meta Ads", mono: "M", color: "#0866FF" },
  { name: "TikTok Ads", mono: "Tk", color: "#111111" },
  { name: "Google Ads", mono: "G", color: "#EA4335" },
  { name: "Instagram", mono: "Ig", color: "#D62976" },
  { name: "WhatsApp", mono: "Wa", color: "#16A34A" },
  { name: "Snapchat", mono: "Sc", color: "#E6C200" },
  { name: "Google Analytics", mono: "GA", color: "#E37400" },
  { name: "Next.js", mono: "N", color: "#111111" },
  { name: "React", mono: "R", color: "#0EA5C6" },
  { name: "Supabase", mono: "Sb", color: "#16A34A" },
  { name: "Expo", mono: "Ex", color: "#3B3B45" },
  { name: "Claude", mono: "Cl", color: "#C15F3C" },
  { name: "Vercel", mono: "V", color: "#111111" },
  { name: "Figma", mono: "Fi", color: "#A259FF" },
];

/** Change the seed to reshuffle the whole layout. */
const SEED = 7;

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
      if (inText(x, y) || inCorner(x, y) || (x > 40 && x < 60 && y > 84)) continue;
      // keep some breathing room between tools (aspect-corrected)
      if (placed.some((p) => Math.hypot((p.x - x) * 1.6, p.y - y) < 17)) continue;
      break;
    }
    const size = Math.round(34 + r() * 62); // 34–96 px, no link to distance
    placed.push({ ...tool, x, y, size, rot: Math.round(-14 + r() * 28), depth: 0.5 + size / 96 });
  }
  return placed;
}

export const STACK = scatter(TOOLS);
