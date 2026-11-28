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
    title: 'Pass the cracked NTLM hash across the SMB/445 lateral bridge',
    story: 'Armed with the unlocked service keycard, the intruder walks straight up to the finance database door over the file-sharing corridor.',
    technical: 'Pass-the-Hash (T1550.002) authenticates as svc_sql_prod to FIN-SQL01.corp.local over SMB TCP/445.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Correlate EID 4624 Type 3 network logon with EID 7045 service install',
    story: 'Security sensors spot a service account logging in interactively from a user workstation and installing a remote command service.',
    technical: 'Security EID 4624 (LogonType 3, NTLMv2) followed by System EID 7045 (Remote Service Created) triggers containment.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Drop the armored AES-256 gMSA shutter to neutralize offline cracking',
    story: 'Defenders migrate the service to an automated 120-character rotating vault key with AES-only enforcement, permanently slamming the door.',
    technical: 'Convert to Group Managed Service Account (gMSA, 120-char random key, AES256_HMAC_SHA1 only) + disable RC4.',
  },
];

const CAMERAS: ClipCamera[] = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'SMB BRIDGE', transform: 'scale(1.38) translate(10%, 4%)' },
  { id: 'FIN-SQL01', transform: 'scale(1.4) translate(-16%, 4%)' },
  { id: 'gMSA SHIELD', transform: 'scale(1.36) translate(0%, -14%)' },
];

export function KerbStep4PthLateralClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });

    gsap.set(q('.k4-hash-key'), { x: 0, opacity: 0 });
    gsap.set(q('.k4-breach-badge'), { opacity: 0 });
    gsap.set(q('.k4-shutter'), { y: -260, opacity: 0 });
    gsap.set(q('.k4-hardened-bar'), { opacity: 0, y: 14 });

    tl.addLabel('beat0', 0)
      .call(() => setBeat(0), [], 'beat0')
      .to(q('.k4-hash-key'), { opacity: 1, duration: 0.25 }, 'beat0+=0.3')
      .to(q('.k4-hash-key'), { x: 350, duration: clipPace.travel, ease: 'power2.inOut' }, 'beat0+=0.45')
      .addLabel('beat1', '+=0.15')
      .call(() => setBeat(1), [], 'beat1')
      .to(q('.k4-breach-badge'), { opacity: 1, duration: clipPace.repeat }, 'beat1')
      .addLabel('beat2', '+=0.65')
      .call(() => setBeat(2), [], 'beat2')
      .to(q('.k4-shutter'), { y: 0, opacity: 1, duration: clipPace.teach, ease: 'power3.out' }, 'beat2')
      .to(q('.k4-hardened-bar'), { opacity: 1, y: 0, duration: clipPace.teach }, '+=0.1')
      .to({}, { duration: clipPace.end });

    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-kerb-step4"
      stageLabel="STEP #4"
      mitreId="T1550.002"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="h-full w-full select-none">
        <FilmBackdrop prefix="k4" />
        <defs>
          <linearGradient id="k4-steel" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#090e18" />
          </linearGradient>
          <linearGradient id="k4-emerald-plate" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#065f46" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#022c22" stopOpacity="0.96" />
          </linearGradient>
        </defs>

        {/* Left Origin Workstation */}
        <g>
          <rect x="44" y="88" width="276" height="388" rx="16" fill="url(#k4-steel)" stroke="#f59e0b" strokeWidth="2" />
          <rect x="62" y="106" width="240" height="44" rx="8" fill="#231607" stroke="#f59e0b" />
          <text x="182" y="133" textAnchor="middle" fill="#fef3c7" fontSize="13.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            WKS-OPS-12 · PIVOT HOST
          </text>
          <text x="64" y="182" fill="#fde68a" fontSize="12.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            impacket-smbexec / PsExec
          </text>
          <rect x="62" y="204" width="240" height="106" rx="10" fill="#130a12" stroke="#be123c" />
          <text x="76" y="232" fill="#fb7185" fontSize="11.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            PASS-THE-HASH TOKEN:
          </text>
          <text x="76" y="256" fill="#f8fafc" fontSize="11.5" fontFamily="ui-monospace, monospace">
            User: CORP\svc_sql_prod
          </text>
          <text x="76" y="280" fill="#fde047" fontSize="11" fontFamily="ui-monospace, monospace">
            NT: 8846F7EA...30B7586C
          </text>
          <text x="76" y="300" fill="#94a3b8" fontSize="10.5" fontFamily="ui-monospace, monospace">
            No plaintext needed on wire
          </text>

          <rect x="62" y="330" width="240" height="122" rx="10" fill="#0b1322" stroke="#334155" />
          <text x="76" y="358" fill="#38bdf8" fontSize="11.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            LATERAL TRANSPORT
          </text>
          <text x="76" y="384" fill="#cbd5e1" fontSize="11.5" fontFamily="ui-monospace, monospace">
            Target: FIN-SQL01 (TCP/445)
          </text>
          <text x="76" y="408" fill="#cbd5e1" fontSize="11.5" fontFamily="ui-monospace, monospace">
            Share: ADMIN$ / IPC$
          </text>
          <text x="76" y="432" fill="#fda4af" fontSize="11.5" fontFamily="ui-monospace, monospace">
            Auth: NTLMv2 Challenge-Resp
          </text>
        </g>

        {/* Center SMB/445 Bridge Corridor */}
        <g>
          <rect x="320" y="180" width="388" height="122" rx="12" fill="#0a1628" stroke="#38bdf8" strokeWidth="1.6" />
          <text x="514" y="206" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="800" fontFamily="ui-monospace, monospace">
            SMB TCP/445 · NTLM CHALLENGE-RESPONSE BRIDGE
          </text>
          <line x1="340" y1="248" x2="688" y2="248" stroke="#fbbf24" strokeWidth="3" strokeDasharray="8 6" markerEnd="url(#k4-arrow-amber)" />

          {/* Gliding Forged Master Hash Keycard */}
          <g transform="translate(336, 224)">
            <g className="k4-hash-key">
              <rect x="0" y="0" width="166" height="48" rx="8" fill="#b45309" stroke="#fde047" strokeWidth="2" />
              <rect x="0" y="8" width="166" height="10" fill="#0f172a" />
              <text x="83" y="37" textAnchor="middle" fill="#fffbeb" fontSize="11.5" fontWeight="900" fontFamily="ui-monospace, monospace">
                NTLM 8846F7EA...
              </text>
            </g>
          </g>
        </g>

        {/* Cutaway Telemetry Note below bridge */}
        <g className="cutaway-guts">
          <rect x="336" y="330" width="356" height="124" rx="12" fill="#110912" stroke="#f43f5e" strokeDasharray="5 4" />
          <text x="354" y="358" fill="#fb7185" fontSize="12" fontWeight="800" fontFamily="ui-monospace, monospace">
            ANOMALOUS SERVICE LOGON SIGNATURE:
          </text>
          <text x="354" y="384" fill="#f8fafc" fontSize="11.5" fontFamily="ui-monospace, monospace">
            svc_sql_prod authenticating via NTLM
          </text>
          <text x="354" y="408" fill="#fde68a" fontSize="11.5" fontFamily="ui-monospace, monospace">
            from user workstation WKS-OPS-12!
          </text>
          <text x="354" y="434" fill="#34d399" fontSize="11" fontFamily="ui-monospace, monospace">
            Auth Policy Silo restricts svc_* to SQL tier
          </text>
        </g>

        {/* Right Finance Server Bay (FIN-SQL01) with Descending Armored Emerald Shutter */}
        <g>
          <rect x="712" y="88" width="444" height="388" rx="16" fill="url(#k4-steel)" stroke="#10b981" strokeWidth="2" />
          <rect x="730" y="106" width="408" height="44" rx="8" fill="#082f49" stroke="#38bdf8" />
          <text x="934" y="133" textAnchor="middle" fill="#e0f2fe" fontSize="14" fontWeight="800" fontFamily="ui-monospace, monospace">
            FIN-SQL01 · RESTRICTED FINANCE HOST
          </text>

          {/* Breach Events (EID 4624 + 7045) */}
          <g className="k4-breach-badge">
            <rect x="730" y="168" width="408" height="122" rx="12" fill="#230a13" stroke="#f43f5e" strokeWidth="1.8" />
            <text x="748" y="196" fill="#fb7185" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace" className="log-line">
              SECURITY EID 4624 · LOGON TYPE 3 (NTLM)
            </text>
            <text x="748" y="222" fill="#f8fafc" fontSize="12" fontFamily="ui-monospace, monospace" className="log-line">
              TargetUserName: svc_sql_prod
            </text>
            <text x="748" y="246" fill="#fde68a" fontSize="12" fontFamily="ui-monospace, monospace" className="log-line">
              SYSTEM EID 7045 · Service Installed:
            </text>
            <text x="748" y="270" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily="ui-monospace, monospace" className="log-line">
              SqlHealthDiag -&gt; cmd.exe /c ...
            </text>
          </g>

          {/* Descending Armored Emerald AES-256 gMSA Shutter */}
          <g transform="translate(730, 306)">
            <g className="k4-shutter">
              <rect x="0" y="0" width="408" height="150" rx="12" fill="url(#k4-emerald-plate)" stroke="#34d399" strokeWidth="2.4" />
              <text x="204" y="34" textAnchor="middle" fill="#ecfdf5" fontSize="14" fontWeight="900" fontFamily="ui-monospace, monospace">
                ARMORED EMERALD REMEDIATION
              </text>
              <text x="22" y="66" fill="#a7f3d0" fontSize="12" fontWeight="700" fontFamily="ui-monospace, monospace">
                ✓ Migrate svc_sql_prod -&gt; 120-char gMSA
              </text>
              <text x="22" y="94" fill="#a7f3d0" fontSize="12" fontWeight="700" fontFamily="ui-monospace, monospace">
                ✓ Enforce AES-256 Kerberos Only (0x12)
              </text>
              <text x="22" y="122" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily="ui-monospace, monospace">
                ✓ Bind Authentication Policy Silo to FIN-SQL01
              </text>
            </g>
          </g>
        </g>

        {/* Bottom Hardened Summary */}
        <g className="k4-hardened-bar">
          <rect x="44" y="508" width="1112" height="78" rx="14" fill="#06221a" stroke="#10b981" strokeWidth="2" />
          <text x="600" y="553" textAnchor="middle" fill="#6ee7b7" fontSize="14" fontWeight="800" fontFamily="ui-monospace, monospace" className="clip-label">
            CONTAINMENT COMPLETE: gMSA + AES-256 + Auth Policy Silos eliminate Kerberoasting and NTLM Pass-the-Hash pivots.
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
