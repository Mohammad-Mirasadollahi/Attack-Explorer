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
    title: 'At the hardened sister plant, CI.dll scans PROCEXP152.SYS SHA-256 against DriverSiPolicy.p7b',
    story: 'Before the pit hatch can unlock, an emerald recall laser checks the brass wrench serial against the official banned-tool bulletin.',
    technical: 'HVCI (Hypervisor-Protected Code Integrity) + Microsoft Recommended Driver Block Rules inspect every kernel driver pre-load.',
  },
  {
    id: 1,
    tag: '02',
    title: 'The heavy emerald factory-recall shutter slams down, rejecting the banned wrench with 0xC0000428',
    story: 'A reinforced emerald blast door drops across the reactor shaft, bouncing the obsolete brass wrench harmlessly backward.',
    technical: 'CI.dll returns STATUS_INVALID_IMAGE_HASH (0xC0000428) and writes CodeIntegrity/Operational Event ID 3077.',
  },
  {
    id: 2,
    tag: '03',
    title: 'All sapphire watchtowers remain bright and armed, stopping pre-ransomware staging cold',
    story: 'Every sapphire beacon stays brilliantly lit across the turbine hall, catching LockBit / MedusaLocker crews before the vaults.',
    technical: 'PPL-protected MsMpEng.exe (PID 2188) and EDR stay 100% online and immediately quarantine aukill.exe.',
  },
  {
    id: 3,
    tag: '04',
    title: 'CodeIntegrity Event ID 3077 gives SOC analysts a zero-false-positive P1 alarm of admin compromise',
    story: 'The recall lock not only seals the pit entrance—it sounds an unmistakable control-room alarm that an intruder holds local keys.',
    technical: 'Enforce HVCI + Driver Blocklist via Intune/GPO with UEFI Lock and alert on CodeIntegrity EID 3076 & 3077.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'RECALL SCAN', transform: 'scale(1.24) translate(105px, -18px)' },
  { id: 'HVCI SHUTTER', transform: 'scale(1.28) translate(0px, -16px)' },
  { id: 'SAFE VAULT', transform: 'scale(1.24) translate(-115px, -18px)' },
];

export function AukillStep4HvciClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.auk4-wrench'), { x: 0, rotation: 0, transformOrigin: '75px 20px' });
    tl.set(q('.auk4-laser'), { opacity: 0.25 });
    tl.set(q('.auk4-shutter'), { y: -175 });
    tl.set(q('.auk4-deny'), { scale: 0.82, opacity: 0, transformOrigin: '140px 42px' });
    tl.set(q('.auk4-safe'), { opacity: 0.75 });
    tl.set(q('.auk4-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.auk4-wrench'), { x: 165, duration: clipPace.travel, ease: 'power2.out' }, 'b0');
    tl.to(q('.auk4-laser'), { opacity: 0.95, duration: 0.4, ease: 'power2.out' }, 'b0+=0.25');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.auk4-shutter'), { y: 0, duration: 0.45, ease: 'power4.in' }, 'b1');
    tl.to(q('.auk4-wrench'), { x: 24, rotation: -26, duration: 0.55, ease: 'back.out(1.6)' }, 'b1+=0.22');
    tl.to(q('.auk4-deny'), { scale: 1, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.6)' }, 'b1+=0.35');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.auk4-safe'), { opacity: 1, duration: 0.5, ease: 'power2.out' }, 'b2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.auk4-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-aukill-step4"
      stageLabel="STEP #4"
      mitreId="T1486"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Hardened power-plant reactor gate where HVCI emerald factory-recall shutter rejects PROCEXP152.SYS with STATUS_INVALID_IMAGE_HASH 0xC0000428 and CodeIntegrity EID 3077 while sapphire watchtowers remain bright"
      >
        <defs>
          <linearGradient id="auk4-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#12212b" />
            <stop offset="100%" stopColor="#090f1a" />
          </linearGradient>
          <linearGradient id="auk4-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>
          <linearGradient id="auk4-emerald" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>
          <radialGradient id="auk4-sapphire" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="48%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
          </radialGradient>
          <clipPath id="auk4-portal-clip">
            <rect x="40" y="56" width="256" height="274" rx="4" />
          </clipPath>
        </defs>

        <FilmBackdrop prefix="auk4" />

        <rect x="24" y="48" width="1152" height="436" rx="14" fill="url(#auk4-wall)" stroke="#10b981" strokeWidth="2" />
        <rect x="26" y="424" width="1148" height="58" fill="#09111d" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          HVCI + MICROSOFT VULNERABLE DRIVER BLOCKLIST · PRE-RANSOMWARE CONTAINMENT
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#34d399" fontSize="12" fontFamily={FONT}>
          MITRE T1486 · 0xC0000428 · EID 3077
        </text>

        {/* LEFT ZONE: Rejected Brass Emergency Wrench + CI.dll Alert Card */}
        <g transform="translate(54, 102)">
          <rect x="0" y="0" width="276" height="100" rx="10" fill="#090f1a" stroke="#e11d48" strokeWidth="2" />
          <text x="138" y="28" textAnchor="middle" fill="#fda4af" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
            REVOKED TOOL ATTEMPT
          </text>
          <text x="138" y="54" textAnchor="middle" fill="#fef08a" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
            PROCEXP152.SYS v16.32
          </text>
          <text x="138" y="78" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
            Valid signature, BANNED SHA-256
          </text>
        </g>

        {/* Animated Brass Wrench bouncing off the Emerald Recall Shutter */}
        <g transform="translate(96, 250)">
          <g className="auk4-wrench">
            <rect x="0" y="10" width="126" height="20" rx="5" fill="url(#auk4-brass)" stroke="#fef08a" strokeWidth="1.6" />
            <path
              d="M118,0 C140,0 152,10 152,20 C152,30 140,40 118,40 L118,30 L136,30 L136,10 L118,10 Z"
              fill="url(#auk4-brass)"
              stroke="#fef08a"
              strokeWidth="1.6"
            />
            <circle cx="0" cy="20" r="14" fill="none" stroke="url(#auk4-brass)" strokeWidth="6" />
            <circle cx="70" cy="20" r="13" fill="#fef3c7" stroke="#92400e" strokeWidth="2.2" />
          </g>
        </g>

        {/* Reject Badge */}
        <g transform="translate(56, 326)">
          <g className="auk4-deny">
            <rect x="0" y="0" width="280" height="84" rx="10" fill="#450a0a" stroke="#fb7185" strokeWidth="2.2" />
            <text x="140" y="28" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
              STATUS_INVALID_IMAGE_HASH
            </text>
            <text x="140" y="50" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700" fontFamily={FONT}>
              0xC0000428 · LOAD BLOCKED
            </text>
            <text x="140" y="70" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily={FONT}>
              CodeIntegrity/Operational EID 3077
            </text>
          </g>
        </g>

        {/* CENTER ZONE: Heavy Hydraulic Emerald HVCI Factory-Recall Blast Shutter Portal */}
        <g transform="translate(410, 92)">
          {/* Twin solid hydraulic guide piers */}
          <rect x="0" y="48" width="40" height="284" rx="4" fill="#334155" stroke="#10b981" strokeWidth="2" />
          <rect x="296" y="48" width="40" height="284" rx="4" fill="#334155" stroke="#10b981" strokeWidth="2" />

          {/* Emerald Recall Scanner Laser Beam inside shaft */}
          <g className="auk4-laser">
            <rect x="44" y="60" width="248" height="264" fill="#10b981" opacity="0.16" />
            <line x1="44" y1="186" x2="292" y2="186" stroke="#34d399" strokeWidth="3.2" strokeDasharray="8 6" />
          </g>

          {/* Clipped Portal Doorway + Heavy Emerald Armored Shutter Slab slamming down cleanly from roller hood */}
          <g clipPath="url(#auk4-portal-clip)">
            <g transform="translate(42, 60)">
              <g className="auk4-shutter">
                <rect x="0" y="0" width="252" height="268" rx="6" fill="url(#auk4-emerald)" stroke="#a7f3d0" strokeWidth="2.4" />
                {[42, 92, 142, 192, 240].map((ry) => (
                  <line key={ry} x1="8" y1={ry} x2="244" y2={ry} stroke="#064e3b" strokeWidth="4" />
                ))}
                <rect x="18" y="96" width="216" height="86" rx="8" fill="#064e3b" stroke="#6ee7b7" strokeWidth="2" />
                <text x="126" y="126" textAnchor="middle" fill="#ecfdf5" fontSize="13" fontWeight="800" fontFamily={FONT}>
                  HVCI RECALL LOCK
                </text>
                <text x="126" y="148" textAnchor="middle" fill="#6ee7b7" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
                  DriverSiPolicy.p7b
                </text>
                <text x="126" y="168" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontFamily={FONT}>
                  RING 0 ENTRY SEALED
                </text>
              </g>
            </g>
          </g>

          {/* Top Hydraulic Header Housing (sits cleanly over top of shutter) */}
          <rect x="-12" y="0" width="360" height="58" rx="8" fill="#064e3b" stroke="#34d399" strokeWidth="2.4" />
          <text x="168" y="25" textAnchor="middle" fill="#ecfdf5" fontSize="12.5" fontWeight="800" fontFamily={FONT}>
            HVCI VTL1 · FACTORY-RECALL SHUTTER
          </text>
          <text x="168" y="45" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontFamily={FONT}>
            CI.DLL BLOCKS VULNERABLE SIGNED DRIVERS PRE-LOAD
          </text>
        </g>

        {/* RIGHT ZONE: Brightly Lit Sapphire Watchtower + Protected Plant Data Vault */}
        <g transform="translate(828, 92)">
          <g className="auk4-safe">
            {/* Glowing Sapphire Beacon */}
            <circle cx="88" cy="46" r="48" fill="url(#auk4-sapphire)" />
            <circle cx="88" cy="46" r="16" fill="#7dd3fc" stroke="#f0f9ff" strokeWidth="2.2" />
            {/* Armored Watchtower Structure */}
            <rect x="32" y="72" width="112" height="62" rx="4" fill="#082f49" stroke="#38bdf8" strokeWidth="2.2" />
            <rect x="40" y="80" width="96" height="46" fill="#38bdf8" opacity="0.48" />
            <rect x="26" y="134" width="124" height="196" rx="6" fill="#334155" stroke="#38bdf8" strokeWidth="2" />
            <text x="88" y="166" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="800" fontFamily={FONT}>
              MsMpEng.exe
            </text>
            <text x="88" y="186" textAnchor="middle" fill="#86efac" fontSize="10" fontWeight="700" fontFamily={FONT}>
              PPL ARMED ✓
            </text>
            <rect x="38" y="204" width="100" height="44" rx="6" fill="#052e16" stroke="#22c55e" strokeWidth="1.6" />
            <text x="88" y="224" textAnchor="middle" fill="#86efac" fontSize="9.8" fontWeight="700" fontFamily={FONT}>
              AUKILL KILLED
            </text>
            <text x="88" y="240" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontFamily={FONT}>
              Quarantined
            </text>

            {/* Armored Data Vault Protected Behind Watchtower */}
            <rect x="174" y="114" width="142" height="216" rx="10" fill="#1e293b" stroke="#22c55e" strokeWidth="2.2" />
            <circle cx="245" cy="204" r="40" fill="#0f172a" stroke="#64748b" strokeWidth="5" />
            <circle cx="245" cy="204" r="18" fill="none" stroke="#f59e0b" strokeWidth="4" />
            <line x1="227" y1="204" x2="263" y2="204" stroke="#f59e0b" strokeWidth="3" />
            <line x1="245" y1="186" x2="245" y2="222" stroke="#f59e0b" strokeWidth="3" />
            <text x="245" y="144" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="800" fontFamily={FONT}>
              DATA VAULTS
            </text>
            <text x="245" y="274" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="700" fontFamily={FONT}>
              RANSOMWARE
            </text>
            <text x="245" y="294" textAnchor="middle" fill="#34d399" fontSize="10.5" fontWeight="800" fontFamily={FONT}>
              STOPPED COLD
            </text>
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(64, 510)">
          <g className="auk4-bar">
            <rect x="0" y="0" width="1072" height="90" rx="12" fill="#0f172a" stroke="#10b981" strokeWidth="2.2" />
            <rect x="18" y="16" width="174" height="58" rx="8" fill="#064e3b" stroke="#34d399" strokeWidth="1.6" />
            <text x="105" y="40" textAnchor="middle" fill="#ecfdf5" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
              HVCI SEALED
            </text>
            <text x="105" y="60" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontFamily={FONT}>
              MITRE T1486
            </text>
            <text x="214" y="38" fill="#f8fafc" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              CONTAINMENT: Enforce HVCI + Microsoft Recommended Driver Block Rules + CodeIntegrity EID 3077 Alerts
            </text>
            <text x="214" y="64" fill="#6ee7b7" fontSize="11.5" fontFamily={FONT}>
              STATUS_INVALID_IMAGE_HASH (0xC0000428) blocks PROCEXP152.SYS pre-load while EDR remains online
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
