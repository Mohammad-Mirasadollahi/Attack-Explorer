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
    title: 'Restore-My-Files.txt bolted into every encrypted directory',
    story:
      'A glowing crimson extortion placard bolts onto the glass archive entrance listing the Tor negotiation portal and victim ID.',
    technical:
      'Sysmon Event ID 11 (FileCreate) captures thousands of identical Restore-My-Files.txt ransom notes across every share.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Desktop wallpaper registry switch forces extortion notice onto every screen',
    story:
      'A rotary registry dial flips every workstation display to LockBit’s black-and-red ransom banner.',
    technical:
      'Sysmon Event ID 13 logs modification of HKCU\\Control Panel\\Desktop\\Wallpaper pointing to the dropped BMP bitmap.',
  },
  {
    id: 2,
    tag: '03',
    title: 'wevtutil cl Security attempts to torch local audit logbooks',
    story:
      'The saboteur dumps bleach over the local Security ledger to erase lateral PsExec and shadow-wipe footprints.',
    technical:
      'wevtutil.exe cl Security / System / Application wipes local EVTX logs (MITRE ATT&CK T1070.001).',
  },
  {
    id: 3,
    tag: '04',
    title: 'Anti-forensic boomerang: WinSec EID 1102 & remote SIEM preserve the proof',
    story:
      'Clearing the ledger automatically fires an unerasable violet siren—and the remote append-only SIEM already holds every prior event.',
    technical:
      'Windows emits Security Event ID 1102 ("The audit log was cleared") while forwarded SIEM copies remain intact.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'RANSOM NOTE', transform: 'scale(1.24) translate(110px, -18px)' },
  { id: 'WALLPAPER REG', transform: 'scale(1.24) translate(0px, -18px)' },
  { id: 'EID 1102 SIEM', transform: 'scale(1.24) translate(-95px, -65px)' },
];

export function LockbitStep4RansomNoteClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.lb4-note-placard'), { y: -16, autoAlpha: 0.4 });
    tl.set(q('.lb4-reg-panel'), { opacity: 0.3 });
    tl.set(q('.lb4-reg-dial'), { rotation: -45, transformOrigin: '50% 50%' });
    tl.set(q('.lb4-wevt-panel'), { opacity: 0.28 });
    tl.set(q('.lb4-siem-beam'), { strokeDasharray: 260, strokeDashoffset: 260 });
    tl.set(q('.lb4-eid1102-bar'), { opacity: 0.28, y: 10 });

    tl.addLabel('beat0').call(() => setBeat(0), [], 'beat0');
    tl.to(q('.lb4-note-placard'), { y: 0, autoAlpha: 1, duration: 0.65, ease: 'back.out(1.4)' }, 'beat0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat1').call(() => setBeat(1), [], 'beat1');
    tl.to(q('.lb4-reg-panel'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'beat1');
    tl.to(q('.lb4-reg-dial'), { rotation: 45, duration: 0.65, ease: 'back.out(1.5)' }, 'beat1+=0.15');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat2').call(() => setBeat(2), [], 'beat2');
    tl.to(q('.lb4-wevt-panel'), { opacity: 1, duration: 0.5, ease: 'power2.out' }, 'beat2');
    tl.to(q('.lb4-siem-beam'), { strokeDashoffset: 0, duration: clipPace.teach, ease: 'none' }, 'beat2+=0.2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('beat3').call(() => setBeat(3), [], 'beat3');
    tl.to(q('.lb4-eid1102-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'beat3');
    tl.to({}, { duration: clipPace.end });

    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-lockbit-step4"
      stageLabel="STEP #4"
      mitreId="T1070.001"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="LockBit bolts Restore-My-Files.txt onto glass door, flips desktop wallpaper registry key, and triggers unerasable Security Event ID 1102 in remote append-only SIEM"
      >
        <defs>
          <linearGradient id="lb4-steel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <linearGradient id="lb4-crimson" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#881337" />
            <stop offset="100%" stopColor="#2e0613" />
          </linearGradient>
          <linearGradient id="lb4-violet" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4c1d95" />
            <stop offset="100%" stopColor="#2e1065" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="lb4" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          EXTORTION PLACARD, WALLPAPER HIJACK &amp; EID 1102 ANTI-FORENSIC BOOMERANG
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          FS-CORP-01 → REMOTE APPEND-ONLY SIEM VAULT
        </text>

        {/* Left Bay: Bolted Glass Entrance Ransom Placard (Sysmon EID 11) */}
        <rect x="40" y="96" width="346" height="370" rx="16" fill="#0d1b2a" stroke="#38bdf8" strokeWidth="2" />
        <text x="213" y="124" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700" fontFamily={FONT}>
          1. VAULT GLASS ENTRANCE · EID 11
        </text>

        <g transform="translate(64, 142)">
          <g className="lb4-note-placard">
            <rect x="0" y="0" width="298" height="298" rx="12" fill="url(#lb4-crimson)" stroke="#f43f5e" strokeWidth="2.4" />
            {/* 4 Corner Brass Bolts */}
            {[
              [14, 14],
              [284, 14],
              [14, 284],
              [284, 284],
            ].map(([bx, by], i) => (
              <circle key={i} cx={bx} cy={by} r="6" fill="#fbbf24" stroke="#451a03" strokeWidth="1.5" />
            ))}
            <text x="149" y="42" textAnchor="middle" fill="#fecaca" fontSize="14" fontWeight="700" fontFamily={FONT}>
              Restore-My-Files.txt
            </text>
            <rect x="22" y="60" width="254" height="148" rx="8" fill="#16040a" stroke="#fb7185" strokeWidth="1.4" />
            <text x="149" y="88" textAnchor="middle" fill="#fda4af" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              ALL YOUR IMPORTANT FILES
            </text>
            <text x="149" y="110" textAnchor="middle" fill="#fda4af" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              ARE STOLEN &amp; ENCRYPTED
            </text>
            <text x="149" y="142" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontFamily={FONT}>
              Tor Portal + Personal Decryption ID
            </text>
            <text x="149" y="168" textAnchor="middle" fill="#cbd5e1" fontSize="10.2" fontFamily={FONT}>
              Dropped in every locked folder
            </text>
            <text x="149" y="192" textAnchor="middle" fill="#38bdf8" fontSize="10.2" fontFamily={FONT}>
              Sysmon EID 11 (FileCreate burst)
            </text>
            <text x="149" y="246" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700" fontFamily={FONT}>
              DOUBLE EXTORTION NOTICE
            </text>
            <text x="149" y="270" textAnchor="middle" fill="#fca5a5" fontSize="10" fontFamily={FONT}>
              Decryption key + leak-site threat
            </text>
          </g>
        </g>

        {/* Center Bay: Registry Wallpaper Hijack Console (Sysmon EID 13) */}
        <g transform="translate(416, 96)">
          <g className="lb4-reg-panel">
            <rect x="0" y="0" width="356" height="370" rx="16" fill="url(#lb4-steel)" stroke="#f59e0b" strokeWidth="2.2" />
            <text x="178" y="28" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
              2. WALLPAPER REGISTRY · EID 13
            </text>

            {/* Monitor Preview */}
            <rect x="30" y="48" width="296" height="148" rx="10" fill="#180509" stroke="#ef4444" strokeWidth="2.2" />
            <text x="178" y="96" textAnchor="middle" fill="#f43f5e" fontSize="16" fontWeight="800" fontFamily={FONT}>
              LOCKBIT 3.0 BLACK
            </text>
            <text x="178" y="126" textAnchor="middle" fill="#f8fafc" fontSize="11" fontFamily={FONT}>
              Desktop Background Forced via BMP
            </text>
            <text x="178" y="156" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontFamily={FONT}>
              SystemParametersInfoW(SPI_SETDESKWALLPAPER)
            </text>

            {/* Rotary Registry Switch */}
            <g transform="translate(88, 258)">
              <g className="lb4-reg-dial">
                <circle cx="0" cy="0" r="32" fill="#0f172a" stroke="#fbbf24" strokeWidth="3.5" />
                <line x1="0" y1="0" x2="0" y2="-24" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
                <circle cx="0" cy="0" r="6" fill="#fbbf24" />
              </g>
            </g>
            <text x="142" y="244" fill="#fde68a" fontSize="11" fontWeight="700" fontFamily={FONT}>
              HKCU\Control Panel\
            </text>
            <text x="142" y="264" fill="#fca5a5" fontSize="11" fontWeight="700" fontFamily={FONT}>
              Desktop\Wallpaper
            </text>
            <text x="142" y="286" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
              Sysmon EID 13 (RegistryValueSet)
            </text>

            <rect x="30" y="312" width="296" height="40" rx="8" fill="#0f172a" stroke="#64748b" />
            <text x="178" y="337" textAnchor="middle" fill="#cbd5e1" fontSize="10.8" fontFamily={FONT}>
              Visible impact across every logged-on terminal
            </text>
          </g>
        </g>

        {/* Right Bay: wevtutil cl Security -> Boomerang to Append-Only SIEM Vault */}
        <g transform="translate(802, 96)">
          <g className="lb4-wevt-panel">
            <rect x="0" y="0" width="360" height="370" rx="16" fill="url(#lb4-steel)" stroke="#a855f7" strokeWidth="2.4" />
            <text x="180" y="28" textAnchor="middle" fill="#e9d5ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              3. LOG WIPE BOOMERANG · T1070.001
            </text>

            {/* Local EVTX Wipe Attempt */}
            <rect x="24" y="50" width="312" height="114" rx="10" fill="#2b0710" stroke="#f43f5e" strokeWidth="1.8" />
            <text x="180" y="76" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily={FONT}>
              wevtutil.exe cl Security
            </text>
            <text x="180" y="102" textAnchor="middle" fill="#fde68a" fontSize="10.8" fontFamily={FONT}>
              + cl System &amp; cl Application
            </text>
            <text x="180" y="128" textAnchor="middle" fill="#cbd5e1" fontSize="10.2" fontFamily={FONT}>
              Attempts to erase local EVTX audit trail
            </text>
            <text x="180" y="148" textAnchor="middle" fill="#f87171" fontSize="10.2" fontFamily={FONT}>
              Local file cleared — but triggers kernel witness!
            </text>

            {/* Boomerang Telemetry Beam */}
            <line className="lb4-siem-beam" x1="180" y1="166" x2="180" y2="232" stroke="#c084fc" strokeWidth="4.5" strokeLinecap="round" />

            {/* Remote Append-Only SIEM Vault */}
            <rect x="24" y="234" width="312" height="118" rx="10" fill="url(#lb4-violet)" stroke="#c084fc" strokeWidth="2.2" />
            <text x="180" y="262" textAnchor="middle" fill="#f5d0fe" fontSize="13" fontWeight="700" fontFamily={FONT}>
              REMOTE APPEND-ONLY SIEM
            </text>
            <text x="180" y="288" textAnchor="middle" fill="#fde68a" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              WINSEC EID 1102 PRESERVED
            </text>
            <text x="180" y="314" textAnchor="middle" fill="#e2e8f0" fontSize="10.4" fontFamily={FONT}>
              Prior EID 5145, 7045, Sysmon 1, 11, 13
            </text>
            <text x="180" y="334" textAnchor="middle" fill="#86efac" fontSize="10.4" fontWeight="700" fontFamily={FONT}>
              IMMUTABLE &amp; UNTOUCHABLE BY HOST ADMIN
            </text>
          </g>
        </g>

        {/* Bottom Violet EID 1102 Witness Siren Bar */}
        <g transform="translate(88, 506)">
          <g className="lb4-eid1102-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="url(#lb4-violet)" stroke="#c084fc" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#581c87" stroke="#e9d5ff" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#ffffff" fontSize="12.5" fontWeight="700" fontFamily={FONT}>
              WINSEC 1102
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              LOG CLEARED
            </text>
            <text x="194" y="40" fill="#f5d0fe" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              UNERASABLE PROOF: Clearing Security Logs Generates Event ID 1102 &amp; Proves Host Tampering
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Always stream Windows Security &amp; Sysmon logs in real time to an off-box WORM/append-only SIEM
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
