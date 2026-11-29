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
    title: 'Left baseline BusinessLayer.dll (960 KB @ 0x7FF8D4100000) and right trojanized DLL carry identical gold seals',
    story: 'Both royal-sealed brass plates rest side by side carrying the exact same golden wax crest on their lids.',
    technical: 'Clean 960 KB build executes RefreshInternal() cleanly alongside verified SLSA-3 posture (0x000001A420190000).',
  },
  {
    id: 1,
    tag: '02',
    title: 'Emerald caliper sweep exposes OrionImprovementBusinessLayer.Initialize() at 0x000001A420100000',
    story: 'As the emerald inspection gantry glides right, a glowing crimson gear flares straight out of the tampered plate.',
    technical: 'Trojanized 1,024 KB DLL (0x7FF8D4220000) maps 128 KB R-X MSIL: 4F 72 69 6F 6E... OrionImprovement + FNV-1a blocklist.',
  },
  {
    id: 2,
    tag: '03',
    title: 'On selected targets, TEARDROP maps an unbacked 256 KB RWX Beacon region at 0x000001A420140000',
    story: 'Floating beside the hidden gear sits a memory-only crimson thief decoded directly from a counterfeit picture.',
    technical: 'Unbacked RWX memory holds 54 45 41 52 44 52 4F 50 5F 4D 45 4D 5F 42 43 4E (TEARDROP_MEM_BCN) pivoting to ADFS-01.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Reproducible SLSA-3 build diffs and YARA MSIL byte scans defeat trusted-signature evasion',
    story: 'Checking every engraved tooth beneath the wax seal stops tampered releases before they ever leave the foundry.',
    technical: 'Compare shipped DLLs against SLSA_L3_VERIFIED hashes (0x000001A420190000) and run YARA MSIL + RWX memory hunts.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'CLEAN 960KB', transform: 'scale(1.22) translate(105px, -10px)' },
  { id: 'SUNBURST IL', transform: 'scale(1.22) translate(-105px, -10px)' },
  { id: 'YARA & SLSA', transform: 'scale(1.22) translate(-35px, -115px)' },
];

export function SunburstMemoryIlDiffClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.sunbm-caliper-head'), { x: -290 });
    tl.set(q('.sunbm-clean-box'), { opacity: 0.45 });
    tl.set(q('.sunbm-hook-region'), { opacity: 0.2, scale: 0.96, transformOrigin: '50% 50%' });
    tl.set(q('.sunbm-rwx-region'), { opacity: 0.18, y: 12 });
    tl.set(q('.sunbm-bar'), { opacity: 0.25, y: 12 });

    // Beat 0: Caliper inspects left Clean 960 KB baseline plate
    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.sunbm-clean-box'), { opacity: 1, duration: 0.55, ease: 'power2.out' }, 'b0');
    tl.to(q('.sunbm-caliper-head'), { x: 0, duration: clipPace.travel, ease: 'power2.inOut' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    // Beat 1: Caliper sweeps right -> exposes 0x000001A420100000 OrionImprovementBusinessLayer MSIL hook
    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.sunbm-caliper-head'), { x: 290, duration: clipPace.travel, ease: 'power2.inOut' }, 'b1');
    tl.to(q('.sunbm-hook-region'), { opacity: 1, scale: 1, duration: clipPace.teach * 0.8, ease: 'back.out(1.4)' }, 'b1+=0.25');
    tl.to({}, { duration: clipPace.hold });

    // Beat 2: Unbacked 256 KB RWX TEARDROP Beacon region lights up at 0x000001A420140000
    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.sunbm-rwx-region'), { opacity: 1, y: 0, duration: clipPace.teach * 0.85, ease: 'back.out(1.4)' }, 'b2');
    tl.to({}, { duration: clipPace.hold });

    // Beat 3: YARA + SLSA-3 verdict bar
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
        aria-label="Virtual memory and MSIL bytecode comparison between clean 960 KB BusinessLayer.dll at 0x7FF8D4100000 and trojanized 1024 KB SUNBURST DLL with OrionImprovementBusinessLayer and TEARDROP RWX Beacon"
      >
        <defs>
          <linearGradient id="sunbm-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#09101d" />
          </linearGradient>
          <linearGradient id="sunbm-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="55%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#854d0e" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="sunbm" />

        {/* Header */}
        <text x="32" y="32" fill="#94a3b8" fontSize="12" fontWeight="700" fontFamily={FONT} letterSpacing="0.08em">
          VIRTUAL MEMORY &amp; .NET MSIL DIFF · CLEAN 960 KB VS. TROJANIZED 1,024 KB
        </text>
        <text x="1168" y="32" textAnchor="end" fill="#34d399" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          BUSINESSLAYERHOST.EXE (PID 4120)
        </text>

        {/* OVERHEAD EMERALD VERIFICATION CALIPER RAIL (y=50..96) */}
        <rect x="44" y="54" width="1112" height="14" rx="7" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
        <g transform="translate(600, 48)">
          <g className="sunbm-caliper-head">
            <rect x="-86" y="0" width="172" height="28" rx="6" fill="#059669" stroke="#6ee7b7" strokeWidth="2" />
            <text x="0" y="18" textAnchor="middle" fill="#ecfdf5" fontSize="10.2" fontWeight="800" fontFamily={FONT}>
              EMERALD CALIPER SCAN
            </text>
            <rect x="-4" y="28" width="8" height="416" fill="#34d399" opacity="0.34" />
          </g>
        </g>

        {/* LEFT BENCH: CLEAN BASELINE PLATE (960 KB · 0x7FF8D4100000) */}
        <g transform="translate(36, 98)">
          <g className="sunbm-clean-box">
            <rect x="0" y="0" width="532" height="388" rx="16" fill="url(#sunbm-slate)" stroke="#22c55e" strokeWidth="2.4" />
            <rect x="16" y="14" width="388" height="32" rx="6" fill="#052e16" stroke="#22c55e" strokeWidth="1.2" />
            <text x="210" y="35" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              CLEAN BASELINE · 960 KB · 0x7FF8D4100000
            </text>
            {/* Matching Valid Gold Seal Badge */}
            <rect x="414" y="14" width="102" height="32" rx="6" fill="url(#sunbm-gold)" stroke="#fef9c3" strokeWidth="1.4" />
            <text x="465" y="34" textAnchor="middle" fill="#1c1917" fontSize="10" fontWeight="800" fontFamily={FONT}>
              VALID SEAL
            </text>

            {/* Clean MSIL Disassembly Block */}
            <rect x="18" y="60" width="496" height="148" rx="10" fill="#090f1a" stroke="#334155" strokeWidth="1.6" />
            <text x="34" y="84" fill="#86efac" fontSize="11" fontWeight="700" fontFamily={FONT}>
              InventoryManager.RefreshInternal() · CLEAN MSIL
            </text>
            <text x="34" y="110" fill="#94a3b8" fontSize="10.6" fontFamily={FONT}>
              IL_0000: ldarg.0
            </text>
            <text x="34" y="134" fill="#cbd5e1" fontSize="10.6" fontFamily={FONT}>
              IL_0001: call instance void Base::Refresh()
            </text>
            <text x="34" y="158" fill="#94a3b8" fontSize="10.6" fontFamily={FONT}>
              IL_0006: ldc.i4.1  |  stfld bool isRefreshed
            </text>
            <text x="34" y="184" fill="#86efac" fontSize="10.6" fontWeight="700" fontFamily={FONT}>
              IL_000C: ret  // Zero background threads · No extra gear
            </text>

            {/* Clean Verified SLSA-3 Posture Memory Region (0x000001A420190000) */}
            <rect x="18" y="224" width="496" height="146" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
            <text x="34" y="250" fill="#bbf7d0" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
              0x000001A420190000 · R-- · 32 KB · CLEAN
            </text>
            <text x="34" y="274" fill="#e2e8f0" fontSize="10.2" fontFamily={FONT}>
              Reproducible SLSA-3 Build &amp; HSM SAML Verification Posture
            </text>
            <rect x="34" y="290" width="464" height="34" rx="6" fill="#09101d" stroke="#10b981" />
            <text x="266" y="311" textAnchor="middle" fill="#86efac" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
              53 4C 53 41 5F 4C 33 5F 56 45 52 49 46 49 45 44  SLSA_L3_VERIFIED
            </text>
            <text x="34" y="352" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
              Matches verified Git commit · Zero unbacked RWX memory pages
            </text>
          </g>
        </g>

        {/* RIGHT BENCH: TROJANIZED SIGNED PLATE (1,024 KB · 0x7FF8D4220000) + TEARDROP RWX */}
        <rect x="632" y="98" width="532" height="388" rx="16" fill="url(#sunbm-slate)" stroke="#f43f5e" strokeWidth="2.4" />
        <rect x="648" y="112" width="388" height="32" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
        <text x="842" y="133" textAnchor="middle" fill="#fda4af" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          TROJANIZED DLL · 1,024 KB · 0x7FF8D4220000
        </text>
        {/* Identical Valid Gold Seal Badge! */}
        <rect x="1046" y="112" width="102" height="32" rx="6" fill="url(#sunbm-gold)" stroke="#fef9c3" strokeWidth="1.4" />
        <text x="1097" y="132" textAnchor="middle" fill="#1c1917" fontSize="10" fontWeight="800" fontFamily={FONT}>
          VALID SEAL
        </text>

        {/* Memory Block 1: 0x000001A420100000 (R-X · 128 KB · SUNBURST MSIL Hook) */}
        <g transform="translate(650, 158)">
          <g className="sunbm-hook-region">
            <rect x="0" y="0" width="496" height="148" rx="10" fill="#2b0711" stroke="#fb7185" strokeWidth="2.2" />
            <text x="16" y="25" fill="#fef08a" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
              0x000001A420100000 · R-X · 128 KB · INJECTED MSIL
            </text>
            <text x="16" y="50" fill="#fda4af" fontSize="10.4" fontWeight="700" fontFamily={FONT}>
              + call OrionImprovementBusinessLayer.Initialize()
            </text>
            <text x="16" y="72" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
              Embeds 12–14d dormancy timer + FNV-1a EDR blocklist (+64 KB delta)
            </text>
            <rect x="16" y="86" width="464" height="34" rx="6" fill="#09101d" stroke="#f43f5e" />
            <text x="248" y="107" textAnchor="middle" fill="#fef08a" fontSize="10" fontWeight="700" fontFamily={FONT}>
              4F 72 69 6F 6E 49 6D 70 72 6F 76 65 6D 65 6E 74  OrionImprovement
            </text>
            <text x="16" y="138" fill="#fde68a" fontSize="9.4" fontFamily={FONT}>
              Hidden crimson gear etched inside validly signed DLL
            </text>
          </g>
        </g>

        {/* Memory Block 2: 0x000001A420140000 (RWX · 256 KB · TEARDROP In-Memory Dropper) */}
        <g transform="translate(650, 322)">
          <g className="sunbm-rwx-region">
            <rect x="0" y="0" width="496" height="146" rx="10" fill="#180710" stroke="#f59e0b" strokeWidth="2.2" />
            <text x="16" y="26" fill="#fde68a" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
              0x000001A420140000 · RWX · 256 KB · SHELLCODE
            </text>
            <text x="16" y="50" fill="#fda4af" fontSize="10.4" fontWeight="700" fontFamily={FONT}>
              TEARDROP In-Memory Dropper · Unbacked Cobalt Strike Beacon
            </text>
            <rect x="16" y="66" width="464" height="34" rx="6" fill="#09101d" stroke="#f59e0b" />
            <text x="248" y="87" textAnchor="middle" fill="#fda4af" fontSize="9.8" fontWeight="700" fontFamily={FONT}>
              54 45 41 52 44 52 4F 50 5F 4D 45 4D 5F 42 43 4E  TEARDROP_MEM_BCN
            </text>
            <text x="16" y="124" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
              Decoded from fake JPG in RAM to pivot to ADFS-01 token-signing key
            </text>
          </g>
        </g>

        {/* BOTTOM YARA + SLSA-3 VERDICT BAR (y=506..604) */}
        <g transform="translate(32, 506)">
          <g className="sunbm-bar">
            <rect x="0" y="0" width="1136" height="96" rx="12" fill="#0f172a" stroke="#10b981" strokeWidth="2.4" />
            <rect x="18" y="18" width="176" height="60" rx="8" fill="#052e16" stroke="#34d399" strokeWidth="1.6" />
            <text x="106" y="43" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="800" fontFamily={FONT}>
              MSIL + RAM DIFF
            </text>
            <text x="106" y="64" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
              SLSA-3 &amp; YARA
            </text>
            <text x="216" y="42" fill="#f8fafc" fontSize="13.2" fontWeight="700" fontFamily={FONT}>
              FORENSIC PROOF: Matching gold seals mask +64 KB OrionImprovement MSIL &amp; 256 KB unbacked RWX TEARDROP
            </text>
            <text x="216" y="69" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              AUDIT: Run YARA APT29_SUNBURST_Orion_BusinessLayer_Backdoor &amp; verify reproducible SLSA-3 hashes against Git
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
