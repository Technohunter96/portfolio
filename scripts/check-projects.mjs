#!/usr/bin/env node
// Health check of every project shown in the portfolio.
// Usage: node scripts/check-projects.mjs
// Exit code 1 if any check fails (so the GitHub Actions run fails and GitHub sends an email).
// Plain Node 20+, no dependencies.

import { appendFileSync } from 'node:fs';

// Render free instances sleep and need ~1 minute to wake up.
const SLOW_TIMEOUT = 180_000;
const FAST_TIMEOUT = 30_000;

// While a sleeping service boots (or when a shared GitHub runner IP is rate limited) it answers 429/502/503/504
// instead of the page. For slow targets those statuses are retried until the deadline instead of failing at once.
const WAKING = new Set([429, 502, 503, 504]);
const HEADERS = { 'user-agent': 'portfolio-health-check' };
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function getWhenAwake(url, totalMs) {
  const deadline = Date.now() + totalMs;
  let last = 'no response';
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url, {
        signal: AbortSignal.timeout(Math.min(60_000, deadline - Date.now())),
        redirect: 'follow',
        headers: HEADERS,
      });
      const text = await res.text();
      if (!WAKING.has(res.status)) return { res, text };
      last = `HTTP ${res.status}`;
      await sleep(Math.min(Number(res.headers.get('retry-after')) * 1000 || 10_000, 30_000));
    } catch (error) {
      last = error.name === 'TimeoutError' ? 'timeout' : error.message;
      await sleep(5_000);
    }
  }
  throw new Error(`${url}: still not answering after ${Math.round(totalMs / 1000)}s (${last})`);
}

async function get(url, { timeout = FAST_TIMEOUT, retries = 1, wake = false } = {}) {
  if (wake) return getWhenAwake(url, timeout);

  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        signal: AbortSignal.timeout(timeout),
        redirect: 'follow',
        headers: HEADERS,
      });
      const text = await res.text();
      return { res, text };
    } catch (error) {
      lastError = error;
    }
  }
  throw new Error(`${url}: ${lastError?.name === 'TimeoutError' ? 'timeout' : lastError?.message}`);
}

async function json(url, opts) {
  const { res, text } = await get(url, opts);
  if (!res.ok) throw new Error(`${url} returned HTTP ${res.status}`);
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`${url} did not return JSON`);
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function expectPage(url, marker, opts) {
  const { res, text } = await get(url, opts);
  assert(res.status === 200, `${url} returned HTTP ${res.status}`);
  if (marker) assert(text.includes(marker), `${url} is up but is missing "${marker}"`);
}

// Every image must answer 200 (HEAD is not supported everywhere, so use GET).
async function expectImages(urls) {
  const results = await Promise.all(
    urls.map(async (url) => {
      try {
        const res = await fetch(url, { signal: AbortSignal.timeout(FAST_TIMEOUT) });
        await res.arrayBuffer();
        return res.ok ? null : `${res.status} ${url.slice(0, 90)}`;
      } catch (error) {
        return `${error.name} ${url.slice(0, 90)}`;
      }
    })
  );
  const broken = results.filter(Boolean);
  assert(broken.length === 0, `${broken.length}/${urls.length} images broken, e.g. ${broken[0]}`);
}

const projects = [
  {
    name: 'DevStash',
    url: 'https://devstash.eu',
    checks: [
      ['site is up', () => expectPage('https://devstash.eu', 'DevStash')],
    ],
  },
  {
    name: 'ProStore',
    url: 'https://pro-store-eight.vercel.app',
    checks: [
      ['site shows products from the database', () => expectPage('https://pro-store-eight.vercel.app/', 'Newest Arrivals')],
    ],
  },
  {
    name: 'Property Pulse',
    url: 'https://property-pulse-teal.vercel.app',
    checks: [
      ['site is up', () => expectPage('https://property-pulse-teal.vercel.app/')],
      [
        'API returns properties from MongoDB',
        async () => {
          const data = await json('https://property-pulse-teal.vercel.app/api/properties', { timeout: 30_000 });
          assert(data.total > 0 && data.properties?.length > 0, 'API answered but there are no properties');
        },
      ],
      [
        'property images load (Cloudflare R2)',
        async () => {
          const data = await json('https://property-pulse-teal.vercel.app/api/properties?pageSize=50');
          const images = data.properties.map((p) => p.images?.[0]).filter(Boolean);
          assert(images.length > 0, 'no property has an image');
          const notR2 = images.filter((url) => !new URL(url).hostname.endsWith('.r2.dev'));
          assert(notR2.length === 0, `${notR2.length} image(s) are not on Cloudflare R2, e.g. ${notR2[0]}`);
          await expectImages(images);
        },
      ],
    ],
  },
  {
    name: 'BookStore',
    url: 'https://bookstore-ls6g.onrender.com',
    checks: [
      ['site wakes up', () => expectPage('https://bookstore-ls6g.onrender.com/', null, { timeout: SLOW_TIMEOUT, wake: true })],
      [
        'API returns books from MongoDB',
        async () => {
          const data = await json('https://bookstore-ls6g.onrender.com/api/books', { timeout: SLOW_TIMEOUT, wake: true });
          assert(data.books?.length > 0, 'API answered but there are no books');
        },
      ],
      [
        'book covers load',
        async () => {
          const data = await json('https://bookstore-ls6g.onrender.com/api/books');
          const covers = data.books.map((b) => b.image).filter(Boolean);
          assert(covers.length > 0, 'no book has a cover');
          await expectImages(covers.map((c) => new URL(c, 'https://bookstore-ls6g.onrender.com').href));
        },
      ],
    ],
  },
  {
    name: 'House Marketplace',
    url: 'https://house-marketplace-lemon-two.vercel.app',
    checks: [
      ['site is up', () => expectPage('https://house-marketplace-lemon-two.vercel.app/')],
      [
        'API returns listings from MongoDB',
        async () => {
          const data = await json('https://house-marketplace-lemon-two.vercel.app/api/listings?limit=50');
          assert(data.listings?.length > 0, 'API answered but there are no listings');
        },
      ],
      [
        'listing images load (Cloudflare R2)',
        async () => {
          const data = await json('https://house-marketplace-lemon-two.vercel.app/api/listings?limit=50');
          const images = [...new Set(data.listings.flatMap((l) => l.data.imgUrls))];
          assert(images.length > 0, 'no listing has an image');
          await expectImages(images);
        },
      ],
    ],
  },
  {
    name: 'Support Desk',
    url: 'https://support-desk-multihunter.onrender.com',
    checks: [
      ['site wakes up', () => expectPage('https://support-desk-multihunter.onrender.com/', null, { timeout: SLOW_TIMEOUT, wake: true })],
      [
        'API answers (401 JSON = server alive)',
        async () => {
          const { res, text } = await get('https://support-desk-multihunter.onrender.com/api/users/me', { timeout: SLOW_TIMEOUT, wake: true });
          assert(res.status === 401, `expected 401, got ${res.status}`);
          JSON.parse(text);
        },
      ],
    ],
  },
  {
    name: 'Apple iPhone 3D',
    url: 'https://apple-website-lilac-two.vercel.app',
    checks: [['site is up', () => expectPage('https://apple-website-lilac-two.vercel.app/')]],
  },
];

const rows = await Promise.all(
  projects.map(async (project) => {
    const results = [];
    for (const [label, run] of project.checks) {
      const started = Date.now();
      try {
        await run();
        results.push({ label, ok: true, ms: Date.now() - started });
      } catch (error) {
        results.push({ label, ok: false, ms: Date.now() - started, error: error.message });
      }
    }
    return { project, results };
  })
);

let failed = 0;
const lines = ['| Project | Check | Result |', '|---|---|---|'];
for (const { project, results } of rows) {
  for (const r of results) {
    const mark = r.ok ? '✅' : '❌';
    if (!r.ok) failed++;
    console.log(`${mark} ${project.name} - ${r.label} (${(r.ms / 1000).toFixed(1)}s)${r.ok ? '' : `\n     ${r.error}`}`);
    lines.push(`| ${project.name} | ${r.label} | ${mark} ${r.ok ? `${(r.ms / 1000).toFixed(1)}s` : r.error} |`);
  }
}

console.log(`\n${failed === 0 ? 'All checks passed.' : `${failed} check(s) FAILED.`}`);
if (process.env.GITHUB_STEP_SUMMARY) {
  appendFileSync(
    process.env.GITHUB_STEP_SUMMARY,
    `## Project health check\n\n${failed === 0 ? 'All checks passed.' : `**${failed} check(s) failed.**`}\n\n${lines.join('\n')}\n`
  );
}
process.exit(failed === 0 ? 0 : 1);
