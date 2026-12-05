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
    title: 'Rule B1: ARTEX mines .js.map / config.json -> OpenAPI specs -> unseen admin APIs',
    story: 'Clockwork scout drones strip down unguarded lobby blueprints to map quiet backroom doors.',
    technical: 'Runner on ports 8787/5435 fetches app.bundle.js.map, openapi.json, .env/.bak, and probes unseen /api/v2/internal/admin routes.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Rule B2: >=60 SSO route variants inside 120s, alg:none JWT & ~25k low-and-slow enum',
    story: 'The revolving brass keycard wheel accelerates across sixty turnstile locks testing forged passes.',
    technical: 'Probes SSO/OAuth parsers with alg:none JWTs, malformed OAuth flows, NoSQL payloads, and low-and-slow enumeration.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Rule B3: ~1-second distributed spray rotating User-Agents & IPs (Storm-0940 calibrated)',
    story: 'Employee locker lamps flash crimson under a relentless one-second revolving dialer from rotating disguises.',
    technical: 'Calibrated on Storm-0940 hitting 327 accounts across 8 orgs (>151k failed logons, ~2,900/min peak) rotating UAs/IPs.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Defense: Strip .js.map/OpenAPI, catch X-ARTX-KEY/ArtExVerify/1.0 & run Zeek SumStats',
    story: 'Guards remove public floorplans and lock onto the machine-paced rhythm even when drone nameplates change.',
    technical: 'Suricata 7 catches Class A/B markers while Zeek SumStats correlates B1+B2+B3 behavior chains regardless of UA renaming.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'RULE B1', transform: 'scale(1.22) translate(105px, -8px)' },
  { id: 'B2/B3 SPRAY', transform: 'scale(1.22) translate(0px, -8px)' },
  { id: 'ZEEK HUNT', transform: 'scale(1.22) translate(-105px, -8px)' },
];

export function ArtexStep1ReconSprayClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline();

    tl.set(q('.a1-b1'), { opacity: 0.45, y: 10 });
    tl.set(q('.a1-b23'), { opacity: 0.35 });
    tl.set(q('.a1-b3-card'), { opacity: 0.35 });
    tl.set(q('.a1-det'), { opacity: 0.3 });
    tl.set(q('.a1-arr1'), { strokeDasharray: 90, strokeDashoffset: 90, opacity: 0 });
    tl.set(q('.a1-arr2'), { strokeDasharray: 90, strokeDashoffset: 90, opacity: 0 });
    tl.set(q('.a1-orb1'), { x: 0, opacity: 0 });
    tl.set(q('.a1-orb2'), { x: 0, opacity: 0 });
    tl.set(q('.a1-spray-bar'), { scaleX: 0.15, transformOrigin: '0% 50%' });
    tl.set(q('.a1-dial-wheel'), { rotation: 0, transformOrigin: '50% 50%' });
    tl.set(q('.a1-tr0, .a1-tr1, .a1-tr2, .a1-tr3'), { opacity: 0.25 });

    // Beat 0: Rule B1 Recon Chain
    tl.addLabel('beat0').call(() => setBeat(0), [], 'beat0');
    tl.to(q('.a1-b1'), { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 'beat0');
    tl.to(q('.a1-tr0'), { opacity: 1, duration: 0.35 }, 'beat0');
    tl.to(q('.a1-arr1'), { strokeDashoffset: 0, opacity: 1, duration: 0.55, ease: 'power2.out' }, 'beat0+=0.25');
    tl.fromTo(
      q('.a1-orb1'),
      { x: 0, opacity: 1 },
      { x: 54, opacity: 1, duration: 0.85, ease: 'power1.inOut', repeat: 1 },
      'beat0+=0.35'
    );

    // Beat 1: Rule B2 Auth Surface Probe (place label after short pop-in so paused click shows full active state)
    tl.to(q('.a1-b23'), { opacity: 1, duration: 0.4, ease: 'power2.out' }, `+=${clipPace.hold * 0.55}`);
    tl.to(q('.a1-dial-wheel'), { rotation: 180, duration: 0.9, ease: 'none' }, '<');
    tl.to(q('.a1-tr1'), { opacity: 1, duration: 0.3 }, '<');
    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');
    tl.to(q('.a1-dial-wheel'), { rotation: 360, duration: 1.1, ease: 'none' }, 'beat1');

    // Beat 2: Rule B3 ~1s Distributed Spray
    tl.to(q('.a1-b3-card'), { opacity: 1, duration: 0.4, ease: 'power2.out' }, `+=${clipPace.hold * 0.55}`);
    tl.to(q('.a1-spray-bar'), { scaleX: 1, duration: 0.65, ease: 'power2.out' }, '<');
    tl.to(q('.a1-dial-wheel'), { rotation: 720, duration: 0.85, ease: 'none' }, '<');
    tl.to(q('.a1-tr2'), { opacity: 1, duration: 0.3 }, '<');
    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    tl.to(q('.a1-arr2'), { strokeDashoffset: 0, opacity: 1, duration: 0.55, ease: 'power2.out' }, 'beat2+=0.15');
    tl.fromTo(
      q('.a1-orb2'),
      { x: 0, opacity: 1 },
      { x: 52, opacity: 1, duration: 0.85, ease: 'power1.inOut', repeat: 1 },
      'beat2+=0.25'
    );

    // Beat 3: Behavioral Defense (Zeek SumStats + Suricata 7)
    tl.to(q('.a1-det'), { opacity: 1, duration: 0.45, stagger: 0.12, ease: 'power2.out' }, `+=${clipPace.hold * 0.45}`);
    tl.to(q('.a1-tr3'), { opacity: 1, duration: 0.3 }, '<');
    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');

    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-artex-step1"
      stageLabel="STEP 01 · ARTEX B1/B2/B3 AUTONOMOUS RECON & ~1s SPRAY"
      mitreId="T1595.003"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="w-full h-full select-none" aria-label="Step 1 ARTEX B1 B2 B3 autonomous recon and password spray blueprint">
        <defs>
          <marker id="a1-arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
          </marker>
          <marker id="a1-arrow-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
          </marker>
        </defs>

        <FilmBackdrop prefix="a1" />

        {/* TOP HEADER BAR */}
        <g transform="translate(28, 18)">
          <rect width="1144" height="42" rx="8" fill="#0d182b" stroke="#92400e" strokeWidth="1.5" />
          <rect x="0" y="0" width="8" height="42" rx="4" fill="#f59e0b" />
          <text x="20" y="26" fill="#f8fafc" fontFamily={FONT} fontSize="13" fontWeight="700">
            ARTEX HARNESS (198.51.100.62 · PORTS 8787/5435) -&gt; EDGE API &amp; SSO (203.0.113.18:443)
          </text>
          <text x="1124" y="26" textAnchor="end" fill="#fcd34d" fontFamily={FONT} fontSize="12" fontWeight="700">
            MMD-072-2026 · RULES B1, B2, B3
          </text>
        </g>

        {/* COLUMN 1: RULE B1 RECON CHAIN */}
        <g transform="translate(32, 76)">
          <rect width="324" height="408" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <rect x="0" y="0" width="324" height="36" rx="12" fill="#23190d" />
          <text x="16" y="23" fill="#fbbf24" fontFamily={FONT} fontSize="12" fontWeight="800">
            01 · RULE B1 · SOURCE-MAP RECON
          </text>

          <g transform="translate(16, 48)">
            <g className="a1-b1">
              <rect width="292" height="182" rx="10" fill="#18120a" stroke="#f59e0b" strokeWidth="1.8" />
              {/* Blueprint Scroll Icon */}
              <g transform="translate(14, 14)">
                <rect x="0" y="4" width="42" height="50" rx="4" fill="#0e294b" stroke="#38bdf8" strokeWidth="1.5" />
                <line x1="7" y1="16" x2="35" y2="16" stroke="#fbbf24" strokeWidth="1.5" />
                <line x1="7" y1="26" x2="31" y2="26" stroke="#7dd3fc" strokeWidth="1.2" />
                <line x1="7" y1="36" x2="27" y2="36" stroke="#7dd3fc" strokeWidth="1.2" />
                <rect x="4" y="42" width="34" height="10" rx="2" fill="#f59e0b" />
                <text x="21" y="50" textAnchor="middle" fill="#0f172a" fontFamily={FONT} fontSize="7.5" fontWeight="800">
                  .MAP
                </text>
              </g>
              <text x="68" y="30" fill="#fde68a" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                AUTOMATED API MINING
              </text>
              <text x="68" y="48" fill="#cbd5e1" fontFamily={FONT} fontSize="9.5">
                Console :8787 / DB :5435
              </text>
              <text x="68" y="64" fill="#fbbf24" fontFamily={FONT} fontSize="9.5">
                30d Baseline Unseen Routes
              </text>

              <text x="14" y="92" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                1. GET /assets/app.bundle.js.map
              </text>
              <text x="14" y="114" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                2. GET /env.js + /config.json
              </text>
              <text x="14" y="136" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                3. GET /swagger + /openapi.json
              </text>
              <text x="14" y="158" fill="#fb7185" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                4. Unseen /api/v2/admin/export
              </text>
            </g>
          </g>

          {/* Class A/B Static Markers */}
          <g transform="translate(16, 244)">
            <g className="cutaway-guts">
              <rect width="292" height="148" rx="9" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.3" />
              <text x="14" y="24" fill="#38bdf8" fontFamily={FONT} fontSize="11" fontWeight="800">
                CLASS A/B MARKERS (EASILY RENAMED)
              </text>
              <text x="14" y="50" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                Banner: ### ARTX-AGENT
              </text>
              <text x="14" y="72" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                Header: X-ARTX-KEY: probe-9a4f
              </text>
              <text x="14" y="94" fill="#fb7185" fontFamily={FONT} fontSize="10.5">
                UA: ArtExVerify/1.0
              </text>
              <text x="14" y="116" fill="#cbd5e1" fontFamily={FONT} fontSize="10">
                UA: Mozilla/5.0 (ARTEX) · artex-probe-*
              </text>
              <text x="14" y="136" fill="#94a3b8" fontFamily={FONT} fontSize="9.5">
                + .bak/.sql/.env &amp; SSRF 302 metadata
              </text>
            </g>
          </g>
        </g>

        {/* DIRECTIONAL ARROW 1 (Col 1 -> Col 2) + FORWARD MOVING ORB */}
        <path
          className="a1-arr1"
          d="M 358 280 L 416 280"
          stroke="#f59e0b"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
          markerEnd="url(#a1-arrow-amber)"
        />
        <g transform="translate(362, 280)">
          <circle className="a1-orb1" cx="0" cy="0" r="6" fill="#fde68a" stroke="#f59e0b" strokeWidth="2" />
        </g>

        {/* COLUMN 2: RULES B2 & B3 */}
        <g transform="translate(422, 76)">
          <rect width="356" height="408" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <rect x="0" y="0" width="356" height="36" rx="12" fill="#2a1220" />
          <text x="16" y="23" fill="#fb7185" fontFamily={FONT} fontSize="12" fontWeight="800">
            02 · B2 AUTH PROBE &amp; B3 ~1s SPRAY
          </text>

          {/* Rule B2 Auth Probe Card with Rotating Keycard Dialer Wheel */}
          <g transform="translate(16, 48)">
            <g className="a1-b23">
              <rect width="324" height="162" rx="10" fill="#1e1222" stroke="#e11d48" strokeWidth="1.8" />
              <text x="14" y="25" fill="#fda4af" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                RULE B2 · AUTH SURFACE PROBE
              </text>
              <text x="14" y="52" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                • &gt;= 60 /sso/* routes in 120s
              </text>
              <text x="14" y="76" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                • JWT alg:none &amp; OAuth fuzzing
              </text>
              <text x="14" y="100" fill="#38bdf8" fontFamily={FONT} fontSize="10.5">
                • NoSQL + ~25k low-and-slow enum
              </text>
              <text x="14" y="128" fill="#94a3b8" fontFamily={FONT} fontSize="9.5">
                Multi-agent parallel SSO turnstile rattle
              </text>

              {/* Rotating 6-Spoke Brass Keycard Wheel Graphic */}
              <g transform="translate(272, 92)">
                <g className="a1-dial-wheel">
                  <circle cx="0" cy="0" r="34" fill="#111827" stroke="#f59e0b" strokeWidth="2.5" />
                  <line x1="-30" y1="0" x2="30" y2="0" stroke="#94a3b8" strokeWidth="2" />
                  <line x1="0" y1="-30" x2="0" y2="30" stroke="#94a3b8" strokeWidth="2" />
                  <line x1="-21" y1="-21" x2="21" y2="21" stroke="#94a3b8" strokeWidth="1.5" />
                  <line x1="-21" y1="21" x2="21" y2="-21" stroke="#94a3b8" strokeWidth="1.5" />
                  <rect x="-6" y="-38" width="12" height="8" rx="2" fill="#f43f5e" />
                  <rect x="-6" y="30" width="12" height="8" rx="2" fill="#fbbf24" />
                  <rect x="30" y="-6" width="8" height="12" rx="2" fill="#38bdf8" />
                  <rect x="-38" y="-6" width="8" height="12" rx="2" fill="#fbbf24" />
                  <circle cx="0" cy="0" r="9" fill="#d97706" stroke="#fde68a" strokeWidth="1.5" />
                </g>
              </g>
            </g>
          </g>

          {/* Rule B3 Spray Cadence Card */}
          <g transform="translate(16, 224)">
            <g className="a1-b3-card">
              <rect width="324" height="168" rx="10" fill="#1b1018" stroke="#f43f5e" strokeWidth="1.8" />
              <text x="14" y="25" fill="#fda4af" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                RULE B3 · ~1.0s DISTRIBUTED SPRAY
              </text>
              <text x="14" y="50" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                Median Cadence: 1.02s · 48 Rotating IPs
              </text>
              <text x="14" y="72" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                Storm-0940 Calibration: 327 accts / 8 orgs
              </text>
              <text x="14" y="94" fill="#fb7185" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                Volume: &gt;151k failed logons (~2,900/min)
              </text>

              {/* 1-Second Cadence Tick Waveform */}
              <g transform="translate(14, 108)">
                <rect width="296" height="22" rx="4" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                {[12, 42, 72, 102, 132, 162, 192, 222, 252, 280].map((tx, idx) => (
                  <rect key={idx} x={tx} y={idx % 2 === 0 ? 4 : 7} width="6" height={idx % 2 === 0 ? 14 : 11} rx="1.5" fill={idx % 3 === 0 ? '#f43f5e' : '#f59e0b'} />
                ))}
              </g>

              <rect x="14" y="140" width="296" height="14" rx="4" fill="#0f172a" />
              <rect className="a1-spray-bar" x="14" y="140" width="276" height="14" rx="4" fill="#f43f5e" />
            </g>
          </g>
        </g>

        {/* DIRECTIONAL ARROW 2 (Col 2 -> Col 3) + FORWARD MOVING ORB */}
        <path
          className="a1-arr2"
          d="M 782 280 L 838 280"
          stroke="#10b981"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
          markerEnd="url(#a1-arrow-emerald)"
        />
        <g transform="translate(786, 280)">
          <circle className="a1-orb2" cx="0" cy="0" r="6" fill="#6ee7b7" stroke="#10b981" strokeWidth="2" />
        </g>

        {/* COLUMN 3: BEHAVIORAL DEFENSE */}
        <g transform="translate(844, 76)">
          <rect width="324" height="408" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <rect x="0" y="0" width="324" height="36" rx="12" fill="#0f2922" />
          <text x="16" y="23" fill="#34d399" fontFamily={FONT} fontSize="12" fontWeight="800">
            03 · ZEEK SUMSTATS &amp; SURICATA
          </text>

          <g transform="translate(16, 48)">
            <g className="a1-det">
              <rect width="292" height="162" rx="9" fill="#132620" stroke="#10b981" strokeWidth="1.8" />
              <text x="14" y="26" fill="#6ee7b7" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                BEHAVIOR BEATS UA RENAMING
              </text>
              <text x="14" y="52" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                • Operators swap ArtExVerify/1.0
              </text>
              <text x="14" y="76" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                • Zeek SumStats chains B1 + B2 + B3
              </text>
              <text x="14" y="100" fill="#34d399" fontFamily={FONT} fontSize="10.5">
                • 15m recon + 120s SSO + ~1s cadence
              </text>
              <text x="14" y="130" fill="#6ee7b7" fontFamily={FONT} fontSize="10" fontWeight="700">
                Emits Tier T2 Behavioral Alert (sid:7202601)
              </text>
            </g>
          </g>

          <g transform="translate(16, 224)">
            <g className="a1-det">
              <rect width="292" height="168" rx="9" fill="#1b182e" stroke="#a855f7" strokeWidth="1.6" />
              <text x="14" y="26" fill="#d8b4fe" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                PERIMETER HARDENING CHECKLIST
              </text>
              <text x="14" y="54" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                1. Strip *.js.map &amp; swagger/openapi
              </text>
              <text x="14" y="78" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                2. Strictly reject JWT alg:none
              </text>
              <text x="14" y="102" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                3. Enforce FIDO2 MFA &amp; smart lockout
              </text>
              <text x="14" y="126" fill="#34d399" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                4. Run Suricata 7 + Zeek SumStats
              </text>
              <text x="14" y="150" fill="#94a3b8" fontFamily={FONT} fontSize="9.5">
                Eliminates blind reliance on static strings
              </text>
            </g>
          </g>
        </g>

        {/* LIVE 4-LINE TELEMETRY TRACE BAR */}
        <g transform="translate(32, 498)">
          <rect width="1136" height="122" rx="10" fill="#09101d" stroke="#1e293b" strokeWidth="1.5" />
          <text x="18" y="24" fill="#fbbf24" fontFamily={FONT} fontSize="11" fontWeight="800" className="clip-label">
            EDGE-TAP-01 · ZEEK HTTP.LOG + SURICATA 7 LIVE TRACE
          </text>
          <text className="a1-tr0" x="18" y="48" fill="#fde68a" fontFamily={FONT} fontSize="10.5">
            &gt; [+00.24s] B1: GET /assets/app.bundle.js.map -&gt; /openapi.json -&gt; unseen /api/v2/internal/admin/export (X-ARTX-KEY)
          </text>
          <text className="a1-tr1" x="18" y="69" fill="#fda4af" fontFamily={FONT} fontSize="10.5">
            &gt; [+38.15s] B2: POST /oauth/token (JWT alg:none) + 64 distinct /sso/* route variants inside 92s (UA=ArtExVerify/1.0)
          </text>
          <text className="a1-tr2" x="18" y="90" fill="#fb7185" fontFamily={FONT} fontSize="10.5">
            &gt; [+71.02s] B3: Distributed Password Spray · 1.02s median cadence · 48 rotating IPs · 2,840 failed logons/min
          </text>
          <text className="a1-tr3" x="18" y="111" fill="#6ee7b7" fontFamily={FONT} fontSize="10.5" fontWeight="700">
            &gt; [DEFENSE] Zeek SumStats correlates B1+B2+B3 -&gt; Tier T2 Behavioral Alert (invariant to User-Agent renaming)
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
