/**
 * @file architecture-edges.ts
 * @description Directed edge definitions connecting ecosystem topology nodes.
 */

import {
  ArchitectureFlow,
  ArchitectureNodeId,
  type ArchitectureEdge,
} from "@/constants/architecture-types";

/** Directed edges rendered between topology nodes. */
export const ARCHITECTURE_EDGES: readonly ArchitectureEdge[] = [
  {
    id: "e-pw-pa",
    from: ArchitectureNodeId.PORTAL_WEB,
    to: ArchitectureNodeId.PORTAL_API,
    label: "login",
    flow: ArchitectureFlow.AUTH,
  },
  {
    id: "e-sw-pa",
    from: ArchitectureNodeId.STUDIO_WEB,
    to: ArchitectureNodeId.PORTAL_API,
    label: "JWKS",
    flow: ArchitectureFlow.AUTH,
  },
  {
    id: "e-fw-pa",
    from: ArchitectureNodeId.FIN_WEB,
    to: ArchitectureNodeId.PORTAL_API,
    label: "JWKS",
    flow: ArchitectureFlow.AUTH,
  },
  {
    id: "e-qw-pa",
    from: ArchitectureNodeId.QUANT_WEB,
    to: ArchitectureNodeId.PORTAL_API,
    label: "JWKS",
    flow: ArchitectureFlow.AUTH,
  },
  {
    id: "e-sw-sa",
    from: ArchitectureNodeId.STUDIO_WEB,
    to: ArchitectureNodeId.STUDIO_API,
    label: "REST",
    flow: ArchitectureFlow.DATA_DEPLOY,
  },
  {
    id: "e-fw-fa",
    from: ArchitectureNodeId.FIN_WEB,
    to: ArchitectureNodeId.FIN_API,
    label: "REST",
    flow: ArchitectureFlow.DATA_DEPLOY,
  },
  {
    id: "e-qw-qa",
    from: ArchitectureNodeId.QUANT_WEB,
    to: ArchitectureNodeId.QUANT_API,
    label: "REST",
    flow: ArchitectureFlow.DATA_DEPLOY,
  },
  {
    id: "e-fa-gw",
    from: ArchitectureNodeId.FIN_API,
    to: ArchitectureNodeId.AI_GATEWAY,
    label: "LLM",
    flow: ArchitectureFlow.AI,
  },
  {
    id: "e-qa-gw",
    from: ArchitectureNodeId.QUANT_API,
    to: ArchitectureNodeId.AI_GATEWAY,
    label: "LLM",
    flow: ArchitectureFlow.AI,
  },
  {
    id: "e-gw-sa",
    from: ArchitectureNodeId.AI_GATEWAY,
    to: ArchitectureNodeId.STUDIO_API,
    label: "BYOK",
    flow: ArchitectureFlow.AI,
  },
  {
    id: "e-qa-qe",
    from: ArchitectureNodeId.QUANT_API,
    to: ArchitectureNodeId.QUANT_ENGINE,
    label: "compute",
    flow: ArchitectureFlow.AI,
  },
  {
    id: "e-pa-db",
    from: ArchitectureNodeId.PORTAL_API,
    to: ArchitectureNodeId.NEON_DB,
    label: "SQL",
    flow: ArchitectureFlow.DATA_DEPLOY,
  },
  {
    id: "e-sa-db",
    from: ArchitectureNodeId.STUDIO_API,
    to: ArchitectureNodeId.NEON_DB,
    label: "SQL",
    flow: ArchitectureFlow.DATA_DEPLOY,
  },
  {
    id: "e-fa-db",
    from: ArchitectureNodeId.FIN_API,
    to: ArchitectureNodeId.NEON_DB,
    label: "SQL",
    flow: ArchitectureFlow.DATA_DEPLOY,
  },
  {
    id: "e-qa-db",
    from: ArchitectureNodeId.QUANT_API,
    to: ArchitectureNodeId.NEON_DB,
    label: "SQL",
    flow: ArchitectureFlow.DATA_DEPLOY,
  },
  {
    id: "e-pa-rd",
    from: ArchitectureNodeId.PORTAL_API,
    to: ArchitectureNodeId.REDIS_CACHE,
    label: "cache",
    flow: ArchitectureFlow.AUTH,
  },
  {
    id: "e-gw-rd",
    from: ArchitectureNodeId.AI_GATEWAY,
    to: ArchitectureNodeId.REDIS_CACHE,
    label: "limits",
    flow: ArchitectureFlow.AI,
  },
  {
    id: "e-pa-rs",
    from: ArchitectureNodeId.PORTAL_API,
    to: ArchitectureNodeId.RESEND,
    label: "alerts",
    flow: ArchitectureFlow.AUTH,
  },
  {
    id: "e-in-pa",
    from: ArchitectureNodeId.INFISICAL,
    to: ArchitectureNodeId.PORTAL_API,
    label: "env",
    flow: ArchitectureFlow.DATA_DEPLOY,
  },
] as const;
