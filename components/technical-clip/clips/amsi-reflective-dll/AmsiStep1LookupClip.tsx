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
    title: 'Inside the same user-mode process, PowerShell loads amsi.dll to inspect scripts before execution',
    story: 'A security inspector sits right at the workshop desk inside the very same room as the untrusted script.',
    technical: 'Because amsi.dll lives inside powershell.exe user-mode address space, the script shares memory with its own guard.',
  },
  {
    id: 1,
    tag: '02',
    title: 'The stager calls LoadLibrary("amsi.dll") and GetProcAddress("AmsiScanBuffer") via P/Invoke',
    story: 'Using a brass magnifier, the intruder scans the workshop ledger to pinpoint the inspector’s fuse box.',
    technical: 'Obfuscated string concatenation hides "AmsiScanBuffer" from static signatures while resolving its exact VA.',
  },
  {
    id: 2,
    tag: '03',
    title: 'GetProcAddress returns the live virtual address of AmsiScanBuffer inside the .text section',
    story: 'The ticker tape prints out the exact brass shelf number of the 6-pin alarm circuit.',
    technical: 'Resolved pointer 0x7FFA841238A0 lands directly on the RX prologue of AmsiScanBuffer.',
  },
  {
    id: 3,
    tag: '04',
    title: 'PowerShell Script Block Logging (EID 4104) records the deobfuscated P/Invoke lookup before patching',
    story: 'An overhead workshop camera already photographed the ledger lookup before the intruder touched a wire.',
    technical: 'Alert on EID 4104 containing GetProcAddress / LoadLibrary paired with VirtualProtect or amsi.dll.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'STAGER', transform: 'scale(1.24) translate(105px, -20px)' },
  { id: 'EXPORT TBL', transform: 'scale(1.26) translate(-10px, -20px)' },
  { id: 'EID 4104', transform: 'scale(1.24) translate(-40px, -110px)' },
];

export function AmsiStep1LookupClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.amsi1-call'), { x: -30, opacity: 0.25 });
    tl.set(q('.amsi1-w1, .amsi1-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.amsi1-mid'), { opacity: 0.3 });
    tl.set(q('.amsi1-right'), { opacity: 0.28 });
    tl.set(q('.amsi1-addr'), { scale: 0.88, opacity: 0, transformOrigin: '108px 42px' });
    tl.set(q('.amsi1-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.amsi1-call'), { x: 0, opacity: 1, duration: clipPace.travel, ease: 'power2.out' }, 'b0');
    tl.to(q('.amsi1-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.amsi1-mid'), { opacity: 1, duration: 0.5, ease: 'power2.out' }, 'b1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.amsi1-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2');
    tl.to(q('.amsi1-right'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b2+=0.15');
    tl.to(q('.amsi1-addr'), { scale: 1, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.5)' }, 'b2+=0.3');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.amsi1-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-amsi-step1"
      stageLabel="STEP #1"
      mitreId="T1562.001"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="PowerShell P/Invoke resolving AmsiScanBuffer virtual address inside amsi.dll export table"
      >
        <defs>
          <linearGradient id="amsi1-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="amsi1" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          AMSI BYPASS STEP 1 · IN-PROCESS AMSISCANBUFFER ADDRESS RESOLUTION
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          POWERSHELL.EXE · AMSI.DLL
        </text>

        {/* Left Bay: PowerShell Stager */}
        <rect x="38" y="102" width="292" height="368" rx="16" fill="url(#amsi1-slate)" stroke="#f59e0b" strokeWidth="2.4" />
        <rect x="54" y="114" width="260" height="34" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
        <text x="184" y="136" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
          POWERSHELL STAGER (USER MODE)
        </text>

        <g transform="translate(58, 174)">
          <g className="amsi1-call">
            <rect x="0" y="0" width="252" height="122" rx="10" fill="#090f1a" stroke="#f59e0b" strokeWidth="2" />
            <text x="126" y="30" textAnchor="middle" fill="#fef08a" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
              $h = LoadLibrary(&quot;am&quot;+&quot;si.dll&quot;)
            </text>
            <text x="126" y="60" textAnchor="middle" fill="#fda4af" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
              GetProcAddress($h,
            </text>
            <text x="126" y="84" textAnchor="middle" fill="#fda4af" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
              &quot;Amsi&quot;+&quot;Scan&quot;+&quot;Buffer&quot;)
            </text>
            <text x="126" y="108" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily={FONT}>
              String split evades naive AV regex
            </text>
          </g>
        </g>

        <rect x="58" y="318" width="252" height="130" rx="10" fill="#0f172a" stroke="#475569" />
        <text x="184" y="350" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700" fontFamily={FONT}>
          SAME ADDRESS SPACE FLAW
        </text>
        <text x="184" y="378" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          amsi.dll loads into untrusted process
        </text>
        <text x="184" y="404" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
          Full user-mode memory visibility
        </text>

        {/* Connector 1 */}
        <line x1="332" y1="228" x2="396" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="amsi1-w1" x1="334" y1="228" x2="394" y2="228" stroke="#f59e0b" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: PE Export Table */}
        <g transform="translate(398, 102)">
          <g className="amsi1-mid">
            <rect x="0" y="0" width="388" height="368" rx="16" fill="url(#amsi1-slate)" stroke="#38bdf8" strokeWidth="2.4" />
            <rect x="16" y="12" width="356" height="34" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="194" y="34" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700" fontFamily={FONT}>
              AMSI.DLL PE EXPORT DIRECTORY
            </text>

            <rect x="24" y="68" width="340" height="148" rx="10" fill="#090f1a" stroke="#38bdf8" strokeWidth="1.8" />
            <text x="194" y="96" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontFamily={FONT}>
              0x0010 · AmsiInitialize
            </text>
            <text x="194" y="122" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontFamily={FONT}>
              0x0011 · AmsiOpenSession
            </text>
            <rect x="42" y="136" width="304" height="36" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.8" />
            <text x="194" y="159" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
              0x0012 · AmsiScanBuffer  → MATCH!
            </text>
            <text x="194" y="198" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontFamily={FONT}>
              0x0013 · AmsiScanString
            </text>

            <rect x="24" y="234" width="340" height="114" rx="10" fill="#0f172a" stroke="#64748b" />
            <text x="194" y="264" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="700" fontFamily={FONT}>
              CURRENT PAGE PROTECTION
            </text>
            <text x="194" y="292" textAnchor="middle" fill="#e2e8f0" fontSize="10.2" fontFamily={FONT}>
              .text section mapped PAGE_EXECUTE_READ (RX)
            </text>
            <text x="194" y="318" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
              Requires VirtualProtect before patching bytes
            </text>
          </g>
        </g>

        {/* Connector 2 */}
        <line x1="788" y1="228" x2="852" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="amsi1-w2" x1="790" y1="228" x2="850" y2="228" stroke="#38bdf8" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Resolved Address & EID 4104 */}
        <g transform="translate(854, 102)">
          <g className="amsi1-right">
            <rect x="0" y="0" width="308" height="368" rx="16" fill="url(#amsi1-slate)" stroke="#22c55e" strokeWidth="2.4" />
            <rect x="16" y="12" width="276" height="34" rx="6" fill="#052e16" stroke="#22c55e" strokeWidth="1.2" />
            <text x="154" y="34" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="700" fontFamily={FONT}>
              TARGET POINTER LOCKED
            </text>

            <rect x="24" y="68" width="260" height="148" rx="10" fill="#051322" stroke="#f59e0b" strokeWidth="2" />
            <text x="154" y="96" textAnchor="middle" fill="#bae6fd" fontSize="11" fontWeight="700" fontFamily={FONT}>
              AMSISCANBUFFER PROLOGUE VA
            </text>

            <g transform="translate(46, 112)">
              <g className="amsi1-addr">
                <rect x="0" y="0" width="216" height="84" rx="8" fill="#451a03" stroke="#f59e0b" strokeWidth="2" />
                <text x="108" y="34" textAnchor="middle" fill="#fef08a" fontSize="12" fontWeight="800" fontFamily={FONT}>
                  0x7FFA841238A0
                </text>
                <text x="108" y="58" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
                  6-byte prologue targeted next
                </text>
              </g>
            </g>

            <rect x="24" y="236" width="260" height="114" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
            <text x="154" y="264" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              POWERSHELL EID 4104
            </text>
            <text x="154" y="290" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily={FONT}>
              Captures dynamic Add-Type P/Invoke
            </text>
            <text x="154" y="314" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              Logged BEFORE bypass executes
            </text>
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="amsi1-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              VA LOOKUP
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              T1562.001
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              DETECTION: PowerShell Script Block Logging (EID 4104) logs the P/Invoke stager before AMSI is disabled
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Hunt for GetProcAddress + VirtualProtect + Marshal.Copy inside non-signed PowerShell sessions
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
