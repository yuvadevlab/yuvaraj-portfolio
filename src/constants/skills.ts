/**
 * @file skills.ts
 * @description Concise, production-verified skills matrix linked to ecosystem repositories.
 */

import { ProjectSlug } from "@/constants/projects";

/** Skill domain categories. */
export enum SkillDomain {
  LANGUAGES = "Languages",
  FRONTEND = "Frontend",
  BACKEND = "Backend & data",
  AI_SYSTEMS = "AI & LLM systems",
  CLOUD_DELIVERY = "Cloud & delivery",
}

/** Individual skill metadata with ecosystem project proof links. */
export interface SkillItem {
  readonly name: string;
  readonly projects: readonly ProjectSlug[];
}

/** Grouped domain skill set. */
export interface SkillGroup {
  readonly domain: SkillDomain;
  readonly items: readonly SkillItem[];
}

/** Canonical skills matrix matching the clean 4-per-row editorial layout. */
export const SKILLS_MATRIX: readonly SkillGroup[] = [
  {
    domain: SkillDomain.LANGUAGES,
    items: [
      {
        name: "TypeScript",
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
        projects: [ProjectSlug.DEVLAB_PORTAL, ProjectSlug.FIN_AI, ProjectSlug.DEVLAB_SHARED],
      },
      {
        name: "Python",
        projects: [ProjectSlug.QUANT_AI],
      },
      {
        name: "SQL",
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
    domain: SkillDomain.FRONTEND,
    items: [
      {
        name: "React",
        projects: [
          ProjectSlug.DEVLAB_PORTAL,
          ProjectSlug.DEVLAB_AI_STUDIO,
          ProjectSlug.FIN_AI,
          ProjectSlug.QUANT_AI,
          ProjectSlug.DEVLAB_SHARED,
        ],
      },
      {
        name: "Next.js",
        projects: [
          ProjectSlug.DEVLAB_PORTAL,
          ProjectSlug.DEVLAB_AI_STUDIO,
          ProjectSlug.FIN_AI,
          ProjectSlug.QUANT_AI,
        ],
      },
      {
        name: "Design systems",
        projects: [ProjectSlug.DEVLAB_SHARED, ProjectSlug.DEVLAB_PORTAL, ProjectSlug.FIN_AI],
      },
      {
        name: "CSS cascade layers",
        projects: [ProjectSlug.DEVLAB_SHARED, ProjectSlug.DEVLAB_PORTAL],
      },
      {
        name: "Micro-frontends",
        projects: [],
      },
      {
        name: "Vitest",
        projects: [],
      },
      {
        name: "Jest",
        projects: [],
      },
      {
        name: "Playwright",
        projects: [],
      },
    ],
  },
  {
    domain: SkillDomain.BACKEND,
    items: [
      {
        name: "NestJS",
        projects: [
          ProjectSlug.DEVLAB_PORTAL,
          ProjectSlug.DEVLAB_AI_STUDIO,
          ProjectSlug.FIN_AI,
          ProjectSlug.QUANT_AI,
        ],
      },
      {
        name: "FastAPI",
        projects: [ProjectSlug.QUANT_AI],
      },
      {
        name: ".NET",
        projects: [],
      },
      {
        name: "GraphQL",
        projects: [ProjectSlug.DEVLAB_PORTAL],
      },
      {
        name: "PostgreSQL",
        projects: [
          ProjectSlug.DEVLAB_PORTAL,
          ProjectSlug.DEVLAB_AI_STUDIO,
          ProjectSlug.FIN_AI,
          ProjectSlug.QUANT_AI,
        ],
      },
      {
        name: "MongoDB",
        projects: [],
      },
      {
        name: "Authentication",
        projects: [
          ProjectSlug.DEVLAB_PORTAL,
          ProjectSlug.DEVLAB_AI_STUDIO,
          ProjectSlug.DEVLAB_SHARED,
        ],
      },
    ],
  },
  {
    domain: SkillDomain.AI_SYSTEMS,
    items: [
      {
        name: "LLM routing",
        projects: [ProjectSlug.DEVLAB_AI_STUDIO, ProjectSlug.FIN_AI, ProjectSlug.QUANT_AI],
      },
      {
        name: "MCP tools",
        projects: [ProjectSlug.FIN_AI, ProjectSlug.QUANT_AI, ProjectSlug.DEVLAB_AI_STUDIO],
      },
      {
        name: "RAG / Vector search",
        projects: [],
      },
      {
        name: "BYOK patterns",
        projects: [ProjectSlug.DEVLAB_AI_STUDIO],
      },
      {
        name: "Observability",
        projects: [ProjectSlug.DEVLAB_AI_STUDIO, ProjectSlug.DEVLAB_SHARED],
      },
    ],
  },
  {
    domain: SkillDomain.CLOUD_DELIVERY,
    items: [
      {
        name: "AWS",
        projects: [],
      },
      {
        name: "Docker",
        projects: [
          ProjectSlug.DEVLAB_PORTAL,
          ProjectSlug.DEVLAB_AI_STUDIO,
          ProjectSlug.FIN_AI,
          ProjectSlug.QUANT_AI,
        ],
      },
      {
        name: "Kubernetes",
        projects: [],
      },
      {
        name: "Auth0",
        projects: [],
      },
      {
        name: "Terraform",
        projects: [],
      },
      {
        name: "Red Hat OpenShift",
        projects: [],
      },
      {
        name: "Cloud Run",
        projects: [
          ProjectSlug.DEVLAB_PORTAL,
          ProjectSlug.DEVLAB_AI_STUDIO,
          ProjectSlug.FIN_AI,
          ProjectSlug.QUANT_AI,
        ],
      },
      {
        name: "Vercel",
        projects: [
          ProjectSlug.DEVLAB_PORTAL,
          ProjectSlug.DEVLAB_AI_STUDIO,
          ProjectSlug.FIN_AI,
          ProjectSlug.QUANT_AI,
        ],
      },
      {
        name: "GitHub Actions",
        projects: [
          ProjectSlug.DEVLAB_PORTAL,
          ProjectSlug.DEVLAB_AI_STUDIO,
          ProjectSlug.FIN_AI,
          ProjectSlug.QUANT_AI,
          ProjectSlug.DEVLAB_SHARED,
        ],
      },
      {
        name: "Datadog",
        projects: [],
      },
    ],
  },
] as const;
