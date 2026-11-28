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
    title: 'CreateIoCompletionPort dispatches 8 parallel worker threads',
    story:
      'An overhead mechanical rail splits into four synchronized stamping lanes, feeding every corporate ledger in parallel.',
    technical:
      'LockBit builds a Windows IOCP thread pool (CreateIoCompletionPort) to saturate NVMe/SMB throughput without stalling.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Head-only encryption seals only the first 4 KB–64 KB of each file',
    story:
      'Crimson hydraulic presses slam down on just the top cover pages while the lower 85% of each thick volume stays untouched.',
    technical:
      'Intermittent ChaCha20 + RSA-2048 header encryption renders multi-gigabyte databases unusable in milliseconds.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Workers rename every locked ledger with the .lockbit extension',
    story:
      'Brass combination padlocks snap onto each stamped lane as the wall counter races past 4,820 files in two minutes.',
    technical:
      'SetFileInformationByHandle / MoveFileExW appends .lockbit and leaves the encrypted file key footer appended.',
  },
  {
    id: 3,
    tag: '04',
    title: 'EDR canary files & high-entropy I/O burst rate expose the storm',
    story:
      'Even at blistering speed, hundreds of rapid header rewrites and renames trip behavioral ransomware sensors.',
    technical:
      'Trigger containment on >200 rapid file rewrites + extension renames per 10 seconds or canary modification.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'IOCP DISPATCH', transform: 'scale(1.24) translate(115px, -12px)' },
  { id: 'HEADER PRESS', transform: 'scale(1.26) translate(-45px, -22px)' },
  { id: 'EDR BURST', transform: 'scale(1.22) translate(-20px, -110px)' },
];

export function LockbitStep3IocpEncryptClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.lb3-lane-wire'), { strokeDasharray: 140, strokeDashoffset: 140 });
    tl.set(q('.lb3-press-head'), { y: -24 });
    tl.set(q('.lb3-hdr-block'), { scaleX: 0, transformOrigin: 'left center' });
    tl.set(q('.lb3-ext-badge'), { autoAlpha: 0, scale: 0.75, transformOrigin: '50% 50%' });
    tl.set(q('.lb3-burst-bar'), { opacity: 0.28, y: 10 });

    tl.addLabel('beat0').call(() => setBeat(0), [], 'beat0');
    tl.to(q('.lb3-lane-wire'), { strokeDashoffset: 0, duration: clipPace.travel, stagger: 0.12, ease: 'none' }, 'beat0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');
    tl.to(q('.lb3-press-head'), { y: 0, duration: 0.48, stagger: 0.12, ease: 'power3.in' }, 'beat1');
    tl.to(q('.lb3-hdr-block'), { scaleX: 1, duration: 0.55, stagger: 0.14, ease: 'power2.out' }, 'beat1+=0.25');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    tl.to(q('.lb3-ext-badge'), { autoAlpha: 1, scale: 1, duration: 0.5, stagger: 0.12, ease: 'back.out(1.6)' }, 'beat2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');
    tl.to(q('.lb3-burst-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'beat3');
    tl.to({}, { duration: clipPace.end });

    return tl;
  }, []);

  const files = [
    { y: 108, name: 'Q4_General_Ledger.xlsx', size: '48 MB', hdr: '4 KB' },
    { y: 204, name: 'Payroll_Master_2026.csv', size: '124 MB', hdr: '16 KB' },
    { y: 300, name: 'Turbine_Housing_Rev8.dwg', size: '610 MB', hdr: '32 KB' },
    { y: 396, name: 'ERP_Backup_Live.bak', size: '2.4 GB', hdr: '64 KB' },
  ];

  return (
    <AnimeClipStage
      testId="technical-clip-lockbit-step3"
      stageLabel="STEP #3"
      mitreId="T1486"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="CreateIoCompletionPort dispatches four parallel stamping presses encrypting only the top 4 KB to 64 KB header of corporate files and renaming them .lockbit"
      >
        <defs>
          <linearGradient id="lb3-steel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="lb3-brass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>
          <linearGradient id="lb3-crimson" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#dc2626" />
            <stop offset="100%" stopColor="#991b1b" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="lb3" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          CREATEIOCOMPLETIONPORT · 4-LANE INTERMITTENT HEAD-ONLY STAMPING WALL
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          CHACHA20 + RSA-2048 · 4,820 FILES IN 2 MIN
        </text>

        {/* Left IOCP Work Queue Gearbox */}
        <rect x="38" y="106" width="234" height="366" rx="14" fill="url(#lb3-steel)" stroke="#ef4444" strokeWidth="2.4" />
        <rect x="52" y="120" width="206" height="44" rx="8" fill="#450a0a" stroke="#f87171" strokeWidth="1.4" />
        <text x="155" y="139" textAnchor="middle" fill="#fecaca" fontSize="12" fontWeight="700" fontFamily={FONT}>
          IOCP THREAD POOL
        </text>
        <text x="155" y="156" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
          CreateIoCompletionPort
        </text>

        {/* 8 Worker thread slots */}
        {[0, 1, 2, 3].map((row) => (
          <g key={row}>
            <rect x="56" y={182 + row * 48} width="94" height="34" rx="6" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.4" />
            <text x="103" y={203 + row * 48} textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              W-{row * 2 + 1} BUSY
            </text>
            <rect x="160" y={182 + row * 48} width="94" height="34" rx="6" fill="#0f172a" stroke="#ef4444" strokeWidth="1.4" />
            <text x="207" y={203 + row * 48} textAnchor="middle" fill="#fca5a5" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              W-{row * 2 + 2} BUSY
            </text>
          </g>
        ))}

        <rect x="56" y="384" width="198" height="72" rx="8" fill="#1b050a" stroke="#dc2626" strokeWidth="1.6" />
        <text x="155" y="410" textAnchor="middle" fill="#f87171" fontSize="11" fontWeight="700" fontFamily={FONT}>
          COUNTER: 4,820 FILES
        </text>
        <text x="155" y="434" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontFamily={FONT}>
          Elapsed: 01:58 · &gt;40 files/s
        </text>

        {/* 4 Parallel File Byte Cutaway Lanes */}
        {files.map((f, idx) => (
          <g key={f.name}>
            {/* Dispatch bus line from IOCP to lane */}
            <path
              className="lb3-lane-wire"
              d={`M 272 ${198 + idx * 48} C 312 ${198 + idx * 48}, 312 ${f.y + 40}, 354 ${f.y + 40}`}
              fill="none"
              stroke="#f59e0b"
              strokeWidth="3.2"
            />

            {/* Lane Frame */}
            <rect x="358" y={f.y} width="804" height="80" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="1.8" />

            {/* File name & total size */}
            <text x="374" y={f.y + 24} fill="#f8fafc" fontSize="12" fontWeight="700" fontFamily={FONT}>
              {f.name}
            </text>
            <text x="640" y={f.y + 24} fill="#94a3b8" fontSize="11" fontFamily={FONT}>
              Total: {f.size}
            </text>

            {/* Hydraulic Press Head hovering over Header Zone */}
            <g transform={`translate(374, ${f.y + 30})`}>
              <g className="lb3-press-head">
                <rect x="0" y="0" width="142" height="8" rx="2" fill="url(#lb3-brass)" />
              </g>
            </g>

            {/* File Byte Strip Cutaway: Top 4-64KB Crimson Header + Lower 85% Clean Untouched White/Slate Tail */}
            <rect x="374" y={f.y + 40} width="612" height="28" rx="6" fill="#1e293b" stroke="#64748b" strokeWidth="1.4" />
            <g className="lb3-hdr-block">
              <rect x="374" y={f.y + 40} width="142" height="28" rx="6" fill="url(#lb3-crimson)" />
              <text x="445" y={f.y + 58} textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
                HDR {f.hdr} LOCKED
              </text>
            </g>
            <text x="748" y={f.y + 58} textAnchor="middle" fill="#cbd5e1" fontSize="10.5" fontFamily={FONT}>
              LOWER 85% FILE BODY UNTOUCHED (SKIPPED FOR MAXIMUM SPEED)
            </text>

            {/* .lockbit Padlock Rename Stamp */}
            <g transform={`translate(1002, ${f.y + 18})`}>
              <g className="lb3-ext-badge">
                <rect x="0" y="0" width="144" height="46" rx="8" fill="#450a0a" stroke="#ef4444" strokeWidth="2" />
                <text x="72" y="21" textAnchor="middle" fill="#fecaca" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
                  .lockbit
                </text>
                <text x="72" y="37" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontFamily={FONT}>
                  RSA-2048 FOOTER
                </text>
              </g>
            </g>
          </g>
        ))}

        {/* Bottom EDR Behavioral Burst Banner */}
        <g transform="translate(88, 508)">
          <g className="lb3-burst-bar">
            <rect x="0" y="0" width="1024" height="88" rx="12" fill="#052e16" stroke="#22c55e" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="52" rx="8" fill="#14532d" stroke="#4ade80" strokeWidth="1.5" />
            <text x="95" y="41" textAnchor="middle" fill="#dcfce7" fontSize="12" fontWeight="700" fontFamily={FONT}>
              EDR CANARY
            </text>
            <text x="95" y="59" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              HIGH ENTROPY
            </text>
            <text x="194" y="39" fill="#bbf7d0" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              DETECTION SIGNATURE: Rapid High-Entropy Header Overwrites + Mass .lockbit Extension Renames
            </text>
            <text x="194" y="65" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Canary file tripwires &amp; kernel minifilter I/O rate limits isolate the host before remaining shares lock
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
