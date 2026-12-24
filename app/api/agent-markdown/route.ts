import { NextRequest, NextResponse } from 'next/server';
import type { PreparedScenarioFile } from '@/lib/load-prepared-scenario';
import { findScenarioCatalogEntry } from '@/lib/scenario-catalog';
import { fetchScenarioAsset } from '@/lib/scenario-asset';
import { registerScenarioMedia } from '@/lib/scenario-media';
import { buildAgentMarkdownResponse, requestedScenarioId } from '@/lib/seo-metadata';

/**
 * Serves Module 06 AI-agent Markdown for a given site path.
 * Kept out of Edge middleware so the middleware isolate stays tiny and does not
 * load the full scenario corpus on every HTML page request (Cloudflare Error 1102).
 */
export async function GET(req: NextRequest) {
  const path = req.nextUrl.searchParams.get('path') || '/';
  const id = requestedScenarioId(path, req.nextUrl.searchParams);
  let file: PreparedScenarioFile | undefined;
  if (id && findScenarioCatalogEntry(id)) {
    file = await (await fetchScenarioAsset(`${id}.json`, req.url))?.json();
    if (file) registerScenarioMedia(id, file.media);
  }
  const markdown = buildAgentMarkdownResponse(path, req.nextUrl.searchParams, undefined, file?.scenario);

  return new NextResponse(markdown, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      // Longer cache: Markdown is build-derived and Free plan Worker CPU is scarce.
      'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400',
      Vary: 'Accept',
    },
  });
}
