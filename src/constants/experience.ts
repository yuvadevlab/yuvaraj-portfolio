/**
 * @file experience.ts
 * @description Structured career timeline and engineering principles data for the About page.
 */

/** Structured timeline highlight, optionally led by a highlighted project name. */
export interface ExperienceHighlight {
  readonly project?: string;
  readonly summary: string;
}

/** Career timeline entry. */
export interface ExperienceEntry {
  readonly id: string;
  readonly period: string;
  readonly role: string;
  readonly organization: string;
  readonly isCurrent?: boolean;
  readonly highlights: readonly ExperienceHighlight[];
  readonly tags: readonly string[];
}

/** Engineering principle entry. */
export interface PrincipleEntry {
  readonly indexLabel: string;
  readonly title: string;
  readonly description: string;
}

/** Education entry. */
export interface EducationEntry {
  readonly degree: string;
  readonly institution: string;
}

/** Real career timeline entries. */
export const EXPERIENCE_TIMELINE: readonly ExperienceEntry[] = [
  {
    id: "northern-lights",
    period: "Sept 2025 — Present",
    role: "System Analyst",
    organization: "Northern Lights Technology Development",
    isCurrent: true,
    highlights: [
      {
        project: "Star Tribune Web",
        summary:
          "Built and modernized the main digital news platform (Next.js, React, TypeScript, GraphQL), driving framework upgrades, restructuring, and CMS, subscription (Piano), analytics, and privacy consent (Osano) integrations with Jest and Playwright coverage.",
      },
      {
        project: "Star Tribune Design System",
        summary:
          "Developed reusable, accessible, themeable web and React Native components with design tokens, Storybook docs, and automated tests.",
      },
      {
        project: "Content Delivery API (CDA)",
        summary:
          "Extended the NestJS GraphQL API with new schemas, service integrations, data validation, and safe cross-team releases.",
      },
      {
        project: "Strib Varsity",
        summary:
          "Contributed article, score, and statistics features with responsive layouts and data-display fixes.",
      },
      {
        project: "Star Tribune Cloud Platform",
        summary:
          "Maintained Terraform-managed Vercel, Auth0, and Datadog configuration, improving production alerts, incident response, on-call runbooks, and CI/CD.",
      },
      {
        project: "Venture Access 6.0",
        summary:
          "Modernized the enterprise customer communications platform with Next.js 16, React 19, TanStack Query/Table, Orval OpenAPI clients, and .NET 8 / ASP.NET Core APIs (account inquiry, report approval, Vitest/Playwright).",
      },
    ],
    tags: [
      "Next.js",
      "React 19",
      "TypeScript",
      "NestJS",
      ".NET 8",
      "GraphQL",
      "MongoDB",
      "SQL Server",
      "AWS",
      "Terraform",
      "Datadog",
      "Auth0",
      "Vitest",
      "Jest",
      "Playwright",
      "Design systems",
    ],
  },
  {
    id: "kaay-labs",
    period: "Aug 2022 — Sept 2025",
    role: "Software Engineer",
    organization: "Kaay Labs",
    highlights: [
      {
        project: "The Hub",
        summary:
          "Architected the enterprise HR platform using microservices, an API Gateway, and React micro-frontends with Module Federation.",
      },
      {
        project: "Oralia",
        summary:
          "Built an AI chatbot platform with web crawling, vector-backed semantic search, embeddable script widgets, and FastAPI/Node.js services on Next.js (SSR/ISR).",
      },
      {
        project: "Ecom-Integrator",
        summary:
          "Developed middleware automating order management and product sync across Shopify, BigCommerce, and WooCommerce on AWS.",
      },
      {
        project: "Zupain",
        summary:
          "Built a multi-tenant e-commerce builder with drag-and-drop customization, orders, inventory, and payments.",
      },
      {
        project: "PamperedChef",
        summary:
          "Integrated GA4 analytics pipelines and dashboards for sales performance, consultant activity, and incentives.",
      },
      {
        project: "Workflow-Mouser",
        summary:
          "Built a drag-and-drop workflow tool with custom forms, approval flows, and Red Hat OpenShift deployments.",
      },
      {
        project: "Agro-len (AMC)",
        summary:
          "Built a dairy farm operations system with automated scheduling and delivery logistics on AWS.",
      },
    ],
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
      "Kubernetes",
      "Red Hat OpenShift",
      "Docker",
    ],
  },
  {
    id: "innovasphere-infotech",
    period: "Jul 2021 — Aug 2022",
    role: "Frontend Developer",
    organization: "Innovasphere Infotech",
    highlights: [
      {
        project: "epfuture",
        summary:
          "Worked end-to-end across UX design (Adobe XD, Figma for web and mobile), responsive accessible frontend development (React, TypeScript, HTML5, CSS3), and backend API integration with ASP.NET and MS SQL.",
      },
      {
        summary:
          "Translated wireframes and prototypes into pixel-accurate interfaces while contributing to code reviews, bug fixing, and performance optimization with QA.",
      },
    ],
    tags: ["React", "TypeScript", "ASP.NET", "Node.js", "Express", "MS SQL", "Figma", "Adobe XD"],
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

/** Academic background entries shown in the compact Education block on About. */
export const EDUCATION_TIMELINE: readonly EducationEntry[] = [
  {
    degree: "MCA",
    institution: "Institute of Distance Education, University of Madras",
  },
  {
    degree: "BCA",
    institution: "Dr. M.G.R. Educational and Research Institute",
  },
] as const;
