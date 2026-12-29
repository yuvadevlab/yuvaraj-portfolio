/**
 * @file page.tsx
 * @description Home page with dot-grid hero, interactive system-map, hairline signals strip, bento projects, sticky capabilities, and skills matrix.
 */

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FEATURED_PROJECTS } from "@/constants/projects";
import { PortfolioRoute } from "@/constants/routes";
import { InteractiveSkillsMatrix } from "@/features/home/components/InteractiveSkillsMatrix";
import { InteractiveSystemsPreview } from "@/features/home/components/InteractiveSystemsPreview";
import { ProjectCard } from "@/features/projects/components/ProjectCard";
import { buildPersonSchema, buildWebsiteSchema, JsonLdScript } from "@/lib/seo/json-ld";
import { EXPERTISE_ITEMS, HOME_COPY, SIGNAL_STATS } from "@/lib/ui-copy/home";

export default function HomePage() {
  return (
    <>
      <JsonLdScript data={buildPersonSchema()} />
      <JsonLdScript data={buildWebsiteSchema()} />

      <section className="pf-hero-section">
        <div className="pf-container pf-hero-grid">
          <div className="pf-hero-reveal">
            <div className="pf-status-pill">
              <span className="pf-status-dot" />
              <span>{HOME_COPY.STATUS_BADGE}</span>
            </div>
            <h1 className="pf-hero-title">
              {HOME_COPY.HERO_LINE_ONE}
              <br />
              {HOME_COPY.HERO_LINE_TWO}{" "}
              <span className="pf-hero-accent">{HOME_COPY.HERO_ACCENT_ONE}</span>
              <br />
              <span className="pf-hero-accent">{HOME_COPY.HERO_ACCENT_TWO}</span>{" "}
              {HOME_COPY.HERO_LINE_THREE}
              <br />
              {HOME_COPY.HERO_LINE_FOUR}
            </h1>
            <p className="pf-hero-subtitle">
              {HOME_COPY.HERO_BIO_PREFIX}
              <strong>{HOME_COPY.HERO_BIO_NAME}</strong>
              {HOME_COPY.HERO_BIO_SUFFIX}
            </p>
            <div className="pf-hero-actions">
              <Link href={PortfolioRoute.PROJECTS} className="pf-btn pf-btn-primary">
                {HOME_COPY.HERO_CTA_PRIMARY}
                <ArrowRight size={16} />
              </Link>
              <Link href={PortfolioRoute.CONTACT} className="pf-btn pf-btn-outline">
                {HOME_COPY.HERO_CTA_SECONDARY}
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <InteractiveSystemsPreview />
        </div>
      </section>

      <section className="pf-signal-band" aria-label={HOME_COPY.SIGNAL_LABEL}>
        <div className="pf-container pf-signal-grid">
          {SIGNAL_STATS.map((stat) => (
            <div key={stat.lineOne} className="pf-signal-item">
              <strong className="pf-signal-value">
                {stat.value}
                {stat.suffix ? <span>{stat.suffix}</span> : null}
              </strong>
              <span className="pf-signal-label">
                {stat.lineOne} {stat.lineTwo}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="pf-section">
        <div className="pf-container">
          <div className="pf-section-head">
            <div>
              <span className="pf-eyebrow pf-eyebrow-dash">{HOME_COPY.PROJECTS_EYEBROW}</span>
              <h2 className="pf-section-title">{HOME_COPY.PROJECTS_HEADING}</h2>
              <p className="pf-section-lede">{HOME_COPY.PROJECTS_LEDE}</p>
            </div>
            <Link href={PortfolioRoute.PROJECTS} className="pf-inline-link">
              {HOME_COPY.PROJECTS_ALL_LINK}
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="pf-bento-grid">
            {FEATURED_PROJECTS.map((project) => (
              <ProjectCard key={project.slug} project={project} flagship={project.flagship} />
            ))}
          </div>
        </div>
      </section>

      <section className="pf-section">
        <div className="pf-container pf-cap-layout">
          <div className="pf-cap-sticky">
            <span className="pf-eyebrow pf-eyebrow-dash">{HOME_COPY.EXPERTISE_EYEBROW}</span>
            <h2 className="pf-section-title">{HOME_COPY.EXPERTISE_HEADING}</h2>
            <p className="pf-section-lede">{HOME_COPY.EXPERTISE_LEDE}</p>
          </div>

          <ol className="pf-cap-list">
            {EXPERTISE_ITEMS.map((item) => (
              <li key={item.indexLabel} className="pf-cap-row">
                <span className="pf-cap-index">{item.indexLabel}</span>
                <div>
                  <h3 className="pf-cap-title">{item.title}</h3>
                  <p className="pf-cap-desc">{item.description}</p>
                  <p className="pf-cap-meta">{item.meta}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pf-section">
        <div className="pf-container">
          <div className="pf-section-head">
            <div>
              <span className="pf-eyebrow pf-eyebrow-dash">{HOME_COPY.SKILLS_EYEBROW}</span>
              <h2 className="pf-section-title">{HOME_COPY.SKILLS_HEADING}</h2>
              <p className="pf-section-lede">{HOME_COPY.SKILLS_LEDE}</p>
            </div>
          </div>
          <InteractiveSkillsMatrix />
        </div>
      </section>

      <section className="pf-container pf-cta-section">
        <div className="pf-cta-banner">
          <div className="pf-cta-inner">
            <div>
              <h2>{HOME_COPY.CTA_HEADING}</h2>
              <p>{HOME_COPY.CTA_DESCRIPTION}</p>
            </div>
            <div className="pf-cta-actions">
              <Link href={PortfolioRoute.CONTACT} className="pf-btn pf-btn-primary">
                {HOME_COPY.CTA_PRIMARY}
                <ArrowRight size={16} />
              </Link>
              <Link href={PortfolioRoute.ARCHITECTURE} className="pf-btn pf-btn-outline">
                {HOME_COPY.CTA_SECONDARY}
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
