import assert from 'node:assert/strict';
import test from 'node:test';
import { growthGuides } from '../src/content/growth-guides.ts';
import { getPublishedAcademyGuides } from '../src/lib/api/seller-academy.ts';

test('academy lists only guides written in this repository and never calls the API for the index', async () => {
  const previousBase = process.env.ECOMMPILOT_API_BASE_URL;
  const previousFetch = globalThis.fetch;
  process.env.ECOMMPILOT_API_BASE_URL = 'https://app.ecommpilot.net';
  const base = growthGuides[0];
  const due = { ...base, datePublished: '2026-10-18T10:00:00Z' };
  const future = { ...base, slug: 'future-guide', datePublished: '2099-10-18T10:00:00Z' };
  let calls = 0;
  globalThis.fetch = async () => { calls += 1; return Response.json({ articles: [due, future, { slug: 'incomplete' }] }); };
  try {
    const slugs = (await getPublishedAcademyGuides()).map((article) => article.slug);
    assert.equal(calls, 0);
    assert.ok(!slugs.includes('future-guide'));
  } finally {
    globalThis.fetch = previousFetch;
    if (previousBase === undefined) delete process.env.ECOMMPILOT_API_BASE_URL;
    else process.env.ECOMMPILOT_API_BASE_URL = previousBase;
  }
});
