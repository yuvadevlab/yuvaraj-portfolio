/**
 * @file case-studies.ts
 * @description Detailed engineering narratives for each ecosystem project case study.
 */

import { ProjectSlug } from "@/constants/projects";

/** Structured case-study narrative content. */
export interface CaseStudyNarrative {
  readonly role: string;
  readonly stack: string;
  readonly problem: string;
  readonly constraints: readonly string[];
  readonly architectureTitle: string;
  readonly architectureEdgeLabels: readonly [string, string];
  readonly architectureSteps: readonly {
    readonly tier: string;
    readonly name: string;
    readonly note: string;
  }[];
  readonly decisions: readonly string[];
  readonly outcomes: readonly string[];
}

/** Case-study narrative map keyed by ProjectSlug. */
export const CASE_STUDY_NARRATIVES: Readonly<Record<ProjectSlug, CaseStudyNarrative>> = {
  [ProjectSlug.DEVLAB_PORTAL]: {
    role: "Identity Provider · OIDC/JWKS · Control Plane",
    stack: "Next.js 15 · NestJS 11 · RS256 JWKS · Prisma 7 · Upstash Redis",
    problem:
      "Growing multiple independent applications without a shared identity foundation forces every product to duplicate auth, RBAC, M2M keys, and app lifecycle management — multiplying security surface area and UX drift.",
    constraints: [
      "Verify identity independently across separate repositories without sharing HMAC signing secrets.",
      "Support multi-tenant RBAC, per-user allowedApps claims, and zero-downtime RSA key rotation.",
      "Issue scoped M2M API keys without ever storing plaintext secrets in PostgreSQL.",
    ],
    architectureTitle: "Asymmetric OIDC/JWKS & M2M control-plane boundary",
    architectureEdgeLabels: ["sign in", "sync & verify"],
    architectureSteps: [
      { tier: "CLIENT", name: "Consumer Web Apps", note: "Redirect /login?app=*" },
      { tier: "CONTROL", name: "portal-api", note: "RS256 JWKS · dlk_* keys" },
      { tier: "SYNC", name: "Redis & AI Studio", note: "Pub/Sub & app sync" },
    ],
    decisions: [
      "Use asymmetric RS256 signing so each app verifies logins on its own.",
      "Store hashed M2M API keys with scoped permissions and rate limits.",
      "Sync app registry updates straight from Portal to AI Studio automatically.",
    ],
    outcomes: [
      "Single OIDC/JWKS authority serving web apps, APIs, and M2M services.",
      "Unified /apps registry, /team RBAC console, /iam key manager, and /audit log.",
      "Shared auth client/server SDKs consumed cleanly across the ecosystem.",
    ],
  },
  [ProjectSlug.DEVLAB_AI_STUDIO]: {
    role: "AI Infrastructure · Streaming Gateway · Telemetry",
    stack: "Next.js 15 · NestJS · ai-gateway · AES-256-GCM · Prisma",
    problem:
      "Letting every product talk directly to LLM providers scatters API keys, duplicates retry/fallback logic, and removes any central visibility into spend, token latency, or agent tool executions.",
    constraints: [
      "Route OpenAI, Anthropic, Google Gemini, Groq, and Ollama behind one streaming contract.",
      "Encrypt upstream provider credentials at rest using AES-256-GCM (STUDIO_MASTER_KEY).",
      "Authenticate both Portal RS256 JWTs and M2M dlk_* API keys with tenant isolation.",
    ],
    architectureTitle: "Decoupled control plane and SSE streaming gateway",
    architectureEdgeLabels: ["verify", "ingest"],
    architectureSteps: [
      { tier: "AUTH", name: "portal-api & studio-api", note: "RS256 / dlk_* + profiles" },
      { tier: "GATEWAY", name: "ai-gateway", note: "SSE · Fallbacks · TTL cache" },
      { tier: "LEDGER", name: "Telemetry Ingest", note: "AgentRun · LlmAttempt" },
    ],
    decisions: [
      "Split config and encrypted keys (studio-api) from live streaming (ai-gateway).",
      "Batch run, latency, and tool telemetry asynchronously off the chat path.",
      "Verify Portal logins and app API keys centrally before routing to models.",
    ],
    outcomes: [
      "One unified AI gateway serving streaming chat and agent profiles across apps.",
      "Versioned prompts, model pricing catalog, monthly app budgets, and run feedback ledger.",
      "Zero duplicate provider key management or LLM tables in consumer apps.",
    ],
  },
  [ProjectSlug.FIN_AI]: {
    role: "Agentic Finance · Pure Math Core · MCP",
    stack: "Next.js 15 · NestJS 11 · @fin-ai/finance-engine · MCP · AI Gateway",
    problem:
      "Consumer finance apps are either passive historical charts or AI chat wrappers that hallucinate arithmetic and risk mutating financial records silently without user review.",
    constraints: [
      "LLMs never perform arithmetic — every figure comes from a pure zero-I/O TypeScript math core.",
      "Store monetary values as 64-bit integer cents with double-entry bookkeeping.",
      "Never let the AI advisor execute state mutations without explicit user confirmation.",
    ],
    architectureTitle: "Dual-input agentic finance & two-phase confirmation",
    architectureEdgeLabels: ["stream", "confirm"],
    architectureSteps: [
      { tier: "INPUT", name: "Manual Form or Chat", note: "/ai-advisor SSE stream" },
      { tier: "AI + MCP", name: "ai-gateway · POST /mcp", note: "Tool proposal cards" },
      { tier: "LEDGER", name: "fin-ai-api (Postgres)", note: "2-phase Confirm/Reject" },
    ],
    decisions: [
      "Run all financial math in a pure, tested engine — never inside the LLM.",
      "Require explicit user confirmation before the AI saves any ledger change.",
      "Expose workspace finance tools cleanly over MCP for agentic workflows.",
    ],
    outcomes: [
      "Zero-hallucination financial calculations paired with conversational UX.",
      "Safe human-in-the-loop audit history (PROPOSED, CONFIRMED, REJECTED) for AI mutations.",
      "Starter prompts and streaming completions synced directly from DevLab AI Studio.",
    ],
  },
  [ProjectSlug.QUANT_AI]: {
    role: "Polyglot Research Workstation · FastAPI Compute · MCP",
    stack: "Next.js 15 · NestJS · FastAPI · Black-76 · SSE · MCP",
    problem:
      "Quantitative indicators, options pricing, and scenario backtesting belong in Python, while responsive screening UIs and prediction lifecycle persistence belong in TypeScript. Blending them blurs data-freshness and deployment boundaries.",
    constraints: [
      "Never present delayed public quotes or modeled option values as live exchange prints.",
      "Keep the browser isolated from the internal Python FastAPI quant-engine.",
      "Route Research Assistant inference exclusively through ai-gateway.",
    ],
    architectureTitle: "Polyglot Web + NestJS API + FastAPI quant engine",
    architectureEdgeLabels: ["orchestrate", "compute"],
    architectureSteps: [
      { tier: "WEB", name: "quant-ai-web", note: "Workstation & SSE UI" },
      { tier: "API", name: "quant-ai-api", note: "Ledger · Freshness · MCP" },
      { tier: "COMPUTE", name: "quant-engine", note: "Black-76 · EMA/ATR · Scan" },
    ],
    decisions: [
      "Keep heavy indicators, options math, and backtests in Python (quant-engine).",
      "Label every quote clearly by data freshness — never disguise delayed data.",
      "Stream live job and prediction updates over SSE backed by PostgreSQL.",
    ],
    outcomes: [
      "Honest, auditable Indian-market research workstation with zero brokerage execution coupling.",
      "Independent Python engine Docker builds gated separately from Web/API CI.",
      "Read-only MCP endpoint (POST /api/v1/mcp) exposing research tools cleanly.",
    ],
  },
  [ProjectSlug.DEVLAB_SHARED]: {
    role: "Design System · Core Contracts · AI/RAG Packages",
    stack: "TypeScript · 20 Packages · Pure CSS · Pino · Changesets",
    problem:
      "As multiple apps evolve, repeated UI and identity primitives drift. Shared packages let individual products move faster while keeping the ecosystem consistent.",
    constraints: [
      "Share foundations without erasing each product's boundaries.",
      "Keep visual tokens and shared UI patterns consistent.",
      "Provide auth helpers for both client and server contexts.",
    ],
    architectureTitle: "Build once, ship across every app.",
    architectureEdgeLabels: ["published to", "used across"],
    architectureSteps: [
      { tier: "foundation", name: "devlab-shared", note: "Tokens · UI · Auth · Agent UI" },
      { tier: "registry", name: "npm packages", note: "Versioned with Changesets" },
      { tier: "all apps", name: "every repo", note: "portal · studio · fin · quant" },
    ],
    decisions: [
      "Separate reusable design-system assets from individual apps.",
      "Package tokens, auth-client, auth-server, and agent-ui for reuse.",
      "Treat shared packages as explicit platform infrastructure.",
    ],
    outcomes: [
      "A shared design system and token foundation.",
      "Reusable client/server auth packages.",
      "Common agent UI components across the ecosystem.",
    ],
  },
};

/** Shared UI labels on case study pages. */
export const CASE_STUDY_LABELS = {
  BREADCRUMB_HOME: "home",
  BREADCRUMB_PROJECTS: "projects",
  BADGE_SUFFIX: "case study",
  INDEX_PREFIX: "project",
  INDEX_SUFFIX: "/ 05",
  TOC_LABEL: "On this page",
  ROLE_LABEL: "ROLE / FOCUS",
  STACK_LABEL: "STACK / SYSTEMS",
  LIVE_CTA: "Live staging",
  REPO_CTA: "GitHub repo",
  VIEW_ARCH_CTA: "View ecosystem architecture",
  SECTION_PROBLEM_TITLE: "The system needed a clearer boundary.",
  SECTION_PROBLEM_LABEL: "Problem",
  SECTION_CONSTRAINTS_TITLE: "Constraints that shaped the design.",
  SECTION_CONSTRAINTS_LABEL: "Constraints",
  SECTION_ARCH_LABEL: "Architecture",
  SECTION_ARCH_CAPTION: "A simplified view of the system boundary described in this case study.",
  SECTION_DECISIONS_TITLE: "Key trade-offs & decisions.",
  SECTION_DECISIONS_LABEL: "Decisions",
  SECTION_OUTCOMES_TITLE: "What the architecture enables.",
  SECTION_OUTCOMES_LABEL: "Outcomes",
  NEXT_LABEL: "NEXT PROJECT",
  BACK_LABEL: "All projects",
  PROGRESS_ARIA: "Reading progress",
} as const;
