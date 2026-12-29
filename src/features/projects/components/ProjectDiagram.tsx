/**
 * @file ProjectDiagram.tsx
 * @description Lovable-matched full-bleed architectural diagrams with animated teal flow-line connectors.
 */

import { ProjectSlug } from "@/constants/projects";
import {
  AiStudioDiagram,
  FinAiDiagram,
  QuantAiDiagram,
} from "@/features/projects/components/ProjectDiagramSvgs";

/** Full-bleed diagram component rendered inside each project card's surface pane. */
export function ProjectDiagram({ slug }: { slug: ProjectSlug }) {
  if (slug === ProjectSlug.DEVLAB_PORTAL) {
    return (
      <div className="pf-dg-portal">
        <div className="pf-dg-jwt">
          <div className="pf-dg-jwt-top">
            <span className="pf-dg-mono-muted">token</span>
            <span className="pf-dg-mono-teal">alg: RS256</span>
          </div>
          <div className="pf-dg-jwt-bar" aria-hidden="true">
            <span className="pf-dg-seg-a" />
            <span className="pf-dg-seg-b" />
            <span className="pf-dg-seg-c" />
          </div>
        </div>

        <div className="pf-dg-jwks-line">
          <span className="pf-dg-jwks-dash" />
          <span className="pf-dg-mono-muted">/.well-known/jwks.json</span>
          <span className="pf-dg-jwks-dash" />
        </div>

        <div className="pf-dg-services">
          {["devlab-ai-studio", "fin-ai", "quant-ai"].map((service) => (
            <div key={service} className="pf-dg-service-row">
              <span className="pf-dg-mono-fg">{service}</span>
              <span className="pf-dg-mono-teal">✓ verified</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (slug === ProjectSlug.DEVLAB_AI_STUDIO) return <AiStudioDiagram />;
  if (slug === ProjectSlug.FIN_AI) return <FinAiDiagram />;
  if (slug === ProjectSlug.QUANT_AI) return <QuantAiDiagram />;

  return (
    <div className="pf-dg-stack" aria-hidden="true">
      {[
        { name: "tokens", accent: true, left: "0px", right: "36px" },
        { name: "auth-client", accent: false, left: "12px", right: "24px" },
        { name: "auth-server", accent: false, left: "24px", right: "12px" },
        { name: "agent-ui", accent: false, left: "36px", right: "0px" },
      ].map((pkg) => (
        <div
          key={pkg.name}
          className="pf-dg-stack-row"
          style={{ marginLeft: pkg.left, marginRight: pkg.right }}
        >
          <div
            className={pkg.accent ? "pf-dg-stack-pill pf-dg-stack-pill-accent" : "pf-dg-stack-pill"}
          >
            {pkg.name}
          </div>
        </div>
      ))}
    </div>
  );
}
