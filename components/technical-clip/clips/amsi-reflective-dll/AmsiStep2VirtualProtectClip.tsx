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
  { id: 'BLUE HATCH', transform: 'scale(1.24) translate(100px, -10px)' },
  { id: 'COW FORK', transform: 'scale(1.24) translate(-96px, 24px)' },
  { id: 'RING 0 ETW-TI', transform: 'scale(1.25) translate(-100px, -44px)' },
];

export function AmsiStep2VirtualProtectClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.amsi2-wrench'), { rotation: 0, opacity: 1, transformOrigin: '26px 26px' });
    tl.set(q('.amsi2-seal-l'), { x: 0, y: 0, opacity: 1 });
    tl.set(q('.amsi2-seal-r'), { x: 0, y: 0, opacity: 1 });
    tl.set(q('.amsi2-hatch'), { scaleX: 1, opacity: 0.86, transformOrigin: '0px 92px' });
    tl.set(q('.amsi2-amber-glow'), { opacity: 0 });
    tl.set(q('.amsi2-cow-fork'), { x: -34, opacity: 0.2 });
    tl.set(q('.amsi2-uv-beam'), { strokeDasharray: 260, strokeDashoffset: 260, opacity: 0 });
    tl.set(q('.amsi2-etw-card'), { opacity: 0.35, y: 8 });
    tl.set(q('.amsi2-sigma'), { opacity: 0.28, y: 10 });

    // Beat 01: Sealed blue glass hatch over 6 copper fuses
    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to({}, { duration: clipPace.hold }, 'b0');

    // Beat 02: Brass wrench turns bolt, tamper seal fractures, hatch swings open
    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.amsi2-wrench'), { rotation: -125, duration: clipPace.travel, ease: 'power2.inOut' }, 'b1');
    tl.to(q('.amsi2-seal-l'), { x: -16, y: 18, opacity: 0, duration: 0.55, ease: 'power2.in' }, 'b1+=0.55');
    tl.to(q('.amsi2-seal-r'), { x: 16, y: 18, opacity: 0, duration: 0.55, ease: 'power2.in' }, 'b1+=0.55');
    tl.to(q('.amsi2-hatch'), { scaleX: 0.14, opacity: 0.4, duration: clipPace.travel, ease: 'power2.out' }, 'b1+=0.65');
    tl.to(q('.amsi2-amber-glow'), { opacity: 1, duration: 0.75 }, 'b1+=0.85');

    // Beat 03: Copy-on-Write forks Private 4 KB RWX page for PID 5412
    tl.addLabel('b2', `+=${clipPace.hold}`).call(() => setBeat(2), [], 'b2');
    tl.to(q('.amsi2-cow-fork'), { x: 0, opacity: 1, duration: clipPace.teach, ease: 'power3.out' }, 'b2');

    // Beat 04: Violet UV hinge sensor fires Ring 0 EtwTiLogProtectVM
    tl.addLabel('b3', `+=${clipPace.hold}`).call(() => setBeat(3), [], 'b3');
    tl.to(q('.amsi2-uv-beam'), { strokeDashoffset: 0, opacity: 1, duration: clipPace.travel, ease: 'power2.out' }, 'b3');
    tl.to(q('.amsi2-etw-card'), { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 'b3+=0.25');
    tl.to(q('.amsi2-sigma'), { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 'b3+=0.55');

    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-amsi-step2"
      stageLabel="STEP 02 · VIRTUALPROTECT (0x20 RX -> 0x40 RWX) & ETW-TI"
      mitreId="T1562.001"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="w-full h-full select-none" aria-label="Step 2 VirtualProtect page unlock and Ring 0 ETW-Ti technical diagram">
        <defs>
          <linearGradient id="amsi2-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="55%" stopColor="#ca8a04" />
            <stop offset="100%" stopColor="#854d0e" />
          </linearGradient>
          <linearGradient id="amsi2-glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0369a1" stopOpacity="0.24" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="amsi2" />

        {/* TOP TELEMETRY HEADER */}
        <g transform="translate(28, 20)">
          <rect width="1144" height="44" rx="8" fill="#0d182b" stroke="#78350f" strokeWidth="1.5" />
          <rect x="0" y="0" width="8" height="44" rx="4" fill="#f59e0b" />
          <text x="22" y="27" fill="#f8fafc" fontFamily={FONT} fontSize="13.5" fontWeight="700">
            VirtualProtect(0x7FF9C2142840, 6, PAGE_EXECUTE_READWRITE [0x40], &amp;oldProtect)
          </text>
          <text x="1124" y="27" textAnchor="end" fill="#fbbf24" fontFamily={FONT} fontSize="12.5" fontWeight="700">
            MITRE T1562.001 · KERNEL ETW-TI WITNESS
          </text>
        </g>

        {/* LEFT PANEL: X-RAY SIDE CIRCUIT CABINET, BLUE GLASS HATCH & UV HINGE SENSOR */}
        <g transform="translate(28, 82)">
          <rect width="510" height="432" rx="10" fill="#0d1729" stroke="#f59e0b" strokeWidth="1.6" />
          <rect width="510" height="32" rx="10" fill="#271c0d" />
          <text x="14" y="21" fill="#fbbf24" fontFamily={FONT} fontSize="12" fontWeight="700">
            1 · X-RAY CIRCUIT CAVITY · BLUE GLASS SAFETY HATCH
          </text>

          {/* Violet UV Hinge Sensor mounted top-left of hatch */}
          <g transform="translate(36, 48)">
            <rect width="232" height="44" rx="6" fill="#241136" stroke="#a855f7" strokeWidth="1.6" />
            <circle cx="22" cy="22" r="10" fill="#a855f7" />
            <circle cx="22" cy="22" r="4.5" fill="#f5d0fe" />
            <text x="42" y="19" fill="#e9d5ff" fontFamily={FONT} fontSize="11" fontWeight="700">
              VIOLET UV HINGE SENSOR
            </text>
            <text x="42" y="35" fill="#c084fc" fontFamily={FONT} fontSize="10">
              Ring 0 EtwTiLogProtectVM Trigger
            </text>
          </g>

          {/* Circuit Cabinet Cavity */}
          <g transform="translate(36, 114)">
            <rect width="438" height="206" rx="8" fill="#09101c" stroke="#475569" strokeWidth="2" />

            {/* Amber Unlocked RWX Floodlight */}
            <g className="amsi2-amber-glow">
              <rect x="6" y="6" width="426" height="194" rx="6" fill="#f59e0b" fillOpacity="0.16" stroke="#f59e0b" strokeWidth="1.5" />
              <rect x="26" y="14" width="386" height="10" rx="5" fill="#fbbf24" />
              <text x="219" y="42" textAnchor="middle" fill="#fde047" fontFamily={FONT} fontSize="11" fontWeight="700">
                CAVITY UNLOCKED: PAGE_EXECUTE_READWRITE (0x40 RWX)
              </text>
            </g>

            {/* 6 Live Copper Inspection Fuses (4C 8B DC 49 89 5B) */}
            {['4C', '8B', 'DC', '49', '89', '5B'].map((byte, idx) => {
              const cx = 46 + idx * 68;
              return (
                <g key={byte} transform={`translate(${cx}, 64)`}>
                  <rect x="-18" y="0" width="36" height="102" rx="5" fill="#1e293b" stroke="#64748b" strokeWidth="1.2" />
                  <rect x="-12" y="8" width="24" height="18" rx="3" fill="#d97706" />
                  <rect x="-10" y="28" width="20" height="44" rx="3" fill="#06b6d4" fillOpacity="0.85" />
                  <rect x="-12" y="74" width="24" height="18" rx="3" fill="#d97706" />
                  <text x="0" y="122" textAnchor="middle" fill="#7dd3fc" fontFamily={FONT} fontSize="12" fontWeight="700">
                    {byte}
                  </text>
                </g>
              );
            })}

            {/* Hinged Bolted Blue Safety Glass Cover */}
            <g transform="translate(8, 8)">
              <g className="amsi2-hatch">
                <rect width="422" height="190" rx="6" fill="url(#amsi2-glass)" stroke="#38bdf8" strokeWidth="2.4" />
                <line x1="20" y1="22" x2="96" y2="168" stroke="#bae6fd" strokeOpacity="0.28" strokeWidth="6" />
                <line x1="50" y1="22" x2="126" y2="168" stroke="#bae6fd" strokeOpacity="0.16" strokeWidth="3" />
                <rect x="112" y="76" width="198" height="38" rx="6" fill="#082f49" fillOpacity="0.9" stroke="#38bdf8" strokeWidth="1.2" />
                <text x="211" y="99" textAnchor="middle" fill="#e0f2fe" fontFamily={FONT} fontSize="12" fontWeight="700">
                  0x20 RX SAFETY GLASS
                </text>
              </g>
            </g>

            {/* Hex Brass Lock Bolt + Fracturing Tamper Seal */}
            <g transform="translate(410, 96)">
              <polygon points="0,-16 14,-8 14,8 0,16 -14,8 -14,-8" fill="url(#amsi2-brass)" stroke="#fef08a" strokeWidth="1.4" />
              <circle cx="0" cy="0" r="5" fill="#0f172a" />
            </g>
            <rect className="amsi2-seal-l" x="386" y="132" width="22" height="12" rx="2" fill="#38bdf8" />
            <rect className="amsi2-seal-r" x="410" y="132" width="22" height="12" rx="2" fill="#0284c7" />

            {/* Forged Brass Master Wrench */}
            <g transform="translate(384, 70)">
              <g className="amsi2-wrench">
                <circle cx="26" cy="26" r="17" fill="none" stroke="url(#amsi2-brass)" strokeWidth="7" />
                <rect x="20" y="40" width="12" height="72" rx="5" fill="url(#amsi2-brass)" />
                <circle cx="26" cy="112" r="9" fill="none" stroke="url(#amsi2-brass)" strokeWidth="4" />
              </g>
            </g>
          </g>

          {/* Bottom Syscall Explanation */}
          <g transform="translate(36, 338)">
            <rect width="438" height="74" rx="7" fill="#0a1322" stroke="#334155" strokeWidth="1.2" />
            <text x="14" y="22" fill="#fbbf24" fontFamily={FONT} fontSize="11.5" fontWeight="700">
              SYSCALL TRANSITION (RING 3 -&gt; RING 0)
            </text>
            <text x="14" y="43" fill="#e2e8f0" fontFamily={FONT} fontSize="11">
              kernel32!VirtualProtect -&gt; ntdll!NtProtectVirtualMemory
            </text>
            <text x="14" y="62" fill="#94a3b8" fontFamily={FONT} fontSize="10.5">
              Target VA: 0x7FF9C2142840 · RegionSize: 0x1000 (4 KB)
            </text>
          </g>
        </g>

        {/* VIOLET UV FORENSIC LASER CONNECTING HINGE SENSOR THROUGH GUTTER TO RING 0 ETW-TI */}
        <path
          className="amsi2-uv-beam"
          d="M296 152 L547 152 L547 412 L556 412"
          stroke="#a855f7"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* RIGHT TOP PANEL: COPY-ON-WRITE 4 KB PRIVATE PAGE FORK */}
        <g transform="translate(556, 82)">
          <rect width="616" height="218" rx="10" fill="#0d1729" stroke="#f59e0b" strokeWidth="1.5" />
          <rect width="616" height="32" rx="10" fill="#271c0d" />
          <text x="14" y="21" fill="#fbbf24" fontFamily={FONT} fontSize="12" fontWeight="700">
            2 · WINDOWS MEMORY MANAGER :: COPY-ON-WRITE (CoW) SPLIT
          </text>

          {/* Shared SEC_IMAGE Clean Plate */}
          <g transform="translate(18, 48)">
            <rect width="274" height="148" rx="8" fill="#09211b" stroke="#10b981" strokeWidth="1.6" />
            <text x="14" y="24" fill="#34d399" fontFamily={FONT} fontSize="11.5" fontWeight="700">
              SHARED SEC_IMAGE (UNTOUCHED)
            </text>
            <text x="14" y="46" fill="#e2e8f0" fontFamily={FONT} fontSize="11">
              File: System32\amsi.dll
            </text>
            <text x="14" y="68" fill="#6ee7b7" fontFamily={FONT} fontSize="11" fontWeight="700">
              Prot: PAGE_EXECUTE_READ (0x20)
            </text>
            <text x="14" y="90" fill="#cbd5e1" fontFamily={FONT} fontSize="11">
              Hex:  4C 8B DC 49 89 5B
            </text>
            <rect x="14" y="106" width="246" height="28" rx="4" fill="#064e3b" />
            <text x="137" y="124" textAnchor="middle" fill="#d1fae5" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              ALL OTHER PROCESSES STAY CLEAN
            </text>
          </g>

          {/* Split Arrow */}
          <path d="M294 122 L322 122" stroke="#f59e0b" strokeWidth="3" />
          <polygon points="316,115 316,129 326,122" fill="#f59e0b" />

          {/* Private Forked CoW Page for PID 5412 */}
          <g transform="translate(328, 48)">
            <g className="amsi2-cow-fork">
              <rect width="270" height="148" rx="8" fill="#2a1a0a" stroke="#f59e0b" strokeWidth="2" />
              <text x="14" y="24" fill="#fde047" fontFamily={FONT} fontSize="11.5" fontWeight="700">
                PRIVATE CoW FORK · PID 5412
              </text>
              <text x="14" y="46" fill="#fef3c7" fontFamily={FONT} fontSize="11">
                Base: 0x7FF9C2142840 (4 KB)
              </text>
              <text x="14" y="68" fill="#fb923c" fontFamily={FONT} fontSize="11" fontWeight="700">
                Prot: PAGE_EXECUTE_READWRITE 0x40
              </text>
              <text x="14" y="90" fill="#fde68a" fontFamily={FONT} fontSize="11">
                Working Set: Private / Dirty
              </text>
              <rect x="14" y="106" width="242" height="28" rx="4" fill="#92400e" />
              <text x="135" y="124" textAnchor="middle" fill="#fef08a" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                WRITABLE WINDOW OPENED FOR PATCH
              </text>
            </g>
          </g>
        </g>

        {/* RIGHT BOTTOM PANEL: RING 0 ETW THREAT INTELLIGENCE RAW TELEMETRY */}
        <g transform="translate(556, 316)">
          <g className="amsi2-etw-card">
            <rect width="616" height="198" rx="10" fill="#170e26" stroke="#a855f7" strokeWidth="1.8" />
            <rect width="616" height="32" rx="10" fill="#2d164a" />
            <text x="14" y="21" fill="#e9d5ff" fontFamily={FONT} fontSize="12" fontWeight="700">
              3 · RING 0 WITNESS :: Microsoft-Windows-Threat-Intelligence
            </text>

            <g transform="translate(18, 46)">
              <text x="0" y="18" fill="#d8b4fe" fontFamily={FONT} fontSize="12" fontWeight="700">
                EventName:        EtwTiLogProtectVM  (KERNEL-MODE — IMMUNE IN RING 3)
              </text>
              <text x="0" y="42" fill="#e2e8f0" fontFamily={FONT} fontSize="11.5">
                CallingProcessId: <tspan fill="#fde047" fontWeight="700">5412</tspan> (powershell.exe)   ·   TargetProcessId: <tspan fill="#fde047" fontWeight="700">5412</tspan>
              </text>
              <text x="0" y="66" fill="#e2e8f0" fontFamily={FONT} fontSize="11.5">
                TargetModule:     <tspan fill="#7dd3fc" fontWeight="700">C:\Windows\System32\amsi.dll</tspan>
              </text>
              <text x="0" y="90" fill="#e2e8f0" fontFamily={FONT} fontSize="11.5">
                BaseAddress:      <tspan fill="#fbbf24" fontWeight="700">0x7FF9C2142840</tspan>   ·   RegionSize: <tspan fill="#fbbf24">0x1000</tspan>
              </text>
              <rect x="0" y="106" width="580" height="30" rx="5" fill="#3b0764" stroke="#c084fc" strokeWidth="1.2" />
              <text x="14" y="125" fill="#f5d0fe" fontFamily={FONT} fontSize="11.5" fontWeight="700">
                OldProtection: 0x20 (PAGE_EXECUTE_READ)  --&gt;  NewProtection: 0x40 (RWX)
              </text>
            </g>
          </g>
        </g>

        {/* BOTTOM SIGMA RULE BAR */}
        <g transform="translate(28, 530)">
          <g className="amsi2-sigma">
            <rect width="1144" height="88" rx="10" fill="#0b1726" stroke="#a855f7" strokeWidth="1.5" />
            <rect x="0" y="0" width="184" height="88" rx="10" fill="#3b0764" />
            <text x="92" y="38" textAnchor="middle" fill="#e9d5ff" fontFamily={FONT} fontSize="12" fontWeight="700">
              SIGMA / ETW-TI
            </text>
            <text x="92" y="58" textAnchor="middle" fill="#f5d0fe" fontFamily={FONT} fontSize="11">
              CRITICAL KERNEL HIT
            </text>

            <text x="204" y="28" fill="#fde047" fontFamily={FONT} fontSize="12" fontWeight="700">
              Provider: Microsoft-Windows-Threat-Intelligence  |  Event: EtwTiLogProtectVM
            </text>
            <text x="204" y="50" fill="#e9d5ff" fontFamily={FONT} fontSize="12" fontWeight="700">
              TargetModule|endswith: &apos;\amsi.dll&apos;  AND  OldProtection: &apos;0x20&apos;  AND  NewProtection: &apos;0x40&apos;
            </text>
            <text x="204" y="72" fill="#cbd5e1" fontFamily={FONT} fontSize="11.5">
              Even if user-mode ETW/AMSI is later blinded, kernel Ring 0 already emitted this immutable protection flip.
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
