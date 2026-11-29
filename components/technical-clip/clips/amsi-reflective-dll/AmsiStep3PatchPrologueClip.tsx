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
    title: 'Inside the unlocked 4 KB page at 0x7FF9C2142840, Marshal.Copy pulls out the 6 original prologue bytes',
    story: 'Inside the wide-open X-Ray side circuit box, the technician pulls out all six live glowing copper inspection fuses.',
    technical: 'Removes clean prologue 4C 8B DC 49 89 5B (mov r11, rsp; mov [r11+8], rbx) at the start of AmsiScanBuffer.',
  },
  {
    id: 1,
    tag: '02',
    title: 'A 6-byte short-circuit stub (B8 57 00 07 80 C3) seats into the sockets and severs the Defender alarm cable',
    story: 'A single solid six-pin brass U-jumper snaps into slots 1–6; the overhead copper cable to the elevated watchtower goes dark.',
    technical: 'Decodes to mov eax, 0x80070057 (E_INVALIDARG); ret — exiting on instruction 1 before MpOav.dll is ever invoked.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Incoming scan pulses bounce back as E_INVALIDARG while VirtualProtect swings the glass hatch shut again',
    story: 'A red test pulse hits the rigged brass jumper and bounces away as an instant skip while the blue glass cover re-locks.',
    technical: 'Restoring PAGE_EXECUTE_READ (0x20) hides writable code pages, yet the private Copy-on-Write page remains dirty.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Comparing live amsi.dll!.text bytes against clean System32\\amsi.dll on disk proves the 6-byte sabotage',
    story: 'Upstairs the security watchtower reads all clear, but checking live pins against the factory blueprint spots the brass jumper.',
    technical: 'EDR memory integrity audits catch B8 57 00 07 80 C3 != 4C 8B DC 49 89 5B plus EtwTiLogProtectVM 0x40 -> 0x20.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: '6-PIN RACK', transform: 'scale(1.28) translate(75px, -16px)' },
  { id: 'DEAD CABLE', transform: 'scale(1.26) translate(-45px, 24px)' },
  { id: 'WATCHTOWER', transform: 'scale(1.26) translate(-120px, -14px)' },
];

export function AmsiStep3PatchPrologueClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.amsi3-fuses'), { y: 0, opacity: 1 });
    tl.set(q('.amsi3-jumper'), { y: -96, opacity: 0 });
    tl.set(q('.amsi3-cable-live'), { opacity: 1 });
    tl.set(q('.amsi3-tower-blind'), { opacity: 0 });
    tl.set(q('.amsi3-pulse'), { x: -135, y: 0, opacity: 0 });
    tl.set(q('.amsi3-relock-glass'), { opacity: 0 });
    tl.set(q('.amsi3-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.amsi3-fuses'), { y: -88, opacity: 0.14, duration: clipPace.travel, ease: 'power2.inOut' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.amsi3-jumper'), { y: 0, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.4)' }, 'b1');
    tl.to(q('.amsi3-cable-live'), { opacity: 0, duration: 0.45, ease: 'power2.out' }, 'b1+=0.35');
    tl.to(q('.amsi3-tower-blind'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b1+=0.45');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.amsi3-pulse'), { x: 0, opacity: 1, duration: 0.55, ease: 'power2.out' }, 'b2');
    tl.to(q('.amsi3-pulse'), { x: -120, y: -38, opacity: 0.25, duration: 0.65, ease: 'power2.in' }, 'b2+=0.6');
    tl.to(q('.amsi3-relock-glass'), { opacity: 0.55, duration: 0.6, ease: 'power2.out' }, 'b2+=0.45');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.amsi3-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-amsi-step3"
      stageLabel="STEP #3"
      mitreId="T1562.001"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Open X-Ray 6-pin circuit rack showing all six copper fuses lifting out, a solid six-pin brass U-shaped jumper seating B8 57 00 07 80 C3, the overhead copper cable to the elevated Defender watchtower going dark, a contraband pulse bouncing back as E_INVALIDARG, and the blue glass hatch re-closing"
      >
        <defs>
          <linearGradient id="amsi3-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#162033" />
            <stop offset="100%" stopColor="#0a101d" />
          </linearGradient>
          <linearGradient id="amsi3-steel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <linearGradient id="amsi3-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>
          <linearGradient id="amsi3-copper" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fed7aa" />
            <stop offset="45%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#7c2d12" />
          </linearGradient>
          <pattern id="amsi3-hazard" width="24" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
            <rect width="12" height="14" fill="#f59e0b" />
            <rect x="12" width="12" height="14" fill="#0f172a" />
          </pattern>
        </defs>

        <FilmBackdrop prefix="amsi3" />

        {/* Workshop Backdrop */}
        <rect x="24" y="48" width="1152" height="436" rx="14" fill="url(#amsi3-wall)" stroke="#334155" strokeWidth="2" />
        <line x1="28" y1="74" x2="1172" y2="74" stroke="#334155" strokeWidth="5" />
        <rect x="26" y="424" width="1148" height="58" fill="#0f172a" />
        <rect x="26" y="418" width="1148" height="10" fill="url(#amsi3-hazard)" opacity="0.85" />

        {/* Header */}
        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          6-BYTE PROLOGUE SWAP · 4C 8B DC 49 89 5B → B8 57 00 07 80 C3 (E_INVALIDARG; RET)
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#fb7185" fontSize="12" fontFamily={FONT}>
          0x7FF9C2142840 · MPOAV.DLL SILENCED
        </text>

        {/* Overhead Copper Alarm Cable climbing from Fuse Rack to Elevated Watchtower */}
        <path
          d="M 622 252 C 710 252, 710 156, 822 156"
          fill="none"
          stroke="#334155"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <g className="amsi3-cable-live">
          <path
            d="M 622 252 C 710 252, 710 156, 822 156"
            fill="none"
            stroke="#06b6d4"
            strokeWidth="5"
            strokeDasharray="12 8"
            strokeLinecap="round"
          />
          <text x="720" y="138" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="700" fontFamily={FONT}>
            LIVE ALARM WIRE
          </text>
        </g>

        {/* LEFT/CENTER: Open 6-Pin X-Ray Circuit Rack on Workbench */}
        <g transform="translate(178, 174)">
          <rect x="0" y="0" width="444" height="244" rx="12" fill="url(#amsi3-steel)" stroke="#fb7185" strokeWidth="2.4" />
          <rect x="16" y="14" width="412" height="32" rx="6" fill="#450a0a" stroke="#fb7185" strokeWidth="1.2" />
          <text x="222" y="35" textAnchor="middle" fill="#fda4af" fontSize="11.2" fontWeight="700" fontFamily={FONT}>
            AMSISCANBUFFER 6-PIN SOCKET RACK · 0x7FF9C2142840
          </text>

          {/* Ceramic insulator socket bed */}
          <rect x="26" y="62" width="392" height="164" rx="8" fill="#090f1a" stroke="#475569" strokeWidth="1.8" />
          <rect x="44" y="176" width="356" height="24" rx="5" fill="#1e293b" stroke="#64748b" />

          {/* Six Glowing Copper Inspection Fuses lifting out */}
          <g className="amsi3-fuses">
            {['4C', '8B', 'DC', '49', '89', '5B'].map((b, i) => {
              const x = 76 + i * 58;
              return (
                <g key={b + i} transform={`translate(${x}, 98)`}>
                  <rect x="-15" y="0" width="30" height="78" rx="6" fill="url(#amsi3-copper)" stroke="#fdba74" strokeWidth="1.6" />
                  <rect x="-11" y="18" width="22" height="42" rx="3" fill="#0891b2" fillOpacity="0.82" />
                  <text x="0" y="44" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="800" fontFamily={FONT}>
                    {b}
                  </text>
                </g>
              );
            })}
          </g>

          {/* Solid 6-Pin Brass U-Shaped Short-Circuit Jumper seating into slots 1-6 */}
          <g className="amsi3-jumper">
            {/* 6 brass underside pins */}
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const x = 76 + i * 58;
              return (
                <rect
                  key={i}
                  x={x - 10}
                  y="146"
                  width="20"
                  height="36"
                  rx="4"
                  fill="url(#amsi3-brass)"
                  stroke="#fef08a"
                  strokeWidth="1.2"
                />
              );
            })}
            {/* Solid brass top bridge bar */}
            <rect x="54" y="102" width="336" height="48" rx="8" fill="url(#amsi3-brass)" stroke="#fef08a" strokeWidth="2.2" />
            <rect x="64" y="110" width="316" height="32" rx="5" fill="#450a0a" />
            <text x="222" y="131" textAnchor="middle" fill="#fef08a" fontSize="12.5" fontWeight="800" fontFamily={FONT}>
              B8 57 00 07 80 C3  (E_INVALIDARG; RET)
            </text>
          </g>

          {/* Re-locked Blue Safety Glass Cover fading back over sockets */}
          <g className="amsi3-relock-glass">
            <rect x="26" y="62" width="392" height="164" rx="8" fill="#0284c7" fillOpacity="0.44" stroke="#38bdf8" strokeWidth="2.6" />
            <rect x="114" y="72" width="216" height="24" rx="5" fill="#082f49" stroke="#38bdf8" />
            <text x="222" y="88" textAnchor="middle" fill="#7dd3fc" fontSize="9.8" fontWeight="700" fontFamily={FONT}>
              RE-LOCKED: 0x20 RX (CoW DIRTY)
            </text>
          </g>
        </g>

        {/* Incoming Contraband Test Pulse bouncing back off the brass jumper */}
        <g transform="translate(184, 302)">
          <g className="amsi3-pulse">
            <rect x="-126" y="-26" width="122" height="52" rx="8" fill="#450a0a" stroke="#fb7185" strokeWidth="2.2" />
            <text x="-65" y="-4" textAnchor="middle" fill="#fef08a" fontSize="10" fontWeight="800" fontFamily={FONT}>
              SCAN PULSE ↩
            </text>
            <text x="-65" y="14" textAnchor="middle" fill="#fda4af" fontSize="9.2" fontWeight="700" fontFamily={FONT}>
              E_INVALIDARG SKIP
            </text>
          </g>
        </g>

        {/* RIGHT BAY: Elevated Security Watchtower Booth (MpOav.dll / Defender) */}
        <g transform="translate(824, 96)">
          {/* Twin steel stanchion legs */}
          <rect x="44" y="212" width="24" height="110" fill="#1e293b" stroke="#475569" strokeWidth="1.6" />
          <rect x="240" y="212" width="24" height="110" fill="#1e293b" stroke="#475569" strokeWidth="1.6" />
          <line x1="68" y1="264" x2="240" y2="264" stroke="#475569" strokeWidth="6" />

          {/* Watchtower glass cabin */}
          <rect x="0" y="18" width="308" height="196" rx="12" fill="url(#amsi3-steel)" stroke="#10b981" strokeWidth="2.4" />
          <rect x="18" y="34" width="272" height="32" rx="6" fill="#052e16" stroke="#10b981" strokeWidth="1.2" />
          <text x="154" y="55" textAnchor="middle" fill="#86efac" fontSize="11.2" fontWeight="700" fontFamily={FONT}>
            WATCHTOWER · DEFENDER (MPOAV.DLL)
          </text>

          {/* Siren dome on roof (dark) */}
          <rect x="128" y="0" width="52" height="18" rx="6" fill="#334155" stroke="#64748b" />

          {/* Console readout */}
          <rect x="26" y="80" width="256" height="116" rx="8" fill="#060c17" stroke="#334155" strokeWidth="1.6" />
          <text x="154" y="114" textAnchor="middle" fill="#38bdf8" fontSize="11" fontWeight="700" fontFamily={FONT}>
            AWAITING AMSI SCAN BUFFERS...
          </text>
          <text x="154" y="142" textAnchor="middle" fill="#94a3b8" fontSize="9.8" fontFamily={FONT}>
            COM Provider MpOav.dll
          </text>

          {/* Blinded ALL CLEAR overlay once cable is severed */}
          <g className="amsi3-tower-blind">
            <rect x="26" y="80" width="256" height="116" rx="8" fill="#052e16" stroke="#22c55e" strokeWidth="2.2" />
            <text x="154" y="112" textAnchor="middle" fill="#86efac" fontSize="13.5" fontWeight="800" fontFamily={FONT}>
              STATUS: ALL CLEAR ✓
            </text>
            <text x="154" y="140" textAnchor="middle" fill="#fef08a" fontSize="10" fontWeight="700" fontFamily={FONT}>
              ALARM WIRE DARK · 0 BUFFERS
            </text>
            <text x="154" y="166" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontFamily={FONT}>
              Defender completely blinded in PID 5412
            </text>
          </g>
        </g>

        {/* Bottom Forensic Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="amsi3-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#180710" stroke="#fb7185" strokeWidth="2.4" />
            <rect x="18" y="18" width="166" height="54" rx="8" fill="#450a0a" stroke="#fb7185" strokeWidth="1.6" />
            <text x="101" y="41" textAnchor="middle" fill="#fecdd3" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
              INTEGRITY DIFF
            </text>
            <text x="101" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              MITRE T1562.001
            </text>
            <text x="204" y="40" fill="#f8fafc" fontSize="13.2" fontWeight="700" fontFamily={FONT}>
              FORENSIC PROOF: Live RAM B8 57 00 07 80 C3 ≠ Disk System32\amsi.dll 4C 8B DC 49 89 5B
            </text>
            <text x="204" y="66" fill="#fde68a" fontSize="11.2" fontFamily={FONT}>
              Paired with EtwTiLogProtectVM (0x40 → 0x20 restore) to expose AMSI tampering despite RX re-lock
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
