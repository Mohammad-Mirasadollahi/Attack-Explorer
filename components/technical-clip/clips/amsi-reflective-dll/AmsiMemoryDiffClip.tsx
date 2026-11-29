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
    title: 'Left Pedestal: Clean on-disk C:\\Windows\\System32\\amsi.dll retains all 6 intact copper fuses',
    story: 'Inside the sealed blueprint vault cassette, every copper inspection fuse matches the factory schematic.',
    technical: 'On-disk & shared MEM_IMAGE RX (0x20) prologue stays 4C 8B DC 49 89 5B because Copy-on-Write only forked PID 5412.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Center Pedestal: Live PID 5412 RAM at 0x7FF9C2142840 holds the rigged 6-pin brass jumper',
    story: 'Sweeping across the center plinth, the crimson forensic laser exposes the counterfeit brass U-jumper inside live RAM.',
    technical: 'Dirty private CoW page holds B8 57 00 07 80 C3 (mov eax, E_INVALIDARG; ret) even after VirtualProtect restores 0x20 RX.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Right Pedestal: Unbacked MEM_PRIVATE RWX PE at 0x000001E4A2100000 floats with zero backing file',
    story: 'On the right plinth, the spinning drone levitates completely untethered above an empty floor with no warehouse crate.',
    technical: '184 KB MZ/PE (4D 5A 90 00) + 96 KB CLR heap (0x000001E4A2150000) execute with FileObject = NULL.',
  },
  {
    id: 3,
    tag: '04',
    title: 'PE-sieve, Moneta, and EDR memory sweeps catch both the CoW prologue diff and the unbacked reflective PE',
    story: 'One pass of the crimson comparison laser proves the entire sabotage and recovers the hovering drone blueprint.',
    technical: 'Dump 0x000001E4A2100000 from volatile RAM to extract the decrypted Stage2Recon .NET assembly intact.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'CLEAN VAULT', transform: 'scale(1.24) translate(115px, -12px)' },
  { id: 'DIRTY COW', transform: 'scale(1.26) translate(0px, -12px)' },
  { id: 'UNBACKED RAM', transform: 'scale(1.24) translate(-115px, -12px)' },
];

export function AmsiMemoryDiffClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.amsimem-laser'), { x: 0, opacity: 0.92 });
    tl.set(q('.amsimem-dirty-hl'), { opacity: 0.3 });
    tl.set(q('.amsimem-unbacked-hl'), { opacity: 0.3 });
    tl.set(q('.amsimem-timeline'), { opacity: 0.3, y: 10 });

    // Beat 01: Laser inspects Left Clean Vault pedestal
    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.amsimem-laser'), { x: 0, duration: 0.6, ease: 'none' }, 'b0');

    // Beat 02: Laser sweeps to Center Dirty Copy-on-Write RAM
    tl.addLabel('b1', `+=${clipPace.hold}`).call(() => setBeat(1), [], 'b1');
    tl.to(q('.amsimem-laser'), { x: 386, duration: clipPace.travel, ease: 'power2.inOut' }, 'b1');
    tl.to(q('.amsimem-dirty-hl'), { opacity: 1, duration: 0.65 }, 'b1+=0.5');

    // Beat 03: Laser sweeps to Right Unbacked MEM_PRIVATE RWX + CLR Heap
    tl.addLabel('b2', `+=${clipPace.hold}`).call(() => setBeat(2), [], 'b2');
    tl.to(q('.amsimem-laser'), { x: 772, duration: clipPace.travel, ease: 'power2.inOut' }, 'b2');
    tl.to(q('.amsimem-unbacked-hl'), { opacity: 1, duration: 0.65 }, 'b2+=0.5');

    // Beat 04: End-to-End 4-Stage DFIR Correlation Timeline lights up
    tl.addLabel('b3', `+=${clipPace.hold}`).call(() => setBeat(3), [], 'b3');
    tl.to(q('.amsimem-timeline'), { opacity: 1, y: 0, duration: clipPace.teach * 0.6, ease: 'power2.out' }, 'b3');

    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-amsi-memory"
      stageLabel="MEMORY FORENSICS · CLEAN DISK VS. DIRTY COW & UNBACKED PE"
      mitreId="T1562.001 / T1620"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="w-full h-full select-none" aria-label="AMSI memory forensics comparison of clean disk amsi.dll, dirty CoW RAM, and unbacked reflective PE">
        <defs>
          <linearGradient id="amsimem-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="55%" stopColor="#ca8a04" />
            <stop offset="100%" stopColor="#854d0e" />
          </linearGradient>
          <linearGradient id="amsimem-beam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e11d48" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#e11d48" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="amsimem" />

        {/* TOP HEADER */}
        <g transform="translate(28, 20)">
          <rect width="1144" height="44" rx="8" fill="#0d182b" stroke="#1e3a5f" strokeWidth="1.5" />
          <rect x="0" y="0" width="8" height="44" rx="4" fill="#10b981" />
          <text x="22" y="27" fill="#f8fafc" fontFamily={FONT} fontSize="13.5" fontWeight="700">
            PID 5412 (powershell.exe) MEMORY AUDIT  ·  PE-SIEVE / MONETA / DEFENDER INTEGRITY DIFF
          </text>
          <text x="1124" y="27" textAnchor="end" fill="#6ee7b7" fontFamily={FONT} fontSize="12.5" fontWeight="700">
            DISK vs. VOLATILE RAM
          </text>
        </g>

        {/* OVERHEAD LASER RAIL */}
        <rect x="28" y="76" width="1144" height="8" rx="4" fill="#334155" />

        {/* CARD 1: CLEAN ON-DISK BASELINE (System32\amsi.dll) */}
        <g transform="translate(28, 96)">
          <rect width="368" height="416" rx="10" fill="#0b1c1a" stroke="#10b981" strokeWidth="1.6" />
          <rect width="368" height="32" rx="10" fill="#064e3b" />
          <text x="14" y="21" fill="#6ee7b7" fontFamily={FONT} fontSize="12" fontWeight="700">
            1 · CLEAN ON-DISK VAULT (BASELINE)
          </text>

          {/* 6 Intact Copper Fuses Graphic */}
          <g transform="translate(22, 46)">
            <rect width="324" height="94" rx="7" fill="#071412" stroke="#10b981" strokeWidth="1.2" />
            {['4C', '8B', 'DC', '49', '89', '5B'].map((b, i) => {
              const cx = 32 + i * 52;
              return (
                <g key={b} transform={`translate(${cx}, 14)`}>
                  <rect x="-15" y="0" width="30" height="50" rx="4" fill="#0f2924" stroke="#38bdf8" strokeWidth="1.2" />
                  <rect x="-10" y="4" width="20" height="9" rx="2" fill="#d97706" />
                  <rect x="-9" y="15" width="18" height="20" rx="2" fill="#06b6d4" />
                  <rect x="-10" y="37" width="20" height="9" rx="2" fill="#d97706" />
                  <text x="0" y="68" textAnchor="middle" fill="#6ee7b7" fontFamily={FONT} fontSize="11.5" fontWeight="700">
                    {b}
                  </text>
                </g>
              );
            })}
          </g>

          {/* Memory Block Details */}
          <g transform="translate(22, 154)">
            <text x="0" y="18" fill="#a7f3d0" fontFamily={FONT} fontSize="11" fontWeight="700">
              FILE: C:\Windows\System32\amsi.dll
            </text>
            <text x="0" y="40" fill="#cbd5e1" fontFamily={FONT} fontSize="11">
              TYPE: MEM_IMAGE (Signed Microsoft)
            </text>
            <text x="0" y="62" fill="#34d399" fontFamily={FONT} fontSize="11" fontWeight="700">
              PROT: R-X (0x20)  ·  SIZE: 4 KB
            </text>
            <text x="0" y="84" fill="#cbd5e1" fontFamily={FONT} fontSize="11">
              STATUS: Shared / Unmodified on NTFS
            </text>

            {/* Exact 16-Byte Hex Dump */}
            <rect y="102" width="324" height="92" rx="6" fill="#071216" stroke="#1e3a32" strokeWidth="1.2" />
            <text x="12" y="122" fill="#6ee7b7" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              ON-DISK PROLOGUE BYTES (16B):
            </text>
            <text x="12" y="144" fill="#34d399" fontFamily={FONT} fontSize="11" fontWeight="700">
              4C 8B DC 49 89 5B 55 56
            </text>
            <text x="12" y="164" fill="#94a3b8" fontFamily={FONT} fontSize="11">
              57 41 54 41 55 41 56 41
            </text>
            <text x="12" y="184" fill="#6ee7b7" fontFamily={FONT} fontSize="10">
              mov r11, rsp ; mov [r11+8], rbx
            </text>

            <rect y="206" width="324" height="36" rx="6" fill="#064e3b" />
            <text x="162" y="229" textAnchor="middle" fill="#ecfdf5" fontFamily={FONT} fontSize="11.5" fontWeight="700">
              VERDICT: 6 INTACT COPPER FUSES
            </text>
          </g>
        </g>

        {/* CARD 2: DIRTY COPY-ON-WRITE PRIVATE RAM (0x7FF9C2142840) */}
        <g className="amsimem-dirty-hl" transform="translate(414, 96)">
          <rect width="368" height="416" rx="10" fill="#1e150c" stroke="#f59e0b" strokeWidth="1.8" />
          <rect width="368" height="32" rx="10" fill="#78350f" />
          <text x="14" y="21" fill="#fef08a" fontFamily={FONT} fontSize="12" fontWeight="700">
            2 · DIRTY COW PRIVATE RAM (PID 5412)
          </text>

          {/* Engraved Brass Short-Circuit Jumper Graphic */}
          <g transform="translate(22, 46)">
            <rect width="324" height="94" rx="7" fill="#120c07" stroke="#f59e0b" strokeWidth="1.3" />
            {['B8', '57', '00', '07', '80', 'C3'].map((b, i) => {
              const cx = 32 + i * 52;
              return (
                <g key={b} transform={`translate(${cx}, 36)`}>
                  <rect x="-10" y="0" width="20" height="28" rx="3" fill="url(#amsimem-brass)" />
                  <text x="0" y="46" textAnchor="middle" fill="#fef08a" fontFamily={FONT} fontSize="11.5" fontWeight="700">
                    {b}
                  </text>
                </g>
              );
            })}
            <rect x="18" y="14" width="288" height="26" rx="5" fill="url(#amsimem-brass)" stroke="#fef08a" strokeWidth="1.4" />
            <text x="162" y="31" textAnchor="middle" fill="#450a0a" fontFamily={FONT} fontSize="11" fontWeight="700">
              SOLID 6-PIN BRASS JUMPER
            </text>
          </g>

          {/* Canonical memoryBlock #1 Details */}
          <g transform="translate(22, 154)">
            <text x="0" y="18" fill="#fef08a" fontFamily={FONT} fontSize="11" fontWeight="700">
              BASE VA: 0x7FF9C2142840  (amsi.dll)
            </text>
            <text x="0" y="40" fill="#fde68a" fontFamily={FONT} fontSize="11">
              STATE: Private Copy-on-Write (DIRTY)
            </text>
            <text x="0" y="62" fill="#fb923c" fontFamily={FONT} fontSize="11" fontWeight="700">
              PROT: R-X (0x20 RESTORED) · 4 KB
            </text>
            <text x="0" y="84" fill="#cbd5e1" fontFamily={FONT} fontSize="11">
              EFFECT: MpOav.dll receives 0 scans
            </text>

            {/* Exact Canonical 16-Byte Hex Preview */}
            <rect y="102" width="324" height="92" rx="6" fill="#170d08" stroke="#f59e0b" strokeWidth="1.3" />
            <text x="12" y="122" fill="#fbbf24" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              LIVE RAM BYTES (6B TAMPERED):
            </text>
            <text x="12" y="144" fill="#f43f5e" fontFamily={FONT} fontSize="11" fontWeight="700">
              B8 57 00 07 80 C3 <tspan fill="#94a3b8" fontWeight="400">55 56</tspan>
            </text>
            <text x="12" y="164" fill="#94a3b8" fontFamily={FONT} fontSize="11">
              57 41 54 41 55 41 56 41
            </text>
            <text x="12" y="184" fill="#fde047" fontFamily={FONT} fontSize="10">
              mov eax, 0x80070057 (E_INVALIDARG); ret
            </text>

            <rect y="206" width="324" height="36" rx="6" fill="#92400e" />
            <text x="162" y="229" textAnchor="middle" fill="#fef08a" fontFamily={FONT} fontSize="11.5" fontWeight="700">
              VERDICT: 6-BYTE INTEGRITY MISMATCH
            </text>
          </g>
        </g>

        {/* CARD 3: UNBACKED MEM_PRIVATE RWX + CLR HEAP (0x000001E4A2100000 & 0x000001E4A2150000) */}
        <g className="amsimem-unbacked-hl" transform="translate(800, 96)">
          <rect width="372" height="416" rx="10" fill="#1e0d19" stroke="#e11d48" strokeWidth="1.8" />
          <rect width="372" height="32" rx="10" fill="#881337" />
          <text x="14" y="21" fill="#fecdd3" fontFamily={FONT} fontSize="12" fontWeight="700">
            3 · UNBACKED REFLECTIVE PE + CLR HEAP
          </text>

          {/* Untethered Hover Drone Graphic */}
          <g transform="translate(22, 46)">
            <rect width="328" height="94" rx="7" fill="#120813" stroke="#e11d48" strokeWidth="1.3" />
            <ellipse cx="164" cy="74" rx="88" ry="11" fill="none" stroke="#a855f7" strokeWidth="2.4" />
            <line x1="118" y1="36" x2="210" y2="36" stroke="#94a3b8" strokeWidth="4" />
            <circle cx="114" cy="36" r="10" fill="#1e1b4b" stroke="#a855f7" strokeWidth="2.5" />
            <circle cx="214" cy="36" r="10" fill="#1e1b4b" stroke="#a855f7" strokeWidth="2.5" />
            <circle cx="164" cy="36" r="20" fill="#1e293b" stroke="url(#amsimem-brass)" strokeWidth="3.5" />
            <circle cx="164" cy="36" r="8" fill="#e11d48" />
          </g>

          {/* Canonical memoryBlock #2 (Reflective PE) & #3 (CLR Managed Heap) */}
          <g transform="translate(22, 152)">
            {/* Region A: Reflective PE */}
            <rect width="328" height="104" rx="6" fill="#260c18" stroke="#e11d48" strokeWidth="1.4" />
            <text x="12" y="20" fill="#fda4af" fontFamily={FONT} fontSize="11" fontWeight="700">
              PE: 0x000001E4A2100000 (RWX · 184 KB)
            </text>
            <text x="12" y="40" fill="#fef08a" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              4D 5A 90 00 03 00 00 00
            </text>
            <text x="12" y="58" fill="#cbd5e1" fontFamily={FONT} fontSize="10.5">
              04 00 00 00 FF FF 00 00  (MZ/PE)
            </text>
            <text x="12" y="80" fill="#fda4af" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              MEM_PRIVATE · FileObject = NULL
            </text>
            <text x="12" y="96" fill="#94a3b8" fontFamily={FONT} fontSize="10">
              No backing image on NTFS disk
            </text>

            {/* Region B: Managed CLR Heap */}
            <rect y="114" width="328" height="82" rx="6" fill="#1a112c" stroke="#a855f7" strokeWidth="1.4" />
            <text x="12" y="134" fill="#e9d5ff" fontFamily={FONT} fontSize="11" fontWeight="700">
              HEAP: 0x000001E4A2150000 (RW- · 96 KB)
            </text>
            <text x="12" y="154" fill="#d8b4fe" fontFamily={FONT} fontSize="10.5">
              53 74 61 67 65 32 52 65 63 6F 6E 00
            </text>
            <text x="12" y="174" fill="#fde047" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              ASCII: &quot;Stage2Recon&quot; (CLR ETW 152)
            </text>

            <rect y="208" width="328" height="36" rx="6" fill="#9f1239" />
            <text x="164" y="231" textAnchor="middle" fill="#fff1f2" fontFamily={FONT} fontSize="11.5" fontWeight="700">
              ACTION: DUMP 0x1E4A2100000 FROM RAM
            </text>
          </g>
        </g>

        {/* SWEEPING CRIMSON FORENSIC COMPARISON LASER CARRIAGE */}
        <g transform="translate(212, 70)">
          <g className="amsimem-laser">
            <rect x="-24" y="0" width="48" height="20" rx="5" fill="#e11d48" stroke="#fecdd3" strokeWidth="1.5" />
            <rect x="-8" y="20" width="16" height="426" fill="url(#amsimem-beam)" />
            <line x1="0" y1="20" x2="0" y2="446" stroke="#f43f5e" strokeWidth="2.5" />
          </g>
        </g>

        {/* BOTTOM 4-STAGE END-TO-END DFIR CORRELATION TIMELINE */}
        <g transform="translate(28, 530)">
          <g className="amsimem-timeline">
            <rect width="1144" height="88" rx="10" fill="#0b1726" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="18" y="23" fill="#7dd3fc" fontFamily={FONT} fontSize="11.5" fontWeight="700">
              END-TO-END SOC CORRELATION CHAIN (WKS-FIN-09 · PID 5412 · ZERO-DISK COMPROMISE PROVEN)
            </text>

            {[
              { x: 18, color: '#38bdf8', step: 'STAGE 1 · EID 1 + 4104', detail: 'winword->pwsh + AmsiScanBuffer lookup' },
              { x: 302, color: '#a855f7', step: 'STAGE 2 · ETW-TI RING 0', detail: 'EtwTiLogProtectVM 0x20 RX -> 0x40 RWX' },
              { x: 586, color: '#f59e0b', step: 'STAGE 3 · YARA / DIFF', detail: 'CoW dirty page B8 57 00 07 80 C3' },
              { x: 870, color: '#10b981', step: 'STAGE 4 · SYSMON 3 + 152', detail: '184KB HTTPS + CLR Path="" -> Dump RAM' },
            ].map((item) => (
              <g key={item.step} transform={`translate(${item.x}, 32)`}>
                <rect width="256" height="44" rx="6" fill="#0f1e33" stroke={item.color} strokeWidth="1.3" />
                <text x="10" y="18" fill={item.color} fontFamily={FONT} fontSize="10.5" fontWeight="700">
                  {item.step}
                </text>
                <text x="10" y="35" fill="#cbd5e1" fontFamily={FONT} fontSize="9.8">
                  {item.detail}
                </text>
              </g>
            ))}
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
