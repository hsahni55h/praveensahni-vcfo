import { ImageResponse } from "next/og";
import { siteConfig } from "@content/site";

export const alt = `${siteConfig.name}, ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Shared preview card for links posted on WhatsApp, LinkedIn and other sites. */
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        background: "#0b2545",
        color: "#ffffff",
      }}
    >
      <div style={{ width: 96, height: 6, background: "#d9b45a", marginBottom: 40 }} />
      <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: "-0.02em" }}>
        {siteConfig.name}
      </div>
      <div style={{ fontSize: 36, marginTop: 20, color: "#e8dcc0" }}>{siteConfig.tagline}</div>
    </div>,
    size,
  );
}
