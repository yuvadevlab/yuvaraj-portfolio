/**
 * @file projects.ts
 * @description Project enums and structured metadata catalog for the Yuva DevLab ecosystem.
 */

import { ECOSYSTEM_APP_URLS, resolveDeployEnv } from "@/constants/profile";

const ACTIVE_APP_URLS = ECOSYSTEM_APP_URLS[resolveDeployEnv()];

/** Canonical project slugs. */
export enum ProjectSlug {
  DEVLAB_PORTAL = "devlab-portal",
  DEVLAB_AI_STUDIO = "devlab-ai-studio",
  FIN_AI = "fin-ai",
  QUANT_AI = "quant-ai",
  DEVLAB_SHARED = "devlab-shared",
}

/** Portfolio project categories used for filtering. */
export enum ProjectCategory {
  ALL = "All",
  PLATFORM = "Platform",
  AI_SYSTEMS = "AI Systems",
  FULL_STACK = "Full-Stack",
  PACKAGES = "Packages",
}

/** Deployment lifecycle status for projects. */
export enum ProjectStatus {
  LIVE = "Production",
  ACTIVE = "Active",
  PUBLISHED = "Published",
}

/** Structured project metadata. */
export interface ProjectMeta {
  readonly slug: ProjectSlug;
  readonly indexLabel: string;
  readonly name: string;
  readonly category: Exclude<ProjectCategory, ProjectCategory.ALL>;
  readonly status: ProjectStatus;
  readonly summary: string;
  readonly detail: string;
  readonly tags: readonly string[];
  readonly services: readonly string[];
  readonly liveUrl: string | null;
  readonly repoUrl: string;
  readonly featured: boolean;
  readonly flagship: boolean;
}

/** Ordered filter category tabs. */
export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  ProjectCategory.ALL,
  ProjectCategory.PLATFORM,
  ProjectCategory.AI_SYSTEMS,
  ProjectCategory.FULL_STACK,
  ProjectCategory.PACKAGES,
] as const;

/** Canonical catalog of Yuva DevLab ecosystem projects. */
export const PROJECTS_CATALOG: readonly ProjectMeta[] = [
  {
    slug: ProjectSlug.DEVLAB_PORTAL,
    indexLabel: "01",
    name: "devlab-portal",
    category: ProjectCategory.PLATFORM,
    status: ProjectStatus.LIVE,
    summary:
      "Centralized OIDC/RS256 JWKS identity provider, multi-tenant RBAC console, and SHA-256 dlk_* API key control plane.",
    detail:
      "The Identity Provider (IdP) and control plane for the Yuva DevLab ecosystem — issuing 2048-bit RS256 JWTs with thumbprint kid rotation, managing multi-tenant RBAC and allowedApps, syncing RegisteredApp lifecycle updates to AI Studio, and issuing SHA-256 hashed dlk_* M2M API keys.",
    tags: ["OIDC · RS256", "NestJS 11", "dlk_* Keys", "Prisma 7"],
    services: ["portal-web", "portal-api", "Neon DB"],
    liveUrl: ACTIVE_APP_URLS.DEVLAB_PORTAL,
    repoUrl: "https://github.com/yuvadevlab/devlab-portal",
    featured: true,
    flagship: true,
  },
  {
    slug: ProjectSlug.DEVLAB_AI_STUDIO,
    indexLabel: "02",
    name: "devlab-ai-studio",
    category: ProjectCategory.AI_SYSTEMS,
    status: ProjectStatus.LIVE,
    summary:
      "Unified AI Gateway with versioned AI profiles, AES-256-GCM BYOK vault, and batched run telemetry.",
    detail:
      "Centralized AI control plane and SSE streaming gateway decoupling consumer apps from provider SDKs — validating Portal RS256 JWTs and dlk_* M2M keys, decrypting provider keys via AES-256-GCM, routing across OpenAI/Anthropic/Gemini/Groq/Ollama with fallback chains, and ingesting AgentRun, LlmAttempt, and ToolExecution telemetry.",
    tags: ["AI Gateway", "AES-256-GCM", "AI Profiles", "Telemetry"],
    services: ["studio-web", "studio-api", "ai-gateway"],
    liveUrl: ACTIVE_APP_URLS.DEVLAB_AI_STUDIO,
    repoUrl: "https://github.com/yuvadevlab/devlab-ai-studio",
    featured: true,
    flagship: false,
  },
  {
    slug: ProjectSlug.FIN_AI,
    indexLabel: "03",
    name: "fin-ai",
    category: ProjectCategory.FULL_STACK,
    status: ProjectStatus.LIVE,
    summary:
      "Agentic personal finance platform with double-entry integer-cent ledger, two-phase AI approvals, and MCP tools.",
    detail:
      "Personal and family wealth intelligence built on a pure zero-I/O math core (@fin-ai/finance-engine), double-entry integer-cent bookkeeping, and an SSE AI Financial Advisor. Mutating actions follow a strict two-phase human-in-the-loop confirmation protocol, alongside a workspace-scoped MCP JSON-RPC endpoint (POST /mcp).",
    tags: ["Agentic Finance", "MCP Tools", "2-Phase Confirm", "AI Gateway"],
    services: ["fin-ai-web", "fin-ai-api", "Neon DB"],
    liveUrl: ACTIVE_APP_URLS.FIN_AI,
    repoUrl: "https://github.com/yuvadevlab/fin-ai",
    featured: true,
    flagship: false,
  },
  {
    slug: ProjectSlug.QUANT_AI,
    indexLabel: "04",
    name: "quant-ai",
    category: ProjectCategory.AI_SYSTEMS,
    status: ProjectStatus.LIVE,
    summary:
      "Indian-market research workstation bridging Next.js, NestJS API, and a FastAPI quant engine.",
    detail:
      "A polyglot research workstation combining delayed public market context, a PostgreSQL prediction lifecycle ledger, and explicit DataFreshness states. A dedicated Python FastAPI quant-engine computes EMA, ATR, setup scans, Black-76 options Greeks, IV solving, and scenario backtests, with read-only MCP and AI explanations via AI Studio Gateway.",
    tags: ["FastAPI", "Black-76", "NestJS", "MCP"],
    services: ["quant-ai-web", "quant-ai-api", "quant-engine"],
    liveUrl: ACTIVE_APP_URLS.QUANT_AI,
    repoUrl: "https://github.com/yuvadevlab/quant-ai",
    featured: true,
    flagship: true,
  },
  {
    slug: ProjectSlug.DEVLAB_SHARED,
    indexLabel: "05",
    name: "devlab-shared",
    category: ProjectCategory.PACKAGES,
    status: ProjectStatus.PUBLISHED,
    summary:
      "20 published npm packages across design tokens, pure CSS UI, auth SDKs, resilience, and AI/RAG primitives.",
    detail:
      "Core shared packages powering the ecosystem: @yuva-devlab/auth-client, auth-server, auth-py, ui, tokens, agent-ui, logger, errors, and resilience — plus live ui-docs and ui-storybook showcases.",
    tags: ["20 Packages", "Pure CSS UI", "Auth SDKs", "Resilience"],
    services: ["@yuva-devlab/ui", "@yuva-devlab/tokens", "@yuva-devlab/auth-*"],
    liveUrl: null,
    repoUrl: "https://github.com/yuvadevlab/devlab-shared",
    featured: false,
    flagship: false,
  },
] as const;

/** Featured projects rendered on the Home bento grid. */
export const FEATURED_PROJECTS: readonly ProjectMeta[] = PROJECTS_CATALOG.filter(
  (project) => project.featured,
);

/** Lookup a project by slug. */
export function findProjectBySlug(slug: string): ProjectMeta | undefined {
  return PROJECTS_CATALOG.find((project) => project.slug === slug);
}
