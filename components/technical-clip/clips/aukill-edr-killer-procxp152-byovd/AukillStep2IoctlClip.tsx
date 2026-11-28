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
    title: 'AuKill calls DeviceIoControl(0x8335003C) to request a kernel handle to a protected EDR PID',
    story: 'The burglar slides the security chief’s badge number up the speaking-tube into the reactor core.',
    technical: 'IOCTL_OPEN_PROTECTED_PROCESS_HANDLE (0x8335003C) passes the target EDR PID inside the input buffer.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Inside Ring 0, PROCEXP152 calls ZwOpenProcess with PROCESS_ALL_ACCESS bypassing PPL',
    story: 'From inside the core, the vintage mechanism unlocks the armored bulkhead that no lobby guard could breach.',
    technical: 'Kernel-mode ZwOpenProcess ignores PsProtectedSignerAntimalware-Light (PPL) boundaries enforced on Ring 3.',
  },
  {
    id: 2,
    tag: '03',
    title: 'The driver hands the full-access handle back to AuKill or invokes IOCTL 0x83350004 to close handles',
    story: 'The mechanism drops a forged master key straight back down the brass tube into the intruder’s glove.',
    technical: 'With PROCESS_ALL_ACCESS or kernel handle-duplication IOCTLs, AuKill gains lethal control over EDR sensors.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Auditing raw device opens to \\\\.\\PROCEXP152 from unsigned binaries catches the IOCTL abuse',
    story: 'A brass collar sensor around the speaking-tube sounds the alarm the instant an unauthorized hand knocks.',
    technical: 'Hunt ETW / EDR kernel callbacks for non-Sysinternals images opening \\Device\\PROCEXP152.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'IOCTL CALL', transform: 'scale(1.24) translate(105px, -20px)' },
  { id: 'RING 0 API', transform: 'scale(1.26) translate(-10px, -20px)' },
  { id: 'HANDLE LEAK', transform: 'scale(1.24) translate(-40px, -110px)' },
];

export function AukillStep2IoctlClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.auk2-pkt'), { x: -44, opacity: 0.2 });
    tl.set(q('.auk2-w1, .auk2-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.auk2-mid'), { opacity: 0.3 });
    tl.set(q('.auk2-right'), { opacity: 0.28 });
    tl.set(q('.auk2-handle'), { y: -22, opacity: 0 });
    tl.set(q('.auk2-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.auk2-pkt'), { x: 0, opacity: 1, duration: clipPace.travel, ease: 'power2.out' }, 'b0');
    tl.to(q('.auk2-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.auk2-mid'), { opacity: 1, duration: 0.5, ease: 'power2.out' }, 'b1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.auk2-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2');
    tl.to(q('.auk2-right'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b2+=0.15');
    tl.to(q('.auk2-handle'), { y: 0, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.5)' }, 'b2+=0.3');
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
      mitreId="T1562.001"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="AuKill DeviceIoControl 0x8335003C abusing PROCEXP152 Ring 0 driver to open PPL-protected EDR process handle"
      >
        <defs>
          <linearGradient id="auk2-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="auk2-crimson" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#be123c" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="auk2" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          KERNEL IOCTL DISPATCH · 0x8335003C PROTECTED-PROCESS HANDLE OPENING
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          DEVICEIOCONTROL · RING 0
        </text>

        {/* Left Bay: User-mode IOCTL Buffer */}
        <rect x="38" y="102" width="292" height="368" rx="16" fill="url(#auk2-slate)" stroke="#f59e0b" strokeWidth="2.4" />
        <rect x="54" y="114" width="260" height="34" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
        <text x="184" y="136" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
          RING 3 · DEVICEIOCONTROL()
        </text>

        <g transform="translate(58, 174)">
          <g className="auk2-pkt">
            <rect x="0" y="0" width="252" height="122" rx="10" fill="url(#auk2-crimson)" stroke="#fecdd3" strokeWidth="2" />
            <rect x="8" y="8" width="236" height="106" rx="6" fill="#450a0a" />
            <text x="126" y="34" textAnchor="middle" fill="#fef08a" fontSize="12" fontWeight="800" fontFamily={FONT}>
              IOCTL 0x8335003C
            </text>
            <text x="126" y="60" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontFamily={FONT}>
              Target PID: 4128 (MsMpEng.exe)
            </text>
            <text x="126" y="86" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              Device: \\.\PROCEXP152
            </text>
          </g>
        </g>

        <rect x="58" y="320" width="252" height="128" rx="10" fill="#0f172a" stroke="#475569" />
        <text x="184" y="352" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700" fontFamily={FONT}>
          DIRECT RING 3 ATTEMPT
        </text>
        <text x="184" y="380" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontFamily={FONT}>
          OpenProcess(MsMpEng) → DENIED
        </text>
        <text x="184" y="406" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          Blocked by PsProtectedSignerAntimalware
        </text>

        {/* Connector 1 */}
        <line x1="332" y1="228" x2="396" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="auk2-w1" x1="334" y1="228" x2="394" y2="228" stroke="#f59e0b" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: PROCEXP152 IRP Dispatch */}
        <g transform="translate(398, 102)">
          <g className="auk2-mid">
            <rect x="0" y="0" width="388" height="368" rx="16" fill="url(#auk2-slate)" stroke="#f43f5e" strokeWidth="2.4" />
            <rect x="16" y="12" width="356" height="34" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
            <text x="194" y="34" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily={FONT}>
              RING 0 · PROCEXP152.SYS DISPATCH
            </text>

            <rect x="24" y="68" width="340" height="140" rx="10" fill="#090f1a" stroke="#f43f5e" strokeWidth="1.8" />
            <text x="194" y="96" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              ZERO CALLER AUTHORIZATION CHECK
            </text>
            <text x="194" y="124" textAnchor="middle" fill="#7dd3fc" fontSize="10.5" fontFamily={FONT}>
              ZwOpenProcess(&amp;hProc, PROCESS_ALL_ACCESS,
            </text>
            <text x="194" y="148" textAnchor="middle" fill="#7dd3fc" fontSize="10.5" fontFamily={FONT}>
              &amp;objAttr, &amp;clientId /* PID 4128 */);
            </text>
            <text x="194" y="182" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
              Kernel caller bypasses PPL ObRegisterCallbacks!
            </text>

            <rect x="24" y="226" width="340" height="122" rx="10" fill="#180710" stroke="#e11d48" />
            <text x="194" y="256" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700" fontFamily={FONT}>
              SECONDARY IOCTL: 0x83350004
            </text>
            <text x="194" y="284" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily={FONT}>
              Forcibly closes arbitrary handles inside target PID
            </text>
            <text x="194" y="310" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              Strips EDR telemetry pipes &amp; minifilter handles
            </text>
          </g>
        </g>

        {/* Connector 2 */}
        <line x1="788" y1="228" x2="852" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="auk2-w2" x1="790" y1="228" x2="850" y2="228" stroke="#38bdf8" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Returned Full-Access Handle */}
        <g transform="translate(854, 102)">
          <g className="auk2-right">
            <rect x="0" y="0" width="308" height="368" rx="16" fill="url(#auk2-slate)" stroke="#38bdf8" strokeWidth="2.4" />
            <rect x="16" y="12" width="276" height="34" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="154" y="34" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700" fontFamily={FONT}>
              PRIVILEGED HANDLE RETURNED
            </text>

            <rect x="24" y="68" width="260" height="148" rx="10" fill="#051322" stroke="#38bdf8" strokeWidth="2" />
            <text x="154" y="96" textAnchor="middle" fill="#bae6fd" fontSize="11" fontWeight="700" fontFamily={FONT}>
              OUTPUT BUFFER → AUKILL.EXE
            </text>

            <g transform="translate(42, 112)">
              <g className="auk2-handle">
                <rect x="0" y="0" width="224" height="84" rx="8" fill="#451a03" stroke="#f59e0b" strokeWidth="2" />
                <text x="112" y="32" textAnchor="middle" fill="#fef08a" fontSize="12" fontWeight="800" fontFamily={FONT}>
                  HANDLE 0x000001A4
                </text>
                <text x="112" y="54" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
                  Mask: 0x001FFFFF (ALL)
                </text>
                <text x="112" y="74" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily={FONT}>
                  Full TerminateProcess right
                </text>
              </g>
            </g>

            <rect x="24" y="236" width="260" height="114" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
            <text x="154" y="264" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              IOCTL HUNT SIGNAL
            </text>
            <text x="154" y="290" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily={FONT}>
              Caller image ≠ procexp64.exe
            </text>
            <text x="154" y="314" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              ETW FileIO Create on \Device\PROCEXP152
            </text>
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="auk2-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              IOCTL ABUSE
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              T1562.001
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              MECHANISM: Vulnerable signed drivers act as Ring 0 proxies that defeat Protected Process Light
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              One single DeviceIoControl(0x8335003C) converts a blocked Ring 3 open into PROCESS_ALL_ACCESS
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
