/**
 * @file page.tsx
 * @description About page featuring bio, experience timeline, engineering principles, and skills matrix.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ENGINEERING_PRINCIPLES, EXPERIENCE_TIMELINE } from "@/constants/experience";
import { PortfolioRoute } from "@/constants/routes";
import { InteractiveSkillsMatrix } from "@/features/home/components/InteractiveSkillsMatrix";
import { buildBreadcrumbSchema, buildPersonSchema, JsonLdScript } from "@/lib/seo/json-ld";
import { ABOUT_COPY } from "@/lib/ui-copy/about";

export const metadata: Metadata = {
  title: ABOUT_COPY.SEO_TITLE,
  description: ABOUT_COPY.SEO_DESCRIPTION,
  alternates: { canonical: PortfolioRoute.ABOUT },
};

export default function AboutPage() {
  return (
    <div className="pf-container pf-page">
      <JsonLdScript data={buildPersonSchema()} />
      <JsonLdScript
        data={buildBreadcrumbSchema([
          { name: ABOUT_COPY.BREADCRUMB_HOME, path: PortfolioRoute.HOME },
          { name: ABOUT_COPY.BREADCRUMB_CURRENT, path: PortfolioRoute.ABOUT },
        ])}
      />

      <div className="pf-breadcrumb">
        <Link href={PortfolioRoute.HOME}>{ABOUT_COPY.BREADCRUMB_HOME}</Link>
        <span>/</span>
        <span>{ABOUT_COPY.BREADCRUMB_CURRENT}</span>
      </div>

      <section className="pf-bio-header">
        <span className="pf-eyebrow">{ABOUT_COPY.EYEBROW}</span>
        <h1>{ABOUT_COPY.HEADING}</h1>
        <div className="pf-bio-copy">
          <p>{ABOUT_COPY.BIO_PARAGRAPH_ONE}</p>
          <p>{ABOUT_COPY.BIO_PARAGRAPH_TWO}</p>
        </div>
      </section>

      <section className="pf-section">
        <div className="pf-section-head">
          <div>
            <span className="pf-eyebrow">{ABOUT_COPY.TIMELINE_EYEBROW}</span>
            <h2 className="pf-section-title">{ABOUT_COPY.TIMELINE_HEADING}</h2>
            <p className="pf-section-lede">{ABOUT_COPY.TIMELINE_NOTE}</p>
          </div>
        </div>
        <div className="pf-timeline">
          {EXPERIENCE_TIMELINE.map((entry) => (
            <article key={entry.id} className="pf-timeline-item">
              <span className="pf-timeline-dot" aria-hidden="true" />
              <div className="pf-timeline-meta">
                <span>{entry.organization}</span>
                <span>{entry.period}</span>
              </div>
              <h3>{entry.role}</h3>
              <p className="pf-timeline-summary">{entry.summary}</p>
              <ul className="pf-timeline-highlights">
                {entry.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="pf-section">
        <div className="pf-section-head">
          <div>
            <span className="pf-eyebrow">{ABOUT_COPY.PRINCIPLES_EYEBROW}</span>
            <h2 className="pf-section-title">{ABOUT_COPY.PRINCIPLES_HEADING}</h2>
          </div>
        </div>
        <div className="pf-principles-grid">
          {ENGINEERING_PRINCIPLES.map((principle) => (
            <article key={principle.indexLabel} className="pf-principle-card">
              <span className="pf-eyebrow">{principle.indexLabel}</span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pf-section">
        <div className="pf-section-head">
          <div>
            <span className="pf-eyebrow">{ABOUT_COPY.SKILLS_EYEBROW}</span>
            <h2 className="pf-section-title">{ABOUT_COPY.SKILLS_HEADING}</h2>
            <p className="pf-section-lede">{ABOUT_COPY.SKILLS_LEDE}</p>
          </div>
        </div>
        <InteractiveSkillsMatrix />
      </section>

      <section className="pf-cta-banner">
        <div>
          <h2>{ABOUT_COPY.CTA_HEADING}</h2>
        </div>
        <div className="pf-cta-actions">
          <Link href={PortfolioRoute.CONTACT} className="pf-btn pf-btn-primary">
            {ABOUT_COPY.CTA_PRIMARY}
            <ArrowRight size={15} />
          </Link>
          <Link href={PortfolioRoute.PROJECTS} className="pf-btn pf-btn-outline">
            {ABOUT_COPY.CTA_SECONDARY}
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
