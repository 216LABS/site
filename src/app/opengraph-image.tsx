import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Share card in the brand kit. Images have no theme, so the paper colors are literal.
export const alt = "216LABS. We build our own products. Lakewood, Ohio.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const barlow = await readFile(join(process.cwd(), "src/app/fonts/BarlowCondensed-ExtraBold.ttf"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ece5db",
          color: "#22160e",
          padding: "56px 72px",
          fontFamily: "Barlow",
          textTransform: "uppercase",
        }}
      >
        <div style={{ display: "flex", fontSize: 64, lineHeight: 1, borderBottom: "4px solid #22160e", paddingBottom: 24 }}>
          <span style={{ background: "#e5560b", color: "#17100b", padding: "0 10px" }}>216</span>
          <span style={{ paddingLeft: 8 }}>LABS</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 144, lineHeight: 1, whiteSpace: "nowrap" }}>
          <span style={{ display: "flex" }}>
            We build
            <span style={{ background: "#e5560b", color: "#17100b", padding: "0 16px", marginLeft: 28 }}>our own</span>
          </span>
          <span>products.</span>
        </div>
        <div style={{ display: "flex", fontSize: 36, color: "#5c4a3c" }}>Lakewood, Ohio</div>
      </div>
    ),
    { ...size, fonts: [{ name: "Barlow", data: barlow, weight: 800, style: "normal" }] },
  );
}
