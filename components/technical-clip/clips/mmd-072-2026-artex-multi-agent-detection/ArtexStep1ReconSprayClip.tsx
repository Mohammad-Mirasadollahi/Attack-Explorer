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
  { id: 'RULE B1', transform: 'scale(1.24) translate(110px, -12px)' },
  { id: 'B2/B3 SPRAY', transform: 'scale(1.24) translate(0px, -12px)' },
  { id: 'ZEEK HUNT', transform: 'scale(1.24) translate(-110px, -12px)' },
];

export function ArtexStep1ReconSprayClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.a1-b1'), { x: -56, opacity: 0.25 });
    tl.set(q('.a1-arr1'), { strokeDasharray: 160, strokeDashoffset: 160 });
    tl.set(q('.a1-b23'), { scale: 0.85, opacity: 0, transformOrigin: '155px 110px' });
    tl.set(q('.a1-arr2'), { strokeDasharray: 160, strokeDashoffset: 160 });
    tl.set(q('.a1-det'), { y: 14, opacity: 0.2 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.a1-b1'), { x: 0, opacity: 1, duration: clipPace.travel, ease: 'power2.out' }, 'b0');

    tl.addLabel('b1', `+=${clipPace.hold}`).call(() => setBeat(1), [], 'b1');
    tl.to(q('.a1-arr1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b1');
    tl.to(q('.a1-b23'), { scale: 1, opacity: 1, duration: 0.85, ease: 'back.out(1.4)' }, 'b1+=0.15');

    tl.addLabel('b2', `+=${clipPace.hold}`).call(() => setBeat(2), [], 'b2');
    tl.to(q('.a1-spray-bar'), { scaleX: 1, duration: 0.9, ease: 'power2.out' }, 'b2');

    tl.addLabel('b3', `+=${clipPace.hold}`).call(() => setBeat(3), [], 'b3');
    tl.to(q('.a1-arr2'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b3');
    tl.to(q('.a1-det'), { y: 0, opacity: 1, stagger: 0.2, duration: 0.75, ease: 'power2.out' }, 'b3+=0.2');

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
        <FilmBackdrop prefix="a1" />

        <g transform="translate(28, 20)">
          <rect width="1144" height="44" rx="8" fill="#0d182b" stroke="#92400e" strokeWidth="1.5" />
          <rect x="0" y="0" width="8" height="44" rx="4" fill="#f59e0b" />
          <text x="22" y="27" fill="#f8fafc" fontFamily={FONT} fontSize="13" fontWeight="700">
            ARTEX HARNESS (198.51.100.62 · PORTS 8787/5435) -&gt; EDGE API &amp; SSO (203.0.113.18)
          </text>
          <text x="1124" y="27" textAnchor="end" fill="#fcd34d" fontFamily={FONT} fontSize="12" fontWeight="700">
            MMD-072-2026 · RULES B1, B2, B3
          </text>
        </g>

        {/* COLUMN 1: RULE B1 */}
        <g transform="translate(36, 92)">
          <rect width="318" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#fbbf24" fontFamily={FONT} fontSize="12" fontWeight="800">
            01 · RULE B1 · RECON CHAIN
          </text>
          <line x1="18" y1="42" x2="300" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(20, 66)">
            <g className="a1-b1">
              <rect width="278" height="162" rx="10" fill="#23190d" stroke="#f59e0b" strokeWidth="2" />
              <text x="14" y="28" fill="#fde68a" fontFamily={FONT} fontSize="12" fontWeight="800">
                SOURCE-MAP -&gt; ADMIN API
              </text>
              <text x="14" y="56" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                1. GET /assets/app.bundle.js.map
              </text>
              <text x="14" y="78" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                2. GET /env.js + /config.json
              </text>
              <text x="14" y="100" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                3. GET /swagger + /openapi.json
              </text>
              <text x="14" y="122" fill="#fb7185" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                4. Unseen /api/v2/admin/export
              </text>
              <text x="14" y="144" fill="#94a3b8" fontFamily={FONT} fontSize="10">
                + .bak/.sql/.env + SSRF 302
              </text>
            </g>
          </g>

          <rect x="20" y="252" width="278" height="146" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1" />
          <text x="32" y="278" fill="#38bdf8" fontFamily={FONT} fontSize="11" fontWeight="700">
            CONFIRMED CLASS A/B MARKERS
          </text>
          <text x="32" y="304" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
            Banner: ### ARTX-AGENT
          </text>
          <text x="32" y="326" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
            Header: X-ARTX-KEY: probe-*
          </text>
          <text x="32" y="348" fill="#fb7185" fontFamily={FONT} fontSize="10.5">
            UA: ArtExVerify/1.0
          </text>
          <text x="32" y="370" fill="#94a3b8" fontFamily={FONT} fontSize="10">
            UA: Mozilla/5.0 (ARTEX)
          </text>
        </g>

        <path className="a1-arr1" d="M 358 296 L 418 296" stroke="#f59e0b" strokeWidth="3.5" fill="none" strokeLinecap="round" />

        {/* COLUMN 2: RULES B2 & B3 */}
        <g transform="translate(422, 92)">
          <rect width="346" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#fb7185" fontFamily={FONT} fontSize="12" fontWeight="800">
            02 · B2 AUTH PROBE &amp; B3 SPRAY
          </text>
          <line x1="18" y1="42" x2="328" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(18, 66)">
            <g className="a1-b23">
              <rect width="310" height="154" rx="10" fill="#1e1222" stroke="#e11d48" strokeWidth="2" />
              <text x="14" y="28" fill="#fda4af" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                RULE B2 · AUTH SURFACE PROBE
              </text>
              <text x="14" y="54" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                • &gt;= 60 SSO route variants / 120s
              </text>
              <text x="14" y="76" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                • JWT alg:none &amp; malformed OAuth
              </text>
              <text x="14" y="98" fill="#38bdf8" fontFamily={FONT} fontSize="10.5">
                • NoSQL injection &amp; ~25k enum
              </text>
              <text x="14" y="124" fill="#94a3b8" fontFamily={FONT} fontSize="10">
                High-velocity multi-agent dispatch
              </text>
            </g>
          </g>

          <rect x="18" y="242" width="310" height="158" rx="8" fill="#1b1018" stroke="#f43f5e" strokeWidth="1.5" />
          <text x="30" y="268" fill="#fda4af" fontFamily={FONT} fontSize="11" fontWeight="800">
            RULE B3 · ~1s DISTRIBUTED SPRAY
          </text>
          <text x="30" y="294" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
            Cadence: ~1.0s median inter-request
          </text>
          <text x="30" y="316" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
            Storm-0940: 327 accts / 8 orgs
          </text>
          <text x="30" y="338" fill="#fb7185" fontFamily={FONT} fontSize="10.5" fontWeight="700">
            Volume: &gt;151k fails (~2,900/min)
          </text>
          <rect x="30" y="356" width="280" height="14" rx="4" fill="#0f172a" />
          <rect className="a1-spray-bar" x="30" y="356" width="256" height="14" rx="4" fill="#f43f5e" />
        </g>

        <path className="a1-arr2" d="M 772 296 L 830 296" stroke="#10b981" strokeWidth="3.5" fill="none" strokeLinecap="round" />

        {/* COLUMN 3: BEHAVIORAL DEFENSE */}
        <g transform="translate(834, 92)">
          <rect width="330" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#34d399" fontFamily={FONT} fontSize="12" fontWeight="800">
            03 · ZEEK SUMSTATS &amp; SURICATA
          </text>
          <line x1="18" y1="42" x2="312" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(18, 66)">
            <g className="a1-det">
              <rect width="294" height="148" rx="9" fill="#17241e" stroke="#10b981" strokeWidth="1.8" />
              <text x="14" y="28" fill="#6ee7b7" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                BEHAVIOR OVER STATIC STRINGS
              </text>
              <text x="14" y="54" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                Operators rename ArtExVerify/1.0
              </text>
              <text x="14" y="76" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                Zeek correlates B1 + B2 + B3
              </text>
              <text x="14" y="98" fill="#34d399" fontFamily={FONT} fontSize="10.5">
                Cadence &amp; chain stay invariant
              </text>
              <text x="14" y="122" fill="#94a3b8" fontFamily={FONT} fontSize="10">
                Tier T2 Behavioral Alert
              </text>
            </g>
          </g>

          <g transform="translate(18, 234)">
            <g className="a1-det">
              <rect width="294" height="164" rx="9" fill="#1e1b2e" stroke="#a855f7" strokeWidth="1.5" />
              <text x="14" y="28" fill="#d8b4fe" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                PERIMETER HARDENING
              </text>
              <text x="14" y="56" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                1. Strip *.js.map &amp; OpenAPI docs
              </text>
              <text x="14" y="82" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                2. Reject JWT alg:none strictly
              </text>
              <text x="14" y="108" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                3. Enforce FIDO2 / smart lockout
              </text>
              <text x="14" y="134" fill="#34d399" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                4. Deploy Suricata 7 + Zeek pack
              </text>
            </g>
          </g>
        </g>

        <g transform="translate(28, 540)">
          <rect width="1144" height="72" rx="10" fill="#0b1322" stroke="#1e293b" strokeWidth="1.5" />
          <text x="20" y="30" fill="#fbbf24" fontFamily={FONT} fontSize="12" fontWeight="800">
            GROUNDED FORENSIC TAKEAWAY · MALWAREMUSTDIE MMD-072-2026 (PACK v1.1.7)
          </text>
          <text x="20" y="54" fill="#cbd5e1" fontFamily={FONT} fontSize="11">
            Hunting the B1-&gt;B2-&gt;B3 sequence (source maps, 60+ SSO variants, ~1s distributed spray) catches ARTEX even after static headers are stripped.
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
