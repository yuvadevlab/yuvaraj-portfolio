/**
 * @file profile.ts
 * @description Single source of truth for personal profile details, dates, emails, and external URLs.
 */

/** Career start date used to compute dynamic years of experience (month is 0-indexed: July = 6). */
export const CAREER_DATES = {
  START_YEAR: 2021,
  START_MONTH_INDEX: 6,
} as const;

/** Editable contact & social profile constants. */
export const PROFILE_LINKS = {
  EMAIL: "yuva6121@gmail.com",
  EMAIL_MAILTO: "mailto:yuva6121@gmail.com",
  GITHUB_ORG_URL: "https://github.com/yuvadevlab",
  GITHUB_PROFILE_URL: "https://github.com/yuva-devlab",
  LINKEDIN_URL: "https://www.linkedin.com/in/yuvaraj-pattabi-1372k/",
} as const;

/** Default deployment URLs and email sender configuration. */
export const DEPLOY_DEFAULTS = {
  SITE_URL: "https://yuvaraj-pattabi.vercel.app",
  STAGING_SITE_URL: "https://yuvaraj-pattabi-staging.vercel.app",
  CONTACT_FROM_EMAIL: "Yuvaraj Portfolio <onboarding@resend.dev>",
  RESEND_API_URL: "https://api.resend.com/emails",
} as const;

/** Deployment environment names. */
export enum DeployEnv {
  STAGING = "staging",
  PRODUCTION = "production",
}

const VERCEL_PREVIEW_ENV = "preview";

/** Canonical staging and production URLs for deployed ecosystem apps. */
export const ECOSYSTEM_APP_URLS = {
  [DeployEnv.STAGING]: {
    DEVLAB_PORTAL: "https://portal-staging-yuvadevlab.vercel.app",
    DEVLAB_AI_STUDIO: "https://ai-studio-staging-yuvadevlab.vercel.app",
    FIN_AI: "https://fin-ai-staging-yuvadevlab.vercel.app",
    QUANT_AI: "https://quant-ai-staging-yuvadevlab.vercel.app",
  },
  [DeployEnv.PRODUCTION]: {
    DEVLAB_PORTAL: "https://portal-yuvadevlab.vercel.app",
    DEVLAB_AI_STUDIO: "https://ai-studio-yuvadevlab.vercel.app",
    FIN_AI: "https://fin-ai-yuvadevlab.vercel.app",
    QUANT_AI: "https://quant-ai-yuvadevlab.vercel.app",
  },
} as const;

/** Resolve the active deployment environment (staging vs production). */
export function resolveDeployEnv(): DeployEnv {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() ?? "";
  const vercelEnv =
    process.env.NEXT_PUBLIC_VERCEL_ENV?.trim() ?? process.env.VERCEL_ENV?.trim() ?? "";
  if (siteUrl.includes(DeployEnv.STAGING) || vercelEnv === VERCEL_PREVIEW_ENV) {
    return DeployEnv.STAGING;
  }
  return DeployEnv.PRODUCTION;
}

/** Public portfolio identity constants. */
export const PROFILE_IDENTITY = {
  NAME: "Yuvaraj Pattabi",
  MONOGRAM: "YP",
  ROLE_PRIMARY: "Senior Software & AI Engineer",
  ECOSYSTEM_NAME: "Yuva DevLab",
  REPOS_COUNT: "5",
  SERVICES_COUNT: "12",
} as const;
