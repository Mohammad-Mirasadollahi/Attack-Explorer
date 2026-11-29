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
    title: 'Left vulnerable shaft: outdated PROCEXP152.SYS maps at 0xFFFFF80541200000 (R-X, 48 KB)',
    story: 'In the open left reactor shaft, the brass emergency wrench sits deep inside Ring 0 where it overrides upstairs blast armor.',
    technical: 'IOCTL dispatch bytes 3C 00 35 83 04 00 35 83 execute ZwOpenProcess & nt!ZwTerminateProcess past PPL.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Golden inspection gantry sweeps both reactor shafts to compare DSE-only vs HVCI blocklist enforcement',
    story: 'An overhead golden inspection gantry scans side-by-side, proving why an authentic old factory stamp alone is never safe.',
    technical: 'Left: EPROCESS.Protection at 0xFFFFC28910440000 (PPL_ANTIMALWARE_) bypassed; Right: HVCI enforces DriverSiPolicy.p7b.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Right hardened shaft: HVCI CI.dll policy at 0xFFFFF80109A00000 (R--, 32 KB) locks the shaft pre-load',
    story: 'On the hardened right plinth, the heavy emerald recall shutter seals the shaft tight and keeps every sapphire watchtower lit.',
    technical: 'Memory region contains HVCI_BLOCK_0xC00 -> rejects PROCEXP152.SYS with STATUS_INVALID_IMAGE_HASH (0xC0000428 / EID 3077).',
  },
  {
    id: 3,
    tag: '04',
    title: 'Memory forensics correlates PsLoadedModuleList against LOLDrivers & CodeIntegrity EID 3077',
    story: 'Comparing the two reactor inspection ledgers instantly exposes any smuggled brass tool bolted into Ring 0.',
    technical: 'Run Volatility windows.modules / WinDbg lm to flag PROCEXP152.SYS at 0xFFFFF80541200000 on unhardened servers.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'OPEN SHAFT', transform: 'scale(1.24) translate(110px, -18px)' },
  { id: 'HVCI SEALED', transform: 'scale(1.24) translate(-110px, -18px)' },
  { id: 'GANTRY DIFF', transform: 'scale(1.2) translate(0px, -78px)' },
];

export function AukillMemoryRingDiffClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.aukm-gantry'), { x: -270 });
    tl.set(q('.aukm-left-glow'), { opacity: 0.35 });
    tl.set(q('.aukm-right-seal'), { opacity: 0.35, y: -14 });
    tl.set(q('.aukm-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.aukm-left-glow'), { opacity: 1, duration: clipPace.teach, ease: 'power2.out' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.aukm-gantry'), { x: 270, duration: clipPace.travel * 1.35, ease: 'power2.inOut' }, 'b1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.aukm-right-seal'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'back.out(1.5)' }, 'b2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.aukm-gantry'), { x: 0, duration: clipPace.travel, ease: 'power2.inOut' }, 'b3');
    tl.to(q('.aukm-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-aukill-memory"
      stageLabel="MEMORY FORENSICS"
      mitreId="T1543.003"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Side-by-side cutaway of vulnerable Ring 0 reactor shaft loading PROCEXP152.SYS at 0xFFFFF80541200000 versus hardened HVCI recall shaft blocking load with 0xC0000428 under a golden inspection gantry"
      >
        <defs>
          <linearGradient id="aukm-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#172033" />
            <stop offset="100%" stopColor="#090e1a" />
          </linearGradient>
          <linearGradient id="aukm-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>
          <linearGradient id="aukm-emerald" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>
          <linearGradient id="aukm-goldbeam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#facc15" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#facc15" stopOpacity="0.04" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="aukm" />

        <rect x="24" y="48" width="1152" height="436" rx="14" fill="url(#aukm-wall)" stroke="#334155" strokeWidth="2" />
        {/* Overhead Golden Inspection Gantry Rail */}
        <rect x="44" y="64" width="1112" height="12" rx="4" fill="#475569" stroke="#facc15" strokeWidth="1.2" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          KERNEL MEMORY DIFF · VULNERABLE RING 0 SHAFT VS. HVCI RECALL SHUTTER
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#facc15" fontSize="12" fontFamily={FONT}>
          0xFFFFF80541200000 VS 0xFFFFF80109A00000
        </text>

        {/* LEFT SHAFT: Vulnerable DSE-Only Reactor Pit (PROCEXP152.SYS Loaded) */}
        <g transform="translate(52, 100)">
          <rect x="0" y="0" width="514" height="368" rx="14" fill="#0f172a" stroke="#e11d48" strokeWidth="2.4" />
          <rect x="16" y="14" width="482" height="34" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.4" />
          <text x="257" y="36" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="800" fontFamily={FONT}>
            LEFT SHAFT · VULNERABLE DSE ONLY (PPL BYPASSED)
          </text>

          {/* Open Shaft Illustration with Loaded Brass Wrench */}
          <rect x="20" y="64" width="474" height="118" rx="10" fill="#060b16" stroke="#f59e0b" strokeWidth="1.8" />
          <g className="aukm-left-glow">
            <rect x="28" y="72" width="458" height="102" rx="8" fill="#450a0a" opacity="0.55" />
          </g>
          {/* Brass Wrench Resting Inside Ring 0 Dispatch */}
          <g transform="translate(44, 102)">
            <rect x="0" y="8" width="102" height="16" rx="4" fill="url(#aukm-brass)" stroke="#fef08a" strokeWidth="1.4" />
            <path d="M96,0 C112,0 120,8 120,16 C120,24 112,32 96,32 L96,24 L108,24 L108,8 L96,8 Z" fill="url(#aukm-brass)" stroke="#fef08a" strokeWidth="1.4" />
            <circle cx="52" cy="16" r="10" fill="#fef3c7" stroke="#92400e" strokeWidth="1.8" />
          </g>
          <text x="330" y="96" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
            0xFFFFF80541200000 · R-X (48 KB)
          </text>
          <text x="330" y="120" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontFamily={FONT}>
            PROCEXP152.SYS IRP_MJ_DEVICE_CONTROL
          </text>
          <text x="330" y="144" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
            HEX: 3C 00 35 83 04 00 35 83 · PROCEXP1
          </text>
          <text x="330" y="166" textAnchor="middle" fill="#fb7185" fontSize="9.6" fontWeight="700" fontFamily={FONT}>
            IOCTL 0x8335003C / 0x83350004 ACTIVE
          </text>

          {/* EPROCESS.Protection Bypassed Block */}
          <rect x="20" y="200" width="474" height="148" rx="10" fill="#180710" stroke="#fb7185" strokeWidth="2" />
          <text x="257" y="228" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
            0xFFFFC28910440000 · RW- (16 KB) · EPROCESS.Protection
          </text>
          <text x="257" y="256" textAnchor="middle" fill="#fda4af" fontSize="10.4" fontFamily={FONT}>
            MsMpEng.exe (PID 2188) · PPL_ANTIMALWARE_
          </text>
          <text x="257" y="284" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily={FONT}>
            Ring 0 ZwOpenProcess ignores PPL → Handle 0x03A4
          </text>
          <text x="257" y="316" textAnchor="middle" fill="#fb7185" fontSize="11" fontWeight="800" fontFamily={FONT}>
            RESULT: ALL SAPPHIRE WATCHTOWERS BLINDED
          </text>
        </g>

        {/* RIGHT SHAFT: Hardened HVCI Sealed Recall Shaft */}
        <g transform="translate(634, 100)">
          <rect x="0" y="0" width="514" height="368" rx="14" fill="#0f172a" stroke="#10b981" strokeWidth="2.4" />
          <rect x="16" y="14" width="482" height="34" rx="6" fill="#064e3b" stroke="#34d399" strokeWidth="1.4" />
          <text x="257" y="36" textAnchor="middle" fill="#ecfdf5" fontSize="12" fontWeight="800" fontFamily={FONT}>
            RIGHT SHAFT · HVCI + DRIVER BLOCKLIST SEALED
          </text>

          {/* Sealed Emerald Recall Shutter Plate */}
          <g transform="translate(20, 64)">
            <g className="aukm-right-seal">
              <rect x="0" y="0" width="474" height="118" rx="10" fill="url(#aukm-emerald)" stroke="#a7f3d0" strokeWidth="2.2" />
              <rect x="18" y="16" width="438" height="86" rx="8" fill="#064e3b" stroke="#6ee7b7" strokeWidth="1.6" />
              <text x="237" y="42" textAnchor="middle" fill="#ecfdf5" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
                0xFFFFF80109A00000 · R-- (32 KB) · HVCI CI.DLL
              </text>
              <text x="237" y="66" textAnchor="middle" fill="#6ee7b7" fontSize="10.2" fontFamily={FONT}>
                HEX: 48 56 43 49 5F 42 4C 4F 43 4B · HVCI_BLOCK_0xC00
              </text>
              <text x="237" y="90" textAnchor="middle" fill="#fef08a" fontSize="10" fontWeight="700" fontFamily={FONT}>
                DriverSiPolicy.p7b REJECTS PROCEXP152.SYS PRE-LOAD
              </text>
            </g>
          </g>

          {/* Armed Sapphire Watchtower Proof Block */}
          <rect x="20" y="200" width="474" height="148" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="2" />
          <text x="257" y="228" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
            STATUS_INVALID_IMAGE_HASH (0xC0000428)
          </text>
          <text x="257" y="256" textAnchor="middle" fill="#f8fafc" fontSize="10.4" fontFamily={FONT}>
            CodeIntegrity/Operational Event ID 3077 Logged
          </text>
          <text x="257" y="284" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontFamily={FONT}>
            PsLoadedModuleList Clean · MsMpEng.exe PPL Intact
          </text>
          <text x="257" y="316" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="800" fontFamily={FONT}>
            RESULT: SAPPHIRE WATCHTOWERS BRIGHT &amp; ARMED
          </text>
        </g>

        {/* Sweeping Golden Forensic Inspection Gantry Carriage & Laser Curtain */}
        <g transform="translate(600, 62)">
          <g className="aukm-gantry">
            <rect x="-26" y="0" width="52" height="18" rx="4" fill="#f59e0b" stroke="#fef08a" strokeWidth="1.6" />
            <rect x="-12" y="18" width="24" height="404" fill="url(#aukm-goldbeam)" />
            <line x1="0" y1="18" x2="0" y2="422" stroke="#facc15" strokeWidth="2.4" strokeDasharray="8 5" />
          </g>
        </g>

        {/* Bottom Forensic Comparison Bar */}
        <g transform="translate(64, 510)">
          <g className="aukm-bar">
            <rect x="0" y="0" width="1072" height="90" rx="12" fill="#0f172a" stroke="#facc15" strokeWidth="2.2" />
            <rect x="18" y="16" width="174" height="58" rx="8" fill="#422006" stroke="#facc15" strokeWidth="1.6" />
            <text x="105" y="40" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
              KERNEL DIFF
            </text>
            <text x="105" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              MITRE T1543.003
            </text>
            <text x="214" y="38" fill="#f8fafc" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              FORENSICS: Valid Authenticode alone never stops BYOVD — HVCI + DriverSiPolicy.p7b seals Ring 0
            </text>
            <text x="214" y="64" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Compare Volatility windows.modules (0xFFFFF80541200000) vs CodeIntegrity EID 3077 across SRV-APP-09
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
