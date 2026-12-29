/**
 * @file icon.tsx
 * @description Generated YP monogram favicon.
 */

import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/constants/site";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 7,
        background: "#0d9488",
        color: "#ffffff",
        fontSize: 15,
        fontWeight: 700,
        fontFamily: "system-ui, sans-serif",
      }}
    >
      {SITE_CONFIG.MONOGRAM}
    </div>,
    size,
  );
}
