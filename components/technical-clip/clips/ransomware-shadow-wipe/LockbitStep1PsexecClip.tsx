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
    title: 'Breached jump-host pushes lb3_black.exe over SMB ADMIN$',
    story:
      'An armored brass capsule shoots down the wall pneumatic conduit from the breached jump-host straight into the archive room intake socket.',
    technical:
      'JUMP-OPS-02 (10.10.15.8) copies lb3_black.exe to \\\\FS-CORP-01\\ADMIN$ over SMB TCP 445 (WinSec EID 5145).',
  },
  {
    id: 1,
    tag: '02',
    title: 'Service Control Manager installs PSEXESVC as NT AUTHORITY\\SYSTEM',
    story:
      'The docked capsule throws the vault master breaker handle all the way down, energizing the entire switchboard under unchecked SYSTEM power.',
    technical:
      'services.exe (PID 684) registers and starts PSEXESVC (PID 5892) under LocalSystem via remote SVCCTL named pipe.',
  },
  {
    id: 2,
    tag: '03',
    title: 'PSEXESVC launches LockBit with operator -pass decryption key',
    story:
      'With master power engaged, the LockBit payload core unlocks using its operator passcode so automated sandboxes cannot detonate it alone.',
    technical:
      'PSEXESVC.exe spawns C:\\Windows\\lb3_black.exe -pass 8f91c2a0 (PID 6412), decrypting its embedded RSA-2048 configuration in memory.',
  },
  {
    id: 3,
    tag: '04',
    title: 'System Event ID 7045 + WinSec 5145 record the remote service entry',
    story:
      'At the bottom audit console, the brass telemetry tape stamps an unerasable witness entry tying the SMB copy directly to service creation.',
    technical:
      'Correlating System EID 7045 (PSEXESVC) with WinSec EID 5145 (ADMIN$) flags lateral PsExec staging in real time.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'SMB CONDUIT', transform: 'scale(1.24) translate(88px, -16px)' },
  { id: 'SYSTEM BREAKER', transform: 'scale(1.28) translate(-96px, -22px)' },
  { id: 'EID 7045 TAPE', transform: 'scale(1.24) translate(-30px, -112px)' },
];

export function LockbitStep1PsexecClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.lb1-pipe-flow'), { strokeDasharray: 260, strokeDashoffset: 260 });
    tl.set(q('.lb1-capsule'), { x: -165, autoAlpha: 0.9 });
    tl.set(q('.lb1-breaker-panel'), { opacity: 0.3 });
    tl.set(q('.lb1-lever'), { rotation: -42, transformOrigin: '24px 12px' });
    tl.set(q('.lb1-payload-bay'), { opacity: 0.28 });
    tl.set(q('.lb1-key-spark'), { autoAlpha: 0, scale: 0.6, transformOrigin: '50% 50%' });
    tl.set(q('.lb1-audit-bar'), { opacity: 0.28, y: 8 });

    tl.addLabel('beat0').call(() => setBeat(0), [], 'beat0');
    tl.to(q('.lb1-pipe-flow'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'beat0');
    tl.to(q('.lb1-capsule'), { x: 0, duration: clipPace.travel, ease: 'power2.inOut' }, 'beat0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');
    tl.to(q('.lb1-breaker-panel'), { opacity: 1, duration: 0.5, ease: 'power2.out' }, 'beat1');
    tl.to(q('.lb1-lever'), { rotation: 48, duration: 0.72, ease: 'back.out(1.6)' }, 'beat1+=0.15');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    tl.to(q('.lb1-payload-bay'), { opacity: 1, duration: 0.5, ease: 'power2.out' }, 'beat2');
    tl.to(q('.lb1-key-spark'), { autoAlpha: 1, scale: 1, duration: 0.65, ease: 'back.out(1.5)' }, 'beat2+=0.2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');
    tl.to(q('.lb1-audit-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'beat3');
    tl.to({}, { duration: clipPace.end });

    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-lockbit-step1"
      stageLabel="STEP #1"
      mitreId="T1569.002"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="JUMP-OPS-02 stages lb3_black.exe over SMB ADMIN$ pneumatic conduit and throws PSEXESVC LocalSystem breaker on FS-CORP-01 logged by System Event ID 7045"
      >
        <defs>
          <linearGradient id="lb1-brass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f6d379" />
            <stop offset="48%" stopColor="#b8842c" />
            <stop offset="100%" stopColor="#694610" />
          </linearGradient>
          <linearGradient id="lb1-steel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="55%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="lb1-crimson" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#991b1b" />
            <stop offset="100%" stopColor="#3b070e" />
          </linearGradient>
          <linearGradient id="lb1-pipe" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="45%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="lb1" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          SMB TCP/445 · PNEUMATIC ADMIN$ CONDUIT &amp; PSEXESVC SYSTEM BREAKER
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          JUMP-OPS-02 (10.10.15.8) → FS-CORP-01 (10.10.50.14)
        </text>

        {/* Left Industrial Dispatch Console: JUMP-OPS-02 */}
        <rect x="38" y="138" width="248" height="306" rx="14" fill="url(#lb1-steel)" stroke="#d97706" strokeWidth="2.4" />
        <rect x="48" y="148" width="228" height="36" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.4" />
        <text x="162" y="171" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="700" fontFamily={FONT}>
          JUMP-OPS-02 DISPATCH
        </text>
        <text x="162" y="206" textAnchor="middle" fill="#94a3b8" fontSize="11.5" fontFamily={FONT}>
          10.10.15.8 · Stolen Domain Admin
        </text>

        {/* Terminal CRT Screen inside console */}
        <rect x="56" y="224" width="212" height="122" rx="8" fill="#090f1a" stroke="#475569" strokeWidth="1.8" />
        <text x="68" y="248" fill="#fbbf24" fontSize="11" fontFamily={FONT}>&gt; PsExec.exe \\FS-CORP-01</text>
        <text x="68" y="272" fill="#f8fafc" fontSize="11" fontFamily={FONT}>  -s -d -c lb3_black.exe</text>
        <text x="68" y="296" fill="#f87171" fontSize="11" fontFamily={FONT}>  -pass 8f91c2a0</text>
        <text x="68" y="328" fill="#38bdf8" fontSize="10.5" fontFamily={FONT}>PIPE: \\FS-CORP-01\ADMIN$</text>

        {/* Pressure gauge dial */}
        <circle cx="110" cy="392" r="28" fill="#0f172a" stroke="url(#lb1-brass)" strokeWidth="4" />
        <line x1="110" y1="392" x2="128" y2="378" stroke="#f43f5e" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="110" cy="392" r="4" fill="#fbbf24" />
        <text x="150" y="388" fill="#cbd5e1" fontSize="10.5" fontWeight="700" fontFamily={FONT}>TCP 445</text>
        <text x="150" y="405" fill="#fbbf24" fontSize="10" fontFamily={FONT}>EID 5145</text>

        {/* Pneumatic Brass Conduit Bridge */}
        <rect x="286" y="264" width="208" height="44" fill="url(#lb1-pipe)" stroke="#334155" strokeWidth="2" />
        <rect x="284" y="254" width="14" height="64" rx="3" fill="url(#lb1-brass)" />
        <rect x="482" y="254" width="14" height="64" rx="3" fill="url(#lb1-brass)" />
        <line className="lb1-pipe-flow" x1="296" y1="286" x2="484" y2="286" stroke="#fbbf24" strokeWidth="5" strokeLinecap="round" />

        {/* Armored Brass Capsule shooting through conduit */}
        <g transform="translate(362, 270)">
          <g className="lb1-capsule">
            <rect x="0" y="0" width="108" height="32" rx="14" fill="url(#lb1-brass)" stroke="#fef3c7" strokeWidth="1.6" />
            <rect x="14" y="5" width="80" height="22" rx="6" fill="#450a0a" />
            <text x="54" y="20" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700" fontFamily={FONT}>
              lb3_black.exe
            </text>
          </g>
        </g>

        {/* Right File Server Vault Frame: FS-CORP-01 */}
        <rect x="496" y="102" width="666" height="374" rx="16" fill="#0b1322" stroke="#38bdf8" strokeWidth="2.2" />
        <rect x="510" y="114" width="638" height="34" rx="6" fill="#0c263b" stroke="#0284c7" strokeWidth="1.2" />
        <text x="526" y="136" fill="#7dd3fc" fontSize="12.5" fontWeight="700" fontFamily={FONT}>
          FS-CORP-01 (10.10.50.14) · ARCHIVE VAULT SWITCHBOARD
        </text>
        <text x="1134" y="136" textAnchor="end" fill="#fbbf24" fontSize="11" fontFamily={FONT}>
          NT AUTHORITY\SYSTEM
        </text>

        {/* Sub-Panel A: Mechanical PSEXESVC Master Breaker */}
        <g transform="translate(520, 168)">
          <g className="lb1-breaker-panel">
            <rect x="0" y="0" width="286" height="286" rx="12" fill="url(#lb1-steel)" stroke="#f59e0b" strokeWidth="2" />
            <text x="143" y="28" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="700" fontFamily={FONT}>
              SCM MASTER BREAKER
            </text>
            <text x="143" y="48" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily={FONT}>
              services.exe (684) → PSEXESVC (5892)
            </text>

            {/* Breaker housing recess */}
            <rect x="36" y="68" width="214" height="148" rx="10" fill="#090f1a" stroke="#475569" strokeWidth="2" />
            <text x="64" y="96" fill="#64748b" fontSize="10" fontWeight="700" fontFamily={FONT}>OFF</text>
            <text x="64" y="196" fill="#ef4444" fontSize="10.5" fontWeight="700" fontFamily={FONT}>SYSTEM ON</text>

            {/* Knife-switch copper busbars */}
            <rect x="130" y="84" width="14" height="114" rx="4" fill="#334155" />
            <rect x="184" y="84" width="46" height="44" rx="6" fill="#1e293b" stroke="#64748b" />
            <text x="207" y="104" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily={FONT}>SVCCTL</text>
            <text x="207" y="118" textAnchor="middle" fill="#38bdf8" fontSize="9.5" fontFamily={FONT}>PIPE</text>

            <rect x="184" y="144" width="46" height="54" rx="6" fill="#450a0a" stroke="#ef4444" />
            <text x="207" y="168" textAnchor="middle" fill="#fecaca" fontSize="9.5" fontWeight="700" fontFamily={FONT}>RING 3</text>
            <text x="207" y="184" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="700" fontFamily={FONT}>SYSTEM</text>

            {/* Pivoting physical breaker handle */}
            <g transform="translate(113, 128)">
              <g className="lb1-lever">
                <circle cx="24" cy="12" r="14" fill="url(#lb1-brass)" stroke="#fef3c7" strokeWidth="1.5" />
                <rect x="20" y="4" width="66" height="16" rx="5" fill="#dc2626" stroke="#fca5a5" strokeWidth="1.4" />
                <rect x="76" y="-2" width="18" height="28" rx="4" fill="#ef4444" />
              </g>
            </g>

            <text x="143" y="242" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="700" fontFamily={FONT}>
              CreateServiceW + StartServiceW
            </text>
            <text x="143" y="264" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontFamily={FONT}>
              Full unchecked file &amp; VSS privileges
            </text>
          </g>
        </g>

        {/* Sub-Panel B: LockBit Payload Ignition Chamber */}
        <g transform="translate(836, 168)">
          <g className="lb1-payload-bay">
            <rect x="0" y="0" width="306" height="286" rx="12" fill="url(#lb1-crimson)" stroke="#ef4444" strokeWidth="2.4" />
            <text x="153" y="28" textAnchor="middle" fill="#fecaca" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              LOCKBIT 3.0 CORE CHAMBER
            </text>
            <text x="153" y="48" textAnchor="middle" fill="#fca5a5" fontSize="11" fontFamily={FONT}>
              lb3_black.exe · PID 6412 (SYSTEM)
            </text>

            {/* Passcode Lock Cylinder */}
            <rect x="24" y="68" width="258" height="104" rx="10" fill="#1b050a" stroke="#f87171" strokeWidth="1.8" />
            <text x="153" y="94" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
              KEY GUARD: -pass 8f91c2a0
            </text>
            <g className="lb1-key-spark">
              <rect x="46" y="108" width="214" height="46" rx="8" fill="#450a0a" stroke="#fbbf24" strokeWidth="2" />
              <text x="153" y="128" textAnchor="middle" fill="#fef08a" fontSize="11" fontWeight="700" fontFamily={FONT}>
                IN-MEMORY CONFIG UNLOCKED
              </text>
              <text x="153" y="145" textAnchor="middle" fill="#fca5a5" fontSize="10" fontFamily={FONT}>
                Embedded RSA-2048 Key + ChaCha20 Ready
              </text>
            </g>

            {/* Anti-sandbox note */}
            <rect x="24" y="190" width="258" height="76" rx="8" fill="#0f172a" stroke="#64748b" strokeWidth="1.5" />
            <text x="153" y="216" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700" fontFamily={FONT}>
              Sandbox Evasion Gate
            </text>
            <text x="153" y="238" textAnchor="middle" fill="#94a3b8" fontSize="10.2" fontFamily={FONT}>
              Without operator -pass flag, payload exits
            </text>
            <text x="153" y="254" textAnchor="middle" fill="#94a3b8" fontSize="10.2" fontFamily={FONT}>
              silently without decrypting its worker logic.
            </text>
          </g>
        </g>

        {/* Bottom Brass Audit Ticker Bar */}
        <g transform="translate(116, 508)">
          <g className="lb1-audit-bar">
            <rect x="0" y="0" width="968" height="88" rx="12" fill="#230b42" stroke="#a855f7" strokeWidth="2.4" />
            <rect x="16" y="16" width="132" height="56" rx="8" fill="#4c1d95" stroke="#c084fc" strokeWidth="1.6" />
            <text x="82" y="40" textAnchor="middle" fill="#f5d0fe" fontSize="12" fontWeight="700" fontFamily={FONT}>
              EID 7045
            </text>
            <text x="82" y="59" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontFamily={FONT}>
              + EID 5145
            </text>
            <text x="172" y="39" fill="#f5d0fe" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              SIEM WITNESS TAPE: Remote ADMIN$ Write Immediately Followed by PSEXESVC Creation
            </text>
            <text x="172" y="65" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Correlate WinSec 5145 (\\FS-CORP-01\ADMIN$) + System 7045 (LocalSystem) to cut lateral deployment early
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
