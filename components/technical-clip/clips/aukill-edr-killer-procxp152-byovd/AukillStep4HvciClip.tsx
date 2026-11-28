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
    title: 'Enabling HVCI (Memory Integrity) moves kernel code-integrity checks inside the VBS hypervisor',
    story: 'An armored blast door drops in front of the reactor core, controlled from a sealed glass room outside.',
    technical: 'Hypervisor-Protected Code Integrity (HVCI) runs ci.dll inside Virtual Trust Level 1 (VTL1) secure kernel.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Microsoft Vulnerable Driver Blocklist + WDAC enforce hash & version rules before Ring 0 load',
    story: 'The blast-door scanner checks the vintage brass cylinder against a live revocation ledger before unlocking.',
    technical: 'PROCEXP152.SYS SHA-256 and Authenticode TBS hashes are explicitly denied in the Microsoft Driver Blocklist.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Windows rejects StartServiceW with STATUS_ACCESS_DENIED (0xC0000022) and logs CodeIntegrity 3077',
    story: 'The vintage key shatters harmlessly against the blast door while sirens alert the control room.',
    technical: 'Driver never maps into Ring 0; EDR remains intact and immediately quarantines AuKill.exe.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Combining HVCI, WDAC driver allowlisting, and ASR rules eliminates the entire BYOVD class',
    story: 'Only freshly certified, ledger-approved parts can ever enter the reactor core.',
    technical: 'Audit CodeIntegrity Operational EID 3076/3077 across endpoints and enforce HVCI via Intune/GPO.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'BLOCKLIST', transform: 'scale(1.24) translate(100px, -20px)' },
  { id: 'HVCI VTL1', transform: 'scale(1.26) translate(-10px, -20px)' },
  { id: 'EID 3077', transform: 'scale(1.24) translate(-40px, -110px)' },
];

export function AukillStep4HvciClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.auk4-shield'), { y: -36, opacity: 0.25 });
    tl.set(q('.auk4-w1, .auk4-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.auk4-deny'), { scale: 0.85, opacity: 0, transformOrigin: '170px 44px' });
    tl.set(q('.auk4-right'), { opacity: 0.28 });
    tl.set(q('.auk4-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.auk4-shield'), { y: 0, opacity: 1, duration: clipPace.travel, ease: 'back.out(1.4)' }, 'b0');
    tl.to(q('.auk4-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.auk4-deny'), { scale: 1, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.6)' }, 'b1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.auk4-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2');
    tl.to(q('.auk4-right'), { opacity: 1, duration: 0.5, ease: 'power2.out' }, 'b2+=0.18');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.auk4-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-aukill-step4"
      stageLabel="STEP #4"
      mitreId="M1044"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="HVCI Memory Integrity and Microsoft Vulnerable Driver Blocklist blocking PROCEXP152.SYS with CodeIntegrity EID 3077"
      >
        <defs>
          <linearGradient id="auk4-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="auk4-emerald" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="auk4" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          HVCI + VULNERABLE DRIVER BLOCKLIST · PRE-LOAD KERNEL REJECTION
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          VTL1 HYPERVISOR · EID 3077
        </text>

        {/* Left Bay: Blocked Driver Attempt */}
        <rect x="38" y="102" width="292" height="368" rx="16" fill="url(#auk4-slate)" stroke="#f43f5e" strokeWidth="2.4" />
        <rect x="54" y="114" width="260" height="34" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
        <text x="184" y="136" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily={FONT}>
          BLOCKED BYOVD REQUEST
        </text>
        <rect x="58" y="176" width="252" height="122" rx="10" fill="#090f1a" stroke="#fb7185" strokeWidth="2" />
        <text x="184" y="210" textAnchor="middle" fill="#fef08a" fontSize="12" fontWeight="700" fontFamily={FONT}>
          PROCEXP152.SYS
        </text>
        <text x="184" y="238" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontFamily={FONT}>
          Signed legacy Sysinternals build
        </text>
        <text x="184" y="266" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          StartServiceW() invoked by AuKill
        </text>

        <rect x="58" y="322" width="252" height="126" rx="10" fill="#0f172a" stroke="#475569" />
        <text x="184" y="354" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700" fontFamily={FONT}>
          ATTACKER CANNOT BYPASS
        </text>
        <text x="184" y="382" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          Registry tamper blocked by UEFI lock
        </text>
        <text x="184" y="408" textAnchor="middle" fill="#86efac" fontSize="10" fontFamily={FONT}>
          VTL1 policy lives outside Ring 0
        </text>

        {/* Connector 1 */}
        <line x1="332" y1="228" x2="396" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="auk4-w1" x1="334" y1="228" x2="394" y2="228" stroke="#f43f5e" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: HVCI VTL1 Blast Shield */}
        <rect x="398" y="102" width="388" height="368" rx="16" fill="url(#auk4-slate)" stroke="#22c55e" strokeWidth="2.4" />
        <rect x="414" y="114" width="356" height="34" rx="6" fill="#052e16" stroke="#22c55e" strokeWidth="1.2" />
        <text x="592" y="136" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="700" fontFamily={FONT}>
          HVCI VTL1 · DRIVER BLOCKLIST GATE
        </text>

        <g transform="translate(422, 168)">
          <g className="auk4-shield">
            <rect x="0" y="0" width="340" height="118" rx="10" fill="#052e16" stroke="url(#auk4-emerald)" strokeWidth="2.4" />
            <text x="170" y="32" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="800" fontFamily={FONT}>
              WDAC + MICROSOFT BLOCKLIST
            </text>
            <text x="170" y="58" textAnchor="middle" fill="#e2e8f0" fontSize="10.2" fontFamily={FONT}>
              Matches vulnerable PROCEXP152 TBS hash
            </text>
            <text x="170" y="84" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
              Verified inside Hypervisor VTL1 enclave
            </text>
          </g>
        </g>

        <g transform="translate(422, 306)">
          <g className="auk4-deny">
            <rect x="0" y="0" width="340" height="136" rx="10" fill="#450a0a" stroke="#fb7185" strokeWidth="2.2" />
            <text x="170" y="36" textAnchor="middle" fill="#fef08a" fontSize="13" fontWeight="800" fontFamily={FONT}>
              LOAD DENIED · 0xC0000022
            </text>
            <text x="170" y="68" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontFamily={FONT}>
              CodeIntegrity Operational EID 3077
            </text>
            <text x="170" y="96" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              Driver never executes a single Ring 0 opcode
            </text>
          </g>
        </g>

        {/* Connector 2 */}
        <line x1="788" y1="228" x2="852" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="auk4-w2" x1="790" y1="228" x2="850" y2="228" stroke="#22c55e" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Intact EDR & Quarantine */}
        <g transform="translate(854, 102)">
          <g className="auk4-right">
            <rect x="0" y="0" width="308" height="368" rx="16" fill="url(#auk4-slate)" stroke="#38bdf8" strokeWidth="2.4" />
            <rect x="16" y="12" width="276" height="34" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="154" y="34" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700" fontFamily={FONT}>
              EDR INTACT · QUARANTINE
            </text>

            <rect x="24" y="68" width="260" height="132" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="2" />
            <text x="154" y="98" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="800" fontFamily={FONT}>
              SENSORS 100% ONLINE
            </text>
            <text x="154" y="126" textAnchor="middle" fill="#f8fafc" fontSize="10.2" fontFamily={FONT}>
              PPL boundary remains unbreached
            </text>
            <text x="154" y="152" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
              AuKill.exe terminated &amp; isolated
            </text>
            <text x="154" y="178" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              Ransomware staging stopped cold
            </text>

            <rect x="24" y="220" width="260" height="130" rx="10" fill="#090f1a" stroke="#38bdf8" strokeWidth="1.6" />
            <text x="154" y="250" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700" fontFamily={FONT}>
              HARDENING CHECKLIST
            </text>
            <text x="154" y="278" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily={FONT}>
              • Enable HVCI + UEFI Lock
            </text>
            <text x="154" y="302" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily={FONT}>
              • Enforce MSFT Driver Blocklist
            </text>
            <text x="154" y="326" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              • Alert on CodeIntegrity EID 3077
            </text>
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="auk4-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              HVCI LOCK
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              MITRE M1044
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              REMEDIATION: Enforce HVCI + Microsoft Vulnerable Driver Blocklist with UEFI Lock across all servers
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              CodeIntegrity EID 3077 provides high-fidelity alerting whenever an adversary attempts BYOVD driver loading
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
