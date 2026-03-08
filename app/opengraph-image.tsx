import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Mehdi — Developer & Digital Marketer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #5B3FE8 0%, #7C3AED 60%, #6D28D9 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Subtle grid overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Top section */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16, position: "relative" }}>
          <div
            style={{
              color: "rgba(255,255,255,0.6)",
              fontSize: 18,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            Developer × Marketer
          </div>

          <div
            style={{
              color: "white",
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.1,
              maxWidth: 860,
            }}
          >
            Building Digital Systems That{" "}
            <span style={{ color: "#FDE047" }}>Drive Real Growth</span>
          </div>
        </div>

        {/* Bottom section */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 32,
              color: "rgba(255,255,255,0.75)",
              fontSize: 20,
            }}
          >
            <span>Web Apps</span>
            <span style={{ color: "rgba(255,255,255,0.3)" }}>·</span>
            <span>CRM Systems</span>
            <span style={{ color: "rgba(255,255,255,0.3)" }}>·</span>
            <span>Lead Generation</span>
            <span style={{ color: "rgba(255,255,255,0.3)" }}>·</span>
            <span>Analytics</span>
          </div>

          <div
            style={{
              color: "#FDE047",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.02em",
            }}
          >
            smehdi.dev
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
