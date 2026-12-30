/**
 * @file routes.ts
 * @description Canonical route paths, query parameter keys, and URL builders.
 */

/** Top-level application routes. */
export enum PortfolioRoute {
  HOME = "/",
  PROJECTS = "/projects",
  ARCHITECTURE = "/architecture",
  ABOUT = "/about",
  CONTACT = "/contact",
  LLMS_TXT = "/llms.txt",
  API_CONTACT = "/api/contact",
  API_HEALTH = "/api/health",
}

/** Section anchor IDs on the About page. */
export enum AboutSectionId {
  EXPERIENCE = "experience",
}

/** Query parameter keys used across portfolio routes. */
export enum PortfolioQueryParam {
  CATEGORY = "category",
  SUBJECT = "subject",
}

/** Direct link to the experience timeline section on About. */
export const ABOUT_EXPERIENCE_ROUTE = `${PortfolioRoute.ABOUT}#${AboutSectionId.EXPERIENCE}`;

/** Build a case-study route path for a given project slug. */
export function buildProjectRoute(slug: string): string {
  return `${PortfolioRoute.PROJECTS}/${slug}`;
}

/** Build a filtered projects catalog route path. */
export function buildProjectsFilterRoute(category: string): string {
  const params = new URLSearchParams();
  params.set(PortfolioQueryParam.CATEGORY, category);
  return `${PortfolioRoute.PROJECTS}?${params.toString()}`;
}
