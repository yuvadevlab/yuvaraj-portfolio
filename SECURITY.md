# Security Policy

## Supported Versions

| Version | Supported |
| :------ | :-------- |
| `1.x`   | Yes       |

## Reporting a Vulnerability

Please do not open a public GitHub issue for security reports.

Email **`yuva.devlab@gmail.com`** (or use GitHub Private Vulnerability Reporting) with:

- Type of vulnerability and affected route or endpoint.
- Steps to reproduce or a minimal proof of concept.
- Potential impact.

## Response SLA

- **Acknowledgment:** Within 48 hours.
- **Triage:** Within 5 business days.
- **Remediation:** Critical issues are patched as a priority.

## Security Controls

- **Contact API (`POST /api/contact`):** Zod payload validation, hidden honeypot spam field, and IP rate limiting.
- **Secrets Management:** `RESEND_API_KEY` is stored strictly server-side in Vercel Secrets and excluded from version control.
- **Static-First Architecture:** Marketing and case-study pages are statically generated with zero client-exposed database credentials.
