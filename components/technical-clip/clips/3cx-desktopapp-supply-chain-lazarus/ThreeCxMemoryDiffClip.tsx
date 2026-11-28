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
    title: 'Left baseline: clean Microsoft d3dcompiler_47.dll ends cleanly at PE EOF',
    story:
      'On the left inspection bench sits an authentic factory display plate whose rear edge ends smoothly with no hidden pocket behind it.',
    technical:
      'Clean Microsoft-signed d3dcompiler_47.dll contains only standard PE sections (.text, .rdata, .data) with zero trailing overlay.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Right memory view: trojanized 0x7FF8A1000000 carries 0xFEEDFACE + 312 KB RC4',
    story:
      'On the right bench, the swapped factory plate carries a stamped four-letter sentinel followed by a thick encrypted compartment.',
    technical:
      'Trojanized d3dcompiler_47.dll mapped at 0x7FF8A1000000 appends FE ED FA CE + 312 KB high-entropy RC4 ciphertext.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Two unbacked MEM_PRIVATE RWX regions host the loader and ICONICSTEALER',
    story:
      'Beside that plate float two unmarked glass slabs in private memory running active machinery without any factory file stamp.',
    technical:
      '0x000001C948200000 (loader) and 0x000001C948280000 (ICONICSTEALER / Gopuram) are MEM_PRIVATE PAGE_EXECUTE_READWRITE regions.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Memory scanner correlates 0xFEEDFACE + unbacked RWX inside PID 7120',
    story:
      'Comparing the clean plate against the live workbench exposes the hidden compartment and floating workbenches in a single forensic scan.',
    technical:
      'Volatility / PE-sieve / Moneta immediately flag unsigned ffmpeg.dll, trailing 0xFEEDFACE overlay, and unbacked RWX shells in PID 7120.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'CLEAN DLL', transform: 'scale(1.24) translate(115px, -15px)' },
  { id: '0xFEEDFACE', transform: 'scale(1.26) translate(-80px, 15px)' },
  { id: 'RWX SLABS', transform: 'scale(1.28) translate(-100px, -95px)' },
];

export function ThreeCxMemoryDiffClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.cxmem-laser'), { x: 0 });
    tl.set(q('.cxmem-overlay'), { opacity: 0.22, scaleX: 0.72, transformOrigin: 'left center' });
    tl.set(q('.cxmem-slabs'), { opacity: 0.2, y: 14 });
    tl.set(q('.cxmem-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.cxmem-laser'), { x: 240, duration: clipPace.travel, ease: 'power1.inOut' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.cxmem-laser'), { x: 560, duration: 0.65, ease: 'power2.inOut' }, 'b1');
    tl.to(q('.cxmem-overlay'), { opacity: 1, scaleX: 1, duration: clipPace.teach, ease: 'back.out(1.4)' }, 'b1+=0.12');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.cxmem-laser'), { x: 820, duration: 0.65, ease: 'power2.inOut' }, 'b2');
    tl.to(q('.cxmem-slabs'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'back.out(1.4)' }, 'b2+=0.15');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.cxmem-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-threecx-memory"
      stageLabel="MEMORY FORENSICS"
      mitreId="T1574.002 / T1140"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Memory forensics diff comparing clean Microsoft d3dcompiler_47.dll against trojanized 0x7FF8A1000000 with 0xFEEDFACE overlay and unbacked MEM_PRIVATE RWX regions at 0x000001C948200000 and 0x000001C948280000"
      >
        <defs>
          <linearGradient id="cxmem-steel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="cxmem-amber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#dc2626" />
          </linearGradient>
          <linearGradient id="cxmem-beam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fb7185" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#fb7185" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="cxmem" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          VIRTUAL MEMORY FORENSICS · CLEAN BASELINE VS. TROJANIZED PID 7120
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          3CXDesktopApp.exe · 3 Memory Artifacts
        </text>

        {/* Overhead Forensic Scanner Rail */}
        <rect x="44" y="58" width="1112" height="14" rx="5" fill="#334155" stroke="#64748b" />
        <g transform="translate(170, 64)">
          <g className="cxmem-laser">
            <rect x="-18" y="-10" width="36" height="18" rx="4" fill="#ef4444" stroke="#fecaca" strokeWidth="1.5" />
            <rect x="-3" y="8" width="6" height="404" fill="url(#cxmem-beam)" />
          </g>
        </g>

        {/* Left: Clean Microsoft Baseline */}
        <rect x="44" y="92" width="460" height="384" rx="16" fill="url(#cxmem-steel)" stroke="#22c55e" strokeWidth="2.4" />
        <rect x="62" y="104" width="424" height="34" rx="6" fill="#052e16" stroke="#22c55e" strokeWidth="1.2" />
        <text x="274" y="126" textAnchor="middle" fill="#86efac" fontSize="12.5" fontWeight="700" fontFamily={FONT}>
          CLEAN BASELINE · MICROSOFT SIGNED
        </text>

        <rect x="70" y="156" width="408" height="72" rx="10" fill="#090f1a" stroke="#22c55e" />
        <text x="274" y="186" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700" fontFamily={FONT}>
          PE Header + Authenticode Cert
        </text>
        <text x="274" y="210" textAnchor="middle" fill="#86efac" fontSize="10.8" fontFamily={FONT}>
          Verified: Microsoft Windows d3dcompiler_47.dll
        </text>

        <rect x="70" y="244" width="408" height="100" rx="10" fill="#090f1a" stroke="#38bdf8" />
        <text x="274" y="276" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700" fontFamily={FONT}>
          .text (RX) · .rdata (R) · .data (RW)
        </text>
        <text x="274" y="302" textAnchor="middle" fill="#cbd5e1" fontSize="10.8" fontFamily={FONT}>
          File-Backed MEM_IMAGE Only
        </text>
        <text x="274" y="328" textAnchor="middle" fill="#86efac" fontSize="10.5" fontFamily={FONT}>
          Clean EOF · 0 Trailing Overlay Bytes
        </text>

        <rect x="70" y="362" width="408" height="90" rx="10" fill="#052e16" stroke="#16a34a" strokeDasharray="6 4" />
        <text x="274" y="398" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="700" fontFamily={FONT}>
          NO UNBACKED RWX SHELLCODE
        </text>
        <text x="274" y="424" textAnchor="middle" fill="#bbf7d0" fontSize="10.5" fontFamily={FONT}>
          All executable pages map to signed DLLs on disk
        </text>

        {/* Right: Trojanized PID 7120 Live Memory Diff */}
        <rect x="546" y="92" width="610" height="384" rx="16" fill="url(#cxmem-steel)" stroke="#ef4444" strokeWidth="2.4" />
        <rect x="564" y="104" width="574" height="34" rx="6" fill="#450a0a" stroke="#ef4444" strokeWidth="1.2" />
        <text x="851" y="126" textAnchor="middle" fill="#fecaca" fontSize="12.5" fontWeight="700" fontFamily={FONT}>
          COMPROMISED PID 7120 · LIVE MEMORY DIFF
        </text>

        <g transform="translate(574, 156)">
          <g className="cxmem-overlay">
            <rect x="0" y="0" width="554" height="122" rx="10" fill="#450a0a" stroke="url(#cxmem-amber)" strokeWidth="2.4" />
            <rect x="0" y="0" width="554" height="28" rx="6" fill="url(#cxmem-amber)" />
            <text x="277" y="19" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily={FONT}>
              0x7FF8A1000000 · d3dcompiler_47.dll (TAMPERED OVERLAY)
            </text>
            <text x="277" y="60" textAnchor="middle" fill="#fef08a" fontSize="12.5" fontWeight="800" fontFamily={FONT}>
              FE ED FA CE (0xFEEDFACE) + 312 KB RC4 Overlay
            </text>
            <text x="277" y="92" textAnchor="middle" fill="#fca5a5" fontSize="10.8" fontFamily={FONT}>
              Signature broken · Paired with unsigned ffmpeg.dll sideload
            </text>
          </g>
        </g>

        <g transform="translate(574, 296)">
          <g className="cxmem-slabs">
            <rect x="0" y="0" width="268" height="156" rx="10" fill="#450a0a" stroke="#ef4444" strokeWidth="2.2" />
            <text x="134" y="32" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
              0x000001C948200000
            </text>
            <text x="134" y="60" textAnchor="middle" fill="#f87171" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              MEM_PRIVATE · RWX (0x40)
            </text>
            <text x="134" y="92" textAnchor="middle" fill="#e2e8f0" fontSize="10.8" fontFamily={FONT}>
              RC4-Decrypted Stage-1 Loader
            </text>
            <text x="134" y="122" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
              GitHub .ico Dead-Drop Resolver
            </text>

            <rect x="286" y="0" width="268" height="156" rx="10" fill="#3b0764" stroke="#c084fc" strokeWidth="2.2" />
            <text x="420" y="32" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
              0x000001C948280000
            </text>
            <text x="420" y="60" textAnchor="middle" fill="#e9d5ff" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              MEM_PRIVATE · RWX (0x40)
            </text>
            <text x="420" y="92" textAnchor="middle" fill="#f5d0fe" fontSize="10.8" fontFamily={FONT}>
              ICONICSTEALER / Gopuram
            </text>
            <text x="420" y="122" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              Browser Login Data + Stage-2 C2
            </text>
          </g>
        </g>

        {/* Bottom Forensic Verdict Bar */}
        <g transform="translate(88, 506)">
          <g className="cxmem-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#2e1065" stroke="#a855f7" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#581c87" stroke="#e9d5ff" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#f5d0fe" fontSize="12" fontWeight="700" fontFamily={FONT}>
              PE-SIEVE
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              PID 7120
            </text>
            <text x="194" y="40" fill="#f5d0fe" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              FORENSIC TRIAD: Unsigned ffmpeg.dll + 0xFEEDFACE Overlay + Dual Unbacked RWX Allocations
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              PE-sieve / Moneta / EDR memory scanners catch all three anomalies inside PID 7120 despite the signed outer MSI
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
