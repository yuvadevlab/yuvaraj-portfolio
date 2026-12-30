/**
 * @file InteractiveSkillsMatrix.tsx
 * @description Shared Lovable-matched Skills Matrix card with interactive ecosystem proof links.
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import { findProjectBySlug } from "@/constants/projects";
import { ABOUT_EXPERIENCE_ROUTE, buildProjectRoute } from "@/constants/routes";
import { type SkillItem, SKILLS_MATRIX } from "@/constants/skills";
import { HOME_COPY } from "@/lib/ui-copy/home";

/** Shared technical skills matrix rendered on both Home and About pages. */
export function InteractiveSkillsMatrix() {
  const [selected, setSelected] = useState<SkillItem | null>(null);

  return (
    <div>
      <dl className="pf-skills-grid">
        {SKILLS_MATRIX.map((group) => (
          <div key={group.domain} className="pf-skill-group">
            <dt className="pf-skill-domain">{group.domain}</dt>
            <dd className="pf-skill-list">
              {group.items.map((skill) => {
                const isActive = selected?.name === skill.name;
                return (
                  <button
                    key={skill.name}
                    type="button"
                    className={`pf-skill-chip${isActive ? " pf-skill-chip-active" : ""}`}
                    onClick={() => setSelected(isActive ? null : skill)}
                    aria-pressed={isActive}
                  >
                    {skill.name}
                  </button>
                );
              })}
            </dd>
          </div>
        ))}
      </dl>

      {selected ? (
        <div className="pf-skill-proof" role="status">
          <div className="pf-skill-proof-links">
            <strong>{selected.name}</strong>
            {selected.projects.length > 0 ? (
              <>
                <span>— {HOME_COPY.SKILLS_PROOF_PREFIX}</span>
                {selected.projects.map((slug) => {
                  const project = findProjectBySlug(slug);
                  if (!project) return null;
                  return (
                    <Link key={slug} href={buildProjectRoute(slug)} className="pf-skill-proof-link">
                      {project.name}
                    </Link>
                  );
                })}
              </>
            ) : (
              <>
                <span>— {HOME_COPY.SKILLS_WORK_EXPERIENCE}</span>
                <Link href={ABOUT_EXPERIENCE_ROUTE} className="pf-skill-proof-link">
                  {HOME_COPY.SKILLS_VIEW_EXPERIENCE}
                </Link>
              </>
            )}
          </div>
          <button type="button" className="pf-copy-btn" onClick={() => setSelected(null)}>
            {HOME_COPY.SKILLS_CLEAR}
          </button>
        </div>
      ) : null}
    </div>
  );
}
