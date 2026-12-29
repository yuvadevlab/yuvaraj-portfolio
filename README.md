# Yuvaraj Pattabi — Engineering Portfolio

Personal portfolio for **Yuvaraj Pattabi**, Senior Software & AI Engineer (5+ years building full-stack platforms, distributed systems, and production AI infrastructure) and creator of the **Yuva DevLab** ecosystem.

- **Portfolio Contact:** `yuva6121@gmail.com`
- **Git / Ecosystem Attribution:** `yuva.devlab@gmail.com`
- **Production URL:** https://yuvaraj-portfolio-yuvadevlab.vercel.app

## Stack

- **Framework:** Next.js 15 App Router (Static-First Server Components) + React 19 + TypeScript strict
- **Design System:** `@yuva-devlab/tokens`, `@yuva-devlab/ui`, pure platform CSS with W3C Cascade Layers (`@layer dl-*`)
- **Typography:** Geist & Geist Mono (`next/font/google`)
- **Contact API:** Standalone `POST /api/contact` using the Resend REST API (Zod validation, honeypot, rate limiting)
- **SEO & AI Discovery:** JSON-LD (`Person`, `WebSite`, `SoftwareApplication`, `BreadcrumbList`), `sitemap.xml`, `robots.txt`, dynamic Open Graph image, and `/llms.txt`

## Local Development

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open `http://localhost:3000` (slot `00` in the ecosystem port matrix; Storybook reserved at `:6000`).

## Verification

```bash
pnpm check && pnpm build
```

## Documentation

- [CONTRIBUTING.md](CONTRIBUTING.md)
- [SECURITY.md](SECURITY.md)
- [LICENSE](LICENSE) (MIT)
