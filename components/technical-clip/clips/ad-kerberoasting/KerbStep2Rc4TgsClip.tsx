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
    title: 'Send a Kerberos TGS-REQ requesting RC4-HMAC (0x17) downgrade',
    story: 'The attacker asks the concierge KDC desk for a service voucher while turning the cipher selector down to legacy RC4.',
    technical: 'KRB_TGS_REQ (TCP/88) targets MSSQLSvc/FIN-SQL01.corp.local advertising etype = 23 (0x17 RC4-HMAC-MD5).',
  },
  {
    id: 1,
    tag: '02',
    title: 'KDC forging press stamps an RC4-encrypted service ticket',
    story: 'Without checking whether the requester actually needs database access, the press seals the voucher using the service account NTLM hash.',
    technical: 'KDC issues $krb5tgs$23$ ticket encrypted directly with svc_sql_prod NTLM hash — ready for offline extraction.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Security EID 4769 logs the anomalous 0x17 encryption ticket',
    story: 'The domain controller ledger captures the downgraded cipher code, creating the primary Blue Team detection trigger.',
    technical: 'Windows Security EID 4769 records TicketEncryptionType = 0x17 and ServiceName = svc_sql_prod (non-machine SPN).',
  },
];

const CAMERAS: ClipCamera[] = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'CIPHER DIAL', transform: 'scale(1.38) translate(16%, 6%)' },
  { id: 'KDC PRESS', transform: 'scale(1.4) translate(0%, 6%)' },
  { id: 'EID 4769', transform: 'scale(1.36) translate(-10%, -14%)' },
];

export function KerbStep2Rc4TgsClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });

    gsap.set(q('.k2-dial-needle'), { rotation: -45, transformOrigin: 'center center' });
    gsap.set(q('.k2-press-head'), { y: 0 });
    gsap.set(q('.k2-ticket-out'), { x: -80, opacity: 0 });
    gsap.set(q('.k2-eid4769'), { opacity: 0.28, y: 6 });

    tl.addLabel('beat0', 0)
      .call(() => setBeat(0), [], 'beat0')
      .to(q('.k2-dial-needle'), { rotation: 52, duration: clipPace.travel, ease: 'power2.inOut' }, 'beat0+=0.35')
      .addLabel('beat1', '+=0.2')
      .call(() => setBeat(1), [], 'beat1')
      .to(q('.k2-press-head'), { y: 74, duration: 0.55, ease: 'power3.in' }, 'beat1')
      .to(q('.k2-press-head'), { y: 0, duration: 0.65, ease: 'power2.out' }, '+=0.15')
      .to(q('.k2-ticket-out'), { x: 0, opacity: 1, duration: clipPace.teach, ease: 'power2.out' }, '-=0.4')
      .addLabel('beat2', '+=0.15')
      .call(() => setBeat(2), [], 'beat2')
      .to(q('.k2-eid4769'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power3.out' }, 'beat2')
      .to({}, { duration: clipPace.end });

    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-kerb-step2"
      stageLabel="STEP #2"
      mitreId="T1558.003"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="h-full w-full select-none">
        <FilmBackdrop prefix="k2" />
        <defs>
          <linearGradient id="k2-press" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#090e18" />
          </linearGradient>
          <linearGradient id="k2-brass" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#92400e" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
        </defs>

        {/* Left Gauge Housing: Encryption Downgrade Selector Dial (AES 0x12 -> RC4 0x17) */}
        <g>
          <rect x="44" y="76" width="330" height="398" rx="16" fill="url(#k2-press)" stroke="#38bdf8" strokeWidth="2" />
          <text x="209" y="114" textAnchor="middle" fill="#e0f2fe" fontSize="14" fontWeight="800" fontFamily="ui-monospace, monospace">
            TGS-REQ ETYPE SELECTOR
          </text>
          <text x="209" y="136" textAnchor="middle" fill="#94a3b8" fontSize="11.5" fontFamily="ui-monospace, monospace">
            TCP/88 -&gt; CORP-DC01 KDC
          </text>

          {/* Rotary Mechanical Gauge */}
          <circle cx="209" cy="242" r="82" fill="#0b1322" stroke="#475569" strokeWidth="4" />
          <path d="M 145 220 A 68 68 0 0 1 209 174" fill="none" stroke="#10b981" strokeWidth="8" strokeLinecap="round" />
          <path d="M 209 174 A 68 68 0 0 1 273 220" fill="none" stroke="#f43f5e" strokeWidth="8" strokeLinecap="round" />
          <text x="128" y="218" textAnchor="end" fill="#34d399" fontSize="11" fontWeight="800" fontFamily="ui-monospace, monospace">
            0x12 AES
          </text>
          <text x="290" y="218" fill="#fb7185" fontSize="11" fontWeight="800" fontFamily="ui-monospace, monospace">
            0x17 RC4
          </text>

          <g transform="translate(209, 242)">
            <g className="k2-dial-needle">
              <line x1="0" y1="12" x2="0" y2="-64" stroke="#fbbf24" strokeWidth="5" strokeLinecap="round" />
              <circle cx="0" cy="0" r="10" fill="#d97706" stroke="#fef08a" strokeWidth="2" />
            </g>
          </g>

          <rect x="68" y="346" width="282" height="106" rx="10" fill="#130a12" stroke="#be123c" />
          <text x="84" y="372" fill="#fda4af" fontSize="12" fontWeight="800" fontFamily="ui-monospace, monospace">
            DOWNGRADE REQUEST:
          </text>
          <text x="84" y="396" fill="#f8fafc" fontSize="11.5" fontFamily="ui-monospace, monospace">
            SPN: MSSQLSvc/FIN-SQL01
          </text>
          <text x="84" y="420" fill="#fde047" fontSize="11.5" fontFamily="ui-monospace, monospace">
            Advertised etype: [23] RC4-HMAC
          </text>
          <text x="84" y="440" fill="#94a3b8" fontSize="11" fontFamily="ui-monospace, monospace" className="cutaway-guts">
            No penthouse ACL check by KDC!
          </text>
        </g>

        {/* Center Mechanical KDC Ticket Forging Press */}
        <g>
          <rect x="404" y="76" width="406" height="398" rx="16" fill="url(#k2-press)" stroke="#f59e0b" strokeWidth="2" />
          <rect x="424" y="96" width="366" height="42" rx="8" fill="#231607" stroke="#f59e0b" />
          <text x="607" y="122" textAnchor="middle" fill="#fef3c7" fontSize="14" fontWeight="800" fontFamily="ui-monospace, monospace">
            CORP-DC01 KDC · TICKET STAMP PRESS
          </text>

          {/* Moving Hydraulic Press Piston */}
          <g transform="translate(534, 148)">
            <g className="k2-press-head">
              <rect x="58" y="0" width="30" height="72" fill="#64748b" />
              <rect x="14" y="64" width="118" height="44" rx="8" fill="url(#k2-brass)" stroke="#fef08a" strokeWidth="1.8" />
              <text x="73" y="91" textAnchor="middle" fill="#0f172a" fontSize="12.5" fontWeight="900" fontFamily="ui-monospace, monospace">
                RC4-HMAC DIE
              </text>
            </g>
          </g>

          {/* Anvil Bed & Sealed Ticket Output */}
          <rect x="436" y="330" width="342" height="32" rx="6" fill="#334155" stroke="#64748b" />
          <g transform="translate(454, 286)">
            <g className="k2-ticket-out">
              <rect x="0" y="0" width="306" height="44" rx="8" fill="#4c0519" stroke="#fb7185" strokeWidth="2" />
              <text x="153" y="27" textAnchor="middle" fill="#fff1f2" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace">
                $krb5tgs$23$*svc_sql_prod*
              </text>
            </g>
          </g>

          <rect x="436" y="378" width="342" height="76" rx="10" fill="#0b1322" stroke="#334155" />
          <text x="454" y="405" fill="#fbbf24" fontSize="12" fontWeight="800" fontFamily="ui-monospace, monospace">
            ENCTICKETPART SEALING KEY:
          </text>
          <text x="454" y="430" fill="#fda4af" fontSize="12" fontFamily="ui-monospace, monospace">
            Raw NTLM hash of CORP\svc_sql_prod
          </text>
        </g>

        {/* Right Telemetry Stack: Security EID 4769 Alert */}
        <g className="k2-eid4769">
          <rect x="838" y="76" width="318" height="398" rx="16" fill="url(#k2-press)" stroke="#f43f5e" strokeWidth="2" />
          <rect x="856" y="96" width="282" height="42" rx="8" fill="#881337" stroke="#fb7185" />
          <text x="997" y="122" textAnchor="middle" fill="#fff1f2" fontSize="13.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            SECURITY EID 4769 · ALERT
          </text>

          <rect x="856" y="158" width="282" height="196" rx="12" fill="#180a10" stroke="#e11d48" strokeWidth="1.6" />
          <text x="872" y="186" fill="#fda4af" fontSize="12" fontWeight="800" fontFamily="ui-monospace, monospace" className="log-line">
            ServiceName: svc_sql_prod
          </text>
          <text x="872" y="214" fill="#fde047" fontSize="12.5" fontWeight="800" fontFamily="ui-monospace, monospace" className="log-line">
            TicketEncryptionType: 0x17
          </text>
          <text x="872" y="242" fill="#e2e8f0" fontSize="12" fontFamily="ui-monospace, monospace" className="log-line">
            TicketOptions: 0x40810000
          </text>
          <text x="872" y="270" fill="#38bdf8" fontSize="12" fontFamily="ui-monospace, monospace" className="log-line">
            Client: CORP\j.miller
          </text>
          <text x="872" y="298" fill="#cbd5e1" fontSize="11.5" fontFamily="ui-monospace, monospace" className="log-line">
            IpAddress: 10.20.14.22
          </text>
          <text x="872" y="330" fill="#34d399" fontSize="11.5" fontWeight="700" fontFamily="ui-monospace, monospace" className="cutaway-guts">
            Filter: !endswith(&quot;$&quot;) &amp;&amp; 0x17
          </text>

          <rect x="856" y="372" width="282" height="82" rx="10" fill="#06221a" stroke="#10b981" />
          <text x="872" y="400" fill="#34d399" fontSize="12" fontWeight="800" fontFamily="ui-monospace, monospace">
            PRIMARY BLUE-TEAM SIGNAL
          </text>
          <text x="872" y="424" fill="#a7f3d0" fontSize="11.5" fontFamily="ui-monospace, monospace">
            Rare RC4 ticket for non-$ account
          </text>
          <text x="872" y="444" fill="#a7f3d0" fontSize="11.5" fontFamily="ui-monospace, monospace">
            triggers instant SOC hunt!
          </text>
        </g>

        {/* Bottom Footplate */}
        <g className="clip-label">
          <rect x="44" y="508" width="1112" height="78" rx="14" fill="#0b1322" stroke="#334155" strokeWidth="1.5" />
          <text x="600" y="553" textAnchor="middle" fill="#e2e8f0" fontSize="13.5" fontWeight="700" fontFamily="ui-monospace, monospace">
            PROTOCOL REALITY: KDCs issue RC4-HMAC (0x17) TGS tickets to any domain user — Security EID 4769 is the golden detection pivot.
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
