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
    title: 'Clean mmc.exe baseline maps only signed SEC_IMAGE pages (0x7FF7A4100000 R-X)',
    story: 'Inside the left glass chamber sits a spotless emerald factory block with zero floating parts.',
    technical: 'Standard signed snap-ins (e.g., services.msc) load zero apds.dll redirects, zero jscript.dll, and zero dynamic CLR.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Compromised mmc.exe holds unbacked MEM_PRIVATE PASTELOADER (0x1E422010000, 256 KB)',
    story: 'In the center chamber hovers the spinning crimson engine assembled midair with no disk trail.',
    technical: 'DotNetToJScript BinaryFormatter hydrates PASTELOADER in unbacked RWX RAM (.NET ETW EID 152 empty file path).',
  },
  {
    id: 2,
    tag: '03',
    title: 'Sacrificial dllhost.exe (PID 7320) holds 312 KB shared RwSection Cobalt Strike shellcode',
    story: 'On the right glows the amber twin locker transferred into the courier booth to outlive the folder.',
    technical: 'NtMapViewOfSection maps FC 48 83 E4 shellcode at 0x21908400000 with CallTrace crossing clr.dll -> UNKNOWN.',
  },
  {
    id: 3,
    tag: '04',
    title: 'PE-Sieve / Moneta + Sysmon EID 7 deliver irrefutable three-way forensic proof',
    story: 'Sweeping the overhead scanner across all three chambers locks in the exact mismatch proof.',
    technical: 'Combining module-load triage (apds+jscript+clr) with unbacked RAM scanning exposes GrimResource end-to-end.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'CLEAN MMC', transform: 'scale(1.24) translate(110px, -12px)' },
  { id: 'UNBACKED CLR', transform: 'scale(1.24) translate(0px, -12px)' },
  { id: 'RWSECTION', transform: 'scale(1.24) translate(-110px, -12px)' },
];

export function GrimMemoryClrDiffClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.gm-col1'), { opacity: 0.35, y: 12 });
    tl.set(q('.gm-col2'), { opacity: 0.25, y: 16 });
    tl.set(q('.gm-col3'), { opacity: 0.25, y: 16 });
    tl.set(q('.gm-scan'), { x: -340, opacity: 0.8 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.gm-col1'), { opacity: 1, y: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b0');

    tl.addLabel('b1', `+=${clipPace.hold}`).call(() => setBeat(1), [], 'b1');
    tl.to(q('.gm-scan'), { x: 0, duration: clipPace.travel, ease: 'power2.inOut' }, 'b1');
    tl.to(q('.gm-col2'), { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 'b1+=0.2');

    tl.addLabel('b2', `+=${clipPace.hold}`).call(() => setBeat(2), [], 'b2');
    tl.to(q('.gm-scan'), { x: 350, duration: clipPace.travel, ease: 'power2.inOut' }, 'b2');
    tl.to(q('.gm-col3'), { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 'b2+=0.2');

    tl.addLabel('b3', `+=${clipPace.hold}`).call(() => setBeat(3), [], 'b3');
    tl.to(q('.gm-scan'), { x: 0, duration: 0.9, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-grim-memory"
      stageLabel="MEMORY FORENSICS · CLEAN MMC vs DYNAMIC CLR & RWSECTION"
      mitreId="T1620 / T1055.002"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="w-full h-full select-none" aria-label="Memory forensics diff comparing clean mmc.exe, unbacked CLR, and dllhost RwSection">
        <FilmBackdrop prefix="gm" />

        <g transform="translate(28, 20)">
          <rect width="1144" height="44" rx="8" fill="#0d182b" stroke="#7e22ce" strokeWidth="1.5" />
          <rect x="0" y="0" width="8" height="44" rx="4" fill="#a855f7" />
          <text x="22" y="27" fill="#f8fafc" fontFamily={FONT} fontSize="13" fontWeight="700">
            THREE-WAY MEMORY DIFF · PE-SIEVE / MONETA + .NET ETW EID 152 (PID 6148 &amp; PID 7320)
          </text>
          <text x="1124" y="27" textAnchor="end" fill="#d8b4fe" fontFamily={FONT} fontSize="12" fontWeight="700">
            UNBACKED CLR + RWSECTION PROOF
          </text>
        </g>

        {/* SWEEPING SCAN LINE */}
        <g transform="translate(600, 86)">
          <g className="gm-scan">
            <rect x="-4" y="0" width="8" height="434" rx="4" fill="#a855f7" opacity="0.45" />
          </g>
        </g>

        {/* PANEL 1: CLEAN MMC */}
        <g transform="translate(36, 92)">
          <g className="gm-col1">
            <rect width="352" height="422" rx="12" fill="#0c1a16" stroke="#10b981" strokeWidth="1.8" />
            <text x="18" y="30" fill="#6ee7b7" fontFamily={FONT} fontSize="12" fontWeight="800">
              1 · CLEAN MMC.EXE BASELINE
            </text>
            <line x1="18" y1="42" x2="334" y2="42" stroke="#1e3a2f" strokeWidth="1" />

            <rect x="18" y="62" width="316" height="122" rx="8" fill="#0f251e" stroke="#059669" strokeWidth="1.2" />
            <text x="30" y="88" fill="#f8fafc" fontFamily={FONT} fontSize="11" fontWeight="700">
              0x00007FF7A4100000 · R-X
            </text>
            <text x="30" y="112" fill="#a7f3d0" fontFamily={FONT} fontSize="10.5">
              Type: SEC_IMAGE (Disk Backed)
            </text>
            <text x="30" y="134" fill="#cbd5e1" fontFamily={FONT} fontSize="10.5">
              Signer: Microsoft Windows
            </text>
            <text x="30" y="158" fill="#34d399" fontFamily={FONT} fontSize="10.5">
              Size: 1,920 KB (Clean Snap-In)
            </text>

            <rect x="18" y="204" width="316" height="194" rx="8" fill="#0b1322" stroke="#1e293b" strokeWidth="1" />
            <text x="30" y="232" fill="#6ee7b7" fontFamily={FONT} fontSize="11" fontWeight="700">
              EXPECTED MODULE PROFILE
            </text>
            <text x="30" y="260" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
              • apds.dll:     ABSENT
            </text>
            <text x="30" y="284" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
              • jscript.dll:  ABSENT
            </text>
            <text x="30" y="308" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
              • clr.dll:      ABSENT
            </text>
            <text x="30" y="332" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
              • ETW 152:      NONE
            </text>
            <text x="30" y="366" fill="#34d399" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              HEX: 4D 5A 90 00 03 00 00 00
            </text>
          </g>
        </g>

        {/* PANEL 2: UNBACKED CLR IN MMC */}
        <g transform="translate(424, 92)">
          <g className="gm-col2">
            <rect width="352" height="422" rx="12" fill="#1e1018" stroke="#f43f5e" strokeWidth="2" />
            <text x="18" y="30" fill="#fda4af" fontFamily={FONT} fontSize="12" fontWeight="800">
              2 · COMPROMISED MMC (PID 6148)
            </text>
            <line x1="18" y1="42" x2="334" y2="42" stroke="#4c1d2e" strokeWidth="1" />

            <rect x="18" y="62" width="316" height="122" rx="8" fill="#2c1220" stroke="#e11d48" strokeWidth="1.5" />
            <text x="30" y="88" fill="#f8fafc" fontFamily={FONT} fontSize="11" fontWeight="700">
              0x000001E422010000 · RWX
            </text>
            <text x="30" y="112" fill="#fda4af" fontFamily={FONT} fontSize="10.5">
              Type: MEM_PRIVATE (Unbacked!)
            </text>
            <text x="30" y="134" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
              Assembly: PASTELOADER (256 KB)
            </text>
            <text x="30" y="158" fill="#fb7185" fontFamily={FONT} fontSize="10.5">
              ETW 152 Path: &lt;EMPTY / RAM ONLY&gt;
            </text>

            <rect x="18" y="204" width="316" height="194" rx="8" fill="#0b1322" stroke="#4c1d2e" strokeWidth="1" />
            <text x="30" y="232" fill="#fda4af" fontFamily={FONT} fontSize="11" fontWeight="700">
              ANOMALOUS MODULE TRIAD
            </text>
            <text x="30" y="260" fill="#fb7185" fontFamily={FONT} fontSize="10.5">
              • apds.dll:     LOADED (XSS)
            </text>
            <text x="30" y="284" fill="#fb7185" fontFamily={FONT} fontSize="10.5">
              • jscript.dll:  LOADED (Script)
            </text>
            <text x="30" y="308" fill="#fb7185" fontFamily={FONT} fontSize="10.5">
              • clr.dll:      LOADED (CLR)
            </text>
            <text x="30" y="332" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
              • BinaryFormatter.Deserialize_2
            </text>
            <text x="30" y="366" fill="#fda4af" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              HEX: 4D 5A 50 41 53 54 45 4C
            </text>
          </g>
        </g>

        {/* PANEL 3: DLLHOST RWSECTION */}
        <g transform="translate(812, 92)">
          <g className="gm-col3">
            <rect width="352" height="422" rx="12" fill="#1d180e" stroke="#f59e0b" strokeWidth="2" />
            <text x="18" y="30" fill="#fde68a" fontFamily={FONT} fontSize="12" fontWeight="800">
              3 · DLLHOST.EXE (PID 7320)
            </text>
            <line x1="18" y1="42" x2="334" y2="42" stroke="#4d3815" strokeWidth="1" />

            <rect x="18" y="62" width="316" height="122" rx="8" fill="#2a200f" stroke="#d97706" strokeWidth="1.5" />
            <text x="30" y="88" fill="#f8fafc" fontFamily={FONT} fontSize="11" fontWeight="700">
              0x0000021908400000 · RWX
            </text>
            <text x="30" y="112" fill="#fde68a" fontFamily={FONT} fontSize="10.5">
              Type: Shared RwSection View
            </text>
            <text x="30" y="134" fill="#fb7185" fontFamily={FONT} fontSize="10.5">
              Implant: Cobalt Strike (312 KB)
            </text>
            <text x="30" y="158" fill="#38bdf8" fontFamily={FONT} fontSize="10.5">
              Mapped by: mmc.exe (EID 10)
            </text>

            <rect x="18" y="204" width="316" height="194" rx="8" fill="#0b1322" stroke="#4d3815" strokeWidth="1" />
            <text x="30" y="232" fill="#fde68a" fontFamily={FONT} fontSize="11" fontWeight="700">
              PE-SIEVE / MONETA FINDINGS
            </text>
            <text x="30" y="260" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
              • Unbacked shellcode entry
            </text>
            <text x="30" y="284" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
              • CallTrace: clr.dll|UNKNOWN
            </text>
            <text x="30" y="308" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
              • Outbound: 198.51.100.84:443
            </text>
            <text x="30" y="332" fill="#34d399" fontFamily={FONT} fontSize="10.5">
              • Action: Dump RAM &amp; Isolate
            </text>
            <text x="30" y="366" fill="#fbbf24" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              HEX: FC 48 83 E4 F0 E8 C8 00
            </text>
          </g>
        </g>

        <g transform="translate(28, 540)">
          <rect width="1144" height="72" rx="10" fill="#0b1322" stroke="#1e293b" strokeWidth="1.5" />
          <text x="20" y="30" fill="#d8b4fe" fontFamily={FONT} fontSize="12" fontWeight="800">
            FORENSIC VERDICT · TRIPLE MEMORY SMOKING GUN ACROSS PID 6148 &amp; PID 7320
          </text>
          <text x="20" y="54" fill="#cbd5e1" fontFamily={FONT} fontSize="11">
            Comparing clean SEC_IMAGE mmc.exe against unbacked PASTELOADER CLR and dllhost.exe RwSection proves fileless compromise.
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
