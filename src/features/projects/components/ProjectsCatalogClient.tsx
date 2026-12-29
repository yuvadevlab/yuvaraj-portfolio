/**
 * @file ProjectsCatalogClient.tsx
 * @description Filterable project catalog synced with URL search params.
 */

"use client";

import { useState } from "react";
import { PROJECT_CATEGORIES, ProjectCategory, PROJECTS_CATALOG } from "@/constants/projects";
import { PROJECTS_COPY } from "@/lib/ui-copy/projects";
import { ProjectCard } from "@/features/projects/components/ProjectCard";

/** Interactive filter tabs and grid for the Projects page. */
export function ProjectsCatalogClient({
  initialCategory = ProjectCategory.ALL,
}: {
  initialCategory?: ProjectCategory;
}) {
  const [active, setActive] = useState<ProjectCategory>(initialCategory);

  const visible =
    active === ProjectCategory.ALL
      ? PROJECTS_CATALOG
      : PROJECTS_CATALOG.filter((item) => item.category === active);

  const countLabel =
    visible.length === 1 ? PROJECTS_COPY.COUNT_SINGULAR : PROJECTS_COPY.COUNT_PLURAL;

  return (
    <>
      <div className="pf-filter-bar">
        <div className="pf-filter-tabs" role="group" aria-label={PROJECTS_COPY.FILTER_GROUP_ARIA}>
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`pf-filter-tab${active === category ? " pf-filter-tab-active" : ""}`}
              aria-pressed={active === category}
              onClick={() => setActive(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <span className="pf-filter-count">
          {String(visible.length).padStart(2, "0")} {countLabel}
        </span>
      </div>

      {visible.length === 0 ? (
        <p className="pf-project-summary">{PROJECTS_COPY.EMPTY_STATE}</p>
      ) : (
        <div className="pf-bento-grid">
          {visible.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              flagship={active === ProjectCategory.ALL && index === 0}
            />
          ))}
        </div>
      )}
    </>
  );
}
