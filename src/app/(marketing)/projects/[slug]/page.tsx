/**
 * @file page.tsx
 * @description Statically generated engineering case-study page for each project slug.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { findProjectBySlug, PROJECTS_CATALOG } from "@/constants/projects";
import { buildProjectRoute, PortfolioRoute } from "@/constants/routes";
import { ReadingProgress } from "@/features/projects/components/ReadingProgress";
import { buildBreadcrumbSchema, buildProjectSchema, JsonLdScript } from "@/lib/seo/json-ld";
import { CASE_STUDY_LABELS, CASE_STUDY_NARRATIVES } from "@/lib/ui-copy/case-studies";

export function generateStaticParams() {
  return PROJECTS_CATALOG.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = findProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.name} — ${CASE_STUDY_LABELS.BADGE_SUFFIX}`,
    description: project.detail,
    alternates: { canonical: buildProjectRoute(project.slug) },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = findProjectBySlug(slug);
  if (!project) notFound();

  const narrative = CASE_STUDY_NARRATIVES[project.slug];
  const currentIndex = PROJECTS_CATALOG.findIndex((item) => item.slug === project.slug);
  const nextProject = PROJECTS_CATALOG[(currentIndex + 1) % PROJECTS_CATALOG.length];

  return (
    <div className="pf-container pf-page">
      <ReadingProgress />
      <JsonLdScript data={buildProjectSchema(project)} />
      <JsonLdScript
        data={buildBreadcrumbSchema([
          { name: CASE_STUDY_LABELS.BREADCRUMB_HOME, path: PortfolioRoute.HOME },
          { name: CASE_STUDY_LABELS.BREADCRUMB_PROJECTS, path: PortfolioRoute.PROJECTS },
          { name: project.name, path: buildProjectRoute(project.slug) },
        ])}
      />

      <div className="pf-breadcrumb">
        <Link href={PortfolioRoute.HOME}>{CASE_STUDY_LABELS.BREADCRUMB_HOME}</Link>
        <span>/</span>
        <Link href={PortfolioRoute.PROJECTS}>{CASE_STUDY_LABELS.BREADCRUMB_PROJECTS}</Link>
        <span>/</span>
        <span>{project.name}</span>
      </div>

      <section className="pf-case-hero">
        <span className="pf-category-pill">
          {project.category} · {CASE_STUDY_LABELS.BADGE_SUFFIX}
        </span>
        <p className="pf-eyebrow" style={{ marginTop: "1rem" }}>
          {CASE_STUDY_LABELS.INDEX_PREFIX} {project.indexLabel} {CASE_STUDY_LABELS.INDEX_SUFFIX}
        </p>
        <h1>{project.name}</h1>
        <p className="pf-case-detail">{project.detail}</p>

        <div className="pf-case-meta-grid">
          <div>
            <span className="pf-case-meta-label">{CASE_STUDY_LABELS.ROLE_LABEL}</span>
            <strong className="pf-case-meta-value">{narrative.role}</strong>
          </div>
          <div>
            <span className="pf-case-meta-label">{CASE_STUDY_LABELS.STACK_LABEL}</span>
            <strong className="pf-case-meta-value">{narrative.stack}</strong>
          </div>
        </div>

        <div className="pf-case-actions">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="pf-btn pf-btn-primary"
            >
              {CASE_STUDY_LABELS.LIVE_CTA}
              <ArrowUpRight size={15} />
            </a>
          ) : null}
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="pf-btn pf-btn-outline"
          >
            {CASE_STUDY_LABELS.REPO_CTA}
            <ArrowUpRight size={15} />
          </a>
        </div>
      </section>

      <div className="pf-case-grid">
        <nav className="pf-case-toc" aria-label="On this page">
          <span className="pf-case-toc-label">On this page</span>
          <a href="#problem">{CASE_STUDY_LABELS.SECTION_PROBLEM_LABEL}</a>
          <a href="#constraints">{CASE_STUDY_LABELS.SECTION_CONSTRAINTS_LABEL}</a>
          <a href="#architecture">{CASE_STUDY_LABELS.SECTION_ARCH_LABEL}</a>
          <a href="#decisions">{CASE_STUDY_LABELS.SECTION_DECISIONS_LABEL}</a>
          <a href="#outcomes">{CASE_STUDY_LABELS.SECTION_OUTCOMES_LABEL}</a>
        </nav>

        <div>
          <section id="problem" className="pf-case-section">
            <div className="pf-case-label">
              <span>01</span>
              <span>{CASE_STUDY_LABELS.SECTION_PROBLEM_LABEL}</span>
            </div>
            <div className="pf-case-body">
              <h2>{CASE_STUDY_LABELS.SECTION_PROBLEM_TITLE}</h2>
              <p>{narrative.problem}</p>
            </div>
          </section>

          <section id="constraints" className="pf-case-section">
            <div className="pf-case-label">
              <span>02</span>
              <span>{CASE_STUDY_LABELS.SECTION_CONSTRAINTS_LABEL}</span>
            </div>
            <div className="pf-case-body">
              <h2>{CASE_STUDY_LABELS.SECTION_CONSTRAINTS_TITLE}</h2>
              <ul className="pf-case-list">
                {narrative.constraints.map((item) => (
                  <li key={item}>
                    <span className="pf-case-bullet" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="architecture" className="pf-case-section">
            <div className="pf-case-label">
              <span>03</span>
              <span>{CASE_STUDY_LABELS.SECTION_ARCH_LABEL}</span>
            </div>
            <div className="pf-case-body">
              <h2>{narrative.architectureTitle}</h2>
              <div className="pf-case-flow">
                {narrative.architectureSteps.map((step) => (
                  <div key={step.name} className="pf-case-flow-step">
                    <span className="pf-case-flow-tier">{step.tier}</span>
                    <strong>{step.name}</strong>
                    <span>{step.note}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="decisions" className="pf-case-section">
            <div className="pf-case-label">
              <span>04</span>
              <span>{CASE_STUDY_LABELS.SECTION_DECISIONS_LABEL}</span>
            </div>
            <div className="pf-case-body">
              <h2>{CASE_STUDY_LABELS.SECTION_DECISIONS_TITLE}</h2>
              <div className="pf-decision-grid">
                {narrative.decisions.map((decision, idx) => (
                  <div key={decision} className="pf-decision-card">
                    <span className="pf-decision-index">0{idx + 1}</span>
                    <p>{decision}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="outcomes" className="pf-case-section">
            <div className="pf-case-label">
              <span>05</span>
              <span>{CASE_STUDY_LABELS.SECTION_OUTCOMES_LABEL}</span>
            </div>
            <div className="pf-case-body">
              <h2>{CASE_STUDY_LABELS.SECTION_OUTCOMES_TITLE}</h2>
              <ul className="pf-case-list">
                {narrative.outcomes.map((outcome) => (
                  <li key={outcome}>
                    <Check
                      size={16}
                      style={{ color: "var(--pf-accent)", flexShrink: 0, marginTop: 3 }}
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>

      {nextProject ? (
        <Link href={buildProjectRoute(nextProject.slug)} className="pf-next-card">
          <div>
            <span className="pf-eyebrow">
              {CASE_STUDY_LABELS.NEXT_LABEL} · {nextProject.indexLabel}
            </span>
            <strong>{nextProject.name}</strong>
          </div>
          <ArrowRight size={20} />
        </Link>
      ) : null}

      <Link href={PortfolioRoute.PROJECTS} className="pf-case-back">
        <ArrowLeft size={15} />
        <span>{CASE_STUDY_LABELS.BACK_LABEL}</span>
      </Link>
    </div>
  );
}
