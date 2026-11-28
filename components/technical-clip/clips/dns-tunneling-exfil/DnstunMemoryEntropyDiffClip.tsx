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
    title: 'Baseline corporate DNS cache holds short, reusable, low-entropy FQDNs with high hit rates',
    story: 'An ordinary harbor schedule lists a few familiar ferry names that repeat predictably all day long.',
    technical: 'Healthy resolvers show mean label length ~14 chars, Shannon entropy ~2.7 bits/char, and > 82% cache hits.',
  },
  {
    id: 1,
    tag: '02',
    title: 'DNS tunneling floods process memory and resolver tables with unique high-entropy Base32 strings',
    story: 'Smuggler codebooks overflow the dock ledger with thousands of chaotic one-time callsigns.',
    technical: 'Tunnel buffers show label length 48–63 chars, entropy 4.18 bits/char, and near-0% cache reuse.',
  },
  {
    id: 2,
    tag: '03',
    title: 'In-memory DNS client cache & powershell.exe heap retain staged Base32 chunks and TXT buffers',
    story: 'Inspecting the clerk’s desk drawer uncovers the torn cipher strips alongside the decoded lighthouse reply.',
    technical: 'Memory forensics extracts Dnsapi.dll cache records, Base32 encoder loops, and decrypted TXT shell strings.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Comparing baseline vs tunnel entropy profiles yields a deterministic high-confidence DFIR signature',
    story: 'Placing the ferry schedule next to the smuggler codebook makes the covert channel unmistakable.',
    technical: 'Combine H(label) > 3.8 + unique-subdomains/domain > 100 + TXT TTL=0 to separate tunneling from CDNs.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'BASELINE', transform: 'scale(1.24) translate(102px, -18px)' },
  { id: 'TUNNEL DIFF', transform: 'scale(1.24) translate(-96px, -18px)' },
  { id: 'VERDICT', transform: 'scale(1.24) translate(-20px, -110px)' },
];

export function DnstunMemoryEntropyDiffClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.dtmem-left'), { opacity: 0.35, y: 12 });
    tl.set(q('.dtmem-right'), { opacity: 0.25, y: 12 });
    tl.set(q('.dtmem-row'), { x: -18, opacity: 0 });
    tl.set(q('.dtmem-diff-pill'), { scale: 0.88, opacity: 0, transformOrigin: 'center center' });
    tl.set(q('.dtmem-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.dtmem-left'), { opacity: 1, y: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.dtmem-right'), { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 'b1');
    tl.to(q('.dtmem-row'), { x: 0, opacity: 1, stagger: 0.14, duration: clipPace.teach, ease: 'power2.out' }, 'b1+=0.12');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.dtmem-diff-pill'), { scale: 1, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.5)' }, 'b2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.dtmem-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-dnstun-memory"
      stageLabel="MEMORY FORENSICS"
      mitreId="T1048.003"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="DNS memory and entropy forensics diff comparing normal corporate DNS cache against Base32 tunneling bursts"
      >
        <defs>
          <linearGradient id="dtmem-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#09111f" />
          </linearGradient>
          <linearGradient id="dtmem-emerald" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#15803d" />
            <stop offset="100%" stopColor="#14532d" />
          </linearGradient>
          <linearGradient id="dtmem-crimson" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f43f5e" />
            <stop offset="100%" stopColor="#9f1239" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="dtmem" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          MEMORY &amp; DNS CACHE FORENSICS · BASELINE VS HIGH-ENTROPY TUNNEL DIFF
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          DNSAPI HEAP · SHANNON ENTROPY
        </text>

        {/* Left Panel: Clean Baseline DNS Cache */}
        <g transform="translate(42, 92)">
          <g className="dtmem-left">
            <rect x="0" y="0" width="510" height="386" rx="16" fill="url(#dtmem-slate)" stroke="#22c55e" strokeWidth="2.4" />
            <rect x="18" y="14" width="474" height="36" rx="6" fill="url(#dtmem-emerald)" stroke="#86efac" strokeWidth="1.2" />
            <text x="255" y="37" textAnchor="middle" fill="#dcfce7" fontSize="12.5" fontWeight="700" fontFamily={FONT}>
              CLEAN BASELINE · CORPORATE DNS CACHE
            </text>

            <rect x="22" y="68" width="466" height="68" rx="8" fill="#052e16" stroke="#22c55e" strokeWidth="1.5" />
            <text x="38" y="94" fill="#86efac" fontSize="11" fontWeight="700" fontFamily={FONT}>
              api.github.com  (Type A · TTL 60s)
            </text>
            <text x="38" y="118" fill="#cbd5e1" fontSize="10.2" fontFamily={FONT}>
              Entropy H = 2.64 · Label Len = 10 · Cache Hit = 91%
            </text>

            <rect x="22" y="150" width="466" height="68" rx="8" fill="#052e16" stroke="#22c55e" strokeWidth="1.5" />
            <text x="38" y="176" fill="#86efac" fontSize="11" fontWeight="700" fontFamily={FONT}>
              login.microsoftonline.com  (Type A · TTL 300s)
            </text>
            <text x="38" y="200" fill="#cbd5e1" fontSize="10.2" fontFamily={FONT}>
              Entropy H = 2.89 · Label Len = 21 · Cache Hit = 96%
            </text>

            <rect x="22" y="232" width="466" height="68" rx="8" fill="#052e16" stroke="#22c55e" strokeWidth="1.5" />
            <text x="38" y="258" fill="#86efac" fontSize="11" fontWeight="700" fontFamily={FONT}>
              Process Attribution: msedge.exe / svchost.exe
            </text>
            <text x="38" y="282" fill="#cbd5e1" fontSize="10.2" fontFamily={FONT}>
              Unique Subdomains / Base Domain: 1 – 6
            </text>

            <rect x="22" y="314" width="466" height="54" rx="8" fill="#09111f" stroke="#4ade80" strokeWidth="1.5" />
            <text x="255" y="346" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              VERDICT: NORMAL LOW-ENTROPY RESOLUTION PROFILE
            </text>
          </g>
        </g>

        {/* Center Diff Badge */}
        <g transform="translate(566, 232)">
          <g className="dtmem-diff-pill">
            <rect x="0" y="0" width="68" height="84" rx="12" fill="#312e81" stroke="#a5b4fc" strokeWidth="2.2" />
            <text x="34" y="36" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="800" fontFamily={FONT}>
              DIFF
            </text>
            <text x="34" y="60" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              +1.54 H
            </text>
          </g>
        </g>

        {/* Right Panel: Hijacked Tunnel Memory & Resolver Artifacts */}
        <g transform="translate(648, 92)">
          <g className="dtmem-right">
            <rect x="0" y="0" width="510" height="386" rx="16" fill="url(#dtmem-slate)" stroke="#f43f5e" strokeWidth="2.4" />
            <rect x="18" y="14" width="474" height="36" rx="6" fill="url(#dtmem-crimson)" stroke="#fecdd3" strokeWidth="1.2" />
            <text x="255" y="37" textAnchor="middle" fill="#fff1f2" fontSize="12.5" fontWeight="700" fontFamily={FONT}>
              COMPROMISED · BASE32 TUNNEL BUFFER &amp; HEAP
            </text>

            <g transform="translate(22, 68)">
              <g className="dtmem-row">
                <rect x="0" y="0" width="466" height="68" rx="8" fill="#180710" stroke="#f43f5e" strokeWidth="1.8" />
                <text x="16" y="26" fill="#fda4af" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
                  0001.mfrggzdfmztwq2lknnwg233qn5xgg33n.c2...
                </text>
                <text x="16" y="50" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
                  Entropy H = 4.18 · Label Len = 54 · Cache Hit = 0%
                </text>
              </g>
            </g>

            <g transform="translate(22, 150)">
              <g className="dtmem-row">
                <rect x="0" y="0" width="466" height="68" rx="8" fill="#180710" stroke="#f59e0b" strokeWidth="1.8" />
                <text x="16" y="26" fill="#fde68a" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
                  TXT RDATA Buffer @ 0x000001E4A920C400
                </text>
                <text x="16" y="50" fill="#f8fafc" fontSize="10.2" fontFamily={FONT}>
                  TTL = 0s · 228 B Base64 Shell Tasking in Heap
                </text>
              </g>
            </g>

            <g transform="translate(22, 232)">
              <g className="dtmem-row">
                <rect x="0" y="0" width="466" height="68" rx="8" fill="#180710" stroke="#f43f5e" strokeWidth="1.8" />
                <text x="16" y="26" fill="#fda4af" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
                  Process Attribution: powershell.exe (PID 4912)
                </text>
                <text x="16" y="50" fill="#cbd5e1" fontSize="10.2" fontFamily={FONT}>
                  Unique Subdomains / Base Domain: 6,280 in 15 min
                </text>
              </g>
            </g>

            <rect x="22" y="314" width="466" height="54" rx="8" fill="#450a0a" stroke="#fb7185" strokeWidth="1.6" />
            <text x="255" y="346" textAnchor="middle" fill="#fecdd3" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              VERDICT: COVERT DNS EXFILTRATION &amp; TXT C2 CONFIRMED
            </text>
          </g>
        </g>

        {/* Bottom Forensic Summary Bar */}
        <g transform="translate(88, 506)">
          <g className="dtmem-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="158" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="97" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              ENTROPY DIFF
            </text>
            <text x="97" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              DFIR ARTIFACT
            </text>
            <text x="198" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              FORENSIC PROOF: High Shannon entropy (4.18) + 0% cache hit + heap TXT buffers prove DNS tunneling
            </text>
            <text x="198" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Comparing baseline cache reuse against Base32 query bursts separates C2 tunnels from benign CDN domains
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
