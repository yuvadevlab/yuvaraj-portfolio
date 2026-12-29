# Contributing to Yuvaraj Portfolio

Thank you for your interest in contributing or proposing improvements! This guide outlines local setup, commit conventions, and quality checks.

---

## 1. Prerequisites

- **Node.js:** `>= 22.x` (`24` in CI)
- **Package Manager:** `pnpm >= 9.x`

### Quick Start

```bash
git clone https://github.com/yuvadevlab/yuvaraj-portfolio.git
cd yuvaraj-portfolio
pnpm install
cp .env.example .env.local
pnpm dev
```

The app runs on **`http://localhost:3000`** (slot `00` in the Yuva DevLab port matrix).

---

## 2. Branching & Commit Conventions

- Target **`main`** (trunk-based workflow) using `feat/<topic>`, `fix/<topic>`, or `chore/<topic>` branches.
- Follow [Conventional Commits](https://www.conventionalcommits.org/) (enforced via `commitlint` + Husky):
  - `feat(projects): ...`
  - `fix(contact): ...`
  - `docs(readme): ...`
  - `chore(config): ...`

---

## 3. Quality Gates

Before opening a pull request, run:

```bash
pnpm check   # eslint (--max-warnings=0) + tsc --noEmit + prettier --check
pnpm build   # Next.js production static/SSG build
```

---

## 4. Conventions

1. Keep UI copy centralized under `src/lib/ui-copy/`.
2. Keep personal links, emails, and dates in `src/constants/profile.ts`.
3. Keep stylesheets modular under `src/styles/` inside `@layer dl-app`.
4. Never commit `.env*`, API keys, or credentials.

---

## 5. Contact

Questions or suggestions: **[yuva.devlab@gmail.com](mailto:yuva.devlab@gmail.com)**.
