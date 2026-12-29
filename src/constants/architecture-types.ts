/**
 * @file architecture-types.ts
 * @description Enums and interfaces for the interactive ecosystem architecture topology.
 */

/** Swimlane tiers in the Yuva DevLab ecosystem topology. */
export enum ArchitectureTier {
  CLIENT = "client",
  CONTROL_PLANE = "control_plane",
  SERVICES = "services",
  INFRA = "infra",
  PACKAGES = "packages",
}

/** Flow overlay filters on the architecture diagram. */
export enum ArchitectureFlow {
  ALL = "all",
  AUTH = "auth",
  AI = "ai",
  DATA_DEPLOY = "data_deploy",
}

/** Unique identifiers for every ecosystem service and infrastructure node. */
export enum ArchitectureNodeId {
  PORTAL_WEB = "portal-web",
  STUDIO_WEB = "studio-web",
  FIN_WEB = "fin-web",
  QUANT_WEB = "quant-web",
  PORTAL_API = "portal-api",
  STUDIO_API = "studio-api",
  AI_GATEWAY = "ai-gateway",
  FIN_API = "fin-api",
  QUANT_API = "quant-api",
  QUANT_ENGINE = "quant-engine",
  NEON_DB = "neon-db",
  REDIS_CACHE = "redis-cache",
  INFISICAL = "infisical",
  RESEND = "resend",
  SHARED_PKGS = "shared-pkgs",
}

/** Metadata for a single topology node. */
export interface ArchitectureNode {
  readonly id: ArchitectureNodeId;
  readonly label: string;
  readonly subtitle: string;
  readonly port: string;
  readonly tier: ArchitectureTier;
  readonly runtime: string;
  readonly flows: readonly Exclude<ArchitectureFlow, ArchitectureFlow.ALL>[];
  readonly responsibility: string;
  readonly trustBoundary: string;
  readonly callers: readonly string[];
  readonly dependencies: readonly string[];
  readonly tradeOffs: string;
  readonly x: number;
  readonly y: number;
}

/** Directed connection between two topology nodes. */
export interface ArchitectureEdge {
  readonly id: string;
  readonly from: ArchitectureNodeId;
  readonly to: ArchitectureNodeId;
  readonly label: string;
  readonly flow: Exclude<ArchitectureFlow, ArchitectureFlow.ALL>;
}
