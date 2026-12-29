/**
 * @file ProjectCard.tsx
 * @description Bento-ready project card matching Lovable's full-bleed surface diagram placement & spotlight glow.
 */

"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import { Badge } from "@yuva-devlab/ui";
import { ArrowRight } from "lucide-react";
import { type ProjectMeta } from "@/constants/projects";
import { buildProjectRoute } from "@/constants/routes";
import { PROJECTS_COPY } from "@/lib/ui-copy/projects";
import { ProjectDiagram } from "@/features/projects/components/ProjectDiagram";

/** Interactive spotlight project card with full-bleed architectural diagram pane. */
export function ProjectCard({
  project,
  flagship = false,
  className = "",
}: {
  project: ProjectMeta;
  flagship?: boolean;
  className?: string;
}) {
  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  const caseStudyHref = buildProjectRoute(project.slug);

  return (
    <article
      className={`pf-project-card${flagship ? " pf-project-card-flagship" : ""}${className ? ` ${className}` : ""}`}
      onMouseMove={handleMouseMove}
    >
      <div className="pf-project-pane">
        <ProjectDiagram slug={project.slug} />
      </div>

      <div className="pf-project-body">
        <div className="pf-project-top">
          <Badge variant="outline" className="pf-category-pill">
            {project.category}
          </Badge>
          <span className="pf-project-index">
            {project.indexLabel} {PROJECTS_COPY.CARD_TOTAL_SUFFIX}
          </span>
        </div>

        <Link href={caseStudyHref} className="pf-project-title-link">
          {project.name}
        </Link>

        <p className="pf-project-summary">{project.summary}</p>

        <div className="pf-tag-list">
          {project.tags.map((tag) => (
            <span key={tag} className="pf-tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="pf-project-bottom">
          <Link href={caseStudyHref} className="pf-case-link">
            <span>{PROJECTS_COPY.CARD_CASE_STUDY}</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
