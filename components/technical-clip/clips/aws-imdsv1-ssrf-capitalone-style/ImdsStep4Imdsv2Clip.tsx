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
    title: 'AWS EC2 enforces IMDSv2 by setting HttpTokens=required across all instances',
    story: 'Hotel management installs a gleaming brass turnstile at the rooftop counter that refuses bare paper slips.',
    technical: 'aws ec2 modify-instance-metadata-options --http-tokens required --http-put-response-hop-limit 1.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Clients must first execute an HTTP PUT with X-aws-ec2-metadata-token-ttl-seconds',
    story: 'Only real staff standing inside the rooftop room can press the secret brass lever to mint a short-lived badge.',
    technical: 'IMDSv2 rejects PUT requests containing X-Forwarded-For headers typical of reverse proxies.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Plain GET SSRF probes immediately receive HTTP 401 Unauthorized without leaking data',
    story: 'The lobby visitor slip bounces straight off the glass barrier and returns completely empty-handed.',
    technical: 'GET /latest/meta-data/iam/security-credentials/ without X-aws-ec2-metadata-token fails with HTTP 401.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Hop limit 1 plus AWS Organizations SCP guarantees IMDSv2 across every new workload',
    story: 'The turnstile rule is welded into every floor blueprint so no future lobby desk can bypass it.',
    technical: 'SCP ec2:MetadataHttpTokens=required blocks launching any EC2 instance with IMDSv1 enabled.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'PUT TOKEN', transform: 'scale(1.24) translate(105px, -20px)' },
  { id: '401 BLOCK', transform: 'scale(1.26) translate(-10px, -20px)' },
  { id: 'ORG SCP', transform: 'scale(1.24) translate(-40px, -110px)' },
];

export function ImdsStep4Imdsv2Clip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.imds4-probe'), { x: -45, opacity: 0.95 });
    tl.set(q('.imds4-w1, .imds4-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.imds4-mid'), { opacity: 0.3 });
    tl.set(q('.imds4-turnstile'), { rotation: -75, transformOrigin: '14px 14px' });
    tl.set(q('.imds4-right'), { opacity: 0.28 });
    tl.set(q('.imds4-shield'), { scale: 0.72, opacity: 0, transformOrigin: '110px 68px' });
    tl.set(q('.imds4-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.imds4-probe'), { x: 0, duration: clipPace.travel, ease: 'power2.inOut' }, 'b0');
    tl.to(q('.imds4-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.imds4-mid'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b1');
    tl.to(q('.imds4-turnstile'), { rotation: 0, duration: clipPace.teach, ease: 'back.out(1.6)' }, 'b1+=0.15');
    tl.to(q('.imds4-probe'), { x: -24, duration: 0.4, ease: 'power2.out' }, 'b1+=0.45');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.imds4-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2');
    tl.to(q('.imds4-right'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b2+=0.2');
    tl.to(q('.imds4-shield'), { scale: 1, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.5)' }, 'b2+=0.3');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.imds4-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-imds-step4"
      stageLabel="STEP #4"
      mitreId="T1552.005"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="AWS IMDSv2 session token enforcement blocking plain GET SSRF attacks with HTTP 401"
      >
        <defs>
          <linearGradient id="imds4-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="imds4-emerald" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6ee7b7" />
            <stop offset="50%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#065f46" />
          </linearGradient>
          <linearGradient id="imds4-crimson" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#be123c" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="imds4" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          IMDSV2 REMEDIATION · SESSION-ORIENTED PUT TOKEN + HOP LIMIT 1
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          HTTPTOKENS=REQUIRED · 401 DENY
        </text>

        {/* Left Bay: Legacy Unauthenticated GET SSRF Probe */}
        <rect x="38" y="102" width="292" height="368" rx="16" fill="url(#imds4-slate)" stroke="#f43f5e" strokeWidth="2.4" />
        <rect x="54" y="114" width="260" height="34" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
        <text x="184" y="136" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily={FONT}>
          SSRF GET PROBE (BLOCKED)
        </text>

        <rect x="56" y="172" width="256" height="106" rx="10" fill="#090f1a" stroke="#f43f5e" strokeWidth="1.8" />
        <g transform="translate(76, 190)">
          <g className="imds4-probe">
            <rect x="0" y="0" width="216" height="70" rx="8" fill="url(#imds4-crimson)" stroke="#fecdd3" strokeWidth="1.6" />
            <rect x="10" y="8" width="196" height="54" rx="5" fill="#450a0a" />
            <text x="108" y="29" textAnchor="middle" fill="#fecaca" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              GET /latest/meta-data/iam/
            </text>
            <text x="108" y="49" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontFamily={FONT}>
              Missing X-aws-ec2-metadata-token
            </text>
          </g>
        </g>

        <rect x="56" y="298" width="256" height="152" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="1.6" />
        <text x="184" y="328" textAnchor="middle" fill="#cbd5e1" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          WHY PROXY SSRF FAILS
        </text>
        <text x="184" y="356" textAnchor="middle" fill="#fca5a5" fontSize="10.2" fontFamily={FONT}>
          1. Cannot mint HTTP PUT + TTL
        </text>
        <text x="184" y="382" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
          2. X-Forwarded-For PUT rejected
        </text>
        <text x="184" y="408" textAnchor="middle" fill="#94a3b8" fontSize="10.2" fontFamily={FONT}>
          3. IP TTL=1 drops multi-hop relay
        </text>

        {/* Connector Tube 1 */}
        <line x1="332" y1="226" x2="396" y2="226" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="imds4-w1" x1="334" y1="226" x2="394" y2="226" stroke="#22c55e" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: Mechanical Emerald Turnstile & 2-Step Handshake */}
        <g transform="translate(398, 102)">
          <g className="imds4-mid">
            <rect x="0" y="0" width="388" height="368" rx="16" fill="url(#imds4-slate)" stroke="#22c55e" strokeWidth="2.4" />
            <rect x="16" y="12" width="356" height="34" rx="6" fill="#052e16" stroke="#22c55e" strokeWidth="1.2" />
            <text x="194" y="34" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="700" fontFamily={FONT}>
              IMDSV2 TURNSTILE · HOP LIMIT = 1
            </text>

            {/* Turnstile Chamber */}
            <rect x="22" y="64" width="344" height="148" rx="10" fill="#051c14" stroke="#10b981" strokeWidth="2" />
            <g transform="translate(46, 124)">
              <rect x="-12" y="-36" width="28" height="96" rx="6" fill="#1e293b" stroke="#34d399" strokeWidth="1.8" />
              <g className="imds4-turnstile">
                <rect x="8" y="6" width="116" height="16" rx="8" fill="url(#imds4-emerald)" stroke="#d1fae5" strokeWidth="1.6" />
                <circle cx="14" cy="14" r="10" fill="#047857" stroke="#a7f3d0" strokeWidth="2" />
              </g>
            </g>

            <rect x="184" y="80" width="166" height="54" rx="8" fill="#064e3b" stroke="#34d399" strokeWidth="1.5" />
            <text x="267" y="103" textAnchor="middle" fill="#d1fae5" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
              STEP 1: PUT /api/token
            </text>
            <text x="267" y="121" textAnchor="middle" fill="#6ee7b7" fontSize="9.4" fontFamily={FONT}>
              token-ttl-seconds: 21600
            </text>

            <rect x="184" y="144" width="166" height="54" rx="8" fill="#064e3b" stroke="#34d399" strokeWidth="1.5" />
            <text x="267" y="167" textAnchor="middle" fill="#d1fae5" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
              STEP 2: GET + TOKEN
            </text>
            <text x="267" y="185" textAnchor="middle" fill="#6ee7b7" fontSize="9.4" fontFamily={FONT}>
              Local Process Only (TTL 1)
            </text>

            <rect x="22" y="230" width="344" height="120" rx="10" fill="#0f172a" stroke="#34d399" strokeWidth="1.6" />
            <text x="194" y="260" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              EC2 METADATA OPTIONS LOCKED
            </text>
            <text x="194" y="286" textAnchor="middle" fill="#f8fafc" fontSize="10.4" fontFamily={FONT}>
              HttpTokens = required
            </text>
            <text x="194" y="310" textAnchor="middle" fill="#fde68a" fontSize="10.4" fontFamily={FONT}>
              HttpPutResponseHopLimit = 1
            </text>
            <text x="194" y="334" textAnchor="middle" fill="#94a3b8" fontSize="9.8" fontFamily={FONT}>
              Rejects any proxied X-Forwarded-For PUT
            </text>
          </g>
        </g>

        {/* Connector Tube 2 */}
        <line x1="788" y1="226" x2="852" y2="226" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="imds4-w2" x1="790" y1="226" x2="850" y2="226" stroke="#22c55e" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: HTTP 401 Seal & Org SCP */}
        <g transform="translate(854, 102)">
          <g className="imds4-right">
            <rect x="0" y="0" width="308" height="368" rx="16" fill="url(#imds4-slate)" stroke="#22c55e" strokeWidth="2.4" />
            <rect x="16" y="12" width="276" height="34" rx="6" fill="#052e16" stroke="#22c55e" strokeWidth="1.2" />
            <text x="154" y="34" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="700" fontFamily={FONT}>
              HTTP 401 UNAUTHORIZED
            </text>

            <g transform="translate(44, 68)">
              <g className="imds4-shield">
                <path
                  d="M110 4 L208 32 L198 108 C192 140 156 160 110 172 C64 160 28 140 22 108 L12 32 Z"
                  fill="url(#imds4-emerald)"
                  stroke="#d1fae5"
                  strokeWidth="2.6"
                />
                <path
                  d="M110 18 L192 42 L184 104 C178 130 148 146 110 156 C72 146 42 130 36 104 L28 42 Z"
                  fill="#052e16"
                />
                <text x="110" y="76" textAnchor="middle" fill="#d1fae5" fontSize="22" fontWeight="800" fontFamily={FONT}>
                  401
                </text>
                <text x="110" y="102" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="700" fontFamily={FONT}>
                  ZERO KEYS LEAKED
                </text>
                <text x="110" y="124" textAnchor="middle" fill="#cbd5e1" fontSize="9.6" fontFamily={FONT}>
                  S3 Vault Stays Sealed
                </text>
              </g>
            </g>

            <rect x="24" y="264" width="260" height="86" rx="10" fill="#082f49" stroke="#38bdf8" strokeWidth="1.8" />
            <text x="154" y="292" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              AWS ORGANIZATIONS SCP
            </text>
            <text x="154" y="316" textAnchor="middle" fill="#f8fafc" fontSize="10.2" fontFamily={FONT}>
              ec2:MetadataHttpTokens = required
            </text>
            <text x="154" y="336" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontFamily={FONT}>
              Blocks launching any legacy IMDSv1 EC2
            </text>
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="imds4-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#065f46" stroke="#6ee7b7" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#d1fae5" fontSize="12" fontWeight="700" fontFamily={FONT}>
              IMDSv2 LOCK
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              HOPLIMIT = 1
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              HARDENING STANDARD: Enforce IMDSv2 (HttpTokens=required) and HopLimit=1 across every EC2 account
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Monitor CloudWatch MetadataNoToken metric to find and migrate legacy workloads before locking down
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
