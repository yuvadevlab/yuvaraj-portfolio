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
  SITE_URL: "https://yuvaraj-portfolio-yuvadevlab.vercel.app",
  CONTACT_FROM_EMAIL: "Yuvaraj Portfolio <onboarding@resend.dev>",
  RESEND_API_URL: "https://api.resend.com/emails",
} as const;

/** Public portfolio identity constants. */
export const PROFILE_IDENTITY = {
  NAME: "Yuvaraj Pattabi",
  MONOGRAM: "YP",
  ROLE_PRIMARY: "Senior Software & AI Engineer",
  ECOSYSTEM_NAME: "Yuva DevLab",
  REPOS_COUNT: "5",
  SERVICES_COUNT: "12",
} as const;
