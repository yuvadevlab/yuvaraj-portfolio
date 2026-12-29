/**
 * @file CaseStudyToc.tsx
 * @description Sticky case-study table of contents with IntersectionObserver scroll-spy highlight.
 */

"use client";

import { useEffect, useState } from "react";

export interface TocSectionItem {
  readonly id: string;
  readonly label: string;
}

/** Sticky sidebar nav highlighting the section currently in view. */
export function CaseStudyToc({
  label,
  sections,
}: {
  label: string;
  sections: readonly TocSectionItem[];
}) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");

  useEffect(() => {
    const targets = sections
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const topEntry = visible[0];
        if (topEntry?.target.id) {
          setActiveId(topEntry.target.id);
        }
      },
      { rootMargin: "-96px 0px -55% 0px", threshold: 0.05 },
    );

    for (const el of targets) observer.observe(el);
    return () => observer.disconnect();
  }, [sections]);

  return (
    <aside className="pf-case-aside">
      <nav className="pf-case-toc" aria-label={label}>
        <p className="pf-case-toc-label">{label}</p>
        <ul className="pf-case-toc-list">
          {sections.map((section) => {
            const isActive = section.id === activeId;
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={isActive ? "pf-case-toc-link pf-case-toc-active" : "pf-case-toc-link"}
                  onClick={() => setActiveId(section.id)}
                >
                  {section.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
