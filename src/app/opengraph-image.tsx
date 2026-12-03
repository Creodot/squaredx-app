import { ImageResponse } from "next/og";
import { logoSvg } from "@/lib/logo-svg";

export const alt = "Find the margin. Decide in days. Hold it every season. Squared X";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0b0b0c",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <img
          alt=""
          width={211}
          height={45}
          src={`data:image/svg+xml;base64,${Buffer.from(logoSvg).toString("base64")}`}
        />
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.05, letterSpacing: -2 }}>
          <span>Find the margin.</span>
          <span>Decide in days.</span>
          <span>Hold it every season.</span>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#9a9aa2" }}>
          We tell you which promotions and prices make money across your whole range.
        </div>
      </div>
    ),
    size,
  );
}
