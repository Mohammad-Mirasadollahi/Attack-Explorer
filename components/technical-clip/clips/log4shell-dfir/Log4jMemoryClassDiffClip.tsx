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
    title: 'Left press runs vulnerable log4j-core-2.14.1 with spinning JndiLookup gears',
    story: 'On the left, the cutaway glass stays open while brass lookup gears execute bracketed envelope labels as live pickup orders.',
    technical: '0x00007F9A11200000 · log4j-core-2.14.1.jar (R-X, 48 KB) · JndiLookup=ENABLED (formatMsgNoLookups=false).',
  },
  {
    id: 1,
    tag: '02',
    title: 'Active JVM memory holds an unverified external javaNamingReference dispatch state',
    story: 'Floating above the spinning left press sits a crimson dispatch canister bound for an external annex directory.',
    technical: '0x00007F9A11480000 · JVM ClassLoader RW- (32 KB) · javaNamingReference targeting 198.51.100.42:1389.',
  },
  {
    id: 2,
    tag: '03',
    title: 'A sky-blue SBOM & classpath audit beam sweeps across both loaded presses',
    story: 'The glowing cyan forensic beam scans side-by-side across both machines, flagging legacy gear sets instantaneously.',
    technical: 'Runtime JVM classpath inspection & SBOM diffing expose vulnerable nested shaded JARs across the fleet.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Right emerald-shielded press enforces Log4j 2.17.1+ literal ink logging only',
    story: 'On the right, the emerald literal-ink shield records every crafted return label as inert ink with zero outbound vacuum shots.',
    technical: '0x00007F9A11640000 · log4j-core-2.17.1+ (R--, 48 KB) · LOG4J_2_17_LITER · Lookups removed + egress airlock.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: '2.14.1 VULN', transform: 'scale(1.24) translate(106px, -16px)' },
  { id: 'SBOM BEAM', transform: 'scale(1.24) translate(0px, -18px)' },
  { id: '2.17.1+ SAFE', transform: 'scale(1.24) translate(-106px, -16px)' },
];

export function Log4jMemoryClassDiffClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.l4mem-left-bay'), { opacity: 0.35, y: 10 });
    tl.set(q('.l4mem-canister'), { y: 14, opacity: 0.15 });
    tl.set(q('.l4mem-beam'), { x: -240, opacity: 0 });
    tl.set(q('.l4mem-right-bay'), { opacity: 0.3, y: 10 });
    tl.set(q('.l4mem-hex-row'), { opacity: 0.25 });
    tl.set(q('.l4mem-bar'), { y: 14, opacity: 0.22 });

    // Beat 0: Left vulnerable 2.14.1 press activates & gears spin
    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.l4mem-left-bay'), { opacity: 1, y: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b0');
    tl.to(q('.l4mem-gear-cw'), { rotation: 240, duration: clipPace.travel + 1.2, ease: 'none', transformOrigin: 'center center' }, 'b0');
    tl.to(q('.l4mem-gear-ccw'), { rotation: -300, duration: clipPace.travel + 1.2, ease: 'none', transformOrigin: 'center center' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    // Beat 1: Floating javaNamingReference crimson canister & 0x7F9A11480000 hex highlight
    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.l4mem-canister'), { y: -8, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.6)' }, 'b1');
    tl.to(q('.l4mem-hex-vuln'), { opacity: 1, duration: 0.45 }, 'b1+=0.15');
    tl.to({}, { duration: clipPace.hold });

    // Beat 2: Sky-blue SBOM / classpath forensic beam sweeps across both presses
    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.l4mem-beam'), { opacity: 0.9, duration: 0.2 }, 'b2');
    tl.to(q('.l4mem-beam'), { x: 240, duration: clipPace.travel + 0.3, ease: 'power1.inOut' }, 'b2+=0.1');
    tl.to(q('.l4mem-right-bay'), { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 'b2+=0.45');
    tl.to({}, { duration: clipPace.hold });

    // Beat 3: Right emerald-shielded 2.17.1+ literal logging state confirmed
    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.l4mem-hex-safe'), { opacity: 1, duration: 0.45 }, 'b3');
    tl.to(q('.l4mem-beam'), { opacity: 0.35, x: 0, duration: 0.6, ease: 'power2.out' }, 'b3');
    tl.to(q('.l4mem-bar'), { y: 0, opacity: 1, duration: clipPace.teach, ease: 'power2.out' }, 'b3+=0.18');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-log4j-memory"
      stageLabel="MEMORY FORENSICS"
      mitreId="T1190"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Side-by-side memory forensics diff comparing vulnerable log4j-core-2.14.1 spinning lookup press at 0x00007F9A11200000 against hardened emerald-shielded log4j-core-2.17.1+ literal press at 0x00007F9A11640000 under a sky-blue SBOM audit beam"
      >
        <defs>
          <linearGradient id="l4mem-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#161a26" />
            <stop offset="100%" stopColor="#090e18" />
          </linearGradient>
          <linearGradient id="l4mem-copper" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e59a66" />
            <stop offset="50%" stopColor="#b85c2d" />
            <stop offset="100%" stopColor="#692b12" />
          </linearGradient>
          <linearGradient id="l4mem-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
          <linearGradient id="l4mem-emerald" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="55%" stopColor="#059669" />
            <stop offset="100%" stopColor="#064e3b" />
          </linearGradient>
          <linearGradient id="l4mem-beam-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="l4mem" />

        {/* Architectural Comparison Chamber */}
        <rect x="26" y="48" width="1148" height="436" rx="14" fill="url(#l4mem-bg)" stroke="#334155" strokeWidth="1.6" />
        <line x1="600" y1="64" x2="600" y2="468" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="8 6" strokeOpacity="0.45" />

        {/* Top Scene Header */}
        <text x="28" y="30" fill="#e2e8f0" fontSize="12" fontWeight="700" fontFamily={FONT} letterSpacing="0.1em">
          LOG4SHELL · MEMORY FORENSICS · ACTIVE 2.14.1 LOOKUP PRESS VS. SHIELDED 2.17.1+ LITERAL PRESS
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#7dd3fc" fontSize="11.5" fontFamily={FONT}>
          JVM CLASSPATH &amp; BYTECODE STATE DIFF
        </text>

        {/* LEFT BAY: Vulnerable log4j-core-2.14.1 Spinning Lookup Press */}
        <g transform="translate(48, 72)">
          <g className="l4mem-left-bay">
            <rect x="0" y="0" width="522" height="394" rx="14" fill="#1b0d14" stroke="#f43f5e" strokeWidth="2.4" />
            <rect x="16" y="14" width="490" height="38" rx="6" fill="#881337" stroke="#fda4af" strokeWidth="1.4" />
            <text x="261" y="31" textAnchor="middle" fill="#fff1f2" fontSize="11.2" fontWeight="700" fontFamily={FONT}>
              VULNERABLE · log4j-core-2.14.1.jar (JndiLookup=ENABLED)
            </text>
            <text x="261" y="46" textAnchor="middle" fill="#fde68a" fontSize="9.2" fontFamily={FONT}>
              0x00007F9A11200000 · R-X · 48 KB · formatMsgNoLookups=false
            </text>

            {/* Open Cutaway Copper Press with Spinning Lookup Gears */}
            <rect x="26" y="68" width="322" height="170" rx="12" fill="url(#l4mem-copper)" stroke="#fdba74" strokeWidth="2.2" />
            <rect x="40" y="82" width="294" height="142" rx="8" fill="#0b1120" stroke="#78350f" strokeWidth="2" />

            {/* Left Spinning Brass Gear */}
            <g transform="translate(128, 154)">
              <g className="l4mem-gear-cw">
                <circle cx="0" cy="0" r="42" fill="none" stroke="url(#l4mem-brass)" strokeWidth="10" strokeDasharray="11 8" />
                <circle cx="0" cy="0" r="33" fill="#451a03" stroke="#fde68a" strokeWidth="2" />
                <line x1="-28" y1="0" x2="28" y2="0" stroke="#f59e0b" strokeWidth="4" />
                <line x1="0" y1="-28" x2="0" y2="28" stroke="#f59e0b" strokeWidth="4" />
                <circle cx="0" cy="0" r="9" fill="#fde68a" />
              </g>
            </g>

            {/* Right Interlocking Crimson Gear */}
            <g transform="translate(238, 152)">
              <g className="l4mem-gear-ccw">
                <circle cx="0" cy="0" r="38" fill="none" stroke="#fb7185" strokeWidth="10" strokeDasharray="10 7" />
                <circle cx="0" cy="0" r="29" fill="#4c0519" stroke="#fecdd3" strokeWidth="2" />
                <line x1="-24" y1="-14" x2="24" y2="14" stroke="#fb7185" strokeWidth="4" />
                <line x1="-24" y1="14" x2="24" y2="-14" stroke="#fb7185" strokeWidth="4" />
                <circle cx="0" cy="0" r="8" fill="#fecdd3" />
              </g>
            </g>

            <text x="187" y="216" textAnchor="middle" fill="#fda4af" fontSize="9.2" fontWeight="700" fontFamily={FONT}>
              EXECUTES RETURN LABELS AS LIVE PICKUPS
            </text>

            {/* Floating Crimson javaNamingReference Canister (0x7F9A11480000) */}
            <g transform="translate(366, 78)">
              <g className="l4mem-canister">
                <rect x="0" y="0" width="136" height="154" rx="10" fill="#2b0915" stroke="#fb7185" strokeWidth="2" />
                <rect x="38" y="16" width="60" height="30" rx="12" fill="#e11d48" stroke="#fecdd3" strokeWidth="1.8" />
                <text x="68" y="34" textAnchor="middle" fill="#fff1f2" fontSize="8.6" fontWeight="700" fontFamily={FONT}>
                  JNDI
                </text>
                <text x="68" y="68" textAnchor="middle" fill="#fde68a" fontSize="8.8" fontWeight="700" fontFamily={FONT}>
                  0x7F9A11480000
                </text>
                <text x="68" y="88" textAnchor="middle" fill="#fda4af" fontSize="8.4" fontFamily={FONT}>
                  javaNamingRef
                </text>
                <text x="68" y="108" textAnchor="middle" fill="#cbd5e1" fontSize="8.2" fontFamily={FONT}>
                  RW- · 32 KB
                </text>
                <text x="68" y="132" textAnchor="middle" fill="#fb7185" fontSize="8.4" fontWeight="700" fontFamily={FONT}>
                  TCP/1389 EGRESS
                </text>
              </g>
            </g>

            {/* Memory Hex Evidence Block (Vulnerable) */}
            <g transform="translate(26, 254)">
              <g className="l4mem-hex-row l4mem-hex-vuln">
                <rect x="0" y="0" width="470" height="122" rx="8" fill="#0d111a" stroke="#f43f5e" strokeWidth="1.6" />
                <text x="14" y="24" fill="#fda4af" fontSize="9.4" fontWeight="700" fontFamily={FONT}>
                  0x00007F9A11200000 · log4j-core-2.14.1.jar (PATCHED/VULN)
                </text>
                <text x="14" y="46" fill="#fde68a" fontSize="9.2" fontFamily={FONT}>
                  4A 6E 64 69 4C 6F 6F 6B 75 70 3D 45 4E 41 42 4C  JndiLookup=ENABL
                </text>
                <line x1="14" y1="60" x2="456" y2="60" stroke="#334155" strokeWidth="1" />
                <text x="14" y="82" fill="#fb7185" fontSize="9.4" fontWeight="700" fontFamily={FONT}>
                  0x00007F9A11480000 · JVM ClassLoader Remote Naming Ref
                </text>
                <text x="14" y="104" fill="#fecdd3" fontSize="9.2" fontFamily={FONT}>
                  6A 61 76 61 4E 61 6D 69 6E 67 52 65 66 65 72 65  javaNamingRefere
                </text>
              </g>
            </g>
          </g>
        </g>

        {/* RIGHT BAY: Patched log4j-core-2.17.1+ Emerald-Shielded Literal Press */}
        <g transform="translate(630, 72)">
          <g className="l4mem-right-bay">
            <rect x="0" y="0" width="522" height="394" rx="14" fill="#071915" stroke="#10b981" strokeWidth="2.4" />
            <rect x="16" y="14" width="490" height="38" rx="6" fill="#065f46" stroke="#6ee7b7" strokeWidth="1.4" />
            <text x="261" y="31" textAnchor="middle" fill="#ecfdf5" fontSize="11.2" fontWeight="700" fontFamily={FONT}>
              HARDENED · log4j-core-2.17.1+ (LITERAL LOGGING ONLY)
            </text>
            <text x="261" y="46" textAnchor="middle" fill="#a7f3d0" fontSize="9.2" fontFamily={FONT}>
              0x00007F9A11640000 · R-- · 48 KB · Message Lookups Removed
            </text>

            {/* Copper Press Sealed by Solid Emerald Literal-Ink Shield */}
            <rect x="26" y="68" width="322" height="170" rx="12" fill="url(#l4mem-copper)" stroke="#fdba74" strokeWidth="2.2" />
            <rect x="40" y="82" width="294" height="142" rx="9" fill="url(#l4mem-emerald)" stroke="#a7f3d0" strokeWidth="2.6" />
            <circle cx="54" cy="96" r="4.5" fill="#fde68a" />
            <circle cx="320" cy="96" r="4.5" fill="#fde68a" />
            <circle cx="54" cy="210" r="4.5" fill="#fde68a" />
            <circle cx="320" cy="210" r="4.5" fill="#fde68a" />
            <text x="187" y="132" textAnchor="middle" fill="#ecfdf5" fontSize="12" fontWeight="700" fontFamily={FONT}>
              EMERALD LITERAL SHIELD
            </text>
            <text x="187" y="156" textAnchor="middle" fill="#fef08a" fontSize="9.6" fontWeight="700" fontFamily={FONT}>
              Lookups Permanently Disabled
            </text>
            <text x="187" y="180" textAnchor="middle" fill="#d1fae5" fontSize="9.2" fontFamily={FONT}>
              Headers Printed as Inert Ink
            </text>
            <text x="187" y="204" textAnchor="middle" fill="#a7f3d0" fontSize="8.8" fontFamily={FONT}>
              Zero Outbound Vacuum Shots
            </text>

            {/* Inert Paper Roll & Sealed Egress Badge */}
            <g transform="translate(366, 78)">
              <rect x="0" y="0" width="136" height="154" rx="10" fill="#0b241d" stroke="#34d399" strokeWidth="2" />
              <rect x="22" y="18" width="92" height="44" rx="5" fill="#fffbeb" stroke="#10b981" strokeWidth="1.6" />
              <text x="68" y="36" textAnchor="middle" fill="#065f46" fontSize="8.2" fontWeight="700" fontFamily={FONT}>
                PLAIN INK
              </text>
              <text x="68" y="51" textAnchor="middle" fill="#475569" fontSize="7.6" fontFamily={FONT}>
                {'${jndi:...}'}
              </text>
              <text x="68" y="88" textAnchor="middle" fill="#6ee7b7" fontSize="8.8" fontWeight="700" fontFamily={FONT}>
                AIRLOCK SEALED
              </text>
              <text x="68" y="110" textAnchor="middle" fill="#cbd5e1" fontSize="8.4" fontFamily={FONT}>
                389/636/1389
              </text>
              <text x="68" y="132" textAnchor="middle" fill="#86efac" fontSize="8.4" fontWeight="700" fontFamily={FONT}>
                DENY OUTBOUND
              </text>
            </g>

            {/* Memory Hex Evidence Block (Hardened) */}
            <g transform="translate(26, 254)">
              <g className="l4mem-hex-row l4mem-hex-safe">
                <rect x="0" y="0" width="470" height="122" rx="8" fill="#071310" stroke="#10b981" strokeWidth="1.6" />
                <text x="14" y="24" fill="#6ee7b7" fontSize="9.4" fontWeight="700" fontFamily={FONT}>
                  0x00007F9A11640000 · log4j-core-2.17.1+ (CLEAN STATE)
                </text>
                <text x="14" y="46" fill="#d1fae5" fontSize="9.2" fontFamily={FONT}>
                  4C 4F 47 34 4A 5F 32 5F 31 37 5F 4C 49 54 45 52  LOG4J_2_17_LITER
                </text>
                <line x1="14" y1="60" x2="456" y2="60" stroke="#14532d" strokeWidth="1" />
                <text x="14" y="82" fill="#86efac" fontSize="9.4" fontWeight="700" fontFamily={FONT}>
                  RUNTIME VERDICT · ZERO ACTIVE JNDI RESOLUTION
                </text>
                <text x="14" y="104" fill="#a7f3d0" fontSize="9.2" fontFamily={FONT}>
                  No remote ClassLoader URL · No java → /bin/sh execve
                </text>
              </g>
            </g>
          </g>
        </g>

        {/* Sweeping Sky-Blue SBOM & Runtime Classpath Audit Beam */}
        <g transform="translate(560, 62)">
          <g className="l4mem-beam">
            <rect x="0" y="0" width="80" height="408" fill="url(#l4mem-beam-grad)" />
            <line x1="40" y1="0" x2="40" y2="408" stroke="#7dd3fc" strokeWidth="2.4" />
            <rect x="-24" y="6" width="128" height="24" rx="5" fill="#0c4a6e" stroke="#7dd3fc" strokeWidth="1.4" />
            <text x="40" y="22" textAnchor="middle" fill="#e0f2fe" fontSize="9" fontWeight="700" fontFamily={FONT}>
              SBOM AUDIT BEAM
            </text>
          </g>
        </g>

        {/* Bottom Forensic Diff Bar */}
        <g transform="translate(56, 504)">
          <g className="l4mem-bar">
            <rect x="0" y="0" width="1088" height="96" rx="12" fill="#082f49" stroke="#38bdf8" strokeWidth="2.2" />
            <rect x="18" y="18" width="186" height="60" rx="8" fill="#0369a1" stroke="#7dd3fc" strokeWidth="1.6" />
            <text x="111" y="44" textAnchor="middle" fill="#e0f2fe" fontSize="12" fontWeight="700" fontFamily={FONT}>
              RUNTIME DIFF
            </text>
            <text x="111" y="64" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              2.14.1 vs 2.17.1+
            </text>
            <text x="224" y="42" fill="#f8fafc" fontSize="13" fontWeight="700" fontFamily={FONT}>
              FORENSIC PROOF: Diff loaded log4j-core bytecode &amp; ClassLoader references against SBOM baseline
            </text>
            <text x="224" y="68" fill="#fde68a" fontSize="11.2" fontFamily={FONT}>
              Vulnerable 2.14.1 loads JndiLookup + javaNamingReference; hardened 2.17.1+ enforces literal logging only
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
