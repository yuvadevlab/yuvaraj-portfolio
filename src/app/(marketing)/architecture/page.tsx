/**
 * @file page.tsx
 * @description Lovable-matched Architecture page with simple 4-tier topology, sticky inspector, and principles.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Boxes, BrainCircuit, LockKeyhole, Workflow } from "lucide-react";
import { PortfolioRoute } from "@/constants/routes";
import { TopologyInspector } from "@/features/architecture/components/TopologyInspector";
import { Breadcrumbs } from "@/features/layout/components/Breadcrumbs";
import { ARCHITECTURE_COPY, DESIGN_PRINCIPLES } from "@/lib/ui-copy/architecture";

export const metadata: Metadata = {
  title: ARCHITECTURE_COPY.SEO_TITLE,
  description: ARCHITECTURE_COPY.SEO_DESCRIPTION,
  alternates: { canonical: PortfolioRoute.ARCHITECTURE },
};

function PrincipleIcon({ id }: { id: string }) {
  switch (id) {
    case "identity":
      return <LockKeyhole size={24} />;
    case "gateway":
      return <BrainCircuit size={24} />;
    case "design-system":
      return <Boxes size={24} />;
    default:
      return <Workflow size={24} />;
  }
}

export default function ArchitecturePage() {
  return (
    <div className="pf-container pf-page">
      <Breadcrumbs
        items={[{ label: ARCHITECTURE_COPY.BREADCRUMB_CURRENT, href: PortfolioRoute.ARCHITECTURE }]}
      />

      <header className="pf-projects-hero">
        <div className="pf-projects-hero-grid">
          <div className="pf-projects-hero-main">
            <span className="pf-eyebrow pf-eyebrow-dash">{ARCHITECTURE_COPY.EYEBROW}</span>
            <h1 className="pf-projects-title">
              {ARCHITECTURE_COPY.HEADING_LINE_ONE}
              <span className="pf-projects-title-muted">{ARCHITECTURE_COPY.HEADING_LINE_TWO}</span>
            </h1>
          </div>
          <p className="pf-projects-subtitle">{ARCHITECTURE_COPY.SUBTITLE}</p>
        </div>
      </header>

      <section className="pf-arch-block">
        <div className="pf-arch-section-head">
          <span className="pf-eyebrow pf-eyebrow-dash">{ARCHITECTURE_COPY.TOPO_EYEBROW}</span>
          <h2>{ARCHITECTURE_COPY.TOPO_HEADING}</h2>
          <p>{ARCHITECTURE_COPY.TOPO_SUBTITLE}</p>
        </div>
        <TopologyInspector />
      </section>

      <section className="pf-arch-block pf-arch-principles">
        <div className="pf-arch-section-head">
          <span className="pf-eyebrow pf-eyebrow-dash">{ARCHITECTURE_COPY.PRINCIPLES_EYEBROW}</span>
          <h2>{ARCHITECTURE_COPY.PRINCIPLES_HEADING}</h2>
          <p>{ARCHITECTURE_COPY.PRINCIPLES_SUBTITLE}</p>
        </div>

        <div className="pf-bento-grid-12">
          {DESIGN_PRINCIPLES.map((item) => (
            <article key={item.id} className={`pf-principle-card ${item.spanClass}`}>
              <div className="pf-principle-top">
                <span className="pf-principle-icon" aria-hidden="true">
                  <PrincipleIcon id={item.id} />
                </span>
                <span className="pf-principle-index">{item.indexLabel}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="pf-principle-meta">{item.meta}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="pf-projects-endnote">
        <h2>{ARCHITECTURE_COPY.CTA_HEADING}</h2>
        <Link href={PortfolioRoute.PROJECTS} className="pf-btn pf-btn-primary">
          {ARCHITECTURE_COPY.CTA_BUTTON}
          <ArrowRight size={15} />
        </Link>
      </section>
    </div>
  );
}
