/**
 * @file about.ts
 * @description Centralized UI copy for the About page.
 */

import { EXPERIENCE_YEARS_LABEL } from "@/constants/site";

export const ABOUT_COPY = {
  SEO_TITLE: "About — Yuvaraj Pattabi",
  SEO_DESCRIPTION: `About Yuvaraj Pattabi: ${EXPERIENCE_YEARS_LABEL} years across full-stack products, distributed systems, and production AI infrastructure.`,
  BREADCRUMB_CURRENT: "about",
  EYEBROW: "About · engineering approach",
  HEADING_LINE_ONE: "Thoughtful software,",
  HEADING_LINE_TWO: "built for real conditions.",
  BIO: `I’m Yuvaraj Pattabi, a Senior Software & AI Engineer with ${EXPERIENCE_YEARS_LABEL} years across full-stack products, distributed systems, and production AI infrastructure. I created the Yuva DevLab ecosystem to explore how shared platform foundations can make independent products more coherent.`,
  AVAILABILITY: "Available for senior software and AI engineering roles",
  TIMELINE_EYEBROW: "EXPERIENCE",
  TIMELINE_HEADING: "Where I’ve worked.",
  TIMELINE_BADGE: "sample entries",
  TIMELINE_CURRENT: "current",
  PRINCIPLES_EYEBROW: "ENGINEERING PRINCIPLES",
  PRINCIPLES_HEADING: "Calm systems thinking.",
  SKILLS_EYEBROW: "SKILLS MATRIX",
  SKILLS_HEADING: "Tools in the system.",
  EDUCATION_EYEBROW: "EDUCATION",
  EDUCATION_HEADING: "Academic background.",
  CTA_HEADING: "Good systems begin with a useful conversation.",
  CTA_SUBTITLE: "Share the product, platform, or engineering challenge on your mind.",
  CTA_PRIMARY: "Get in touch",
} as const;
