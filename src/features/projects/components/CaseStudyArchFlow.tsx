/**
 * @file CaseStudyArchFlow.tsx
 * @description Horizontal three-tier architecture flow diagram with animated teal connectors.
 */

import { CASE_STUDY_LABELS } from "@/lib/ui-copy/case-studies";

export interface ArchFlowStep {
  readonly tier: string;
  readonly name: string;
  readonly note: string;
}

/** Renders Section 03 architecture cards joined by animated dashed teal connectors. */
export function CaseStudyArchFlow({
  title,
  steps,
  edgeLabels,
}: {
  title: string;
  steps: readonly ArchFlowStep[];
  edgeLabels: readonly [string, string];
}) {
  return (
    <section id="architecture" className="pf-case-section">
      <div className="pf-case-label">
        <span>03 · {CASE_STUDY_LABELS.SECTION_ARCH_LABEL}</span>
      </div>
      <div className="pf-case-body">
        <h2>{title}</h2>
        <figure className="pf-case-arch-figure">
          <div className="pf-case-flow">
            {steps.map((step, idx) => (
              <div key={step.name} className="pf-case-flow-segment">
                <div className="pf-case-flow-step">
                  <span className="pf-case-flow-tier">{step.tier}</span>
                  <strong>{step.name}</strong>
                  <span className="pf-case-flow-note">{step.note}</span>
                </div>
                {idx < steps.length - 1 ? (
                  <div className="pf-case-flow-connector" aria-hidden="true">
                    <span className="pf-case-flow-edge-label">{edgeLabels[idx]}</span>
                    <svg viewBox="0 0 96 8" preserveAspectRatio="none" className="pf-case-flow-svg">
                      <path
                        d="M0 4H96"
                        fill="none"
                        stroke="var(--teal)"
                        strokeWidth="1.5"
                        className="pf-flow-line"
                      />
                    </svg>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
          <figcaption className="pf-case-arch-caption">
            {CASE_STUDY_LABELS.SECTION_ARCH_CAPTION}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
