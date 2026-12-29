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

      <section className="pf-arch-intro">
        <span className="pf-eyebrow">{PROJECTS_COPY.EYEBROW}</span>
        <h1>{PROJECTS_COPY.HEADING}</h1>
        <p>{PROJECTS_COPY.SUBTITLE}</p>
      </section>

      <div style={{ marginTop: "2.5rem" }}>
        <ProjectsCatalogClient />
      </div>

      <section className="pf-cta-banner">
        <div>
          <span className="pf-eyebrow">{PROJECTS_COPY.ENDNOTE_EYEBROW}</span>
          <h2>{PROJECTS_COPY.ENDNOTE_HEADING}</h2>
          <p>{PROJECTS_COPY.ENDNOTE_BODY}</p>
        </div>
        <div className="pf-cta-actions">
          <Link href={PortfolioRoute.ARCHITECTURE} className="pf-btn pf-btn-outline">
            {PROJECTS_COPY.ENDNOTE_CTA}
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
