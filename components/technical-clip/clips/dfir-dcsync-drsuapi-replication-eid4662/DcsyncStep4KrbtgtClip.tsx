'use client';

import { useCallback } from 'react';
import gsap from 'gsap';
import {
  AnimeClipStage,
  type ClipBeat,
  type ClipCamera,
  type ClipTimelineApi,
} from '../../AnimeClipStage';
import { FilmBackdrop } from '../../FilmBackdrop';
import { clipPace } from '../../clipPace';

const BEATS: ClipBeat[] = [
  {
    id: 0,
    tag: '01',
    title: 'Rotate the master krbtgt key a first time (KVNO v1 to v2)',
    story: 'Defenders turn the master key drum once so active sessions remain stable while pushing the stolen seal one slot down the history buffer.',
    technical: 'First krbtgt password reset shifts active key to KVNO v2; Kerberos still accepts previous key (v1) for in-flight TGTs.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Wait >= 10 hours and execute the second krbtgt rotation (KVNO v3)',
    story: 'After waiting for the full ticket lifetime and replication window, a second rotation evicts the stolen seal completely from history.',
    technical: 'Second krbtgt reset (>= 10h TGT lifetime) rotates active key to KVNO v3 and purges compromised KVNO v1.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Drive revocation bolts to strip rogue ACLs and invalidate Golden Tickets',
    story: 'Hardened bolts lock out every forged Golden Ticket and remove the unauthorized replication ribbon from the domain root.',
    technical: 'Remove non-DC DS-Replication-Get-Changes(-All) ACEs; all forged krbtgt v1 Golden Tickets fail with KDC_ERR_BADOPTION.',
  },
];

const CAMERAS: ClipCamera[] = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'KEY DRUM', transform: 'scale(1.38) translate(14%, 6%)' },
  { id: 'KVNO SLOTS', transform: 'scale(1.38) translate(-12%, 6%)' },
  { id: 'ACL BOLTS', transform: 'scale(1.36) translate(0%, -14%)' },
];

export function DcsyncStep4KrbtgtClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });

    gsap.set(q('.dc4-wheel'), { rotation: 0, transformOrigin: 'center center' });
    gsap.set(q('.dc4-v1-cross'), { opacity: 0 });
    gsap.set(q('.dc4-v2-badge'), { opacity: 0.3 });
    gsap.set(q('.dc4-v3-badge'), { opacity: 0.25 });
    gsap.set(q('.dc4-bolt'), { x: -120, opacity: 0 });
    gsap.set(q('.dc4-clean-banner'), { opacity: 0, y: 14 });

    tl.addLabel('beat0', 0)
      .call(() => setBeat(0), [], 'beat0')
      .to(q('.dc4-wheel'), { rotation: 180, duration: clipPace.teach, ease: 'power2.inOut' }, 'beat0+=0.35')
      .to(q('.dc4-v2-badge'), { opacity: 1, duration: clipPace.repeat }, 'beat0+=0.75')
      .addLabel('beat1', '+=0.45')
      .call(() => setBeat(1), [], 'beat1')
      .to(q('.dc4-wheel'), { rotation: 360, duration: clipPace.teach, ease: 'power2.inOut' }, 'beat1')
      .to(q('.dc4-v3-badge'), { opacity: 1, duration: clipPace.repeat }, 'beat1+=0.35')
      .to(q('.dc4-v1-cross'), { opacity: 1, duration: 0.5 }, 'beat1+=0.8')
      .addLabel('beat2', '+=0.15')
      .call(() => setBeat(2), [], 'beat2')
      .to(q('.dc4-bolt'), { x: 0, opacity: 1, duration: clipPace.travel, stagger: 0.25 }, 'beat2')
      .to(q('.dc4-clean-banner'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power3.out' }, '+=0.1')
      .to({}, { duration: clipPace.end });

    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-dcsync-step4"
      stageLabel="STEP #4"
      mitreId="T1003.006"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="h-full w-full select-none">
        <FilmBackdrop prefix="dc4" />
        <defs>
          <linearGradient id="dc4-panel" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#090e18" />
          </linearGradient>
          <linearGradient id="dc4-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="50%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
        </defs>

        {/* Left Mechanical Chamber: Double krbtgt Rotation Drum */}
        <g>
          <rect x="46" y="64" width="540" height="422" rx="18" fill="url(#dc4-panel)" stroke="#d97706" strokeWidth="2" />
          <text x="74" y="102" fill="#fde68a" fontSize="14.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            KRBTGT KEY VERSION DRUM (CURRENT + N-1 HISTORY)
          </text>
          <text x="74" y="124" fill="#94a3b8" fontSize="12" fontFamily="ui-monospace, monospace">
            KDC accepts BOTH current &amp; previous key — 1 reset leaves stolen v1 valid!
          </text>

          {/* Rotating Mechanical Brass Gear Wheel */}
          <g transform="translate(210, 294)">
            <g className="dc4-wheel">
              <circle cx="0" cy="0" r="108" fill="#1c150c" stroke="url(#dc4-gold)" strokeWidth="10" />
              <circle cx="0" cy="0" r="78" fill="#0f172a" stroke="#b45309" strokeWidth="3" strokeDasharray="16 10" />
              <line x1="-98" y1="0" x2="98" y2="0" stroke="#d97706" strokeWidth="6" />
              <line x1="0" y1="-98" x2="0" y2="98" stroke="#d97706" strokeWidth="6" />
              <circle cx="0" cy="0" r="28" fill="url(#dc4-gold)" stroke="#fef08a" strokeWidth="2" />
            </g>
            <text x="0" y="5" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="900" fontFamily="ui-monospace, monospace">
              KDC
            </text>
          </g>

          {/* 3 Version History Slots (v1 Compromised -> v2 Intermediate -> v3 Clean) */}
          <g>
            {/* v1 Stolen Slot */}
            <rect x="356" y="168" width="204" height="72" rx="10" fill="#230b14" stroke="#f43f5e" strokeWidth="1.6" />
            <text x="372" y="196" fill="#fb7185" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace">
              KVNO v1 (STOLEN)
            </text>
            <text x="372" y="220" fill="#fda4af" fontSize="11.5" fontFamily="ui-monospace, monospace">
              Forged Golden Tickets
            </text>
            <g className="dc4-v1-cross">
              <line x1="364" y1="176" x2="552" y2="232" stroke="#f43f5e" strokeWidth="4" />
              <line x1="552" y1="176" x2="364" y2="232" stroke="#f43f5e" strokeWidth="4" />
              <rect x="444" y="192" width="108" height="24" rx="4" fill="#9f1239" />
              <text x="498" y="209" textAnchor="middle" fill="#fff1f2" fontSize="11" fontWeight="800" fontFamily="ui-monospace, monospace">
                EVICTED!
              </text>
            </g>

            {/* v2 Intermediate Pass */}
            <g className="dc4-v2-badge">
              <rect x="356" y="258" width="204" height="72" rx="10" fill="#1e1508" stroke="#f59e0b" strokeWidth="1.6" />
              <text x="372" y="286" fill="#fde047" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace">
                RESET #1 -&gt; KVNO v2
              </text>
              <text x="372" y="310" fill="#fcd34d" fontSize="11.5" fontFamily="ui-monospace, monospace">
                Wait &gt;= 10h TGT lifetime
              </text>
            </g>

            {/* v3 Clean Final Pass */}
            <g className="dc4-v3-badge">
              <rect x="356" y="348" width="204" height="72" rx="10" fill="#062219" stroke="#10b981" strokeWidth="2" />
              <text x="372" y="376" fill="#34d399" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace">
                RESET #2 -&gt; KVNO v3
              </text>
              <text x="372" y="400" fill="#a7f3d0" fontSize="11.5" fontFamily="ui-monospace, monospace">
                History holds v3 + v2 only
              </text>
            </g>
          </g>

          <text x="74" y="462" fill="#cbd5e1" fontSize="11.5" fontFamily="ui-monospace, monospace" className="cutaway-guts">
            Official Script: Microsoft Reset-KrbTgt-Password-For-RWDCs-And-RODCs.ps1
          </text>
        </g>

        {/* Right Hardening Bay: 3 Mechanical Lockdown Bolts */}
        <g>
          <rect x="614" y="64" width="540" height="422" rx="18" fill="url(#dc4-panel)" stroke="#10b981" strokeWidth="2" />
          <text x="642" y="102" fill="#34d399" fontSize="14.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            TIER-0 CONTAINMENT &amp; LOCKDOWN BOLTS
          </text>

          {/* Bolt 1 */}
          <g transform="translate(642, 134)">
            <g className="dc4-bolt">
              <rect x="0" y="0" width="484" height="92" rx="12" fill="#08241d" stroke="#10b981" strokeWidth="1.8" />
              <rect x="14" y="16" width="54" height="60" rx="8" fill="#047857" />
              <text x="41" y="53" textAnchor="middle" fill="#ecfdf5" fontSize="18" fontWeight="900" fontFamily="ui-monospace, monospace">
                01
              </text>
              <text x="86" y="40" fill="#ecfdf5" fontSize="14" fontWeight="800" fontFamily="ui-monospace, monospace">
                STRIP ROGUE REPLICATION ACEs
              </text>
              <text x="86" y="66" fill="#a7f3d0" fontSize="12" fontFamily="ui-monospace, monospace">
                Remove 1131f6aa &amp; 1131f6ad from CORP\svc_dir_sync
              </text>
            </g>
          </g>

          {/* Bolt 2 */}
          <g transform="translate(642, 244)">
            <g className="dc4-bolt">
              <rect x="0" y="0" width="484" height="92" rx="12" fill="#08241d" stroke="#10b981" strokeWidth="1.8" />
              <rect x="14" y="16" width="54" height="60" rx="8" fill="#047857" />
              <text x="41" y="53" textAnchor="middle" fill="#ecfdf5" fontSize="18" fontWeight="900" fontFamily="ui-monospace, monospace">
                02
              </text>
              <text x="86" y="40" fill="#ecfdf5" fontSize="14" fontWeight="800" fontFamily="ui-monospace, monospace">
                ENROLL PROTECTED USERS GROUP
              </text>
              <text x="86" y="66" fill="#a7f3d0" fontSize="12" fontFamily="ui-monospace, monospace">
                Disable NTLM &amp; DES/RC4 delegation for Tier-0 admins
              </text>
            </g>
          </g>

          {/* Bolt 3 */}
          <g transform="translate(642, 354)">
            <g className="dc4-bolt">
              <rect x="0" y="0" width="484" height="92" rx="12" fill="#08241d" stroke="#10b981" strokeWidth="1.8" />
              <rect x="14" y="16" width="54" height="60" rx="8" fill="#047857" />
              <text x="41" y="53" textAnchor="middle" fill="#ecfdf5" fontSize="18" fontWeight="900" fontFamily="ui-monospace, monospace">
                03
              </text>
              <text x="86" y="40" fill="#ecfdf5" fontSize="14" fontWeight="800" fontFamily="ui-monospace, monospace">
                VERIFY ZERO NON-DC EID 4662
              </text>
              <text x="86" y="66" fill="#a7f3d0" fontSize="12" fontFamily="ui-monospace, monospace">
                Lock replication strictly to Enterprise Domain Controllers
              </text>
            </g>
          </g>
        </g>

        {/* Bottom Recovery Verdict */}
        <g className="dc4-clean-banner">
          <rect x="46" y="514" width="1108" height="72" rx="14" fill="#06221a" stroke="#10b981" strokeWidth="2" />
          <text x="600" y="556" textAnchor="middle" fill="#6ee7b7" fontSize="14.5" fontWeight="800" fontFamily="ui-monospace, monospace" className="clip-label">
            FOREST RECOVERED: KVNO v1 EVICTED · GOLDEN TICKETS INVALIDATED · PEER DC REPLICATION ONLY
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
