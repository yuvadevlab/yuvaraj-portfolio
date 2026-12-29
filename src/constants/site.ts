/**
 * @file site.ts
 * @description Site identity, canonical URL helpers, storage keys, and theme enums.
 */

/** Supported visual color themes. */
export enum ThemeMode {
  LIGHT = "light",
  DARK = "dark",
}

/** Browser storage keys. */
export enum StorageKey {
  THEME = "yuvaraj-portfolio-theme",
}

/** HTTP header names used by routes and APIs. */
export enum HttpHeaderName {
  CONTENT_TYPE = "Content-Type",
  AUTHORIZATION = "Authorization",
  FORWARDED_FOR = "x-forwarded-for",
  REAL_IP = "x-real-ip",
}

import {
  CAREER_DATES,
  DEPLOY_DEFAULTS,
  PROFILE_IDENTITY,
  PROFILE_LINKS,
} from "@/constants/profile";

/** Compute completed years of experience (Math.floor) from CAREER_DATES. */
export function getExperienceYears(referenceDate: Date = new Date()): number {
  const elapsedMonths =
    (referenceDate.getFullYear() - CAREER_DATES.START_YEAR) * 12 +
    (referenceDate.getMonth() - CAREER_DATES.START_MONTH_INDEX);
  return Math.max(1, Math.floor(elapsedMonths / 12));
}

/** Formatted years of experience label (e.g. "5+"). */
export const EXPERIENCE_YEARS_LABEL = `${getExperienceYears()}+`;

/** Canonical site configuration constants. */
export const SITE_CONFIG = {
  NAME: PROFILE_IDENTITY.NAME,
  MONOGRAM: PROFILE_IDENTITY.MONOGRAM,
  ROLE_PRIMARY: PROFILE_IDENTITY.ROLE_PRIMARY,
  ROLE_TITLES: [
    PROFILE_IDENTITY.ROLE_PRIMARY,
    "Senior Full-Stack & AI Engineer",
    "Senior AI Systems Engineer",
  ],
  EXPERIENCE_YEARS: EXPERIENCE_YEARS_LABEL,
  ECOSYSTEM_NAME: PROFILE_IDENTITY.ECOSYSTEM_NAME,
  EMAIL: PROFILE_LINKS.EMAIL,
  EMAIL_MAILTO: PROFILE_LINKS.EMAIL_MAILTO,
  GITHUB_URL: PROFILE_LINKS.GITHUB_ORG_URL,
  GITHUB_PROFILE_URL: PROFILE_LINKS.GITHUB_PROFILE_URL,
  LINKEDIN_URL: PROFILE_LINKS.LINKEDIN_URL,
  DEFAULT_SITE_URL: DEPLOY_DEFAULTS.SITE_URL,
  DEFAULT_FROM_EMAIL: DEPLOY_DEFAULTS.CONTACT_FROM_EMAIL,
  RESEND_API_URL: DEPLOY_DEFAULTS.RESEND_API_URL,
  REPOS_COUNT: PROFILE_IDENTITY.REPOS_COUNT,
  SERVICES_COUNT: PROFILE_IDENTITY.SERVICES_COUNT,
  KNOWS_ABOUT: [
    "TypeScript",
    "JavaScript",
    "Python",
    "SQL",
    "Next.js",
    "React",
    "Node.js",
    "NestJS",
    "PostgreSQL",
    "Prisma",
    "Redis",
    "Distributed Systems",
    "RS256 JWKS SSO",
    "AI Gateways",
    "Multi-Provider LLM Routing",
    "Design Systems",
    "W3C Cascade Layers",
    "Docker",
    "Google Cloud Run",
    "Vercel",
    "GitHub Actions",
  ],
} as const;

/** Resolve canonical base URL from environment or fallback constant. */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured) {
    return SITE_CONFIG.DEFAULT_SITE_URL;
  }
  return configured.replace(/\/+$/, "");
}
