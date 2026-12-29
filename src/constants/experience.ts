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
  readonly summary: string;
  readonly highlights: readonly string[];
}

/** Engineering principle entry. */
export interface PrincipleEntry {
  readonly indexLabel: string;
  readonly title: string;
  readonly description: string;
}

/** Experience timeline entries (replace placeholder org names with final resume details). */
export const EXPERIENCE_TIMELINE: readonly ExperienceEntry[] = [
  {
    id: "yuva-devlab",
    period: "2024 — Present",
    role: "Creator & Senior Software / AI Engineer",
    organization: "Yuva DevLab (Independent Ecosystem)",
    summary:
      "Architected and shipped a multi-app AI & distributed systems ecosystem unifying identity, inference, design systems, and automated delivery.",
    highlights: [
      "Built centralized RS256 JWKS SSO and app control plane (devlab-portal) powering 4 deployed apps.",
      "Designed a unified AI Gateway (:8002) with encrypted BYOK vaults, rate limits, and provider fallbacks.",
      "Authored published @yuva-devlab/* packages using pure CSS W3C cascade layers and zero-env isolation.",
      "Implemented dynamic transitive GitHub Actions change detection and zero-data-loss Prisma migrations.",
    ],
  },
  {
    id: "senior-role",
    period: "2022 — Present",
    role: "Senior Software Engineer",
    organization: "Add Company Name",
    summary:
      "Leading full-stack architecture, performance optimization, and resilient backend services for production web applications.",
    highlights: [
      "Replace with 2–3 concrete impact bullets (scale, latency, reliability, or delivery metrics).",
      "Owned end-to-end feature design across frontend architecture, API contracts, and data modeling.",
    ],
  },
  {
    id: "software-engineer",
    period: "2020 — 2022",
    role: "Software Engineer",
    organization: "Add Company Name",
    summary:
      "Built modern React/TypeScript web experiences, REST APIs, and automated CI checks across cross-functional product teams.",
    highlights: [
      "Replace with key shipping milestones and systems improvements.",
      "Partnered with design and product teams to raise accessibility, reliability, and code quality.",
    ],
  },
] as const;

/** Core engineering principles. */
export const ENGINEERING_PRINCIPLES: readonly PrincipleEntry[] = [
  {
    indexLabel: "01",
    title: "Clear boundaries beat clever hacks",
    description:
      "Separate identity, AI routing, compute engines, and UI primitives so each layer evolves safely without cascading breakage.",
  },
  {
    indexLabel: "02",
    title: "Design craft is a technical differentiator",
    description:
      "In an era where generating basic APIs is trivial, resilient typography, responsiveness, and tactile interaction quality set products apart.",
  },
  {
    indexLabel: "03",
    title: "Protect data and production defaults",
    description:
      "Fail-closed deployment gates, destructive SQL guards, shallow health checks, and least-privilege secrets keep small teams moving safely.",
  },
  {
    indexLabel: "04",
    title: "Automate the boring graph",
    description:
      "Derive CI/CD deploy targets from real dependency graphs instead of hand-maintained lists that silently drift over time.",
  },
] as const;
