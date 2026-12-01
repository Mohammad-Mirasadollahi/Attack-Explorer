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
    title: 'PASTELOADER spawns sacrificial dllhost.exe (PID 7320) to survive mmc.exe window closure',
    story: 'Before the employee shuts the ledger, the airborne crimson engine opens a sealed courier booth next door.',
    technical: 'mmc.exe creates legitimate COM surrogate C:\\Windows\\System32\\dllhost.exe so C2 persists after MMC exits.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Shared RwSection (NtCreateSection + NtMapViewOfSection) maps 312 KB Cobalt Strike Beacon',
    story: 'A crimson twin storage locker glides across the overhead rail into the courier booth and lights its roof radio mast.',
    technical: 'Cross-process section mapping injects Beacon at 0x21908400000 while Sysmon EID 10 logs 0x1FFFFF access from mmc.exe.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Injected dllhost.exe establishes TLS 1.3 HTTPS C2 beacon to 198.51.100.84:443',
    story: 'Wearing the courier’s spotless official uniform, the hidden radio begins pulsing encrypted signals past the gate.',
    technical: 'Cobalt Strike uses indirect syscalls and sleep masking to blend outbound HTTPS traffic under signed dllhost.exe.',
  },
  {
    id: 3,
    tag: '04',
    title: 'SOC KQL Triad Hunt & MSRC CVE-2024-43572 patch permanently neutralize GrimResource',
    story: 'Watchtower inspectors lock onto the prism-and-gears trail and seal the cracked switchboard glass forever.',
    technical: 'Correlating mmc.exe + apds.dll + jscript.dll + clr.dll + dllhost EID 10 catches every variant; CVE-2024-43572 closes the bug.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'RWSECTION', transform: 'scale(1.24) translate(110px, -12px)' },
  { id: 'DLLHOST C2', transform: 'scale(1.24) translate(0px, -12px)' },
  { id: 'KQL & PATCH', transform: 'scale(1.24) translate(-110px, -12px)' },
];

export function GrimStep4InjectHuntClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.g4-src'), { x: -36, opacity: 0.3 });
    tl.set(q('.g4-arr1'), { strokeDasharray: 160, strokeDashoffset: 160 });
    tl.set(q('.g4-tgt'), { scale: 0.84, opacity: 0, transformOrigin: '155px 96px' });
    tl.set(q('.g4-arr2'), { strokeDasharray: 160, strokeDashoffset: 160 });
    tl.set(q('.g4-fix'), { y: 16, opacity: 0.2 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.g4-src'), { x: 0, opacity: 1, duration: clipPace.travel, ease: 'power2.out' }, 'b0');

    tl.addLabel('b1', `+=${clipPace.hold}`).call(() => setBeat(1), [], 'b1');
    tl.to(q('.g4-arr1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b1');
    tl.to(q('.g4-tgt'), { scale: 1, opacity: 1, duration: 0.85, ease: 'back.out(1.6)' }, 'b1+=0.2');

    tl.addLabel('b2', `+=${clipPace.hold}`).call(() => setBeat(2), [], 'b2');
    tl.to(q('.g4-arr2'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b2');

    tl.addLabel('b3', `+=${clipPace.hold}`).call(() => setBeat(3), [], 'b3');
    tl.to(q('.g4-fix'), { y: 0, opacity: 1, stagger: 0.2, duration: 0.75, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-grim-step4"
      stageLabel="STEP 04 · RWSECTION INJECTION INTO DLLHOST.EXE & KQL HUNT"
      mitreId="T1055.002"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="w-full h-full select-none" aria-label="Step 4 RwSection injection into dllhost.exe and KQL containment blueprint">
        <FilmBackdrop prefix="g4" />

        <g transform="translate(28, 20)">
          <rect width="1144" height="44" rx="8" fill="#0d182b" stroke="#065f46" strokeWidth="1.5" />
          <rect x="0" y="0" width="8" height="44" rx="4" fill="#10b981" />
          <text x="22" y="27" fill="#f8fafc" fontFamily={FONT} fontSize="13" fontWeight="700">
            CROSS-PROCESS MIGRATION: mmc.exe (6148) -&gt; dllhost.exe (7320) · MSRC CVE-2024-43572
          </text>
          <text x="1124" y="27" textAnchor="end" fill="#6ee7b7" fontFamily={FONT} fontSize="12" fontWeight="700">
            SYSMON EID 7 / 10 + KQL HUNT
          </text>
        </g>

        {/* COLUMN 1: MMC SOURCE & RWSECTION */}
        <g transform="translate(36, 92)">
          <rect width="318" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#fbbf24" fontFamily={FONT} fontSize="12" fontWeight="800">
            01 · SHARED RWSECTION MAP
          </text>
          <line x1="18" y1="42" x2="300" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(20, 68)">
            <g className="g4-src">
              <rect width="278" height="172" rx="10" fill="#23121b" stroke="#f43f5e" strokeWidth="1.8" />
              <text x="14" y="28" fill="#fda4af" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                PASTELOADER (mmc.exe 6148)
              </text>
              <text x="14" y="54" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                1. Spawn dllhost.exe (PID 7320)
              </text>
              <text x="14" y="78" fill="#fbbf24" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                2. NtCreateSection (312 KB)
              </text>
              <text x="14" y="102" fill="#38bdf8" fontFamily={FONT} fontSize="10.5">
                3. NtMapViewOfSection (Local)
              </text>
              <text x="14" y="126" fill="#fb7185" fontFamily={FONT} fontSize="10.5">
                4. NtMapViewOfSection (Remote)
              </text>
              <text x="14" y="152" fill="#94a3b8" fontFamily={FONT} fontSize="10">
                Avoids WriteProcessMemory
              </text>
            </g>
          </g>

          <rect x="20" y="264" width="278" height="134" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1" />
          <text x="34" y="290" fill="#38bdf8" fontFamily={FONT} fontSize="11" fontWeight="700">
            SYSMON EID 10 ARTIFACT
          </text>
          <text x="34" y="314" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
            Src: mmc.exe (PID 6148)
          </text>
          <text x="34" y="336" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
            Dst: dllhost.exe (PID 7320)
          </text>
          <text x="34" y="358" fill="#fb7185" fontFamily={FONT} fontSize="10.5">
            Access: 0x1FFFFF (ALL_ACCESS)
          </text>
          <text x="34" y="380" fill="#fbbf24" fontFamily={FONT} fontSize="10">
            CallTrace: clr.dll | UNKNOWN
          </text>
        </g>

        <path className="g4-arr1" d="M 358 296 L 418 296" stroke="#f43f5e" strokeWidth="3.5" fill="none" strokeLinecap="round" />

        {/* COLUMN 2: DLLHOST BEACON */}
        <g transform="translate(422, 92)">
          <rect width="346" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#38bdf8" fontFamily={FONT} fontSize="12" fontWeight="800">
            02 · DLLHOST.EXE BEACON C2
          </text>
          <line x1="18" y1="42" x2="328" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(18, 66)">
            <g className="g4-tgt">
              <rect width="310" height="192" rx="10" fill="#121e2e" stroke="#38bdf8" strokeWidth="2" />
              <text x="16" y="28" fill="#7dd3fc" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                dllhost.exe (PID 7320)
              </text>
              <text x="16" y="54" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                Signed COM Surrogate Host
              </text>
              <text x="16" y="78" fill="#fb7185" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                Mapped: 0x0000021908400000
              </text>
              <text x="16" y="102" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                Payload: Cobalt Strike Beacon
              </text>
              <text x="16" y="126" fill="#34d399" fontFamily={FONT} fontSize="10.5">
                Egress: 198.51.100.84:443
              </text>
              <text x="16" y="150" fill="#cbd5e1" fontFamily={FONT} fontSize="10">
                Proto: TLS 1.3 Malleable HTTPS
              </text>
              <text x="16" y="174" fill="#94a3b8" fontFamily={FONT} fontSize="10">
                Survives user closing mmc.exe
              </text>
            </g>
          </g>

          <rect x="18" y="278" width="310" height="122" rx="8" fill="#0f172a" stroke="#1e3a5f" strokeWidth="1.2" />
          <text x="30" y="304" fill="#fbbf24" fontFamily={FONT} fontSize="11" fontWeight="800">
            WHY MIGRATE TO DLLHOST?
          </text>
          <text x="30" y="328" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
            • User often closes blank MMC
          </text>
          <text x="30" y="350" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
            • dllhost.exe is normal in RAM
          </text>
          <text x="30" y="372" fill="#38bdf8" fontFamily={FONT} fontSize="10.5">
            • Masks outbound TLS 1.3 beacon
          </text>
        </g>

        <path className="g4-arr2" d="M 772 296 L 830 296" stroke="#10b981" strokeWidth="3.5" fill="none" strokeLinecap="round" />

        {/* COLUMN 3: KQL & MSRC REMEDIATION */}
        <g transform="translate(834, 92)">
          <rect width="330" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#34d399" fontFamily={FONT} fontSize="12" fontWeight="800">
            03 · KQL HUNT &amp; MSRC PATCH
          </text>
          <line x1="18" y1="42" x2="312" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(18, 66)">
            <g className="g4-fix">
              <rect width="294" height="156" rx="9" fill="#17241e" stroke="#10b981" strokeWidth="1.8" />
              <text x="14" y="28" fill="#6ee7b7" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                DEFENDER / SIEM KQL QUERY
              </text>
              <text x="14" y="54" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                InitiatingProcess == &quot;mmc.exe&quot;
              </text>
              <text x="14" y="78" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                has(&quot;apds.dll&quot;) and
              </text>
              <text x="14" y="102" fill="#fb7185" fontFamily={FONT} fontSize="10.5">
                (has(&quot;jscript.dll&quot;) or
              </text>
              <text x="14" y="126" fill="#fb7185" fontFamily={FONT} fontSize="10.5">
                has(&quot;clr.dll&quot;)) -&gt; ALERT
              </text>
            </g>
          </g>

          <g transform="translate(18, 240)">
            <g className="g4-fix">
              <rect width="294" height="158" rx="9" fill="#1e1b2e" stroke="#a855f7" strokeWidth="1.5" />
              <text x="14" y="28" fill="#d8b4fe" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                PERMANENT CONTAINMENT
              </text>
              <text x="14" y="54" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                1. Patch MSRC CVE-2024-43572
              </text>
              <text x="14" y="78" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                2. Kill PIDs 6148 &amp; 7320 + Dump
              </text>
              <text x="14" y="102" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                3. Block 198.51.100.84:443
              </text>
              <text x="14" y="128" fill="#34d399" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                4. Enforce WDAC on .msc files
              </text>
            </g>
          </g>
        </g>

        <g transform="translate(28, 540)">
          <rect width="1144" height="72" rx="10" fill="#0b1322" stroke="#1e293b" strokeWidth="1.5" />
          <text x="20" y="30" fill="#34d399" fontFamily={FONT} fontSize="12" fontWeight="800">
            GROUNDED FORENSIC TAKEAWAY · ELASTIC SECURITY LABS &amp; MSRC CVE-2024-43572
          </text>
          <text x="20" y="54" fill="#cbd5e1" fontFamily={FONT} fontSize="11">
            Hunting the deterministic mmc.exe + apds.dll + jscript/clr triad catches GrimResource regardless of final injected C2 payload.
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
