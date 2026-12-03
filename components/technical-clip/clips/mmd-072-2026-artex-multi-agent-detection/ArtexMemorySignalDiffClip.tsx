'use client';

import { useCallback } from 'react';
import gsap from 'gsap';
import { AnimeClipStage, type ClipTimelineApi } from '../../AnimeClipStage';
import { FilmBackdrop } from '../../FilmBackdrop';
import { clipPace } from '../../clipPace';

const FONT = 'ui-monospace, monospace';

const BEATS = [
  {
    id: 0,
    tag: '01',
    title: 'Baseline (Left): Normal single-operator API traffic, MFA admin & zero SP secret adds',
    story: 'Inside the left glass chamber, a steady emerald crystal spins with normal human work rhythm.',
    technical: '0x000000010000B000 — Documented API paths, interactive MFA sign-ins, zero unexpected SP role or secret writes.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Tier T4 Noise (Center): Standalone generic keywords held for enrichment only (0 pages)',
    story: 'In the center chamber, lone generic envelopes glow amber inside a holding tray without waking guards.',
    technical: '0x000000020000T400 — Standalone "claude", "codex", or isolated 404 probes held by Gate G4 to stop false alarms.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Tier T1 Lock (Right): Correlated B1–B6 behavioral chain + T3 xcai.pro + B5 zzartx01.php',
    story: 'Sweeping right turns the scanner crimson where scout cadence, vault retry, and badge minting interlock.',
    technical: '0x000000030000T100 — Multi-plane co-occurrence across Zeek, Sentinel KQL, osquery, and YARA confirms ARTEX.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Gate G8 Hygiene: 90-day IP alert decay + 1-year retro-hunt sustains high precision',
    story: 'Automatic expiration rotates out stale route slips so the inspection hub stays sharp year-round.',
    technical: 'Separating Baseline, T4 HOLD, and T1 Chain Lock gives SOC teams high recall against renamed LLM agents.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'BASELINE', transform: 'scale(1.24) translate(110px, -12px)' },
  { id: 'T4 HOLD', transform: 'scale(1.24) translate(0px, -12px)' },
  { id: 'T1 LOCK', transform: 'scale(1.24) translate(-110px, -12px)' },
];

export function ArtexMemorySignalDiffClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.am-c1'), { opacity: 0.35, y: 12 });
    tl.set(q('.am-c2'), { opacity: 0.35, y: 12 });
    tl.set(q('.am-c3'), { opacity: 0.35, y: 12 });
    tl.set(q('.am-scan'), { x: 0 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.am-c1'), { opacity: 1, y: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b0');

    tl.addLabel('b1', `+=${clipPace.hold}`).call(() => setBeat(1), [], 'b1');
    tl.to(q('.am-scan'), { x: 382, duration: clipPace.travel, ease: 'power2.inOut' }, 'b1');
    tl.to(q('.am-c2'), { opacity: 1, y: 0, duration: 0.75, ease: 'power2.out' }, 'b1+=0.2');

    tl.addLabel('b2', `+=${clipPace.hold}`).call(() => setBeat(2), [], 'b2');
    tl.to(q('.am-scan'), { x: 764, duration: clipPace.travel, ease: 'power2.inOut' }, 'b2');
    tl.to(q('.am-c3'), { opacity: 1, y: 0, duration: 0.85, ease: 'back.out(1.4)' }, 'b2+=0.2');

    tl.addLabel('b3', `+=${clipPace.hold}`).call(() => setBeat(3), [], 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-artex-memory"
      stageLabel="SIGNAL DIFF · BASELINE VS. T4 HOLD NOISE VS. CONFIRMED T1 CHAIN"
      mitreId="T1595.003 / T1098.001"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="w-full h-full select-none" aria-label="ARTEX telemetry comparison between baseline traffic T4 hold noise and T1 behavioral lock">
        <FilmBackdrop prefix="am" />

        <g transform="translate(28, 20)">
          <rect width="1144" height="44" rx="8" fill="#0d182b" stroke="#0284c7" strokeWidth="1.5" />
          <rect x="0" y="0" width="8" height="44" rx="4" fill="#38bdf8" />
          <text x="22" y="27" fill="#f8fafc" fontFamily={FONT} fontSize="13" fontWeight="700">
            THREE-CHAMBER TELEMETRY DIFF · MMD-072-2026 GATES G4 / G5 / G7
          </text>
          <text x="1124" y="27" textAnchor="end" fill="#7dd3fc" fontFamily={FONT} fontSize="12" fontWeight="700">
            BASELINE vs. T4 HOLD vs. T1 LOCK
          </text>
        </g>

        {/* Moving Scanner Indicator */}
        <g className="am-scan" transform="translate(178, 74)">
          <rect x="-54" y="0" width="108" height="12" rx="6" fill="#38bdf8" />
        </g>

        {/* CHAMBER 1: BASELINE */}
        <g transform="translate(36, 98)">
          <g className="am-c1">
            <rect width="346" height="416" rx="12" fill="#0c1a17" stroke="#10b981" strokeWidth="2" />
            <text x="18" y="32" fill="#6ee7b7" fontFamily={FONT} fontSize="12" fontWeight="800">
              CHAMBER 1 · CLEAN BASELINE
            </text>
            <line x1="18" y1="44" x2="328" y2="44" stroke="#1e3a32" strokeWidth="1" />
            <text x="18" y="74" fill="#94a3b8" fontFamily={FONT} fontSize="10.5">
              Slot: 0x000000010000B000 (R-X)
            </text>
            <text x="18" y="106" fill="#e2e8f0" fontFamily={FONT} fontSize="11">
              • Human-paced documented APIs
            </text>
            <text x="18" y="132" fill="#e2e8f0" fontFamily={FONT} fontSize="11">
              • Interactive FIDO2 / MFA sign-in
            </text>
            <text x="18" y="158" fill="#e2e8f0" fontFamily={FONT} fontSize="11">
              • Zero SP Global Admin self-grants
            </text>
            <text x="18" y="184" fill="#e2e8f0" fontFamily={FONT} fontSize="11">
              • Zero zzartx / artx5v artifacts
            </text>
            <rect x="18" y="218" width="310" height="74" rx="8" fill="#07120f" stroke="#10b981" strokeWidth="1" />
            <text x="30" y="246" fill="#34d399" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              HEX / LOG PREVIEW:
            </text>
            <text x="30" y="272" fill="#cbd5e1" fontFamily={FONT} fontSize="10">
              GET /api/v2/health 200 OK
            </text>
            <rect x="18" y="322" width="310" height="68" rx="8" fill="#10b981" fillOpacity="0.14" stroke="#10b981" />
            <text x="173" y="362" textAnchor="middle" fill="#6ee7b7" fontFamily={FONT} fontSize="12" fontWeight="800">
              VERDICT: PASS (NO ALERT)
            </text>
          </g>
        </g>

        {/* CHAMBER 2: T4 HOLD */}
        <g transform="translate(426, 98)">
          <g className="am-c2">
            <rect width="346" height="416" rx="12" fill="#1a150b" stroke="#f59e0b" strokeWidth="2" />
            <text x="18" y="32" fill="#fde68a" fontFamily={FONT} fontSize="12" fontWeight="800">
              CHAMBER 2 · T4 GENERIC NOISE
            </text>
            <line x1="18" y1="44" x2="328" y2="44" stroke="#3f2e12" strokeWidth="1" />
            <text x="18" y="74" fill="#94a3b8" fontFamily={FONT} fontSize="10.5">
              Slot: 0x000000020000T400 (RW-)
            </text>
            <text x="18" y="106" fill="#e2e8f0" fontFamily={FONT} fontSize="11">
              {'• Lone "claude" / "codex" string'}
            </text>
            <text x="18" y="132" fill="#e2e8f0" fontFamily={FONT} fontSize="11">
              • Single 404 probe or dev script
            </text>
            <text x="18" y="158" fill="#fbbf24" fontFamily={FONT} fontSize="11">
              • High FP if paged standalone
            </text>
            <text x="18" y="184" fill="#e2e8f0" fontFamily={FONT} fontSize="11">
              • Gate G4 holds for enrichment
            </text>
            <rect x="18" y="218" width="310" height="74" rx="8" fill="#120d06" stroke="#f59e0b" strokeWidth="1" />
            <text x="30" y="246" fill="#fbbf24" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              HEX / LOG PREVIEW:
            </text>
            <text x="30" y="272" fill="#cbd5e1" fontFamily={FONT} fontSize="10">
              T4_HOLD: claude/ CLAUDE.md
            </text>
            <rect x="18" y="322" width="310" height="68" rx="8" fill="#f59e0b" fillOpacity="0.14" stroke="#f59e0b" />
            <text x="173" y="362" textAnchor="middle" fill="#fde68a" fontFamily={FONT} fontSize="12" fontWeight="800">
              VERDICT: HOLD · ENRICH ONLY
            </text>
          </g>
        </g>

        {/* CHAMBER 3: T1 CHAIN LOCK */}
        <g transform="translate(816, 98)">
          <g className="am-c3">
            <rect width="346" height="416" rx="12" fill="#1e0e16" stroke="#f43f5e" strokeWidth="2.2" />
            <text x="18" y="32" fill="#fda4af" fontFamily={FONT} fontSize="12" fontWeight="800">
              CHAMBER 3 · T1 CHAIN LOCK
            </text>
            <line x1="18" y1="44" x2="328" y2="44" stroke="#4c1d2e" strokeWidth="1" />
            <text x="18" y="74" fill="#94a3b8" fontFamily={FONT} fontSize="10.5">
              Slot: 0x000000030000T100 (RWX)
            </text>
            <text x="18" y="106" fill="#f8fafc" fontFamily={FONT} fontSize="11">
              • B1–B3 .js.map + 60 SSO + ~1s spray
            </text>
            <text x="18" y="132" fill="#f8fafc" fontFamily={FONT} fontSize="11">
              • B4 42s retry + B6 SP Global Admin
            </text>
            <text x="18" y="158" fill="#fb7185" fontFamily={FONT} fontSize="11" fontWeight="700">
              • B5 zzartx01.php + artx5v staging
            </text>
            <text x="18" y="184" fill="#38bdf8" fontFamily={FONT} fontSize="11">
              • T3 xcai.pro / *.oast.me egress
            </text>
            <rect x="18" y="218" width="310" height="74" rx="8" fill="#14080e" stroke="#f43f5e" strokeWidth="1" />
            <text x="30" y="246" fill="#fb7185" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              HEX / LOG PREVIEW:
            </text>
            <text x="30" y="272" fill="#f8fafc" fontFamily={FONT} fontSize="10">
              ### ARTX-AGENT · T3+T2-&gt;T1
            </text>
            <rect x="18" y="322" width="310" height="68" rx="8" fill="#f43f5e" fillOpacity="0.2" stroke="#f43f5e" />
            <text x="173" y="362" textAnchor="middle" fill="#fda4af" fontFamily={FONT} fontSize="12" fontWeight="800">
              VERDICT: TIER T1 CONTAINMENT
            </text>
          </g>
        </g>

        <g transform="translate(28, 540)">
          <rect width="1144" height="72" rx="10" fill="#0b1322" stroke="#1e293b" strokeWidth="1.5" />
          <text x="20" y="30" fill="#7dd3fc" fontFamily={FONT} fontSize="12" fontWeight="800">
            SIGNAL ENGINEERING DIFF · ZERO-FATIGUE MULTI-AGENT DETECTION
          </text>
          <text x="20" y="54" fill="#cbd5e1" fontFamily={FONT} fontSize="11">
            Holding noisy T4 strings while correlating B1–B6 behavioral chains with T3 LLM/OAST egress delivers confirmed Tier T1 precision.
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
