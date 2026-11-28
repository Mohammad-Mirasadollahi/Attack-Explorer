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
    title: 'Using Orion network visibility, operators pivot to the on-premises AD FS server',
    story: 'From the basement blueprint room, the intruder walks straight into the passport-printing vault.',
    technical: 'Post-exploitation TEARDROP/Cobalt Strike extracts the encrypted AD FS token-signing certificate and DKM key.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Offline forging mints Golden SAML assertions for any cloud user without touching AD FS logs',
    story: 'With the stolen embossing die, the intruder prints spotless VIP passports off-site at any hour.',
    technical: 'Self-signed SAML 2.0 XML tokens bypass MFA and leave zero authentication events on the on-premises IdP.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Microsoft 365 and Azure AD trust the forged SAML token and grant full mailbox & Graph access',
    story: 'Cloud gatekeepers verify the genuine gold crest and open executive suites without questioning the passport.',
    technical: 'Operators attach rogue credentials to existing Azure AD Service Principals for long-term persistence.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Cloud-to-IdP sign-in reconciliation and double token-signing key rollover evict Golden SAML',
    story: 'Comparing cloud arrivals against the passport office ledger exposes ghost entries and triggers a vault re-key.',
    technical: 'Rotate the AD FS token-signing certificate twice, audit Service Principal keyCredentials, and protect DKM with HSM.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'AD FS KEY', transform: 'scale(1.24) translate(105px, -20px)' },
  { id: 'GOLDEN SAML', transform: 'scale(1.26) translate(-10px, -20px)' },
  { id: 'RE-KEY', transform: 'scale(1.24) translate(-40px, -110px)' },
];

export function SunburstStep4GoldenSamlClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.sunb4-key'), { y: 18, opacity: 0.25 });
    tl.set(q('.sunb4-w1, .sunb4-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.sunb4-mid'), { opacity: 0.28 });
    tl.set(q('.sunb4-token'), { scale: 0.85, opacity: 0, transformOrigin: '150px 56px' });
    tl.set(q('.sunb4-right'), { opacity: 0.28 });
    tl.set(q('.sunb4-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.sunb4-key'), { y: 0, opacity: 1, duration: clipPace.travel, ease: 'back.out(1.4)' }, 'b0');
    tl.to(q('.sunb4-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.sunb4-mid'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b1');
    tl.to(q('.sunb4-token'), { scale: 1, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.6)' }, 'b1+=0.2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.sunb4-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2');
    tl.to(q('.sunb4-right'), { opacity: 1, duration: 0.5, ease: 'power2.out' }, 'b2+=0.2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.sunb4-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-sunburst-step4"
      stageLabel="STEP #4"
      mitreId="T1606.002"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="AD FS token-signing certificate theft enabling offline Golden SAML forgery into Microsoft 365 cloud"
      >
        <defs>
          <linearGradient id="sunb4-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="sunb4-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="55%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="sunb4" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          AD FS TOKEN-SIGNING KEY THEFT · GOLDEN SAML CLOUD PIVOT
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          ON-PREM AD FS → ENTRA ID / M365
        </text>

        {/* Left Bay: On-Prem AD FS Vault */}
        <rect x="38" y="102" width="292" height="368" rx="16" fill="url(#sunb4-slate)" stroke="#eab308" strokeWidth="2.4" />
        <rect x="54" y="114" width="260" height="34" rx="6" fill="#422006" stroke="#eab308" strokeWidth="1.2" />
        <text x="184" y="136" textAnchor="middle" fill="#fef08a" fontSize="12" fontWeight="700" fontFamily={FONT}>
          ON-PREM AD FS SERVER
        </text>

        <g transform="translate(58, 174)">
          <g className="sunb4-key">
            <rect x="0" y="0" width="252" height="122" rx="10" fill="#090f1a" stroke="url(#sunb4-gold)" strokeWidth="2.4" />
            <text x="126" y="30" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              TOKEN-SIGNING CERT + DKM
            </text>
            <text x="126" y="58" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontFamily={FONT}>
              Extracted from WID + AD DKM
            </text>
            <text x="126" y="84" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
              Exported off-host by operator
            </text>
            <text x="126" y="106" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontFamily={FONT}>
              Private key never HSM-bound
            </text>
          </g>
        </g>

        <rect x="58" y="318" width="252" height="130" rx="10" fill="#0f172a" stroke="#475569" />
        <text x="184" y="348" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700" fontFamily={FONT}>
          ON-PREM LOG VISIBILITY
        </text>
        <text x="184" y="376" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontFamily={FONT}>
          AD FS EID 1200: ZERO EVENTS
        </text>
        <text x="184" y="402" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          Forged tokens bypass IdP completely
        </text>
        <text x="184" y="426" textAnchor="middle" fill="#86efac" fontSize="10" fontFamily={FONT}>
          Watch AD DKM container reads
        </text>

        {/* Connector 1 */}
        <line x1="332" y1="228" x2="396" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="sunb4-w1" x1="334" y1="228" x2="394" y2="228" stroke="#eab308" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: Offline Golden SAML Forge */}
        <g transform="translate(398, 102)">
          <g className="sunb4-mid">
            <rect x="0" y="0" width="388" height="368" rx="16" fill="url(#sunb4-slate)" stroke="#f43f5e" strokeWidth="2.4" />
            <rect x="16" y="12" width="356" height="34" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
            <text x="194" y="34" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily={FONT}>
              OFFLINE GOLDEN SAML FORGERY
            </text>

            <g transform="translate(44, 72)">
              <g className="sunb4-token">
                <rect x="0" y="0" width="300" height="114" rx="10" fill="url(#sunb4-gold)" stroke="#fef9c3" strokeWidth="2.2" />
                <rect x="10" y="10" width="280" height="94" rx="6" fill="#1c1917" />
                <text x="150" y="34" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
                  FORGED SAML 2.0 ASSERTION
                </text>
                <text x="150" y="58" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontFamily={FONT}>
                  Subject: global-admin@corp.com
                </text>
                <text x="150" y="80" textAnchor="middle" fill="#86efac" fontSize="10" fontFamily={FONT}>
                  AuthnContext: MFA=TRUE (Spoofed)
                </text>
              </g>
            </g>

            <rect x="24" y="212" width="340" height="136" rx="10" fill="#090f1a" stroke="#e11d48" strokeWidth="1.6" />
            <text x="194" y="242" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700" fontFamily={FONT}>
              CLOUD PERSISTENCE HANDOFF
            </text>
            <text x="194" y="270" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily={FONT}>
              1. Present forged SAML to login.microsoftonline
            </text>
            <text x="194" y="294" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              2. Add rogue X.509 cert to existing App SP
            </text>
            <text x="194" y="318" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              3. Read executive mail via Graph API
            </text>
          </g>
        </g>

        {/* Connector 2 */}
        <line x1="788" y1="228" x2="852" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="sunb4-w2" x1="790" y1="228" x2="850" y2="228" stroke="#38bdf8" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Cloud Tenant & Double Key Rollover */}
        <g transform="translate(854, 102)">
          <g className="sunb4-right">
            <rect x="0" y="0" width="308" height="368" rx="16" fill="url(#sunb4-slate)" stroke="#22c55e" strokeWidth="2.4" />
            <rect x="16" y="12" width="276" height="34" rx="6" fill="#052e16" stroke="#22c55e" strokeWidth="1.2" />
            <text x="154" y="34" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="700" fontFamily={FONT}>
              EVICTION &amp; RECONCILIATION
            </text>

            <rect x="24" y="68" width="260" height="128" rx="10" fill="#090f1a" stroke="#38bdf8" strokeWidth="1.8" />
            <text x="154" y="96" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700" fontFamily={FONT}>
              CROSS-PLANE CORRELATION
            </text>
            <text x="154" y="124" textAnchor="middle" fill="#fef08a" fontSize="10" fontFamily={FONT}>
              Cloud Sign-In Log ≠ AD FS Issue Log
            </text>
            <text x="154" y="150" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
              Orphaned SAML token = Golden SAML
            </text>
            <text x="154" y="176" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
              Audit Entra SP keyCredentials adds
            </text>

            <rect x="24" y="216" width="260" height="132" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
            <text x="154" y="246" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="700" fontFamily={FONT}>
              DOUBLE CERT ROLLOVER
            </text>
            <text x="154" y="274" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily={FONT}>
              Rotate Primary + Secondary cert twice
            </text>
            <text x="154" y="298" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              Revoke all refresh tokens &amp; SP keys
            </text>
            <text x="154" y="324" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              Migrate federation to Cloud-native Phishing-Resistant Auth
            </text>
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="sunb4-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              GOLDEN SAML
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              T1606.002
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              REMEDIATION: Correlate Entra ID SAML sign-ins against AD FS issuance logs and double-roll signing keys
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Always audit Azure AD Service Principal credential additions to prevent post-eviction cloud re-entry
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
