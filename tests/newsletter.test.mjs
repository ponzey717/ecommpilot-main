import assert from "node:assert/strict";
import test from "node:test";
import { createRateLimiter, createToken, normalizeEmail, readToken } from "../src/lib/newsletter/core.ts";

const secret = "x".repeat(40);

test("emails are normalised and bad ones rejected", () => {
  assert.equal(normalizeEmail("  Seller@Example.COM "), "seller@example.com");
  for (const bad of ["", "a@b", "no-at.example.com", "a b@example.com", "a@b@example.com", "<x>@example.com", 42, null, "a".repeat(250) + "@example.com"]) {
    assert.equal(normalizeEmail(bad), null, String(bad));
  }
});

test("tokens are bound to purpose, email, age and secret", () => {
  const now = 1_800_000_000_000;
  const token = createToken(secret, "confirm", "a@example.com", now);
  assert.equal(readToken(secret, token, "confirm", 1000, now + 500), "a@example.com");
  assert.equal(readToken(secret, token, "unsubscribe", 1000, now + 500), null);
  assert.equal(readToken(secret, token, "confirm", 1000, now + 5000), null);
  assert.equal(readToken("y".repeat(40), token, "confirm", 1000, now + 500), null);
  const [body, sig] = token.split(".");
  const tampered = Buffer.from(JSON.stringify({ p: "confirm", e: "b@example.com", t: now })).toString("base64url");
  assert.equal(readToken(secret, `${tampered}.${sig}`, "confirm", 1000, now + 500), null);
  assert.equal(readToken(secret, `${body}.`, "confirm", 1000, now + 500), null);
  assert.equal(readToken(secret, "garbage", "confirm", 1000, now), null);
});

test("rate limiter allows the limit then blocks until the window passes", () => {
  const allow = createRateLimiter(2, 1000);
  assert.ok(allow("ip", 0)); assert.ok(allow("ip", 10));
  assert.equal(allow("ip", 20), false);
  assert.ok(allow("other", 20));
  assert.ok(allow("ip", 1500));
});

test("secrets stay server-side and the form has a spam trap", async () => {
  const { readFile } = await import("node:fs/promises");
  const box = await readFile(new URL("../src/components/site/newsletter-box.tsx", import.meta.url), "utf8");
  assert.ok(box.includes('name="website"'));
  assert.equal(box.includes("NEWSLETTER_"), false);
  const server = await readFile(new URL("../src/lib/newsletter/server.ts", import.meta.url), "utf8");
  assert.ok(server.includes('import "server-only"'));
  assert.equal(server.includes("NEXT_PUBLIC_NEWSLETTER"), false);
});
