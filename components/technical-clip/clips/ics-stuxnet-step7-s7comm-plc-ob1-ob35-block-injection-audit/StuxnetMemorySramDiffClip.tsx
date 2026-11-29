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
    title: 'Baseline: Offline Golden STEP 7 Backup defines exact OB1 size (412B) with no OB35 or DB890 blocks',
    story: 'On the left forensic bench, the sealed golden blueprint binder records the original thickness and order of every factory rule card.',
    technical: 'Offline STEP 7 golden archive provides cryptographic hash ground truth independent of any compromised host.',
  },
  {
    id: 1,
    tag: '02',
    title: 'SRAM Diff: Live S7-315 OB1 grew +136 bytes to 548B (UC FC1874 prologue) alongside injected OB35 & DB890',
    story: 'Sweeping across the middle pedestal, the crimson laser highlights three swollen red blocks that never existed in the binder.',
    technical: 'MC7 disassembly shows unconditional call UC FC1874 prepended before original OB1 plant logic plus 100ms OB35 interrupt.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Host Diff: System32 s7otbxdx.dll is unsigned and proxies 93 exports to renamed Siemens s7otbxsx.dll',
    story: 'On the right bench, the scanner exposes the hollow brass splitter that masked those extra red blocks from the facility desk.',
    technical: 'Authenticode signature check fails on s7otbxdx.dll while 16 hooked block APIs hide tampered PLC memory during normal STEP 7 reads.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Triple-layer forensic correlation (Host DLL + Wire TCP/102 + PLC SRAM) delivers irrefutable attribution',
    story: 'Locking all three benches side by side leaves zero doubt and gives engineers a verified map to restore the hall.',
    technical: 'Correlating Sysmon EID 7, Suricata SID 2011892, and clean-host OB1/OB35/DB890 diff proves end-to-end ICS logic compromise.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'GOLDEN BACKUP', transform: 'scale(1.24) translate(110px, -12px)' },
  { id: 'S7-315 SRAM', transform: 'scale(1.24) translate(0px, -12px)' },
  { id: 'HOST SHIM', transform: 'scale(1.24) translate(-110px, -12px)' },
];

export function StuxnetMemorySramDiffClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.stxmem-laser'), { x: 0 });
    tl.set(q('.stxmem-diff-red'), { opacity: 0.25 });
    tl.set(q('.stxmem-shim-warn'), { opacity: 0.25 });
    tl.set(q('.stxmem-summary'), { opacity: 0.3, y: 8 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.stxmem-laser'), { x: -372, duration: clipPace.travel, ease: 'power2.inOut' }, 'b0');

    tl.addLabel('b1', `+=${clipPace.hold}`).call(() => setBeat(1), [], 'b1');
    tl.to(q('.stxmem-laser'), { x: 0, duration: clipPace.travel, ease: 'power2.inOut' }, 'b1');
    tl.to(q('.stxmem-diff-red'), { opacity: 1, duration: 0.75, ease: 'power2.out' }, 'b1+=0.35');

    tl.addLabel('b2', `+=${clipPace.hold}`).call(() => setBeat(2), [], 'b2');
    tl.to(q('.stxmem-laser'), { x: 372, duration: clipPace.travel, ease: 'power2.inOut' }, 'b2');
    tl.to(q('.stxmem-shim-warn'), { opacity: 1, duration: 0.75, ease: 'power2.out' }, 'b2+=0.35');

    tl.addLabel('b3', `+=${clipPace.hold}`).call(() => setBeat(3), [], 'b3');
    tl.to(q('.stxmem-summary'), { opacity: 1, y: 0, duration: 0.85, ease: 'power2.out' }, 'b3');

    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-stuxnet-memory"
      stageLabel="MEMORY FORENSICS · GOLDEN BACKUP vs LIVE S7-315 SRAM & DLL SHIM"
      mitreId="T0831 / T1574.001"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="w-full h-full select-none" aria-label="Stuxnet memory forensics SRAM and DLL shim comparison blueprint">
        <FilmBackdrop prefix="stxmem" />

        {/* TOP BANNER */}
        <g transform="translate(28, 20)">
          <rect width="1144" height="44" rx="8" fill="#0d182b" stroke="#7e22ce" strokeWidth="1.5" />
          <rect x="0" y="0" width="8" height="44" rx="4" fill="#a855f7" />
          <text x="22" y="27" fill="#f8fafc" fontFamily={FONT} fontSize="13.5" fontWeight="700">
            FORENSIC MEMORY &amp; SRAM DIFF · OFFLINE GOLDEN BACKUP vs LIVE CPU 315-2DP vs ENG-WS01
          </text>
          <text x="1124" y="27" textAnchor="end" fill="#d8b4fe" fontFamily={FONT} fontSize="12.5" fontWeight="700">
            OB1 +136B · OB35 · DB890 · SHIM
          </text>
        </g>

        {/* PEDESTAL 1: OFFLINE GOLDEN BACKUP */}
        <g transform="translate(36, 98)">
          <rect width="346" height="414" rx="12" fill="#091f1a" stroke="#10b981" strokeWidth="1.8" />
          <text x="18" y="30" fill="#6ee7b7" fontFamily={FONT} fontSize="12.5" fontWeight="800">
            1 · OFFLINE GOLDEN BACKUP
          </text>
          <line x1="18" y1="42" x2="328" y2="42" stroke="#065f46" strokeWidth="1" />

          <rect x="18" y="64" width="310" height="84" rx="8" fill="#0b2c24" stroke="#10b981" strokeWidth="1.2" />
          <text x="32" y="92" fill="#f8fafc" fontFamily={FONT} fontSize="12" fontWeight="800">
            OB1 (Main Scan Cycle)
          </text>
          <text x="32" y="116" fill="#6ee7b7" fontFamily={FONT} fontSize="11">
            Size: 412 Bytes · Clean Plant Logic
          </text>
          <text x="32" y="136" fill="#94a3b8" fontFamily={FONT} fontSize="10">
            SHA-256 matches offline archive
          </text>

          <rect x="18" y="166" width="310" height="72" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1" />
          <text x="32" y="196" fill="#cbd5e1" fontFamily={FONT} fontSize="11.5" fontWeight="700">
            OB35 (Cyclic Interrupt)
          </text>
          <text x="32" y="220" fill="#6ee7b7" fontFamily={FONT} fontSize="11">
            Status: NOT PRESENT (Empty Slot)
          </text>

          <rect x="18" y="256" width="310" height="72" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1" />
          <text x="32" y="286" fill="#cbd5e1" fontFamily={FONT} fontSize="11.5" fontWeight="700">
            DB890 (Data Block)
          </text>
          <text x="32" y="310" fill="#6ee7b7" fontFamily={FONT} fontSize="11">
            Status: NOT PRESENT (Empty Slot)
          </text>

          <rect x="18" y="346" width="310" height="48" rx="8" fill="#064e3b" />
          <text x="173" y="375" textAnchor="middle" fill="#ecfdf5" fontFamily={FONT} fontSize="11.5" fontWeight="800">
            GROUND TRUTH BASELINE · VERIFIED
          </text>
        </g>

        {/* PEDESTAL 2: LIVE TAMPERED S7-315 SRAM */}
        <g transform="translate(427, 98)">
          <rect width="346" height="414" rx="12" fill="#1e0f17" stroke="#e11d48" strokeWidth="1.8" />
          <text x="18" y="30" fill="#fda4af" fontFamily={FONT} fontSize="12.5" fontWeight="800">
            2 · LIVE S7-315 SRAM (INFECTED)
          </text>
          <line x1="18" y1="42" x2="328" y2="42" stroke="#881337" strokeWidth="1" />

          <g className="stxmem-diff-red">
            <rect x="18" y="64" width="310" height="94" rx="8" fill="#31101d" stroke="#f43f5e" strokeWidth="1.8" />
            <text x="32" y="90" fill="#fda4af" fontFamily={FONT} fontSize="12" fontWeight="800">
              OB1 (HIJACKED · 548 BYTES)
            </text>
            <text x="32" y="114" fill="#fbbf24" fontFamily={FONT} fontSize="11.5" fontWeight="700">
              +136B Prologue: UC FC1874
            </text>
            <text x="32" y="138" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
              Redirects scan cycle into attack code
            </text>

            <rect x="18" y="174" width="310" height="72" rx="8" fill="#31101d" stroke="#f43f5e" strokeWidth="1.5" />
            <text x="32" y="202" fill="#fda4af" fontFamily={FONT} fontSize="11.5" fontWeight="800">
              OB35 (INJECTED · 100ms WATCHDOG)
            </text>
            <text x="32" y="226" fill="#fde68a" fontFamily={FONT} fontSize="10.5">
              Drives 1,410 Hz -&gt; 2 Hz VFD sweep
            </text>

            <rect x="18" y="262" width="310" height="72" rx="8" fill="#2c1d0a" stroke="#f59e0b" strokeWidth="1.5" />
            <text x="32" y="290" fill="#fde68a" fontFamily={FONT} fontSize="11.5" fontWeight="800">
              DB890 (INJECTED · 21s REPLAY)
            </text>
            <text x="32" y="314" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
              Feeds spoofed 1,064 Hz to WinCC
            </text>
          </g>

          <rect x="18" y="346" width="310" height="48" rx="8" fill="#881337" />
          <text x="173" y="375" textAnchor="middle" fill="#fff1f2" fontFamily={FONT} fontSize="11.5" fontWeight="800">
            MISMATCH DETECTED · LOGIC TAMPERED
          </text>
        </g>

        {/* PEDESTAL 3: ENGINEERING HOST PROXY SHIM */}
        <g transform="translate(818, 98)">
          <rect width="346" height="414" rx="12" fill="#1e170a" stroke="#f59e0b" strokeWidth="1.8" />
          <text x="18" y="30" fill="#fde68a" fontFamily={FONT} fontSize="12.5" fontWeight="800">
            3 · ENG-WS01 HOST DLL SHIM
          </text>
          <line x1="18" y1="42" x2="328" y2="42" stroke="#78350f" strokeWidth="1" />

          <g className="stxmem-shim-warn">
            <rect x="18" y="64" width="310" height="114" rx="8" fill="#2e200b" stroke="#f59e0b" strokeWidth="1.8" />
            <text x="32" y="92" fill="#fde68a" fontFamily={FONT} fontSize="12" fontWeight="800">
              s7otbxdx.dll (PROXY SHIM)
            </text>
            <text x="32" y="116" fill="#fb7185" fontFamily={FONT} fontSize="11" fontWeight="700">
              Authenticode: UNSIGNED (False)
            </text>
            <text x="32" y="140" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
              Hooks 16 block read/write exports
            </text>
            <text x="32" y="162" fill="#cbd5e1" fontFamily={FONT} fontSize="10.5">
              Hides OB1/OB35/DB890 in STEP 7
            </text>

            <rect x="18" y="196" width="310" height="128" rx="8" fill="#0b2424" stroke="#0f766e" strokeWidth="1.5" />
            <text x="32" y="224" fill="#5eead4" fontFamily={FONT} fontSize="12" fontWeight="800">
              s7otbxsx.dll (RENAMED REAL)
            </text>
            <text x="32" y="248" fill="#6ee7b7" fontFamily={FONT} fontSize="11">
              Authenticode: Siemens AG (Valid)
            </text>
            <text x="32" y="274" fill="#cbd5e1" fontFamily={FONT} fontSize="10.5">
              Presence of sibling s7otbxsx.dll is
            </text>
            <text x="32" y="296" fill="#fbbf24" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              high-confidence Stuxnet IOC
            </text>
          </g>

          <rect x="18" y="346" width="310" height="48" rx="8" fill="#92400e" />
          <text x="173" y="375" textAnchor="middle" fill="#fffbeb" fontFamily={FONT} fontSize="11.5" fontWeight="800">
            HOST ROOTKIT BLINDFOLD EXPOSED
          </text>
        </g>

        {/* SWEEPING COMPARISON LASER LINE (CENTERED AT t=0 OVER MIDDLE PEDESTAL) */}
        <g transform="translate(600, 92)">
          <g className="stxmem-laser">
            <rect x="-4" y="0" width="8" height="426" fill="#f43f5e" opacity="0.52" />
            <rect x="-1" y="0" width="2" height="426" fill="#fda4af" />
          </g>
        </g>

        {/* BOTTOM FOOTER SUMMARY */}
        <g transform="translate(28, 540)">
          <g className="stxmem-summary">
            <rect width="1144" height="72" rx="10" fill="#0b1322" stroke="#7e22ce" strokeWidth="1.5" />
            <text x="20" y="30" fill="#d8b4fe" fontFamily={FONT} fontSize="12.5" fontWeight="800">
              FORENSIC CORRELATION VERDICT · CLEAN-HOST SRAM DIFF + SYSMON EID 7 + PASSIVE TAP
            </text>
            <text x="20" y="54" fill="#cbd5e1" fontFamily={FONT} fontSize="11.5">
              Comparing offline golden STEP 7 backups from an uncompromised laptop defeats both s7otbxdx.dll read-masking and DB890 WinCC replay.
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
