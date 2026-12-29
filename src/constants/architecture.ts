/**
 * @file architecture.ts
 * @description Barrel export and lookup helper for the ecosystem architecture topology.
 */

import { ARCHITECTURE_NODES } from "@/constants/architecture-nodes";
import { type ArchitectureNode, type ArchitectureNodeId } from "@/constants/architecture-types";

export {
  ArchitectureFlow,
  ArchitectureNodeId,
  ArchitectureTier,
  type ArchitectureEdge,
  type ArchitectureNode,
} from "@/constants/architecture-types";
export { ARCHITECTURE_EDGES } from "@/constants/architecture-edges";
export { ARCHITECTURE_NODES } from "@/constants/architecture-nodes";

/** Lookup a node definition by ID. */
export function findArchitectureNode(id: ArchitectureNodeId): ArchitectureNode {
  return (
    ARCHITECTURE_NODES.find((node) => node.id === id) ?? (ARCHITECTURE_NODES[0] as ArchitectureNode)
  );
}
