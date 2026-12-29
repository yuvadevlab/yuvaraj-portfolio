/**
 * @file page.tsx
 * @description Detailed interactive Architecture page with topology SVG, pillars, and lifecycles.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PortfolioRoute } from "@/constants/routes";
import { TopologyInspector } from "@/features/architecture/components/TopologyInspector";
import { buildBreadcrumbSchema, JsonLdScript } from "@/lib/seo/json-ld";
import {
  ARCHITECTURE_COPY,
  ARCHITECTURE_PILLARS,
  LIFECYCLE_SEQUENCES,
} from "@/lib/ui-copy/architecture";

export const metadata: Metadata = {
  title: ARCHITECTURE_COPY.SEO_TITLE,
  description: ARCHITECTURE_COPY.SEO_DESCRIPTION,
  alternates: { canonical: PortfolioRoute.ARCHITECTURE },
};

export default function ArchitecturePage() {
  return (
    <div className="pf-container pf-page">
      <JsonLdScript
        data={buildBreadcrumbSchema([
          { name: ARCHITECTURE_COPY.BREADCRUMB_HOME, path: PortfolioRoute.HOME },
          { name: ARCHITECTURE_COPY.BREADCRUMB_CURRENT, path: PortfolioRoute.ARCHITECTURE },
        ])}
      />

      <div className="pf-breadcrumb">
        <Link href={PortfolioRoute.HOME}>{ARCHITECTURE_COPY.BREADCRUMB_HOME}</Link>
        <span>/</span>
        <span>{ARCHITECTURE_COPY.BREADCRUMB_CURRENT}</span>
      </div>

      <section className="pf-arch-intro">
        <span className="pf-eyebrow">{ARCHITECTURE_COPY.EYEBROW}</span>
        <h1>{ARCHITECTURE_COPY.HEADING}</h1>
        <p>{ARCHITECTURE_COPY.SUBTITLE}</p>
      </section>

      <div style={{ marginTop: "2rem" }}>
        <TopologyInspector />
      </div>

      <section className="pf-section">
        <div className="pf-section-head">
          <div>
            <span className="pf-eyebrow">{ARCHITECTURE_COPY.PILLARS_EYEBROW}</span>
            <h2 className="pf-section-title">{ARCHITECTURE_COPY.PILLARS_HEADING}</h2>
          </div>
        </div>
        <div className="pf-pillars-grid">
          {ARCHITECTURE_PILLARS.map((pillar) => (
            <article key={pillar.indexLabel} className="pf-pillar-card">
              <div className="pf-pillar-top">
                <span>{pillar.indexLabel}</span>
                <span>{pillar.tag}</span>
              </div>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
              <ul className="pf-pillar-list">
                {pillar.invariants.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="pf-section">
        <div className="pf-section-head">
          <div>
            <span className="pf-eyebrow">{ARCHITECTURE_COPY.LIFECYCLE_EYEBROW}</span>
            <h2 className="pf-section-title">{ARCHITECTURE_COPY.LIFECYCLE_HEADING}</h2>
          </div>
        </div>
        <div className="pf-seq-grid">
          {LIFECYCLE_SEQUENCES.map((seq) => (
            <article key={seq.id} className="pf-seq-card">
              <span className="pf-eyebrow">{seq.eyebrow}</span>
              <h3>{seq.title}</h3>
              <div className="pf-seq-steps">
                {seq.steps.map((step) => (
                  <div key={step.step} className="pf-seq-step">
                    <span className="pf-seq-num">{step.step}</span>
                    <div>
                      <div className="pf-seq-actor">{step.actor}</div>
                      <div className="pf-seq-action">{step.action}</div>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="pf-cta-banner">
        <div>
          <h2>{ARCHITECTURE_COPY.CTA_HEADING}</h2>
        </div>
        <div className="pf-cta-actions">
          <Link href={PortfolioRoute.CONTACT} className="pf-btn pf-btn-primary">
            {ARCHITECTURE_COPY.CTA_BUTTON}
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
