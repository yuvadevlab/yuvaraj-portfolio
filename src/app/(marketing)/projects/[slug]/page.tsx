/**
 * @file page.tsx
 * @description Statically generated Lovable-matched case-study page for each project slug.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { findProjectBySlug, PROJECTS_CATALOG } from "@/constants/projects";
import { buildProjectRoute, PortfolioRoute } from "@/constants/routes";
import { Breadcrumbs } from "@/features/layout/components/Breadcrumbs";
import { CaseStudyArchFlow } from "@/features/projects/components/CaseStudyArchFlow";
import { CaseStudyToc } from "@/features/projects/components/CaseStudyToc";
import { ProjectDiagram } from "@/features/projects/components/ProjectDiagram";
import { ReadingProgress } from "@/features/projects/components/ReadingProgress";
import { buildProjectSchema, JsonLdScript } from "@/lib/seo/json-ld";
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

const TOC_SECTIONS = [
  { id: "problem", label: CASE_STUDY_LABELS.SECTION_PROBLEM_LABEL },
  { id: "constraints", label: CASE_STUDY_LABELS.SECTION_CONSTRAINTS_LABEL },
  { id: "architecture", label: CASE_STUDY_LABELS.SECTION_ARCH_LABEL },
  { id: "decisions", label: CASE_STUDY_LABELS.SECTION_DECISIONS_LABEL },
  { id: "outcomes", label: CASE_STUDY_LABELS.SECTION_OUTCOMES_LABEL },
] as const;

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
      <Breadcrumbs
        items={[
          { label: CASE_STUDY_LABELS.BREADCRUMB_PROJECTS, href: PortfolioRoute.PROJECTS },
          { label: project.name, href: buildProjectRoute(project.slug) },
        ]}
      />

      <header className="pf-case-hero">
        <div className="pf-case-hero-inner">
          <div className="pf-case-meta-row">
            <span className="pf-case-pill-accent">
              {project.category} · {CASE_STUDY_LABELS.BADGE_SUFFIX}
            </span>
            <span className="pf-case-pill-neutral">
              {CASE_STUDY_LABELS.INDEX_PREFIX} {project.indexLabel} {CASE_STUDY_LABELS.INDEX_SUFFIX}
            </span>
          </div>

          <div className="pf-case-title-row">
            <h1 className="pf-case-title">{project.name}</h1>
            <div className="pf-case-title-actions">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="pf-btn pf-btn-outline pf-btn-compact"
              >
                {CASE_STUDY_LABELS.REPO_CTA}
                <ArrowUpRight size={14} />
              </a>
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="pf-btn pf-btn-outline pf-btn-compact"
                >
                  {CASE_STUDY_LABELS.LIVE_CTA}
                  <ArrowUpRight size={14} />
                </a>
              ) : null}
            </div>
          </div>

          <p className="pf-case-detail">{project.detail}</p>

          <div className="pf-case-actions">
            <Link href={PortfolioRoute.ARCHITECTURE} className="pf-btn pf-btn-primary">
              {CASE_STUDY_LABELS.VIEW_ARCH_CTA}
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </header>

      <div className="pf-case-summary-card">
        <dl className="pf-case-dl">
          <div>
            <dt>{CASE_STUDY_LABELS.ROLE_LABEL}</dt>
            <dd>{narrative.role}</dd>
          </div>
          <div>
            <dt>{CASE_STUDY_LABELS.STACK_LABEL}</dt>
            <dd>{narrative.stack}</dd>
          </div>
        </dl>
        <div className="pf-case-diagram-pane">
          <ProjectDiagram slug={project.slug} />
        </div>
      </div>

      <div className="pf-case-grid">
        <CaseStudyToc label={CASE_STUDY_LABELS.TOC_LABEL} sections={TOC_SECTIONS} />

        <div>
          <section id="problem" className="pf-case-section">
            <div className="pf-case-label">
              <span>01 · {CASE_STUDY_LABELS.SECTION_PROBLEM_LABEL}</span>
            </div>
            <div className="pf-case-body">
              <h2>{CASE_STUDY_LABELS.SECTION_PROBLEM_TITLE}</h2>
              <p>{narrative.problem}</p>
            </div>
          </section>

          <section id="constraints" className="pf-case-section">
            <div className="pf-case-label">
              <span>02 · {CASE_STUDY_LABELS.SECTION_CONSTRAINTS_LABEL}</span>
            </div>
            <div className="pf-case-body">
              <h2>{CASE_STUDY_LABELS.SECTION_CONSTRAINTS_TITLE}</h2>
              <ul className="pf-case-list">
                {narrative.constraints.map((item) => (
                  <li key={item}>
                    <span className="pf-case-dash" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <CaseStudyArchFlow
            title={narrative.architectureTitle}
            steps={narrative.architectureSteps}
            edgeLabels={narrative.architectureEdgeLabels}
          />

          <section id="decisions" className="pf-case-section">
            <div className="pf-case-label">
              <span>04 · {CASE_STUDY_LABELS.SECTION_DECISIONS_LABEL}</span>
            </div>
            <div className="pf-case-body">
              <h2>{CASE_STUDY_LABELS.SECTION_DECISIONS_TITLE}</h2>
              <ol className="pf-decision-grid">
                {narrative.decisions.map((decision, idx) => (
                  <li key={decision} className="pf-decision-card">
                    <span className="pf-decision-index">0{idx + 1}</span>
                    {decision}
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section id="outcomes" className="pf-case-section">
            <div className="pf-case-label">
              <span>05 · {CASE_STUDY_LABELS.SECTION_OUTCOMES_LABEL}</span>
            </div>
            <div className="pf-case-body">
              <h2>{CASE_STUDY_LABELS.SECTION_OUTCOMES_TITLE}</h2>
              <ul className="pf-case-list pf-case-list-outcomes">
                {narrative.outcomes.map((outcome) => (
                  <li key={outcome}>
                    <Check size={16} className="pf-case-check" aria-hidden="true" />
                    {outcome}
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
            <span className="pf-next-eyebrow">
              {CASE_STUDY_LABELS.NEXT_LABEL} · {nextProject.indexLabel}
            </span>
            <span className="pf-next-title">{nextProject.name}</span>
          </div>
          <ArrowRight size={28} className="pf-next-arrow" />
        </Link>
      ) : null}

      <Link href={PortfolioRoute.PROJECTS} className="pf-case-back">
        <ArrowLeft size={15} />
        <span>{CASE_STUDY_LABELS.BACK_LABEL}</span>
      </Link>
    </div>
  );
}
