/**
 * @file resend.ts
 * @description Standalone Resend REST API client, Zod validation, and lightweight rate limiter.
 */

import { z } from "zod";
import { HttpHeaderName, SITE_CONFIG } from "@/constants/site";
import { CONTACT_COPY } from "@/lib/ui-copy/contact";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipBuckets = new Map<string, { count: number; resetAt: number }>();

/** Validated contact form submission schema. */
export const contactPayloadSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(180),
  subject: z.string().trim().min(2).max(140),
  message: z.string().trim().min(10).max(4000),
  website: z.string().max(200).optional(),
});

/** Check whether an IP address has exceeded the short-window rate limit. */
export function isRateLimited(ipKey: string): boolean {
  const now = Date.now();
  const entry = ipBuckets.get(ipKey);
  if (!entry || now > entry.resetAt) {
    ipBuckets.set(ipKey, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

/** Send a contact email via the Resend REST API (or log cleanly when unconfigured locally). */
export async function sendContactEmail(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<{ ok: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || SITE_CONFIG.EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || SITE_CONFIG.DEFAULT_FROM_EMAIL;

  if (!apiKey) {
    // eslint-disable-next-line no-console
    console.info("[contact:dev-mode]", { toEmail, ...payload });
    return { ok: true };
  }

  const response = await fetch(SITE_CONFIG.RESEND_API_URL, {
    method: "POST",
    headers: {
      [HttpHeaderName.AUTHORIZATION]: `Bearer ${apiKey}`,
      [HttpHeaderName.CONTENT_TYPE]: "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: payload.email,
      subject: `[Portfolio] ${payload.subject} — ${payload.name}`,
      text: [
        `Name: ${payload.name}`,
        `Email: ${payload.email}`,
        `Topic: ${payload.subject}`,
        "",
        payload.message,
      ].join("\n"),
    }),
  });

  if (!response.ok) {
    const details = await response.text().catch(() => "");
    // eslint-disable-next-line no-console
    console.error("[contact:resend-error]", response.status, details);
    return { ok: false, error: CONTACT_COPY.API_SEND_FAILED };
  }

  return { ok: true };
}
