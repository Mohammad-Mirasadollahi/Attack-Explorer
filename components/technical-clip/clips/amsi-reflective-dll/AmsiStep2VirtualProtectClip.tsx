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
    title: 'The amsi.dll .text page starts locked as PAGE_EXECUTE_READ (0x20), preventing direct writes',
    story: 'A heavy frosted glass shield bolts shut over the 6-pin alarm circuit so nobody can alter the wiring.',
    technical: 'Attempting to write bytes directly to 0x7FFA841238A0 triggers STATUS_ACCESS_VIOLATION.',
  },
  {
    id: 1,
    tag: '02',
    title: 'The stager invokes VirtualProtect(addr, 6, PAGE_EXECUTE_READWRITE, &oldProtect)',
    story: 'The intruder turns a heavy brass wrench on the glass hatch, swinging the protection dial to amber.',
    technical: 'VirtualProtect calls NtProtectVirtualMemory to flip the page flags from 0x20 (RX) to 0x40 (RWX).',
  },
  {
    id: 2,
    tag: '03',
    title: 'Windows splits the shared clean page into a private Copy-on-Write RWX page for this process',
    story: 'The workshop alarm board unlocks its glass cover and glows bright warning amber—wide open for rewiring.',
    technical: 'Modifying an image-backed .text page breaks shared working-set mapping, leaving a permanent forensic flag.',
  },
  {
    id: 3,
    tag: '04',
    title: 'ETW-Ti NtProtectVirtualMemory telemetry catches RX-to-RWX flips on amsi.dll in real time',
    story: 'An infrared tripwire above the glass hatch instantly flags the moment anyone unlocks the security fuse box.',
    technical: 'Alert on NtProtectVirtualMemory(0x40 PAGE_EXECUTE_READWRITE) targeting amsi.dll or ntdll.dll.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'RX LOCKED', transform: 'scale(1.24) translate(105px, -20px)' },
  { id: 'RWX FLIP', transform: 'scale(1.26) translate(-10px, -20px)' },
  { id: 'ETW-TI', transform: 'scale(1.24) translate(-40px, -110px)' },
];

export function AmsiStep2VirtualProtectClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.amsi2-w1, .amsi2-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.amsi2-rwx'), { opacity: 0, scale: 0.9, transformOrigin: '170px 60px' });
    tl.set(q('.amsi2-right'), { opacity: 0.28 });
    tl.set(q('.amsi2-cow'), { y: -20, opacity: 0 });
    tl.set(q('.amsi2-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.amsi2-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.amsi2-rwx'), { opacity: 1, scale: 1, duration: clipPace.teach, ease: 'back.out(1.5)' }, 'b1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.amsi2-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2');
    tl.to(q('.amsi2-right'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b2+=0.15');
    tl.to(q('.amsi2-cow'), { y: 0, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.4)' }, 'b2+=0.3');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.amsi2-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-amsi-step2"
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
        aria-label="VirtualProtect flipping amsi.dll .text page from PAGE_EXECUTE_READ 0x20 to PAGE_EXECUTE_READWRITE 0x40"
      >
        <defs>
          <linearGradient id="amsi2-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="amsi2" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          VIRTUALPROTECT PERMISSION FLIP · RX (0x20) → RWX (0x40) UNLOCK
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          NTPROTECTVIRTUALMEMORY · COW
        </text>

        {/* Left Bay: Original RX Protected Page */}
        <rect x="38" y="102" width="292" height="368" rx="16" fill="url(#amsi2-slate)" stroke="#38bdf8" strokeWidth="2.4" />
        <rect x="54" y="114" width="260" height="34" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="184" y="136" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700" fontFamily={FONT}>
          INITIAL STATE · RX LOCKED
        </text>

        <rect x="58" y="174" width="252" height="122" rx="10" fill="#090f1a" stroke="#38bdf8" strokeWidth="2" />
        <text x="184" y="206" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="800" fontFamily={FONT}>
          PAGE_EXECUTE_READ (0x20)
        </text>
        <text x="184" y="236" textAnchor="middle" fill="#86efac" fontSize="10.2" fontFamily={FONT}>
          Shared clean image page on disk
        </text>
        <text x="184" y="264" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
          Direct write → Access Violation!
        </text>

        <rect x="58" y="318" width="252" height="130" rx="10" fill="#0f172a" stroke="#475569" />
        <text x="184" y="350" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700" fontFamily={FONT}>
          WIN32 API CALL
        </text>
        <text x="184" y="378" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily={FONT}>
          VirtualProtect(0x7FFA841238A0,
        </text>
        <text x="184" y="402" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
          6, 0x40 /* RWX */, &amp;oldProt)
        </text>

        {/* Connector 1 */}
        <line x1="332" y1="228" x2="396" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="amsi2-w1" x1="334" y1="228" x2="394" y2="228" stroke="#f59e0b" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: Page Table Flip to RWX */}
        <rect x="398" y="102" width="388" height="368" rx="16" fill="url(#amsi2-slate)" stroke="#f59e0b" strokeWidth="2.4" />
        <rect x="414" y="114" width="356" height="34" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
        <text x="592" y="136" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
          PAGE TABLE TRANSITION · 0x20 → 0x40
        </text>

        <g transform="translate(422, 168)">
          <rect x="0" y="0" width="340" height="122" rx="10" fill="#090f1a" stroke="#334155" strokeWidth="1.8" />
          <text x="170" y="66" textAnchor="middle" fill="#64748b" fontSize="12" fontFamily={FONT}>
            Waiting for NtProtectVirtualMemory...
          </text>
          <g className="amsi2-rwx">
            <rect x="0" y="0" width="340" height="122" rx="10" fill="#451a03" stroke="#f59e0b" strokeWidth="2.4" />
            <text x="170" y="36" textAnchor="middle" fill="#fef08a" fontSize="13" fontWeight="800" fontFamily={FONT}>
              PAGE_EXECUTE_READWRITE (0x40)
            </text>
            <text x="170" y="68" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontFamily={FONT}>
              amsi.dll .text is now WRITABLE in RAM!
            </text>
            <text x="170" y="96" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              6-byte prologue exposed for Marshal.Copy
            </text>
          </g>
        </g>

        <rect x="422" y="314" width="340" height="134" rx="10" fill="#180710" stroke="#e11d48" />
        <text x="592" y="344" textAnchor="middle" fill="#fda4af" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          HIGH-FIDELITY KERNEL EVENT
        </text>
        <text x="592" y="372" textAnchor="middle" fill="#e2e8f0" fontSize="10.2" fontFamily={FONT}>
          Legitimate scripts NEVER make amsi.dll writable
        </text>
        <text x="592" y="398" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
          ETW-Ti flags NtProtectVirtualMemory immediately
        </text>
        <text x="592" y="424" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
          Triggers even if caller later restores RX (0x20)
        </text>

        {/* Connector 2 */}
        <line x1="788" y1="228" x2="852" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="amsi2-w2" x1="790" y1="228" x2="850" y2="228" stroke="#f43f5e" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Copy-on-Write Private Page */}
        <g transform="translate(854, 102)">
          <g className="amsi2-right">
            <rect x="0" y="0" width="308" height="368" rx="16" fill="url(#amsi2-slate)" stroke="#f43f5e" strokeWidth="2.4" />
            <rect x="16" y="12" width="276" height="34" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
            <text x="154" y="34" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily={FONT}>
              PRIVATE COW PAGE SPLIT
            </text>

            <rect x="24" y="68" width="260" height="148" rx="10" fill="#090f1a" stroke="#f43f5e" strokeWidth="2" />
            <text x="154" y="96" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700" fontFamily={FONT}>
              WORKING-SET SIDE EFFECT
            </text>

            <g transform="translate(42, 112)">
              <g className="amsi2-cow">
                <rect x="0" y="0" width="224" height="84" rx="8" fill="#450a0a" stroke="#fb7185" strokeWidth="2" />
                <text x="112" y="32" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
                  SHARED → PRIVATE COW
                </text>
                <text x="112" y="58" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
                  Other processes stay untouched
                </text>
              </g>
            </g>

            <rect x="24" y="236" width="260" height="114" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
            <text x="154" y="264" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              MEMORY SCANNER PROOF
            </text>
            <text x="154" y="290" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily={FONT}>
              Moneta / Pe-sieve spots modified
            </text>
            <text x="154" y="314" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              private code page inside amsi.dll
            </text>
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="amsi2-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              RWX UNLOCK
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              T1562.001
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              TELEMETRY: ETW-Ti NtProtectVirtualMemory catches RX-to-RWX flips on signed system DLLs instantly
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Even after the attacker restores PAGE_EXECUTE_READ, the Copy-on-Write dirty flag persists for DFIR
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
