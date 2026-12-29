/**
 * @file page.tsx
 * @description Filterable ecosystem projects catalog page.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PortfolioRoute } from "@/constants/routes";
import { Breadcrumbs } from "@/features/layout/components/Breadcrumbs";
import { ProjectsCatalogClient } from "@/features/projects/components/ProjectsCatalogClient";
import { PROJECTS_COPY } from "@/lib/ui-copy/projects";

export const metadata: Metadata = {
  title: PROJECTS_COPY.SEO_TITLE,
  description: PROJECTS_COPY.SEO_DESCRIPTION,
  alternates: { canonical: PortfolioRoute.PROJECTS },
};

export default function ProjectsPage() {
  return (
    <div className="pf-container pf-page">
      <Breadcrumbs
        items={[{ label: PROJECTS_COPY.BREADCRUMB_CURRENT, href: PortfolioRoute.PROJECTS }]}
      />

      <header className="pf-projects-hero">
        <div className="pf-projects-hero-grid">
          <div className="pf-projects-hero-main">
            <span className="pf-eyebrow pf-eyebrow-dash">{PROJECTS_COPY.EYEBROW}</span>
            <h1 className="pf-projects-title">
              {PROJECTS_COPY.HEADING_LINE_ONE}
              <span className="pf-projects-title-muted">{PROJECTS_COPY.HEADING_LINE_TWO}</span>
            </h1>
          </div>
          <p className="pf-projects-subtitle">{PROJECTS_COPY.SUBTITLE}</p>
        </div>
      </header>

      <div className="pf-projects-catalog">
        <ProjectsCatalogClient />
      </div>

      <section className="pf-projects-endnote">
        <div>
          <span className="pf-eyebrow pf-eyebrow-dash">{PROJECTS_COPY.ENDNOTE_EYEBROW}</span>
          <h2>{PROJECTS_COPY.ENDNOTE_HEADING}</h2>
          <p>{PROJECTS_COPY.ENDNOTE_BODY}</p>
        </div>
        <Link href={PortfolioRoute.ARCHITECTURE} className="pf-btn pf-btn-outline">
          {PROJECTS_COPY.ENDNOTE_CTA}
          <ArrowRight size={15} />
        </Link>
      </section>
    </div>
  );
}
