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

const CAREER_START_YEAR = 2021;
const CAREER_START_MONTH_INDEX = 6; // July (0-indexed)

/** Compute completed years of experience (Math.floor) from July 2021. */
export function getExperienceYears(referenceDate: Date = new Date()): number {
  const elapsedMonths =
    (referenceDate.getFullYear() - CAREER_START_YEAR) * 12 +
    (referenceDate.getMonth() - CAREER_START_MONTH_INDEX);
  return Math.max(1, Math.floor(elapsedMonths / 12));
}

/** Formatted years of experience label (e.g. "5+"). */
export const EXPERIENCE_YEARS_LABEL = `${getExperienceYears()}+`;

/** Canonical site configuration constants. */
export const SITE_CONFIG = {
  NAME: "Yuvaraj Pattabi",
  MONOGRAM: "YP",
  ROLE_PRIMARY: "Senior Software & AI Engineer",
  ROLE_TITLES: [
    "Senior Software & AI Engineer",
    "Senior Full-Stack & AI Engineer",
    "Senior AI Systems Engineer",
  ],
  EXPERIENCE_YEARS: EXPERIENCE_YEARS_LABEL,
  ECOSYSTEM_NAME: "Yuva DevLab",
  EMAIL: "yuva.devlab@gmail.com",
  EMAIL_MAILTO: "mailto:yuva.devlab@gmail.com",
  GITHUB_URL: "https://github.com/yuvadevlab",
  GITHUB_PROFILE_URL: "https://github.com/yuva-devlab",
  LINKEDIN_URL: "https://www.linkedin.com/in/yuvaraj-pattabi/",
  DEFAULT_SITE_URL: "https://yuvaraj-portfolio-staging.vercel.app",
  DEFAULT_FROM_EMAIL: "Yuvaraj Portfolio <onboarding@resend.dev>",
  RESEND_API_URL: "https://api.resend.com/emails",
  REPOS_COUNT: "5+",
  SERVICES_COUNT: "10",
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
