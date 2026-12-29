/**
 * @file skills.ts
 * @description Structured skills matrix linked to ecosystem projects for interactive highlighting.
 */

import { ProjectSlug } from "@/constants/projects";

/** Skill domain categories. */
export enum SkillDomain {
  LANGUAGES = "Languages",
  FRONTEND = "Frontend & Design Systems",
  BACKEND = "Backend & Data",
  AI_SYSTEMS = "AI & LLM Systems",
  CLOUD_DEVOPS = "Cloud & DevOps",
}

/** Individual skill metadata with proficiency and ecosystem proof. */
export interface SkillItem {
  readonly name: string;
  readonly level: string;
  readonly projects: readonly ProjectSlug[];
}

/** Grouped domain skill set. */
export interface SkillGroup {
  readonly domain: SkillDomain;
  readonly items: readonly SkillItem[];
}

/** Canonical verified skills matrix across 6+ years and the Yuva DevLab ecosystem. */
export const SKILLS_MATRIX: readonly SkillGroup[] = [
  {
    domain: SkillDomain.LANGUAGES,
    items: [
      {
        name: "TypeScript",
        level: "Primary",
        projects: [
          ProjectSlug.DEVLAB_PORTAL,
          ProjectSlug.DEVLAB_AI_STUDIO,
          ProjectSlug.FIN_AI,
          ProjectSlug.QUANT_AI,
          ProjectSlug.DEVLAB_SHARED,
        ],
      },
      {
        name: "JavaScript",
        level: "Primary",
        projects: [ProjectSlug.DEVLAB_PORTAL, ProjectSlug.FIN_AI, ProjectSlug.DEVLAB_SHARED],
      },
      {
        name: "Python",
        level: "Production",
        projects: [ProjectSlug.QUANT_AI],
      },
      {
        name: "SQL",
        level: "Production",
        projects: [
          ProjectSlug.DEVLAB_PORTAL,
          ProjectSlug.DEVLAB_AI_STUDIO,
          ProjectSlug.FIN_AI,
          ProjectSlug.QUANT_AI,
        ],
      },
      {
        name: "HTML & Pure CSS",
        level: "Primary",
        projects: [
          ProjectSlug.DEVLAB_PORTAL,
          ProjectSlug.DEVLAB_AI_STUDIO,
          ProjectSlug.FIN_AI,
          ProjectSlug.QUANT_AI,
          ProjectSlug.DEVLAB_SHARED,
        ],
      },
    ],
  },
  {
    domain: SkillDomain.FRONTEND,
    items: [
      {
        name: "Next.js (App Router)",
        level: "Primary",
        projects: [
          ProjectSlug.DEVLAB_PORTAL,
          ProjectSlug.DEVLAB_AI_STUDIO,
          ProjectSlug.FIN_AI,
          ProjectSlug.QUANT_AI,
        ],
      },
      {
        name: "React 19",
        level: "Primary",
        projects: [
          ProjectSlug.DEVLAB_PORTAL,
          ProjectSlug.DEVLAB_AI_STUDIO,
          ProjectSlug.FIN_AI,
          ProjectSlug.QUANT_AI,
          ProjectSlug.DEVLAB_SHARED,
        ],
      },
      {
        name: "W3C Cascade Layers",
        level: "Primary",
        projects: [ProjectSlug.DEVLAB_SHARED, ProjectSlug.DEVLAB_PORTAL],
      },
      {
        name: "Design Tokens",
        level: "Primary",
        projects: [ProjectSlug.DEVLAB_SHARED, ProjectSlug.DEVLAB_PORTAL, ProjectSlug.FIN_AI],
      },
      {
        name: "Accessibility & SEO",
        level: "Production",
        projects: [
          ProjectSlug.DEVLAB_PORTAL,
          ProjectSlug.DEVLAB_AI_STUDIO,
          ProjectSlug.FIN_AI,
          ProjectSlug.QUANT_AI,
        ],
      },
    ],
  },
  {
    domain: SkillDomain.BACKEND,
    items: [
      {
        name: "Node.js",
        level: "Primary",
        projects: [
          ProjectSlug.DEVLAB_PORTAL,
          ProjectSlug.DEVLAB_AI_STUDIO,
          ProjectSlug.FIN_AI,
          ProjectSlug.QUANT_AI,
        ],
      },
      {
        name: "NestJS",
        level: "Primary",
        projects: [
          ProjectSlug.DEVLAB_PORTAL,
          ProjectSlug.DEVLAB_AI_STUDIO,
          ProjectSlug.FIN_AI,
          ProjectSlug.QUANT_AI,
        ],
      },
      {
        name: "PostgreSQL (Neon)",
        level: "Production",
        projects: [
          ProjectSlug.DEVLAB_PORTAL,
          ProjectSlug.DEVLAB_AI_STUDIO,
          ProjectSlug.FIN_AI,
          ProjectSlug.QUANT_AI,
        ],
      },
      {
        name: "Prisma ORM",
        level: "Primary",
        projects: [
          ProjectSlug.DEVLAB_PORTAL,
          ProjectSlug.DEVLAB_AI_STUDIO,
          ProjectSlug.FIN_AI,
          ProjectSlug.QUANT_AI,
        ],
      },
      {
        name: "Redis & RS256 JWKS",
        level: "Production",
        projects: [ProjectSlug.DEVLAB_PORTAL, ProjectSlug.DEVLAB_AI_STUDIO],
      },
    ],
  },
  {
    domain: SkillDomain.AI_SYSTEMS,
    items: [
      {
        name: "AI Gateways",
        level: "Primary",
        projects: [ProjectSlug.DEVLAB_AI_STUDIO, ProjectSlug.FIN_AI, ProjectSlug.QUANT_AI],
      },
      {
        name: "Multi-Provider LLM Routing",
        level: "Primary",
        projects: [ProjectSlug.DEVLAB_AI_STUDIO],
      },
      {
        name: "BYOK Encryption",
        level: "Production",
        projects: [ProjectSlug.DEVLAB_AI_STUDIO],
      },
      {
        name: "Agent UI & Streaming",
        level: "Production",
        projects: [ProjectSlug.DEVLAB_SHARED, ProjectSlug.DEVLAB_AI_STUDIO],
      },
      {
        name: "Quant & Forecasting",
        level: "Production",
        projects: [ProjectSlug.FIN_AI, ProjectSlug.QUANT_AI],
      },
    ],
  },
  {
    domain: SkillDomain.CLOUD_DEVOPS,
    items: [
      {
        name: "Vercel Edge",
        level: "Primary",
        projects: [
          ProjectSlug.DEVLAB_PORTAL,
          ProjectSlug.DEVLAB_AI_STUDIO,
          ProjectSlug.FIN_AI,
          ProjectSlug.QUANT_AI,
        ],
      },
      {
        name: "Google Cloud Run",
        level: "Production",
        projects: [
          ProjectSlug.DEVLAB_PORTAL,
          ProjectSlug.DEVLAB_AI_STUDIO,
          ProjectSlug.FIN_AI,
          ProjectSlug.QUANT_AI,
        ],
      },
      {
        name: "Docker",
        level: "Production",
        projects: [
          ProjectSlug.DEVLAB_PORTAL,
          ProjectSlug.DEVLAB_AI_STUDIO,
          ProjectSlug.FIN_AI,
          ProjectSlug.QUANT_AI,
        ],
      },
      {
        name: "GitHub Actions",
        level: "Primary",
        projects: [
          ProjectSlug.DEVLAB_PORTAL,
          ProjectSlug.DEVLAB_AI_STUDIO,
          ProjectSlug.FIN_AI,
          ProjectSlug.QUANT_AI,
          ProjectSlug.DEVLAB_SHARED,
        ],
      },
      {
        name: "Infisical & Resend",
        level: "Production",
        projects: [ProjectSlug.DEVLAB_PORTAL, ProjectSlug.DEVLAB_AI_STUDIO],
      },
    ],
  },
] as const;
