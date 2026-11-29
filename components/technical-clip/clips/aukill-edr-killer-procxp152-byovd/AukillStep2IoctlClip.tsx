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
    title: 'aukill.exe (PID 5104) plugs into the unguarded \\\\.\\PROCEXP152 reactor socket without any caller ACL',
    story: 'Down inside the deep reactor pit, the brass emergency wrench snaps onto an unguarded master dial that never asks for an operator badge.',
    technical: 'CreateFileW("\\\\.\\PROCEXP152") succeeds from user mode because outdated v16.32 enforces zero caller verification.',
  },
  {
    id: 1,
    tag: '02',
    title: 'The brass wrench turns the master dial 180°, firing IOCTL 0x8335003C inside Ring 0 kernel space',
    story: 'The cutaway glass dome lifts as the 6-spoke brass master wheel spins, sending deep-pit commands that outrank upstairs blast armor.',
    technical: 'DeviceIoControl(0x8335003C) invokes kernel ZwOpenProcess against MsMpEng.exe (PID 2188), bypassing PPL.',
  },
  {
    id: 2,
    tag: '03',
    title: 'PROCEXP152.SYS returns a glowing crimson override handle (0x000003A4) with PROCESS_ALL_ACCESS',
    story: 'Bypassing the upstairs sapphire armor plate, a glowing crimson master override key rises straight into the intruder’s hand.',
    technical: 'Ring 0 ZwOpenProcess ignores PsProtectedSignerAntimalware-Light (PPL) and hands handle 0x000003A4 back to PID 5104.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Hunt kernel ETW & EDR DeviceEvents for non-Sysinternals binaries opening \\\\.\\PROCEXP152',
    story: 'A collar sensor on the master reactor socket flags any non-maintenance tool attempting to spin the shutoff dial.',
    technical: 'KQL alert on CreateFile / DeviceIoControl codes 0x8335003C & 0x83350004 from any caller image ≠ procexp64.exe.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'SOCKET LINK', transform: 'scale(1.24) translate(110px, -18px)' },
  { id: 'MASTER DIAL', transform: 'scale(1.28) translate(0px, -16px)' },
  { id: 'HANDLE 0x03A4', transform: 'scale(1.24) translate(-115px, -20px)' },
];

export function AukillStep2IoctlClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.auk2-wrench'), { x: -135, opacity: 0.9 });
    tl.set(q('.auk2-dome'), { y: 0 });
    tl.set(q('.auk2-wheel'), { rotation: 0, transformOrigin: '0px 0px' });
    tl.set(q('.auk2-pulse'), { strokeDasharray: 260, strokeDashoffset: 260 });
    tl.set(q('.auk2-key'), { y: 68, opacity: 0, scale: 0.82, transformOrigin: '75px 46px' });
    tl.set(q('.auk2-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.auk2-dome'), { y: -42, duration: 0.65, ease: 'power2.out' }, 'b0');
    tl.to(q('.auk2-wrench'), { x: 0, duration: clipPace.travel, ease: 'power2.inOut' }, 'b0+=0.15');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.auk2-wheel'), { rotation: 180, duration: clipPace.travel, ease: 'power2.inOut' }, 'b1');
    tl.to(q('.auk2-pulse'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b1+=0.15');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.auk2-key'), { y: 0, opacity: 1, scale: 1, duration: clipPace.teach, ease: 'back.out(1.6)' }, 'b2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.auk2-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-aukill-step2"
      stageLabel="STEP #2"
      mitreId="T1068"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Cutaway Ring 0 reactor pit showing brass emergency wrench turning the unguarded PROCEXP152 master dial to fire IOCTL 0x8335003C ZwOpenProcess and bypass PPL armor for Handle 0x000003A4"
      >
        <defs>
          <linearGradient id="auk2-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#172033" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="auk2-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>
          <linearGradient id="auk2-crimson" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#be123c" />
          </linearGradient>
          <linearGradient id="auk2-domeglass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="auk2" />

        {/* Power-Plant Cutaway Control Pit Backdrop */}
        <rect x="24" y="48" width="1152" height="436" rx="14" fill="url(#auk2-wall)" stroke="#334155" strokeWidth="2" />
        {/* Ring 3 / Ring 0 architectural elevation divider */}
        <line x1="28" y1="220" x2="1172" y2="220" stroke="#38bdf8" strokeWidth="2" strokeDasharray="10 8" opacity="0.45" />
        <text x="44" y="210" fill="#7dd3fc" fontSize="10" fontWeight="700" fontFamily={FONT}>
          UPSTAIRS CONTROL FLOOR (RING 3 · PPL ARMOR ACTIVE)
        </text>
        <text x="44" y="240" fill="#fda4af" fontSize="10" fontWeight="700" fontFamily={FONT}>
          DEEP REACTOR CONTROL PIT (KERNEL RING 0 · OUTRANKS PPL)
        </text>

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          RING 0 IOCTL 0x8335003C · UNGUARDED MASTER DIAL &amp; PPL ARMOR BYPASS
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#38bdf8" fontSize="12" fontFamily={FONT}>
          MITRE T1068 · HANDLE 0x000003A4
        </text>

        {/* LEFT ZONE: User-Mode Caller (aukill.exe PID 5104) */}
        <g transform="translate(56, 86)">
          <rect x="0" y="0" width="262" height="114" rx="10" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.2" />
          <rect x="12" y="10" width="238" height="28" rx="5" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="131" y="28" textAnchor="middle" fill="#fde68a" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
            AUKILL.EXE · PID 5104
          </text>
          <text x="131" y="56" textAnchor="middle" fill="#f8fafc" fontSize="10.2" fontFamily={FONT}>
            Device: \\.\PROCEXP152
          </text>
          <text x="131" y="76" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
            IOCTL: 0x8335003C
          </text>
          <text x="131" y="96" textAnchor="middle" fill="#94a3b8" fontSize="9.6" fontFamily={FONT}>
            Target: MsMpEng.exe (PID 2188)
          </text>
        </g>

        {/* Direct Ring 3 Blocked Comparison */}
        <g transform="translate(56, 280)">
          <rect x="0" y="0" width="262" height="156" rx="10" fill="#090f1a" stroke="#475569" strokeWidth="1.8" />
          <text x="131" y="28" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700" fontFamily={FONT}>
            DIRECT RING 3 CALL BLOCKED
          </text>
          <rect x="18" y="44" width="226" height="44" rx="6" fill="#450a0a" stroke="#e11d48" strokeWidth="1.4" />
          <text x="131" y="63" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
            OpenProcess(PID 2188) → DENIED
          </text>
          <text x="131" y="80" textAnchor="middle" fill="#cbd5e1" fontSize="9.2" fontFamily={FONT}>
            Blocked by PPL Blast Armor
          </text>
          <text x="131" y="114" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700" fontFamily={FONT}>
            BYOVD PIVOT → DEEP PIT SOCKET
          </text>
          <text x="131" y="136" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily={FONT}>
            Zero Caller ACL on \\.\PROCEXP152
          </text>
        </g>

        {/* CENTER ZONE: Deep Cutaway Ring 0 Reactor Pit & Unguarded 6-Spoke Brass Master Wheel */}
        <g transform="translate(384, 152)">
          {/* Liftable Cutaway Glass Inspection Dome */}
          <g className="auk2-dome">
            <path
              d="M36,112 L36,42 Q36,8 190,8 Q344,8 344,42 L344,112 Z"
              fill="url(#auk2-domeglass)"
              stroke="#7dd3fc"
              strokeWidth="2.2"
            />
            <text x="190" y="38" textAnchor="middle" fill="#bae6fd" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              CUTAWAY REACTOR GLASS DOME
            </text>
          </g>

          {/* Heavy Stepped Steel Pit Collar */}
          <rect x="12" y="114" width="356" height="196" rx="14" fill="#1e293b" stroke="#f59e0b" strokeWidth="2.4" />
          <rect x="28" y="128" width="324" height="168" rx="10" fill="#060b16" stroke="#475569" strokeWidth="1.6" />

          {/* Rotating 6-Spoke Brass Master Shutoff Dial */}
          <g transform="translate(190, 206)">
            <g className="auk2-wheel">
              <circle cx="0" cy="0" r="64" fill="none" stroke="url(#auk2-brass)" strokeWidth="12" />
              <line x1="-60" y1="0" x2="60" y2="0" stroke="url(#auk2-brass)" strokeWidth="8" />
              <line x1="-30" y1="-52" x2="30" y2="52" stroke="url(#auk2-brass)" strokeWidth="8" />
              <line x1="30" y1="-52" x2="-30" y2="52" stroke="url(#auk2-brass)" strokeWidth="8" />
              <circle cx="0" cy="0" r="20" fill="#78350f" stroke="#fef08a" strokeWidth="2.4" />
              <polygon points="0,-10 9,-5 9,5 0,10 -9,5 -9,-5" fill="#fef08a" />
            </g>
          </g>

          {/* Forged Brass Wrench Coupling Into Socket */}
          <g transform="translate(40, 190)">
            <g className="auk2-wrench">
              <rect x="0" y="6" width="108" height="18" rx="4" fill="url(#auk2-brass)" stroke="#fef08a" strokeWidth="1.5" />
              <path
                d="M100,-2 C118,-2 128,7 128,15 C128,23 118,32 100,32 L100,23 L114,23 L114,7 L100,7 Z"
                fill="url(#auk2-brass)"
                stroke="#fef08a"
                strokeWidth="1.5"
              />
              <circle cx="52" cy="15" r="10" fill="#fef3c7" stroke="#92400e" strokeWidth="2" />
            </g>
          </g>

          <text x="190" y="288" textAnchor="middle" fill="#fef08a" fontSize="11" fontWeight="800" fontFamily={FONT}>
            ZwOpenProcess(PID 2188, PROCESS_ALL_ACCESS)
          </text>
        </g>

        {/* Kernel Bypass Conduit Routing Under Upstairs PPL Armor */}
        <path
          d="M754,358 L818,358 L818,278 L866,278"
          fill="none"
          stroke="#334155"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="auk2-pulse"
          d="M754,358 L818,358 L818,278 L866,278"
          fill="none"
          stroke="#f43f5e"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* RIGHT ZONE: Upstairs Sapphire PPL Blast Armor + Emerging Glowing Crimson Override Key */}
        <g transform="translate(866, 76)">
          {/* Armored Watchtower PPL Bulkhead */}
          <rect x="0" y="168" width="276" height="218" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.4" />
          <rect x="14" y="182" width="248" height="34" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="138" y="203" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
            UPSTAIRS PPL BLAST ARMOR
          </text>
          <text x="138" y="238" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="700" fontFamily={FONT}>
            MsMpEng.exe · PID 2188
          </text>
          <text x="138" y="260" textAnchor="middle" fill="#7dd3fc" fontSize="9.8" fontFamily={FONT}>
            PsProtectedSignerAntimalware-Light
          </text>
          <rect x="24" y="280" width="228" height="84" rx="8" fill="#450a0a" stroke="#fb7185" strokeWidth="1.6" />
          <text x="138" y="306" textAnchor="middle" fill="#fef08a" fontSize="10.8" fontWeight="800" fontFamily={FONT}>
            BYPASSED FROM RING 0!
          </text>
          <text x="138" y="328" textAnchor="middle" fill="#fda4af" fontSize="9.8" fontFamily={FONT}>
            Kernel ZwOpenProcess skips
          </text>
          <text x="138" y="346" textAnchor="middle" fill="#fda4af" fontSize="9.8" fontFamily={FONT}>
            user-mode PPL access checks
          </text>

          {/* Glowing Crimson Master Override Key Rising Above the Armor */}
          <g transform="translate(62, 10)">
            <g className="auk2-key">
              <rect x="0" y="0" width="152" height="134" rx="12" fill="#450a0a" stroke="#fb7185" strokeWidth="2.4" />
              {/* Key Bow & Serrated Blade */}
              <circle cx="76" cy="36" r="18" fill="none" stroke="url(#auk2-crimson)" strokeWidth="6" />
              <rect x="72" y="52" width="8" height="32" rx="2" fill="#fde68a" />
              <rect x="80" y="64" width="12" height="5" fill="#fde68a" />
              <rect x="80" y="74" width="9" height="5" fill="#fde68a" />
              <text x="76" y="104" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
                HANDLE 0x000003A4
              </text>
              <text x="76" y="122" textAnchor="middle" fill="#fda4af" fontSize="9.4" fontWeight="700" fontFamily={FONT}>
                PROCESS_ALL_ACCESS
              </text>
            </g>
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(64, 510)">
          <g className="auk2-bar">
            <rect x="0" y="0" width="1072" height="90" rx="12" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.2" />
            <rect x="18" y="16" width="174" height="58" rx="8" fill="#451a03" stroke="#f59e0b" strokeWidth="1.6" />
            <text x="105" y="40" textAnchor="middle" fill="#fde68a" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
              IOCTL BYPASS
            </text>
            <text x="105" y="60" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
              MITRE T1068
            </text>
            <text x="214" y="38" fill="#f8fafc" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              HUNT: Detect non-Sysinternals binaries opening \\.\PROCEXP152 or calling IOCTL 0x8335003C
            </text>
            <text x="214" y="64" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Kernel ZwOpenProcess grants full handle 0x000003A4 past Protected Process Light straight into PID 5104
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
