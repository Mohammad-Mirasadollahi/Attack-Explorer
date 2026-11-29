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
    technical: 'EDR memory integrity audits catch B8 57 00 07 80 C3 != 4C 8B DC 49 89 5B plus YARA Memory_AMSI_AmsiScanBuffer_Patch_E_INVALIDARG.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: '6-PIN RACK', transform: 'scale(1.25) translate(95px, 25px)' },
  { id: 'X64 DISASM', transform: 'scale(1.25) translate(95px, -45px)' },
  { id: 'WATCHTOWER', transform: 'scale(1.25) translate(-105px, -10px)' },
];

export function AmsiStep3PatchPrologueClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.amsi3-fuses'), { y: 0, opacity: 1 });
    tl.set(q('.amsi3-jumper'), { y: -82, opacity: 0 });
    tl.set(q('.amsi3-cable-live'), { opacity: 1 });
    tl.set(q('.amsi3-tower-blind'), { opacity: 0 });
    tl.set(q('.amsi3-pulse'), { x: 0, opacity: 0 });
    tl.set(q('.amsi3-relock-glass'), { opacity: 0 });
    tl.set(q('.amsi3-strike'), { strokeDasharray: 260, strokeDashoffset: 260 });
    tl.set(q('.amsi3-yara'), { opacity: 0.28, y: 10 });

    // Beat 01: Extract all 6 live copper fuses
    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.amsi3-fuses'), { y: -56, opacity: 0.15, duration: clipPace.travel, ease: 'power2.inOut' }, 'b0+=0.2');

    // Beat 02: Seat solid 6-pin brass U-jumper & sever watchtower alarm wire
    tl.addLabel('b1', `+=${clipPace.hold}`).call(() => setBeat(1), [], 'b1');
    tl.to(q('.amsi3-jumper'), { y: 0, opacity: 1, duration: clipPace.travel, ease: 'bounce.out' }, 'b1');
    tl.to(q('.amsi3-strike'), { strokeDashoffset: 0, duration: 0.7, ease: 'power2.out' }, 'b1+=0.25');
    tl.to(q('.amsi3-cable-live'), { opacity: 0.1, duration: 0.7 }, 'b1+=0.4');
    tl.to(q('.amsi3-tower-blind'), { opacity: 1, duration: 0.75 }, 'b1+=0.5');

    // Beat 03: Test pulse bounces off brass jumper & blue glass re-locks RX
    tl.addLabel('b2', `+=${clipPace.hold}`).call(() => setBeat(2), [], 'b2');
    tl.to(q('.amsi3-pulse'), { opacity: 1, x: 214, duration: 0.65, ease: 'power2.in' }, 'b2');
    tl.to(q('.amsi3-pulse'), { x: 16, duration: 0.65, ease: 'power2.out' }, 'b2+=0.65');
    tl.to(q('.amsi3-relock-glass'), { opacity: 1, duration: 0.8 }, 'b2+=0.4');

    // Beat 04: YARA signature + EDR Disk-vs-RAM integrity audit
    tl.addLabel('b3', `+=${clipPace.hold}`).call(() => setBeat(3), [], 'b3');
    tl.to(q('.amsi3-yara'), { opacity: 1, y: 0, duration: clipPace.teach * 0.6, ease: 'power2.out' }, 'b3');

    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-amsi-step3"
      stageLabel="STEP 03 · 6-BYTE PROLOGUE PATCH & RX RE-LOCK"
      mitreId="T1562.001"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="w-full h-full select-none" aria-label="Step 3 6-byte AMSI prologue patch and Defender watchtower blinding diagram">
        <defs>
          <linearGradient id="amsi3-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="55%" stopColor="#ca8a04" />
            <stop offset="100%" stopColor="#854d0e" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="amsi3" />

        {/* TOP HEADER */}
        <g transform="translate(28, 20)">
          <rect width="1144" height="44" rx="8" fill="#180d19" stroke="#9f1239" strokeWidth="1.5" />
          <rect x="0" y="0" width="8" height="44" rx="4" fill="#e11d48" />
          <text x="22" y="27" fill="#f8fafc" fontFamily={FONT} fontSize="13.5" fontWeight="700">
            Marshal.Copy([0xB8, 0x57, 0x00, 0x07, 0x80, 0xC3], 0, 0x7FF9C2142840, 6)  -&gt;  VirtualProtect(0x20 RX)
          </text>
          <text x="1124" y="27" textAnchor="end" fill="#fda4af" fontFamily={FONT} fontSize="12.5" fontWeight="700">
            MITRE T1562.001 · PROLOGUE SHORT-CIRCUIT
          </text>
        </g>

        {/* TOP-LEFT: 6-PIN HARDWARE FUSE SWAP RACK */}
        <g transform="translate(28, 82)">
          <rect width="650" height="226" rx="10" fill="#0d1729" stroke="#e11d48" strokeWidth="1.6" />
          <rect width="650" height="32" rx="10" fill="#2c0f1d" />
          <text x="14" y="21" fill="#fda4af" fontFamily={FONT} fontSize="12" fontWeight="700">
            1 · 6-PIN FUSE BLOCK SWAP @ 0x7FF9C2142840 (4C 8B DC 49 89 5B -&gt; B8 57 00 07 80 C3)
          </text>

          {/* Ceramic Socket Bed */}
          <rect x="44" y="160" width="562" height="44" rx="6" fill="#09111f" stroke="#334155" strokeWidth="1.5" />

          {/* 6 Original Copper Fuses */}
          <g className="amsi3-fuses">
            {['4C', '8B', 'DC', '49', '89', '5B'].map((b, i) => {
              const cx = 94 + i * 92;
              return (
                <g key={b} transform={`translate(${cx}, 68)`}>
                  <rect x="-24" y="0" width="48" height="92" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.3" />
                  <rect x="-16" y="8" width="32" height="16" rx="3" fill="#d97706" />
                  <rect x="-14" y="26" width="28" height="40" rx="3" fill="#06b6d4" fillOpacity="0.88" />
                  <rect x="-16" y="68" width="32" height="16" rx="3" fill="#d97706" />
                  <text x="0" y="51" textAnchor="middle" fill="#082f49" fontFamily={FONT} fontSize="13" fontWeight="700">
                    {b}
                  </text>
                </g>
              );
            })}
          </g>

          {/* Solid 6-Pin Brass Short-Circuit U-Jumper */}
          <g className="amsi3-jumper">
            {/* 6 Prongs */}
            {['B8', '57', '00', '07', '80', 'C3'].map((b, i) => {
              const cx = 94 + i * 92;
              return (
                <g key={b} transform={`translate(${cx}, 104)`}>
                  <rect x="-14" y="0" width="28" height="62" rx="4" fill="url(#amsi3-brass)" stroke="#fef08a" strokeWidth="1.2" />
                  <text x="0" y="42" textAnchor="middle" fill="#450a0a" fontFamily={FONT} fontSize="13" fontWeight="700">
                    {b}
                  </text>
                </g>
              );
            })}
            {/* Solid Top Bridge Bar */}
            <rect x="64" y="64" width="522" height="42" rx="8" fill="url(#amsi3-brass)" stroke="#fef08a" strokeWidth="2" />
            <rect x="88" y="72" width="474" height="26" rx="4" fill="#450a0a" />
            <text x="325" y="89" textAnchor="middle" fill="#fef08a" fontFamily={FONT} fontSize="12" fontWeight="700">
              BRASS JUMPER :: B8 57 00 07 80 C3 (E_INVALIDARG; RET)
            </text>
          </g>

          {/* Slot Indices on Socket Bed */}
          {['+0', '+1', '+2', '+3', '+4', '+5'].map((off, i) => (
            <text
              key={off}
              x={94 + i * 92}
              y="187"
              textAnchor="middle"
              fill="#94a3b8"
              fontFamily={FONT}
              fontSize="11.5"
              fontWeight="700"
            >
              BYTE {off}
            </text>
          ))}

          {/* Re-Locked Blue Safety Glass Overlay (0x20 RX Restored) */}
          <g className="amsi3-relock-glass">
            <rect x="34" y="48" width="582" height="164" rx="8" fill="#38bdf8" fillOpacity="0.14" stroke="#38bdf8" strokeWidth="2.2" strokeDasharray="8 4" />
            <rect x="434" y="40" width="174" height="24" rx="5" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="521" y="56" textAnchor="middle" fill="#e0f2fe" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              0x20 RX RE-LOCKED (DIRTY)
            </text>
          </g>
        </g>

        {/* BOTTOM-LEFT: SIDE-BY-SIDE X64 DISASSEMBLY + BOUNCED TEST PULSE */}
        <g transform="translate(28, 324)">
          <rect width="650" height="190" rx="10" fill="#0d1729" stroke="#334155" strokeWidth="1.5" />
          <rect width="650" height="30" rx="10" fill="#17253d" />
          <text x="14" y="20" fill="#7dd3fc" fontFamily={FONT} fontSize="11.5" fontWeight="700">
            2 · X64 DISASSEMBLY DIFF &amp; BOUNCED SCAN PULSE (E_INVALIDARG)
          </text>

          {/* Clean Original Instructions (Native SVG Strikethrough) */}
          <g transform="translate(16, 42)">
            <rect width="302" height="82" rx="7" fill="#0a1f1c" stroke="#10b981" strokeWidth="1.2" />
            <text x="12" y="20" fill="#6ee7b7" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              CLEAN ON-DISK PROLOGUE (BYPASSED)
            </text>
            <text x="12" y="44" fill="#cbd5e1" fontFamily={FONT} fontSize="11.5">
              4C 8B DC     mov r11, rsp
            </text>
            <text x="12" y="66" fill="#cbd5e1" fontFamily={FONT} fontSize="11.5">
              49 89 5B 08  mov [r11+8], rbx
            </text>
            <line className="amsi3-strike" x1="12" y1="40" x2="236" y2="40" stroke="#f43f5e" strokeWidth="2.2" />
            <line className="amsi3-strike" x1="12" y1="62" x2="262" y2="62" stroke="#f43f5e" strokeWidth="2.2" />
          </g>

          {/* Patched Live RAM Instructions */}
          <g transform="translate(332, 42)">
            <rect width="302" height="82" rx="7" fill="#2a0f1a" stroke="#e11d48" strokeWidth="1.6" />
            <text x="12" y="20" fill="#fda4af" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              PATCHED LIVE RAM (PID 5412)
            </text>
            <text x="12" y="44" fill="#fef08a" fontFamily={FONT} fontSize="11.5" fontWeight="700">
              B8 57 00 07 80  mov eax, 0x80070057
            </text>
            <text x="12" y="66" fill="#fda4af" fontFamily={FONT} fontSize="11.5" fontWeight="700">
              C3              ret  ; E_INVALIDARG
            </text>
          </g>

          {/* Scan Pulse Bounce Track */}
          <g transform="translate(16, 136)">
            <rect width="618" height="40" rx="6" fill="#09101c" stroke="#475569" strokeWidth="1.2" />
            <text x="14" y="24" fill="#fda4af" fontFamily={FONT} fontSize="11" fontWeight="700">
              SCAN CALL
            </text>
            <line x1="92" y1="20" x2="346" y2="20" stroke="#334155" strokeWidth="3" strokeDasharray="6 4" />
            <rect x="346" y="6" width="16" height="28" rx="3" fill="url(#amsi3-brass)" />
            <text x="376" y="24" fill="#fef08a" fontFamily={FONT} fontSize="11" fontWeight="700">
              BOUNCES -&gt; HRESULT 0x80070057 (SKIP)
            </text>
            <g transform="translate(112, 20)">
              <g className="amsi3-pulse">
                <circle cx="0" cy="0" r="10" fill="#e11d48" stroke="#fde047" strokeWidth="2.5" />
              </g>
            </g>
          </g>
        </g>

        {/* SEVERED ALARM CONDUIT */}
        <g>
          <path d="M678 195 L728 195" stroke="#475569" strokeWidth="6" strokeDasharray="8 6" fill="none" />
          <path className="amsi3-cable-live" d="M678 195 L728 195" stroke="#06b6d4" strokeWidth="6" fill="none" />
        </g>

        {/* RIGHT COLUMN: ELEVATED DEFENDER WATCHTOWER (MPOAV.DLL BLINDED) */}
        <g transform="translate(728, 82)">
          <rect width="444" height="432" rx="10" fill="#0d1729" stroke="#475569" strokeWidth="1.6" />
          <rect width="444" height="32" rx="10" fill="#17253d" />
          <text x="14" y="21" fill="#e2e8f0" fontFamily={FONT} fontSize="12" fontWeight="700">
            3 · DEFENDER WATCHTOWER (MpOav.dll)
          </text>

          {/* Watchtower Graphic */}
          <g transform="translate(22, 48)">
            <rect width="400" height="198" rx="8" fill="#09111f" stroke="#334155" strokeWidth="1.4" />

            {/* Roof + Siren */}
            <rect x="92" y="18" width="216" height="14" rx="4" fill="#334155" />
            <rect x="186" y="6" width="28" height="14" rx="4" fill="#475569" />

            {/* Cabin Glass */}
            <rect x="108" y="34" width="184" height="86" rx="5" fill="#0e2942" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="200" y="66" textAnchor="middle" fill="#10b981" fontFamily={FONT} fontSize="14" fontWeight="700">
              STATUS: ALL CLEAR
            </text>
            <text x="200" y="88" textAnchor="middle" fill="#6ee7b7" fontFamily={FONT} fontSize="11">
              MpOav.dll: 0 BUFFERS RECEIVED
            </text>

            {/* Support Stanchions */}
            <line x1="126" y1="120" x2="126" y2="184" stroke="#475569" strokeWidth="8" />
            <line x1="274" y1="120" x2="274" y2="184" stroke="#475569" strokeWidth="8" />
            <line x1="126" y1="124" x2="274" y2="180" stroke="#334155" strokeWidth="3" />
            <line x1="274" y1="124" x2="126" y2="180" stroke="#334155" strokeWidth="3" />

            {/* Blinded Overlay Stamp */}
            <g className="amsi3-tower-blind" transform="translate(88, 134)">
              <rect width="224" height="36" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.6" />
              <text x="112" y="23" textAnchor="middle" fill="#fecdd3" fontFamily={FONT} fontSize="12" fontWeight="700">
                ALARM WIRE DEAD · BLINDED
              </text>
            </g>
          </g>

          {/* Forensic Proof Card */}
          <g transform="translate(22, 262)">
            <rect width="400" height="152" rx="8" fill="#180f1f" stroke="#f59e0b" strokeWidth="1.4" />
            <text x="14" y="24" fill="#fbbf24" fontFamily={FONT} fontSize="11.5" fontWeight="700">
              WHY STEALTH FAILS AGAINST MEMORY AUDIT
            </text>
            <text x="14" y="48" fill="#e2e8f0" fontFamily={FONT} fontSize="11">
              1. VirtualProtect restores 0x20 RX (hides RWX)
            </text>
            <text x="14" y="70" fill="#fde047" fontFamily={FONT} fontSize="11" fontWeight="700">
              2. Page stays PRIVATE Copy-on-Write (DIRTY)
            </text>
            <text x="14" y="92" fill="#fda4af" fontFamily={FONT} fontSize="11" fontWeight="700">
              3. Disk 4C 8B DC 49 89 5B != RAM B8 57 00 07 80 C3
            </text>
            <text x="14" y="114" fill="#cbd5e1" fontFamily={FONT} fontSize="11">
              4. Full 16B live preview:
            </text>
            <text x="14" y="136" fill="#7dd3fc" fontFamily={FONT} fontSize="10.5">
              B8 57 00 07 80 C3 55 56 57 41 54 41 55 41 56 41
            </text>
          </g>
        </g>

        {/* BOTTOM YARA DETECTION BAR */}
        <g transform="translate(28, 530)">
          <g className="amsi3-yara">
            <rect width="1144" height="88" rx="10" fill="#170d18" stroke="#e11d48" strokeWidth="1.5" />
            <rect x="0" y="0" width="184" height="88" rx="10" fill="#881337" />
            <text x="92" y="38" textAnchor="middle" fill="#fecdd3" fontFamily={FONT} fontSize="12" fontWeight="700">
              YARA MEMORY RULE
            </text>
            <text x="92" y="58" textAnchor="middle" fill="#ffffff" fontFamily={FONT} fontSize="11">
              PROLOGUE DIFF HIT
            </text>

            <text x="204" y="28" fill="#fde047" fontFamily={FONT} fontSize="12" fontWeight="700">
              rule Memory_AMSI_AmsiScanBuffer_Patch_E_INVALIDARG
            </text>
            <text x="204" y="50" fill="#fda4af" fontFamily={FONT} fontSize="12" fontWeight="700">
              strings: $patch_ret = &#123; B8 57 00 07 80 C3 &#125;   // mov eax, 0x80070057 (E_INVALIDARG); ret
            </text>
            <text x="204" y="72" fill="#cbd5e1" fontFamily={FONT} fontSize="11.5">
              Correlate with Kernel EtwTiLogProtectVM (0x20 -&gt; 0x40 -&gt; 0x20) on System32\amsi.dll in PID 5412.
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
