import { NextResponse } from "next/server";
import { CONFIRM_MAX_AGE_MS, readToken } from "@/lib/newsletter/core";
import { newsletterConfig, setStatus } from "@/lib/newsletter/server";
import { siteConfig } from "@/config/site";

export const dynamic = "force-dynamic";

function back(state: string) {
  return NextResponse.redirect(new URL(`/newsletter?state=${state}`, siteConfig.url), 303);
}

export async function GET(request: Request) {
  const config = newsletterConfig();
  if (!config) return back("unavailable");
  const email = readToken(config.secret, new URL(request.url).searchParams.get("token") ?? "", "confirm", CONFIRM_MAX_AGE_MS);
  if (!email) return back("invalid");
  try {
    return back((await setStatus(config, email, "confirmed")) ? "confirmed" : "invalid");
  } catch {
    return back("unavailable");
  }
}
