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
    title: 'The attacker authoritative nameserver receives the chunked lookup and strips the payload',
    story: 'Across the strait, the rogue lighthouse reads the coded flag sequence and copies each parcel into its ledger.',
    technical: 'ns1.c2-harbor-relay.tld extracts Base32 subdomains, reassembles payroll.csv.gz, and prepares a C2 reply.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Downlink commands are packed inside an authoritative DNS TXT resource record',
    story: 'Instead of a normal weather reply, the lighthouse flashes an encrypted order back across the harbor.',
    technical: 'The nameserver responds with TXT RDATA carrying Base64-encoded tasking and TTL=0 to defeat caching.',
  },
  {
    id: 2,
    tag: '03',
    title: 'The corporate resolver faithfully returns the TXT record back to the internal implant',
    story: 'The unwitting harbor relay passes the coded weather slip straight back to the smuggler clerk.',
    technical: 'powershell.exe decodes the TXT string in memory and executes the next reconnaissance or staging command.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Oversized TXT responses with zero TTL and periodic jitter betray bidirectional DNS C2',
    story: 'Normal weather bulletins never arrive every 5 seconds with fresh zero-shelf-life cipher blocks.',
    technical: 'Monitor DNS TXT response lengths > 180 bytes, TTL <= 5s, and periodic inter-arrival beacon intervals.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'ROGUE NS', transform: 'scale(1.24) translate(102px, -18px)' },
  { id: 'TXT REPLY', transform: 'scale(1.26) translate(-8px, -18px)' },
  { id: 'EXEC TASK', transform: 'scale(1.24) translate(-96px, -20px)' },
];

export function DnstunStep3TxtBeaconClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.dt3-ingest'), { y: -16, opacity: 0.35 });
    tl.set(q('.dt3-w1, .dt3-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.dt3-mid'), { opacity: 0.28 });
    tl.set(q('.dt3-txt'), { scale: 0.92, opacity: 0, transformOrigin: 'center center' });
    tl.set(q('.dt3-right'), { opacity: 0.28 });
    tl.set(q('.dt3-cmd'), { y: 14, opacity: 0 });
    tl.set(q('.dt3-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.dt3-ingest'), { y: 0, opacity: 1, duration: clipPace.travel, ease: 'power2.out' }, 'b0');
    tl.to(q('.dt3-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.dt3-mid'), { opacity: 1, duration: 0.4, ease: 'power2.out' }, 'b1');
    tl.to(q('.dt3-txt'), { scale: 1, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.4)' }, 'b1+=0.12');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.dt3-w2'), { strokeDashoffset: 0, duration: 0.72, ease: 'none' }, 'b2');
    tl.to(q('.dt3-right'), { opacity: 1, duration: 0.4, ease: 'power2.out' }, 'b2+=0.18');
    tl.to(q('.dt3-cmd'), { y: 0, opacity: 1, stagger: 0.14, duration: clipPace.teach, ease: 'power2.out' }, 'b2+=0.26');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.dt3-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-dnstun-step3"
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
        aria-label="Authoritative rogue nameserver delivering encrypted C2 commands inside DNS TXT records back to the endpoint implant"
      >
        <defs>
          <linearGradient id="dt3-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#09111f" />
          </linearGradient>
          <linearGradient id="dt3-crimson" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f43f5e" />
            <stop offset="100%" stopColor="#9f1239" />
          </linearGradient>
          <linearGradient id="dt3-amber" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="dt3" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          BIDIRECTIONAL DNS C2 · AUTHORITATIVE TXT RECORD TASKING
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          UDP/53 · TTL=0 DOWNLINK
        </text>

        {/* Left Bay: Rogue Authoritative NS */}
        <rect x="38" y="96" width="292" height="378" rx="16" fill="url(#dt3-slate)" stroke="#f43f5e" strokeWidth="2.4" />
        <rect x="54" y="110" width="260" height="34" rx="6" fill="url(#dt3-crimson)" stroke="#fecdd3" strokeWidth="1.2" />
        <text x="184" y="132" textAnchor="middle" fill="#fff1f2" fontSize="11.8" fontWeight="700" fontFamily={FONT}>
          ROGUE NS · 198.51.100.77
        </text>

        <g transform="translate(60, 168)">
          <g className="dt3-ingest">
            <rect x="0" y="0" width="248" height="136" rx="10" fill="#180710" stroke="#f43f5e" strokeWidth="2" />
            <text x="124" y="28" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700" fontFamily={FONT}>
              UPLINK CHUNK REASSEMBLY
            </text>
            <text x="124" y="54" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
              SEQ 0001..6280 → OK
            </text>
            <text x="124" y="78" textAnchor="middle" fill="#f8fafc" fontSize="10.2" fontFamily={FONT}>
              Base32 Decode + Gunzip
            </text>
            <text x="124" y="102" textAnchor="middle" fill="#86efac" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              payroll_export.csv RESTORED
            </text>
            <text x="124" y="122" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily={FONT}>
              Operator queues next shell task
            </text>
          </g>
        </g>

        <rect x="60" y="324" width="248" height="128" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="1.6" />
        <text x="184" y="352" textAnchor="middle" fill="#fde68a" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
          NO HTTP / NO TLS HANDSHAKE
        </text>
        <text x="184" y="378" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
          Bypasses web proxies &amp; SSL inspection
        </text>
        <text x="184" y="402" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
          Piggybacks standard DNS recursive flow
        </text>
        <text x="184" y="426" textAnchor="middle" fill="#fca5a5" fontSize="10" fontFamily={FONT}>
          C2 heartbeat interval: 5.0s ± 18%
        </text>

        {/* Connector 1 */}
        <line x1="332" y1="228" x2="396" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="dt3-w1" x1="334" y1="228" x2="394" y2="228" stroke="#f59e0b" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: DNS TXT Response Packet */}
        <g transform="translate(398, 96)">
          <g className="dt3-mid">
            <rect x="0" y="0" width="388" height="378" rx="16" fill="url(#dt3-slate)" stroke="#f59e0b" strokeWidth="2.4" />
            <rect x="16" y="14" width="356" height="34" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
            <text x="194" y="36" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
              DNS RESPONSE · TXT RDATA PACKET
            </text>

            <g transform="translate(22, 68)">
              <g className="dt3-txt">
                <rect x="0" y="0" width="344" height="214" rx="10" fill="#090f1a" stroke="url(#dt3-amber)" strokeWidth="2.4" />
                <text x="16" y="28" fill="#7dd3fc" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
                  HEADER: QR=1 (Reply) · AA=1 · RCODE=NOERROR
                </text>
                <text x="16" y="54" fill="#fde68a" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
                  ANSWER: IN TXT · TTL = 0 sec · LEN = 228 B
                </text>
                <rect x="14" y="70" width="316" height="92" rx="6" fill="#180710" stroke="#f43f5e" strokeWidth="1.4" />
                <text x="26" y="94" fill="#fda4af" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
                  &quot;v=1;t=exec;p=d2hvYW1pIC9hbGw7IG5ldCB&quot;
                </text>
                <text x="26" y="116" fill="#fda4af" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
                  &quot;ncm91cCAiRG9tYWluIEFkbWlucyIgL2RvbQ==&quot;
                </text>
                <text x="26" y="144" fill="#86efac" fontSize="10" fontFamily={FONT}>
                  Decoded → whoami /all; net group &quot;Domain Admins&quot;
                </text>
                <text x="16" y="192" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
                  Disguised syntactically as SPF / TXT metadata
                </text>
              </g>
            </g>

            <rect x="22" y="300" width="344" height="60" rx="8" fill="#1e293b" stroke="#64748b" />
            <text x="194" y="324" textAnchor="middle" fill="#e2e8f0" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
              ZERO-TTL ANTI-CACHING FLAG
            </text>
            <text x="194" y="346" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              Ensures every beacon poll fetches fresh interactive orders
            </text>
          </g>
        </g>

        {/* Connector 2 */}
        <line x1="788" y1="228" x2="852" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="dt3-w2" x1="790" y1="228" x2="850" y2="228" stroke="#38bdf8" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Implant Command Dispatch */}
        <g transform="translate(854, 96)">
          <g className="dt3-right">
            <rect x="0" y="0" width="308" height="378" rx="16" fill="url(#dt3-slate)" stroke="#38bdf8" strokeWidth="2.4" />
            <rect x="16" y="14" width="276" height="34" rx="6" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="154" y="36" textAnchor="middle" fill="#bae6fd" fontSize="12" fontWeight="700" fontFamily={FONT}>
              IMPLANT SHELL DISPATCH
            </text>

            <g transform="translate(20, 70)">
              <g className="dt3-cmd">
                <rect x="0" y="0" width="268" height="74" rx="8" fill="#081421" stroke="#38bdf8" strokeWidth="1.8" />
                <text x="134" y="26" textAnchor="middle" fill="#7dd3fc" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
                  1. PARSE TXT RDATA
                </text>
                <text x="134" y="48" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily={FONT}>
                  Strip prefix &amp; Base64 decode in RAM
                </text>
              </g>
            </g>

            <g transform="translate(20, 160)">
              <g className="dt3-cmd">
                <rect x="0" y="0" width="268" height="74" rx="8" fill="#180710" stroke="#f43f5e" strokeWidth="1.8" />
                <text x="134" y="26" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
                  2. EXECUTE &amp; RE-CHUNK STDOUT
                </text>
                <text x="134" y="48" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
                  Send command output back via A/TXT
                </text>
              </g>
            </g>

            <rect x="20" y="254" width="268" height="106" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
            <text x="154" y="280" textAnchor="middle" fill="#86efac" fontSize="11.2" fontWeight="700" fontFamily={FONT}>
              BEACON SIGNATURE
            </text>
            <text x="154" y="304" textAnchor="middle" fill="#f8fafc" fontSize="10.2" fontFamily={FONT}>
              TXT payload bytes &gt; 180 · TTL = 0
            </text>
            <text x="154" y="326" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              Consistent 5s polling cadence
            </text>
            <text x="154" y="346" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
              High TXT-to-A query ratio per host
            </text>
          </g>
        </g>

        {/* Bottom SIEM Rule Bar */}
        <g transform="translate(88, 506)">
          <g className="dt3-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="158" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="97" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              DNS TXT C2
            </text>
            <text x="97" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              MITRE T1071.004
            </text>
            <text x="198" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              DETECTION RULE: Alert on recurring zero-TTL DNS TXT replies (&gt; 180 B) to internal endpoints
            </text>
            <text x="198" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              TXT records carry full interactive C2 channels without ever opening a single outbound HTTP session
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
