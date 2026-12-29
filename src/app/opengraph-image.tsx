/**
 * @file opengraph-image.tsx
 * @description Dynamic social preview image generated on demand via Next.js ImageResponse.
 */

import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/constants/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px",
        background: "#080c10",
        color: "#f1f5f9",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          fontSize: 28,
          color: "#14b8a6",
        }}
      >
        <span
          style={{
            width: 52,
            height: 52,
            borderRadius: 12,
            border: "2px solid #14b8a6",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 700,
          }}
        >
          {SITE_CONFIG.MONOGRAM}
        </span>
        <span>{SITE_CONFIG.ECOSYSTEM_NAME}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        <div style={{ fontSize: 68, fontWeight: 700, letterSpacing: "-0.03em" }}>
          {SITE_CONFIG.NAME}
        </div>
        <div style={{ fontSize: 34, color: "#14b8a6" }}>{SITE_CONFIG.ROLE_PRIMARY}</div>
      </div>

      <div style={{ display: "flex", fontSize: 22, color: "#8b9bb0" }}>
        {`Full-stack platforms · Distributed systems · AI infrastructure · ${SITE_CONFIG.EMAIL}`}
      </div>
    </div>,
    size,
  );
}
