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
    title: 'Rule B4: No-MFA Service Principal hits ARM 4xx and self-corrects api-version in 28–80s',
    story: 'A mechanical vault arm reads a red rejection slip, pauses forty seconds, recalibrates, and swings the safe open.',
    technical: 'LLM parses ARM 400 InvalidApiVersion error, rewrites api-version=2023-07-01 within 28–80s, and reads Key Vault secrets.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Rule B6 (Storm-0940): Vendor SP grants itself Global Admin across ~50 tenants via internal IPv6',
    story: 'A trusted contractor badge walks an inner glass corridor bypassed by exterior guards and elevates to Chief Director.',
    technical: 'Compromised multi-tenant ConnectWise Cloud Backup SP assigns Global/Exchange Admin from Microsoft-internal IPv6.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Minutes later, Python-urllib/3.12 adds 2028 client secrets & runs sorted-GUID Graph sweeps',
    story: 'Within minutes the badge hub dispenses multi-year spare master keys across neighboring branch offices.',
    technical: 'Automated Python-urllib/3.12 script adds 2-year client secrets to MSP/security apps and enumerates tenants in sorted GUID order.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Defense: IP-agnostic Sentinel KQL joins SP privileged role grants with secret additions',
    story: 'Auditors stop watching street addresses and lock onto any badge that promotes itself and mints spare keys.',
    technical: 'Sentinel KQL k01–k08 alerts IP-agnostically whenever ActorAppId grants Global/Exchange Admin and adds secrets within 30m.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'RULE B4', transform: 'scale(1.24) translate(110px, -12px)' },
  { id: 'RULE B6 SP', transform: 'scale(1.24) translate(0px, -12px)' },
  { id: 'KQL JOIN', transform: 'scale(1.24) translate(-110px, -12px)' },
];

export function ArtexStep2CloudRetrySpClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.a2-b4'), { y: 18, opacity: 0.25 });
    tl.set(q('.a2-arr1'), { strokeDasharray: 160, strokeDashoffset: 160 });
    tl.set(q('.a2-b6'), { scale: 0.85, opacity: 0, transformOrigin: '155px 96px' });
    tl.set(q('.a2-sec'), { y: 16, opacity: 0.2 });
    tl.set(q('.a2-arr2'), { strokeDasharray: 160, strokeDashoffset: 160 });
    tl.set(q('.a2-kql'), { y: 14, opacity: 0.2 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.a2-b4'), { y: 0, opacity: 1, duration: clipPace.travel, ease: 'power2.out' }, 'b0');

    tl.addLabel('b1', `+=${clipPace.hold}`).call(() => setBeat(1), [], 'b1');
    tl.to(q('.a2-arr1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b1');
    tl.to(q('.a2-b6'), { scale: 1, opacity: 1, duration: 0.85, ease: 'back.out(1.4)' }, 'b1+=0.15');

    tl.addLabel('b2', `+=${clipPace.hold}`).call(() => setBeat(2), [], 'b2');
    tl.to(q('.a2-sec'), { y: 0, opacity: 1, duration: 0.75, ease: 'power2.out' }, 'b2');

    tl.addLabel('b3', `+=${clipPace.hold}`).call(() => setBeat(3), [], 'b3');
    tl.to(q('.a2-arr2'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b3');
    tl.to(q('.a2-kql'), { y: 0, opacity: 1, stagger: 0.2, duration: 0.75, ease: 'power2.out' }, 'b3+=0.2');

    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-artex-step2"
      stageLabel="STEP 02 · B4 AGENTIC CLOUD RETRY & B6 VENDOR SP ESCALATION"
      mitreId="T1098.001"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="w-full h-full select-none" aria-label="Step 2 ARTEX B4 cloud retry and B6 vendor service principal escalation blueprint">
        <FilmBackdrop prefix="a2" />

        <g transform="translate(28, 20)">
          <rect width="1144" height="44" rx="8" fill="#0d182b" stroke="#9f1239" strokeWidth="1.5" />
          <rect x="0" y="0" width="8" height="44" rx="4" fill="#f43f5e" />
          <text x="22" y="27" fill="#f8fafc" fontFamily={FONT} fontSize="13" fontWeight="700">
            CLOUD CONTROL PLANE · AZURE ARM &amp; MULTI-TENANT ENTRA ID (STORM-0940 / CONNECTWISE CASE)
          </text>
          <text x="1124" y="27" textAnchor="end" fill="#fda4af" fontFamily={FONT} fontSize="12" fontWeight="700">
            RULES B4 &amp; B6 · IP-AGNOSTIC KQL
          </text>
        </g>

        {/* COLUMN 1: RULE B4 */}
        <g transform="translate(36, 92)">
          <rect width="318" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#fbbf24" fontFamily={FONT} fontSize="12" fontWeight="800">
            01 · RULE B4 · AGENTIC RETRY
          </text>
          <line x1="18" y1="42" x2="300" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(20, 66)">
            <g className="a2-b4">
              <rect width="278" height="176" rx="10" fill="#23190d" stroke="#f59e0b" strokeWidth="2" />
              <text x="14" y="28" fill="#fde68a" fontFamily={FONT} fontSize="12" fontWeight="800">
                LLM SELF-CORRECTING LOOP
              </text>
              <text x="14" y="56" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                t=0s: SP sign-in (No MFA)
              </text>
              <text x="14" y="78" fill="#fb7185" fontFamily={FONT} fontSize="10.5">
                t=4s: ARM 400 InvalidApiVersion
              </text>
              <text x="14" y="102" fill="#fbbf24" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                t=+28..80s: LLM fixes api-version
              </text>
              <text x="14" y="126" fill="#34d399" fontFamily={FONT} fontSize="10.5">
                t=+42s: Key Vault / Storage 200
              </text>
              <text x="14" y="152" fill="#94a3b8" fontFamily={FONT} fontSize="10">
                Distinct 28-80s reasoning cadence
              </text>
            </g>
          </g>

          <rect x="20" y="264" width="278" height="134" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1" />
          <text x="32" y="290" fill="#38bdf8" fontFamily={FONT} fontSize="11" fontWeight="700">
            WHY B4 STANDS OUT
          </text>
          <text x="32" y="316" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
            • Static scripts fail repeatedly
          </text>
          <text x="32" y="338" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
            • Humans take minutes to debug
          </text>
          <text x="32" y="360" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
            • LLM reads 4xx &amp; fixes in 28-80s
          </text>
        </g>

        <path className="a2-arr1" d="M 358 296 L 418 296" stroke="#f43f5e" strokeWidth="3.5" fill="none" strokeLinecap="round" />

        {/* COLUMN 2: RULE B6 */}
        <g transform="translate(422, 92)">
          <rect width="346" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#fb7185" fontFamily={FONT} fontSize="12" fontWeight="800">
            02 · RULE B6 · VENDOR SP ESCALATION
          </text>
          <line x1="18" y1="42" x2="328" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(18, 66)">
            <g className="a2-b6">
              <rect width="310" height="156" rx="10" fill="#1e1222" stroke="#e11d48" strokeWidth="2" />
              <text x="14" y="28" fill="#fda4af" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                MULTI-TENANT VENDOR SP ABUSE
              </text>
              <text x="14" y="54" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                Actor: Cloud Backup Vendor SP
              </text>
              <text x="14" y="76" fill="#fb7185" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                Action: Self-assign Global Admin
              </text>
              <text x="14" y="98" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                Origin: MSFT Internal Private IPv6
              </text>
              <text x="14" y="122" fill="#38bdf8" fontFamily={FONT} fontSize="10.5">
                Impact: ~50 Tenants · Defeats IP Lists
              </text>
            </g>
          </g>

          <g transform="translate(18, 242)">
            <g className="a2-sec">
              <rect width="310" height="156" rx="8" fill="#17142b" stroke="#a855f7" strokeWidth="1.5" />
              <text x="14" y="28" fill="#d8b4fe" fontFamily={FONT} fontSize="11" fontWeight="800">
                MINUTES LATER · SECRET MINTING
              </text>
              <text x="14" y="54" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                UA: Python-urllib/3.12
              </text>
              <text x="14" y="76" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                Adds 2028 Client Secrets to MSP Apps
              </text>
              <text x="14" y="98" fill="#fb7185" fontFamily={FONT} fontSize="10.5">
                Sorted-GUID Cross-Tenant Token Sweep
              </text>
              <text x="14" y="124" fill="#94a3b8" fontFamily={FONT} fontSize="10">
                Durable access survives password reset
              </text>
            </g>
          </g>
        </g>

        <path className="a2-arr2" d="M 772 296 L 830 296" stroke="#10b981" strokeWidth="3.5" fill="none" strokeLinecap="round" />

        {/* COLUMN 3: IP-AGNOSTIC KQL */}
        <g transform="translate(834, 92)">
          <rect width="330" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#34d399" fontFamily={FONT} fontSize="12" fontWeight="800">
            03 · SENTINEL KQL (IP-AGNOSTIC)
          </text>
          <line x1="18" y1="42" x2="312" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(18, 66)">
            <g className="a2-kql">
              <rect width="294" height="156" rx="9" fill="#17241e" stroke="#10b981" strokeWidth="1.8" />
              <text x="14" y="28" fill="#6ee7b7" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                KQL B6 ROLE-&gt;SECRET JOIN
              </text>
              <text x="14" y="54" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                AuditLogs | Role == Global Admin
              </text>
              <text x="14" y="76" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                join Certificates &amp; Secrets Add
              </text>
              <text x="14" y="98" fill="#34d399" fontFamily={FONT} fontSize="10.5">
                on ActorAppId within 30 minutes
              </text>
              <text x="14" y="122" fill="#fb7185" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                NO IP FILTER (Catches Internal IPv6)
              </text>
            </g>
          </g>

          <g transform="translate(18, 242)">
            <g className="a2-kql">
              <rect width="294" height="156" rx="9" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
              <text x="14" y="28" fill="#7dd3fc" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                CLOUD CONTAINMENT PLAYBOOK
              </text>
              <text x="14" y="56" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                1. Revoke vendor SP &amp; 2028 secrets
              </text>
              <text x="14" y="80" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                2. Audit multi-tenant GDAP scopes
              </text>
              <text x="14" y="104" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                3. Alert on Python-urllib Graph calls
              </text>
              <text x="14" y="128" fill="#34d399" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                4. Require workload identity CA
              </text>
            </g>
          </g>
        </g>

        <g transform="translate(28, 540)">
          <rect width="1144" height="72" rx="10" fill="#0b1322" stroke="#1e293b" strokeWidth="1.5" />
          <text x="20" y="30" fill="#fda4af" fontFamily={FONT} fontSize="12" fontWeight="800">
            GROUNDED FORENSIC TAKEAWAY · STORM-0940 / CONNECTWISE CLOUD BACKUP CASE (B6)
          </text>
          <text x="20" y="54" fill="#cbd5e1" fontFamily={FONT} fontSize="11">
            Because compromised multi-tenant vendor Service Principals act from internal cloud IPv6, only IP-agnostic role-grant + secret-add KQL joins expose the takeover.
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
