import { NextRequest, NextResponse } from 'next/server';
import { resolveAgentMarkdownResponse } from '@/lib/seo-metadata';

/**
 * Serves Module 06 AI-agent Markdown for a given site path.
 * Kept out of Edge middleware so the middleware isolate stays tiny and does not
 * load the full scenario corpus on every HTML page request (Cloudflare Error 1102).
 */
export async function GET(req: NextRequest) {
  const rawUrlParams = new URL(req.url).searchParams;
  const originalPath =
    req.headers.get('x-agent-original-path') ||
    rawUrlParams.get('path') ||
    req.nextUrl.searchParams.get('path') ||
    '/';

  const headerSearch = req.headers.get('x-agent-original-search');
  const effectiveSearchParams = headerSearch
    ? new URLSearchParams(headerSearch)
    : rawUrlParams;

  const { markdown, status } = resolveAgentMarkdownResponse(
    originalPath,
    effectiveSearchParams
  );

  const headers: Record<string, string> = {
    'Content-Type': 'text/markdown; charset=utf-8',
    Vary: 'Accept',
  };

  if (status === 404) {
    headers['Cache-Control'] = 'no-store';
    headers['X-Robots-Tag'] = 'noindex, follow';
  } else {
    // Longer cache: Markdown is build-derived and Free plan Worker CPU is scarce.
    headers['Cache-Control'] =
      'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400';
  }

  return new NextResponse(markdown, {
    status,
    headers,
  });
}
