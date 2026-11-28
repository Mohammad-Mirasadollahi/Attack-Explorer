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
    title: 'Ingest Security EID 4662 replication telemetry without a source IP',
    story: 'The domain controller records the unauthorized directory replication event, showing the account name and session ID but no source address.',
    technical: 'Security EID 4662 logs SubjectUserName = svc_helpdesk_adm, Properties = 1131f6ad, SubjectLogonId = 0x39e4c2a.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Clamp EID 4662 and EID 4624 together on SubjectLogonId',
    story: 'A dual-track SIEM correlator locks the replication record to the network logon record sharing the exact same session identifier.',
    technical: 'KQL inner join: SecurityEvent(4662).SubjectLogonId == SecurityEvent(4624).TargetLogonId (0x39e4c2a).',
  },
  {
    id: 2,
    tag: '03',
    title: 'Pinpoint the rogue non-DC workstation IP for instant containment',
    story: 'The joined record reveals the exact side-street workstation IP, proving it is not on the approved Domain Controller roster.',
    technical: 'Correlated IpAddress = 10.20.14.88 (WKS-ADM-09 ∉ Approved DC Roster) → P1 DCSync containment.',
  },
];

const CAMERAS: ClipCamera[] = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'EID 4662', transform: 'scale(1.36) translate(0%, 14%)' },
  { id: 'LOGON JOIN', transform: 'scale(1.42) translate(0%, 0%)' },
  { id: 'VERDICT', transform: 'scale(1.38) translate(0%, -16%)' },
];

export function DcsyncStep3Eid4662Clip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });

    gsap.set(q('.dc3-track-top'), { x: -40, opacity: 0.25 });
    gsap.set(q('.dc3-track-bot'), { x: 40, opacity: 0.25 });
    gsap.set(q('.dc3-clamp-top'), { y: -38, opacity: 0 });
    gsap.set(q('.dc3-clamp-bot'), { y: 38, opacity: 0 });
    gsap.set(q('.dc3-verdict'), { opacity: 0, scale: 0.94 });

    tl.addLabel('beat0', 0)
      .call(() => setBeat(0), [], 'beat0')
      .to(q('.dc3-track-top'), { x: 0, opacity: 1, duration: clipPace.travel }, 'beat0+=0.3')
      .to(q('.dc3-track-bot'), { x: 0, opacity: 1, duration: clipPace.travel }, 'beat0+=0.65')
      .addLabel('beat1', '+=0.2')
      .call(() => setBeat(1), [], 'beat1')
      .to(q('.dc3-clamp-top'), { y: 0, opacity: 1, duration: clipPace.teach, ease: 'power3.out' }, 'beat1')
      .to(q('.dc3-clamp-bot'), { y: 0, opacity: 1, duration: clipPace.teach, ease: 'power3.out' }, 'beat1')
      .addLabel('beat2', '+=0.25')
      .call(() => setBeat(2), [], 'beat2')
      .to(q('.dc3-verdict'), { opacity: 1, scale: 1, duration: clipPace.teach, transformOrigin: 'center center' }, 'beat2')
      .to({}, { duration: clipPace.end });

    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-dcsync-step3"
      stageLabel="STEP #3"
      mitreId="T1003.006"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="h-full w-full select-none">
        <FilmBackdrop prefix="dc3" />
        <defs>
          <linearGradient id="dc3-slate" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#090e18" />
          </linearGradient>
          <linearGradient id="dc3-clamp-gold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#b45309" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
        </defs>

        {/* Top Stream Ribbon: Windows Security Event ID 4662 */}
        <g transform="translate(52, 62)">
          <g className="dc3-track-top">
            <rect x="0" y="0" width="1096" height="148" rx="16" fill="url(#dc3-slate)" stroke="#f43f5e" strokeWidth="2" />
            <rect x="18" y="18" width="236" height="36" rx="8" fill="#881337" stroke="#fb7185" />
            <text x="136" y="41" textAnchor="middle" fill="#fff1f2" fontSize="13.5" fontWeight="800" fontFamily="ui-monospace, monospace">
              SECURITY EID 4662
            </text>
            <text x="274" y="41" fill="#fda4af" fontSize="13" fontWeight="700" fontFamily="ui-monospace, monospace" className="log-line">
              Operation Performed on AD Object · NO SOURCE IP FIELD PRESENT
            </text>

            <rect x="18" y="70" width="286" height="58" rx="8" fill="#130a12" stroke="#475569" />
            <text x="32" y="94" fill="#94a3b8" fontSize="11" fontFamily="ui-monospace, monospace">SubjectUserName</text>
            <text x="32" y="116" fill="#fde047" fontSize="13.5" fontWeight="800" fontFamily="ui-monospace, monospace">svc_dir_sync  (non-$)</text>

            <rect x="320" y="70" width="268" height="58" rx="8" fill="#231708" stroke="#f59e0b" strokeWidth="1.8" />
            <text x="334" y="94" fill="#fbbf24" fontSize="11" fontWeight="700" fontFamily="ui-monospace, monospace">JOIN KEY · SubjectLogonId</text>
            <text x="334" y="116" fill="#fef08a" fontSize="14.5" fontWeight="800" fontFamily="ui-monospace, monospace">0x39e4c2a</text>

            <rect x="604" y="70" width="474" height="58" rx="8" fill="#130a12" stroke="#be123c" />
            <text x="618" y="94" fill="#fda4af" fontSize="11" fontFamily="ui-monospace, monospace">AccessMask + Properties GUIDs</text>
            <text x="618" y="116" fill="#fff1f2" fontSize="12.5" fontWeight="700" fontFamily="ui-monospace, monospace">
              0x100 · 1131f6aa + 1131f6ad
            </text>
          </g>
        </g>

        {/* Center Magnetic Join Clamp (Snapping 4662 & 4624 on SubjectLogonId 0x39e4c2a) */}
        <g transform="translate(372, 214)">
          <g className="dc3-clamp-top">
            <rect x="62" y="0" width="144" height="46" rx="8" fill="url(#dc3-clamp-gold)" stroke="#fef08a" strokeWidth="1.6" />
            <text x="134" y="28" textAnchor="middle" fill="#0f172a" fontSize="13" fontWeight="900" fontFamily="ui-monospace, monospace">
              JOIN 0x39e4c2a
            </text>
          </g>
          <g className="dc3-clamp-bot">
            <line x1="134" y1="46" x2="134" y2="112" stroke="#fbbf24" strokeWidth="4" strokeDasharray="6 4" />
            <circle cx="134" cy="79" r="16" fill="#1e1406" stroke="#fbbf24" strokeWidth="2.5" />
            <text x="134" y="84" textAnchor="middle" fill="#fef08a" fontSize="14" fontWeight="900" fontFamily="ui-monospace, monospace">
              =
            </text>
          </g>
        </g>

        {/* KQL Cutaway Callout beside Join Clamp */}
        <g className="cutaway-guts">
          <rect x="646" y="226" width="502" height="84" rx="12" fill="#0b1322" stroke="#38bdf8" strokeDasharray="5 4" />
          <text x="666" y="254" fill="#38bdf8" fontSize="12" fontWeight="800" fontFamily="ui-monospace, monospace">
            KQL CORRELATION RULE:
          </text>
          <text x="666" y="278" fill="#cbd5e1" fontSize="11.5" fontFamily="ui-monospace, monospace">
            SecurityEvent | where EventID == 4662 and SubjectUserName !endswith &quot;$&quot;
          </text>
          <text x="666" y="298" fill="#fbbf24" fontSize="11.5" fontFamily="ui-monospace, monospace">
            | join kind=inner (EventID == 4624) on $left.SubjectLogonId == $right.TargetLogonId
          </text>
        </g>

        {/* Bottom Stream Ribbon: Windows Security Event ID 4624 */}
        <g transform="translate(52, 326)">
          <g className="dc3-track-bot">
            <rect x="0" y="0" width="1096" height="148" rx="16" fill="url(#dc3-slate)" stroke="#38bdf8" strokeWidth="2" />
            <rect x="18" y="18" width="236" height="36" rx="8" fill="#075985" stroke="#7dd3fc" />
            <text x="136" y="41" textAnchor="middle" fill="#f0f9ff" fontSize="13.5" fontWeight="800" fontFamily="ui-monospace, monospace">
              SECURITY EID 4624
            </text>
            <text x="274" y="41" fill="#7dd3fc" fontSize="13" fontWeight="700" fontFamily="ui-monospace, monospace" className="log-line">
              Network Logon (LogonType 3) · EXPOSES EXACT ROGUE SOURCE IP
            </text>

            <rect x="18" y="70" width="286" height="58" rx="8" fill="#0a1628" stroke="#475569" />
            <text x="32" y="94" fill="#94a3b8" fontSize="11" fontFamily="ui-monospace, monospace">LogonType + AuthPackage</text>
            <text x="32" y="116" fill="#e2e8f0" fontSize="13.5" fontWeight="700" fontFamily="ui-monospace, monospace">Type 3 · Kerberos</text>

            <rect x="320" y="70" width="268" height="58" rx="8" fill="#231708" stroke="#f59e0b" strokeWidth="1.8" />
            <text x="334" y="94" fill="#fbbf24" fontSize="11" fontWeight="700" fontFamily="ui-monospace, monospace">JOIN KEY · TargetLogonId</text>
            <text x="334" y="116" fill="#fef08a" fontSize="14.5" fontWeight="800" fontFamily="ui-monospace, monospace">0x39e4c2a</text>

            <rect x="604" y="70" width="474" height="58" rx="8" fill="#210811" stroke="#fb7185" strokeWidth="1.8" />
            <text x="618" y="94" fill="#fda4af" fontSize="11" fontWeight="700" fontFamily="ui-monospace, monospace">IpAddress + WorkstationName</text>
            <text x="618" y="116" fill="#fff1f2" fontSize="14" fontWeight="800" fontFamily="ui-monospace, monospace">
              10.20.14.88 · WKS-FIN-09  (NOT A DC!)
            </text>
          </g>
        </g>

        {/* Bottom High-Confidence Containment Verdict Plate */}
        <g className="dc3-verdict">
          <rect x="52" y="504" width="1096" height="86" rx="14" fill="#06221a" stroke="#10b981" strokeWidth="2" />
          <rect x="70" y="523" width="190" height="48" rx="8" fill="#047857" stroke="#6ee7b7" />
          <text x="165" y="553" textAnchor="middle" fill="#ecfdf5" fontSize="14" fontWeight="900" fontFamily="ui-monospace, monospace">
            P1 VERIFIED
          </text>
          <text x="284" y="542" fill="#ecfdf5" fontSize="14.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            CONTAINMENT TARGET: ISOLATE 10.20.14.88 &amp; DISABLE CORP\svc_dir_sync
          </text>
          <text x="284" y="568" fill="#a7f3d0" fontSize="12.5" fontFamily="ui-monospace, monospace" className="clip-label">
            Correlating 4662 + 4624 on 0x39e4c2a turns an anonymous DC audit into an immediate host containment order.
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
