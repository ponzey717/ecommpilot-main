import { NextResponse } from "next/server";
import { createRateLimiter, normalizeEmail } from "@/lib/newsletter/core";
import { newsletterConfig, startSubscription } from "@/lib/newsletter/server";

export const dynamic = "force-dynamic";
const allow = createRateLimiter(5, 10 * 60 * 1000);

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (!allow(forwarded || "unknown")) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  let body: { email?: unknown; website?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 }); }
  // Hidden "website" field: bots fill it in, people do not. Pretend success.
  if (typeof body.website === "string" && body.website.length > 0) return NextResponse.json({ ok: true });
  const email = normalizeEmail(body.email);
  if (!email) return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
  const config = newsletterConfig();
  if (!config) return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
  try {
    await startSubscription(config, email);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("newsletter subscribe failed", error instanceof Error ? error.message : "unknown");
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
  }
}
