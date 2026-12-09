import { ImageResponse } from "next/og";

export const alt =
  "Jainkarn Pitakkaittikool — Software Engineer and Frontend Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 76,
        color: "#fafafa",
        background: "#101113",
        border: "12px solid #303036",
        fontFamily: "Arial",
      }}
    >
      <div style={{ display: "flex", fontSize: 30, fontWeight: 700 }}>
        <span style={{ color: "#86efac" }}>JP.</span>&nbsp; jainkarn.dev
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            color: "#86efac",
            fontSize: 24,
            marginBottom: 22,
          }}
        >
          Available for new opportunities
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 72,
            lineHeight: 1,
            fontWeight: 800,
            letterSpacing: -3,
          }}
        >
          Jainkarn Pitakkaittikool
        </div>
        <div
          style={{
            display: "flex",
            color: "#a1a1aa",
            fontSize: 34,
            marginTop: 20,
          }}
        >
          Software Engineer &amp; Frontend Developer · Melbourne
        </div>
      </div>
    </div>,
    size,
  );
}
