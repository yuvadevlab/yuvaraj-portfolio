/**
 * @file InteractiveSkillsMatrix.tsx
 * @description Domain-grouped skills matrix where selecting a skill links to the repos proving it.
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import { findProjectBySlug } from "@/constants/projects";
import { buildProjectRoute } from "@/constants/routes";
import { type SkillItem, SKILLS_MATRIX } from "@/constants/skills";
import { HOME_COPY } from "@/lib/ui-copy/home";

/** Interactive technical skills matrix with ecosystem project proof links. */
export function InteractiveSkillsMatrix() {
  const [selected, setSelected] = useState<SkillItem | null>(null);

  return (
    <div>
      <div className="pf-skills-grid">
        {SKILLS_MATRIX.map((group) => (
          <div key={group.domain} className="pf-skill-group">
            <span className="pf-skill-domain">{group.domain}</span>
            <div className="pf-skill-list">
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
                    <span>{skill.name}</span>
                    <span className="pf-skill-level">{skill.level}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {selected ? (
        <div className="pf-skill-proof" role="status">
          <div className="pf-skill-proof-links">
            <strong>{selected.name}</strong>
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
          </div>
          <button type="button" className="pf-copy-btn" onClick={() => setSelected(null)}>
            {HOME_COPY.SKILLS_CLEAR}
          </button>
        </div>
      ) : null}
    </div>
  );
}
