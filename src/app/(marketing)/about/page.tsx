/**
 * @file page.tsx
 * @description Lovable-matched About page with split hero, timeline, 2x2 principles, and shared skills matrix.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  EDUCATION_TIMELINE,
  ENGINEERING_PRINCIPLES,
  EXPERIENCE_TIMELINE,
} from "@/constants/experience";
import { AboutSectionId, PortfolioRoute } from "@/constants/routes";
import { InteractiveSkillsMatrix } from "@/features/home/components/InteractiveSkillsMatrix";
import { Breadcrumbs } from "@/features/layout/components/Breadcrumbs";
import { buildPersonSchema, JsonLdScript } from "@/lib/seo/json-ld";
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
      <Breadcrumbs items={[{ label: ABOUT_COPY.BREADCRUMB_CURRENT, href: PortfolioRoute.ABOUT }]} />

      <header className="pf-projects-hero">
        <div className="pf-projects-hero-grid">
          <div className="pf-projects-hero-main">
            <span className="pf-eyebrow pf-eyebrow-dash">{ABOUT_COPY.EYEBROW}</span>
            <h1 className="pf-projects-title">
              {ABOUT_COPY.HEADING_LINE_ONE}
              <span className="pf-projects-title-muted">{ABOUT_COPY.HEADING_LINE_TWO}</span>
            </h1>
          </div>
          <div className="pf-about-bio-col">
            <p className="pf-projects-subtitle">{ABOUT_COPY.BIO}</p>
            <p className="pf-avail-line">
              <span className="pf-status-dot-wrap" aria-hidden="true">
                <span className="pf-status-dot-ping" />
                <span className="pf-status-dot" />
              </span>
              {ABOUT_COPY.AVAILABILITY}
            </p>
          </div>
        </div>
      </header>

      <section id={AboutSectionId.EXPERIENCE} className="pf-about-timeline-section">
        <div className="pf-about-section-head">
          <div>
            <span className="pf-eyebrow pf-eyebrow-dash">{ABOUT_COPY.TIMELINE_EYEBROW}</span>
            <h2 className="pf-about-section-title">{ABOUT_COPY.TIMELINE_HEADING}</h2>
          </div>
        </div>

        <ol className="pf-timeline">
          {EXPERIENCE_TIMELINE.map((entry) => (
            <li key={entry.id} className="pf-timeline-row">
              <div className="pf-timeline-meta">
                <p className="pf-timeline-period">{entry.period}</p>
                <h3 className="pf-timeline-role">{entry.role}</h3>
                <p className="pf-timeline-org">
                  {entry.organization}
                  {entry.isCurrent ? (
                    <span className="pf-timeline-current-tag">{ABOUT_COPY.TIMELINE_CURRENT}</span>
                  ) : null}
                </p>
              </div>
              <div className="pf-timeline-content">
                <span
                  className={`pf-timeline-dot${entry.isCurrent ? " pf-timeline-dot-current" : ""}`}
                  aria-hidden="true"
                />
                {entry.highlights.length > 0 ? (
                  <ul className="pf-timeline-bullets">
                    {entry.highlights.map((bullet) => (
                      <li key={bullet.project ?? bullet.summary}>
                        <span className="pf-timeline-dash" aria-hidden="true" />
                        <span>
                          {bullet.project ? (
                            <strong className="pf-timeline-project">{bullet.project}</strong>
                          ) : null}
                          {bullet.summary}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                <ul className="pf-timeline-tags">
                  {entry.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="pf-about-principles-section">
        <div className="pf-about-section-head">
          <div>
            <span className="pf-eyebrow pf-eyebrow-dash">{ABOUT_COPY.PRINCIPLES_EYEBROW}</span>
            <h2 className="pf-about-section-title">{ABOUT_COPY.PRINCIPLES_HEADING}</h2>
          </div>
        </div>

        <div className="pf-about-principles-grid">
          {ENGINEERING_PRINCIPLES.map((principle) => (
            <article key={principle.indexLabel} className="pf-about-principle-cell">
              <span className="pf-about-principle-index">{principle.indexLabel}</span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pf-about-skills-section">
        <div className="pf-about-section-head">
          <div>
            <span className="pf-eyebrow pf-eyebrow-dash">{ABOUT_COPY.SKILLS_EYEBROW}</span>
            <h2 className="pf-about-section-title">{ABOUT_COPY.SKILLS_HEADING}</h2>
          </div>
        </div>
        <InteractiveSkillsMatrix />
      </section>

      <section className="pf-about-education-section">
        <div className="pf-about-section-head">
          <div>
            <span className="pf-eyebrow pf-eyebrow-dash">{ABOUT_COPY.EDUCATION_EYEBROW}</span>
            <h2 className="pf-about-section-title">{ABOUT_COPY.EDUCATION_HEADING}</h2>
          </div>
        </div>
        <div className="pf-about-education-grid">
          {EDUCATION_TIMELINE.map((item) => (
            <article key={item.degree} className="pf-about-education-cell">
              <h3>{item.degree}</h3>
              <p>{item.institution}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="pf-projects-endnote">
        <div>
          <h2>{ABOUT_COPY.CTA_HEADING}</h2>
          <p>{ABOUT_COPY.CTA_SUBTITLE}</p>
        </div>
        <Link href={PortfolioRoute.CONTACT} className="pf-btn pf-btn-primary">
          {ABOUT_COPY.CTA_PRIMARY}
          <ArrowRight size={15} />
        </Link>
      </section>
    </div>
  );
}
