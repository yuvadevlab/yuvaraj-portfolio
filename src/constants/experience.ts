/**
 * @file experience.ts
 * @description Structured career timeline and engineering principles data for the About page.
 */

/** Career timeline entry. */
export interface ExperienceEntry {
  readonly id: string;
  readonly period: string;
  readonly role: string;
  readonly organization: string;
  readonly isCurrent?: boolean;
  readonly highlights: readonly string[];
  readonly tags: readonly string[];
}

/** Engineering principle entry. */
export interface PrincipleEntry {
  readonly indexLabel: string;
  readonly title: string;
  readonly description: string;
}

/** Real career timeline entries. */
export const EXPERIENCE_TIMELINE: readonly ExperienceEntry[] = [
  {
    id: "northern-lights",
    period: "Sept 2025 — Present",
    role: "System Analyst",
    organization: "Northern Lights Technology Development",
    isCurrent: true,
    highlights: [],
    tags: [
      "Next.js",
      "Node.js",
      "NestJS",
      "GraphQL",
      "MongoDB",
      "AWS",
      "Terraform",
      "Datadog",
      "Design systems",
    ],
  },
  {
    id: "kaay-labs",
    period: "Aug 2022 — Sept 2025",
    role: "Software Engineer",
    organization: "Kaay Labs",
    highlights: [],
    tags: [
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "Python",
      "FastAPI",
      "LLM integrations",
      "MySQL",
      "MS SQL",
      "MongoDB",
      "AWS",
      "Red Hat OpenShift",
      "Docker",
    ],
  },
  {
    id: "innovasphere-infotech",
    period: "Jul 2021 — Aug 2022",
    role: "Associate Software Engineer",
    organization: "Innovasphere Infotech",
    highlights: [],
    tags: ["React", "Node.js", "Express", "ASP.NET", "MS SQL"],
  },
] as const;

/** Core engineering principles matching Lovable's 2x2 editorial grid. */
export const ENGINEERING_PRINCIPLES: readonly PrincipleEntry[] = [
  {
    indexLabel: "01",
    title: "Start with the boundary",
    description:
      "Make ownership, trust, and service responsibilities clear before adding abstractions.",
  },
  {
    indexLabel: "02",
    title: "Build the whole path",
    description:
      "Treat product surfaces, APIs, data, and operations as one experience—not separate handoffs.",
  },
  {
    indexLabel: "03",
    title: "Make failure legible",
    description: "Design for useful observability and safe recovery, not only the happy path.",
  },
  {
    indexLabel: "04",
    title: "Prefer durable choices",
    description:
      "Choose tools and patterns that make future changes understandable and reversible.",
  },
] as const;
