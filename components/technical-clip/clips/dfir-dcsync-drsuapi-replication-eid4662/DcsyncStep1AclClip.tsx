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
    title: 'Inspect the domain root Access Control List plate',
    story: 'An audit lens sweeps across the master security descriptor plate on the domain root looking at who holds replication permissions.',
    technical: 'LDAP read of DC=corp,DC=local nTSecurityDescriptor — verifying standard Enterprise Domain Controllers (S-1-5-9) ACEs.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Isolate rogue DS-Replication-Get-Changes GUIDs on a non-DC user',
    story: 'The optical scanner locks onto a misplaced service ribbon stamped with both Get-Changes and Get-Changes-All rights for a helpdesk account.',
    technical: 'ACE grants 1131f6aa-9c07-11d1-f79f-00c04fc2dcd2 and 1131f6ad-9c07-11d1-f79f-00c04fc2dcd2 to CORP\\svc_helpdesk_adm.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Raise Security EID 5136 alert on the unauthorized ACL write',
    story: 'The audit sensor triggers immediately because a non-controller principal received full replication rights on the directory root.',
    technical: 'Windows Security EID 5136 (Directory Service Object Modified) flags AttributeLDAPDisplayName = nTSecurityDescriptor.',
  },
];

const CAMERAS: ClipCamera[] = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'DESCRIPTOR', transform: 'scale(1.36) translate(10%, 8%)' },
  { id: 'ROGUE ACE', transform: 'scale(1.42) translate(-6%, -2%)' },
  { id: 'EID 5136', transform: 'scale(1.38) translate(-12%, -12%)' },
];

export function DcsyncStep1AclClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });

    gsap.set(q('.dc1-scanhead'), { x: 0 });
    gsap.set(q('.dc1-ace-rogue-hl'), { opacity: 0 });
    gsap.set(q('.dc1-eid5136-card'), { opacity: 0, y: 18 });
    gsap.set(q('.dc1-link-wire'), { strokeDashoffset: 340 });
    gsap.set(q('.dc1-alarm-led'), { opacity: 0.25 });

    tl.addLabel('beat0', 0)
      .call(() => setBeat(0), [], 'beat0')
      .to(q('.dc1-scanhead'), { x: 470, duration: clipPace.teach, ease: 'power2.inOut' }, 'beat0+=0.35')
      .addLabel('beat1', '+=0.1')
      .call(() => setBeat(1), [], 'beat1')
      .to(q('.dc1-ace-rogue-hl'), { opacity: 1, duration: clipPace.repeat }, 'beat1')
      .to(q('.dc1-link-wire'), { strokeDashoffset: 0, duration: clipPace.travel }, 'beat1+=0.2')
      .to(q('.dc1-alarm-led'), { opacity: 1, duration: 0.4, repeat: 3, yoyo: true }, 'beat1+=0.3')
      .addLabel('beat2', '+=0.1')
      .call(() => setBeat(2), [], 'beat2')
      .to(q('.dc1-eid5136-card'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power3.out' }, 'beat2')
      .to({}, { duration: clipPace.end });

    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-dcsync-step1"
      stageLabel="STEP #1"
      mitreId="T1003.006"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="h-full w-full select-none">
        <FilmBackdrop prefix="dc1" />
        <defs>
          <linearGradient id="dc1-chassis" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="50%" stopColor="#111827" />
            <stop offset="100%" stopColor="#090d16" />
          </linearGradient>
          <linearGradient id="dc1-brass" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#92400e" />
            <stop offset="50%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
          <linearGradient id="dc1-rose-glow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4c0519" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#881337" stopOpacity="0.72" />
          </linearGradient>
        </defs>

        {/* Top Architecture Header Bar */}
        <g>
          <rect x="48" y="34" width="1104" height="54" rx="10" fill="url(#dc1-chassis)" stroke="#334155" strokeWidth="1.5" />
          <rect x="48" y="34" width="8" height="54" rx="4" fill="url(#dc1-brass)" />
          <text x="76" y="67" fill="#f8fafc" fontSize="15" fontWeight="800" fontFamily="ui-monospace, monospace">
            AD OBJECT: DC=corp,DC=local · ATTRIBUTE: nTSecurityDescriptor (DACL LEDGER)
          </text>
          <text x="1126" y="67" textAnchor="end" fill="#fbbf24" fontSize="13" fontWeight="700" fontFamily="ui-monospace, monospace" className="clip-label">
            DOMAIN ROOT ACL AUDIT
          </text>
        </g>

        {/* Left-to-Center Main Hardware DACL Lockplate */}
        <g>
          <rect x="48" y="114" width="708" height="398" rx="16" fill="url(#dc1-chassis)" stroke="#475569" strokeWidth="2" />
          <rect x="66" y="132" width="672" height="38" rx="8" fill="#0b1220" stroke="#1e293b" />
          <text x="84" y="156" fill="#94a3b8" fontSize="12.5" fontWeight="700" fontFamily="ui-monospace, monospace">
            PRINCIPAL / SID
          </text>
          <text x="350" y="156" fill="#94a3b8" fontSize="12.5" fontWeight="700" fontFamily="ui-monospace, monospace">
            EXTENDED RIGHT GUID
          </text>
          <text x="615" y="156" fill="#94a3b8" fontSize="12.5" fontWeight="700" fontFamily="ui-monospace, monospace">
            STATUS
          </text>

          {/* Row 1: Legitimate Enterprise DCs */}
          <rect x="66" y="182" width="672" height="62" rx="10" fill="#0d1b2a" stroke="#1e3a5f" strokeWidth="1.4" />
          <circle cx="88" cy="213" r="6" fill="#10b981" />
          <text x="108" y="208" fill="#e2e8f0" fontSize="13.5" fontWeight="700" fontFamily="ui-monospace, monospace">
            Enterprise Domain Controllers
          </text>
          <text x="108" y="229" fill="#64748b" fontSize="11.5" fontFamily="ui-monospace, monospace">
            S-1-5-9 · Authorized Peer Replicator
          </text>
          <text x="350" y="218" fill="#38bdf8" fontSize="12.5" fontFamily="ui-monospace, monospace">
            1131f6aa + 1131f6ad
          </text>
          <rect x="612" y="198" width="108" height="28" rx="6" fill="#064e3b" stroke="#10b981" />
          <text x="666" y="217" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            EXPECTED
          </text>

          {/* Row 2: Legitimate Domain Admins */}
          <rect x="66" y="256" width="672" height="62" rx="10" fill="#0d1b2a" stroke="#1e3a5f" strokeWidth="1.4" />
          <circle cx="88" cy="287" r="6" fill="#10b981" />
          <text x="108" y="282" fill="#e2e8f0" fontSize="13.5" fontWeight="700" fontFamily="ui-monospace, monospace">
            CORP\Domain Admins
          </text>
          <text x="108" y="303" fill="#64748b" fontSize="11.5" fontFamily="ui-monospace, monospace">
            RID-512 · Tier-0 Built-in Group
          </text>
          <text x="350" y="292" fill="#38bdf8" fontSize="12.5" fontFamily="ui-monospace, monospace">
            1131f6aa + 1131f6ad
          </text>
          <rect x="612" y="272" width="108" height="28" rx="6" fill="#064e3b" stroke="#10b981" />
          <text x="666" y="291" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            TIER-0 OK
          </text>

          {/* Row 3: ROGUE NON-DC SERVICE ACCOUNT (Highlighted by Optical Scanner) */}
          <rect x="66" y="330" width="672" height="82" rx="10" fill="#1c0f17" stroke="#be123c" strokeWidth="1.6" />
          <rect className="dc1-ace-rogue-hl" x="66" y="330" width="672" height="82" rx="10" fill="url(#dc1-rose-glow)" stroke="#fb7185" strokeWidth="2.4" filter="url(#dc1-soft-glow)" />
          <circle className="dc1-alarm-led" cx="88" cy="371" r="7" fill="#fb7185" />
          <text x="108" y="361" fill="#fff1f2" fontSize="14.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            CORP\svc_dir_sync  (NON-DC ACCOUNT)
          </text>
          <text x="108" y="384" fill="#fda4af" fontSize="12" fontFamily="ui-monospace, monospace">
            No trailing $ · Delegated legacy AD Connect rights
          </text>
          <text x="108" y="402" fill="#fde68a" fontSize="11.5" fontFamily="ui-monospace, monospace" className="cutaway-guts">
            ACE MASK: ADS_RIGHT_DS_CONTROL_ACCESS (0x100) · ALLOW
          </text>
          <text x="350" y="365" fill="#fde047" fontSize="12.5" fontWeight="700" fontFamily="ui-monospace, monospace">
            1131f6aa-9c07-11d1-f79f...
          </text>
          <text x="350" y="387" fill="#fde047" fontSize="12.5" fontWeight="700" fontFamily="ui-monospace, monospace">
            1131f6ad-9c07-11d1-f79f...
          </text>
          <rect x="612" y="356" width="108" height="30" rx="6" fill="#9f1239" stroke="#fb7185" />
          <text x="666" y="376" textAnchor="middle" fill="#fff1f2" fontSize="11.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            ROGUE ACE
          </text>

          {/* Cutaway Internal GUID Translation Strip */}
          <g className="cutaway-guts">
            <rect x="66" y="428" width="672" height="66" rx="10" fill="#09111f" stroke="#334155" strokeDasharray="5 4" />
            <text x="86" y="454" fill="#38bdf8" fontSize="12" fontWeight="700" fontFamily="ui-monospace, monospace">
              GUID 1131f6aa = DS-Replication-Get-Changes  (Directory Topology &amp; Object Enum)
            </text>
            <text x="86" y="478" fill="#fb7185" fontSize="12" fontWeight="700" fontFamily="ui-monospace, monospace">
              GUID 1131f6ad = DS-Replication-Get-Changes-All  (Secret NTLM / Kerberos Hashes)
            </text>
          </g>

          {/* Moving Vertical Optical Audit Scanhead */}
          <g transform="translate(86, 178)">
            <g className="dc1-scanhead">
              <rect x="0" y="0" width="6" height="242" rx="3" fill="#fbbf24" filter="url(#dc1-glow)" />
              <rect x="-14" y="-12" width="34" height="16" rx="4" fill="#d97706" stroke="#fef08a" strokeWidth="1.2" />
            </g>
          </g>
        </g>

        {/* Signal Bus from Rogue ACE to Right Watchpoint Console */}
        <path
          className="dc1-link-wire"
          d="M 738 371 L 786 371 L 786 270 L 828 270"
          fill="none"
          stroke="#fb7185"
          strokeWidth="3.5"
          strokeDasharray="340"
          markerEnd="url(#dc1-arrow-rose)"
        />

        {/* Right Forensic Telemetry Bay: EID 5136 & BloodHound Detection */}
        <g>
          <rect x="832" y="114" width="320" height="398" rx="16" fill="url(#dc1-chassis)" stroke="#475569" strokeWidth="2" />
          <rect x="850" y="132" width="284" height="44" rx="8" fill="#172554" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="992" y="159" textAnchor="middle" fill="#e0f2fe" fontSize="13.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            ACL WATCHPOINT CONSOLE
          </text>

          <g className="dc1-eid5136-card">
            <rect x="850" y="196" width="284" height="152" rx="12" fill="#230b14" stroke="#f43f5e" strokeWidth="1.8" />
            <text x="868" y="224" fill="#fb7185" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace" className="log-line">
              SECURITY EID 5136 · ACL CHANGE
            </text>
            <text x="868" y="250" fill="#f8fafc" fontSize="12" fontFamily="ui-monospace, monospace" className="log-line">
              Attr: nTSecurityDescriptor
            </text>
            <text x="868" y="274" fill="#fde68a" fontSize="12" fontFamily="ui-monospace, monospace" className="log-line">
              Trustee: CORP\svc_dir_sync
            </text>
            <text x="868" y="298" fill="#fda4af" fontSize="12" fontFamily="ui-monospace, monospace" className="log-line">
              Rights: Get-Changes-All
            </text>
            <text x="868" y="328" fill="#34d399" fontSize="11.5" fontWeight="700" fontFamily="ui-monospace, monospace" className="clip-label">
              AUDIT: Strip non-DC ACL immediately
            </text>
          </g>

          <rect x="850" y="368" width="284" height="126" rx="12" fill="#0a1628" stroke="#334155" strokeWidth="1.4" />
          <text x="868" y="394" fill="#38bdf8" fontSize="12" fontWeight="800" fontFamily="ui-monospace, monospace">
            POWERSHELL VERIFICATION
          </text>
          <text x="868" y="420" fill="#cbd5e1" fontSize="11.5" fontFamily="ui-monospace, monospace">
            Get-Acl AD:&quot;DC=corp,DC=local&quot;
          </text>
          <text x="868" y="444" fill="#cbd5e1" fontSize="11.5" fontFamily="ui-monospace, monospace">
            | ? ObjectType -in (1131f6aa,
          </text>
          <text x="868" y="468" fill="#fbbf24" fontSize="11.5" fontFamily="ui-monospace, monospace">
            1131f6ad) | ? Identity !~ DC$
          </text>
        </g>

        {/* Bottom Footplate */}
        <g className="clip-label">
          <rect x="48" y="536" width="1104" height="58" rx="12" fill="#0b1322" stroke="#334155" strokeWidth="1.4" />
          <text x="76" y="570" fill="#e2e8f0" fontSize="13.5" fontWeight="700" fontFamily="ui-monospace, monospace">
            KEY TAKEAWAY: Any non-DC holding 1131f6aa + 1131f6ad on the Domain Root can impersonate a peer Domain Controller.
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
