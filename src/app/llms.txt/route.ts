/**
 * @file route.ts
 * @description Machine-readable /llms.txt index for AI search and future knowledg-ai integration.
 */

import { PROJECTS_CATALOG } from "@/constants/projects";
import { buildProjectRoute, PortfolioRoute } from "@/constants/routes";
import { getSiteUrl, SITE_CONFIG } from "@/constants/site";
import { SKILLS_MATRIX } from "@/constants/skills";

/** Serve a concise plain-text portfolio summary for LLM crawlers. */
export async function GET() {
  const siteUrl = getSiteUrl();

  const lines = [
    `# ${SITE_CONFIG.NAME} — ${SITE_CONFIG.ROLE_PRIMARY}`,
    "",
    `> ${SITE_CONFIG.EXPERIENCE_YEARS} years building full-stack platforms, distributed systems, and production AI infrastructure. Creator of the ${SITE_CONFIG.ECOSYSTEM_NAME} ecosystem.`,
    "",
    `- Email: ${SITE_CONFIG.EMAIL}`,
    `- GitHub: ${SITE_CONFIG.GITHUB_URL}`,
    `- LinkedIn: ${SITE_CONFIG.LINKEDIN_URL}`,
    "",
    "## Pages",
    `- Home: ${siteUrl}${PortfolioRoute.HOME}`,
    `- Projects: ${siteUrl}${PortfolioRoute.PROJECTS}`,
    `- Architecture: ${siteUrl}${PortfolioRoute.ARCHITECTURE}`,
    `- About: ${siteUrl}${PortfolioRoute.ABOUT}`,
    `- Contact: ${siteUrl}${PortfolioRoute.CONTACT}`,
    "",
    "## Ecosystem Projects",
    ...PROJECTS_CATALOG.map(
      (project) =>
        `- ${project.name} (${project.category}): ${project.detail} — ${siteUrl}${buildProjectRoute(project.slug)}`,
    ),
    "",
    "## Skills",
    ...SKILLS_MATRIX.map(
      (group) => `- ${group.domain}: ${group.items.map((item) => item.name).join(", ")}`,
    ),
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
