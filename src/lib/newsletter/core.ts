import { createHmac, timingSafeEqual } from "node:crypto";

const EMAIL_PATTERN = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

export function normalizeEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  if (email.length < 6 || email.length > 254) return null;
  return EMAIL_PATTERN.test(email) ? email : null;
}

export type TokenPurpose = "confirm" | "unsubscribe";

function sign(secret: string, body: string) {
  return createHmac("sha256", secret).update(body).digest("base64url");
}

/** Signed, URL-safe token: purpose, email and issue time. No database lookup needed to check it. */
export function createToken(secret: string, purpose: TokenPurpose, email: string, now = Date.now()) {
  const body = Buffer.from(JSON.stringify({ p: purpose, e: email, t: now })).toString("base64url");
  return `${body}.${sign(secret, body)}`;
}

export function readToken(secret: string, token: string, purpose: TokenPurpose, maxAgeMs: number, now = Date.now()): string | null {
  if (!secret || typeof token !== "string" || token.length > 600) return null;
  const [body, signature, ...rest] = token.split(".");
  if (!body || !signature || rest.length) return null;
  const expected = Buffer.from(sign(secret, body));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  try {
    const data = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as { p?: unknown; e?: unknown; t?: unknown };
    if (data.p !== purpose || typeof data.e !== "string" || typeof data.t !== "number") return null;
    if (now - data.t > maxAgeMs || data.t > now + 60_000) return null;
    return normalizeEmail(data.e);
  } catch {
    return null;
  }
}

/** Small in-memory limiter: at most `limit` hits per key per window. Per server process only. */
export function createRateLimiter(limit: number, windowMs: number) {
  const hits = new Map<string, number[]>();
  return (key: string, now = Date.now()) => {
    const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
    if (recent.length >= limit) { hits.set(key, recent); return false; }
    recent.push(now);
    hits.set(key, recent);
    if (hits.size > 5000) for (const [k, v] of hits) if (v.every((time) => now - time >= windowMs)) hits.delete(k);
    return true;
  };
}

export const CONFIRM_MAX_AGE_MS = 3 * 24 * 60 * 60 * 1000;
// Unsubscribe links must keep working for as long as emails exist.
export const UNSUBSCRIBE_MAX_AGE_MS = 5 * 365 * 24 * 60 * 60 * 1000;
