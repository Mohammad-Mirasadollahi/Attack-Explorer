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
    title: '0x00007F9A20100000 holds the reverse proxy upstream buffer containing link-local GET headers',
    story: 'Inside the lobby desk ledger, a crimson slip shows the clerk forwarded a guest note straight to the roof.',
    technical: 'Apache/ModSecurity worker buffer retains the unvalidated 169.254.169.254 upstream target URI.',
  },
  {
    id: 1,
    tag: '02',
    title: '0x00007F9A20180000 captures the plaintext STS JSON credential payload returned by IMDSv1',
    story: 'A bright amber envelope sits open on the counter displaying the spare brass room card in plain sight.',
    technical: 'AccessKeyId, SecretAccessKey, and Token transit proxy heap memory unencrypted over HTTP/80.',
  },
  {
    id: 2,
    tag: '03',
    title: '0x00007F9A20240000 shows IMDSv2 rejecting tokenless GETs with HTTP 401 Unauthorized',
    story: 'Once the emerald turnstile locks into place, bare slips receive a stamped refusal with zero keys inside.',
    technical: 'HttpTokens=required eliminates credential exposure in proxy response memory during SSRF attempts.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Combining proxy memory artifacts with CloudTrail proves exact credential theft lineage',
    story: 'Inspectors match the lobby slip against the rooftop ledger to trace every safe touched with the stolen card.',
    technical: 'Correlating AccessKeyId from proxy logs with CloudTrail GetObject events bounds total breach scope.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'PROXY BUF', transform: 'scale(1.24) translate(105px, -20px)' },
  { id: 'STS HEAP', transform: 'scale(1.26) translate(-10px, -20px)' },
  { id: 'IMDSV2 401', transform: 'scale(1.24) translate(-40px, -110px)' },
];

export function ImdsMemoryTokenDiffClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.imdsm-laser'), { x: 0 });
    tl.set(q('.imdsm-w1, .imdsm-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.imdsm-mid'), { opacity: 0.3 });
    tl.set(q('.imdsm-spill'), { scaleX: 0, transformOrigin: 'left center' });
    tl.set(q('.imdsm-right'), { opacity: 0.28 });
    tl.set(q('.imdsm-lock-bar'), { y: -18, opacity: 0 });
    tl.set(q('.imdsm-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.imdsm-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to(q('.imdsm-laser'), { x: 350, duration: clipPace.travel, ease: 'power1.inOut' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.imdsm-mid'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b1');
    tl.to(q('.imdsm-spill'), { scaleX: 1, duration: clipPace.teach, ease: 'power2.out' }, 'b1+=0.15');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.imdsm-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2');
    tl.to(q('.imdsm-laser'), { x: 760, duration: clipPace.teach, ease: 'power2.inOut' }, 'b2');
    tl.to(q('.imdsm-right'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b2+=0.2');
    tl.to(q('.imdsm-lock-bar'), { y: 0, opacity: 1, duration: 0.55, ease: 'back.out(1.6)' }, 'b2+=0.35');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.imdsm-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-imds-memory"
      stageLabel="MEMORY"
      mitreId="T1552.005"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Memory buffer comparison between IMDSv1 credential leak and IMDSv2 401 denial"
      >
        <defs>
          <linearGradient id="imdsm-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="imdsm-amber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#dc2626" />
          </linearGradient>
          <linearGradient id="imdsm-beam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#facc15" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#facc15" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="imdsm-emerald" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="imdsm" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          MEMORY &amp; BUFFER FORENSICS · IMDSV1 CREDENTIAL LEAK VS. IMDSV2 401 DENIAL
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          WAF-EDGE-01 · HTTP BUFFER DIFF
        </text>

        {/* Overhead Forensic Gantry Rail */}
        <rect x="38" y="64" width="1124" height="14" rx="5" fill="#334155" stroke="#64748b" />
        <g transform="translate(184, 70)">
          <g className="imdsm-laser">
            <rect x="-18" y="-10" width="36" height="18" rx="4" fill="#facc15" stroke="#fef9c3" strokeWidth="1.5" />
            <rect x="-3" y="8" width="6" height="394" fill="url(#imdsm-beam)" />
          </g>
        </g>

        {/* Left Bay: Proxy Upstream Request Buffer */}
        <rect x="38" y="102" width="292" height="368" rx="16" fill="url(#imdsm-slate)" stroke="#f43f5e" strokeWidth="2.4" />
        <rect x="54" y="114" width="260" height="34" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
        <text x="184" y="136" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily={FONT}>
          0x00007F9A20100000
        </text>

        <rect x="56" y="168" width="256" height="132" rx="10" fill="#090f1a" stroke="#f43f5e" strokeWidth="1.8" />
        <text x="184" y="196" textAnchor="middle" fill="#fecaca" fontSize="11.2" fontWeight="700" fontFamily={FONT}>
          PROXY UPSTREAM HEAP (RW-)
        </text>
        <text x="184" y="224" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
          GET /latest/meta-data/iam/
        </text>
        <text x="184" y="248" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontFamily={FONT}>
          Host: 169.254.169.254
        </text>
        <text x="184" y="274" textAnchor="middle" fill="#94a3b8" fontSize="9.8" fontFamily={FONT}>
          X-aws-ec2-metadata-token: ABSENT
        </text>

        <rect x="56" y="318" width="256" height="132" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="1.6" />
        <text x="184" y="348" textAnchor="middle" fill="#cbd5e1" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          WORKER HEAP EVIDENCE
        </text>
        <text x="184" y="376" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          Proves SSRF pivot inside nginx
        </text>
        <text x="184" y="400" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          minutes before CloudTrail S3
        </text>
        <text x="184" y="424" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
          GetObject alerts begin firing
        </text>

        {/* Connector Tube 1 */}
        <line x1="332" y1="226" x2="396" y2="226" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="imdsm-w1" x1="334" y1="226" x2="394" y2="226" stroke="#f59e0b" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: IMDSv1 Plaintext STS Response Leak */}
        <g transform="translate(398, 102)">
          <g className="imdsm-mid">
            <rect x="0" y="0" width="388" height="368" rx="16" fill="url(#imdsm-slate)" stroke="#f59e0b" strokeWidth="2.4" />
            <rect x="16" y="12" width="356" height="34" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
            <text x="194" y="34" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
              0x00007F9A20180000 · IMDSv1 LEAK
            </text>

            {/* Exposed Memory Cells with Expanding Leak Bar */}
            <rect x="22" y="64" width="344" height="176" rx="10" fill="#090f1a" stroke="#f59e0b" strokeWidth="2" />
            <g className="imdsm-spill">
              <rect x="30" y="72" width="328" height="160" rx="7" fill="url(#imdsm-amber)" opacity="0.24" />
            </g>
            <text x="194" y="96" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              HTTP/1.1 200 OK · PLAINTEXT STS JSON
            </text>
            <text x="38" y="128" fill="#fde68a" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              +0x00  &quot;AccessKeyId&quot;: &quot;ASIA5LAB...&quot;
            </text>
            <text x="38" y="156" fill="#fcd34d" fontSize="10.5" fontFamily={FONT}>
              +0x40  &quot;SecretAccessKey&quot;: &quot;wJalr...&quot;
            </text>
            <text x="38" y="184" fill="#fda4af" fontSize="10.5" fontFamily={FONT}>
              +0x90  &quot;Token&quot;: &quot;IQoJb3JpZ2lu...&quot;
            </text>
            <text x="38" y="214" fill="#fb7185" fontSize="10" fontWeight="700" fontFamily={FONT}>
              STATUS: RELAYED VERBATIM TO CALLER
            </text>

            <rect x="22" y="258" width="344" height="92" rx="10" fill="#180710" stroke="#e11d48" strokeWidth="1.6" />
            <text x="194" y="288" textAnchor="middle" fill="#fecaca" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              VULNERABLE RESPONSE BUFFER
            </text>
            <text x="194" y="314" textAnchor="middle" fill="#cbd5e1" fontSize="10.2" fontFamily={FONT}>
              Cleartext credentials sit in worker RAM &amp; egress pipe
            </text>
            <text x="194" y="336" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              MetadataNoToken CloudWatch metric increments
            </text>
          </g>
        </g>

        {/* Connector Tube 2 */}
        <line x1="788" y1="226" x2="852" y2="226" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="imdsm-w2" x1="790" y1="226" x2="850" y2="226" stroke="#22c55e" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Hardened IMDSv2 401 Buffer */}
        <g transform="translate(854, 102)">
          <g className="imdsm-right">
            <rect x="0" y="0" width="308" height="368" rx="16" fill="url(#imdsm-slate)" stroke="#22c55e" strokeWidth="2.4" />
            <rect x="16" y="12" width="276" height="34" rx="6" fill="#052e16" stroke="#22c55e" strokeWidth="1.2" />
            <text x="154" y="34" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="700" fontFamily={FONT}>
              0x00007F9A20240000 · IMDSv2
            </text>

            <rect x="22" y="64" width="264" height="176" rx="10" fill="#051c14" stroke="#10b981" strokeWidth="2" />
            <g transform="translate(36, 78)">
              <g className="imdsm-lock-bar">
                <rect x="0" y="0" width="236" height="40" rx="7" fill="url(#imdsm-emerald)" stroke="#d1fae5" strokeWidth="1.5" />
                <text x="118" y="25" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
                  HTTP/1.1 401 UNAUTHORIZED
                </text>
              </g>
            </g>

            <text x="154" y="148" textAnchor="middle" fill="#86efac" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
              ZERO STS BYTES IN HEAP
            </text>
            <text x="154" y="174" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              HttpTokens = required
            </text>
            <text x="154" y="198" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              HttpPutResponseHopLimit = 1
            </text>
            <text x="154" y="222" textAnchor="middle" fill="#6ee7b7" fontSize="9.8" fontFamily={FONT}>
              Response body length: 0 secrets
            </text>

            <rect x="22" y="258" width="264" height="92" rx="10" fill="#082f49" stroke="#38bdf8" strokeWidth="1.8" />
            <text x="154" y="288" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              FORENSIC PROOF VERIFIED
            </text>
            <text x="154" y="314" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily={FONT}>
              SSRF cannot mint PUT session token
            </text>
            <text x="154" y="336" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontFamily={FONT}>
              MetadataNoToken stays locked at 0
            </text>
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="imdsm-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              HEAP DIFF
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              BUFFER AUDIT
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              MEMORY TAKEAWAY: IMDSv2 eliminates STS secret material from reverse proxy response buffers
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Always correlate AccessKeyId strings in proxy buffers with CloudTrail GetObject trails during triage
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
