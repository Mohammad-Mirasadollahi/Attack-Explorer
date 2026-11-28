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
    title: 'Clean processes share a single unmodified RX physical page of amsi.dll backed by System32 on disk',
    story: 'On Pedestal 1, the factory fuse board holds all 6 intact copper fuses wired directly to the watchtower.',
    technical: 'Working-set ShareCount > 1, Protection = RX, and bytes match System32\\amsi.dll SHA-256.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Patching AmsiScanBuffer splits a dirty Copy-on-Write private page holding B8 57 00 07 80 C3',
    story: 'On Pedestal 2, an amber ring highlights the private board where a brass jumper replaced all 6 fuses.',
    technical: 'Even after VirtualProtect restores RX, Copy-on-Write keeps the page permanently private and modified.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Reflective Assembly.Load leaves an unbacked MEM_PRIVATE executable region floating in RAM',
    story: 'On Pedestal 3, the violet hover-drone levitates with zero disk blueprint underneath it.',
    technical: 'Unbacked executable regions (MEM_PRIVATE + RX/RWX) with MZ/PE headers expose fileless .NET payloads.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Combining COW page inspection with unbacked memory scanning catches the full AMSI + reflective chain',
    story: 'One pass of the forensic X-ray gantry exposes both the counterfeit jumper and the floating drone.',
    technical: 'Run Moneta, Pe-sieve, or Volatility malfind to flag dirty image pages alongside unbacked JIT payloads.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'CLEAN RX', transform: 'scale(1.24) translate(115px, -20px)' },
  { id: 'DIRTY COW', transform: 'scale(1.26) translate(0px, -20px)' },
  { id: 'UNBACKED', transform: 'scale(1.24) translate(-115px, -20px)' },
];

export function AmsiMemoryDiffClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.amsimem-scan'), { x: -340, opacity: 0.7 });
    tl.set(q('.amsimem-dirty'), { opacity: 0.3 });
    tl.set(q('.amsimem-unbacked'), { opacity: 0.3 });
    tl.set(q('.amsimem-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.amsimem-scan'), { x: -340, duration: 0.4, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.amsimem-scan'), { x: 0, duration: clipPace.travel, ease: 'power2.inOut' }, 'b1');
    tl.to(q('.amsimem-dirty'), { opacity: 1, duration: clipPace.teach, ease: 'power2.out' }, 'b1+=0.2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.amsimem-scan'), { x: 340, duration: clipPace.travel, ease: 'power2.inOut' }, 'b2');
    tl.to(q('.amsimem-unbacked'), { opacity: 1, duration: clipPace.teach, ease: 'power2.out' }, 'b2+=0.2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.amsimem-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-amsi-memory"
      stageLabel="MEMORY FORENSICS"
      mitreId="T1562.001"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Three-column memory forensics diff comparing clean shared amsi.dll RX page, dirty Copy-on-Write patch, and unbacked reflective RAM"
      >
        <defs>
          <linearGradient id="amsimem-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="amsimem" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          MEMORY FORENSICS TRI-DIFF · CLEAN RX VS. DIRTY COW PATCH VS. UNBACKED CLR RAM
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          MONETA · PE-SIEVE · MALFIND
        </text>

        {/* Column 1: Clean Shared RX */}
        <rect x="44" y="102" width="346" height="368" rx="16" fill="url(#amsimem-slate)" stroke="#22c55e" strokeWidth="2.4" />
        <rect x="60" y="114" width="314" height="34" rx="6" fill="#052e16" stroke="#22c55e" strokeWidth="1.2" />
        <text x="217" y="136" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="700" fontFamily={FONT}>
          1 · CLEAN SHARED RX PAGE
        </text>
        <rect x="64" y="170" width="306" height="128" rx="10" fill="#090f1a" stroke="#22c55e" strokeWidth="1.8" />
        <text x="217" y="200" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
          4C 8B DC 49 89 5B
        </text>
        <text x="217" y="228" textAnchor="middle" fill="#e2e8f0" fontSize="10.2" fontFamily={FONT}>
          Type: MEM_IMAGE · Shared Page
        </text>
        <text x="217" y="254" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
          Backed by System32\amsi.dll
        </text>
        <text x="217" y="278" textAnchor="middle" fill="#86efac" fontSize="10" fontFamily={FONT}>
          Protection: PAGE_EXECUTE_READ
        </text>
        <rect x="64" y="318" width="306" height="130" rx="10" fill="#052e16" stroke="#22c55e" />
        <text x="217" y="352" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="700" fontFamily={FONT}>
          INTEGRITY VERDICT: CLEAN
        </text>
        <text x="217" y="382" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily={FONT}>
          6 intact fuses · 0 dirty COW bits
        </text>
        <text x="217" y="408" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
          Matches clean file on disk 100%
        </text>

        {/* Column 2: Dirty Private COW Patch */}
        <g transform="translate(427, 102)">
          <g className="amsimem-dirty">
            <rect x="0" y="0" width="346" height="368" rx="16" fill="url(#amsimem-slate)" stroke="#f59e0b" strokeWidth="2.4" />
            <rect x="16" y="12" width="314" height="34" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
            <text x="173" y="34" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
              2 · DIRTY PRIVATE COW PAGE
            </text>
            <rect x="20" y="68" width="306" height="128" rx="10" fill="#450a0a" stroke="#f59e0b" strokeWidth="2" />
            <text x="173" y="98" textAnchor="middle" fill="#fef08a" fontSize="12" fontWeight="800" fontFamily={FONT}>
              B8 57 00 07 80 C3
            </text>
            <text x="173" y="126" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontFamily={FONT}>
              Type: MEM_IMAGE · PRIVATE (COW)
            </text>
            <text x="173" y="152" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              Modified code inside signed DLL!
            </text>
            <text x="173" y="176" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              Persists even after restoring RX
            </text>
            <rect x="20" y="216" width="306" height="130" rx="10" fill="#180710" stroke="#f59e0b" />
            <text x="173" y="250" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700" fontFamily={FONT}>
              VERDICT: AMSI PATCHED
            </text>
            <text x="173" y="280" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily={FONT}>
              Moneta: &quot;Modified code&quot; flag
            </text>
            <text x="173" y="306" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
              Prologue returns E_INVALIDARG
            </text>
          </g>
        </g>

        {/* Column 3: Unbacked Reflective RAM */}
        <g transform="translate(810, 102)">
          <g className="amsimem-unbacked">
            <rect x="0" y="0" width="346" height="368" rx="16" fill="url(#amsimem-slate)" stroke="#f43f5e" strokeWidth="2.4" />
            <rect x="16" y="12" width="314" height="34" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
            <text x="173" y="34" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily={FONT}>
              3 · UNBACKED RWX MEMORY
            </text>
            <rect x="20" y="68" width="306" height="128" rx="10" fill="#1e0836" stroke="#fb7185" strokeWidth="2" />
            <text x="173" y="98" textAnchor="middle" fill="#e9d5ff" fontSize="12" fontWeight="800" fontFamily={FONT}>
              MZ / PE IN MEM_PRIVATE
            </text>
            <text x="173" y="126" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontFamily={FONT}>
              Backing File: &lt;NONE ON DISK&gt;
            </text>
            <text x="173" y="152" textAnchor="middle" fill="#fef08a" fontSize="10" fontFamily={FONT}>
              Reflective .NET Assembly.Load()
            </text>
            <text x="173" y="176" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              Executable JIT / shellcode region
            </text>
            <rect x="20" y="216" width="306" height="130" rx="10" fill="#450a0a" stroke="#fb7185" />
            <text x="173" y="250" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700" fontFamily={FONT}>
              VERDICT: FILELESS IMPLANT
            </text>
            <text x="173" y="280" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily={FONT}>
              Caught by CLR ETW + malfind
            </text>
            <text x="173" y="306" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              Dump region to recover .NET binary
            </text>
          </g>
        </g>

        {/* Center Scanner Bar */}
        <g transform="translate(600, 88)">
          <g className="amsimem-scan">
            <rect x="-4" y="0" width="8" height="396" rx="4" fill="#38bdf8" opacity="0.55" />
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="amsimem-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              RAM TRI-DIFF
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              FORENSICS
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              DFIR SIGNATURE: Dirty private Copy-on-Write amsi.dll + unbacked MEM_PRIVATE PE = confirmed fileless attack
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Dump the unbacked MEM_PRIVATE region with Pe-sieve to extract the decrypted .NET payload intact
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
