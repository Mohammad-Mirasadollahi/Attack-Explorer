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
    title: 'Gates G1–G4: Intake -> Source Validation (V1–V4) -> Class A–F -> Hold Generic T4 Noise',
    story: 'Lone generic envelopes settle quietly into amber observation trays without ringing false alarms.',
    technical: 'MMD-072-2026 validates provenance (V1–V4), classifies A–F, and puts generic T4 keywords in HOLD/enrich only.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Gates G5–G7: Tier T3 LLM/OAST egress + Tier T2 behaviors auto-escalate to confirmed T1',
    story: 'When rooftop courier flashes arrive alongside floor intrusions, all eight arches link into one crimson lock.',
    technical: 'Escalation law: T4 + T1/T2 promotes severity; T3 (xcai.pro, artex.lol, *.oast.me, webhook.site) + T2 (B1–B10) -> T1.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Gate G6 & G8: 7-Format Routing + 90-Day IP Alert Decay & 1-Year Retro-Hunt Window',
    story: 'Seven inspection lines receive tailored checklists while expired route cards rotate off automatically.',
    technical: 'Routes rules to Zeek, Sentinel KQL (k01–k08), Sigma, Suricata 7/Snort 3, osquery, YARA, and STIX 2.1 with 90d IP decay.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Confirmed Tier T1 Containment: Isolate host, revoke SP secrets & purge webshells',
    story: 'Crimson lockdown shutters seal the dispatch floor and revoke forged master badges before data leaves.',
    technical: 'Automated SOC response revokes compromised Service Principal 2028 secrets, isolates artx5v hosts, and blocks OAST egress.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'GATES G1-G4', transform: 'scale(1.24) translate(110px, -12px)' },
  { id: 'T3+T2->T1', transform: 'scale(1.24) translate(0px, -12px)' },
  { id: '7 FORMATS', transform: 'scale(1.24) translate(-110px, -12px)' },
];

export function ArtexStep4PlaybookTierClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.a4-g14'), { x: -48, opacity: 0.25 });
    tl.set(q('.a4-arr1'), { strokeDasharray: 160, strokeDashoffset: 160 });
    tl.set(q('.a4-esc'), { scale: 0.85, opacity: 0, transformOrigin: '155px 100px' });
    tl.set(q('.a4-arr2'), { strokeDasharray: 160, strokeDashoffset: 160 });
    tl.set(q('.a4-pack'), { y: 14, opacity: 0.2 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.a4-g14'), { x: 0, opacity: 1, duration: clipPace.travel, ease: 'power2.out' }, 'b0');

    tl.addLabel('b1', `+=${clipPace.hold}`).call(() => setBeat(1), [], 'b1');
    tl.to(q('.a4-arr1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b1');
    tl.to(q('.a4-esc'), { scale: 1, opacity: 1, duration: 0.85, ease: 'back.out(1.4)' }, 'b1+=0.15');

    tl.addLabel('b2', `+=${clipPace.hold}`).call(() => setBeat(2), [], 'b2');
    tl.to(q('.a4-arr2'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b2');
    tl.to(q('.a4-pack'), { y: 0, opacity: 1, stagger: 0.2, duration: 0.75, ease: 'power2.out' }, 'b2+=0.15');

    tl.addLabel('b3', `+=${clipPace.hold}`).call(() => setBeat(3), [], 'b3');

    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-artex-step4"
      stageLabel="STEP 04 · MMD-072-2026 8-GATE PLAYBOOK & 7-FORMAT ENFORCEMENT"
      mitreId="T1071.001"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="w-full h-full select-none" aria-label="Step 4 MMD-072-2026 8-gate playbook and T1 to T4 escalation blueprint">
        <FilmBackdrop prefix="a4" />

        <g transform="translate(28, 20)">
          <rect width="1144" height="44" rx="8" fill="#0d182b" stroke="#047857" strokeWidth="1.5" />
          <rect x="0" y="0" width="8" height="44" rx="4" fill="#10b981" />
          <text x="22" y="27" fill="#f8fafc" fontFamily={FONT} fontSize="13" fontWeight="700">
            MMD-072-2026 PACK v1.1.7 (TLP:CLEAR · DRL 1.1) · 8-GATE ENGINEERING PIPELINE
          </text>
          <text x="1124" y="27" textAnchor="end" fill="#6ee7b7" fontFamily={FONT} fontSize="12" fontWeight="700">
            G1–G8 · T3 + T2 -&gt; T1 LOCK
          </text>
        </g>

        {/* COLUMN 1: GATES G1-G4 */}
        <g transform="translate(36, 92)">
          <rect width="318" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#fbbf24" fontFamily={FONT} fontSize="12" fontWeight="800">
            01 · GATES G1–G4 · HYGIENE
          </text>
          <line x1="18" y1="42" x2="300" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(20, 66)">
            <g className="a4-g14">
              <rect width="278" height="176" rx="10" fill="#23190d" stroke="#f59e0b" strokeWidth="2" />
              <text x="14" y="28" fill="#fde68a" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                INTAKE &amp; NOISE SUPPRESSION
              </text>
              <text x="14" y="54" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                G1: Intake Normalization
              </text>
              <text x="14" y="76" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                G2: Source Validation (V1–V4)
              </text>
              <text x="14" y="98" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                G3: Indicator Class (A–F)
              </text>
              <text x="14" y="122" fill="#fb7185" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                G4: Exclusions &amp; HOLD Queue
              </text>
              <text x="14" y="148" fill="#94a3b8" fontFamily={FONT} fontSize="10">
                T4 generic strings never page alone
              </text>
            </g>
          </g>

          <rect x="20" y="264" width="278" height="134" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1" />
          <text x="32" y="290" fill="#38bdf8" fontFamily={FONT} fontSize="11" fontWeight="700">
            TIER T3 ENRICHMENT SIGNALS
          </text>
          <text x="32" y="316" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
            LLM Gateway: xcai.pro / artex.lol
          </text>
          <text x="32" y="338" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
            OAST: webhook.site / *.oast.me
          </text>
          <text x="32" y="360" fill="#94a3b8" fontFamily={FONT} fontSize="10">
            DNS: *.dnslog.cn (Zeek DNS/SNI)
          </text>
        </g>

        <path className="a4-arr1" d="M 358 296 L 418 296" stroke="#38bdf8" strokeWidth="3.5" fill="none" strokeLinecap="round" />

        {/* COLUMN 2: ESCALATION LAW */}
        <g transform="translate(422, 92)">
          <rect width="346" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#fb7185" fontFamily={FONT} fontSize="12" fontWeight="800">
            02 · GATES G5–G7 · ESCALATION
          </text>
          <line x1="18" y1="42" x2="328" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(18, 66)">
            <g className="a4-esc">
              <rect width="310" height="170" rx="10" fill="#1e1222" stroke="#e11d48" strokeWidth="2" />
              <text x="14" y="28" fill="#fda4af" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                CO-OCCURRENCE ESCALATION LAW
              </text>
              <text x="14" y="56" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                • T4 alone -&gt; HOLD / Enrich Only
              </text>
              <text x="14" y="80" fill="#38bdf8" fontFamily={FONT} fontSize="10.5">
                • T4 + T1/T2 -&gt; Higher Severity
              </text>
              <text x="14" y="106" fill="#fb7185" fontFamily={FONT} fontSize="11" fontWeight="800">
                • T3 + T2 (B1-B10) -&gt; TIER T1 LOCK
              </text>
              <text x="14" y="134" fill="#cbd5e1" fontFamily={FONT} fontSize="10">
                Multi-sensor proof beats renaming
              </text>
            </g>
          </g>

          <rect x="18" y="256" width="310" height="142" rx="8" fill="#0f172a" stroke="#10b981" strokeWidth="1.4" />
          <text x="30" y="282" fill="#6ee7b7" fontFamily={FONT} fontSize="11" fontWeight="800">
            GATE G8 · LIFETIME &amp; FP POLICY
          </text>
          <text x="30" y="308" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
            • Ephemeral IPs: Alert 90 Days
          </text>
          <text x="30" y="330" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
            • Retro-Hunt Retention: 1 Year
          </text>
          <text x="30" y="352" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
            • Continuous FP Regression Suite
          </text>
          <text x="30" y="374" fill="#94a3b8" fontFamily={FONT} fontSize="10">
            Prevents cloud-IP alert rot
          </text>
        </g>

        <path className="a4-arr2" d="M 772 296 L 830 296" stroke="#10b981" strokeWidth="3.5" fill="none" strokeLinecap="round" />

        {/* COLUMN 3: 7-FORMAT ROUTING */}
        <g transform="translate(834, 92)">
          <rect width="330" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#34d399" fontFamily={FONT} fontSize="12" fontWeight="800">
            03 · 7-FORMAT DEFENSE PACK
          </text>
          <line x1="18" y1="42" x2="312" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(18, 66)">
            <g className="a4-pack">
              <rect width="294" height="176" rx="9" fill="#17241e" stroke="#10b981" strokeWidth="1.8" />
              <text x="14" y="28" fill="#6ee7b7" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                GATE G6 SENSOR ROUTING
              </text>
              <text x="14" y="54" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                1. Zeek L3/L4 + DNS/SNI + SumStats
              </text>
              <text x="14" y="76" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                2. Sentinel KQL (k01–k08, B4/B6)
              </text>
              <text x="14" y="98" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                3. Sigma (B1–B10) &amp; Suricata/Snort
              </text>
              <text x="14" y="120" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                4. osquery + YARA + STIX 2.1
              </text>
              <text x="14" y="148" fill="#34d399" fontFamily={FONT} fontSize="10" fontWeight="700">
                TLP:CLEAR · License DRL 1.1
              </text>
            </g>
          </g>

          <g transform="translate(18, 262)">
            <g className="a4-pack">
              <rect width="294" height="136" rx="9" fill="#1e1222" stroke="#f43f5e" strokeWidth="1.5" />
              <text x="14" y="28" fill="#fda4af" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                TIER T1 INCIDENT ACTIONS
              </text>
              <text x="14" y="54" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                • Revoke SP role &amp; 2028 secrets
              </text>
              <text x="14" y="78" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                • Isolate artx5v / zzartx hosts
              </text>
              <text x="14" y="102" fill="#34d399" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                • Block xcai.pro &amp; OAST egress
              </text>
            </g>
          </g>
        </g>

        <g transform="translate(28, 540)">
          <rect width="1144" height="72" rx="10" fill="#0b1322" stroke="#1e293b" strokeWidth="1.5" />
          <text x="20" y="30" fill="#6ee7b7" fontFamily={FONT} fontSize="12" fontWeight="800">
            GROUNDED FORENSIC TAKEAWAY · MALWAREMUSTDIE MMD-072-2026 PLAYBOOK
          </text>
          <text x="20" y="54" fill="#cbd5e1" fontFamily={FONT} fontSize="11">
            Disciplined 8-gate triage eliminates T4 keyword fatigue while promoting correlated T3 + T2 multi-agent activity into immediate Tier T1 containment.
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
