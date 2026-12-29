import type { UserConfig } from "@commitlint/types";

/**
 * Commitlint Configuration — Yuvaraj Portfolio (aligned with fin-ai standard).
 */
const config: UserConfig = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "type-enum": [
      2,
      "always",
      [
        "feat",
        "fix",
        "perf",
        "refactor",
        "style",
        "test",
        "docs",
        "build",
        "ci",
        "chore",
        "revert",
      ],
    ],
    "type-case": [2, "always", "lower-case"],
    "type-empty": [2, "never"],
    "scope-empty": [2, "never"],
    "scope-case": [2, "always", "kebab-case"],
    "scope-enum": [
      1,
      "always",
      [
        "home",
        "projects",
        "architecture",
        "about",
        "contact",
        "seo",
        "ui",
        "styles",
        "api",
        "eslint",
        "prettier",
        "husky",
        "commitlint",
        "tsconfig",
        "deps",
        "ci",
        "docs",
        "config",
      ],
    ],
    "subject-empty": [2, "never"],
    "subject-full-stop": [2, "never", "."],
    "subject-min-length": [2, "always", 8],
    "subject-max-length": [2, "always", 100],
    "header-max-length": [2, "always", 100],
    "body-leading-blank": [2, "always"],
    "body-max-line-length": [2, "always", 100],
    "footer-leading-blank": [2, "always"],
    "footer-max-line-length": [2, "always", 100],
  },
  ignores: [
    (message) => message.startsWith("chore(release):") || message.startsWith("Merge branch"),
  ],
};

export default config;
