/**
 * @file sitemap.ts
 * @description Dynamic XML sitemap covering all static routes and project case studies.
 */

import type { MetadataRoute } from "next";
import { PROJECTS_CATALOG } from "@/constants/projects";
import { buildProjectRoute, PortfolioRoute } from "@/constants/routes";
import { getSiteUrl } from "@/constants/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  const staticRoutes = [
    { path: PortfolioRoute.HOME, priority: 1.0 },
    { path: PortfolioRoute.PROJECTS, priority: 0.9 },
    { path: PortfolioRoute.ARCHITECTURE, priority: 0.9 },
    { path: PortfolioRoute.ABOUT, priority: 0.8 },
    { path: PortfolioRoute.CONTACT, priority: 0.7 },
  ].map((entry) => ({
    url: `${siteUrl}${entry.path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: entry.priority,
  }));

  const projectRoutes = PROJECTS_CATALOG.map((project) => ({
    url: `${siteUrl}${buildProjectRoute(project.slug)}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...projectRoutes];
}
