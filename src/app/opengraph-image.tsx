import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background:
          "radial-gradient(circle at 50% 0%, #0f3d2c 0%, #0a0f0d 65%)",
        color: "#fff",
      }}
    >
      <div
        style={{
          fontSize: 26,
          color: "#d4af37",
          letterSpacing: 6,
          textTransform: "uppercase",
        }}
      >
        {siteConfig.role}
      </div>
      <div
        style={{
          fontSize: 68,
          fontWeight: 700,
          marginTop: 24,
          lineHeight: 1.1,
        }}
      >
        Anúncios com estratégia para atrair clientes de verdade
      </div>
      <div
        style={{ fontSize: 30, color: "#9fb0a8", marginTop: 32 }}
      >{`Meta Ads · Google Ads · ${siteConfig.name}`}</div>
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 10,
          background: "linear-gradient(90deg,#10b981,#d4af37)",
        }}
      />
    </div>,
    size,
  );
}
