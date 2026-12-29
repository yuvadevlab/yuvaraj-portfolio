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
    role: "Platform Architecture · Identity · Control Plane",
    stack: "Next.js 15 · NestJS · RS256 JWKS · Prisma · Neon · Resend",
    problem:
      "Growing multiple independent applications without a shared identity foundation forces every product to duplicate auth, user access controls, and admin workflows — multiplying security surface area and UX drift.",
    constraints: [
      "Verify identity independently across separate repositories without sharing HMAC signing secrets.",
      "Centralize app registration, access requests, and admin approval workflows in one control plane.",
      "Keep email and webhook alerting zero-cost using free-tier REST integrations.",
    ],
    architectureTitle: "Asymmetric SSO & control-plane boundary",
    architectureSteps: [
      { tier: "CLIENT", name: "Consumer Web Apps", note: "Redirect with return URL" },
      { tier: "CONTROL", name: "devlab-portal API :4000", note: "RS256 JWT + JWKS" },
      { tier: "ALERTS", name: "Resend & Discord", note: "Access-request notifications" },
    ],
    decisions: [
      "Use RS256 asymmetric signing with a public JWKS endpoint so downstream APIs verify tokens autonomously.",
      "Centralize access/demo requests in Portal with throttled public submission and admin triage states.",
      "Pair shallow health checks (zero DB calls) with gated ?deep=true probes to protect Neon free-tier usage.",
    ],
    outcomes: [
      "Single trusted SSO and app control plane powering 4 deployed applications.",
      "Public self-signup replaced with auditable request-access approval workflows.",
      "Reusable auth client/server SDKs consumed uniformly across the ecosystem.",
    ],
  },
  [ProjectSlug.DEVLAB_AI_STUDIO]: {
    role: "AI Infrastructure · Gateway · Security",
    stack: "Next.js 15 · NestJS · AI Gateway :8002 · Redis · BYOK Vault",
    problem:
      "Letting every product talk directly to LLM providers scatters API keys, duplicates retry/fallback logic, and removes any central visibility into spend, rate limits, or model failures.",
    constraints: [
      "Support multiple providers behind one predictable gateway contract.",
      "Store user/app provider keys encrypted at rest with zero leakage to frontend code.",
      "Isolate config CRUD from the low-latency inference hot path.",
    ],
    architectureTitle: "Decoupled control plane and inference gateway",
    architectureSteps: [
      { tier: "CONSUMER", name: "fin-ai & quant-ai APIs", note: "Scoped app key" },
      { tier: "GATEWAY", name: "AI Gateway :8002", note: "Routing · Fallbacks · Limits" },
      { tier: "CONFIG", name: "Studio API :4002", note: "Encrypted BYOK & logs" },
    ],
    decisions: [
      "Separate Studio API (:4002) for configuration/telemetry from the dedicated AI Gateway (:8002).",
      "Enforce centralized sliding-window rate limits via Redis/Upstash.",
      "Prohibit consumer apps from creating local LlmProvider or LlmModel database tables.",
    ],
    outcomes: [
      "One unified AI gateway serving all downstream intelligent applications.",
      "Centralized BYOK encryption, routing rules, and spend observability.",
      "Instant provider/model changes without redeploying consumer products.",
    ],
  },
  [ProjectSlug.FIN_AI]: {
    role: "Full-Stack Product · AI Insights · Design System",
    stack: "Next.js 15 · NestJS · Prisma · PostgreSQL · AI Gateway",
    problem:
      "Personal finance tools often degrade into either static spreadsheets or brittle AI wrappers. Users need reliable data modeling paired with clear, responsive analytics and contextual AI forecasting.",
    constraints: [
      "Separate public SEO marketing pages cleanly from authenticated dashboard workflows.",
      "Maintain strict server-side verification and zero hydration flicker on auth CTAs.",
      "Route all AI capabilities strictly through devlab-ai-studio Gateway.",
    ],
    architectureTitle: "Multi-layer finance product architecture",
    architectureSteps: [
      { tier: "WEB", name: "fin-ai web :3001", note: "SSR marketing + dashboard" },
      { tier: "API", name: "fin-ai API :4001", note: "Domain logic & Prisma" },
      { tier: "AI", name: "AI Gateway :8002", note: "Forecasting & insights" },
    ],
    decisions: [
      "Use Next.js route groups and thin SSR page wrappers over modular feature components.",
      "Proxy access-request submissions cleanly to devlab-portal API rather than persisting locally.",
      "Centralize all user-facing copy and route parameters in typed catalogs and enums.",
    ],
    outcomes: [
      "Cohesive full-stack personal finance app with forecasting and analytics.",
      "Eliminated SSR/client auth hydration flicker for clean UX.",
      "SEO-ready marketing surface with JSON-LD and /llms.txt discovery.",
    ],
  },
  [ProjectSlug.QUANT_AI]: {
    role: "Full-Stack · Polyglot Services · Python Compute",
    stack: "Next.js 15 · NestJS · Python Engine :8003 · Docker · Cloud Run",
    problem:
      "Quantitative research workloads belong in Python, while responsive interactive dashboards and auth orchestration belong in TypeScript. Combining them inside one container creates bloated builds and tight coupling.",
    constraints: [
      "Prevent browsers from communicating directly with internal Python compute services.",
      "Deploy the Python engine independently without rebuilding Web or API containers.",
      "Preserve uniform Portal SSO and AI Gateway integration patterns.",
    ],
    architectureTitle: "Polyglot Web + Node API + Python compute split",
    architectureSteps: [
      { tier: "WEB", name: "quant-ai web :3003", note: "Screening & predictions UI" },
      { tier: "API", name: "quant-ai API :4003", note: "Auth & orchestration" },
      { tier: "COMPUTE", name: "quant-engine :8003", note: "Isolated Python service" },
    ],
    decisions: [
      "Isolate services/quant-engine with its own Dockerfile.engine and static CI path filter.",
      "Protect engine endpoints with an internal service key validated behind the Node API boundary.",
      "Keep Web and API deploys dynamically gated by transitive workspace dependency detection.",
    ],
    outcomes: [
      "Clean polyglot architecture balancing TypeScript ergonomics and Python compute.",
      "Zero unnecessary Python rebuilds on frontend or API commits.",
      "Full route-group separation with SEO, legal pages, and /llms.txt.",
    ],
  },
  [ProjectSlug.DEVLAB_SHARED]: {
    role: "Design System · SDK Architecture · Package Engineering",
    stack: "TypeScript · Pure CSS · W3C Cascade Layers · Changesets",
    problem:
      "Across 4+ repositories, copying UI components, tokens, or auth helpers creates visual inconsistency and recurring bug fixes. Published packages need strict decoupling from consumer runtime environments.",
    constraints: [
      "Zero direct process.env reads inside shared packages.",
      "Pure platform CSS with deterministic W3C cascade layer ordering.",
      "Strict file modularity (<250 lines) and acyclic package dependency graph.",
    ],
    architectureTitle: "Published npm package foundation",
    architectureSteps: [
      { tier: "TOKENS", name: "@yuva-devlab/tokens", note: "Color, space, motion vars" },
      { tier: "UI & AGENT", name: "@yuva-devlab/ui · agent-ui", note: "Pure CSS primitives" },
      { tier: "AUTH", name: "@yuva-devlab/auth-*", note: "RS256 client & server SDKs" },
    ],
    decisions: [
      "Pass all dynamic URLs, keys, and config explicitly via typed props/options.",
      "Enforce semantic component classes scoped inside @layer dl-components.",
      "Manage independent SemVer releases cleanly via Changesets with automated CI checks.",
    ],
    outcomes: [
      "Consistent visual identity and responsive breakpoints across every app.",
      "Faster delivery of new apps by reusing tested auth and UI primitives.",
      "Predictable package upgrades with zero circular dependencies.",
    ],
  },
};

/** Shared UI labels on case study pages. */
export const CASE_STUDY_LABELS = {
  BREADCRUMB_HOME: "Home",
  BREADCRUMB_PROJECTS: "Projects",
  BADGE_SUFFIX: "Case study",
  INDEX_PREFIX: "PROJECT",
  INDEX_SUFFIX: "/ 05",
  ROLE_LABEL: "ROLE / FOCUS",
  STACK_LABEL: "STACK / SYSTEMS",
  LIVE_CTA: "Live staging",
  REPO_CTA: "GitHub repo",
  SECTION_PROBLEM_TITLE: "The system needed a clearer boundary.",
  SECTION_PROBLEM_LABEL: "Problem",
  SECTION_CONSTRAINTS_TITLE: "Constraints that shaped the design.",
  SECTION_CONSTRAINTS_LABEL: "Constraints",
  SECTION_ARCH_LABEL: "Architecture",
  SECTION_DECISIONS_TITLE: "Key trade-offs & decisions.",
  SECTION_DECISIONS_LABEL: "Decisions",
  SECTION_OUTCOMES_TITLE: "What the architecture enables.",
  SECTION_OUTCOMES_LABEL: "Outcomes",
  NEXT_LABEL: "NEXT PROJECT",
  BACK_LABEL: "All projects",
  PROGRESS_ARIA: "Reading progress",
} as const;
