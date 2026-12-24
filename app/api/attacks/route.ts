import { NextRequest, NextResponse } from 'next/server';
import type { AttackCategory } from '@/modules/scenarios/types';
import { queryAttackLibraryItems } from '@/lib/attack-library-service';
import type { AttackLibraryResponse } from '@/lib/attack-library-service';
import { fetchScenarioAsset } from '@/lib/scenario-asset';

/**
 * Library query endpoint for Free-plan Workers.
 * Reads the prepared _library.json — never the full ATTACK_SCENARIOS corpus. Without filters the
 * file is the answer and is passed through unread, which keeps a GET inside the Free 10ms CPU budget.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);

  const categoryParam = (searchParams.get('category') ||
    'ALL') as AttackCategory;
  const phaseParam = searchParams.get('mitrePhase');
  const severityParam = (searchParams.get('severity') || 'ALL') as
    | 'ALL'
    | 'CRITICAL'
    | 'HIGH';
  const search = searchParams.get('search') || '';

  const mitrePhase =
    phaseParam && phaseParam !== 'ALL' && !Number.isNaN(Number(phaseParam))
      ? Number(phaseParam)
      : 'ALL';

  const headers = {
    // Short CDN/browser cache — reduces repeat Worker invocations on Free (100k/day).
    'Cache-Control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=600',
  };
  const file = await fetchScenarioAsset('_library.json', req.url);
  if (!file) return NextResponse.json({ error: 'The library is not available.' }, { status: 503 });
  if (categoryParam === 'ALL' && mitrePhase === 'ALL' && severityParam === 'ALL' && !search.trim()) {
    return new NextResponse(file.body, { headers: { ...headers, 'Content-Type': 'application/json' } });
  }

  const result = queryAttackLibraryItems(
    {
      category: categoryParam,
      mitrePhase,
      severity: severityParam,
      search,
    },
    ((await file.json()) as AttackLibraryResponse).items
  );

  return NextResponse.json(result, { headers });
}
