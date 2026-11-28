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
    title: 'After 12 to 14 days of silence, SUNBURST encodes the victim Active Directory domain into DNS',
    story: 'A dormant brass beacon inside the server room wakes up and stamps the company name onto a coded postcard.',
    technical: 'Domain string is custom Base32/substitution-encoded as a subdomain of *.appsync-api.us-east-1.avsvmcloud.com.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Outbound DNS resolution passes quietly through corporate resolvers to avsvmcloud.com',
    story: 'The coded postcard rides inside ordinary mail bags straight past perimeter firewalls.',
    technical: 'Low-and-slow DNS A queries blend into normal telemetry while leaking target identity to operator nameservers.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Operator CNAME responses cherry-pick high-value victims and kill-switch everyone else',
    story: 'The spy headquarters ignores ordinary postcards and replies with a secret redirect only for prized targets.',
    technical: 'Specific IP ranges act as kill-switches; high-value targets receive a CNAME pointing to dedicated Stage-2 C2.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Passive DNS logs and Orion process-to-DNS correlation expose the avsvmcloud.com DGA',
    story: 'Auditing the mailroom ledger spots an internal monitoring server mailing an unknown foreign P.O. box.',
    technical: 'Hunt Sysmon EID 22 and recursive DNS logs for SolarWinds.BusinessLayerHost.exe querying avsvmcloud[.]com.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'ENCODER', transform: 'scale(1.24) translate(105px, -20px)' },
  { id: 'CNAME GATE', transform: 'scale(1.26) translate(-20px, -20px)' },
  { id: 'DNS HUNT', transform: 'scale(1.24) translate(-40px, -110px)' },
];

export function SunburstStep3DgaClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.sunb3-beacon'), { scale: 0.9, opacity: 0.3, transformOrigin: '128px 60px' });
    tl.set(q('.sunb3-w1, .sunb3-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.sunb3-mid'), { opacity: 0.3 });
    tl.set(q('.sunb3-right'), { opacity: 0.28 });
    tl.set(q('.sunb3-cname'), { y: -22, opacity: 0 });
    tl.set(q('.sunb3-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.sunb3-beacon'), { scale: 1, opacity: 1, duration: clipPace.travel, ease: 'back.out(1.4)' }, 'b0');
    tl.to(q('.sunb3-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.sunb3-mid'), { opacity: 1, duration: 0.5, ease: 'power2.out' }, 'b1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.sunb3-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2');
    tl.to(q('.sunb3-right'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b2+=0.18');
    tl.to(q('.sunb3-cname'), { y: 0, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.5)' }, 'b2+=0.32');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.sunb3-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-sunburst-step3"
      stageLabel="STEP #3"
      mitreId="T1071.004"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="SUNBURST DGA subdomain encoding victim AD domain to avsvmcloud.com and receiving Stage-2 CNAME redirect"
      >
        <defs>
          <linearGradient id="sunb3-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="sunb3-cyan" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="sunb3" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          SUNBURST DGA BEACON · AVSVMCLOUD.COM SUBDOMAIN COVERT CHANNEL
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          UDP/53 · SYSMON EID 22
        </text>

        {/* Left Bay: Dormant Implant Wakes & Encodes Domain */}
        <rect x="38" y="102" width="292" height="368" rx="16" fill="url(#sunb3-slate)" stroke="#f59e0b" strokeWidth="2.4" />
        <rect x="54" y="114" width="260" height="34" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
        <text x="184" y="136" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
          ORION HOST · DGA ENCODER
        </text>

        <g transform="translate(56, 170)">
          <g className="sunb3-beacon">
            <rect x="0" y="0" width="256" height="120" rx="10" fill="#090f1a" stroke="#f59e0b" strokeWidth="2.2" />
            <text x="128" y="28" textAnchor="middle" fill="#86efac" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              AD DOMAIN: corp.victim.local
            </text>
            <text x="128" y="56" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
              XOR + Custom Base32 Label
            </text>
            <rect x="14" y="72" width="228" height="34" rx="6" fill="#450a0a" stroke="#fb7185" />
            <text x="128" y="93" textAnchor="middle" fill="#fef08a" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              7sb9k2m0x.appsync-api...
            </text>
          </g>
        </g>

        <rect x="56" y="314" width="256" height="134" rx="10" fill="#0f172a" stroke="#475569" />
        <text x="184" y="346" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700" fontFamily={FONT}>
          EVASION GUARDS PASSED
        </text>
        <text x="184" y="374" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          • 12–14 day timer elapsed
        </text>
        <text x="184" y="398" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          • Domain joined (non-sandbox)
        </text>
        <text x="184" y="422" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
          • Process: BusinessLayerHost.exe
        </text>

        {/* Connector 1 */}
        <line x1="332" y1="228" x2="396" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="sunb3-w1" x1="334" y1="228" x2="394" y2="228" stroke="#38bdf8" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: Corporate DNS Resolver */}
        <g transform="translate(398, 102)">
          <g className="sunb3-mid">
            <rect x="0" y="0" width="388" height="368" rx="16" fill="url(#sunb3-slate)" stroke="#38bdf8" strokeWidth="2.4" />
            <rect x="16" y="12" width="356" height="34" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="194" y="34" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700" fontFamily={FONT}>
              INTERNAL DNS RESOLVER · UDP/53
            </text>

            <rect x="22" y="68" width="344" height="128" rx="10" fill="#090f1a" stroke="#38bdf8" strokeWidth="1.8" />
            <text x="194" y="96" textAnchor="middle" fill="#bae6fd" fontSize="11" fontWeight="700" fontFamily={FONT}>
              RECURSIVE LOOKUP FORWARDED
            </text>
            <text x="194" y="124" textAnchor="middle" fill="#fef08a" fontSize="10.2" fontFamily={FONT}>
              7sb9k2m0x.appsync-api.us-east-1
            </text>
            <text x="194" y="146" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700" fontFamily={FONT}>
              .avsvmcloud.com
            </text>
            <text x="194" y="176" textAnchor="middle" fill="#94a3b8" fontSize="9.8" fontFamily={FONT}>
              Disguised as AWS AppSync cloud telemetry
            </text>

            <rect x="22" y="218" width="344" height="130" rx="10" fill="#0f172a" stroke="#64748b" />
            <text x="194" y="248" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="700" fontFamily={FONT}>
              SYSMON EID 22 ARTIFACT
            </text>
            <text x="194" y="276" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily={FONT}>
              Image: SolarWinds.BusinessLayerHost.exe
            </text>
            <text x="194" y="300" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              QueryName: *.avsvmcloud.com
            </text>
            <text x="194" y="324" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
              High-entropy prefix encodes AD forest
            </text>
          </g>
        </g>

        {/* Connector 2 */}
        <line x1="788" y1="228" x2="852" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="sunb3-w2" x1="790" y1="228" x2="850" y2="228" stroke="#f43f5e" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Operator C2 Triage */}
        <g transform="translate(854, 102)">
          <g className="sunb3-right">
            <rect x="0" y="0" width="308" height="368" rx="16" fill="url(#sunb3-slate)" stroke="#f43f5e" strokeWidth="2.4" />
            <rect x="16" y="12" width="276" height="34" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
            <text x="154" y="34" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily={FONT}>
              OPERATOR C2 TRIAGE NS
            </text>

            <rect x="24" y="68" width="260" height="148" rx="10" fill="#090f1a" stroke="#f43f5e" strokeWidth="2" />
            <text x="154" y="96" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700" fontFamily={FONT}>
              TARGET SELECTION RESPONSE
            </text>

            <g transform="translate(38, 112)">
              <g className="sunb3-cname">
                <rect x="0" y="0" width="232" height="84" rx="8" fill="#450a0a" stroke="#fb7185" strokeWidth="2" />
                <text x="116" y="28" textAnchor="middle" fill="#fef08a" fontSize="11" fontWeight="800" fontFamily={FONT}>
                  CNAME → TEARDROP C2
                </text>
                <text x="116" y="50" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
                  deftsecurity.com (HTTPS)
                </text>
                <text x="116" y="70" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily={FONT}>
                  Mimics Orion API JSON traffic
                </text>
              </g>
            </g>

            <rect x="24" y="236" width="260" height="114" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
            <text x="154" y="264" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="700" fontFamily={FONT}>
              NON-TARGET KILL-SWITCH
            </text>
            <text x="154" y="290" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily={FONT}>
              Returns sinkhole RFC1918 / special IP
            </text>
            <text x="154" y="314" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              SUNBURST sets ReportWatcherRetry=3
            </text>
            <text x="154" y="336" textAnchor="middle" fill="#94a3b8" fontSize="9.8" fontFamily={FONT}>
              Permanently disables beacon loop
            </text>
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="sunb3-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              DNS DGA C2
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              T1071.004
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              HUNT RULE: Correlate internal management appliances querying newly registered cloud-themed domains
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Passive DNS + CNAME chain inspection reveals Stage-2 handoff even when HTTPS payloads look benign
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
