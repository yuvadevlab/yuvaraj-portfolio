/**
 * @file architecture.ts
 * @description Centralized UI copy and service metadata for the Architecture page.
 */

import { ProjectSlug } from "@/constants/projects";

/** Interactive node metadata shown in the simplified architecture topology & inspector. */
export interface TopologyServiceNode {
  readonly id: string;
  readonly name: string;
  readonly subtitle: string;
  readonly category: string;
  readonly runtime: string;
  readonly slug: ProjectSlug;
  readonly responsibility: string;
  readonly authFlow: string;
  readonly dependencies: readonly string[];
  readonly tradeOff: string;
}

/** Six core ecosystem nodes arranged in the simple 4-tier architecture map. */
export const TOPOLOGY_SERVICES: readonly TopologyServiceNode[] = [
  {
    id: "devlab-portal",
    name: "devlab-portal",
    subtitle: "Identity & access",
    category: "IDENTITY & ACCESS",
    runtime: "RS256 · JWKS",
    slug: ProjectSlug.DEVLAB_PORTAL,
    responsibility:
      "Central OIDC/RS256 identity provider, multi-tenant RBAC console, app registry, and SHA-256 dlk_* API key control plane.",
    authFlow:
      "Signs 2048-bit RS256 JWTs with thumbprint kid rotation; downstream apps verify via /.well-known/jwks.json.",
    dependencies: ["Neon Postgres", "Upstash Redis", "devlab-shared"],
    tradeOff:
      "Centralizes login, RBAC, and key rotation at the cost of one redirect hop during sign-in.",
  },
  {
    id: "devlab-ai-studio",
    name: "devlab-ai-studio",
    subtitle: "Console · web + API",
    category: "AI CONTROL PLANE",
    runtime: "Console · API",
    slug: ProjectSlug.DEVLAB_AI_STUDIO,
    responsibility:
      "Admin console and API managing versioned AI profiles, AES-256-GCM BYOK provider vault, monthly budgets, and run telemetry ingestion.",
    authFlow:
      "Portal SSO on web/API; verifies RS256 JWTs and scopes database queries by tenant_id.",
    dependencies: ["devlab-portal", "Neon Postgres", "devlab-shared"],
    tradeOff: "Separating config CRUD from live inference keeps streaming latency predictable.",
  },
  {
    id: "ai-gateway",
    name: "ai-gateway",
    subtitle: "SSE · LLM proxy",
    category: "INFERENCE GATEWAY",
    runtime: "SSE · LLM Proxy",
    slug: ProjectSlug.DEVLAB_AI_STUDIO,
    responsibility:
      "Dedicated SSE streaming gateway resolving active profiles, decrypting BYOK keys, discovering MCP tools, and routing across LLM providers.",
    authFlow:
      "Verifies Portal RS256 JWTs, dlk_* M2M keys, or Studio app keys before invoking models and batching telemetry.",
    dependencies: ["devlab-ai-studio", "devlab-portal", "LLM Providers"],
    tradeOff:
      "One internal gateway hop keeps provider keys, spend limits, and fallbacks out of consumer apps.",
  },
  {
    id: "fin-ai",
    name: "fin-ai",
    subtitle: "Product · agentic MCP",
    category: "PRODUCT SURFACE",
    runtime: "Ledger · MCP",
    slug: ProjectSlug.FIN_AI,
    responsibility:
      "Agentic personal finance platform with double-entry integer-cent ledger, pure math core, and two-phase AI approvals.",
    authFlow:
      "Portal SSO login; streaming chat calls ai-gateway, which invokes /mcp to propose actions for explicit confirmation.",
    dependencies: ["devlab-portal", "devlab-ai-studio", "Neon Postgres", "devlab-shared"],
    tradeOff:
      "Strict two-phase confirmation adds one user click while eliminating silent AI ledger mutations.",
  },
  {
    id: "quant-ai",
    name: "quant-ai",
    subtitle: "Product · web + API",
    category: "PRODUCT SURFACE",
    runtime: "Next.js · NestJS",
    slug: ProjectSlug.QUANT_AI,
    responsibility:
      "Indian-market research workstation with delayed public market context, prediction lifecycle ledger, SSE updates, and read-only MCP.",
    authFlow:
      "Portal SSO on web/API; forwards user Bearer token or DEVLAB_M2M_API_KEY to protected quant-engine compute routes.",
    dependencies: ["devlab-portal", "devlab-ai-studio", "quant-engine", "Neon Postgres"],
    tradeOff:
      "Separating orchestration from Python keeps web/API deploys fast and market data freshness explicit.",
  },
  {
    id: "quant-engine",
    name: "quant-engine",
    subtitle: "Python · FastAPI",
    category: "COMPUTE SERVICE",
    runtime: "Python · FastAPI",
    slug: ProjectSlug.QUANT_AI,
    responsibility:
      "Python FastAPI service computing deterministic EMA, ATR, setup scans, Black-76 options Greeks, IV solving, and backtests.",
    authFlow:
      "Protected compute routes enforce the shared DevLab auth dependency behind quant-ai's API boundary.",
    dependencies: ["Market Data Feeds", "FastAPI / Pydantic"],
    tradeOff:
      "Independent Docker image lets Python scale and deploy separately without rebuilding TypeScript apps.",
  },
  {
    id: "devlab-shared",
    name: "devlab-shared",
    subtitle: "Platform packages",
    category: "SHARED FOUNDATIONS",
    runtime: "npm · 20 pkgs",
    slug: ProjectSlug.DEVLAB_SHARED,
    responsibility:
      "20 published @yuva-devlab/* packages: tokens, pure CSS UI, auth-client/server/py, agent-ui, logger, errors, and resilience.",
    authFlow:
      "Zero direct process.env reads — all URLs, keys, and callbacks are passed explicitly by consumer apps.",
    dependencies: ["Changesets", "TypeScript", "Pure CSS"],
    tradeOff:
      "Shared packages prevent drift across repos while requiring disciplined SemVer releases.",
  },
] as const;

/** Design principle cards shown in the 12-column bento grid. */
export interface DesignPrincipleItem {
  readonly id: string;
  readonly indexLabel: string;
  readonly title: string;
  readonly description: string;
  readonly meta: string;
  readonly spanClass: "pf-col-span-7" | "pf-col-span-5";
}

/** Four ecosystem design principles matching Lovable's layout and copy. */
export const DESIGN_PRINCIPLES: readonly DesignPrincipleItem[] = [
  {
    id: "identity",
    indexLabel: "01",
    title: "Centralized RS256 identity",
    description:
      "A portal, JWKS discovery, and shared client/server packages create one verifiable identity boundary across the ecosystem.",
    meta: "RS256 · JWKS",
    spanClass: "pf-col-span-7",
  },
  {
    id: "gateway",
    indexLabel: "02",
    title: "One AI gateway pattern",
    description:
      "Provider-specific LLM requests sit behind a shared gateway, with routing, BYOK handling, and observability in one place.",
    meta: "SSE · BYOK",
    spanClass: "pf-col-span-5",
  },
  {
    id: "design-system",
    indexLabel: "03",
    title: "Shared design foundations",
    description:
      "Pure CSS cascade layers and shared tokens let products keep their own surfaces without drifting from the system.",
    meta: "@layer tokens, base, components",
    spanClass: "pf-col-span-5",
  },
  {
    id: "delivery",
    indexLabel: "04",
    title: "Safe delivery by default",
    description:
      "Dynamic monorepo CI/CD and migration discipline support steady releases while protecting existing data.",
    meta: "monorepo · zero data loss",
    spanClass: "pf-col-span-7",
  },
] as const;

/** Architecture page UI copy catalog. */
export const ARCHITECTURE_COPY = {
  SEO_TITLE: "Architecture — Yuvaraj Pattabi",
  SEO_DESCRIPTION:
    "Interactive architecture map of the Yuva DevLab ecosystem: devlab-portal, devlab-ai-studio, fin-ai, quant-ai, quant-engine, and devlab-shared.",
  BREADCRUMB_CURRENT: "architecture",
  EYEBROW: "SYSTEMS VIEW · YUVA DEVLAB",
  HEADING_LINE_ONE: "One ecosystem.",
  HEADING_LINE_TWO: "Clear boundaries.",
  SUBTITLE:
    "Products can move independently when identity, model access, and shared foundations have deliberate ownership.",
  TOPO_EYEBROW: "ECOSYSTEM TOPOLOGY",
  TOPO_HEADING: "Shared control. Independent products.",
  TOPO_SUBTITLE:
    "Select any service to see its responsibility, auth flow, dependencies and trade-off.",
  TOPO_REUSED_LABEL: "REUSED ACROSS PRODUCTS",
  TOPO_CAPTION: "Conceptual system map · not a live service-health monitor",
  TOPO_EDGE_IDENTITY: "identity",
  TOPO_EDGE_GATEWAY: "gateway",
  TOPO_EDGE_COMPUTE: "compute",
  INSPECTOR_RUNTIME_LABEL: "RUNTIME",
  INSPECTOR_RESP_LABEL: "RESPONSIBILITY",
  INSPECTOR_AUTH_LABEL: "AUTH FLOW",
  INSPECTOR_DEPS_LABEL: "KEY DEPENDENCIES",
  INSPECTOR_TRADEOFF_LABEL: "TRADE-OFF",
  INSPECTOR_LINK_LABEL: "Read case study",
  PRINCIPLES_EYEBROW: "DESIGN PRINCIPLES",
  PRINCIPLES_HEADING: "Architecture is a set of promises.",
  PRINCIPLES_SUBTITLE:
    "These are the constraints the platform is designed to keep true as it grows.",
  CTA_HEADING: "Explore the work behind the map.",
  CTA_BUTTON: "Browse project studies",
} as const;
