# Yuvaraj Pattabi — Engineering Portfolio

Personal portfolio for **Yuvaraj Pattabi**, Senior Software & AI Engineer (6+ years building full-stack platforms, distributed systems, and production AI infrastructure) and creator of the **Yuva DevLab** ecosystem.

**Contact:** `yuva.devlab@gmail.com`

## Stack

- **Framework:** Next.js 15 App Router (Static-First Server Components) + React 19 + TypeScript strict
- **Design System:** `@yuva-devlab/tokens`, `@yuva-devlab/ui`, pure platform CSS with W3C Cascade Layers (`@layer dl-*`)
- **Typography:** Inter Variable & JetBrains Mono Variable (self-hosted via `@fontsource-variable/*`)
- **Contact API:** Standalone `POST /api/contact` using the Resend REST API (Zod validation, honeypot, rate limiting)
- **SEO & AI Discovery:** JSON-LD (`Person`, `WebSite`, `SoftwareApplication`, `BreadcrumbList`), `sitemap.xml`, `robots.txt`, dynamic Open Graph image, and `/llms.txt`

## Local Development

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open `http://localhost:3005`.

## Verification

```bash
pnpm typecheck && pnpm lint && pnpm build
```
