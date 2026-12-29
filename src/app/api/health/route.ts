/**
 * @file route.ts
 * @description Shallow health check endpoint (zero external network or DB calls).
 */

import { NextResponse } from "next/server";

/** Return basic service liveness status. */
export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "yuvaraj-portfolio",
    timestamp: new Date().toISOString(),
  });
}
