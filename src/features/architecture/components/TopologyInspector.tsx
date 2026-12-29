/**
 * @file TopologyInspector.tsx
 * @description Interactive layered SVG ecosystem topology with flow overlays and node inspector.
 */

"use client";

import { useState } from "react";
import {
  ARCHITECTURE_EDGES,
  ARCHITECTURE_NODES,
  ArchitectureFlow,
  ArchitectureNodeId,
  findArchitectureNode,
} from "@/constants/architecture";
import { ARCHITECTURE_COPY, FLOW_FILTER_OPTIONS } from "@/lib/ui-copy/architecture";

const NODE_WIDTH = 190;
const NODE_HEIGHT = 66;

/** Interactive layered architecture SVG diagram with flow filter and side inspector. */
export function TopologyInspector() {
  const [activeFlow, setActiveFlow] = useState<ArchitectureFlow>(ArchitectureFlow.ALL);
  const [selectedId, setSelectedId] = useState<ArchitectureNodeId>(ArchitectureNodeId.PORTAL_API);

  const selectedNode = findArchitectureNode(selectedId);

  const isNodeActive = (id: ArchitectureNodeId): boolean => {
    if (activeFlow === ArchitectureFlow.ALL) return true;
    const node = findArchitectureNode(id);
    return node.flows.includes(activeFlow);
  };

  const getNodeCenter = (id: ArchitectureNodeId): { cx: number; cy: number } => {
    const node = findArchitectureNode(id);
    const width = id === ArchitectureNodeId.SHARED_PKGS ? 560 : NODE_WIDTH;
    return { cx: node.x + width / 2, cy: node.y + NODE_HEIGHT / 2 };
  };

  return (
    <div>
      <div className="pf-filter-bar">
        <div className="pf-filter-tabs" role="group" aria-label={ARCHITECTURE_COPY.FILTER_ARIA}>
          {FLOW_FILTER_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`pf-filter-tab${activeFlow === option.id ? " pf-filter-tab-active" : ""}`}
              aria-pressed={activeFlow === option.id}
              onClick={() => setActiveFlow(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="pf-arch-layout">
        <div className="pf-topology-frame">
          <svg
            viewBox="0 0 960 576"
            className="pf-topology-svg"
            role="img"
            aria-label={ARCHITECTURE_COPY.SVG_ARIA}
          >
            <rect x="20" y="16" width="920" height="110" rx="12" className="pf-swimlane-bg" />
            <text x="34" y="34" className="pf-swimlane-label">
              {ARCHITECTURE_COPY.SWIMLANE_CLIENT}
            </text>

            <rect x="20" y="138" width="920" height="106" rx="12" className="pf-swimlane-bg" />
            <text x="34" y="154" className="pf-swimlane-label">
              {ARCHITECTURE_COPY.SWIMLANE_CONTROL}
            </text>

            <rect x="20" y="256" width="920" height="106" rx="12" className="pf-swimlane-bg" />
            <text x="34" y="272" className="pf-swimlane-label">
              {ARCHITECTURE_COPY.SWIMLANE_SERVICES}
            </text>

            <rect x="20" y="374" width="920" height="100" rx="12" className="pf-swimlane-bg" />
            <text x="34" y="390" className="pf-swimlane-label">
              {ARCHITECTURE_COPY.SWIMLANE_INFRA}
            </text>

            <rect x="20" y="484" width="920" height="82" rx="12" className="pf-swimlane-bg" />
            <text x="34" y="500" className="pf-swimlane-label">
              {ARCHITECTURE_COPY.SWIMLANE_SHARED}
            </text>

            {ARCHITECTURE_EDGES.map((edge) => {
              const start = getNodeCenter(edge.from);
              const end = getNodeCenter(edge.to);
              const midY = (start.cy + end.cy) / 2;
              const isMatch = activeFlow === ArchitectureFlow.ALL || edge.flow === activeFlow;
              const isTouchingSelected = edge.from === selectedId || edge.to === selectedId;
              const edgeClass = isMatch
                ? isTouchingSelected || activeFlow !== ArchitectureFlow.ALL
                  ? "pf-edge-line pf-edge-active"
                  : "pf-edge-line"
                : "pf-edge-line pf-edge-dim";

              return (
                <path
                  key={edge.id}
                  d={`M ${start.cx} ${start.cy} C ${start.cx} ${midY}, ${end.cx} ${midY}, ${end.cx} ${end.cy}`}
                  className={edgeClass}
                />
              );
            })}

            {ARCHITECTURE_NODES.map((node) => {
              const isShared = node.id === ArchitectureNodeId.SHARED_PKGS;
              const width = isShared ? 560 : NODE_WIDTH;
              const height = isShared ? 56 : NODE_HEIGHT;
              const isSelected = selectedId === node.id;
              const active = isNodeActive(node.id);
              const groupClass = `pf-node-group${isSelected ? " pf-node-selected" : ""}${active ? "" : " pf-node-dim"}`;

              return (
                <g
                  key={node.id}
                  className={groupClass}
                  transform={`translate(${node.x}, ${node.y})`}
                  onClick={() => setSelectedId(node.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedId(node.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`${node.label} ${node.port}`}
                >
                  <rect width={width} height={height} rx="9" className="pf-node-rect" />
                  <text x="12" y={isShared ? 23 : 25} className="pf-node-title">
                    {node.label}
                  </text>
                  <text x="12" y={isShared ? 40 : 44} className="pf-node-sub">
                    {node.subtitle}
                  </text>
                  <text x={width - 12} y={24} textAnchor="end" className="pf-node-port">
                    {node.port}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <aside className="pf-inspector" aria-live="polite">
          <span className="pf-eyebrow">{ARCHITECTURE_COPY.INSPECTOR_EYEBROW}</span>
          <h2 className="pf-inspector-title">
            {selectedNode.label}
            <span className="pf-inspector-port">{selectedNode.port}</span>
          </h2>
          <p className="pf-inspector-desc">{selectedNode.responsibility}</p>

          <div className="pf-inspector-block">
            <div className="pf-inspector-key">{ARCHITECTURE_COPY.INSPECTOR_RUNTIME}</div>
            <div className="pf-inspector-val">{selectedNode.runtime}</div>
          </div>

          <div className="pf-inspector-block">
            <div className="pf-inspector-key">{ARCHITECTURE_COPY.INSPECTOR_TRUST}</div>
            <div className="pf-inspector-val">{selectedNode.trustBoundary}</div>
          </div>

          <div className="pf-inspector-block">
            <div className="pf-inspector-key">{ARCHITECTURE_COPY.INSPECTOR_CALLERS}</div>
            <div className="pf-inspector-val">{selectedNode.callers.join(" · ")}</div>
          </div>

          <div className="pf-inspector-block">
            <div className="pf-inspector-key">{ARCHITECTURE_COPY.INSPECTOR_DEPS}</div>
            <div className="pf-inspector-val">{selectedNode.dependencies.join(" · ")}</div>
          </div>

          <div className="pf-inspector-block">
            <div className="pf-inspector-key">{ARCHITECTURE_COPY.INSPECTOR_TRADEOFF}</div>
            <div className="pf-inspector-val">{selectedNode.tradeOffs}</div>
          </div>
        </aside>
      </div>
    </div>
  );
}
