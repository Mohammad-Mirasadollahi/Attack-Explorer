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
    title: 'The attacker exports stolen STS credentials into a remote AWS CLI environment',
    story: 'Standing in a parked van outside the hotel, the intruder loads the spare key card into a hand scanner.',
    technical: 'aws s3 ls runs from an external VPN/Tor exit IP using the exfiltrated ISRM-WAF-Role session.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Over-privileged IAM permissions allow listing and bulk syncing sensitive S3 buckets',
    story: 'Because the front-desk card was mistakenly cut as a master key, hundreds of private basement safes swing open.',
    technical: 'aws s3 sync s3://corp-credit-apps-prod/ ./loot pulls thousands of sensitive objects via GetObject.',
  },
  {
    id: 2,
    tag: '03',
    title: 'CloudTrail S3 Data Events log the burst of ListBuckets and GetObject calls',
    story: 'An automated vault ledger records every safe door opened along with the outside street address of the caller.',
    technical: 'CloudTrail captures userIdentity.arn=assumed-role/ISRM-WAF-Role paired with anomalous sourceIPAddress.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Least-privilege IAM scoping and S3 VPC endpoint policies stop lateral cloud exfiltration',
    story: 'Restricting each key card to one closet and requiring indoor card readers halts bulk vault theft.',
    technical: 'Enforce s3:GetObject restrictions and aws:SourceVpce bucket policies so external IPs receive HTTP 403.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'S3 SYNC', transform: 'scale(1.24) translate(105px, -20px)' },
  { id: 'CLOUDTRAIL', transform: 'scale(1.26) translate(-10px, -20px)' },
  { id: 'VPCE DENY', transform: 'scale(1.24) translate(-40px, -110px)' },
];

export function ImdsStep3S3SyncClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.imds3-swipe-card'), { x: -42, opacity: 0.9 });
    tl.set(q('.imds3-w1, .imds3-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.imds3-mid'), { opacity: 0.3 });
    tl.set(q('.imds3-drawer'), { x: 0 });
    tl.set(q('.imds3-crate'), { y: 12, opacity: 0 });
    tl.set(q('.imds3-right'), { opacity: 0.28 });
    tl.set(q('.imds3-log-row'), { opacity: 0, x: -12 });
    tl.set(q('.imds3-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.imds3-swipe-card'), { x: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b0');
    tl.to(q('.imds3-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.imds3-mid'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b1');
    tl.to(q('.imds3-drawer'), { x: 18, duration: 0.6, stagger: 0.14, ease: 'power2.out' }, 'b1+=0.15');
    tl.to(q('.imds3-crate'), { y: 0, opacity: 1, duration: 0.55, stagger: 0.14, ease: 'back.out(1.4)' }, 'b1+=0.3');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.imds3-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2');
    tl.to(q('.imds3-right'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b2+=0.2');
    tl.to(q('.imds3-log-row'), { opacity: 1, x: 0, duration: 0.45, stagger: 0.16, ease: 'power2.out' }, 'b2+=0.3');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.imds3-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-imds-step3"
      stageLabel="STEP #3"
      mitreId="T1530"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Bulk AWS S3 bucket enumeration and exfiltration using stolen EC2 IAM role credentials"
      >
        <defs>
          <linearGradient id="imds3-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="imds3-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
          <linearGradient id="imds3-vault" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <linearGradient id="imds3-crate" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#9f1239" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="imds3" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          DATA FROM CLOUD STORAGE · BULK S3 SYNC &amp; CLOUDTRAIL DATA EVENT AUDIT
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          S3://CORP-CREDIT-APPS · T1530
        </text>

        {/* Left Bay: Off-VPC Sidewalk Reader & Stolen Keycard Swipe */}
        <rect x="38" y="102" width="292" height="368" rx="16" fill="url(#imds3-slate)" stroke="#f43f5e" strokeWidth="2.4" />
        <rect x="54" y="114" width="260" height="34" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
        <text x="184" y="136" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily={FONT}>
          EXTERNAL AWS CLI · OFF-VPC
        </text>

        {/* Card Reader Housing */}
        <rect x="56" y="168" width="256" height="114" rx="10" fill="#090f1a" stroke="#f43f5e" strokeWidth="2" />
        <rect x="234" y="182" width="12" height="86" rx="4" fill="#334155" stroke="#94a3b8" />
        <g transform="translate(74, 188)">
          <g className="imds3-swipe-card">
            <rect x="0" y="0" width="148" height="74" rx="8" fill="url(#imds3-brass)" stroke="#fef9c3" strokeWidth="1.8" />
            <rect x="8" y="8" width="132" height="58" rx="5" fill="#1c1917" />
            <text x="74" y="30" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
              ASIA5LAB...KEY
            </text>
            <text x="74" y="50" textAnchor="middle" fill="#fb7185" fontSize="9.5" fontFamily={FONT}>
              SigV4 · 198.51.100.88
            </text>
          </g>
        </g>

        <rect x="56" y="300" width="256" height="150" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="1.6" />
        <text x="184" y="328" textAnchor="middle" fill="#fecaca" fontSize="11.2" fontWeight="700" fontFamily={FONT}>
          $ aws s3 sync
        </text>
        <text x="184" y="352" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
          s3://corp-credit-apps-prod
        </text>
        <text x="184" y="378" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          Wildcard s3:GetObject on *
        </text>
        <text x="184" y="402" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          No SourceVpce bucket check
        </text>
        <text x="184" y="428" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="700" fontFamily={FONT}>
          TLS 1.3 Bulk Transfer Stream
        </text>

        {/* Connector Tube 1 */}
        <line x1="332" y1="226" x2="396" y2="226" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="imds3-w1" x1="334" y1="226" x2="394" y2="226" stroke="#f43f5e" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: Rooftop Safe-Deposit Locker Bank (S3 Buckets) */}
        <g transform="translate(398, 102)">
          <g className="imds3-mid">
            <rect x="0" y="0" width="388" height="368" rx="16" fill="url(#imds3-slate)" stroke="#f59e0b" strokeWidth="2.4" />
            <rect x="16" y="12" width="356" height="34" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
            <text x="194" y="34" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
              S3 VAULT · CORP-CREDIT-APPS-PROD
            </text>

            {/* 3 Sliding Safe-Deposit Drawers */}
            {[
              { y: 66, label: '2025-q1-applicants.parquet', tag: '420 MB' },
              { y: 152, label: 'kyc-identity-scans-prod/', tag: '1.8 GB' },
              { y: 238, label: 'scoring-models-archive.tar', tag: '910 MB' },
            ].map((row, idx) => (
              <g key={row.label} transform={`translate(24, ${row.y})`}>
                <rect x="0" y="0" width="340" height="72" rx="10" fill="#090f1a" stroke="#475569" strokeWidth="1.6" />
                <g className="imds3-drawer">
                  <rect x="8" y="8" width="214" height="56" rx="7" fill="url(#imds3-vault)" stroke="#f59e0b" strokeWidth="1.6" />
                  <circle cx="24" cy="36" r="5" fill="#fbbf24" />
                  <text x="40" y="31" fill="#f8fafc" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
                    {row.label}
                  </text>
                  <text x="40" y="50" fill="#fde68a" fontSize="9.5" fontFamily={FONT}>
                    Locker #{idx + 1} · UNLOCKED
                  </text>
                </g>
                <g transform="translate(246, 12)">
                  <g className="imds3-crate">
                    <rect x="0" y="0" width="84" height="48" rx="6" fill="url(#imds3-crate)" stroke="#fecdd3" strokeWidth="1.4" />
                    <text x="42" y="22" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="700" fontFamily={FONT}>
                      SYNCED
                    </text>
                    <text x="42" y="38" textAnchor="middle" fill="#fef08a" fontSize="9.2" fontFamily={FONT}>
                      {row.tag}
                    </text>
                  </g>
                </g>
              </g>
            ))}

            <rect x="24" y="320" width="340" height="34" rx="8" fill="#180710" stroke="#e11d48" />
            <text x="194" y="341" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
              700+ Buckets Enumerated · High-Rate GetObject Drain
            </text>
          </g>
        </g>

        {/* Connector Tube 2 */}
        <line x1="788" y1="226" x2="852" y2="226" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="imds3-w2" x1="790" y1="226" x2="850" y2="226" stroke="#38bdf8" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: CloudTrail S3 Data Event Ledger */}
        <g transform="translate(854, 102)">
          <g className="imds3-right">
            <rect x="0" y="0" width="308" height="368" rx="16" fill="url(#imds3-slate)" stroke="#38bdf8" strokeWidth="2.4" />
            <rect x="16" y="12" width="276" height="34" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="154" y="34" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700" fontFamily={FONT}>
              CLOUDTRAIL S3 DATA EVENTS
            </text>

            <g transform="translate(22, 66)">
              <g className="imds3-log-row">
                <rect x="0" y="0" width="264" height="58" rx="8" fill="#051322" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="14" y="24" fill="#bae6fd" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
                  eventName: ListBuckets
                </text>
                <text x="14" y="44" fill="#fde68a" fontSize="9.8" fontFamily={FONT}>
                  srcIP: 198.51.100.88 · vpce: NULL
                </text>
              </g>
            </g>

            <g transform="translate(22, 134)">
              <g className="imds3-log-row">
                <rect x="0" y="0" width="264" height="58" rx="8" fill="#051322" stroke="#f59e0b" strokeWidth="1.5" />
                <text x="14" y="24" fill="#fef08a" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
                  eventName: GetObject (x4,120)
                </text>
                <text x="14" y="44" fill="#fda4af" fontSize="9.8" fontFamily={FONT}>
                  arn: assumed-role/ISRM-WAF-Role
                </text>
              </g>
            </g>

            <g transform="translate(22, 202)">
              <g className="imds3-log-row">
                <rect x="0" y="0" width="264" height="58" rx="8" fill="#051322" stroke="#f43f5e" strokeWidth="1.5" />
                <text x="14" y="24" fill="#fecaca" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
                  userAgent: aws-cli/2.15.x
                </text>
                <text x="14" y="44" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
                  Exact object keys attributed
                </text>
              </g>
            </g>

            <rect x="22" y="276" width="264" height="74" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
            <text x="154" y="304" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              VPCE BUCKET POLICY LOCK
            </text>
            <text x="154" y="330" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              Deny GetObject if aws:SourceVpce != VPC
            </text>
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="imds3-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              CLOUDTRAIL
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              MITRE T1530
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              DFIR AUDIT: Enable CloudTrail S3 Data Events to enumerate every object accessed by a compromised role
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Pair least-privilege IAM policies with bucket-level aws:SourceVpce restrictions to prevent off-VPC downloads
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
