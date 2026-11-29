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
    title: 'aukill.exe (PID 5104) unpacks outdated PROCEXP152.SYS (v16.32) from its maintenance toolkit',
    story: 'Carrying an old factory-stamped brass emergency wrench inside a toolkit, the intruder steps toward the reactor pit door.',
    technical: 'Drops C:\\Windows\\System32\\drivers\\PROCEXP152.sys (valid Microsoft signature) and calls CreateServiceW(SERVICE_KERNEL_DRIVER).',
  },
  {
    id: 1,
    tag: '02',
    title: 'Standard DSE checks only the authentic Microsoft factory stamp and waves the obsolete driver through',
    story: 'The blue checkpoint scanner inspects only the embossed factory crest on the brass handle, ignoring any recall notice.',
    technical: 'Driver Signature Enforcement (DSE) validates the legacy Microsoft Authenticode certificate while no blocklist is active.',
  },
  {
    id: 2,
    tag: '03',
    title: 'The steel reactor pit hatch opens as PROCEXP152.SYS maps straight into Ring 0 kernel memory',
    story: 'The floor hatch slides back and lowers the brass emergency wrench directly onto the deepest reactor control bus.',
    technical: 'SCM starts kernel service PROCEXP152, mapping the driver at 0xFFFFF80541200000 and exposing \\\\.\\PROCEXP152.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Sysmon Event ID 6 and System Event ID 7045 stamp the gatehouse audit log before EDR goes blind',
    story: 'The gatehouse log strip prints the exact serial hash of the obsolete wrench the moment it enters the pit.',
    technical: 'Alert on System EID 7045 (Type 0x1 kernel driver) + Sysmon EID 6 matching PROCEXP152.SYS SHA-256 in LOLDrivers.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'TOOL CRATE', transform: 'scale(1.24) translate(110px, -18px)' },
  { id: 'DSE GATE', transform: 'scale(1.28) translate(0px, -18px)' },
  { id: 'RING 0 PIT', transform: 'scale(1.24) translate(-115px, -20px)' },
];

export function AukillStep1DropClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.auk1-wrench'), { x: 0, y: 0, rotation: 0, opacity: 0.95, transformOrigin: '60px 20px' });
    tl.set(q('.auk1-scan-beam'), { opacity: 0.2 });
    tl.set(q('.auk1-stamp-ok'), { scale: 0.7, opacity: 0, transformOrigin: '80px 22px' });
    tl.set(q('.auk1-hatch-l'), { x: 0 });
    tl.set(q('.auk1-hatch-r'), { x: 0 });
    tl.set(q('.auk1-pit-glow'), { opacity: 0.2 });
    tl.set(q('.auk1-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.auk1-wrench'), { x: 255, y: -38, duration: clipPace.travel, ease: 'power2.inOut' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.auk1-scan-beam'), { opacity: 0.85, duration: 0.45, ease: 'power2.out' }, 'b1');
    tl.to(q('.auk1-stamp-ok'), { scale: 1, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.6)' }, 'b1+=0.25');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.auk1-hatch-l'), { x: -58, duration: 0.65, ease: 'power2.out' }, 'b2');
    tl.to(q('.auk1-hatch-r'), { x: 58, duration: 0.65, ease: 'power2.out' }, 'b2');
    tl.to(q('.auk1-wrench'), { x: 645, y: 76, rotation: 58, duration: clipPace.travel, ease: 'power2.inOut' }, 'b2+=0.18');
    tl.to(q('.auk1-pit-glow'), { opacity: 0.95, duration: 0.6, ease: 'power2.out' }, 'b2+=0.45');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.auk1-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-aukill-step1"
      stageLabel="STEP #1"
      mitreId="T1543.003"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Power-plant control room cross-section showing outdated factory-stamped brass emergency wrench PROCEXP152.SYS clearing the blue DSE crest-only checkpoint scanner into the deep Ring 0 reactor pit"
      >
        <defs>
          <linearGradient id="auk1-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#172033" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="auk1-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="45%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>
          <linearGradient id="auk1-steel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <linearGradient id="auk1-scan" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0.08" />
          </linearGradient>
          <pattern id="auk1-hazard" width="24" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
            <rect width="12" height="14" fill="#f59e0b" />
            <rect x="12" width="12" height="14" fill="#0f172a" />
          </pattern>
        </defs>

        <FilmBackdrop prefix="auk1" />

        {/* Architectural Power-Plant Control Hall Backdrop */}
        <rect x="24" y="48" width="1152" height="436" rx="14" fill="url(#auk1-wall)" stroke="#334155" strokeWidth="2" />
        {/* Roof Steel Truss & Industrial Pendant Lamps */}
        <line x1="28" y1="76" x2="1172" y2="76" stroke="#334155" strokeWidth="6" />
        {[180, 560, 940].map((lx) => (
          <g key={lx} transform={`translate(${lx}, 76)`}>
            <polygon points="-28,0 28,0 40,18 -40,18" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
            <rect x="-32" y="18" width="64" height="6" rx="3" fill="#fde68a" opacity="0.88" />
          </g>
        ))}
        {/* Horizontal coolant & high-voltage wall pipes */}
        <rect x="28" y="128" width="1144" height="8" fill="#0369a1" opacity="0.48" />
        <rect x="28" y="142" width="1144" height="6" fill="#b45309" opacity="0.45" />
        {/* Concrete turbine floor & hazard curb */}
        <rect x="26" y="424" width="1148" height="58" fill="#0f172a" />
        <rect x="26" y="420" width="1148" height="10" fill="url(#auk1-hazard)" opacity="0.85" />

        {/* Top Header */}
        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          SRV-APP-09 · SIGNED DRIVER DROP &amp; RING 0 LOAD (PROCEXP152.SYS v16.32)
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#fbbf24" fontSize="12" fontFamily={FONT}>
          MITRE T1543.003 · SYSMON EID 6 + EID 7045
        </text>

        {/* LEFT ZONE: Maintenance Tool Crate (aukill.exe PID 5104) */}
        <g transform="translate(68, 224)">
          <rect x="0" y="0" width="240" height="196" rx="10" fill="url(#auk1-steel)" stroke="#f59e0b" strokeWidth="2.2" />
          <rect x="14" y="12" width="212" height="30" rx="5" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="120" y="31" textAnchor="middle" fill="#fde68a" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
            MAINTENANCE CRATE
          </text>
          {/* Open steel crate body & tool rack ribs */}
          <rect x="18" y="56" width="204" height="72" rx="6" fill="#090f1a" stroke="#475569" strokeWidth="1.6" />
          <text x="120" y="82" textAnchor="middle" fill="#f8fafc" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
            aukill.exe · PID 5104
          </text>
          <text x="120" y="102" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
            NT AUTHORITY\SYSTEM
          </text>
          <text x="120" y="119" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily={FONT}>
            System32\drivers\PROCEXP152.sys
          </text>
          <rect x="18" y="140" width="204" height="42" rx="6" fill="#1e293b" stroke="#64748b" />
          <text x="120" y="159" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontWeight="700" fontFamily={FONT}>
            CreateServiceW(TYPE 0x1)
          </text>
          <text x="120" y="174" textAnchor="middle" fill="#cbd5e1" fontSize="9.4" fontFamily={FONT}>
            StartServiceW(&quot;PROCEXP152&quot;)
          </text>
        </g>

        {/* CENTER ZONE: Crest-Only DSE Security Checkpoint Arch */}
        <g transform="translate(418, 124)">
          {/* Twin solid steel checkpoint jamb piers */}
          <rect x="0" y="36" width="38" height="260" rx="4" fill="url(#auk1-steel)" stroke="#38bdf8" strokeWidth="2" />
          <rect x="266" y="36" width="38" height="260" rx="4" fill="url(#auk1-steel)" stroke="#38bdf8" strokeWidth="2" />
          {/* Heavy Top Scanner Lintel */}
          <rect x="-12" y="0" width="328" height="48" rx="8" fill="#082f49" stroke="#38bdf8" strokeWidth="2.4" />
          <text x="152" y="21" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="800" fontFamily={FONT}>
            DSE CREST-ONLY CHECKPOINT ARCH
          </text>
          <text x="152" y="38" textAnchor="middle" fill="#bae6fd" fontSize="9.8" fontFamily={FONT}>
            CHECKS MICROSOFT STAMP ONLY · NO RECALL LIST
          </text>

          {/* Optical Scanner Lenses on inner jambs */}
          <rect x="38" y="64" width="10" height="196" fill="#38bdf8" opacity="0.85" />
          <rect x="256" y="64" width="10" height="196" fill="#38bdf8" opacity="0.85" />

          {/* Blue Laser Scan Curtain */}
          <g className="auk1-scan-beam">
            <rect x="48" y="50" width="208" height="244" fill="url(#auk1-scan)" />
            <line x1="48" y1="158" x2="256" y2="158" stroke="#7dd3fc" strokeWidth="3" strokeDasharray="8 6" />
          </g>

          {/* Stamp Approved Badge */}
          <g transform="translate(72, 212)">
            <g className="auk1-stamp-ok">
              <rect x="0" y="0" width="160" height="58" rx="8" fill="#052e16" stroke="#22c55e" strokeWidth="2" />
              <text x="80" y="24" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="800" fontFamily={FONT}>
                CREST VALID ✓
              </text>
              <text x="80" y="44" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontFamily={FONT}>
                MSFT Authenticode v16.32
              </text>
            </g>
          </g>
        </g>

        {/* RIGHT ZONE: Deep Ring 0 Reactor Pit Shaft + Sliding Blast Hatch */}
        <g transform="translate(822, 166)">
          {/* Pit Collar & Recessed Shaft */}
          <rect x="0" y="100" width="308" height="154" rx="10" fill="#1e293b" stroke="#e11d48" strokeWidth="2.4" />
          <rect x="24" y="114" width="260" height="126" rx="6" fill="#060b16" stroke="#475569" strokeWidth="1.6" />

          {/* Glowing Ring 0 Kernel Bus inside pit */}
          <g className="auk1-pit-glow">
            <rect x="34" y="128" width="240" height="100" rx="6" fill="#450a0a" opacity="0.65" />
            <text x="154" y="162" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="800" fontFamily={FONT}>
              RING 0 KERNEL PIT
            </text>
            <text x="154" y="186" textAnchor="middle" fill="#fef08a" fontSize="11" fontWeight="700" fontFamily={FONT}>
              0xFFFFF80541200000
            </text>
            <text x="154" y="210" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
              Exposes \\.\PROCEXP152
            </text>
          </g>

          {/* Split Sliding Steel Pit Hatch Doors */}
          <g transform="translate(22, 92)">
            <g className="auk1-hatch-l">
              <rect x="0" y="0" width="132" height="22" rx="4" fill="url(#auk1-steel)" stroke="#f59e0b" strokeWidth="1.6" />
              <text x="66" y="15" textAnchor="middle" fill="#fde68a" fontSize="9" fontWeight="700" fontFamily={FONT}>
                PIT HATCH L
              </text>
            </g>
          </g>
          <g transform="translate(154, 92)">
            <g className="auk1-hatch-r">
              <rect x="0" y="0" width="132" height="22" rx="4" fill="url(#auk1-steel)" stroke="#f59e0b" strokeWidth="1.6" />
              <text x="66" y="15" textAnchor="middle" fill="#fde68a" fontSize="9" fontWeight="700" fontFamily={FONT}>
                PIT HATCH R
              </text>
            </g>
          </g>

          {/* Gatehouse Wall Banner above Pit */}
          <rect x="18" y="0" width="272" height="62" rx="8" fill="#090f1a" stroke="#e11d48" strokeWidth="1.8" />
          <text x="154" y="24" textAnchor="middle" fill="#fda4af" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
            DEEP REACTOR CONTROL PIT
          </text>
          <text x="154" y="45" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
            KERNEL RING 0 OUTRANKS PPL ARMOR
          </text>
        </g>

        {/* ANIMATED HERO PROP: Forged Brass Emergency Wrench (PROCEXP152.SYS v16.32) */}
        <g transform="translate(216, 250)">
          <g className="auk1-wrench">
            {/* Wrench Shank */}
            <rect x="0" y="10" width="128" height="20" rx="5" fill="url(#auk1-brass)" stroke="#fef08a" strokeWidth="1.6" />
            <rect x="18" y="16" width="76" height="8" rx="3" fill="#78350f" />
            {/* C-Jaw Coupler Head */}
            <path
              d="M120,0 C142,0 154,10 154,20 C154,30 142,40 120,40 L120,30 L138,30 L138,10 L120,10 Z"
              fill="url(#auk1-brass)"
              stroke="#fef08a"
              strokeWidth="1.6"
            />
            {/* Tail Ring Spanner */}
            <circle cx="0" cy="20" r="14" fill="none" stroke="url(#auk1-brass)" strokeWidth="6" />
            {/* Embossed Authentic Factory Crest Medallion */}
            <circle cx="72" cy="20" r="14" fill="#fef3c7" stroke="#92400e" strokeWidth="2.4" />
            <rect x="65" y="13" width="6" height="6" fill="#0284c7" />
            <rect x="73" y="13" width="6" height="6" fill="#059669" />
            <rect x="65" y="21" width="6" height="6" fill="#d97706" />
            <rect x="73" y="21" width="6" height="6" fill="#b45309" />
            {/* Crisp Label Tag */}
            <rect x="-4" y="-26" width="152" height="20" rx="4" fill="#090f1a" stroke="#f59e0b" strokeWidth="1.2" />
            <text x="72" y="-12" textAnchor="middle" fill="#fef08a" fontSize="10" fontWeight="800" fontFamily={FONT}>
              PROCEXP152.SYS v16.32
            </text>
          </g>
        </g>

        {/* Bottom Gatehouse Audit Strip (Sysmon EID 6 + System EID 7045) */}
        <g transform="translate(64, 510)">
          <g className="auk1-bar">
            <rect x="0" y="0" width="1072" height="90" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.2" />
            <rect x="18" y="16" width="174" height="58" rx="8" fill="#082f49" stroke="#38bdf8" strokeWidth="1.6" />
            <text x="105" y="40" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
              GATEHOUSE LOG
            </text>
            <text x="105" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              MITRE T1543.003
            </text>
            <text x="214" y="38" fill="#f8fafc" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              DETECTION: Sysmon Event ID 6 (DriverLoaded) + System Event ID 7045 (ServiceType 0x1)
            </text>
            <text x="214" y="64" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Alert on valid Microsoft-signed PROCEXP152.SYS hashes matching LOLDrivers before Ring 0 blinds EDR
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
