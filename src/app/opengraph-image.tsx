import { ImageResponse } from "next/og";

export const alt = "KNN Travels: every journey, a story";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#f6f7fb",
          color: "#141b3d",
          fontFamily: "sans-serif",
        }}
      >
        <svg width="140" height="140" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="32" fill="#1b2556" />
          <path
            d="M15 47 C 21 33, 33 47, 37 34 S 42 24, 44 22"
            fill="none"
            stroke="#c9a54c"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeDasharray="0.1 5.2"
          />
          <circle cx="15" cy="47" r="3.2" fill="#c9a54c" />
          <path d="M46 9 L48.6 16.4 L56 19 L48.6 21.6 L46 29 L43.4 21.6 L36 19 L43.4 16.4 Z" fill="#ddbd6b" />
        </svg>
        <div style={{ display: "flex", marginTop: 48, fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>
          KNN&nbsp;<span style={{ color: "#a8842a" }}>Travels</span>
        </div>
        <div style={{ marginTop: 16, fontSize: 44, color: "#4a5170" }}>
          Every journey, a story. Every story, a lifetime.
        </div>
      </div>
    ),
    size,
  );
}
