import { projects } from '@/data';

// Live status of every showcased project: is the site answering, and is the latest CI run of its repository green?
// Computed on request and cached by the CDN for 10 minutes, so the portfolio never hammers the sites or GitHub.

export const dynamic = 'force-dynamic';
export const maxDuration = 30;

type Site = 'up' | 'waking' | 'down';
type Ci = 'passing' | 'failing' | 'unknown';

async function checkSite(url: string): Promise<Site> {
  if (url.startsWith('/')) return 'up'; // the portfolio itself

  try {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(20_000),
      cache: 'no-store',
      headers: { 'user-agent': 'portfolio-status' },
    });
    if (res.ok) return 'up';
    // Free Render instances answer 429/502/503/504 while they wake up
    return [429, 502, 503, 504].includes(res.status) ? 'waking' : 'down';
  } catch (error) {
    // A timeout means a sleeping free instance that is still starting; anything else is a real failure
    return (error as Error).name === 'TimeoutError' ? 'waking' : 'down';
  }
}

// GitHub's own Actions badge, e.g. <title>CI - passing</title> (no API token or rate limit involved)
async function checkCi(repoUrl: string, branch: string): Promise<Ci> {
  try {
    const res = await fetch(`${repoUrl}/actions/workflows/ci.yml/badge.svg?branch=${branch}`, {
      signal: AbortSignal.timeout(10_000),
      cache: 'no-store',
    });
    const svg = await res.text();
    if (/CI - passing/i.test(svg)) return 'passing';
    if (/CI - failing/i.test(svg)) return 'failing';
    return 'unknown';
  } catch {
    return 'unknown';
  }
}

export async function GET() {
  const entries = await Promise.all(
    projects.map(async (p) => {
      const [site, ci] = await Promise.all([checkSite(p.url), checkCi(p.link, p.branch)]);
      return [p.id, { site, ci }] as const;
    })
  );

  return Response.json(Object.fromEntries(entries), {
    headers: { 'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=3600' },
  });
}
