/**
 * @file projects.ts
 * @description Project enums and structured metadata catalog for the Yuva DevLab ecosystem.
 */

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
    summary: "Centralized RS256 JWKS SSO, multi-app control plane, and access-request management.",
    detail:
      "The identity and control-plane core for the entire Yuva DevLab ecosystem — unifying asymmetric RS256 JWKS single sign-on, app registry, admin workflows, and centralized access requests with free Resend and Discord notifications.",
    tags: ["RS256 JWKS", "Next.js 15", "NestJS", "PostgreSQL"],
    services: ["Web :3000", "API :4000", "Neon DB"],
    liveUrl: "https://portal-staging-yuvadevlab.vercel.app",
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
      "Unified AI Gateway (:8002), multi-provider LLM routing, BYOK encryption, and telemetry.",
    detail:
      "A centralized AI infrastructure layer that decouples consumer applications from model provider SDKs — offering encrypted BYOK key vaults, unified OpenAI-compatible routing, rate limiting, and request observability.",
    tags: ["AI Gateway :8002", "BYOK", "LLM Routing", "Redis"],
    services: ["Web :3002", "API :4002", "Gateway :8002"],
    liveUrl: "https://ai-studio-staging-yuvadevlab.vercel.app",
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
      "AI-powered personal finance platform with forecasting, analytics, and multi-service backend.",
    detail:
      "End-to-end personal finance intelligence pairing interactive dashboards, cashflow forecasting, and AI-assisted insights on top of shared domain packages, Portal SSO, and the unified AI Gateway.",
    tags: ["Next.js", "Forecasting", "Prisma", "AI Gateway"],
    services: ["Web :3001", "API :4001", "Neon DB"],
    liveUrl: "https://fin-ai-staging-yuvadevlab.vercel.app",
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
      "Quantitative research and prediction platform bridging Next.js, Node API, and Python engine.",
    detail:
      "A polyglot research system separating interactive visualization (Next.js) and orchestration (Node API) from a dedicated Python quantitative compute service (:8003) deployed independently on Cloud Run.",
    tags: ["Next.js", "Node API", "Python :8003", "Cloud Run"],
    services: ["Web :3003", "API :4003", "Engine :8003"],
    liveUrl: "https://quant-ai-staging-yuvadevlab.vercel.app",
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
      "Published npm foundations: design tokens, pure CSS UI primitives, auth SDKs, and agent UI.",
    detail:
      "The shared package ecosystem published to npm under @yuva-devlab/* — providing zero-env-coupling design tokens, W3C cascade-layer UI primitives, RS256 auth client/server SDKs, and composable agent chat interfaces.",
    tags: ["Tokens", "Pure CSS UI", "Auth SDKs", "Agent UI"],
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
