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
    title: 'Signed amsi.dll!.text at 0x7FF9C2142840 is bolted shut as PAGE_EXECUTE_READ (0x20 RX)',
    story: 'Six glowing copper inspection fuses sit locked behind a heavy bolted blue safety glass hatch on the X-Ray cabinet.',
    technical: 'Direct writes to 0x7FF9C2142840 trigger STATUS_ACCESS_VIOLATION because shared SEC_IMAGE code pages block writes.',
  },
  {
    id: 1,
    tag: '02',
    title: 'PowerShell invokes VirtualProtect(0x7FF9C2142840, 6, 0x40 RWX, &oldProtect) to unlock writes',
    story: 'Fitting a brass master wrench onto the hex lock bolt, the technician cracks the blue tamper seal and swings the glass hatch open.',
    technical: 'kernel32!VirtualProtect calls ntdll!NtProtectVirtualMemory to flip the 4 KB page from 0x20 RX to 0x40 RWX.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Windows Copy-on-Write forks a private writable 4 KB page for PID 5412 alone while other processes stay clean',
    story: 'An amber unlocked glow floods the open fuse cavity as a private writable tray slides out for this workshop bench only.',
    technical: 'Modifying a shared file-backed DLL breaks working-set sharing, permanently stamping PID 5412 with a dirty private page.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Kernel ETW Threat Intelligence fires EtwTiLogProtectVM the instant amsi.dll flips RX to RWX',
    story: 'A hidden violet ultraviolet sensor mounted on the hatch hinge flashes an unstoppable forensic beam straight up to Ring 0.',
    technical: 'Ring 0 Microsoft-Windows-Threat-Intelligence logs OldProtection=0x20 -> NewProtection=0x40 on System32\\amsi.dll.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'BLUE HATCH', transform: 'scale(1.26) translate(95px, -16px)' },
  { id: 'UV HINGE', transform: 'scale(1.3) translate(110px, 46px)' },
  { id: 'COW FORK', transform: 'scale(1.25) translate(-115px, -18px)' },
];

export function AmsiStep2VirtualProtectClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.amsi2-wrench'), { rotation: 0, opacity: 0.95, transformOrigin: '24px 20px' });
    tl.set(q('.amsi2-seal'), { opacity: 1, scale: 1, transformOrigin: '16px 8px' });
    tl.set(q('.amsi2-hatch'), { scaleX: 1, opacity: 0.82, transformOrigin: '0px 95px' });
    tl.set(q('.amsi2-amber-glow'), { opacity: 0 });
    tl.set(q('.amsi2-uv-beam'), { opacity: 0, scaleY: 0.2, transformOrigin: '24px 120px' });
    tl.set(q('.amsi2-w1'), { strokeDasharray: 200, strokeDashoffset: 200 });
    tl.set(q('.amsi2-cow-fork'), { x: -42, opacity: 0 });
    tl.set(q('.amsi2-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.amsi2-wrench'), { rotation: -125, duration: 0.8, ease: 'power2.inOut' }, 'b1');
    tl.to(q('.amsi2-seal'), { opacity: 0, scale: 1.35, duration: 0.35, ease: 'power2.out' }, 'b1+=0.45');
    tl.to(q('.amsi2-hatch'), { scaleX: 0.14, opacity: 0.45, duration: 0.75, ease: 'power2.out' }, 'b1+=0.55');
    tl.to(q('.amsi2-amber-glow'), { opacity: 1, duration: 0.5, ease: 'power2.out' }, 'b1+=0.6');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.amsi2-w1'), { strokeDashoffset: 0, duration: 0.7, ease: 'none' }, 'b2');
    tl.to(q('.amsi2-cow-fork'), { x: 0, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.4)' }, 'b2+=0.25');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.amsi2-uv-beam'), { opacity: 0.9, scaleY: 1, duration: 0.55, ease: 'power2.out' }, 'b3');
    tl.to(q('.amsi2-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3+=0.2');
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
        aria-label="X-Ray side circuit cabinet showing forged brass master wrench unbolting the blue safety glass hatch at 0x7FF9C2142840, fracturing the tamper seal to expose six copper fuses under amber RWX glow, triggering violet UV Ring 0 EtwTiLogProtectVM beacon and Copy-on-Write 4 KB page split"
      >
        <defs>
          <linearGradient id="amsi2-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#162033" />
            <stop offset="100%" stopColor="#0a101d" />
          </linearGradient>
          <linearGradient id="amsi2-steel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <linearGradient id="amsi2-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>
          <linearGradient id="amsi2-copper" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fed7aa" />
            <stop offset="45%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#7c2d12" />
          </linearGradient>
          <linearGradient id="amsi2-uv" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#7e22ce" stopOpacity="0.12" />
          </linearGradient>
          <pattern id="amsi2-hazard" width="24" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
            <rect width="12" height="14" fill="#f59e0b" />
            <rect x="12" width="12" height="14" fill="#0f172a" />
          </pattern>
        </defs>

        <FilmBackdrop prefix="amsi2" />

        {/* Precision Workshop Backdrop */}
        <rect x="24" y="48" width="1152" height="436" rx="14" fill="url(#amsi2-wall)" stroke="#334155" strokeWidth="2" />
        <line x1="28" y1="74" x2="1172" y2="74" stroke="#334155" strokeWidth="5" />
        <rect x="26" y="424" width="1148" height="58" fill="#0f172a" />
        <rect x="26" y="418" width="1148" height="10" fill="url(#amsi2-hazard)" opacity="0.85" />

        {/* Header */}
        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          VIRTUALPROTECT UNLOCK · 0x7FF9C2142840 (0x20 RX → 0x40 RWX) &amp; COPY-ON-WRITE FORK
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#c084fc" fontSize="12" fontFamily={FONT}>
          RING 0 ETWTILOGPROTECTVM · PID 5412
        </text>

        {/* TOP-LEFT RING 0 CONTROL ROOM SENSOR (EtwTiLogProtectVM) */}
        <g transform="translate(66, 62)">
          <rect x="0" y="0" width="276" height="62" rx="8" fill="#2e1065" stroke="#a855f7" strokeWidth="2.2" />
          <text x="138" y="25" textAnchor="middle" fill="#e9d5ff" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
            RING 0 · EtwTiLogProtectVM
          </text>
          <text x="138" y="46" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontFamily={FONT}>
            amsi.dll 0x20 (RX) → 0x40 (RWX)
          </text>
        </g>

        {/* Violet UV Hinge Laser Beam shooting straight up from hinge */}
        <g transform="translate(152, 124)">
          <g className="amsi2-uv-beam">
            <polygon points="10,120 38,120 62,0 -14,0" fill="url(#amsi2-uv)" />
          </g>
        </g>

        {/* LEFT/CENTER: X-Ray Side Circuit Cabinet with Bolted Blue Glass Safety Hatch */}
        <g transform="translate(140, 178)">
          {/* Outer steel cabinet housing */}
          <rect x="0" y="0" width="460" height="240" rx="12" fill="url(#amsi2-steel)" stroke="#38bdf8" strokeWidth="2.4" />
          <rect x="16" y="14" width="428" height="30" rx="5" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
          <text x="230" y="34" textAnchor="middle" fill="#7dd3fc" fontSize="11.2" fontWeight="700" fontFamily={FONT}>
            X-RAY SIDE CIRCUIT CABINET · 0x7FF9C2142840
          </text>

          {/* Violet UV Hinge Sensor mounted on upper-left hinge */}
          <circle cx="34" cy="64" r="11" fill="#a855f7" stroke="#f3e8ff" strokeWidth="2" />
          <text x="54" y="68" fill="#e9d5ff" fontSize="9.2" fontWeight="700" fontFamily={FONT}>
            UV HINGE SENSOR
          </text>

          {/* Recessed Fuse Cavity Interior */}
          <rect x="28" y="78" width="380" height="142" rx="8" fill="#090f1a" stroke="#475569" strokeWidth="1.8" />

          {/* Amber Unlocked RWX Glow Overlay inside cavity */}
          <g transform="translate(28, 78)">
            <g className="amsi2-amber-glow">
              <rect x="0" y="0" width="380" height="142" rx="8" fill="#451a03" fillOpacity="0.62" stroke="#f59e0b" strokeWidth="2.4" />
              <text x="190" y="24" textAnchor="middle" fill="#fef08a" fontSize="10.8" fontWeight="800" fontFamily={FONT}>
                UNLOCKED · PAGE_EXECUTE_READWRITE (0x40)
              </text>
            </g>
          </g>

          {/* Six Live Glowing Copper Inspection Fuses (4C 8B DC 49 89 5B) */}
          {['4C', '8B', 'DC', '49', '89', '5B'].map((byteHex, idx) => {
            const fx = 62 + idx * 54;
            return (
              <g key={byteHex + idx} transform={`translate(${fx}, 116)`}>
                <rect x="-13" y="0" width="26" height="72" rx="6" fill="url(#amsi2-copper)" stroke="#fdba74" strokeWidth="1.6" />
                <rect x="-10" y="18" width="20" height="36" rx="3" fill="#0891b2" fillOpacity="0.78" />
                <text x="0" y="40" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontWeight="800" fontFamily={FONT}>
                  {byteHex}
                </text>
                <text x="0" y="88" textAnchor="middle" fill="#94a3b8" fontSize="8.8" fontFamily={FONT}>
                  PIN {idx + 1}
                </text>
              </g>
            );
          })}

          {/* Bolted Blue Glass Safety Hatch swinging open on left hinge */}
          <g transform="translate(28, 78)">
            <g className="amsi2-hatch">
              <rect x="0" y="0" width="380" height="142" rx="8" fill="#0284c7" fillOpacity="0.46" stroke="#38bdf8" strokeWidth="3" />
              <line x1="24" y1="18" x2="112" y2="124" stroke="#bae6fd" strokeWidth="4" opacity="0.28" />
              <line x1="64" y1="18" x2="152" y2="124" stroke="#bae6fd" strokeWidth="2" opacity="0.22" />
              <text x="190" y="68" textAnchor="middle" fill="#e0f2fe" fontSize="13" fontWeight="800" fontFamily={FONT}>
                BLUE SAFETY GLASS HATCH
              </text>
              <text x="190" y="92" textAnchor="middle" fill="#bae6fd" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
                PAGE_EXECUTE_READ (0x20 RX) · BOLTED
              </text>
              {/* Right-side Hex Lock Bolt */}
              <polygon points="356,58 368,65 368,79 356,86 344,79 344,65" fill="url(#amsi2-brass)" stroke="#fef08a" strokeWidth="1.5" />
            </g>
          </g>

          {/* Blue Tamper Seal Strip across right latch */}
          <g transform="translate(392, 178)">
            <g className="amsi2-seal">
              <rect x="0" y="0" width="34" height="16" rx="3" fill="#06b6d4" stroke="#e0f2fe" strokeWidth="1.4" />
              <text x="17" y="11" textAnchor="middle" fill="#082f49" fontSize="7.5" fontWeight="800" fontFamily={FONT}>
                SEAL
              </text>
            </g>
          </g>

          {/* Forged Brass Master Wrench turning the hex bolt */}
          <g transform="translate(360, 130)">
            <g className="amsi2-wrench">
              <circle cx="24" cy="20" r="16" fill="url(#amsi2-brass)" stroke="#fef08a" strokeWidth="1.6" />
              <circle cx="24" cy="20" r="7" fill="#0f172a" />
              <rect x="34" y="13" width="96" height="14" rx="5" fill="url(#amsi2-brass)" stroke="#fef08a" strokeWidth="1.2" />
              <text x="84" y="8" textAnchor="middle" fill="#fef08a" fontSize="8.8" fontWeight="700" fontFamily={FONT}>
                VirtualProtect
              </text>
            </g>
          </g>
        </g>

        {/* Connector to Copy-on-Write Fork */}
        <line x1="604" y1="296" x2="682" y2="296" stroke="#334155" strokeWidth="8" strokeLinecap="round" />
        <line className="amsi2-w1" x1="606" y1="296" x2="680" y2="296" stroke="#f59e0b" strokeWidth="4" strokeDasharray="10 6" />

        {/* RIGHT BAY: Windows Copy-on-Write Private Page Fork */}
        <g transform="translate(686, 128)">
          <rect x="0" y="0" width="462" height="290" rx="12" fill="url(#amsi2-steel)" stroke="#f59e0b" strokeWidth="2.4" />
          <rect x="16" y="14" width="430" height="32" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="231" y="34" textAnchor="middle" fill="#fde68a" fontSize="11.2" fontWeight="700" fontFamily={FONT}>
            KERNEL MEMORY MANAGER · COPY-ON-WRITE FORK
          </text>

          {/* Shared Clean SEC_IMAGE Page (All other processes stay clean) */}
          <rect x="22" y="62" width="418" height="84" rx="8" fill="#052e16" stroke="#10b981" strokeWidth="1.8" />
          <text x="231" y="88" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="800" fontFamily={FONT}>
            SHARED CLEAN PAGE · SYSTEM32\AMSI.DLL
          </text>
          <text x="231" y="110" textAnchor="middle" fill="#e2e8f0" fontSize="9.8" fontFamily={FONT}>
            All other Windows processes stay PAGE_EXECUTE_READ (0x20)
          </text>
          <text x="231" y="130" textAnchor="middle" fill="#86efac" fontSize="9.4" fontFamily={FONT}>
            Disk image untouched · Original bytes intact
          </text>

          {/* Forked Private Writable CoW Page for PID 5412 alone */}
          <g transform="translate(22, 162)">
            <g className="amsi2-cow-fork">
              <rect x="0" y="0" width="418" height="110" rx="8" fill="#450a0a" stroke="#f59e0b" strokeWidth="2.4" />
              <text x="209" y="28" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
                PRIVATE CoW 4 KB FORK · PID 5412 ONLY
              </text>
              <text x="209" y="54" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
                VA 0x7FF9C2142840 · PAGE_EXECUTE_READWRITE (0x40)
              </text>
              <text x="209" y="78" textAnchor="middle" fill="#e2e8f0" fontSize="9.6" fontFamily={FONT}>
                Ready for 6-byte Marshal.Copy overwrite in Step #3
              </text>
              <text x="209" y="98" textAnchor="middle" fill="#fde68a" fontSize="9.4" fontWeight="700" fontFamily={FONT}>
                Permanent dirty working-set flag left for EDR audit!
              </text>
            </g>
          </g>
        </g>

        {/* Bottom Forensic Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="amsi2-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#a855f7" strokeWidth="2.4" />
            <rect x="18" y="18" width="166" height="54" rx="8" fill="#3b0764" stroke="#c084fc" strokeWidth="1.6" />
            <text x="101" y="41" textAnchor="middle" fill="#f3e8ff" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
              ETW-TI KERNEL
            </text>
            <text x="101" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              MITRE T1562.001
            </text>
            <text x="204" y="40" fill="#f8fafc" fontSize="13.2" fontWeight="700" fontFamily={FONT}>
              TAMPER-RESISTANT SIGNAL: EtwTiLogProtectVM catches 0x20 RX → 0x40 RWX on amsi.dll in Ring 0
            </text>
            <text x="204" y="66" fill="#fde68a" fontSize="11.2" fontFamily={FONT}>
              User-mode AMSI patches cannot silence Ring 0 ETW-Ti or erase the Copy-on-Write private page split
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
