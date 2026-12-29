/**
 * @file InteractiveSystemsPreview.tsx
 * @description Exact Lovable HTML/SVG hybrid system-map card with orthogonal bypass connectors and auto-cycle.
 */

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectSlug } from "@/constants/projects";
import { buildProjectRoute } from "@/constants/routes";
import { HOME_COPY } from "@/lib/ui-copy/home";

interface SystemMapNode {
  readonly slug: ProjectSlug;
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly left: string;
  readonly top: string;
}

const SYSTEM_MAP_NODES: readonly SystemMapNode[] = [
  {
    slug: ProjectSlug.DEVLAB_PORTAL,
    title: "Portal SSO",
    subtitle: "RS256 · JWKS",
    description:
      "Centralized asymmetric SSO, app registry, and access-request workflows powering 4 apps.",
    left: "50%",
    top: "10.75%",
  },
  {
    slug: ProjectSlug.DEVLAB_AI_STUDIO,
    title: "AI Gateway",
    subtitle: ":8002",
    description: "Multi-provider LLM routing with BYOK encryption and observability.",
    left: "50%",
    top: "38.17%",
  },
  {
    slug: ProjectSlug.FIN_AI,
    title: "FinAI",
    subtitle: "forecasting",
    description:
      "Personal finance intelligence combining cashflow forecasting and multi-service APIs.",
    left: "19.5%",
    top: "65.59%",
  },
  {
    slug: ProjectSlug.QUANT_AI,
    title: "QuantAI",
    subtitle: "engine :8003",
    description: "Quantitative research web app, NestJS API, and isolated Python compute engine.",
    left: "80.5%",
    top: "65.59%",
  },
  {
    slug: ProjectSlug.DEVLAB_SHARED,
    title: "Design System",
    subtitle: "devlab-shared",
    description: "Shared tokens, auth-client, auth-server and agent-ui packages.",
    left: "50%",
    top: "90.32%",
  },
] as const;

const SYSTEM_MAP_EDGES: readonly {
  readonly id: string;
  readonly from: ProjectSlug;
  readonly to: ProjectSlug;
  readonly d: string;
}[] = [
  {
    id: "portal-gw",
    from: ProjectSlug.DEVLAB_PORTAL,
    to: ProjectSlug.DEVLAB_AI_STUDIO,
    d: "M200 40 V142",
  },
  {
    id: "gw-fin",
    from: ProjectSlug.DEVLAB_AI_STUDIO,
    to: ProjectSlug.FIN_AI,
    d: "M200 142 V176 Q200 190 186 190 H92 Q78 190 78 204 V244",
  },
  {
    id: "gw-quant",
    from: ProjectSlug.DEVLAB_AI_STUDIO,
    to: ProjectSlug.QUANT_AI,
    d: "M200 142 V176 Q200 190 214 190 H308 Q322 190 322 204 V244",
  },
  {
    id: "gw-design",
    from: ProjectSlug.DEVLAB_AI_STUDIO,
    to: ProjectSlug.DEVLAB_SHARED,
    d: "M200 142 V336",
  },
  {
    id: "portal-fin",
    from: ProjectSlug.DEVLAB_PORTAL,
    to: ProjectSlug.FIN_AI,
    d: "M200 40 H96 Q78 40 78 58 V244",
  },
  {
    id: "portal-quant",
    from: ProjectSlug.DEVLAB_PORTAL,
    to: ProjectSlug.QUANT_AI,
    d: "M200 40 H304 Q322 40 322 58 V244",
  },
  {
    id: "design-fin",
    from: ProjectSlug.DEVLAB_SHARED,
    to: ProjectSlug.FIN_AI,
    d: "M200 336 H96 Q78 336 78 318 V244",
  },
  {
    id: "design-quant",
    from: ProjectSlug.DEVLAB_SHARED,
    to: ProjectSlug.QUANT_AI,
    d: "M200 336 H304 Q322 336 322 318 V244",
  },
] as const;

const CYCLE_INTERVAL_MS = 3200;

/** Interactive 4-tier hero system-map matching Lovable's HTML/SVG hybrid composition. */
export function InteractiveSystemsPreview() {
  const [activeSlug, setActiveSlug] = useState<ProjectSlug>(ProjectSlug.DEVLAB_AI_STUDIO);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActiveSlug((current) => {
        const index = SYSTEM_MAP_NODES.findIndex((node) => node.slug === current);
        const nextIndex = (index + 1) % SYSTEM_MAP_NODES.length;
        return SYSTEM_MAP_NODES[nextIndex]?.slug ?? ProjectSlug.DEVLAB_PORTAL;
      });
    }, CYCLE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [paused]);

  const active =
    SYSTEM_MAP_NODES.find((node) => node.slug === activeSlug) ??
    (SYSTEM_MAP_NODES[1] as SystemMapNode);

  return (
    <aside
      className="pf-sysmap-card pf-hero-reveal-2"
      aria-label={HOME_COPY.PREVIEW_EYEBROW}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="pf-sysmap-head">
        <span>{HOME_COPY.PREVIEW_HEADER_TITLE}</span>
        <span className="pf-sysmap-live">
          <span className="pf-status-dot-wrap" aria-hidden="true">
            <span className="pf-status-dot-ping" />
            <span className="pf-status-dot" />
          </span>
          {HOME_COPY.PREVIEW_STATUS}
        </span>
      </div>

      <div className="pf-sysmap-stage">
        <svg viewBox="0 0 400 372" className="pf-sysmap-svg" aria-hidden="true">
          {SYSTEM_MAP_EDGES.map((edge) => {
            const isActive = edge.from === activeSlug || edge.to === activeSlug;
            return (
              <path
                key={edge.id}
                d={edge.d}
                vectorEffect="non-scaling-stroke"
                className={isActive ? "pf-sysmap-edge-active" : "pf-sysmap-edge-idle"}
              />
            );
          })}
        </svg>

        {SYSTEM_MAP_NODES.map((node) => {
          const isActive = node.slug === activeSlug;
          return (
            <button
              key={node.slug}
              type="button"
              style={{ left: node.left, top: node.top }}
              className={`pf-sysmap-btn${isActive ? " pf-sysmap-btn-active" : ""}`}
              onClick={() => setActiveSlug(node.slug)}
              onMouseEnter={() => setActiveSlug(node.slug)}
              aria-pressed={isActive}
            >
              <span className="pf-sysmap-btn-title">{node.title}</span>
              <span className="pf-sysmap-btn-sub">{node.subtitle}</span>
            </button>
          );
        })}
      </div>

      <div key={active.slug} className="pf-sysmap-foot pf-sysmap-foot-swap" aria-live="polite">
        <p className="pf-sysmap-desc">{active.description}</p>
        <Link href={buildProjectRoute(active.slug)} className="pf-sysmap-link">
          <span>open /{active.slug}</span>
          <ArrowRight size={13} />
        </Link>
      </div>
    </aside>
  );
}
