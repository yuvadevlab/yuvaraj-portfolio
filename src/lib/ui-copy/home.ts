/**
 * @file home.ts
 * @description Centralized UI copy for the Home landing page.
 */

import { ArchitectureNodeId } from "@/constants/architecture";
import { EXPERIENCE_YEARS_LABEL, getExperienceYears } from "@/constants/site";

/** Hero preview node shortcut metadata. */
export interface HeroPreviewItem {
  readonly id: ArchitectureNodeId;
  readonly shortLabel: string;
  readonly runtimeLabel: string;
}

/** Highlighted nodes shown inside the interactive Hero Systems Preview. */
export const HERO_PREVIEW_NODES: readonly HeroPreviewItem[] = [
  { id: ArchitectureNodeId.PORTAL_API, shortLabel: "Portal SSO", runtimeLabel: "RS256 · SSO" },
  { id: ArchitectureNodeId.AI_GATEWAY, shortLabel: "AI Gateway", runtimeLabel: "SSE · LLM" },
  { id: ArchitectureNodeId.FIN_API, shortLabel: "FinAI API", runtimeLabel: "Ledger · MCP" },
  { id: ArchitectureNodeId.QUANT_ENGINE, shortLabel: "Quant Engine", runtimeLabel: "FastAPI" },
  { id: ArchitectureNodeId.SHARED_PKGS, shortLabel: "devlab-shared", runtimeLabel: "npm" },
] as const;

/** Expertise row descriptor. */
export interface ExpertiseItem {
  readonly indexLabel: string;
  readonly title: string;
  readonly description: string;
  readonly meta: string;
}

/** Core engineering expertise pillars on Home. */
export const EXPERTISE_ITEMS: readonly ExpertiseItem[] = [
  {
    indexLabel: "01",
    title: "Full-stack architecture",
    description:
      "Product-minded frontend systems and dependable service boundaries, designed to evolve together.",
    meta: "frontend · services · APIs",
  },
  {
    indexLabel: "02",
    title: "Distributed systems & auth",
    description: "Shared identity, RS256 JWKS SSO, and clear trust boundaries across applications.",
    meta: "RS256 · JWKS · SSO",
  },
  {
    indexLabel: "03",
    title: "AI engineering",
    description:
      "Provider-agnostic LLM routing, BYOK patterns, and the observability production systems need.",
    meta: "ai-gateway · BYOK",
  },
  {
    indexLabel: "04",
    title: "Cloud & safe delivery",
    description:
      "Practical CI/CD, migration discipline, and delivery workflows built to protect existing data.",
    meta: "CI/CD · migrations",
  },
] as const;

/** Signal band stat item. */
export interface SignalStat {
  readonly value: string;
  readonly suffix: string;
  readonly lineOne: string;
  readonly lineTwo: string;
}

/** Engineering signals stat strip items. */
export const SIGNAL_STATS: readonly SignalStat[] = [
  {
    value: String(getExperienceYears()),
    suffix: "+",
    lineOne: "years building",
    lineTwo: "software systems",
  },
  { value: "05", suffix: "", lineOne: "connected apps", lineTwo: "and packages" },
  { value: "01", suffix: "", lineOne: "unified AI", lineTwo: "gateway layer" },
  { value: "RS256", suffix: "", lineOne: "JWKS single", lineTwo: "sign-on" },
] as const;

/** Home page UI copy catalog. */
export const HOME_COPY = {
  SEO_TITLE: "Yuvaraj Pattabi — Senior Software & AI Engineer",
  SEO_DESCRIPTION: `Senior Software & AI Engineer with ${EXPERIENCE_YEARS_LABEL} years building full-stack platforms, distributed systems, and production AI infrastructure. Creator of the Yuva DevLab ecosystem.`,
  STATUS_BADGE: "Open to Senior Software & AI Engineer Roles",
  EYEBROW: "YUVA DEVLAB · ENGINEERING PORTFOLIO",
  HERO_HEADING_PREFIX: "Building systems",
  HERO_HEADING_ACCENT: "that hold up",
  HERO_HEADING_SUFFIX: "in production.",
  HERO_SUBTITLE: `I’m Yuvaraj Pattabi — a Senior Software & AI Engineer with ${EXPERIENCE_YEARS_LABEL} years building full-stack platforms, distributed systems, and production AI infrastructure. Creator of the Yuva DevLab ecosystem.`,
  HERO_CTA_PRIMARY: "View projects",
  HERO_CTA_SECONDARY: "Get in touch",
  HERO_FOOTNOTE: "Thoughtful architecture. High-craft UI. Safe delivery.",
  PREVIEW_EYEBROW: "LIVE ECOSYSTEM TOPOLOGY",
  HERO_LINE_ONE: "Building",
  HERO_LINE_TWO: "systems",
  HERO_ACCENT_ONE: "that",
  HERO_ACCENT_TWO: "hold up",
  HERO_LINE_THREE: "in",
  HERO_LINE_FOUR: "production.",
  HERO_BIO_PREFIX: "I’m ",
  HERO_BIO_NAME: "Yuvaraj Pattabi",
  HERO_BIO_SUFFIX: ` — a Senior Software & AI Engineer with ${EXPERIENCE_YEARS_LABEL} years building full-stack platforms, distributed systems, and production AI infrastructure. Creator of the Yuva DevLab ecosystem.`,
  PREVIEW_STATUS: "explore",
  PREVIEW_HEADER_TITLE: "yuva-devlab / system-map",
  PREVIEW_HINT: "Select a service to inspect its runtime boundary",
  PREVIEW_CALLERS_LABEL: "Callers:",
  PREVIEW_LINK_LABEL: "Open full topology",
  PROJECTS_EYEBROW: "SELECTED WORK",
  PROJECTS_HEADING: "Built to work together.",
  PROJECTS_LEDE:
    "A cohesive ecosystem of web apps, NestJS APIs, an AI gateway, a Python engine, and published npm foundations.",
  PROJECTS_ALL_LINK: "All projects",
  SKILLS_EYEBROW: "TECHNICAL STACK",
  SKILLS_HEADING: "Skills proven in production.",
  SKILLS_LEDE: "Hover or click any skill to highlight which ecosystem repositories use it.",
  SKILLS_CLEAR: "Clear filter",
  SKILLS_PROOF_PREFIX: "Used in:",
  SKILLS_WORK_EXPERIENCE: "Production experience across work roles",
  SKILLS_VIEW_EXPERIENCE: "View experience",
  EXPERTISE_EYEBROW: "How I work",
  EXPERTISE_HEADING: "Engineering, end to end.",
  EXPERTISE_LEDE: "A systems view from product surface to production infrastructure.",
  SIGNAL_LABEL: "Engineering signals",
  CTA_EYEBROW: "NEXT STEP",
  CTA_HEADING: "Interested in working together?",
  CTA_DESCRIPTION: "Let’s talk about the systems you’re building and where I can help.",
  CTA_PRIMARY: "Contact me",
  CTA_SECONDARY: "Explore architecture",
} as const;
