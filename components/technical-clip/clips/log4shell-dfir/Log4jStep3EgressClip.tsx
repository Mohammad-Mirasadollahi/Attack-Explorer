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
    title: 'A glowing crimson canister shoots out the street-side glass vacuum tube',
    story: 'Obeying the forged envelope label, the copper mailroom press fires a glowing red canister across the asphalt street toward an unverified dark-brick annex warehouse.',
    technical: 'APP-JVM-01 (10.20.40.22) initiates an abnormal outbound TCP/1389 LDAP/RMI callback to 198.51.100.42:1389.',
  },
  {
    id: 1,
    tag: '02',
    title: 'The overhead street-tube radar sensor catches the outbound callback instantly',
    story: 'No matter how cleverly the return label was disguised, the sky-blue radar ring clamped onto the street glass tube immediately flags the unauthorized outbound canister.',
    technical: 'Zeek network telemetry logs the outbound directory handshake and javaNamingReference lookup from the DMZ web tier.',
  },
  {
    id: 2,
    tag: '03',
    title: 'The mailroom clerk unexpectedly hoists a heavy steel workshop wrench',
    story: 'Moments later, seeing a quiet mailroom clerk lift a heavy steel workshop wrench trips the revolving crimson workshop siren lamp instantaneously.',
    technical: 'Linux auditd syscall=59 (execve) flags parent process java (PID 4418) spawning child /bin/sh (PID 5102).',
  },
  {
    id: 3,
    tag: '04',
    title: 'Dual behavioral alarms prove active exploitation — 100% immune to header obfuscation',
    story: 'Pairing the street-tube radar with the workshop wrench alarm separates real breaches from noisy Internet scans with zero blind spots.',
    technical: 'Correlate Zeek outbound TCP/389, 1389, 1099 from Java servers with auditd execve (ppid=java -> sh/bash/curl).',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'STREET TUBE', transform: 'scale(1.25) translate(46px, -48px)' },
  { id: 'ANNEX 1389', transform: 'scale(1.24) translate(-112px, -32px)' },
  { id: 'CLERK AUDITD', transform: 'scale(1.28) translate(16px, 28px)' },
];

export function Log4jStep3EgressClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.l4s3-canister'), { x: 0, opacity: 0.9 });
    tl.set(q('.l4s3-zeek-ring'), { scale: 0.85, opacity: 0.25, transformOrigin: 'center center' });
    tl.set(q('.l4s3-zeek-card'), { y: -12, opacity: 0.2 });
    tl.set(q('.l4s3-annex-glow'), { opacity: 0.25 });
    tl.set(q('.l4s3-wrench-arm'), { rotation: 28, transformOrigin: '16px 64px' });
    tl.set(q('.l4s3-siren-glow'), { opacity: 0.12, scale: 0.8, transformOrigin: 'center center' });
    tl.set(q('.l4s3-audit-card'), { y: 12, opacity: 0.2 });
    tl.set(q('.l4s3-bar'), { y: 14, opacity: 0.22 });

    // Beat 0: Crimson canister streaks across the overhead street vacuum tube
    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.l4s3-canister'), { x: 288, duration: clipPace.travel, ease: 'power2.inOut' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    // Beat 1: Zeek street-tube radar sensor trips and canister arrives at dark-brick annex warehouse
    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.l4s3-zeek-ring'), { scale: 1.18, opacity: 1, duration: 0.45, yoyo: true, repeat: 2, ease: 'sine.inOut' }, 'b1');
    tl.to(q('.l4s3-zeek-card'), { y: 0, opacity: 1, duration: clipPace.teach, ease: 'power2.out' }, 'b1+=0.1');
    tl.to(q('.l4s3-canister'), { x: 560, duration: 0.95, ease: 'power2.out' }, 'b1+=0.15');
    tl.to(q('.l4s3-annex-glow'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b1+=0.6');
    tl.to({}, { duration: clipPace.hold });

    // Beat 2: Mailroom clerk hoists the steel workshop wrench -> revolving crimson siren & auditd execve
    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.l4s3-wrench-arm'), { rotation: -26, duration: 0.72, ease: 'back.out(1.7)' }, 'b2');
    tl.to(q('.l4s3-siren-glow'), { opacity: 1, scale: 1.25, duration: 0.35, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 'b2+=0.2');
    tl.to(q('.l4s3-audit-card'), { y: 0, opacity: 1, duration: clipPace.teach, ease: 'power2.out' }, 'b2+=0.3');
    tl.to({}, { duration: clipPace.hold });

    // Beat 3: Dual behavioral DFIR verdict banner
    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.l4s3-bar'), { y: 0, opacity: 1, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-log4j-step3"
      stageLabel="STEP #3"
      mitreId="T1059.004"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Crimson pneumatic canister firing down the overhead street glass vacuum tube past the sky-blue Zeek TCP/1389 radar sensor to an unverified brick annex warehouse while the mailroom clerk hoists a workshop wrench triggering Linux auditd execve"
      >
        <defs>
          <linearGradient id="l4s3-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#141926" />
            <stop offset="65%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#090d16" />
          </linearGradient>
          <linearGradient id="l4s3-copper" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e59a66" />
            <stop offset="55%" stopColor="#b85c2d" />
            <stop offset="100%" stopColor="#692b12" />
          </linearGradient>
          <linearGradient id="l4s3-tube" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.45" />
            <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#bae6fd" stopOpacity="0.36" />
          </linearGradient>
          <linearGradient id="l4s3-crimson" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="55%" stopColor="#e11d48" />
            <stop offset="100%" stopColor="#881337" />
          </linearGradient>
          <linearGradient id="l4s3-annex" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3d1e26" />
            <stop offset="100%" stopColor="#1c0d13" />
          </linearGradient>
          <radialGradient id="l4s3-siren-rad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fb7185" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#e11d48" stopOpacity="0" />
          </radialGradient>
        </defs>

        <FilmBackdrop prefix="l4s3" />

        {/* Architectural Mailroom-to-Street-to-Annex Cross Section */}
        <rect x="26" y="48" width="1148" height="436" rx="14" fill="url(#l4s3-sky)" stroke="#334155" strokeWidth="1.6" />

        {/* Left Zone: Corporate Mailroom Interior */}
        <rect x="28" y="50" width="440" height="364" fill="#1e1922" />
        {/* Middle Zone: Dark Asphalt Street Crossing */}
        <rect x="468" y="378" width="388" height="104" fill="#111622" />
        <line x1="490" y1="430" x2="836" y2="430" stroke="#f59e0b" strokeWidth="3" strokeDasharray="24 18" strokeOpacity="0.65" />
        <text x="662" y="466" textAnchor="middle" fill="#64748b" fontSize="9.6" fontFamily={FONT} letterSpacing="0.16em">
          DMZ PERIMETER STREET · OUTBOUND EGRESS CROSSING
        </text>
        {/* Mailroom Floor */}
        <rect x="28" y="414" width="440" height="68" fill="#1a2436" />
        <line x1="28" y1="414" x2="468" y2="414" stroke="#b48a54" strokeWidth="2.4" strokeOpacity="0.6" />
        {/* Mailroom Exterior Brick Wall Divider */}
        <rect x="458" y="50" width="14" height="432" fill="#4b2924" stroke="#7c3f34" strokeWidth="1.2" />

        {/* Top Scene Header */}
        <text x="28" y="30" fill="#e2e8f0" fontSize="12" fontWeight="700" fontFamily={FONT} letterSpacing="0.1em">
          LOG4SHELL · STEP #3 · STREET VACUUM TUBE EGRESS (ZEEK) &amp; MAILROOM CLERK WRENCH ALARM (AUDITD)
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#7dd3fc" fontSize="11.5" fontFamily={FONT}>
          ZEEK TCP/1389 + AUDITD SYSCALL=59 (EXECVE)
        </text>

        {/* Left: Copper Mailroom Press (APP-JVM-01) */}
        <g transform="translate(52, 226)">
          <rect x="0" y="0" width="194" height="188" rx="12" fill="url(#l4s3-copper)" stroke="#fdba74" strokeWidth="2.2" />
          <rect x="14" y="14" width="166" height="36" rx="5" fill="#281107" stroke="#f59e0b" strokeWidth="1.4" />
          <text x="97" y="30" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700" fontFamily={FONT}>
            APP-JVM-01 · PRESS
          </text>
          <text x="97" y="44" textAnchor="middle" fill="#fda4af" fontSize="8.8" fontFamily={FONT}>
            10.20.40.22 · java PID 4418
          </text>
          <rect x="18" y="64" width="158" height="84" rx="7" fill="#0b1120" stroke="#f43f5e" strokeWidth="1.6" />
          <text x="97" y="88" textAnchor="middle" fill="#fda4af" fontSize="9.4" fontWeight="700" fontFamily={FONT}>
            JndiLookup ACTIVE
          </text>
          <text x="97" y="110" textAnchor="middle" fill="#fde68a" fontSize="9" fontFamily={FONT}>
            InitialContext.lookup()
          </text>
          <text x="97" y="132" textAnchor="middle" fill="#7dd3fc" fontSize="9" fontFamily={FONT}>
            Fires Outbound TCP/1389
          </text>
          <text x="97" y="172" textAnchor="middle" fill="#fffbeb" fontSize="9" fontWeight="700" fontFamily={FONT}>
            billing-api.jar (2.14.1)
          </text>
        </g>

        {/* Overhead Glass Street Vacuum Tube (Press -> Across Street -> Brick Annex) */}
        <path d="M148 226 L148 154 Q148 128 176 128 L884 128" fill="none" stroke="#7dd3fc" strokeWidth="36" strokeLinecap="round" strokeOpacity="0.22" />
        <path d="M148 226 L148 154 Q148 128 176 128 L884 128" fill="none" stroke="url(#l4s3-tube)" strokeWidth="28" strokeLinecap="round" />
        <line x1="176" y1="114" x2="884" y2="114" stroke="#bae6fd" strokeWidth="2" />
        <line x1="176" y1="142" x2="884" y2="142" stroke="#38bdf8" strokeWidth="2" />
        {/* Brass Tube Collar Flanges */}
        <rect x="268" y="108" width="12" height="40" rx="3" fill="#d97706" stroke="#fde68a" strokeWidth="1.2" />
        <rect x="456" y="106" width="18" height="44" rx="3" fill="#475569" stroke="#cbd5e1" strokeWidth="1.4" />
        <rect x="822" y="108" width="12" height="40" rx="3" fill="#d97706" stroke="#fde68a" strokeWidth="1.2" />

        {/* Sky-Blue Zeek Street-Tube Radar Sensor Collar */}
        <g transform="translate(602, 128)">
          <g className="l4s3-zeek-ring">
            <ellipse cx="0" cy="0" rx="26" ry="44" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeDasharray="8 5" />
            <ellipse cx="0" cy="0" rx="38" ry="56" fill="none" stroke="#7dd3fc" strokeWidth="1.6" strokeOpacity="0.6" />
          </g>
          <rect x="-14" y="-30" width="28" height="60" rx="6" fill="#0c4a6e" stroke="#7dd3fc" strokeWidth="2" />
          <circle cx="0" cy="0" r="6" fill="#38bdf8" />
        </g>

        {/* Zeek Radar Telemetry Callout Card */}
        <g transform="translate(490, 198)">
          <g className="l4s3-zeek-card">
            <rect x="0" y="0" width="296" height="82" rx="9" fill="#082f49" stroke="#38bdf8" strokeWidth="2" />
            <text x="14" y="23" fill="#7dd3fc" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
              ZEEK STREET-TUBE RADAR ALERT
            </text>
            <text x="14" y="45" fill="#f8fafc" fontSize="9.6" fontFamily={FONT}>
              10.20.40.22 → 198.51.100.42:1389
            </text>
            <text x="14" y="66" fill="#fde68a" fontSize="9.2" fontFamily={FONT}>
              javaNamingReference · Outbound LDAP/RMI
            </text>
          </g>
        </g>

        {/* Animated Crimson Pneumatic Canister Travelling Down the Tube */}
        <g transform="translate(216, 117)">
          <g className="l4s3-canister">
            <rect x="0" y="0" width="66" height="22" rx="11" fill="url(#l4s3-crimson)" stroke="#fecdd3" strokeWidth="2" />
            <rect x="10" y="2" width="6" height="18" fill="#fde68a" />
            <rect x="50" y="2" width="6" height="18" fill="#fde68a" />
            <text x="33" y="14.5" textAnchor="middle" fill="#fff1f2" fontSize="8.4" fontWeight="700" fontFamily={FONT}>
              LDAP
            </text>
          </g>
        </g>

        {/* Right: Unverified Dark-Brick Annex Warehouse (198.51.100.42:1389) */}
        <g transform="translate(868, 92)">
          <rect x="0" y="0" width="286" height="388" rx="12" fill="url(#l4s3-annex)" stroke="#e11d48" strokeWidth="2.4" />
          {/* Industrial Sawtooth / Roof Parapet */}
          <rect x="14" y="14" width="258" height="44" rx="6" fill="#4c0519" stroke="#fb7185" strokeWidth="1.6" />
          <text x="143" y="33" textAnchor="middle" fill="#fecdd3" fontSize="10.6" fontWeight="700" fontFamily={FONT}>
            UNVERIFIED ANNEX WAREHOUSE
          </text>
          <text x="143" y="49" textAnchor="middle" fill="#fde68a" fontSize="9.4" fontFamily={FONT}>
            198.51.100.42 : TCP/1389
          </text>
          {/* Glowing Crimson Annex Receiving Bay */}
          <g className="l4s3-annex-glow">
            <rect x="18" y="72" width="250" height="96" rx="8" fill="#180710" stroke="#fb7185" strokeWidth="2" />
            <text x="143" y="98" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700" fontFamily={FONT}>
              EXTERNAL DIRECTORY SERVER
            </text>
            <text x="143" y="122" textAnchor="middle" fill="#fde68a" fontSize="9.4" fontFamily={FONT}>
              Returns javaNamingReference
            </text>
            <text x="143" y="144" textAnchor="middle" fill="#f8fafc" fontSize="9.2" fontFamily={FONT}>
              &amp; foreign assembly blueprint
            </text>
          </g>

          {/* Revolving Crimson Workshop Siren Lamp Mounted on Annex / Wall */}
          <g transform="translate(143, 224)">
            <g className="l4s3-siren-glow">
              <circle cx="0" cy="0" r="46" fill="url(#l4s3-siren-rad)" />
            </g>
            <rect x="-24" y="14" width="48" height="12" rx="3" fill="#334155" stroke="#94a3b8" strokeWidth="1.4" />
            <path d="M-18,14 L-14,-16 Q0,-26 14,-16 L18,14 Z" fill="#e11d48" stroke="#fecdd3" strokeWidth="2" />
            <line x1="0" y1="-18" x2="0" y2="10" stroke="#fff1f2" strokeWidth="3" strokeOpacity="0.65" />
          </g>

          {/* Auditd Execve Process Tree Card */}
          <g transform="translate(18, 272)">
            <g className="l4s3-audit-card">
              <rect x="0" y="0" width="250" height="98" rx="8" fill="#1e0a12" stroke="#f43f5e" strokeWidth="2" />
              <text x="12" y="22" fill="#fda4af" fontSize="9.8" fontWeight="700" fontFamily={FONT}>
                LINUX AUDITD · SYSCALL=59
              </text>
              <text x="12" y="44" fill="#fde68a" fontSize="9.5" fontWeight="700" fontFamily={FONT}>
                ppid=4418 (java)
              </text>
              <text x="12" y="64" fill="#fb7185" fontSize="9.8" fontWeight="700" fontFamily={FONT}>
                └─▶ pid=5102 (/bin/sh)
              </text>
              <text x="12" y="84" fill="#cbd5e1" fontSize="8.8" fontFamily={FONT}>
                P1 Host Containment Triggered
              </text>
            </g>
          </g>
        </g>

        {/* Mailroom Clerk Figure Inside Mailroom Hoisting a Heavy Steel Workshop Wrench */}
        <g transform="translate(292, 242)">
          {/* Clerk Label */}
          <rect x="-12" y="-22" width="144" height="22" rx="5" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
          <text x="60" y="-7" textAnchor="middle" fill="#fde68a" fontSize="8.8" fontWeight="700" fontFamily={FONT}>
            MAILROOM CLERK (java)
          </text>
          {/* Head & Mailroom Visor Cap */}
          <circle cx="52" cy="34" r="16" fill="#e2c09e" stroke="#92400e" strokeWidth="1.6" />
          <path d="M36,28 Q52,14 68,28 Z" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.4" />
          <rect x="52" y="26" width="22" height="4" rx="2" fill="#1d4ed8" />
          {/* Blue Mailroom Apron & Torso */}
          <rect x="30" y="52" width="44" height="64" rx="10" fill="#1e40af" stroke="#60a5fa" strokeWidth="1.8" />
          <rect x="38" y="64" width="28" height="44" rx="4" fill="#334155" stroke="#94a3b8" strokeWidth="1.2" />
          <text x="52" y="88" textAnchor="middle" fill="#e2e8f0" fontSize="7.5" fontWeight="700" fontFamily={FONT}>
            4418
          </text>
          {/* Legs */}
          <rect x="35" y="116" width="13" height="54" rx="5" fill="#1e293b" stroke="#475569" strokeWidth="1.4" />
          <rect x="56" y="116" width="13" height="54" rx="5" fill="#1e293b" stroke="#475569" strokeWidth="1.4" />
          {/* Articulated Right Arm Hoisting Heavy Steel Workshop Wrench */}
          <g transform="translate(56, 0)">
            <g className="l4s3-wrench-arm">
              <rect x="10" y="58" width="44" height="12" rx="6" fill="#1e40af" stroke="#60a5fa" strokeWidth="1.4" />
              <circle cx="54" cy="64" r="7" fill="#e2c09e" />
              {/* Heavy Red-Handled Steel Pipe Wrench (/bin/sh) */}
              <rect x="48" y="20" width="11" height="56" rx="3" fill="#dc2626" stroke="#fecdd3" strokeWidth="1.4" />
              <path d="M44,20 L64,20 L64,4 L56,4 L56,12 L48,12 L48,4 L44,4 Z" fill="#cbd5e1" stroke="#f8fafc" strokeWidth="1.4" />
              <text x="74" y="18" fill="#fda4af" fontSize="9.5" fontWeight="700" fontFamily={FONT}>
                /bin/sh!
              </text>
            </g>
          </g>
        </g>

        {/* Bottom Dual-Signal DFIR Banner */}
        <g transform="translate(56, 504)">
          <g className="l4s3-bar">
            <rect x="0" y="0" width="1088" height="96" rx="12" fill="#230b14" stroke="#f43f5e" strokeWidth="2.2" />
            <rect x="18" y="18" width="186" height="60" rx="8" fill="#881337" stroke="#fda4af" strokeWidth="1.6" />
            <text x="111" y="44" textAnchor="middle" fill="#fff1f2" fontSize="12" fontWeight="700" fontFamily={FONT}>
              DUAL BEHAVIORAL
            </text>
            <text x="111" y="64" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              MITRE T1059.004
            </text>
            <text x="224" y="42" fill="#fff1f2" fontSize="13" fontWeight="700" fontFamily={FONT}>
              EVASION-PROOF DFIR: Zeek outbound TCP/1389 + Linux auditd execve (java PID 4418 → /bin/sh PID 5102)
            </text>
            <text x="224" y="68" fill="#fde68a" fontSize="11.2" fontFamily={FONT}>
              100% immune to HTTP header obfuscation — confirms active exploitation requiring immediate host rebuild
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
