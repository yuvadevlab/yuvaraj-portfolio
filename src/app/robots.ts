/**
 * @file robots.ts
 * @description Search crawler rules pointing to sitemap.xml.
 */

import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/constants/site";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
