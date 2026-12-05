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
  { id: 'BASELINE', transform: 'scale(1.22) translate(105px, -8px)' },
  { id: 'T4 HOLD', transform: 'scale(1.22) translate(0px, -8px)' },
  { id: 'T1 LOCK', transform: 'scale(1.22) translate(-105px, -8px)' },
];

export function ArtexMemorySignalDiffClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline();

    tl.set(q('.am-c1'), { opacity: 0.45, y: 8 });
    tl.set(q('.am-c2'), { opacity: 0.35, y: 8 });
    tl.set(q('.am-c3'), { opacity: 0.35, y: 8 });
    tl.set(q('.am-scan'), { x: 0 });
    tl.set(q('.am-gear-cw, .am-gear-ccw'), { transformOrigin: 'center center' });
    tl.set(q('.am-tr0, .am-tr1, .am-tr2, .am-tr3'), { opacity: 0.25 });

    // Beat 0: Left Chamber — Clean Baseline (0x10000B000)
    tl.addLabel('beat0').call(() => setBeat(0), [], 'beat0');
    tl.to(q('.am-c1'), { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 'beat0');
    tl.to(q('.am-tr0'), { opacity: 1, duration: 0.3 }, 'beat0');

    // Beat 1: Sweep to Center Chamber — T4 Generic Noise HOLD (0x20000T400)
    tl.to(q('.am-scan'), { x: 390, duration: 0.75, ease: 'power2.inOut' }, `+=${clipPace.hold * 0.55}`);
    tl.to(q('.am-c2'), { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, '<+=0.25');
    tl.to(q('.am-tr1'), { opacity: 1, duration: 0.3 }, '<');
    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');

    // Beat 2: Sweep to Right Chamber — Confirmed T1 Chain Lock (0x30000T100)
    tl.to(q('.am-scan'), { x: 780, duration: 0.75, ease: 'power2.inOut' }, `+=${clipPace.hold * 0.55}`);
    tl.to(q('.am-c3'), { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, '<+=0.25');
    tl.to(q('.am-tr2'), { opacity: 1, duration: 0.3 }, '<');
    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    tl.to(q('.am-gear-cw'), { rotation: 180, duration: 1.6, ease: 'none' }, 'beat2');
    tl.to(q('.am-gear-ccw'), { rotation: -180, duration: 1.6, ease: 'none' }, 'beat2');

    // Beat 3: Gate G8 Hygiene & Precision Summary
    tl.to(q('.am-tr3'), { opacity: 1, duration: 0.35 }, `+=${clipPace.hold * 0.4}`);
    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');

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
        <defs>
          <linearGradient id="am-beam-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
            <stop offset="65%" stopColor="#38bdf8" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="am" />

        {/* TOP HEADER */}
        <g transform="translate(28, 16)">
          <rect width="1144" height="40" rx="8" fill="#0d182b" stroke="#0284c7" strokeWidth="1.5" />
          <rect x="0" y="0" width="8" height="40" rx="4" fill="#38bdf8" />
          <text x="20" y="25" fill="#f8fafc" fontFamily={FONT} fontSize="13" fontWeight="700">
            THREE-CHAMBER TELEMETRY DIFF · MMD-072-2026 GATES G4 / G5 / G7
          </text>
          <text x="1124" y="25" textAnchor="end" fill="#7dd3fc" fontFamily={FONT} fontSize="12" fontWeight="700">
            BASELINE vs. T4 HOLD vs. T1 LOCK
          </text>
        </g>

        {/* STATIC OVERHEAD BRASS SCANNER RAIL */}
        <g transform="translate(36, 72)">
          <rect x="0" y="2" width="1126" height="5" rx="2.5" fill="#1e293b" stroke="#475569" strokeWidth="1" />
          <circle cx="173" cy="4.5" r="4" fill="#10b981" />
          <circle cx="563" cy="4.5" r="4" fill="#f59e0b" />
          <circle cx="953" cy="4.5" r="4" fill="#f43f5e" />
        </g>

        {/* CHAMBER 1: CLEAN BASELINE */}
        <g transform="translate(36, 94)">
          <g className="am-c1">
            <rect width="346" height="392" rx="12" fill="#0c1a17" stroke="#10b981" strokeWidth="2" />
            <rect x="0" y="0" width="346" height="36" rx="12" fill="#0f2922" />
            <text x="16" y="23" fill="#6ee7b7" fontFamily={FONT} fontSize="12" fontWeight="800">
              CHAMBER 1 · CLEAN BASELINE
            </text>

            {/* Specimen Showcase: Emerald Crystal Padlock + Steady Rhythm */}
            <g transform="translate(16, 46)">
              <g className="cutaway-guts">
                <rect width="314" height="68" rx="8" fill="#071512" stroke="#10b981" strokeWidth="1.2" />
                {/* Emerald Padlock Icon */}
                <g transform="translate(16, 12)">
                  <path d="M 8 18 V 12 A 8 8 0 0 1 24 12 V 18" fill="none" stroke="#34d399" strokeWidth="2.4" />
                  <rect x="4" y="18" width="24" height="22" rx="4" fill="#064e3b" stroke="#34d399" strokeWidth="1.8" />
                  <circle cx="16" cy="27" r="2.6" fill="#6ee7b7" />
                  <line x1="16" y1="29" x2="16" y2="34" stroke="#6ee7b7" strokeWidth="2" />
                </g>
                {/* Steady Human Cadence Waveform */}
                <path
                  d="M 62 42 L 96 42 L 104 28 L 112 48 L 120 42 L 178 42 L 186 30 L 194 46 L 202 42 L 260 42"
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text x="62" y="20" fill="#6ee7b7" fontFamily={FONT} fontSize="9.5" fontWeight="700">
                  0x000000010000B000 (R-X) · MFA OK
                </text>
                <text x="298" y="58" textAnchor="end" fill="#94a3b8" fontFamily={FONT} fontSize="8.5">
                  Human Rhythm
                </text>
              </g>
            </g>

            <text x="18" y="140" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
              • Human-paced documented APIs
            </text>
            <text x="18" y="164" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
              • Interactive FIDO2 / MFA sign-in
            </text>
            <text x="18" y="188" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
              • Zero SP Global Admin self-grants
            </text>
            <text x="18" y="212" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
              • Zero zzartx / artx5v artifacts
            </text>

            <rect x="18" y="232" width="310" height="66" rx="8" fill="#07120f" stroke="#10b981" strokeWidth="1" />
            <text x="30" y="256" fill="#34d399" fontFamily={FONT} fontSize="10" fontWeight="700">
              HEX / LOG PREVIEW:
            </text>
            <text x="30" y="280" fill="#cbd5e1" fontFamily={FONT} fontSize="10">
              GET /api/v2/health 200 OK
            </text>

            <rect x="18" y="314" width="310" height="58" rx="8" fill="#10b981" fillOpacity="0.16" stroke="#10b981" strokeWidth="1.5" />
            <text x="173" y="348" textAnchor="middle" fill="#6ee7b7" fontFamily={FONT} fontSize="12" fontWeight="800">
              VERDICT: PASS (NO ALERT)
            </text>
          </g>
        </g>

        {/* CHAMBER 2: T4 GENERIC NOISE (HOLD) */}
        <g transform="translate(426, 94)">
          <g className="am-c2">
            <rect width="346" height="392" rx="12" fill="#1a150b" stroke="#f59e0b" strokeWidth="2" />
            <rect x="0" y="0" width="346" height="36" rx="12" fill="#291d0a" />
            <text x="16" y="23" fill="#fde68a" fontFamily={FONT} fontSize="12" fontWeight="800">
              CHAMBER 2 · T4 GENERIC NOISE
            </text>

            {/* Specimen Showcase: Amber Holding Tray + "claude" Slip */}
            <g transform="translate(16, 46)">
              <rect width="314" height="68" rx="8" fill="#120d06" stroke="#f59e0b" strokeWidth="1.2" />
              {/* Open Holding Tray with Tilted Envelope */}
              <g transform="translate(14, 10)">
                <rect x="12" y="4" width="42" height="22" rx="2" fill="#fef3c7" stroke="#d97706" strokeWidth="1.2" />
                <text x="33" y="18" textAnchor="middle" fill="#78350f" fontFamily={FONT} fontSize="7.5" fontWeight="800">
                  claude
                </text>
                <path d="M 4 22 L 10 46 L 56 46 L 62 22" fill="#451a03" fillOpacity="0.85" stroke="#f59e0b" strokeWidth="1.8" />
              </g>
              <text x="88" y="24" fill="#fde68a" fontFamily={FONT} fontSize="9.5" fontWeight="700">
                0x000000020000T400 (RW-)
              </text>
              <rect x="88" y="34" width="94" height="20" rx="4" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
              <text x="135" y="47.5" textAnchor="middle" fill="#fbbf24" fontFamily={FONT} fontSize="9" fontWeight="800">
                0 SOC PAGES
              </text>
              <text x="298" y="54" textAnchor="end" fill="#94a3b8" fontFamily={FONT} fontSize="8.5">
                Gate G4 Bin
              </text>
            </g>

            <text x="18" y="140" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
              {'• Lone "claude" / "codex" string'}
            </text>
            <text x="18" y="164" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
              • Single 404 probe or dev script
            </text>
            <text x="18" y="188" fill="#fbbf24" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              • High FP if paged standalone
            </text>
            <text x="18" y="212" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
              • Gate G4 holds for enrichment
            </text>

            <rect x="18" y="232" width="310" height="66" rx="8" fill="#120d06" stroke="#f59e0b" strokeWidth="1" />
            <text x="30" y="256" fill="#fbbf24" fontFamily={FONT} fontSize="10" fontWeight="700">
              HEX / LOG PREVIEW:
            </text>
            <text x="30" y="280" fill="#cbd5e1" fontFamily={FONT} fontSize="10">
              T4_HOLD: claude/ CLAUDE.md
            </text>

            <rect x="18" y="314" width="310" height="58" rx="8" fill="#f59e0b" fillOpacity="0.16" stroke="#f59e0b" strokeWidth="1.5" />
            <text x="173" y="348" textAnchor="middle" fill="#fde68a" fontFamily={FONT} fontSize="12" fontWeight="800">
              VERDICT: HOLD · ENRICH ONLY
            </text>
          </g>
        </g>

        {/* CHAMBER 3: T1 CHAIN LOCK */}
        <g transform="translate(816, 94)">
          <g className="am-c3">
            <rect width="346" height="392" rx="12" fill="#1e0e16" stroke="#f43f5e" strokeWidth="2.2" />
            <rect x="0" y="0" width="346" height="36" rx="12" fill="#3b0d1f" />
            <text x="16" y="23" fill="#fda4af" fontFamily={FONT} fontSize="12" fontWeight="800">
              CHAMBER 3 · T1 CHAIN LOCK
            </text>

            {/* Specimen Showcase: 3 Interlocked Correlated Gears + Crimson T1 Seal */}
            <g transform="translate(16, 46)">
              <rect width="314" height="68" rx="8" fill="#14080e" stroke="#f43f5e" strokeWidth="1.4" />
              {/* Interlocked Gear 1 (Sky B1-B3) */}
              <g transform="translate(30, 36)">
                <g className="am-gear-cw">
                  <circle cx="0" cy="0" r="14" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeDasharray="5 3" />
                  <circle cx="0" cy="0" r="6" fill="#0c2838" stroke="#38bdf8" strokeWidth="1.6" />
                </g>
              </g>
              {/* Interlocked Gear 2 (Amber B4/B6) */}
              <g transform="translate(56, 26)">
                <g className="am-gear-ccw">
                  <circle cx="0" cy="0" r="12" fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeDasharray="4 3" />
                  <circle cx="0" cy="0" r="5" fill="#271a0c" stroke="#f59e0b" strokeWidth="1.6" />
                </g>
              </g>
              {/* Interlocked Gear 3 (Crimson B5/T3) */}
              <g transform="translate(76, 42)">
                <g className="am-gear-cw">
                  <circle cx="0" cy="0" r="13" fill="none" stroke="#f43f5e" strokeWidth="2.4" strokeDasharray="5 3" />
                  <circle cx="0" cy="0" r="5" fill="#4c0519" stroke="#f43f5e" strokeWidth="1.6" />
                </g>
              </g>
              <text x="102" y="24" fill="#fda4af" fontFamily={FONT} fontSize="9.5" fontWeight="700">
                0x000000030000T100 (RWX)
              </text>
              <rect x="102" y="34" width="108" height="20" rx="4" fill="#4c0519" stroke="#f43f5e" strokeWidth="1.3" />
              <text x="156" y="47.5" textAnchor="middle" fill="#fda4af" fontFamily={FONT} fontSize="9" fontWeight="800">
                T3 + T2 -&gt; T1
              </text>
              <text x="298" y="54" textAnchor="end" fill="#fb7185" fontFamily={FONT} fontSize="8.5" fontWeight="700">
                CHAIN LOCK
              </text>
            </g>

            <text x="18" y="140" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
              • B1–B3 .js.map + 60 SSO + ~1s spray
            </text>
            <text x="18" y="164" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
              • B4 42s retry + B6 SP Global Admin
            </text>
            <text x="18" y="188" fill="#fb7185" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              • B5 zzartx01.php + artx5v staging
            </text>
            <text x="18" y="212" fill="#38bdf8" fontFamily={FONT} fontSize="10.5">
              • T3 xcai.pro / *.oast.me egress
            </text>

            <rect x="18" y="232" width="310" height="66" rx="8" fill="#14080e" stroke="#f43f5e" strokeWidth="1" />
            <text x="30" y="256" fill="#fb7185" fontFamily={FONT} fontSize="10" fontWeight="700">
              HEX / LOG PREVIEW:
            </text>
            <text x="30" y="280" fill="#f8fafc" fontFamily={FONT} fontSize="10">
              ### ARTX-AGENT · T3+T2-&gt;T1
            </text>

            <rect x="18" y="314" width="310" height="58" rx="8" fill="#f43f5e" fillOpacity="0.22" stroke="#f43f5e" strokeWidth="1.8" />
            <text x="173" y="348" textAnchor="middle" fill="#fda4af" fontFamily={FONT} fontSize="12" fontWeight="800">
              VERDICT: TIER T1 CONTAINMENT
            </text>
          </g>
        </g>

        {/* SWEEPING OVERHEAD OPTICAL SCANNER CARRIAGE & X-RAY BEAM (Separated outer transform from animated className) */}
        <g transform="translate(209, 68)">
          <g className="am-scan" style={{ pointerEvents: 'none' }}>
            <rect x="-56" y="0" width="112" height="14" rx="5" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.8" />
            <rect x="-36" y="4" width="72" height="6" rx="3" fill="#38bdf8" />
            <polygon points="-14,14 14,14 8,22 -8,22" fill="#38bdf8" />
            <rect x="-46" y="22" width="92" height="394" fill="url(#am-beam-grad)" />
            <line x1="0" y1="22" x2="0" y2="414" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="6 4" />
          </g>
        </g>

        {/* LIVE 4-LINE TELEMETRY TRACE BAR */}
        <g transform="translate(32, 498)">
          <rect width="1136" height="122" rx="10" fill="#09101d" stroke="#1e293b" strokeWidth="1.5" />
          <text x="18" y="24" fill="#7dd3fc" fontFamily={FONT} fontSize="11" fontWeight="800" className="clip-label">
            SIGNAL ENGINEERING DIFF · BASELINE vs. T4 HOLD vs. CORRELATED T1 CHAIN
          </text>
          <text className="am-tr0" x="18" y="48" fill="#6ee7b7" fontFamily={FONT} fontSize="10.5">
            &gt; [0x10000B000] Clean Baseline: Human-paced API 200 OK + interactive MFA | 0 SP role/secret writes -&gt; PASS
          </text>
          <text className="am-tr1" x="18" y="69" fill="#fde68a" fontFamily={FONT} fontSize="10.5">
            &gt; [0x20000T400] T4 Generic Noise: Lone &quot;claude&quot; / CLAUDE.md / 404 probe | Gate G4 HOLD (0 SOC Pages)
          </text>
          <text className="am-tr2" x="18" y="90" fill="#fda4af" fontFamily={FONT} fontSize="10.5">
            &gt; [0x30000T100] T1 Chain Lock: B1-B3 + B4 42s retry + B6 Global Admin/2028 + B5 zzartx01.php + T3 xcai.pro
          </text>
          <text className="am-tr3" x="18" y="111" fill="#7dd3fc" fontFamily={FONT} fontSize="10.5" fontWeight="700">
            &gt; [GATE G8] 90-day IP alert decay + 1-year retro-hunt maintains zero-fatigue precision against renamed agents
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
