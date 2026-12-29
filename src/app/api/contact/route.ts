/**
 * @file route.ts
 * @description Standalone POST /api/contact endpoint delivering messages via Resend REST API.
 */

import { NextRequest, NextResponse } from "next/server";
import { HttpHeaderName } from "@/constants/site";
import { contactPayloadSchema, isRateLimited, sendContactEmail } from "@/lib/mail/resend";
import { CONTACT_COPY } from "@/lib/ui-copy/contact";

/** Handle contact form submissions with validation, honeypot, and rate limiting. */
export async function POST(request: NextRequest) {
  const forwarded = request.headers.get(HttpHeaderName.FORWARDED_FOR);
  const clientIp =
    forwarded?.split(",")[0]?.trim() || request.headers.get(HttpHeaderName.REAL_IP) || "unknown";

  if (isRateLimited(clientIp)) {
    return NextResponse.json({ error: CONTACT_COPY.API_RATE_LIMITED }, { status: 429 });
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: CONTACT_COPY.API_INVALID_BODY }, { status: 400 });
  }

  const parsed = contactPayloadSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json({ error: CONTACT_COPY.API_INVALID_BODY }, { status: 400 });
  }

  // Silently accept honeypot triggers so automated bots do not retry.
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const result = await sendContactEmail({
    name: parsed.data.name,
    email: parsed.data.email,
    subject: parsed.data.subject,
    message: parsed.data.message,
  });

  if (!result.ok) {
    return NextResponse.json(
      { error: result.error ?? CONTACT_COPY.API_SEND_FAILED },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
