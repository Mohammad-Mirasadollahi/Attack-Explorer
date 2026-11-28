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
    title: 'In Ring 3 user space, Protected Process Light (PPL) strictly blocks admin callers from EDR processes',
    story: 'On the upper lobby floor, a bulletproof glass wall blocks every intruder from touching the watchtower.',
    technical: 'EPROCESS.Protection = PsProtectedSignerAntimalware-Light strips PROCESS_TERMINATE on Ring 3 OpenProcess.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Loading a signed BYOVD driver places attacker-controlled IOCTLs directly inside Ring 0 kernel memory',
    story: 'Down in the unguarded reactor basement, the vintage driver operates behind the bulletproof wall.',
    technical: 'Ring 0 ZwOpenProcess ignores PPL protection bits and returns a full-rights handle back up to Ring 3.',
  },
  {
    id: 2,
    tag: '03',
    title: 'VBS / HVCI creates a deeper VTL1 hypervisor trust boundary that governs what enters Ring 0',
    story: 'A hypervisor vault beneath the basement vets every single key before it is allowed into the reactor.',
    technical: 'VTL1 Code Integrity enforces the Microsoft Vulnerable Driver Blocklist before driver pages become executable.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Kernel memory forensics compares PsLoadedModuleList against WDAC allowlists to expose rogue drivers',
    story: 'Auditing the reactor inventory list immediately flags unapproved vintage cylinders bolted into Ring 0.',
    technical: 'Inspect Volatility windows.modules / WinDbg lm + CodeIntegrity EID 3077 to verify kernel hygiene.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'UNHARDENED', transform: 'scale(1.24) translate(100px, -20px)' },
  { id: 'HVCI VTL1', transform: 'scale(1.24) translate(-100px, -20px)' },
  { id: 'FORENSICS', transform: 'scale(1.24) translate(-40px, -110px)' },
];

export function AukillMemoryRingDiffClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.aukm-scan'), { x: -240, opacity: 0.7 });
    tl.set(q('.aukm-breach'), { opacity: 0.25 });
    tl.set(q('.aukm-vtl1'), { opacity: 0.25, y: 12 });
    tl.set(q('.aukm-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.aukm-scan'), { x: 0, duration: clipPace.travel, ease: 'power2.inOut' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.aukm-breach'), { opacity: 1, duration: clipPace.teach, ease: 'power2.out' }, 'b1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.aukm-scan'), { x: 240, duration: clipPace.travel, ease: 'power2.inOut' }, 'b2');
    tl.to(q('.aukm-vtl1'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'back.out(1.4)' }, 'b2+=0.2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.aukm-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-aukill-memory"
      stageLabel="MEMORY FORENSICS"
      mitreId="T1068"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Ring 3 vs Ring 0 vs VTL1 privilege boundary comparison showing BYOVD PPL bypass and HVCI prevention"
      >
        <defs>
          <linearGradient id="aukm-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="aukm" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          KERNEL PRIVILEGE BOUNDARY DIFF · RING 3 PPL VS. RING 0 BYOVD VS. VTL1 HVCI
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          PSLOADEDMODULELIST · VBS
        </text>

        {/* Left Panel: Unhardened Ring 0 */}
        <rect x="48" y="96" width="516" height="378" rx="16" fill="url(#aukm-slate)" stroke="#f43f5e" strokeWidth="2.4" />
        <rect x="66" y="110" width="480" height="34" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
        <text x="306" y="132" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily={FONT}>
          UNHARDENED HOST · HVCI OFF (PPL BYPASSED)
        </text>

        <rect x="68" y="162" width="476" height="84" rx="10" fill="#090f1a" stroke="#f59e0b" strokeWidth="1.6" />
        <text x="306" y="192" textAnchor="middle" fill="#fde68a" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          RING 3 · AuKill.exe (Admin) vs MsMpEng.exe (PPL)
        </text>
        <text x="306" y="220" textAnchor="middle" fill="#cbd5e1" fontSize="10.2" fontFamily={FONT}>
          Direct OpenProcess blocked → Pivots via \\.\PROCEXP152
        </text>

        <g transform="translate(68, 264)">
          <g className="aukm-breach">
            <rect x="0" y="0" width="476" height="190" rx="10" fill="#450a0a" stroke="#fb7185" strokeWidth="2.2" />
            <text x="238" y="34" textAnchor="middle" fill="#fef08a" fontSize="12" fontWeight="800" fontFamily={FONT}>
              RING 0 KERNEL · PROCEXP152.SYS LOADED
            </text>
            <text x="238" y="66" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontFamily={FONT}>
              ZwOpenProcess(PID 4128, PROCESS_ALL_ACCESS)
            </text>
            <text x="238" y="96" textAnchor="middle" fill="#e2e8f0" fontSize="10.2" fontFamily={FONT}>
              EPROCESS.Protection bypassed completely from Ring 0
            </text>
            <text x="238" y="128" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
              Handle 0x1A4 duplicated back to Ring 3 attacker
            </text>
            <text x="238" y="160" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              RESULT: EDR TERMINATED · BLIND ENDPOINT
            </text>
          </g>
        </g>

        {/* Right Panel: Hardened HVCI VTL1 */}
        <rect x="636" y="96" width="516" height="378" rx="16" fill="url(#aukm-slate)" stroke="#22c55e" strokeWidth="2.4" />
        <rect x="654" y="110" width="480" height="34" rx="6" fill="#052e16" stroke="#22c55e" strokeWidth="1.2" />
        <text x="894" y="132" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="700" fontFamily={FONT}>
          HARDENED HOST · HVCI VTL1 + BLOCKLIST
        </text>

        <rect x="656" y="162" width="476" height="84" rx="10" fill="#090f1a" stroke="#38bdf8" strokeWidth="1.6" />
        <text x="894" y="192" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          RING 3 · PPL INTACT · EDR ONLINE
        </text>
        <text x="894" y="220" textAnchor="middle" fill="#cbd5e1" fontSize="10.2" fontFamily={FONT}>
          StartServiceW(&quot;PROCEXP152&quot;) rejected at kernel boundary
        </text>

        <g transform="translate(656, 264)">
          <g className="aukm-vtl1">
            <rect x="0" y="0" width="476" height="190" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="2.2" />
            <text x="238" y="34" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="800" fontFamily={FONT}>
              VTL1 HYPERVISOR · SECURE CODE INTEGRITY
            </text>
            <text x="238" y="66" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontFamily={FONT}>
              Checks SHA-256 / TBS hash against Driver Blocklist
            </text>
            <text x="238" y="96" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
              Returns STATUS_ACCESS_DENIED + logs EID 3077
            </text>
            <text x="238" y="128" textAnchor="middle" fill="#7dd3fc" fontSize="10.2" fontFamily={FONT}>
              PsLoadedModuleList remains 100% clean of BYOVD
            </text>
            <text x="238" y="160" textAnchor="middle" fill="#86efac" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              RESULT: RING 0 UNBREACHED · AUKILL QUARANTINED
            </text>
          </g>
        </g>

        {/* Center Scan Sweep Bar */}
        <g transform="translate(596, 86)">
          <g className="aukm-scan">
            <rect x="-4" y="0" width="8" height="398" rx="4" fill="#38bdf8" opacity="0.55" />
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="aukm-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              RING DIFF
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              FORENSICS
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              ARCHITECTURAL TRUTH: Only VTL1 HVCI + WDAC can defend Ring 0 against validly signed BYOVD drivers
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Audit PsLoadedModuleList in memory images and correlate with LOLDrivers.io to uncover stealth kernel drivers
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
