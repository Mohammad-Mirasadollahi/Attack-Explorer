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
    title: 'Left baseline: clean Microsoft d3dcompiler_47.dll ends cleanly at PE EOF with 0 unbacked RWX',
    story:
      'On the left forensic plinth sits an authentic crystal prism whose base ends cleanly with zero hidden compartment and zero floating cores.',
    technical:
      'Clean Microsoft-signed d3dcompiler_47.dll contains only file-backed MEM_IMAGE sections (.text, .rdata, .data) with 0 trailing overlay bytes.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Right artifact #1: trojanized 0x7FF8A1000000 appends FE ED FA CE + 312 KB RC4 overlay',
    story:
      'Sweeping right, the forensic laser flags a glowing amber wax block bolted directly beneath the oversized crystal prism.',
    technical:
      'Trojanized d3dcompiler_47.dll at 0x7FF8A1000000 (4.4 MB, R-X) appends 4-byte sentinel 0xFEEDFACE followed by 312 KB RC4 ciphertext (91 4A C7 2B...).',
  },
  {
    id: 2,
    tag: '03',
    title: 'Right artifacts #2 & #3: dual unbacked MEM_PRIVATE RWX regions host loader & ICONICSTEALER',
    story:
      'Beside the tampered prism float two unattached crimson cores hovering in private memory with zero disk pedestal underneath.',
    technical:
      '0x000001C948200000 (312 KB, 48 83 EC 28...) hosts SmoothOperator loader; 0x000001C948280000 (228 KB, 4D 5A 90 00...) hosts ICONICSTEALER / Gopuram.',
  },
  {
    id: 3,
    tag: '04',
    title: 'PE-sieve, Moneta & Volatility malfind flag the full forensic triad inside PID 7120',
    story:
      'Comparing clean stock against live memory exposes the hidden amber block and hovering cores instantly, even when the outer phone seal is real.',
    technical:
      'Correlating unsigned ffmpeg.dll + 0xFEEDFACE overlay + dual unbacked MEM_PRIVATE PAGE_EXECUTE_READWRITE regions proves compromise of PID 7120.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'CLEAN EOF', transform: 'scale(1.24) translate(115px, -12px)' },
  { id: '0xFEEDFACE', transform: 'scale(1.28) translate(-85px, 16px)' },
  { id: 'DUAL RWX', transform: 'scale(1.28) translate(-95px, -92px)' },
];

export function ThreeCxMemoryDiffClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.cxmem-laser'), { x: 0 });
    tl.set(q('.cxmem-overlay'), { opacity: 0.22, scaleX: 0.78, transformOrigin: 'left center' });
    tl.set(q('.cxmem-rwx-1'), { opacity: 0.18, y: 16 });
    tl.set(q('.cxmem-rwx-2'), { opacity: 0.18, y: 16 });
    tl.set(q('.cxmem-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.cxmem-laser'), { x: 185, duration: clipPace.travel, ease: 'power1.inOut' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.cxmem-laser'), { x: 640, duration: 0.75, ease: 'power2.inOut' }, 'b1');
    tl.to(q('.cxmem-overlay'), { opacity: 1, scaleX: 1, duration: clipPace.teach, ease: 'back.out(1.4)' }, 'b1+=0.18');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.cxmem-laser'), { x: 890, duration: 0.75, ease: 'power2.inOut' }, 'b2');
    tl.to(q('.cxmem-rwx-1'), { opacity: 1, y: 0, duration: 1.1, ease: 'back.out(1.4)' }, 'b2+=0.12');
    tl.to(q('.cxmem-rwx-2'), { opacity: 1, y: 0, duration: 1.1, ease: 'back.out(1.4)' }, 'b2+=0.42');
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
        aria-label="Virtual address space forensic comparison of clean Microsoft d3dcompiler_47.dll against compromised PID 7120 showing 0x7FF8A1000000 0xFEEDFACE overlay and dual unbacked MEM_PRIVATE RWX allocations at 0x000001C948200000 and 0x000001C948280000"
      >
        <defs>
          <linearGradient id="cxmem-panel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#172336" />
            <stop offset="100%" stopColor="#09101c" />
          </linearGradient>
          <linearGradient id="cxmem-amber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#dc2626" />
          </linearGradient>
          <linearGradient id="cxmem-beam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fb7185" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#fb7185" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="cxmem" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          VIRTUAL ADDRESS SPACE (VAD) MICROSCOPE · CLEAN MICROSOFT BASELINE VS. COMPROMISED PID 7120
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          3CXDesktopApp.exe · 3 Live Memory Artifacts
        </text>

        {/* OVERHEAD FORENSIC LASER SCAN RAIL */}
        <rect x="36" y="54" width="1128" height="14" rx="5" fill="#334155" stroke="#64748b" />
        <g transform="translate(110, 61)">
          <g className="cxmem-laser">
            <rect x="-20" y="-11" width="40" height="20" rx="5" fill="#ef4444" stroke="#fecaca" strokeWidth="1.6" />
            <rect x="-3" y="9" width="6" height="422" fill="url(#cxmem-beam)" />
          </g>
        </g>

        {/* LEFT COLUMN: CLEAN MICROSOFT BASELINE */}
        <g transform="translate(36, 86)">
          <rect x="0" y="0" width="442" height="412" rx="14" fill="url(#cxmem-panel)" stroke="#22c55e" strokeWidth="2.4" />
          <rect x="0" y="0" width="442" height="34" rx="12" fill="#052e16" />
          <text x="221" y="22" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="800" fontFamily={FONT}>
            CLEAN HOST BASELINE · MICROSOFT SIGNED
          </text>

          {/* Proportional Clean PE Bar */}
          <rect x="20" y="52" width="402" height="118" rx="10" fill="#09101c" stroke="#22c55e" strokeWidth="1.8" />
          <text x="34" y="76" fill="#f8fafc" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
            d3dcompiler_47.dll (MEM_IMAGE · R-X)
          </text>
          <rect x="34" y="88" width="96" height="32" rx="4" fill="#0f172a" stroke="#64748b" />
          <text x="82" y="108" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontWeight="700" fontFamily={FONT}>
            PE HDR
          </text>
          <rect x="134" y="88" width="136" height="32" rx="4" fill="#082f49" stroke="#38bdf8" />
          <text x="202" y="108" textAnchor="middle" fill="#7dd3fc" fontSize="9.8" fontWeight="700" fontFamily={FONT}>
            .text (Direct3D)
          </text>
          <rect x="274" y="88" width="108" height="32" rx="4" fill="#0f172a" stroke="#64748b" />
          <text x="328" y="108" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontWeight="700" fontFamily={FONT}>
            .rdata/.data
          </text>
          <line x1="392" y1="84" x2="392" y2="124" stroke="#22c55e" strokeWidth="3.5" />
          <text x="34" y="152" fill="#86efac" fontSize="10.4" fontWeight="800" fontFamily={FONT}>
            CLEAN PE EOF · 0 TRAILING OVERLAY BYTES ✓
          </text>

          {/* Signed Neighbor DLL Invariant */}
          <rect x="20" y="186" width="402" height="80" rx="10" fill="#09101c" stroke="#38bdf8" strokeWidth="1.6" />
          <text x="34" y="212" fill="#7dd3fc" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
            CO-LOCATED MODULES: ALL SIGNED
          </text>
          <text className="clip-label" x="34" y="236" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
            ffmpeg.dll Authenticode Valid · No Search-Order Hijack
          </text>
          <text className="clip-label" x="34" y="256" fill="#86efac" fontSize="9.8" fontFamily={FONT}>
            Every RX page maps 1:1 to verified binary on disk
          </text>

          {/* Empty Private RWX Slot Invariant */}
          <rect x="20" y="282" width="402" height="110" rx="10" fill="#052e16" stroke="#16a34a" strokeWidth="1.8" strokeDasharray="6 4" />
          <text x="221" y="320" textAnchor="middle" fill="#86efac" fontSize="12.5" fontWeight="800" fontFamily={FONT}>
            MEM_PRIVATE RWX REGIONS: 0
          </text>
          <text x="221" y="348" textAnchor="middle" fill="#bbf7d0" fontSize="10.5" fontFamily={FONT}>
            Zero unbacked executable pages in VAD tree
          </text>
          <text className="clip-label" x="221" y="372" textAnchor="middle" fill="#6ee7b7" fontSize="9.8" fontFamily={FONT}>
            Zero floating shellcode or reflective PE payloads
          </text>
        </g>

        {/* RIGHT COLUMN: COMPROMISED PID 7120 WITH ALL 3 EXACT ARTIFACTS + HEX DUMPS */}
        <g transform="translate(502, 86)">
          <rect x="0" y="0" width="662" height="412" rx="14" fill="url(#cxmem-panel)" stroke="#ef4444" strokeWidth="2.4" />
          <rect x="0" y="0" width="662" height="34" rx="12" fill="#450a0a" />
          <text x="331" y="22" textAnchor="middle" fill="#fecaca" fontSize="12" fontWeight="800" fontFamily={FONT}>
            COMPROMISED 3CXDesktopApp.exe (PID 7120) · LIVE VAD DIFF
          </text>

          {/* Artifact #1: 0x7FF8A1000000 Tampered d3dcompiler_47.dll + 0xFEEDFACE Overlay */}
          <g transform="translate(18, 50)">
            <g className="cxmem-overlay">
              <rect x="0" y="0" width="626" height="132" rx="10" fill="#450a0a" stroke="url(#cxmem-amber)" strokeWidth="2.4" />
              <rect x="0" y="0" width="626" height="28" rx="8" fill="url(#cxmem-amber)" />
              <text x="14" y="19" fill="#090f1a" fontSize="11" fontWeight="900" fontFamily={FONT}>
                #1 · 0x7FF8A1000000 · d3dcompiler_47.dll (4.4 MB · R-X · BROKEN SIG)
              </text>
              <rect x="14" y="38" width="174" height="44" rx="5" fill="#0f172a" stroke="#64748b" />
              <text x="101" y="64" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="700" fontFamily={FONT}>
                Normal PE (.text/.data)
              </text>
              <rect x="194" y="38" width="136" height="44" rx="5" fill="#f59e0b" stroke="#fef08a" strokeWidth="2" />
              <text x="262" y="58" textAnchor="middle" fill="#090f1a" fontSize="11.5" fontWeight="900" fontFamily={FONT}>
                FE ED FA CE
              </text>
              <text x="262" y="75" textAnchor="middle" fill="#451a03" fontSize="9.2" fontWeight="800" fontFamily={FONT}>
                0xFEEDFACE
              </text>
              <rect x="336" y="38" width="276" height="44" rx="5" fill="#7f1d1d" stroke="#ef4444" strokeWidth="1.6" />
              <text x="474" y="57" textAnchor="middle" fill="#fecaca" fontSize="10.4" fontWeight="800" fontFamily={FONT}>
                312 KB RC4 CIPHERTEXT OVERLAY
              </text>
              <text x="474" y="74" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontFamily={FONT}>
                91 4A C7 2B 8E 03 F1 6D 44 19 ...
              </text>
              <text className="clip-label" x="14" y="106" fill="#fca5a5" fontSize="10" fontFamily={FONT}>
                Loaded via unsigned neighbor ffmpeg.dll!av_buffer_create · Decrypted using key &quot;3jB(2bsG#@c7&quot;
              </text>
              <text className="clip-label" x="14" y="122" fill="#fde68a" fontSize="9.6" fontFamily={FONT}>
                Authenticode catalog verification fails due to appended 312 KB high-entropy trailer
              </text>
            </g>
          </g>

          {/* Artifact #2 & #3: Dual Floating Unbacked MEM_PRIVATE RWX Allocations */}
          <g className="cutaway-guts">
            <g transform="translate(18, 200)">
              <g className="cxmem-rwx-1">
                <rect x="0" y="0" width="304" height="194" rx="10" fill="#082f49" stroke="#38bdf8" strokeWidth="2.2" />
                <rect x="0" y="0" width="304" height="28" rx="8" fill="#0c4a6e" />
                <text x="152" y="19" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="800" fontFamily={FONT}>
                  #2 · 0x000001C948200000 (312 KB)
                </text>
                <text x="16" y="54" fill="#f87171" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
                  MEM_PRIVATE · RWX (0x40)
                </text>
                <text x="16" y="76" fill="#fde68a" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
                  SmoothOperator Stage-1 Loader
                </text>
                <rect x="14" y="90" width="276" height="44" rx="6" fill="#09101c" stroke="#38bdf8" />
                <text x="152" y="108" textAnchor="middle" fill="#86efac" fontSize="10" fontWeight="700" fontFamily={FONT}>
                  48 83 EC 28 48 8D 0D ...
                </text>
                <text x="152" y="126" textAnchor="middle" fill="#94a3b8" fontSize="9.2" fontFamily={FONT}>
                  Decrypted x64 Shellcode Prologue
                </text>
                <text x="16" y="158" fill="#fca5a5" fontSize="9.8" fontWeight="700" fontFamily={FONT}>
                  DISK BACKING: NONE (UNBACKED)
                </text>
                <text className="clip-label" x="16" y="178" fill="#cbd5e1" fontSize="9.4" fontFamily={FONT}>
                  Fetches GitHub icon12.ico C2 dead-drop
                </text>
              </g>
            </g>

            <g transform="translate(340, 200)">
              <g className="cxmem-rwx-2">
                <rect x="0" y="0" width="304" height="194" rx="10" fill="#3b0764" stroke="#f43f5e" strokeWidth="2.2" />
                <rect x="0" y="0" width="304" height="28" rx="8" fill="#9f1239" />
                <text x="152" y="19" textAnchor="middle" fill="#fef08a" fontSize="11" fontWeight="800" fontFamily={FONT}>
                  #3 · 0x000001C948280000 (228 KB)
                </text>
                <text x="16" y="54" fill="#f87171" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
                  MEM_PRIVATE · RWX (0x40)
                </text>
                <text x="16" y="76" fill="#f5d0fe" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
                  ICONICSTEALER &amp; Selective Gopuram
                </text>
                <rect x="14" y="90" width="276" height="44" rx="6" fill="#09101c" stroke="#f43f5e" />
                <text x="152" y="108" textAnchor="middle" fill="#fef08a" fontSize="10" fontWeight="700" fontFamily={FONT}>
                  4D 5A 90 00 03 00 00 00 ...
                </text>
                <text x="152" y="126" textAnchor="middle" fill="#fca5a5" fontSize="9.2" fontFamily={FONT}>
                  Reflectively Mapped Stage-2 MZ PE
                </text>
                <text x="16" y="158" fill="#fca5a5" fontSize="9.8" fontWeight="700" fontFamily={FONT}>
                  DISK BACKING: NONE (UNBACKED)
                </text>
                <text className="clip-label" x="16" y="178" fill="#e9d5ff" fontSize="9.4" fontFamily={FONT}>
                  Siphons Chrome/Edge Login Data + C2
                </text>
              </g>
            </g>
          </g>
        </g>

        {/* BOTTOM FORENSIC VERDICT BAR */}
        <g transform="translate(36, 518)">
          <g className="cxmem-bar">
            <rect x="0" y="0" width="1128" height="90" rx="12" fill="#2e1065" stroke="#a855f7" strokeWidth="2.2" />
            <rect x="16" y="16" width="176" height="58" rx="8" fill="#581c87" stroke="#e9d5ff" strokeWidth="1.5" />
            <text x="104" y="42" textAnchor="middle" fill="#f5d0fe" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
              PE-SIEVE / MONETA
            </text>
            <text x="104" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              PID 7120 VAD
            </text>
            <text x="212" y="38" fill="#f5d0fe" fontSize="13" fontWeight="800" fontFamily={FONT}>
              FORENSIC TRIAD: Unsigned ffmpeg.dll + 0xFEEDFACE Overlay + Dual Unbacked RWX Regions
            </text>
            <text className="log-line" x="212" y="66" fill="#fde68a" fontSize="10.8" fontFamily={FONT}>
              Volatility malfind / PE-sieve: 0x7FF8A1000000 (Overlay) + 0x1C948200000 (RWX) + 0x1C948280000 (RWX MZ)
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
