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
    technical: 'Dump 0x000001E4A2100000 from volatile RAM to extract the decrypted stage-2 .NET assembly intact.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'CLEAN VAULT', transform: 'scale(1.25) translate(120px, -18px)' },
  { id: 'DIRTY COW', transform: 'scale(1.28) translate(0px, -18px)' },
  { id: 'UNBACKED RAM', transform: 'scale(1.25) translate(-120px, -18px)' },
];

export function AmsiMemoryDiffClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.amsimem-laser'), { x: -380, opacity: 0.9 });
    tl.set(q('.amsimem-dirty'), { opacity: 0.35 });
    tl.set(q('.amsimem-unbacked'), { opacity: 0.35 });
    tl.set(q('.amsimem-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.amsimem-laser'), { x: -380, duration: 0.4, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.amsimem-laser'), { x: 0, duration: clipPace.travel, ease: 'power2.inOut' }, 'b1');
    tl.to(q('.amsimem-dirty'), { opacity: 1, duration: clipPace.teach, ease: 'power2.out' }, 'b1+=0.2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.amsimem-laser'), { x: 380, duration: clipPace.travel, ease: 'power2.inOut' }, 'b2');
    tl.to(q('.amsimem-unbacked'), { opacity: 1, duration: clipPace.teach, ease: 'power2.out' }, 'b2+=0.2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.amsimem-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-amsi-memory"
      stageLabel="MEMORY FORENSICS"
      mitreId="T1562.001 / T1620"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Forensic comparison bench under a sweeping crimson laser comparing clean on-disk System32 amsi.dll with six intact copper fuses, live dirty Copy-on-Write RAM at 0x7FF9C2142840 with the six-pin brass jumper, and unbacked MEM_PRIVATE RWX reflective drone at 0x000001E4A2100000"
      >
        <defs>
          <linearGradient id="amsimem-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#162033" />
            <stop offset="100%" stopColor="#0a101d" />
          </linearGradient>
          <linearGradient id="amsimem-steel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <linearGradient id="amsimem-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>
          <linearGradient id="amsimem-copper" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fed7aa" />
            <stop offset="45%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#7c2d12" />
          </linearGradient>
          <linearGradient id="amsimem-beam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fb7185" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#e11d48" stopOpacity="0.12" />
          </linearGradient>
          <pattern id="amsimem-hazard" width="24" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
            <rect width="12" height="14" fill="#f59e0b" />
            <rect x="12" width="12" height="14" fill="#0f172a" />
          </pattern>
        </defs>

        <FilmBackdrop prefix="amsimem" />

        {/* Forensic Inspection Hall Backdrop */}
        <rect x="24" y="48" width="1152" height="436" rx="14" fill="url(#amsimem-wall)" stroke="#334155" strokeWidth="2" />
        {/* Overhead Laser Gantry Rail */}
        <rect x="36" y="76" width="1128" height="12" rx="4" fill="#334155" stroke="#64748b" />
        <rect x="26" y="424" width="1148" height="58" fill="#0f172a" />
        <rect x="26" y="418" width="1148" height="10" fill="url(#amsimem-hazard)" opacity="0.85" />

        {/* Header */}
        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          MEMORY FORENSICS BENCH · CLEAN ON-DISK AMSI.DLL VS. DIRTY COW RAM VS. UNBACKED RWX PE
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#fb7185" fontSize="12" fontFamily={FONT}>
          PE-SIEVE · MONETA · PID 5412
        </text>

        {/* PEDESTAL 1: Clean On-Disk Vault Cassette (6 Intact Copper Fuses) */}
        <g transform="translate(46, 118)">
          <rect x="0" y="0" width="346" height="298" rx="12" fill="url(#amsimem-steel)" stroke="#10b981" strokeWidth="2.4" />
          <rect x="14" y="12" width="318" height="32" rx="6" fill="#052e16" stroke="#10b981" strokeWidth="1.2" />
          <text x="173" y="33" textAnchor="middle" fill="#86efac" fontSize="11.2" fontWeight="700" fontFamily={FONT}>
            1 · CLEAN ON-DISK VAULT (RX 0x20)
          </text>

          {/* Illustrated 6 intact copper fuses in ceramic socket */}
          <rect x="20" y="56" width="306" height="104" rx="8" fill="#090f1a" stroke="#10b981" strokeWidth="1.8" />
          <rect x="34" y="132" width="278" height="16" rx="4" fill="#1e293b" stroke="#475569" />
          {['4C', '8B', 'DC', '49', '89', '5B'].map((b, i) => (
            <g key={b + i} transform={`translate(${62 + i * 44}, 72)`}>
              <rect x="-12" y="0" width="24" height="60" rx="5" fill="url(#amsimem-copper)" stroke="#fdba74" strokeWidth="1.4" />
              <rect x="-9" y="14" width="18" height="32" rx="2" fill="#0891b2" fillOpacity="0.82" />
              <text x="0" y="34" textAnchor="middle" fill="#f8fafc" fontSize="9.4" fontWeight="800" fontFamily={FONT}>
                {b}
              </text>
            </g>
          ))}

          {/* Technical spec block */}
          <rect x="20" y="172" width="306" height="112" rx="8" fill="#052e16" stroke="#10b981" strokeWidth="1.4" />
          <text x="173" y="198" textAnchor="middle" fill="#86efac" fontSize="10.8" fontWeight="800" fontFamily={FONT}>
            C:\Windows\System32\amsi.dll
          </text>
          <text x="173" y="222" textAnchor="middle" fill="#f8fafc" fontSize="9.8" fontFamily={FONT}>
            MEM_IMAGE · Shared Working Set
          </text>
          <text x="173" y="244" textAnchor="middle" fill="#cbd5e1" fontSize="9.6" fontFamily={FONT}>
            mov r11, rsp; mov [r11+8], rbx
          </text>
          <text x="173" y="268" textAnchor="middle" fill="#86efac" fontSize="9.8" fontWeight="700" fontFamily={FONT}>
            VERDICT: 6 INTACT FUSES ✓
          </text>
        </g>

        {/* PEDESTAL 2: Dirty Copy-on-Write Private Page (Solid 6-Pin Brass Jumper) */}
        <g transform="translate(427, 118)">
          <g className="amsimem-dirty">
            <rect x="0" y="0" width="346" height="298" rx="12" fill="url(#amsimem-steel)" stroke="#f59e0b" strokeWidth="2.4" />
            <rect x="14" y="12" width="318" height="32" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
            <text x="173" y="33" textAnchor="middle" fill="#fde68a" fontSize="11.2" fontWeight="700" fontFamily={FONT}>
              2 · DIRTY COW RAM (0x7FF9C2142840)
            </text>

            {/* Illustrated 6-pin solid brass U-jumper seated in sockets */}
            <rect x="20" y="56" width="306" height="104" rx="8" fill="#1c0d04" stroke="#f59e0b" strokeWidth="2" />
            <rect x="34" y="132" width="278" height="16" rx="4" fill="#1e293b" stroke="#475569" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <rect
                key={i}
                x={54 + i * 44}
                y="108"
                width="16"
                height="28"
                rx="3"
                fill="url(#amsimem-brass)"
                stroke="#fef08a"
                strokeWidth="1.2"
              />
            ))}
            <rect x="44" y="72" width="258" height="38" rx="7" fill="url(#amsimem-brass)" stroke="#fef08a" strokeWidth="2" />
            <rect x="52" y="79" width="242" height="24" rx="4" fill="#450a0a" />
            <text x="173" y="95" textAnchor="middle" fill="#fef08a" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
              B8 57 00 07 80 C3
            </text>

            {/* Technical spec block */}
            <rect x="20" y="172" width="306" height="112" rx="8" fill="#450a0a" stroke="#f59e0b" strokeWidth="1.4" />
            <text x="173" y="198" textAnchor="middle" fill="#fef08a" fontSize="10.8" fontWeight="800" fontFamily={FONT}>
              mov eax, 0x80070057; ret
            </text>
            <text x="173" y="222" textAnchor="middle" fill="#fda4af" fontSize="9.8" fontFamily={FONT}>
              MEM_IMAGE · Private Copy-on-Write
            </text>
            <text x="173" y="244" textAnchor="middle" fill="#e2e8f0" fontSize="9.6" fontFamily={FONT}>
              Restored 0x20 RX · Still Dirty in RAM!
            </text>
            <text x="173" y="268" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontWeight="700" fontFamily={FONT}>
              VERDICT: AMSI PROLOGUE PATCHED
            </text>
          </g>
        </g>

        {/* PEDESTAL 3: Unbacked MEM_PRIVATE RWX Hovering Drone */}
        <g transform="translate(808, 118)">
          <g className="amsimem-unbacked">
            <rect x="0" y="0" width="346" height="298" rx="12" fill="url(#amsimem-steel)" stroke="#fb7185" strokeWidth="2.4" />
            <rect x="14" y="12" width="318" height="32" rx="6" fill="#450a0a" stroke="#fb7185" strokeWidth="1.2" />
            <text x="173" y="33" textAnchor="middle" fill="#fda4af" fontSize="11.2" fontWeight="700" fontFamily={FONT}>
              3 · UNBACKED RWX (0x000001E4A2100000)
            </text>

            {/* Illustrated hovering untethered drone above empty platform */}
            <rect x="20" y="56" width="306" height="104" rx="8" fill="#1e0836" stroke="#fb7185" strokeWidth="2" />
            <g transform="translate(173, 98)">
              <line x1="-58" y1="-16" x2="58" y2="16" stroke="#94a3b8" strokeWidth="4" />
              <line x1="-58" y1="16" x2="58" y2="-16" stroke="#94a3b8" strokeWidth="4" />
              {[
                [-58, -16],
                [58, -16],
                [-58, 16],
                [58, 16],
              ].map(([rx, ry], idx) => (
                <ellipse key={idx} cx={rx} cy={ry} rx="18" ry="7" fill="#3b0764" stroke="#c084fc" strokeWidth="2" />
              ))}
              <polygon points="0,-20 20,0 0,20 -20,0" fill="#450a0a" stroke="#fb7185" strokeWidth="2" />
              <circle cx="0" cy="0" r="6" fill="#fef08a" />
            </g>
            <ellipse cx="173" cy="146" rx="86" ry="9" fill="none" stroke="#fb7185" strokeWidth="2.5" strokeDasharray="8 5" />

            {/* Technical spec block */}
            <rect x="20" y="172" width="306" height="112" rx="8" fill="#450a0a" stroke="#fb7185" strokeWidth="1.4" />
            <text x="173" y="198" textAnchor="middle" fill="#e9d5ff" fontSize="10.8" fontWeight="800" fontFamily={FONT}>
              4D 5A 90 00 · 184 KB MEM_PRIVATE
            </text>
            <text x="173" y="222" textAnchor="middle" fill="#fda4af" fontSize="9.8" fontFamily={FONT}>
              Backing FileObject: &lt;NULL / NONE&gt;
            </text>
            <text x="173" y="244" textAnchor="middle" fill="#7dd3fc" fontSize="9.6" fontFamily={FONT}>
              CLR Heap @ 0x000001E4A2150000 (96 KB)
            </text>
            <text x="173" y="268" textAnchor="middle" fill="#fef08a" fontSize="9.8" fontWeight="700" fontFamily={FONT}>
              VERDICT: FILELESS REFLECTIVE PE
            </text>
          </g>
        </g>

        {/* Sweeping Crimson Forensic Comparison Laser Gantry */}
        <g transform="translate(600, 74)">
          <g className="amsimem-laser">
            <rect x="-22" y="0" width="44" height="22" rx="5" fill="#e11d48" stroke="#fecdd3" strokeWidth="1.6" />
            <polygon points="-14,22 14,22 36,348 -36,348" fill="url(#amsimem-beam)" />
            <line x1="0" y1="22" x2="0" y2="348" stroke="#fecdd3" strokeWidth="2" strokeDasharray="8 6" />
          </g>
        </g>

        {/* Bottom Forensic Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="amsimem-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#180710" stroke="#fb7185" strokeWidth="2.4" />
            <rect x="18" y="18" width="166" height="54" rx="8" fill="#450a0a" stroke="#fb7185" strokeWidth="1.6" />
            <text x="101" y="41" textAnchor="middle" fill="#fecdd3" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
              RAM TRI-DIFF
            </text>
            <text x="101" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              DFIR PROOF
            </text>
            <text x="204" y="40" fill="#f8fafc" fontSize="13.2" fontWeight="700" fontFamily={FONT}>
              COMBINED PROOF: Dirty CoW amsi.dll (0x7FF9C2142840) + Unbacked RWX PE (0x000001E4A2100000)
            </text>
            <text x="204" y="66" fill="#fde68a" fontSize="11.2" fontFamily={FONT}>
              Dump 0x000001E4A2100000 with PE-sieve / Moneta to recover the decrypted 184 KB reflective .NET payload
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
