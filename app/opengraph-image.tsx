import { ImageResponse } from "next/og";

export const alt = "City Computer Nabinagar - Computer & Electronics Store";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 48,
          background: "#1E3A8A",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontFamily: "sans-serif",
          padding: "40px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
          <span style={{ fontSize: 64, fontWeight: 900, letterSpacing: 2 }}>
            CITY COMPUTER
          </span>
          <span
            style={{
              fontSize: 64,
              fontWeight: 900,
              color: "#F97316",
              letterSpacing: 2,
            }}
          >
            NABINAGAR
          </span>
        </div>
        <div
          style={{
            fontSize: 28,
            color: "#dbeafe",
            textAlign: "center",
            maxWidth: 800,
            lineHeight: 1.4,
          }}
        >
          Leading Computer, Laptop & Electronics Retail & Online Shop
        </div>
        <div
          style={{
            marginTop: 40,
            display: "flex",
            gap: 16,
            fontSize: 20,
            color: "#bfdbfe",
          }}
        >
          <span>PC Builder</span>
          <span>•</span>
          <span>High Performance Components</span>
          <span>•</span>
          <span>Official Warranty</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
