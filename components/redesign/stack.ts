export type StackItem = {
  /** Shown to screen readers and as a tooltip */
  name: string;
  /** Initials shown until a logo file is added */
  mono: string;
  /** Brand colour used for the tile and the hover glow */
  color: string;
  /** Position in % of the hero */
  x: number;
  y: number;
  /** Depth: bigger = closer, moves more */
  depth: number;
  /** Optional path to an official logo in /public/stack */
  logo?: string;
};

// Marketing tools on the left, build tools on the right.
export const STACK: StackItem[] = [
  { name: "Meta Ads", mono: "M", color: "#0866FF", x: 10, y: 22, depth: 1.15 },
  { name: "TikTok Ads", mono: "Tk", color: "#111111", x: 24, y: 14, depth: 0.9 },
  { name: "Google Ads", mono: "G", color: "#EA4335", x: 6, y: 50, depth: 1 },
  { name: "Instagram", mono: "Ig", color: "#D62976", x: 20, y: 42, depth: 0.8 },
  { name: "WhatsApp", mono: "Wa", color: "#16A34A", x: 12, y: 78, depth: 1.05 },
  { name: "Snapchat", mono: "Sc", color: "#E6C200", x: 26, y: 68, depth: 0.75 },
  { name: "Google Analytics", mono: "GA", color: "#E37400", x: 28, y: 88, depth: 0.85 },
  { name: "Next.js", mono: "N", color: "#111111", x: 76, y: 14, depth: 0.9 },
  { name: "React", mono: "R", color: "#0EA5C6", x: 90, y: 24, depth: 1.15 },
  { name: "Supabase", mono: "Sb", color: "#16A34A", x: 80, y: 42, depth: 0.8 },
  { name: "Expo", mono: "Ex", color: "#3B3B45", x: 94, y: 52, depth: 1 },
  { name: "Claude", mono: "Cl", color: "#C15F3C", x: 88, y: 78, depth: 1.1 },
  { name: "Vercel", mono: "V", color: "#111111", x: 74, y: 68, depth: 0.75 },
  { name: "Figma", mono: "Fi", color: "#A259FF", x: 72, y: 88, depth: 0.85 },
];
