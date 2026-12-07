import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getSite } from "@/lib/content";

export const alt = "growX: white-label fulfillment for HighLevel agencies";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [site, logo] = await Promise.all([
    getSite(),
    readFile(join(process.cwd(), "public/assets/growX-logo.svg"), "base64"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "#03101d",
          color: "#ffffff",
        }}
      >
        <img src={`data:image/svg+xml;base64,${logo}`} width={441} height={104} alt="" />
        <div style={{ display: "flex", marginTop: 56, fontSize: 64, fontWeight: 700, lineHeight: 1.1 }}>
          You close it. We ship it!
        </div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 32, color: "#aab4c0", maxWidth: 900 }}>
          {`${site.tagline} White-label fulfillment for HighLevel agencies.`}
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 12, background: "#37ca37" }} />
      </div>
    ),
    size,
  );
}
