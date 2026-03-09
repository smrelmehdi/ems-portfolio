import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 50%, #6366f1 100%)",
          borderRadius: 6,
        }}
      >
        <span
          style={{
            color: "white",
            fontWeight: 900,
            fontSize: 12,
            fontFamily: "sans-serif",
            letterSpacing: "-0.5px",
          }}
        >
          EMS
        </span>
      </div>
    ),
    { ...size }
  );
}
