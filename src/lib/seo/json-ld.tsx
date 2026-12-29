/**
 * @file json-ld.tsx
 * @description Safe JSON-LD script renderer and schema.org structured data builders.
 */

import { type ProjectMeta } from "@/constants/projects";
import { buildProjectRoute } from "@/constants/routes";
import { getSiteUrl, SITE_CONFIG } from "@/constants/site";

/** Render structured JSON-LD metadata safely inside a page. */
export function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

/** Build schema.org Person payload for personal brand SEO. */
export function buildPersonSchema(): Record<string, unknown> {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.NAME,
    url: siteUrl,
    email: SITE_CONFIG.EMAIL_MAILTO,
    jobTitle: SITE_CONFIG.ROLE_PRIMARY,
    knowsAbout: SITE_CONFIG.KNOWS_ABOUT,
    sameAs: [SITE_CONFIG.GITHUB_URL, SITE_CONFIG.LINKEDIN_URL],
    brand: {
      "@type": "Organization",
      name: SITE_CONFIG.ECOSYSTEM_NAME,
      url: SITE_CONFIG.GITHUB_URL,
    },
  };
}

/** Build schema.org WebSite payload. */
export function buildWebsiteSchema(): Record<string, unknown> {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${SITE_CONFIG.NAME} — ${SITE_CONFIG.ROLE_PRIMARY}`,
    url: siteUrl,
    author: { "@type": "Person", name: SITE_CONFIG.NAME },
  };
}

/** Build schema.org SoftwareApplication payload for a project case study. */
export function buildProjectSchema(project: ProjectMeta): Record<string, unknown> {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.name,
    applicationCategory: project.category,
    description: project.detail,
    url: `${siteUrl}${buildProjectRoute(project.slug)}`,
    codeRepository: project.repoUrl,
    author: { "@type": "Person", name: SITE_CONFIG.NAME },
  };
}

/** Build schema.org BreadcrumbList payload. */
export function buildBreadcrumbSchema(
  items: readonly { readonly name: string; readonly path: string }[],
): Record<string, unknown> {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}
