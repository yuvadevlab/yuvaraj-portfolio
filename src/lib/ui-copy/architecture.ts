/**
 * @file architecture.ts
 * @description Centralized UI copy for the detailed Architecture showcase page.
 */

import { ArchitectureFlow } from "@/constants/architecture";

/** Flow filter button descriptor. */
export interface FlowFilterOption {
  readonly id: ArchitectureFlow;
  readonly label: string;
}

/** Flow filter chips above the interactive topology SVG. */
export const FLOW_FILTER_OPTIONS: readonly FlowFilterOption[] = [
  { id: ArchitectureFlow.ALL, label: "All Flows" },
  { id: ArchitectureFlow.AUTH, label: "Auth / SSO Flow" },
  { id: ArchitectureFlow.AI, label: "AI Inference Flow" },
  { id: ArchitectureFlow.DATA_DEPLOY, label: "Data & CI/CD Flow" },
] as const;

/** Detailed architectural pillar card metadata. */
export interface ArchitecturePillar {
  readonly indexLabel: string;
  readonly tag: string;
  readonly title: string;
  readonly description: string;
  readonly invariants: readonly string[];
}

/** Core architectural pillars rendered beneath the topology. */
export const ARCHITECTURE_PILLARS: readonly ArchitecturePillar[] = [
  {
    indexLabel: "01",
    tag: "IDENTITY",
    title: "Centralized RS256 JWKS SSO",
    description:
      "devlab-portal holds the private signing key and publishes rotating public keys via JWKS. Consumer apps verify tokens locally with zero shared secrets.",
    invariants: [
      "Asymmetric RS256 signatures across independent repos",
      "Throttled access requests with Resend + Discord alerts",
      "Unified session cookies & clean return-URL redirects",
    ],
  },
  {
    indexLabel: "02",
    tag: "AI INFRA",
    title: "Unified AI Gateway (:8002)",
    description:
      "Every intelligent app routes LLM inference through one gateway backed by Studio's encrypted BYOK vault, centralized rate limits, and spend telemetry.",
    invariants: [
      "Zero duplicated LlmProvider tables in consumer apps",
      "Redis-backed sliding-window rate & budget checks",
      "Provider fallbacks decoupled from product deploys",
    ],
  },
  {
    indexLabel: "03",
    tag: "UI SYSTEM",
    title: "Pure CSS W3C Cascade Layers",
    description:
      "Published @yuva-devlab/tokens and @yuva-devlab/ui enforce deterministic @layer dl-* ordering, semantic component classes, and zero runtime env coupling.",
    invariants: [
      "Canonical breakpoints: <640 / 640–767 / 768–1023 / 1024+",
      "Modular stylesheets under 250 lines per file",
      "Light & dark tonal elevation driven by CSS variables",
    ],
  },
  {
    indexLabel: "04",
    tag: "DELIVERY",
    title: "Dynamic CI/CD & Safe Migrations",
    description:
      "Reusable GitHub Actions dynamically inspect the workspace dependency graph so only affected services deploy, guarded by destructive-SQL Prisma gates.",
    invariants: [
      "Zero hardcoded packages/* lists in deploy workflows",
      "Unpooled DIRECT_URL for Prisma advisory lock safety",
      "Shallow /health default to protect Neon free-tier quota",
    ],
  },
] as const;

/** Detailed lifecycle sequence flows. */
export interface LifecycleSequence {
  readonly id: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly steps: readonly {
    readonly step: string;
    readonly actor: string;
    readonly action: string;
  }[];
}

/** Three core request/delivery lifecycles shown below the topology. */
export const LIFECYCLE_SEQUENCES: readonly LifecycleSequence[] = [
  {
    id: "sso-flow",
    eyebrow: "SEQUENCE 01",
    title: "Cross-App RS256 JWKS Authentication",
    steps: [
      {
        step: "1",
        actor: "Browser",
        action: "Requests protected route on FinAI or QuantAI web app.",
      },
      {
        step: "2",
        actor: "devlab-portal",
        action: "Authenticates user and issues RS256-signed JWT cookie.",
      },
      {
        step: "3",
        actor: "Downstream API",
        action: "Verifies JWT signature locally against cached JWKS public keys.",
      },
      {
        step: "4",
        actor: "Access Control",
        action: "Enforces role & app allow-list without calling Portal on every request.",
      },
    ],
  },
  {
    id: "ai-flow",
    eyebrow: "SEQUENCE 02",
    title: "AI Gateway Inference & BYOK Resolution",
    steps: [
      {
        step: "1",
        actor: "Domain API",
        action: "Calls AI Gateway (:8002) with scoped app API key & prompt payload.",
      },
      {
        step: "2",
        actor: "Redis Limiter",
        action: "Checks per-app sliding-window quota and rate limits.",
      },
      {
        step: "3",
        actor: "Studio Vault",
        action: "Resolves routing rule and decrypts provider BYOK key in memory.",
      },
      {
        step: "4",
        actor: "Telemetry",
        action: "Streams response back and records usage metrics centrally.",
      },
    ],
  },
  {
    id: "cicd-flow",
    eyebrow: "SEQUENCE 03",
    title: "Dynamic Monorepo Deploy & Safe DB Migrate",
    steps: [
      {
        step: "1",
        actor: "GitHub Actions",
        action: "Builds transitive workspace dependency graph from package.json files.",
      },
      {
        step: "2",
        actor: "Change Gate",
        action: "Skips unaffected web/API deploys automatically on unrelated commits.",
      },
      {
        step: "3",
        actor: "SQL Safety Gate",
        action: "Blocks DROP, TRUNCATE, or broad DELETE migrations automatically.",
      },
      {
        step: "4",
        actor: "Cloud Run / Vercel",
        action: "Fetches Infisical secrets, runs migrate deploy, then rolls out container.",
      },
    ],
  },
] as const;

/** Architecture page UI copy catalog. */
export const ARCHITECTURE_COPY = {
  SEO_TITLE: "Architecture — Yuvaraj Pattabi",
  SEO_DESCRIPTION:
    "Detailed interactive topology of the Yuva DevLab ecosystem: Portal SSO, AI Gateway (:8002), Python Quant Engine (:8003), Neon Postgres, Redis, Infisical, and CI/CD.",
  BREADCRUMB_HOME: "Home",
  BREADCRUMB_CURRENT: "Architecture",
  EYEBROW: "SYSTEMS TOPOLOGY & INVARIANTS",
  HEADING: "How the ecosystem fits together.",
  SUBTITLE:
    "Every web app, API, compute service, vault, and shared package arranged by trust boundary. Filter active flows or click any node to inspect runtime trade-offs.",
  SVG_ARIA: "Interactive Yuva DevLab ecosystem architecture topology",
  FILTER_ARIA: "Filter architecture data flows",
  SWIMLANE_CLIENT: "CLIENT & EDGE (VERCEL)",
  SWIMLANE_CONTROL: "CONTROL PLANE & GATEWAY",
  SWIMLANE_SERVICES: "DOMAIN APIS & COMPUTE",
  SWIMLANE_INFRA: "DATA, SECRETS & ALERTS",
  SWIMLANE_SHARED: "SHARED PACKAGES",
  INSPECTOR_EYEBROW: "NODE INSPECTOR",
  INSPECTOR_RUNTIME: "Runtime",
  INSPECTOR_TRUST: "Trust Boundary",
  INSPECTOR_CALLERS: "Upstream Callers",
  INSPECTOR_DEPS: "Dependencies",
  INSPECTOR_TRADEOFF: "Key Trade-off",
  PILLARS_EYEBROW: "DESIGN PILLARS",
  PILLARS_HEADING: "Four invariants across every repository.",
  LIFECYCLE_EYEBROW: "REQUEST & DELIVERY LIFECYCLES",
  LIFECYCLE_HEADING: "End-to-end execution paths.",
  CTA_HEADING: "Want to walk through these trade-offs live?",
  CTA_BUTTON: "Start a conversation",
} as const;
