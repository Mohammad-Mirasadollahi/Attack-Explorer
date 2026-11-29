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
    title: 'winword.exe (PID 3820) spawns hidden PowerShell (PID 5412) inside the same memory room as amsi.dll',
    story: 'A covert technician slips out of the executive mail chute onto the workshop floor right beside the built-in X-Ray belt.',
    technical: 'Q4_Budget_Review.docm launches powershell.exe -NoP -W Hidden -Enc on WKS-FIN-09 (logged by Sysmon Event ID 1).',
  },
  {
    id: 1,
    tag: '02',
    title: 'P/Invoke calls LoadLibrary("amsi.dll") and GetProcAddress(hAmsi, "AmsiScanBuffer") in-process',
    story: 'Holding a glowing brass magnifier over the X-Ray cabinet plaque, the technician inspects the live export ledger.',
    technical: 'Because amsi.dll is mapped inside PID 5412 Ring 3 RAM, user-mode code resolves its exports without admin rights.',
  },
  {
    id: 2,
    tag: '03',
    title: 'GetProcAddress returns live virtual address 0x7FF9C2142840 inside read-only amsi.dll!.text',
    story: 'The brass magnifier snaps amber onto the stamped serial coordinates of the 6-pin inspection circuit box.',
    technical: 'Pointer 0x7FF9C2142840 targets the opening 6-byte prologue (4C 8B DC 49 89 5B) currently locked as 0x20 RX.',
  },
  {
    id: 3,
    tag: '04',
    title: 'PowerShell Operational Event ID 4104 reels out the full decoded script block before AMSI is disabled',
    story: 'Overhead, a mechanical paper-tape printer clicks steadily and spools a permanent transcript of the setup plan.',
    technical: 'Script Block Logging decodes -Enc automatically, capturing amsi.dll, AmsiScanBuffer, and GetProcAddress pre-bypass.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'MAIL CHUTE', transform: 'scale(1.24) translate(115px, -16px)' },
  { id: 'X-RAY PLAQUE', transform: 'scale(1.28) translate(-6px, -16px)' },
  { id: 'EID 4104 TAPE', transform: 'scale(1.25) translate(-115px, -22px)' },
];

export function AmsiStep1LookupClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.amsi1-doc'), { y: -38, opacity: 0.2 });
    tl.set(q('.amsi1-mag'), { x: -84, y: 0, opacity: 0.92 });
    tl.set(q('.amsi1-lock'), { scale: 0.78, opacity: 0, transformOrigin: '146px 26px' });
    tl.set(q('.amsi1-w1, .amsi1-w2'), { strokeDasharray: 200, strokeDashoffset: 200 });
    tl.set(q('.amsi1-tape'), { y: 120 });
    tl.set(q('.amsi1-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.amsi1-doc'), { y: 0, opacity: 1, duration: clipPace.travel, ease: 'back.out(1.4)' }, 'b0');
    tl.to(q('.amsi1-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0+=0.15');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.amsi1-mag'), { x: 46, y: 18, duration: clipPace.travel, ease: 'power2.inOut' }, 'b1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.amsi1-lock'), { scale: 1, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.6)' }, 'b2');
    tl.to(q('.amsi1-w2'), { strokeDashoffset: 0, duration: 0.7, ease: 'none' }, 'b2+=0.2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.amsi1-tape'), { y: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b3');
    tl.to(q('.amsi1-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3+=0.2');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-amsi-step1"
      stageLabel="STEP #1"
      mitreId="T1059.001"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Precision workshop cross-section showing executive mail chute spawning hidden PowerShell PID 5412, brass magnifier locking onto AmsiScanBuffer at 0x7FF9C2142840 inside the X-Ray scanner cabinet, and mechanical paper-tape printer logging Event ID 4104"
      >
        <defs>
          <linearGradient id="amsi1-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#162033" />
            <stop offset="100%" stopColor="#0a101d" />
          </linearGradient>
          <linearGradient id="amsi1-steel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <linearGradient id="amsi1-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>
          <pattern id="amsi1-hazard" width="24" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
            <rect width="12" height="14" fill="#f59e0b" />
            <rect x="12" width="12" height="14" fill="#0f172a" />
          </pattern>
          <clipPath id="amsi1-tape-clip">
            <rect x="0" y="0" width="224" height="154" rx="6" />
          </clipPath>
        </defs>

        <FilmBackdrop prefix="amsi1" />

        {/* Glass-Walled Precision Workshop Hall Backdrop */}
        <rect x="24" y="48" width="1152" height="436" rx="14" fill="url(#amsi1-wall)" stroke="#334155" strokeWidth="2" />
        <line x1="28" y1="74" x2="1172" y2="74" stroke="#334155" strokeWidth="5" />
        {[195, 600, 1005].map((lx) => (
          <g key={lx} transform={`translate(${lx}, 74)`}>
            <polygon points="-24,0 24,0 34,15 -34,15" fill="#1e293b" stroke="#475569" strokeWidth="1.4" />
            <rect x="-26" y="15" width="52" height="5" rx="2.5" fill="#fde68a" opacity="0.88" />
          </g>
        ))}
        <rect x="28" y="118" width="1144" height="6" fill="#0284c7" opacity="0.45" />
        <rect x="28" y="130" width="1144" height="5" fill="#b45309" opacity="0.4" />
        <rect x="26" y="424" width="1148" height="58" fill="#0f172a" />
        <rect x="26" y="418" width="1148" height="10" fill="url(#amsi1-hazard)" opacity="0.85" />

        {/* Header */}
        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          WKS-FIN-09 · ENCODED POWERSHELL STAGER &amp; AMSISCANBUFFER ADDRESS LOOKUP
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#38bdf8" fontSize="12" fontFamily={FONT}>
          WINWORD 3820 → PWSH 5412 · 0x7FF9C2142840
        </text>

        {/* LEFT BAY: Executive Mail Chute (winword.exe PID 3820) + Shared Workbench */}
        <g transform="translate(56, 118)">
          {/* Vertical mail chute duct */}
          <rect x="78" y="0" width="124" height="84" rx="4" fill="url(#amsi1-steel)" stroke="#64748b" strokeWidth="2" />
          <text x="140" y="28" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="700" fontFamily={FONT}>
            MAIL CHUTE
          </text>
          <text x="140" y="46" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontFamily={FONT}>
            winword.exe (3820)
          </text>
          <text x="140" y="64" textAnchor="middle" fill="#fde68a" fontSize="8.8" fontFamily={FONT}>
            Q4_Budget_Review.docm
          </text>

          {/* Animated encoded macro packet dropping into workshop console */}
          <g transform="translate(88, 92)">
            <g className="amsi1-doc">
              <rect x="0" y="0" width="104" height="36" rx="6" fill="#450a0a" stroke="#fb7185" strokeWidth="2" />
              <text x="52" y="16" textAnchor="middle" fill="#fef08a" fontSize="9.5" fontWeight="800" fontFamily={FONT}>
                -NoP -W Hidden
              </text>
              <text x="52" y="30" textAnchor="middle" fill="#fda4af" fontSize="9" fontFamily={FONT}>
                -Enc Base64
              </text>
            </g>
          </g>

          {/* Shared Workshop Console (powershell.exe PID 5412) */}
          <rect x="0" y="140" width="280" height="160" rx="10" fill="url(#amsi1-steel)" stroke="#f59e0b" strokeWidth="2.2" />
          <rect x="14" y="152" width="252" height="30" rx="5" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="140" y="171" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700" fontFamily={FONT}>
            WORKBENCH · POWERSHELL (5412)
          </text>
          <rect x="16" y="192" width="248" height="94" rx="6" fill="#090f1a" stroke="#475569" strokeWidth="1.4" />
          <text x="140" y="216" textAnchor="middle" fill="#fef08a" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
            LoadLibrary(&quot;amsi.dll&quot;)
          </text>
          <text x="140" y="238" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700" fontFamily={FONT}>
            GetProcAddress(hAmsi,
          </text>
          <text x="140" y="258" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700" fontFamily={FONT}>
            &quot;AmsiScanBuffer&quot;)
          </text>
          <text x="140" y="278" textAnchor="middle" fill="#7dd3fc" fontSize="9" fontFamily={FONT}>
            Same Ring 3 room · No admin needed
          </text>
        </g>

        {/* Connector 1 */}
        <line x1="338" y1="306" x2="394" y2="306" stroke="#334155" strokeWidth="8" strokeLinecap="round" />
        <line className="amsi1-w1" x1="340" y1="306" x2="392" y2="306" stroke="#f59e0b" strokeWidth="4" strokeDasharray="10 6" />

        {/* CENTER BAY: X-Ray Inspection Belt Cabinet & Brass Serial Plaque */}
        <g transform="translate(396, 136)">
          {/* Cabinet frame & X-Ray tunnel arch */}
          <rect x="0" y="0" width="400" height="282" rx="12" fill="url(#amsi1-steel)" stroke="#38bdf8" strokeWidth="2.4" />
          <rect x="16" y="14" width="368" height="32" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
          <text x="200" y="34" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
            X-RAY CABINET · AMSI.DLL EXPORT TABLE
          </text>

          {/* Conveyor belt rollers along bottom of cabinet */}
          <rect x="18" y="242" width="364" height="26" rx="5" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
          {[42, 92, 142, 192, 242, 292, 342].map((rx) => (
            <circle key={rx} cx={rx} cy="255" r="7" fill="#64748b" stroke="#cbd5e1" strokeWidth="1.2" />
          ))}

          {/* Export Directory Brass Plaque */}
          <rect x="24" y="60" width="352" height="168" rx="8" fill="#090f1a" stroke="#d97706" strokeWidth="2" />
          <text x="44" y="88" fill="#94a3b8" fontSize="10.2" fontFamily={FONT}>
            0x0010 · AmsiInitialize    → 0x7FF9C2141E20
          </text>
          <text x="44" y="114" fill="#94a3b8" fontSize="10.2" fontFamily={FONT}>
            0x0011 · AmsiOpenSession   → 0x7FF9C2142190
          </text>

          {/* Highlighted Target Row: AmsiScanBuffer @ 0x7FF9C2142840 */}
          <rect x="34" y="128" width="332" height="52" rx="7" fill="#1e293b" stroke="#475569" strokeWidth="1.4" />
          <g transform="translate(34, 128)">
            <g className="amsi1-lock">
              <rect x="0" y="0" width="332" height="52" rx="7" fill="#451a03" stroke="#fbbf24" strokeWidth="2.4" />
              <text x="166" y="22" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
                0x0012 · AmsiScanBuffer → 0x7FF9C2142840
              </text>
              <text x="166" y="41" textAnchor="middle" fill="#fda4af" fontSize="9.8" fontWeight="700" fontFamily={FONT}>
                LOCKED: PAGE_EXECUTE_READ (0x20) · 4C 8B DC 49 89 5B
              </text>
            </g>
          </g>

          <text x="44" y="206" fill="#94a3b8" fontSize="10.2" fontFamily={FONT}>
            0x0013 · AmsiScanString    → 0x7FF9C2142B10
          </text>

          {/* Animated Brass Optical Magnifier */}
          <g transform="translate(154, 114)">
            <g className="amsi1-mag">
              <circle cx="0" cy="0" r="34" fill="#38bdf8" fillOpacity="0.16" stroke="url(#amsi1-brass)" strokeWidth="7" />
              <line x1="24" y1="24" x2="54" y2="54" stroke="url(#amsi1-brass)" strokeWidth="10" strokeLinecap="round" />
              <line x1="-14" y1="0" x2="14" y2="0" stroke="#fef08a" strokeWidth="1.6" />
              <line x1="0" y1="-14" x2="0" y2="14" stroke="#fef08a" strokeWidth="1.6" />
            </g>
          </g>
        </g>

        {/* Connector 2 */}
        <line x1="798" y1="306" x2="854" y2="306" stroke="#334155" strokeWidth="8" strokeLinecap="round" />
        <line className="amsi1-w2" x1="800" y1="306" x2="852" y2="306" stroke="#10b981" strokeWidth="4" strokeDasharray="10 6" />

        {/* RIGHT BAY: Overhead Mechanical Paper-Tape Printer (PowerShell EID 4104) */}
        <g transform="translate(856, 136)">
          <rect x="0" y="0" width="292" height="282" rx="12" fill="url(#amsi1-steel)" stroke="#10b981" strokeWidth="2.4" />
          <rect x="16" y="14" width="260" height="32" rx="6" fill="#052e16" stroke="#10b981" strokeWidth="1.2" />
          <text x="146" y="34" textAnchor="middle" fill="#86efac" fontSize="11.2" fontWeight="700" fontFamily={FONT}>
            PAPER-TAPE PRINTER · EID 4104
          </text>

          {/* Brass feed roller */}
          <rect x="26" y="216" width="240" height="14" rx="7" fill="url(#amsi1-brass)" />
          <rect x="18" y="230" width="256" height="38" rx="6" fill="#0f172a" stroke="#475569" />
          <text x="146" y="253" textAnchor="middle" fill="#86efac" fontSize="10" fontWeight="700" fontFamily={FONT}>
            PRE-BYPASS TRANSCRIPT ACTIVE
          </text>

          {/* Clipped unrolling paper tape */}
          <g transform="translate(34, 56)" clipPath="url(#amsi1-tape-clip)">
            <rect x="0" y="0" width="224" height="154" rx="6" fill="#060c17" stroke="#334155" />
            <g className="amsi1-tape">
              <rect x="10" y="8" width="204" height="142" rx="4" fill="#fef9c3" stroke="#ca8a04" strokeWidth="1.5" />
              {[24, 50, 76, 102, 128].map((hy) => (
                <g key={hy}>
                  <circle cx="20" cy={hy} r="3.2" fill="#64748b" />
                  <circle cx="204" cy={hy} r="3.2" fill="#64748b" />
                </g>
              ))}
              <text x="112" y="32" textAnchor="middle" fill="#065f46" fontSize="10.2" fontWeight="800" fontFamily={FONT}>
                PS Operational EID 4104
              </text>
              <text x="112" y="54" textAnchor="middle" fill="#1e293b" fontSize="9.4" fontWeight="700" fontFamily={FONT}>
                PID 5412 · WKS-FIN-09
              </text>
              <text x="112" y="78" textAnchor="middle" fill="#b91c1c" fontSize="9.4" fontWeight="700" fontFamily={FONT}>
                LoadLibrary(&quot;amsi.dll&quot;)
              </text>
              <text x="112" y="100" textAnchor="middle" fill="#b91c1c" fontSize="9.4" fontWeight="700" fontFamily={FONT}>
                GetProcAddress(AmsiScanBuf)
              </text>
              <text x="112" y="122" textAnchor="middle" fill="#0f172a" fontSize="9.2" fontWeight="700" fontFamily={FONT}>
                VA: 0x7FF9C2142840
              </text>
              <text x="112" y="142" textAnchor="middle" fill="#065f46" fontSize="8.8" fontWeight="700" fontFamily={FONT}>
                DECODED BEFORE PATCH ✓
              </text>
            </g>
          </g>
        </g>

        {/* Bottom Forensic Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="amsi1-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="166" height="54" rx="8" fill="#082f49" stroke="#38bdf8" strokeWidth="1.6" />
            <text x="101" y="41" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
              SYSMON 1 + 4104
            </text>
            <text x="101" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              MITRE T1059.001
            </text>
            <text x="204" y="40" fill="#f8fafc" fontSize="13.2" fontWeight="700" fontFamily={FONT}>
              PRE-BYPASS WITNESS: PowerShell EID 4104 logs de-obfuscated P/Invoke lookup of 0x7FF9C2142840
            </text>
            <text x="204" y="66" fill="#fde68a" fontSize="11.2" fontFamily={FONT}>
              Correlate Sysmon EID 1 (winword.exe 3820 → powershell.exe -Enc 5412) with EID 4104 amsi.dll references
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
