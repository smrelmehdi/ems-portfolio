import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const serif = await readFile(join(process.cwd(), "assets/InstrumentSerif-Italic.ttf"));
  return new ImageResponse(
    (
      <div style={{ width: 180, height: 180, display: "flex", alignItems: "center", justifyContent: "center", background: "#1D1D1F", borderRadius: 0 }}>
        <span style={{ display: "flex", color: "#F5F5F7", fontFamily: "Serif", fontSize: 150, lineHeight: 1, marginTop: -10, marginLeft: -4 }}>
          M<span style={{ color: "#BF4800" }}>.</span>
        </span>
      </div>
    ),
    { ...size, fonts: [{ name: "Serif", data: serif, style: "italic", weight: 400 }] }
  );
}
