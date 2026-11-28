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
    title: 'Send an unprivileged LDAP query to enumerate service accounts',
    story: 'Any ordinary domain user walks up to the directory rack and asks for every human user account registered with a service nameplate.',
    technical: 'LDAP TCP/389 search: (&(objectCategory=person)(objectClass=user)(servicePrincipalName=*)).',
  },
  {
    id: 1,
    tag: '02',
    title: 'Spotlight the high-value MSSQLSvc/FIN-SQL01.corp.local SPN',
    story: 'The directory scanner highlights a finance database service account with RC4 enabled and an old static password.',
    technical: 'Directory returns svc_sql_prod (SPN = MSSQLSvc/FIN-SQL01.corp.local:1433, msDS-SupportedEncryptionTypes allows RC4).',
  },
  {
    id: 2,
    tag: '03',
    title: 'Trip the Honey-SPN canary and Directory Service EID 1644 audit',
    story: 'A decoy service nameplate inside the rack silently catches broad sweeps and raises an immediate SOC telemetry alert.',
    technical: 'Honey-SPN svc_backup_canary + AD EID 1644 expensive LDAP search audit flag mass SPN enumeration.',
  },
];

const CAMERAS: ClipCamera[] = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'LDAP QUERY', transform: 'scale(1.36) translate(16%, 4%)' },
  { id: 'SPN RACK', transform: 'scale(1.4) translate(-4%, 4%)' },
  { id: 'CANARY', transform: 'scale(1.38) translate(-16%, -12%)' },
];

export function KerbStep1SpnEnumClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });

    gsap.set(q('.k1-query-pkt'), { x: 0, opacity: 0 });
    gsap.set(q('.k1-scan-bar'), { y: 0, opacity: 0 });
    gsap.set(q('.k1-target-hl'), { opacity: 0 });
    gsap.set(q('.k1-canary-card'), { opacity: 0, y: 16 });

    tl.addLabel('beat0', 0)
      .call(() => setBeat(0), [], 'beat0')
      .to(q('.k1-query-pkt'), { opacity: 1, duration: 0.25 }, 'beat0+=0.3')
      .to(q('.k1-query-pkt'), { x: 185, duration: clipPace.travel }, 'beat0+=0.4')
      .addLabel('beat1', '+=0.1')
      .call(() => setBeat(1), [], 'beat1')
      .to(q('.k1-scan-bar'), { opacity: 1, duration: 0.25 }, 'beat1')
      .to(q('.k1-scan-bar'), { y: 205, duration: clipPace.teach, ease: 'power2.inOut' }, 'beat1+=0.1')
      .to(q('.k1-target-hl'), { opacity: 1, duration: clipPace.repeat }, '-=0.9')
      .addLabel('beat2', '+=0.2')
      .call(() => setBeat(2), [], 'beat2')
      .to(q('.k1-canary-card'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power3.out' }, 'beat2')
      .to({}, { duration: clipPace.end });

    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-kerb-step1"
      stageLabel="STEP #1"
      mitreId="T1558.003"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="h-full w-full select-none">
        <FilmBackdrop prefix="k1" />
        <defs>
          <linearGradient id="k1-rack" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#090e18" />
          </linearGradient>
          <linearGradient id="k1-gold-hl" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#78350f" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#b45309" stopOpacity="0.68" />
          </linearGradient>
        </defs>

        {/* Left Actor Console: Unprivileged Domain User Workstation */}
        <g>
          <rect x="44" y="92" width="268" height="390" rx="16" fill="url(#k1-rack)" stroke="#38bdf8" strokeWidth="2" />
          <rect x="62" y="110" width="232" height="44" rx="8" fill="#082f49" stroke="#38bdf8" />
          <text x="178" y="137" textAnchor="middle" fill="#e0f2fe" fontSize="13.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            WKS-OPS-12 · USER TOKEN
          </text>
          <text x="64" y="186" fill="#7dd3fc" fontSize="12.5" fontWeight="700" fontFamily="ui-monospace, monospace">
            CORP\j.miller
          </text>
          <text x="64" y="208" fill="#94a3b8" fontSize="11.5" fontFamily="ui-monospace, monospace">
            Integrity: Medium (No Admin)
          </text>

          <rect x="62" y="232" width="232" height="128" rx="10" fill="#0b1322" stroke="#334155" />
          <text x="76" y="258" fill="#fbbf24" fontSize="11.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            LDAP FILTER (TCP/389)
          </text>
          <text x="76" y="282" fill="#e2e8f0" fontSize="11" fontFamily="ui-monospace, monospace">
            (&amp;(objectClass=user)
          </text>
          <text x="76" y="302" fill="#fde047" fontSize="11" fontFamily="ui-monospace, monospace">
            (servicePrincipalName=*)
          </text>
          <text x="76" y="322" fill="#e2e8f0" fontSize="11" fontFamily="ui-monospace, monospace">
            (!(objectClass=computer)))
          </text>
          <text x="76" y="346" fill="#34d399" fontSize="10.5" fontFamily="ui-monospace, monospace" className="cutaway-guts">
            Default Authenticated Read
          </text>

          <rect x="62" y="380" width="232" height="82" rx="10" fill="#0f172a" stroke="#1e293b" />
          <text x="76" y="408" fill="#cbd5e1" fontSize="11.5" fontFamily="ui-monospace, monospace">
            Tooling: Rubeus.exe /
          </text>
          <text x="76" y="430" fill="#cbd5e1" fontSize="11.5" fontFamily="ui-monospace, monospace">
            ADSI DirectorySearcher
          </text>
          <text x="76" y="450" fill="#38bdf8" fontSize="11" fontFamily="ui-monospace, monospace">
            Zero privilege escalation needed
          </text>
        </g>

        {/* LDAP Bus Line + Moving Query Capsule */}
        <line x1="312" y1="286" x2="496" y2="286" stroke="#38bdf8" strokeWidth="3" strokeDasharray="8 6" markerEnd="url(#k1-arrow-cyan)" />
        <g transform="translate(316, 268)">
          <g className="k1-query-pkt">
            <rect x="0" y="0" width="126" height="36" rx="8" fill="#0369a1" stroke="#7dd3fc" strokeWidth="1.6" />
            <text x="63" y="23" textAnchor="middle" fill="#f0f9ff" fontSize="11.5" fontWeight="800" fontFamily="ui-monospace, monospace">
              LDAP SPN=*
            </text>
          </g>
        </g>

        {/* Center-Right Tall AD Directory Rack (4 Service Principal Slots) */}
        <g>
          <rect x="502" y="64" width="654" height="418" rx="16" fill="url(#k1-rack)" stroke="#d97706" strokeWidth="2" />
          <rect x="520" y="82" width="618" height="44" rx="8" fill="#231607" stroke="#f59e0b" />
          <text x="540" y="109" fill="#fef3c7" fontSize="14" fontWeight="800" fontFamily="ui-monospace, monospace">
            CORP-DC01 · ACTIVE DIRECTORY SPN DIRECTORY RACK
          </text>

          {/* Slot 1 */}
          <rect x="520" y="142" width="618" height="58" rx="10" fill="#0d1726" stroke="#334155" />
          <text x="540" y="168" fill="#e2e8f0" fontSize="13" fontWeight="700" fontFamily="ui-monospace, monospace">
            HTTP/PORTAL-WEB01.corp.local
          </text>
          <text x="540" y="189" fill="#64748b" fontSize="11.5" fontFamily="ui-monospace, monospace">
            sAMAccountName: svc_web_app · adminCount: 0
          </text>

          {/* Slot 2: HIGH-VALUE TARGET */}
          <rect x="520" y="212" width="618" height="72" rx="10" fill="#1e1307" stroke="#f59e0b" strokeWidth="1.5" />
          <rect className="k1-target-hl" x="520" y="212" width="618" height="72" rx="10" fill="url(#k1-gold-hl)" stroke="#fde047" strokeWidth="2.4" filter="url(#k1-soft-glow)" />
          <text x="540" y="240" fill="#fffbeb" fontSize="14.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            MSSQLSvc/FIN-SQL01.corp.local:1433
          </text>
          <text x="540" y="264" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily="ui-monospace, monospace">
            svc_sql_prod · adminCount=1 · Human-set password (RC4 enabled)
          </text>
          <rect x="988" y="232" width="134" height="30" rx="6" fill="#9f1239" stroke="#fb7185" />
          <text x="1055" y="252" textAnchor="middle" fill="#fff1f2" fontSize="11.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            HIGH VALUE
          </text>

          {/* Slot 3 */}
          <rect x="520" y="296" width="618" height="56" rx="10" fill="#0d1726" stroke="#334155" />
          <text x="540" y="321" fill="#e2e8f0" fontSize="13" fontWeight="700" fontFamily="ui-monospace, monospace">
            CIFS/BACKUP-NAS02.corp.local
          </text>
          <text x="540" y="341" fill="#64748b" fontSize="11.5" fontFamily="ui-monospace, monospace">
            sAMAccountName: svc_backup_ops · gMSA managed
          </text>

          {/* Slot 4: HONEY-SPN CANARY TRAP */}
          <rect x="520" y="364" width="618" height="64" rx="10" fill="#061f18" stroke="#10b981" strokeWidth="1.6" />
          <text x="540" y="392" fill="#6ee7b7" fontSize="13.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            MSSQLSvc/VAULT-TRAP01.corp.local  (HONEY-SPN CANARY)
          </text>
          <text x="540" y="414" fill="#a7f3d0" fontSize="11.5" fontFamily="ui-monospace, monospace">
            Decoy service account monitored for any LDAP/TGS request
          </text>

          {/* Sweeping Horizontal Optical Scan Beam */}
          <g transform="translate(520, 140)">
            <g className="k1-scan-bar">
              <rect x="0" y="0" width="618" height="8" rx="4" fill="#fbbf24" filter="url(#k1-glow)" />
            </g>
          </g>

          <text x="524" y="460" fill="#94a3b8" fontSize="11.5" fontFamily="ui-monospace, monospace" className="cutaway-guts">
            Defense: Enable Directory Services Field Engineering = 5 to capture expensive SPN sweeps (EID 1644).
          </text>
        </g>

        {/* Bottom Canary & EID 1644 Alert Console */}
        <g className="k1-canary-card">
          <rect x="44" y="508" width="1112" height="82" rx="14" fill="#06221a" stroke="#10b981" strokeWidth="2" />
          <rect x="64" y="527" width="194" height="44" rx="8" fill="#047857" stroke="#6ee7b7" />
          <text x="161" y="554" textAnchor="middle" fill="#ecfdf5" fontSize="13.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            EID 1644 + CANARY
          </text>
          <text x="280" y="544" fill="#ecfdf5" fontSize="14" fontWeight="800" fontFamily="ui-monospace, monospace" className="log-line">
            EARLY DETECTION: Broad (servicePrincipalName=*) sweep trips Honey-SPN &amp; LDAP EID 1644
          </text>
          <text x="280" y="568" fill="#a7f3d0" fontSize="12" fontFamily="ui-monospace, monospace" className="clip-label">
            Any domain user can read SPNs by design — blue teams rely on Honey-SPNs and EID 1644 telemetry.
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
