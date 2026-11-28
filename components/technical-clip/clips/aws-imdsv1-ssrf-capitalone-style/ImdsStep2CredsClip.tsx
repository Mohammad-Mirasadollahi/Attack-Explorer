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
    title: 'The attacker appends the discovered role name to fetch temporary STS credentials',
    story: 'With the master room name in hand, the visitor sends a second slip asking for the spare brass key card.',
    technical: 'GET /latest/meta-data/iam/security-credentials/ISRM-WAF-Role succeeds over IMDSv1.',
  },
  {
    id: 1,
    tag: '02',
    title: 'IMDS returns AccessKeyId, SecretAccessKey, and SessionToken in plaintext JSON',
    story: 'The rooftop clerk hands over a live golden key card bundled with a matching security code.',
    technical: 'Response contains ASIA... temporary key material valid for up to six hours anywhere on the internet.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Those STS credentials work identically from external attacker hosts outside the VPC',
    story: 'The stolen card opens vault doors even when carried by a stranger standing blocks away from the hotel.',
    technical: 'AWS IAM evaluates the signed SigV4 request without binding the EC2 role token to the instance IP by default.',
  },
  {
    id: 3,
    tag: '04',
    title: 'GuardDuty flags UnauthorizedAccess:IAMUser/InstanceCredentialExfiltration.OutsideAWS',
    story: 'A night guard notices the hotel staff key card being swiped from a street corner outside the property.',
    technical: 'Correlate CloudTrail sourceIPAddress against EC2 instance VPC CIDR to spot off-instance role reuse.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'STS JSON', transform: 'scale(1.24) translate(105px, -20px)' },
  { id: 'OFF-HOST', transform: 'scale(1.26) translate(-10px, -20px)' },
  { id: 'GUARDDUTY', transform: 'scale(1.24) translate(-40px, -110px)' },
];

export function ImdsStep2CredsClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.imds2-lever'), { rotation: -26, transformOrigin: '10px 64px' });
    tl.set(q('.imds2-w1, .imds2-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.imds2-mid'), { opacity: 0.3 });
    tl.set(q('.imds2-keycard'), { y: -44, opacity: 0 });
    tl.set(q('.imds2-right'), { opacity: 0.28 });
    tl.set(q('.imds2-radar-sweep'), { rotation: -45, transformOrigin: '60px 60px' });
    tl.set(q('.imds2-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.imds2-lever'), { rotation: 24, duration: clipPace.travel, ease: 'power2.inOut' }, 'b0');
    tl.to(q('.imds2-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.imds2-mid'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b1');
    tl.to(q('.imds2-keycard'), { y: 0, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.6)' }, 'b1+=0.15');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.imds2-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2');
    tl.to(q('.imds2-right'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b2+=0.2');
    tl.to(q('.imds2-radar-sweep'), { rotation: 240, duration: clipPace.teach, ease: 'power2.inOut' }, 'b2+=0.25');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.imds2-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-imds-step2"
      stageLabel="STEP #2"
      mitreId="T1552.005"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Temporary AWS STS credentials dispensed by IMDSv1 and detected by GuardDuty outside AWS"
      >
        <defs>
          <linearGradient id="imds2-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="imds2-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="48%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>
          <radialGradient id="imds2-radar" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0.05" />
          </radialGradient>
        </defs>

        <FilmBackdrop prefix="imds2" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          IMDSV1 CREDENTIAL HARVEST · TEMPORARY STS TOKEN EXFILTRATION
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          ISRM-WAF-ROLE · ASIA...
        </text>

        {/* Left Bay: Unlatched Brass Lever Dispenser */}
        <rect x="38" y="102" width="292" height="368" rx="16" fill="url(#imds2-slate)" stroke="#f59e0b" strokeWidth="2.4" />
        <rect x="54" y="114" width="260" height="34" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
        <text x="184" y="136" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
          ROLE METADATA QUERY · GET #2
        </text>

        <rect x="56" y="168" width="256" height="126" rx="10" fill="#090f1a" stroke="#d97706" strokeWidth="2" />
        <text x="150" y="198" textAnchor="middle" fill="#fef08a" fontSize="11" fontWeight="700" fontFamily={FONT}>
          GET .../ISRM-WAF-Role
        </text>
        <text x="150" y="224" textAnchor="middle" fill="#fcd34d" fontSize="10.2" fontFamily={FONT}>
          169.254.169.254:80
        </text>
        <text x="150" y="248" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
          Unlatched Lever · Zero Token
        </text>
        <text x="150" y="272" textAnchor="middle" fill="#94a3b8" fontSize="9.8" fontFamily={FONT}>
          No CloudTrail event logged
        </text>

        {/* Mechanical Brass Dispenser Lever */}
        <g transform="translate(262, 186)">
          <rect x="0" y="54" width="24" height="30" rx="4" fill="#334155" stroke="#94a3b8" />
          <g className="imds2-lever">
            <rect x="7" y="10" width="8" height="58" rx="4" fill="url(#imds2-gold)" />
            <circle cx="11" cy="10" r="10" fill="#ef4444" stroke="#fecaca" strokeWidth="1.8" />
          </g>
        </g>

        <rect x="56" y="314" width="256" height="136" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="1.6" />
        <text x="184" y="344" textAnchor="middle" fill="#cbd5e1" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          OVER-PRIVILEGED IAM ROLE
        </text>
        <text x="184" y="372" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
          s3:ListAllMyBuckets · s3:GetObject
        </text>
        <text x="184" y="396" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          Attached directly to public WAF EC2
        </text>
        <text x="184" y="420" textAnchor="middle" fill="#fca5a5" fontSize="10" fontFamily={FONT}>
          No aws:SourceVpce policy restriction
        </text>

        {/* Connector Tube 1 */}
        <line x1="332" y1="226" x2="396" y2="226" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="imds2-w1" x1="334" y1="226" x2="394" y2="226" stroke="#f59e0b" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: Minted Gold STS Master Keycard */}
        <g transform="translate(398, 102)">
          <g className="imds2-mid">
            <rect x="0" y="0" width="388" height="368" rx="16" fill="url(#imds2-slate)" stroke="#f43f5e" strokeWidth="2.4" />
            <rect x="16" y="12" width="356" height="34" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
            <text x="194" y="34" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily={FONT}>
              STS JSON CREDENTIAL PAYLOAD (1,342 B)
            </text>

            {/* Dispenser Chute Slot */}
            <rect x="34" y="60" width="320" height="14" rx="5" fill="#020617" stroke="#64748b" />

            {/* Ejected Golden Master Keycard */}
            <g transform="translate(40, 82)">
              <g className="imds2-keycard">
                <rect x="0" y="0" width="308" height="162" rx="12" fill="url(#imds2-gold)" stroke="#fef9c3" strokeWidth="2.4" />
                <rect x="12" y="12" width="284" height="138" rx="8" fill="#1c1917" />
                {/* Chip Emblem */}
                <rect x="26" y="26" width="42" height="32" rx="5" fill="url(#imds2-gold)" stroke="#fef08a" strokeWidth="1.2" />
                <line x1="26" y1="42" x2="68" y2="42" stroke="#78350f" strokeWidth="1.5" />
                <line x1="47" y1="26" x2="47" y2="58" stroke="#78350f" strokeWidth="1.5" />
                <text x="82" y="39" fill="#fde68a" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
                  AWS STS MASTER PASS
                </text>
                <text x="82" y="55" fill="#fb7185" fontSize="9.8" fontWeight="700" fontFamily={FONT}>
                  VALID 6 HOURS · PORTABLE
                </text>
                <text x="26" y="84" fill="#fef08a" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
                  AccessKeyId: ASIAIOSFODNN7
                </text>
                <text x="26" y="106" fill="#fcd34d" fontSize="10.2" fontFamily={FONT}>
                  SecretAccessKey: wJalrXUtn...
                </text>
                <text x="26" y="128" fill="#fda4af" fontSize="10.2" fontFamily={FONT}>
                  Token: IQoJb3JpZ2luX2Vj...
                </text>
              </g>
            </g>

            <rect x="26" y="266" width="336" height="84" rx="10" fill="#180710" stroke="#e11d48" strokeWidth="1.6" />
            <text x="194" y="294" textAnchor="middle" fill="#fecaca" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              ZERO IP BINDING BY DEFAULT
            </text>
            <text x="194" y="318" textAnchor="middle" fill="#cbd5e1" fontSize="10.2" fontFamily={FONT}>
              Relayed through nginx body straight to 198.51.100.88
            </text>
            <text x="194" y="338" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              Signs SigV4 API requests from any internet host
            </text>
          </g>
        </g>

        {/* Connector Tube 2 */}
        <line x1="788" y1="226" x2="852" y2="226" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="imds2-w2" x1="790" y1="226" x2="850" y2="226" stroke="#38bdf8" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: GuardDuty Off-Property Radar */}
        <g transform="translate(854, 102)">
          <g className="imds2-right">
            <rect x="0" y="0" width="308" height="368" rx="16" fill="url(#imds2-slate)" stroke="#38bdf8" strokeWidth="2.4" />
            <rect x="16" y="12" width="276" height="34" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="154" y="34" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700" fontFamily={FONT}>
              GUARDDUTY PERIMETER RADAR
            </text>

            {/* Sweeping Radar Scope */}
            <g transform="translate(94, 62)">
              <circle cx="60" cy="60" r="54" fill="url(#imds2-radar)" stroke="#38bdf8" strokeWidth="2" />
              <circle cx="60" cy="60" r="34" fill="none" stroke="#1e3a8a" strokeDasharray="4 4" />
              <circle cx="60" cy="60" r="14" fill="none" stroke="#1e3a8a" />
              <g className="imds2-radar-sweep">
                <line x1="60" y1="60" x2="60" y2="10" stroke="#f43f5e" strokeWidth="3" strokeLinecap="round" />
                <path d="M60 60 L60 10 A50 50 0 0 1 98 28 Z" fill="#f43f5e" opacity="0.28" />
              </g>
              <circle cx="92" cy="36" r="5" fill="#fb7185" stroke="#ffffff" strokeWidth="1.4" />
            </g>

            <rect x="24" y="186" width="260" height="84" rx="10" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.8" />
            <text x="154" y="212" textAnchor="middle" fill="#fecaca" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
              InstanceCredentialExfiltration
            </text>
            <text x="154" y="234" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              .OutsideAWS ALERT FIRED
            </text>
            <text x="154" y="256" textAnchor="middle" fill="#fda4af" fontSize="9.8" fontFamily={FONT}>
              Caller IP != EC2 VPC Endpoint
            </text>

            <rect x="24" y="284" width="260" height="66" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
            <text x="154" y="310" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="700" fontFamily={FONT}>
              CONTAINMENT ACTION
            </text>
            <text x="154" y="332" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              Attach AWSRevokeOlderSessions
            </text>
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="imds2-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              GUARDDUTY
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              T1552.005
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              CLOUD TELEMETRY: GuardDuty spots EC2 role credentials invoked from external non-AWS IP addresses
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Bind IAM roles with aws:SourceVpce conditions so stolen tokens fail outside private VPC endpoints
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
