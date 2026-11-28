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
    title: 'On the surface, clean and backdoored Orion DLLs share identical certificates and metadata',
    story: 'Side by side under normal light, both bronze printing plates look indistinguishable.',
    technical: 'Both assemblies carry valid SolarWinds Authenticode signatures, matching namespaces, and clean PDB links.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Disassembling MSIL reveals an extra background thread hook inside RefreshInternal()',
    story: 'Under an X-ray bench lamp, an unauthorized hidden gear assembly glows inside the right plate.',
    technical: 'IL diff flags a single added call to OrionImprovementBusinessLayer.Initialize() spawning the SUNBURST thread.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Static string & FNV-1a hash tables expose the 4,000-line backdoor and AV/EDR blocklist',
    story: 'Magnifying the hidden gears shows dozens of security-tool watchdogs engraved on an exclusion dial.',
    technical: 'SUNBURST hashes running process/service/driver names with FNV-1a+XOR to stay dormant on security-monitored hosts.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Reproducible MSIL diffing and YARA rules catch supply-chain implants before rollout',
    story: 'Automated plate-to-blueprint inspection stops trojanized releases at the factory door.',
    technical: 'Match ilspy/dnSpy AST diffs and YARA SUNBURST signatures against known-good Git builds.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'CLEAN IL', transform: 'scale(1.24) translate(100px, -20px)' },
  { id: 'SUNBURST IL', transform: 'scale(1.24) translate(-100px, -20px)' },
  { id: 'YARA DIFF', transform: 'scale(1.24) translate(-40px, -110px)' },
];

export function SunburstMemoryIlDiffClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.sunbm-scan'), { x: -240, opacity: 0.7 });
    tl.set(q('.sunbm-hook'), { opacity: 0.2, scale: 0.96, transformOrigin: '240px 44px' });
    tl.set(q('.sunbm-hash'), { opacity: 0.2, y: 12 });
    tl.set(q('.sunbm-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.sunbm-scan'), { x: 0, duration: clipPace.travel, ease: 'power2.inOut' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.sunbm-scan'), { x: 240, duration: clipPace.travel, ease: 'power2.inOut' }, 'b1');
    tl.to(q('.sunbm-hook'), { opacity: 1, scale: 1, duration: clipPace.teach, ease: 'back.out(1.4)' }, 'b1+=0.2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.sunbm-hash'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.sunbm-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-sunburst-memory"
      stageLabel="MEMORY FORENSICS"
      mitreId="T1195.002"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="MSIL binary diff comparing clean SolarWinds.Orion.Core.BusinessLayer.dll against SUNBURST trojanized build"
      >
        <defs>
          <linearGradient id="sunbm-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="sunbm" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          .NET MSIL FORENSIC DIFF · CLEAN BUILD VS. SUNBURST TROJANIZED DLL
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          ILSPY AST DIFF · FNV-1A TABLE
        </text>

        {/* Left Panel: Clean Assembly */}
        <rect x="48" y="96" width="516" height="378" rx="16" fill="url(#sunbm-slate)" stroke="#22c55e" strokeWidth="2.4" />
        <rect x="66" y="110" width="480" height="34" rx="6" fill="#052e16" stroke="#22c55e" strokeWidth="1.2" />
        <text x="306" y="132" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="700" fontFamily={FONT}>
          CLEAN GIT BUILD · InventoryManager.RefreshInternal()
        </text>

        <rect x="68" y="164" width="476" height="148" rx="10" fill="#090f1a" stroke="#334155" strokeWidth="1.6" />
        <text x="86" y="194" fill="#94a3b8" fontSize="11" fontFamily={FONT}>
          IL_0000: ldarg.0
        </text>
        <text x="86" y="220" fill="#86efac" fontSize="11" fontFamily={FONT}>
          IL_0001: call instance void Base::Refresh()
        </text>
        <text x="86" y="246" fill="#94a3b8" fontSize="11" fontFamily={FONT}>
          IL_0006: ldc.i4.1
        </text>
        <text x="86" y="272" fill="#94a3b8" fontSize="11" fontFamily={FONT}>
          IL_0007: stfld bool isRefreshed
        </text>
        <text x="86" y="298" fill="#86efac" fontSize="11" fontFamily={FONT}>
          IL_000C: ret  // Zero background threads spawned
        </text>

        <rect x="68" y="330" width="476" height="124" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.4" />
        <text x="306" y="362" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          VERIFIED BASELINE CHARACTERISTICS
        </text>
        <text x="306" y="390" textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontFamily={FONT}>
          Authenticode: Valid · Size: 984 KB
        </text>
        <text x="306" y="416" textAnchor="middle" fill="#cbd5e1" fontSize="10.5" fontFamily={FONT}>
          No OrionImprovementBusinessLayer class present
        </text>

        {/* Right Panel: Trojanized Assembly */}
        <rect x="636" y="96" width="516" height="378" rx="16" fill="url(#sunbm-slate)" stroke="#f43f5e" strokeWidth="2.4" />
        <rect x="654" y="110" width="480" height="34" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
        <text x="894" y="132" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily={FONT}>
          SHIPPED DLL · +SUNBURST MSIL IMPLANT
        </text>

        <rect x="656" y="164" width="476" height="148" rx="10" fill="#090f1a" stroke="#e11d48" strokeWidth="1.8" />
        <text x="674" y="194" fill="#94a3b8" fontSize="11" fontFamily={FONT}>
          IL_0000: ldarg.0
        </text>
        <text x="674" y="220" fill="#cbd5e1" fontSize="11" fontFamily={FONT}>
          IL_0001: call instance void Base::Refresh()
        </text>

        <g transform="translate(664, 232)">
          <g className="sunbm-hook">
            <rect x="0" y="0" width="460" height="68" rx="8" fill="#450a0a" stroke="#fb7185" strokeWidth="2" />
            <text x="14" y="26" fill="#fef08a" fontSize="11" fontWeight="700" fontFamily={FONT}>
              + IL_0006: newobj ThreadStart(Initialize)
            </text>
            <text x="14" y="50" fill="#fda4af" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              + call OrionImprovementBusinessLayer::Initialize()
            </text>
          </g>
        </g>

        <g transform="translate(656, 330)">
          <g className="sunbm-hash">
            <rect x="0" y="0" width="476" height="124" rx="10" fill="#180710" stroke="#f59e0b" strokeWidth="1.8" />
            <text x="238" y="30" textAnchor="middle" fill="#fde68a" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              EMBEDDED FNV-1A + XOR BLOCKLIST
            </text>
            <text x="238" y="58" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontFamily={FONT}>
              104 hashed AV/EDR/Forensics process &amp; driver names
            </text>
            <text x="238" y="84" textAnchor="middle" fill="#e2e8f0" fontSize="10.2" fontFamily={FONT}>
              Size delta: +48 KB MSIL · Still validly signed!
            </text>
            <text x="238" y="108" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontFamily={FONT}>
              C2 DGA base domain XOR-compressed in resource blob
            </text>
          </g>
        </g>

        {/* Center Scan Sweep Bar */}
        <g transform="translate(596, 86)">
          <g className="sunbm-scan">
            <rect x="-4" y="0" width="8" height="398" rx="4" fill="#38bdf8" opacity="0.55" />
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="sunbm-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              MSIL DIFF
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              FORENSICS
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              FORENSIC PROOF: Single added call in RefreshInternal() + FNV-1a blocklist uniquely identify SUNBURST
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Compare shipped signed binaries against clean reproducible builds from Git to catch CI-injected implants
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
