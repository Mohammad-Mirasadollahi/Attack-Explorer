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
    title: 'LockBit spawns vssadmin.exe to purge every Volume Shadow Copy',
    story:
      'Silver archival microfilm backup reels unwind off their brass spools and feed straight into the toothed rotary shredder.',
    technical:
      'vssadmin.exe delete shadows /all /quiet (PID 6504) destroys local VSS snapshots so files cannot be rolled back.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Dual-channel WMIC fallback + backup service stops erase snapshots',
    story:
      'A secondary mechanical clamp halts database and backup daemons so locked SQL and Exchange files are exposed.',
    technical:
      'wmic shadowcopy delete and net stop / sc stop terminate SQL, Veeam, and VSS writers (System EID 7036).',
  },
  {
    id: 2,
    tag: '03',
    title: 'bcdedit snaps the Windows Recovery Environment (WinRE) fail-safe',
    story:
      'The green emergency recovery lever snaps upward into lockout position, disabling automatic boot repair.',
    technical:
      'bcdedit /set {default} recoveryenabled No & bootstatuspolicy ignoreallfailures (PID 6540) blocks WinRE.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Sysmon Event ID 1 flags the recovery-wipe command burst immediately',
    story:
      'Because wiping every shadow copy is loud and unmistakable, Sysmon records the full parent-child command chain.',
    technical:
      'Alerting on vssadmin/wmic shadow deletion + bcdedit recovery disable stops ransomware before file encryption peaks.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'VSS SHREDDER', transform: 'scale(1.25) translate(80px, -18px)' },
  { id: 'WINRE LEVER', transform: 'scale(1.26) translate(-110px, -18px)' },
  { id: 'SYSMON EID 1', transform: 'scale(1.24) translate(-20px, -112px)' },
];

export function LockbitStep2VssWipeClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.lb2-reel-wheel'), { rotation: 0, transformOrigin: '50% 50%' });
    tl.set(q('.lb2-shred-teeth'), { rotation: 0, transformOrigin: '50% 50%' });
    tl.set(q('.lb2-film-strip'), { strokeDasharray: 140, strokeDashoffset: 140 });
    tl.set(q('.lb2-shred-badge'), { autoAlpha: 0, scale: 0.7, transformOrigin: '50% 50%' });
    tl.set(q('.lb2-winre-bay'), { opacity: 0.3 });
    tl.set(q('.lb2-green-lever'), { rotation: 0, transformOrigin: '18px 64px' });
    tl.set(q('.lb2-winre-lock'), { autoAlpha: 0 });
    tl.set(q('.lb2-sysmon-bar'), { opacity: 0.28, y: 10 });

    tl.addLabel('beat0').call(() => setBeat(0), [], 'beat0');
    tl.to(q('.lb2-reel-wheel'), { rotation: 360, duration: clipPace.travel + 0.5, ease: 'none' }, 'beat0');
    tl.to(q('.lb2-film-strip'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'beat0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');
    tl.to(q('.lb2-shred-teeth'), { rotation: -420, duration: 1.1, ease: 'power1.inOut' }, 'beat1');
    tl.to(q('.lb2-shred-badge'), { autoAlpha: 1, scale: 1, duration: 0.55, ease: 'back.out(1.6)' }, 'beat1+=0.35');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    tl.to(q('.lb2-winre-bay'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'beat2');
    tl.to(q('.lb2-green-lever'), { rotation: 62, duration: 0.65, ease: 'back.out(1.8)' }, 'beat2+=0.2');
    tl.to(q('.lb2-winre-lock'), { autoAlpha: 1, duration: 0.45 }, 'beat2+=0.55');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');
    tl.to(q('.lb2-sysmon-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'beat3');
    tl.to({}, { duration: clipPace.end });

    return tl;
  }, []);

  const reels = [
    { cx: 118, label: 'VSS #1' },
    { cx: 238, label: 'VSS #2' },
    { cx: 358, label: 'VSS #3' },
    { cx: 478, label: 'VSS #4' },
  ];

  return (
    <AnimeClipStage
      testId="technical-clip-lockbit-step2"
      stageLabel="STEP #2"
      mitreId="T1490"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="LockBit feeds silver VSS archival backup reels into rotary vssadmin shredder and snaps green WinRE recovery lever via bcdedit while Sysmon EID 1 logs both"
      >
        <defs>
          <linearGradient id="lb2-silver" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e2e8f0" />
            <stop offset="50%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <linearGradient id="lb2-steel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="lb2-shred" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7f1d1d" />
            <stop offset="100%" stopColor="#2c070c" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="lb2" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          INHIBIT SYSTEM RECOVERY · SILVER MICROFILM VSS SHREDDER &amp; WINRE SABOTAGE
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          FS-CORP-01 · lb3_black.exe (6412) → PID 6504 / 6540
        </text>

        {/* Left Main Chamber: 4 Silver Archival VSS Microfilm Reels + Rotary Shredder */}
        <rect x="38" y="96" width="528" height="378" rx="16" fill="url(#lb2-steel)" stroke="#f59e0b" strokeWidth="2.2" />
        <rect x="52" y="108" width="500" height="32" rx="6" fill="#451a03" stroke="#d97706" strokeWidth="1.2" />
        <text x="302" y="129" textAnchor="middle" fill="#fde68a" fontSize="12.5" fontWeight="700" fontFamily={FONT}>
          VOLUME SHADOW COPY ARCHIVE REELS (vssadmin + wmic)
        </text>

        {reels.map((reel) => (
          <g key={reel.label}>
            {/* Silver microfilm strip feeding down into shredder */}
            <line
              className="lb2-film-strip"
              x1={reel.cx}
              y1="234"
              x2={reel.cx}
              y2="342"
              stroke="#cbd5e1"
              strokeWidth="8"
              strokeDasharray="10 4"
            />
            <g transform={`translate(${reel.cx}, 206)`}>
              <g className="lb2-reel-wheel">
                <circle cx="0" cy="0" r="42" fill="url(#lb2-silver)" stroke="#334155" strokeWidth="3" />
                <circle cx="0" cy="0" r="14" fill="#0f172a" stroke="#fbbf24" strokeWidth="2.5" />
                <circle cx="-22" cy="-12" r="7" fill="#1e293b" />
                <circle cx="22" cy="-12" r="7" fill="#1e293b" />
                <circle cx="0" cy="24" r="7" fill="#1e293b" />
              </g>
            </g>
            <text x={reel.cx} y="264" textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              {reel.label}
            </text>
          </g>
        ))}

        {/* Industrial Twin-Roller Steel Shredder Box */}
        <rect x="64" y="330" width="476" height="122" rx="12" fill="url(#lb2-shred)" stroke="#ef4444" strokeWidth="2.4" />
        <rect x="82" y="344" width="440" height="38" rx="6" fill="#14060a" stroke="#b91c1c" strokeWidth="1.5" />

        {/* Rotating Shredder Teeth */}
        {[128, 214, 300, 386, 472].map((sx) => (
          <g key={sx} transform={`translate(${sx}, 363)`}>
            <g className="lb2-shred-teeth">
              <circle cx="0" cy="0" r="14" fill="#94a3b8" stroke="#f87171" strokeWidth="2" strokeDasharray="5 3" />
              <circle cx="0" cy="0" r="5" fill="#0f172a" />
            </g>
          </g>
        ))}

        <text x="302" y="406" textAnchor="middle" fill="#fecaca" fontSize="12" fontWeight="700" fontFamily={FONT}>
          vssadmin.exe delete shadows /all /quiet (PID 6504)
        </text>
        <text x="302" y="430" textAnchor="middle" fill="#fde68a" fontSize="10.8" fontFamily={FONT}>
          wmic shadowcopy delete · SQL / Veeam VSS Writers Halted (EID 7036)
        </text>

        <g className="lb2-shred-badge">
          <rect x="196" y="276" width="212" height="36" rx="8" fill="#991b1b" stroke="#fca5a5" strokeWidth="2" />
          <text x="302" y="299" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
            0 SNAPSHOTS REMAINING
          </text>
        </g>

        {/* Right Chamber: WinRE Green Emergency Recovery Lever + bcdedit Sabotage */}
        <g transform="translate(598, 96)">
          <g className="lb2-winre-bay">
            <rect x="0" y="0" width="564" height="378" rx="16" fill="url(#lb2-steel)" stroke="#22c55e" strokeWidth="2.2" />
            <rect x="16" y="12" width="532" height="32" rx="6" fill="#052e16" stroke="#16a34a" strokeWidth="1.2" />
            <text x="282" y="33" textAnchor="middle" fill="#86efac" fontSize="12.5" fontWeight="700" fontFamily={FONT}>
              WINDOWS RECOVERY ENVIRONMENT (WinRE · bcdedit.exe)
            </text>

            {/* Physical Lever Housing */}
            <rect x="34" y="68" width="186" height="236" rx="12" fill="#090f1a" stroke="#475569" strokeWidth="2" />
            <text x="127" y="96" textAnchor="middle" fill="#86efac" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              RECOVERY ARMED
            </text>
            <rect x="114" y="114" width="26" height="148" rx="6" fill="#1e293b" stroke="#334155" />

            {/* Snapping Green Recovery Lever */}
            <g transform="translate(109, 132)">
              <g className="lb2-green-lever">
                <rect x="10" y="0" width="16" height="72" rx="5" fill="#22c55e" stroke="#bbf7d0" strokeWidth="1.5" />
                <circle cx="18" cy="64" r="14" fill="#64748b" stroke="#cbd5e1" strokeWidth="2" />
                <circle cx="18" cy="-4" r="14" fill="#16a34a" stroke="#dcfce7" strokeWidth="2" />
              </g>
            </g>
            <text x="127" y="286" textAnchor="middle" fill="#f87171" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              BOOT FAIL-SAFE OFF
            </text>

            {/* Right-side bcdedit Command Breakdown */}
            <rect x="242" y="68" width="292" height="132" rx="10" fill="#170a10" stroke="#f43f5e" strokeWidth="1.8" />
            <text x="260" y="96" fill="#fda4af" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              PID 6540 · bcdedit.exe
            </text>
            <text x="260" y="124" fill="#f8fafc" fontSize="11" fontFamily={FONT}>
              /set {'{default}'} recoveryenabled No
            </text>
            <text x="260" y="150" fill="#fde68a" fontSize="11" fontFamily={FONT}>
              /set {'{default}'} bootstatuspolicy
            </text>
            <text x="260" y="172" fill="#fca5a5" fontSize="11" fontFamily={FONT}>
              ignoreallfailures
            </text>

            {/* Lockout State Card */}
            <g className="lb2-winre-lock">
              <rect x="242" y="220" width="292" height="84" rx="10" fill="#450a0a" stroke="#ef4444" strokeWidth="2" />
              <text x="388" y="250" textAnchor="middle" fill="#fecaca" fontSize="12.5" fontWeight="700" fontFamily={FONT}>
                WinRE LOCKED OUT
              </text>
              <text x="388" y="276" textAnchor="middle" fill="#fde68a" fontSize="10.8" fontFamily={FONT}>
                Only offline immutable backups survive
              </text>
            </g>

            <text x="282" y="346" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily={FONT}>
              MITRE ATT&amp;CK T1490 · Inhibit System Recovery prior to encryption
            </text>
          </g>
        </g>

        {/* Bottom Sysmon EID 1 Detection Console */}
        <g transform="translate(88, 506)">
          <g className="lb2-sysmon-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#082f49" stroke="#38bdf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="150" height="54" rx="8" fill="#0369a1" stroke="#7dd3fc" strokeWidth="1.6" />
            <text x="93" y="42" textAnchor="middle" fill="#f0f9ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              SYSMON EID 1
            </text>
            <text x="93" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              + SYSTEM 7036
            </text>
            <text x="192" y="40" fill="#e0f2fe" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              HIGH-FIDELITY KILL CHAIN TRIGGER: vssadmin delete shadows + bcdedit recoveryenabled No
            </text>
            <text x="192" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Automated EDR host isolation on this 2-command burst halts LockBit before bulk encryption starts
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
