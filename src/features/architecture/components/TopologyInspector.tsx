/**
 * @file TopologyInspector.tsx
 * @description Simple interactive 4-tier ecosystem map with animated dashed connectors and sticky inspector.
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  BrainCircuit,
  ChartLine,
  Cpu,
  LockKeyhole,
  Network,
  Wallet,
} from "lucide-react";
import { buildProjectRoute } from "@/constants/routes";
import {
  ARCHITECTURE_COPY,
  TOPOLOGY_SERVICES,
  type TopologyServiceNode,
} from "@/lib/ui-copy/architecture";

function ServiceIcon({ id }: { id: string }) {
  switch (id) {
    case "devlab-portal":
      return <LockKeyhole size={18} />;
    case "devlab-ai-studio":
      return <BrainCircuit size={18} />;
    case "ai-gateway":
      return <Network size={18} />;
    case "fin-ai":
      return <Wallet size={18} />;
    case "quant-ai":
      return <ChartLine size={18} />;
    case "quant-engine":
      return <Cpu size={18} />;
    default:
      return <Boxes size={18} />;
  }
}

function NodeButton({
  node,
  active,
  onSelect,
}: {
  node: TopologyServiceNode;
  active: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-controls="service-inspector"
      className={`pf-topo-node${active ? " pf-topo-node-active" : ""}`}
      onClick={() => onSelect(node.id)}
    >
      <span className={`pf-topo-icon${active ? " pf-topo-icon-active" : ""}`} aria-hidden="true">
        <ServiceIcon id={node.id} />
      </span>
      <span className="pf-topo-node-text">
        <span className="pf-topo-node-name">{node.name}</span>
        <span className="pf-topo-node-sub">{node.subtitle}</span>
      </span>
    </button>
  );
}

/** Interactive 4-tier architecture map paired with a sticky service inspector card. */
export function TopologyInspector() {
  const [selectedId, setSelectedId] = useState<string>("devlab-portal");

  const getNode = (id: string) =>
    TOPOLOGY_SERVICES.find((node) => node.id === id) ??
    (TOPOLOGY_SERVICES[0] as TopologyServiceNode);

  const selected = getNode(selectedId);

  return (
    <div className="pf-arch-layout">
      <div className="pf-topo-card">
        <div className="pf-topo-stage">
          <div className="pf-topo-tier-center">
            <NodeButton
              node={getNode("devlab-portal")}
              active={selectedId === "devlab-portal"}
              onSelect={setSelectedId}
            />
          </div>

          <div className="pf-topo-vlink" aria-hidden="true">
            <svg viewBox="0 0 8 56" className="pf-topo-vsvg">
              <path d="M4 0V56" className="pf-topo-flow-path" />
            </svg>
            <span className="pf-topo-pill">{ARCHITECTURE_COPY.TOPO_EDGE_IDENTITY}</span>
          </div>

          <div className="pf-topo-tier-center">
            <NodeButton
              node={getNode("devlab-ai-studio")}
              active={selectedId === "devlab-ai-studio"}
              onSelect={setSelectedId}
            />
          </div>

          <div className="pf-topo-vlink" aria-hidden="true">
            <svg viewBox="0 0 8 56" className="pf-topo-vsvg">
              <path d="M4 0V56" className="pf-topo-flow-path" />
            </svg>
            <span className="pf-topo-pill">{ARCHITECTURE_COPY.TOPO_EDGE_GATEWAY}</span>
          </div>

          <div className="pf-topo-tier-center">
            <NodeButton
              node={getNode("ai-gateway")}
              active={selectedId === "ai-gateway"}
              onSelect={setSelectedId}
            />
          </div>

          <div className="pf-topo-fork" aria-hidden="true">
            <svg viewBox="0 0 100 56" preserveAspectRatio="none" className="pf-topo-fork-svg">
              <path
                d="M50 0V28H25V56"
                vectorEffect="non-scaling-stroke"
                className="pf-topo-flow-path"
              />
              <path
                d="M50 0V28H75V56"
                vectorEffect="non-scaling-stroke"
                className="pf-topo-flow-path"
              />
            </svg>
          </div>

          <div className="pf-topo-products-grid">
            <NodeButton
              node={getNode("fin-ai")}
              active={selectedId === "fin-ai"}
              onSelect={setSelectedId}
            />

            <div className="pf-topo-quant-col">
              <NodeButton
                node={getNode("quant-ai")}
                active={selectedId === "quant-ai"}
                onSelect={setSelectedId}
              />
              <div className="pf-topo-vlink" aria-hidden="true">
                <svg viewBox="0 0 8 56" className="pf-topo-vsvg">
                  <path d="M4 0V56" className="pf-topo-flow-path" />
                </svg>
                <span className="pf-topo-pill">{ARCHITECTURE_COPY.TOPO_EDGE_COMPUTE}</span>
              </div>
              <NodeButton
                node={getNode("quant-engine")}
                active={selectedId === "quant-engine"}
                onSelect={setSelectedId}
              />
            </div>
          </div>

          <div className="pf-topo-shared-wrap">
            <p className="pf-topo-shared-label">{ARCHITECTURE_COPY.TOPO_REUSED_LABEL}</p>
            <div className="pf-topo-shared-node">
              <NodeButton
                node={getNode("devlab-shared")}
                active={selectedId === "devlab-shared"}
                onSelect={setSelectedId}
              />
            </div>
          </div>
        </div>

        <p className="pf-topo-caption">{ARCHITECTURE_COPY.TOPO_CAPTION}</p>
      </div>

      <aside id="service-inspector" className="pf-inspector" aria-live="polite">
        <div className="pf-inspector-head">
          <div>
            <span className="pf-inspector-cat">{selected.category}</span>
            <h3 className="pf-inspector-title">{selected.name}</h3>
          </div>
          <div className="pf-inspector-port-col">
            <span className="pf-inspector-key">{ARCHITECTURE_COPY.INSPECTOR_RUNTIME_LABEL}</span>
            <span className="pf-inspector-port">{selected.runtime}</span>
          </div>
        </div>

        <dl className="pf-inspector-dl">
          <div>
            <dt>{ARCHITECTURE_COPY.INSPECTOR_RESP_LABEL}</dt>
            <dd>{selected.responsibility}</dd>
          </div>
          <div>
            <dt>{ARCHITECTURE_COPY.INSPECTOR_AUTH_LABEL}</dt>
            <dd>{selected.authFlow}</dd>
          </div>
          <div>
            <dt>{ARCHITECTURE_COPY.INSPECTOR_DEPS_LABEL}</dt>
            <dd className="pf-inspector-chips">
              {selected.dependencies.map((dep) => (
                <span key={dep} className="pf-inspector-chip">
                  {dep}
                </span>
              ))}
            </dd>
          </div>
          <div>
            <dt>{ARCHITECTURE_COPY.INSPECTOR_TRADEOFF_LABEL}</dt>
            <dd>{selected.tradeOff}</dd>
          </div>
        </dl>

        <div className="pf-inspector-foot">
          <Link href={buildProjectRoute(selected.slug)} className="pf-case-link">
            {ARCHITECTURE_COPY.INSPECTOR_LINK_LABEL}
            <ArrowRight size={14} />
          </Link>
        </div>
      </aside>
    </div>
  );
}
