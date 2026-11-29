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
    title: 'TEARDROP decodes Cobalt Strike Beacon from a fake JPG in RAM to steal the ADFS-01 signing key',
    story: 'A silent master thief slips from the monitoring hall into the treasury vault and copies the chief brass signet stamp.',
    technical: 'Memory-only C++ TEARDROP loader pivots to on-premises ADFS-01 and exports the AD FS token-signing certificate private key.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Outside the corporate network, operators forge offline Golden SAML 2.0 XML assertions',
    story: 'From their own workshop far outside the city walls, the intruders press valid royal passes without ever touching the gatehouse.',
    technical: 'Offline-signed SAML assertions impersonate exec.admin@corp.example from 198.51.100.204 while completely bypassing MFA.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Microsoft Entra ID trusts the genuine stolen signature and grants cloud access with zero AD FS logs',
    story: 'Cloud reading rooms accept the freshly stamped pass immediately while the local front-gate ledger stays totally blank.',
    technical: 'EntraSigninId=8f92e41c-9a01 succeeds via SAML2_Federated while MatchingOnPremADFS_EID1200=ZERO_RECORDS.',
  },
  {
    id: 3,
    tag: '04',
    title: 'KQL left-anti join on Entra SigninLogs vs AD FS Event ID 1200 exposes Golden SAML instantly',
    story: 'Matching cloud guest tickets against front-gate ledger stubs catches every forged pass and triggers a double vault re-key.',
    technical: 'Run KQL leftanti against SecurityEvent EventID 1200, move AD FS keys to HSMs, and perform double signing-cert rotation.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'ADFS-01', transform: 'scale(1.22) translate(115px, 35px)' },
  { id: 'CLOUD SAML', transform: 'scale(1.22) translate(-95px, 50px)' },
  { id: 'KQL AUDIT', transform: 'scale(1.24) translate(-95px, -85px)' },
];

export function SunburstStep4GoldenSamlClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.sunb4-key-extract'), { opacity: 0.25, y: 12 });
    tl.set(q('.sunb4-wire-down, .sunb4-wire-cloud'), { strokeDasharray: 260, strokeDashoffset: 260 });
    tl.set(q('.sunb4-forge-card'), { opacity: 0.22, scale: 0.94, transformOrigin: '50% 50%' });
    tl.set(q('.sunb4-cloud-card'), { opacity: 0.25 });
    tl.set(q('.sunb4-orphan-row'), { opacity: 0.18, x: 16 });
    tl.set(q('.sunb4-bar'), { opacity: 0.25, y: 12 });

    // Beat 0: TEARDROP RAM decode & ADFS-01 token-signing key export
    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.sunb4-key-extract'), { opacity: 1, y: 0, duration: clipPace.travel * 0.85, ease: 'back.out(1.4)' }, 'b0');
    tl.to(q('.sunb4-wire-down'), { strokeDashoffset: 0, duration: 0.65, ease: 'none' }, 'b0+=0.35');
    tl.to({}, { duration: clipPace.hold });

    // Beat 1: Offline Golden SAML forgery bypassing MFA
    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.sunb4-forge-card'), { opacity: 1, scale: 1, duration: clipPace.teach * 0.8, ease: 'back.out(1.5)' }, 'b1');
    tl.to({}, { duration: clipPace.hold });

    // Beat 2: Forged pass flies straight to Cloud Plane (Entra ID) while AD FS EID 1200 stays ZERO
    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.sunb4-wire-cloud'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2');
    tl.to(q('.sunb4-cloud-card'), { opacity: 1, duration: 0.5, ease: 'power2.out' }, 'b2+=0.2');
    tl.to(q('.sunb4-orphan-row'), { opacity: 1, x: 0, stagger: 0.2, duration: 0.55, ease: 'power2.out' }, 'b2+=0.35');
    tl.to({}, { duration: clipPace.hold });

    // Beat 3: KQL leftanti & HSM double-rotation defense bar
    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.sunb4-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-sunburst-step4"
      stageLabel="STEP #4"
      mitreId="T1552.004"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="TEARDROP memory loader stealing ADFS-01 token-signing private key to mint offline Golden SAML assertions caught by Entra ID vs AD FS Event ID 1200 KQL left-anti join"
      >
        <defs>
          <linearGradient id="sunb4-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#09101d" />
          </linearGradient>
          <linearGradient id="sunb4-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="55%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="sunb4" />

        {/* Header */}
        <text x="32" y="34" fill="#94a3b8" fontSize="12.5" fontWeight="700" fontFamily={FONT} letterSpacing="0.1em">
          SPLIT-PLANE IDENTITY PIVOT · TEARDROP → ADFS-01 KEY THEFT → OFFLINE GOLDEN SAML → KQL AUDIT
        </text>
        <text x="1168" y="34" textAnchor="end" fill="#86efac" fontSize="12" fontWeight="700" fontFamily={FONT}>
          ENTRA SAML VS. AD FS EID 1200
        </text>

        {/* TOP-LEFT: ON-PREMISES ADFS-01 & TEARDROP LOADER (x=32..424, y=64..268) */}
        <rect x="32" y="64" width="392" height="204" rx="14" fill="url(#sunb4-slate)" stroke="#eab308" strokeWidth="2.4" />
        <rect x="46" y="76" width="364" height="30" rx="6" fill="#422006" stroke="#eab308" strokeWidth="1.2" />
        <text x="228" y="96" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          1. ON-PREM PLANE · ADFS-01 VAULT
        </text>

        <g transform="translate(50, 118)">
          <g className="sunb4-key-extract">
            <rect x="0" y="0" width="356" height="62" rx="8" fill="#1b0710" stroke="#f43f5e" strokeWidth="1.8" />
            <text x="178" y="24" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="800" fontFamily={FONT}>
              TEARDROP MEMORY LOADER (NO DISK DROP)
            </text>
            <text x="178" y="47" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
              Decodes Cobalt Strike Beacon from fake JPG in RAM
            </text>

            <rect x="0" y="74" width="356" height="62" rx="8" fill="#0b1322" stroke="url(#sunb4-gold)" strokeWidth="2" />
            <text x="178" y="99" textAnchor="middle" fill="#fef08a" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
              EXPORTS AD FS TOKEN-SIGNING PRIVATE KEY
            </text>
            <text x="178" y="122" textAnchor="middle" fill="#fde68a" fontSize="9.6" fontFamily={FONT}>
              Copied off-host · Private key not bound inside HSM
            </text>
          </g>
        </g>

        {/* Vertical Exfiltration Connector: ADFS-01 -> Offline Forgery Desk */}
        <line x1="228" y1="270" x2="228" y2="300" stroke="#334155" strokeWidth="8" />
        <line className="sunb4-wire-down" x1="228" y1="270" x2="228" y2="300" stroke="#eab308" strokeWidth="4" strokeDasharray="6 4" />

        {/* BOTTOM-LEFT: OFFLINE GOLDEN SAML FORGERY WORKSHOP (x=32..424, y=302..486) */}
        <g transform="translate(32, 302)">
          <g className="sunb4-forge-card">
            <rect x="0" y="0" width="392" height="184" rx="14" fill="url(#sunb4-slate)" stroke="#f43f5e" strokeWidth="2.4" />
            <rect x="14" y="12" width="364" height="30" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
            <text x="196" y="32" textAnchor="middle" fill="#fda4af" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              2. OFFLINE FORGERY DESK (OUTSIDE CORP)
            </text>

            <rect x="20" y="54" width="352" height="114" rx="10" fill="url(#sunb4-gold)" stroke="#fef9c3" strokeWidth="2" />
            <rect x="28" y="62" width="336" height="98" rx="7" fill="#180d12" />
            <text x="196" y="87" textAnchor="middle" fill="#fef08a" fontSize="11.8" fontWeight="800" fontFamily={FONT}>
              FORGED GOLDEN SAML 2.0 ASSERTION
            </text>
            <text x="196" y="110" textAnchor="middle" fill="#7dd3fc" fontSize="10.4" fontWeight="700" fontFamily={FONT}>
              UPN: exec.admin@corp.example
            </text>
            <text x="196" y="131" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
              SourceIP: 198.51.100.204 · MFA BYPASSED
            </text>
            <text x="196" y="150" textAnchor="middle" fill="#cbd5e1" fontSize="9.4" fontFamily={FONT}>
              Signed offline with stolen AD FS key · Zero IdP traffic
            </text>
          </g>
        </g>

        {/* Curved Direct Bypass Arrow: Offline Forge -> Cloud Plane (bypasses On-Prem AD FS logs!) */}
        <path d="M 426 394 C 466 394, 444 166, 486 166" fill="none" stroke="#334155" strokeWidth="8" />
        <path className="sunb4-wire-cloud" d="M 426 394 C 466 394, 444 166, 486 166" fill="none" stroke="#f43f5e" strokeWidth="4" strokeDasharray="8 6" />

        {/* TOP-RIGHT: CLOUD READING ROOM GATE (ENTRA ID / EXCHANGE ONLINE) (x=488..1168, y=64..248) */}
        <g transform="translate(488, 64)">
          <g className="sunb4-cloud-card">
            <rect x="0" y="0" width="680" height="184" rx="14" fill="url(#sunb4-slate)" stroke="#38bdf8" strokeWidth="2.4" />
            <rect x="16" y="12" width="648" height="30" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="340" y="32" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              3. CLOUD PLANE · MICROSOFT ENTRA ID &amp; EXCHANGE ONLINE
            </text>

            <rect x="20" y="54" width="310" height="114" rx="10" fill="#090f1a" stroke="#38bdf8" strokeWidth="1.6" />
            <text x="175" y="80" textAnchor="middle" fill="#bae6fd" fontSize="11" fontWeight="800" fontFamily={FONT}>
              FEDERATED TOKEN ACCEPTED
            </text>
            <text x="175" y="105" textAnchor="middle" fill="#fef08a" fontSize="10.2" fontFamily={FONT}>
              EntraSigninId: 8f92e41c-9a01
            </text>
            <text x="175" y="128" textAnchor="middle" fill="#86efac" fontSize="10" fontFamily={FONT}>
              AuthMethod: SAML2_Federated
            </text>
            <text x="175" y="150" textAnchor="middle" fill="#fda4af" fontSize="9.8" fontFamily={FONT}>
              No MFA challenge triggered
            </text>

            <rect x="348" y="54" width="312" height="114" rx="10" fill="#180710" stroke="#e11d48" strokeWidth="1.6" />
            <text x="504" y="80" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="800" fontFamily={FONT}>
              CLOUD SESSION IMPACT
            </text>
            <text x="504" y="105" textAnchor="middle" fill="#f8fafc" fontSize="10.2" fontFamily={FONT}>
              Executive Exchange Online &amp; Graph API
            </text>
            <text x="504" y="128" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              Any federated user impersonated at will
            </text>
            <text x="504" y="150" textAnchor="middle" fill="#cbd5e1" fontSize="9.6" fontFamily={FONT}>
              Validates because AD FS cert is authentic
            </text>
          </g>
        </g>

        {/* BOTTOM-RIGHT: SIEM LEDGER GAP RECONCILIATION TABLE (x=488..1168, y=268..486) */}
        <rect x="488" y="268" width="680" height="218" rx="14" fill="#09101d" stroke="#10b981" strokeWidth="2.4" />
        <rect x="504" y="280" width="648" height="30" rx="6" fill="#052e16" stroke="#10b981" strokeWidth="1.2" />
        <text x="828" y="300" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          4. BLUE-TEAM LEDGER RECONCILIATION · CLOUD TICKET VS. EMPTY AD FS FRONT-GATE STUB
        </text>

        {/* Row 1: Cloud SigninLogs */}
        <g transform="translate(508, 322)">
          <g className="sunb4-orphan-row">
            <rect x="0" y="0" width="640" height="44" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="18" y="27" fill="#7dd3fc" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
              Entra ID SigninLogs
            </text>
            <text x="206" y="27" fill="#f8fafc" fontSize="10.4" fontFamily={FONT}>
              exec.admin@corp.example · 198.51.100.204
            </text>
            <rect x="520" y="9" width="106" height="26" rx="5" fill="#082f49" stroke="#38bdf8" />
            <text x="573" y="26" textAnchor="middle" fill="#bae6fd" fontSize="10" fontWeight="800" fontFamily={FONT}>
              LOGIN PRESENT
            </text>
          </g>
        </g>

        {/* Row 2: On-Prem AD FS Event ID 1200 */}
        <g transform="translate(508, 376)">
          <g className="sunb4-orphan-row">
            <rect x="0" y="0" width="640" height="44" rx="8" fill="#1f0810" stroke="#f43f5e" strokeWidth="1.8" />
            <text x="18" y="27" fill="#fda4af" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
              On-Prem AD FS EID 1200
            </text>
            <text x="206" y="27" fill="#fef08a" fontSize="10.4" fontWeight="700" fontFamily={FONT}>
              Matching Token Issuance Record: NONE
            </text>
            <rect x="520" y="9" width="106" height="26" rx="5" fill="#450a0a" stroke="#fb7185" />
            <text x="573" y="26" textAnchor="middle" fill="#fecdd3" fontSize="10" fontWeight="800" fontFamily={FONT}>
              ZERO RECORDS
            </text>
          </g>
        </g>

        {/* Row 3: Verdict Banner */}
        <g transform="translate(508, 430)">
          <g className="sunb4-orphan-row">
            <rect x="0" y="0" width="640" height="42" rx="8" fill="#052e16" stroke="#34d399" strokeWidth="1.8" />
            <text x="320" y="26" textAnchor="middle" fill="#bbf7d0" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
              ALERT: GOLDEN_SAML_ORPHAN_CLOUD_LOGIN (OFFLINE FORGERY CONFIRMED)
            </text>
          </g>
        </g>

        {/* BOTTOM KQL + HSM REMEDIATION BAR (y=506..604) */}
        <g transform="translate(32, 506)">
          <g className="sunb4-bar">
            <rect x="0" y="0" width="1136" height="96" rx="12" fill="#0f172a" stroke="#10b981" strokeWidth="2.4" />
            <rect x="18" y="18" width="176" height="60" rx="8" fill="#052e16" stroke="#34d399" strokeWidth="1.6" />
            <text x="106" y="43" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="800" fontFamily={FONT}>
              KQL LEFT-ANTI
            </text>
            <text x="106" y="64" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
              T1552.004
            </text>
            <text x="216" y="42" fill="#f8fafc" fontSize="13.2" fontWeight="700" fontFamily={FONT}>
              KQL: SigninLogs | join kind=leftanti (SecurityEvent | where EventID == 1200) on UserPrincipalName
            </text>
            <text x="216" y="69" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              EVICTION: Bind AD FS signing keys in HSMs, perform double certificate rotation, and migrate to cloud-native Entra ID
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
