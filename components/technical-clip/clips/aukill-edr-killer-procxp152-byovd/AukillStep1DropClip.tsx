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
    title: 'An elevated attacker drops an outdated, legitimately signed Process Explorer driver to disk',
    story: 'A burglar slips a vintage master-key cylinder—still bearing an authentic factory stamp—into the engine room.',
    technical: 'AuKill extracts embedded PROCEXP152.SYS (Sysinternals v16.32) to C:\\Windows\\System32\\drivers\\.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Because the Microsoft-signed certificate is valid, Windows loads the vulnerable driver into Ring 0',
    story: 'The kernel gatekeeper checks the old brass seal and waves the driver straight into the protected reactor core.',
    technical: 'CreateServiceW + StartServiceW registers PROCEXP152; Driver Signature Enforcement (DSE) accepts the valid signature.',
  },
  {
    id: 2,
    tag: '03',
    title: 'The driver exposes an unauthenticated device interface \\\\.\\PROCEXP152 to Ring 3 callers',
    story: 'Once bolted into the core, the vintage cylinder leaves an unlocked brass speaking-tube open to the lobby.',
    technical: 'User-mode AuKill obtains a handle via CreateFileW("\\\\.\\PROCEXP152") without PPL or caller restrictions.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Sysmon EID 6 and Windows Event 7045 flag non-standard driver drops before any EDR is killed',
    story: 'The reactor logbook immediately records an unexpected vintage key being bolted into the bulkhead.',
    technical: 'Alert on Event 7045 + Sysmon EID 6 loading PROCEXP152.SYS from non-Sysinternals binaries or renamed paths.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'DRIVER DROP', transform: 'scale(1.24) translate(105px, -20px)' },
  { id: 'RING 0 LOAD', transform: 'scale(1.26) translate(-10px, -20px)' },
  { id: 'EID 7045', transform: 'scale(1.24) translate(-40px, -110px)' },
];

export function AukillStep1DropClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.auk1-sys'), { y: -24, opacity: 0.2 });
    tl.set(q('.auk1-w1, .auk1-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.auk1-mid'), { opacity: 0.3 });
    tl.set(q('.auk1-right'), { opacity: 0.28 });
    tl.set(q('.auk1-dev'), { scale: 0.86, opacity: 0, transformOrigin: '108px 42px' });
    tl.set(q('.auk1-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.auk1-sys'), { y: 0, opacity: 1, duration: clipPace.travel, ease: 'back.out(1.4)' }, 'b0');
    tl.to(q('.auk1-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.auk1-mid'), { opacity: 1, duration: 0.5, ease: 'power2.out' }, 'b1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.auk1-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2');
    tl.to(q('.auk1-right'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b2+=0.15');
    tl.to(q('.auk1-dev'), { scale: 1, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.5)' }, 'b2+=0.3');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.auk1-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-aukill-step1"
      stageLabel="STEP #1"
      mitreId="T1068"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="AuKill BYOVD dropping signed PROCEXP152.SYS and loading it into Windows Ring 0 kernel space"
      >
        <defs>
          <linearGradient id="auk1-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="auk1-amber" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="auk1" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          AUKILL BYOVD · SIGNED VULNERABLE DRIVER DROP (PROCEXP152.SYS)
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          RING 3 → RING 0 · DSE BYPASS
        </text>

        {/* Left Bay: User-Mode AuKill Dropper */}
        <rect x="38" y="102" width="292" height="368" rx="16" fill="url(#auk1-slate)" stroke="#f59e0b" strokeWidth="2.4" />
        <rect x="54" y="114" width="260" height="34" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
        <text x="184" y="136" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
          AUKILL.EXE (ELEVATED ADMIN)
        </text>

        <g transform="translate(58, 174)">
          <g className="auk1-sys">
            <rect x="0" y="0" width="252" height="118" rx="10" fill="#090f1a" stroke="url(#auk1-amber)" strokeWidth="2.4" />
            <text x="126" y="30" textAnchor="middle" fill="#fef08a" fontSize="12" fontWeight="800" fontFamily={FONT}>
              PROCEXP152.SYS
            </text>
            <text x="126" y="56" textAnchor="middle" fill="#86efac" fontSize="10.2" fontFamily={FONT}>
              Signed: Microsoft Corporation
            </text>
            <text x="126" y="80" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
              Legacy Sysinternals v16.32 build
            </text>
            <text x="126" y="102" textAnchor="middle" fill="#94a3b8" fontSize="9.8" fontFamily={FONT}>
              Dropped from embedded RCDATA
            </text>
          </g>
        </g>

        <rect x="58" y="316" width="252" height="132" rx="10" fill="#0f172a" stroke="#475569" />
        <text x="184" y="348" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700" fontFamily={FONT}>
          SERVICE REGISTRATION
        </text>
        <text x="184" y="376" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
          CreateServiceW(SERVICE_KERNEL_DRIVER)
        </text>
        <text x="184" y="400" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
          StartServiceW(&quot;PROCEXP152&quot;)
        </text>
        <text x="184" y="424" textAnchor="middle" fill="#94a3b8" fontSize="9.8" fontFamily={FONT}>
          SeLoadDriverPrivilege abused
        </text>

        {/* Connector 1 */}
        <line x1="332" y1="228" x2="396" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="auk1-w1" x1="334" y1="228" x2="394" y2="228" stroke="#f59e0b" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: Windows Kernel DSE Gate */}
        <g transform="translate(398, 102)">
          <g className="auk1-mid">
            <rect x="0" y="0" width="388" height="368" rx="16" fill="url(#auk1-slate)" stroke="#38bdf8" strokeWidth="2.4" />
            <rect x="16" y="12" width="356" height="34" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="194" y="34" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700" fontFamily={FONT}>
              WINDOWS KERNEL · DSE VERIFICATION
            </text>

            <rect x="24" y="68" width="340" height="132" rx="10" fill="#090f1a" stroke="#22c55e" strokeWidth="2" />
            <text x="194" y="98" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              DSE SIGNATURE CHECK: PASSED
            </text>
            <text x="194" y="126" textAnchor="middle" fill="#e2e8f0" fontSize="10.2" fontFamily={FONT}>
              Valid Microsoft Windows Hardware PCA
            </text>
            <text x="194" y="152" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
              Vulnerable Driver Blocklist DISABLED
            </text>
            <text x="194" y="178" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
              Driver mapped into Ring 0 kernel pool
            </text>

            <rect x="24" y="220" width="340" height="128" rx="10" fill="#180710" stroke="#e11d48" strokeWidth="1.6" />
            <text x="194" y="250" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700" fontFamily={FONT}>
              WHY PPL CANNOT BLOCK THIS STEP
            </text>
            <text x="194" y="278" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              Protected Process Light blocks Ring 3 opens,
            </text>
            <text x="194" y="302" textAnchor="middle" fill="#fef08a" fontSize="10" fontFamily={FONT}>
              but Ring 0 kernel drivers outrank every PPL tier
            </text>
            <text x="194" y="326" textAnchor="middle" fill="#94a3b8" fontSize="9.8" fontFamily={FONT}>
              Attacker inherits full kernel process authority
            </text>
          </g>
        </g>

        {/* Connector 2 */}
        <line x1="788" y1="228" x2="852" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="auk1-w2" x1="790" y1="228" x2="850" y2="228" stroke="#f43f5e" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Exposed Symbolic Device Link */}
        <g transform="translate(854, 102)">
          <g className="auk1-right">
            <rect x="0" y="0" width="308" height="368" rx="16" fill="url(#auk1-slate)" stroke="#f43f5e" strokeWidth="2.4" />
            <rect x="16" y="12" width="276" height="34" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
            <text x="154" y="34" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily={FONT}>
              RING 0 DEVICE INTERFACE
            </text>

            <rect x="24" y="68" width="260" height="148" rx="10" fill="#090f1a" stroke="#f43f5e" strokeWidth="2.2" />
            <text x="154" y="96" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700" fontFamily={FONT}>
              SYMBOLIC LINK CREATED
            </text>

            <g transform="translate(46, 112)">
              <g className="auk1-dev">
                <rect x="0" y="0" width="216" height="84" rx="8" fill="#450a0a" stroke="#fb7185" strokeWidth="2" />
                <text x="108" y="34" textAnchor="middle" fill="#fef08a" fontSize="12" fontWeight="800" fontFamily={FONT}>
                  \\.\PROCEXP152
                </text>
                <text x="108" y="58" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
                  Open to any Ring 3 Admin handle
                </text>
              </g>
            </g>

            <rect x="24" y="236" width="260" height="114" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
            <text x="154" y="264" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              PRE-KILL DFIR SIGNALS
            </text>
            <text x="154" y="290" textAnchor="middle" fill="#f8fafc" fontSize="10.2" fontFamily={FONT}>
              System Event 7045 (New Service)
            </text>
            <text x="154" y="314" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
              Sysmon EID 6 (Driver Loaded)
            </text>
            <text x="154" y="336" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
              Hash matches LOLDrivers.io entry
            </text>
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="auk1-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              BYOVD LOAD
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              MITRE T1068
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              DETECTION: Alert on Event 7045 + Sysmon EID 6 loading LOLDrivers hashes (PROCEXP152.SYS)
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Catching the driver load event is critical because EDR telemetry may go blind seconds later
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
