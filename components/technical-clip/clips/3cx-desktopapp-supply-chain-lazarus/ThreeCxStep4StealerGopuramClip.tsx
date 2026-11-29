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
    title: 'In-memory ICONICSTEALER reads Chrome & Edge Login Data inside signed PID 7120',
    story:
      'Without spawning any extra helper worker, glowing blue keycards lift out of the trader browser tray straight into the validly sealed desk phone.',
    technical:
      'ICONICSTEALER (0x000001C948280000, 228 KB) runs in-process inside 3CXDesktopApp.exe (0 child processes) and reads Chrome/Edge Login Data + Local State.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Kaspersky GReAT selective triage filters ordinary victims from high-value crypto & finance targets',
    story:
      'Most offices stay quiet after basic scouting, while high-value trading desks trigger a dedicated crimson VIP vault channel.',
    technical:
      'Lazarus C2 evaluates host recon (WKS-TRD-14, CORP\\d.chen): ordinary enterprises stay paused while crypto/finance victims enter the VIP branch.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Selected VIP target WKS-TRD-14 receives the Stage-2 Gopuram modular backdoor over TLS 443',
    story:
      'The elevated crimson vault locks directly onto the desk telephone, staging a full modular backdoor inside unbacked memory.',
    technical:
      'Stage-2 Gopuram PE (4D 5A 90 00) reflectively loads at 0x000001C948280000 and beacons to akamaitechcloudservices[.]com:443.',
  },
  {
    id: 3,
    tag: '04',
    title: 'CrowdStrike behavioral EDR alerts because a signed VoIP phone must never read Chrome Login Data',
    story:
      'Even with a genuine factory hologram gleaming on the lid, the overhead behavioral watch flashes red the moment a telephone raids a browser password drawer.',
    technical:
      'CrowdStrike Falcon OverWatch correlates signed 3CXDesktopApp.exe -> Chrome Login Data access + fake CDN TLS 443 and triggers immediate host isolation.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'LOGIN DATA', transform: 'scale(1.26) translate(115px, -16px)' },
  { id: 'VIP TRIAGE', transform: 'scale(1.26) translate(-10px, -20px)' },
  { id: 'EDR MATRIX', transform: 'scale(1.28) translate(-115px, -22px)' },
];

export function ThreeCxStep4StealerGopuramClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.cx4-read-wires'), { strokeDasharray: 200, strokeDashoffset: 200 });
    tl.set(q('.cx4-triage-wire'), { strokeDasharray: 240, strokeDashoffset: 240 });
    tl.set(q('.cx4-vip-flow'), { strokeDasharray: 260, strokeDashoffset: 260 });
    tl.set(q('.cx4-gopuram-box'), { opacity: 0.18, scale: 0.92, transformOrigin: '165px 80px' });
    tl.set(q('.cx4-edr-alert'), { opacity: 0.22, scale: 0.94, transformOrigin: '160px 90px' });
    tl.set(q('.cx4-witness'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.cx4-read-wires'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.cx4-triage-wire'), { strokeDashoffset: 0, duration: clipPace.teach, ease: 'none' }, 'b1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.cx4-vip-flow'), { strokeDashoffset: 0, duration: 0.85, ease: 'none' }, 'b2');
    tl.to(q('.cx4-gopuram-box'), { opacity: 1, scale: 1, duration: clipPace.teach, ease: 'back.out(1.4)' }, 'b2+=0.25');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.cx4-edr-alert'), { opacity: 1, scale: 1, duration: clipPace.teach, ease: 'back.out(1.5)' }, 'b3');
    tl.to(q('.cx4-witness'), { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out' }, 'b3+=0.4');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-threecx-step4"
      stageLabel="STEP #4"
      mitreId="T1555.003"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="In-memory ICONICSTEALER reads Chrome and Edge Login Data inside signed PID 7120 with zero child processes, selective Kaspersky triage deploys Gopuram to high-value finance target WKS-TRD-14, caught by CrowdStrike behavioral EDR matrix"
      >
        <defs>
          <linearGradient id="cx4-panel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#172336" />
            <stop offset="100%" stopColor="#09101c" />
          </linearGradient>
          <linearGradient id="cx4-crimson" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#be123c" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="cx4" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          IN-PROCESS CREDENTIAL SIPHON · SELECTIVE VIP TRIAGE ROUTER · BEHAVIORAL EDR BOUNDARY MATRIX
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          PID 7120 · CHILD PROCESSES: 0 · T1555.003
        </text>

        {/* LEFT ZONE: SIGNED PID 7120 SIPHONING CHROMIUM LOGIN DATA (ZERO CHILD PROCESSES) */}
        <g transform="translate(36, 64)">
          <rect x="0" y="0" width="336" height="430" rx="14" fill="url(#cx4-panel)" stroke="#38bdf8" strokeWidth="2.2" />
          <rect x="0" y="0" width="336" height="32" rx="12" fill="#082f49" />
          <text x="168" y="21" textAnchor="middle" fill="#7dd3fc" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
            ICONICSTEALER · IN-MEMORY PID 7120
          </text>

          {/* In-Process Host Banner */}
          <rect x="16" y="46" width="304" height="84" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
          <text x="168" y="70" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
            3CXDesktopApp.exe [EV SIGNED]
          </text>
          <text x="168" y="92" textAnchor="middle" fill="#fef08a" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
            0x000001C948280000 (228 KB RWX)
          </text>
          <text x="168" y="114" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="800" fontFamily={FONT}>
            CHILD PROCESSES SPAWNED: 0
          </text>

          {/* Animated Siphon Read Conduits (Upward from SQLite Vaults into PID 7120) */}
          <path d="M 88 206 L 88 134" fill="none" stroke="#334155" strokeWidth="7" />
          <path className="cx4-read-wires" d="M 88 206 L 88 134" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeDasharray="8 5" />
          <path d="M 168 294 L 168 134" fill="none" stroke="#334155" strokeWidth="7" />
          <path className="cx4-read-wires" d="M 168 294 L 168 134" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeDasharray="8 5" />
          <path d="M 248 368 L 248 134" fill="none" stroke="#334155" strokeWidth="7" />
          <path className="cx4-read-wires" d="M 248 368 L 248 134" fill="none" stroke="#f59e0b" strokeWidth="3.5" strokeDasharray="8 5" />

          {/* Stacked Realistic Browser Credential Vault Cards */}
          <rect x="16" y="182" width="304" height="68" rx="9" fill="#09101c" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="30" y="206" fill="#7dd3fc" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
            Chrome\User Data\Default\Login Data
          </text>
          <text className="clip-label" x="30" y="230" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
            SQLite Vault · Saved Exchange &amp; SSO Passwords
          </text>

          <rect x="16" y="266" width="304" height="68" rx="9" fill="#09101c" stroke="#0ea5e9" strokeWidth="1.8" />
          <text x="30" y="290" fill="#7dd3fc" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
            Edge\User Data\Default\Login Data
          </text>
          <text className="clip-label" x="30" y="314" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
            SQLite Vault · Corporate Portal Cookies &amp; Logins
          </text>

          <rect x="16" y="350" width="304" height="64" rx="9" fill="#451a03" stroke="#f59e0b" strokeWidth="1.8" />
          <text x="30" y="374" fill="#fef08a" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
            User Data\Local State (DPAPI Key)
          </text>
          <text className="clip-label" x="30" y="398" fill="#fde68a" fontSize="9.8" fontFamily={FONT}>
            Encrypted AES Master Key for CORP\d.chen
          </text>
        </g>

        {/* CENTER ZONE: KASPERSKY 2-BRANCH SELECTIVE VIP TRIAGE ROUTER (Y-FORK!) */}
        {/* Feed from Left Stealer into Triage Diamond */}
        <path d="M 374 220 L 428 220" fill="none" stroke="#334155" strokeWidth="9" />
        <path className="cx4-triage-wire" d="M 374 220 L 428 220" fill="none" stroke="#f59e0b" strokeWidth="4" strokeDasharray="10 5" />

        {/* Selective Triage Decision Node */}
        <g transform="translate(426, 152)">
          <polygon points="56,0 112,68 56,136 0,68" fill="#1e293b" stroke="#f59e0b" strokeWidth="2.4" />
          <text x="56" y="56" textAnchor="middle" fill="#fef08a" fontSize="10.8" fontWeight="800" fontFamily={FONT}>
            SELECTIVE
          </text>
          <text x="56" y="74" textAnchor="middle" fill="#fde68a" fontSize="10.8" fontWeight="800" fontFamily={FONT}>
            TRIAGE
          </text>
          <text x="56" y="92" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily={FONT}>
            (Kaspersky)
          </text>
        </g>

        {/* Upper Branch (Ordinary Victim -> Recon Only / Paused) */}
        <path d="M 538 190 L 584 190 L 584 134 L 614 134" fill="none" stroke="#475569" strokeWidth="4" strokeDasharray="6 4" />
        <g transform="translate(616, 68)">
          <rect x="0" y="0" width="184" height="148" rx="12" fill="#0f172a" stroke="#475569" strokeWidth="1.8" strokeDasharray="6 4" />
          <text x="92" y="28" textAnchor="middle" fill="#94a3b8" fontSize="10.8" fontWeight="800" fontFamily={FONT}>
            STANDARD VICTIMS
          </text>
          <text x="92" y="56" textAnchor="middle" fill="#cbd5e1" fontSize="10.2" fontFamily={FONT}>
            General Enterprise
          </text>
          <rect x="16" y="76" width="152" height="32" rx="6" fill="#1e293b" stroke="#64748b" />
          <text x="92" y="96" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="700" fontFamily={FONT}>
            RECON ONLY / PAUSED
          </text>
          <text className="clip-label" x="92" y="130" textAnchor="middle" fill="#64748b" fontSize="9.4" fontFamily={FONT}>
            Stage-2 withheld to hide op
          </text>
        </g>

        {/* Lower Branch (High-Value Crypto/Finance VIP WKS-TRD-14 -> Stage-2 Gopuram!) */}
        <path d="M 538 250 L 584 250 L 584 366 L 596 366" fill="none" stroke="#334155" strokeWidth="9" strokeLinejoin="round" />
        <path
          className="cx4-vip-flow"
          d="M 538 250 L 584 250 L 584 366 L 596 366"
          fill="none"
          stroke="#f43f5e"
          strokeWidth="4.5"
          strokeDasharray="10 5"
          strokeLinejoin="round"
        />

        <g transform="translate(596, 240)">
          <g className="cx4-gopuram-box">
            <rect x="0" y="0" width="204" height="254" rx="14" fill="#450a0a" stroke="url(#cx4-crimson)" strokeWidth="2.6" />
            <rect x="0" y="0" width="204" height="30" rx="12" fill="#9f1239" />
            <text x="102" y="20" textAnchor="middle" fill="#fef08a" fontSize="10.8" fontWeight="800" fontFamily={FONT}>
              VIP CRYPTO / FINANCE
            </text>
            <text x="102" y="56" textAnchor="middle" fill="#ffffff" fontSize="13.5" fontWeight="900" fontFamily={FONT}>
              GOPURAM
            </text>
            <text x="102" y="76" textAnchor="middle" fill="#fecaca" fontSize="10.4" fontWeight="700" fontFamily={FONT}>
              Stage-2 Modular Backdoor
            </text>
            <g className="cutaway-guts">
              <rect x="14" y="92" width="176" height="72" rx="8" fill="#1e0810" stroke="#fb7185" />
              <text x="102" y="114" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontWeight="800" fontFamily={FONT}>
                4D 5A 90 00 (Reflective PE)
              </text>
              <text x="102" y="134" textAnchor="middle" fill="#fca5a5" fontSize="9.8" fontFamily={FONT}>
                Host: WKS-TRD-14
              </text>
              <text x="102" y="152" textAnchor="middle" fill="#cbd5e1" fontSize="9.6" fontFamily={FONT}>
                User: CORP\d.chen
              </text>
            </g>
            <text x="102" y="190" textAnchor="middle" fill="#7dd3fc" fontSize="9.8" fontWeight="700" fontFamily={FONT}>
              TLS 443 Exfil Channel
            </text>
            <text x="102" y="210" textAnchor="middle" fill="#fde68a" fontSize="9.4" fontFamily={FONT}>
              akamaitechcloudservices[.]com
            </text>
            <text className="clip-label" x="102" y="236" textAnchor="middle" fill="#fca5a5" fontSize="9.4" fontFamily={FONT}>
              Hands-on keyboard staging
            </text>
          </g>
        </g>

        {/* RIGHT ZONE: CROWDSTRIKE BEHAVIORAL PROCESS-BOUNDARY MATRIX */}
        <g transform="translate(822, 64)">
          <g className="cx4-edr-alert">
            <rect x="0" y="0" width="342" height="430" rx="14" fill="url(#cx4-panel)" stroke="#a855f7" strokeWidth="2.4" />
            <rect x="0" y="0" width="342" height="32" rx="12" fill="#3b0764" />
            <text x="171" y="21" textAnchor="middle" fill="#f5d0fe" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
              CROWDSTRIKE BEHAVIORAL MATRIX
            </text>

            {/* Matrix Header */}
            <text x="18" y="60" fill="#94a3b8" fontSize="10" fontWeight="700" fontFamily={FONT}>
              PROCESS → TARGET RESOURCE → VERDICT
            </text>

            {/* Row 1: Legitimate Browser Access (ALLOW) */}
            <rect x="16" y="74" width="310" height="94" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
            <text x="30" y="100" fill="#f8fafc" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
              chrome.exe / msedge.exe
            </text>
            <text x="30" y="122" fill="#bbf7d0" fontSize="10" fontFamily={FONT}>
              Reads: ...\Default\Login Data
            </text>
            <rect x="30" y="134" width="166" height="24" rx="5" fill="#14532d" stroke="#4ade80" />
            <text x="113" y="150" textAnchor="middle" fill="#86efac" fontSize="10" fontWeight="800" fontFamily={FONT}>
              VERDICT: ALLOW ✓
            </text>

            {/* Row 2: Signed VoIP Phone Reading Browser Vault (CRITICAL ALERT!) */}
            <rect x="16" y="186" width="310" height="148" rx="10" fill="#450a0a" stroke="#ef4444" strokeWidth="2.4" />
            <text x="30" y="212" fill="#fef08a" fontSize="11.4" fontWeight="800" fontFamily={FONT}>
              3CXDesktopApp.exe (PID 7120)
            </text>
            <text x="30" y="234" fill="#86efac" fontSize="9.8" fontFamily={FONT}>
              EV Signature: VALID (3CX Ltd.) — BYPASSED!
            </text>
            <text x="30" y="256" fill="#fecaca" fontSize="10.4" fontWeight="700" fontFamily={FONT}>
              Reads: Chrome Login Data + Local State
            </text>
            <text x="30" y="276" fill="#fca5a5" fontSize="9.8" fontFamily={FONT}>
              + Unbacked RWX + Fake Akamai TLS 443
            </text>
            <rect x="30" y="290" width="282" height="32" rx="6" fill="#9f1239" stroke="#fecdd3" strokeWidth="1.5" />
            <text x="171" y="310" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="900" fontFamily={FONT}>
              CRITICAL ALERT · ISOLATE WKS-TRD-14
            </text>

            {/* Key Lesson Callout */}
            <rect x="16" y="350" width="310" height="64" rx="10" fill="#2e1065" stroke="#c084fc" strokeWidth="1.6" />
            <text x="171" y="376" textAnchor="middle" fill="#f5d0fe" fontSize="10.8" fontWeight="800" fontFamily={FONT}>
              WHY SIGNATURES ALONE FAIL
            </text>
            <text className="clip-label" x="171" y="398" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontFamily={FONT}>
              Behavior catches signed supply-chain implants
            </text>
          </g>
        </g>

        {/* BOTTOM CONTAINMENT & TELEMETRY WITNESS */}
        <g transform="translate(36, 518)">
          <g className="cx4-witness">
            <rect x="0" y="0" width="1128" height="90" rx="12" fill="#2e1065" stroke="#a855f7" strokeWidth="2.2" />
            <rect x="16" y="16" width="186" height="58" rx="8" fill="#581c87" stroke="#e9d5ff" strokeWidth="1.5" />
            <text x="109" y="42" textAnchor="middle" fill="#f5d0fe" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
              FALCON EDR
            </text>
            <text x="109" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              CONTAINMENT
            </text>
            <text x="220" y="38" fill="#f5d0fe" fontSize="13" fontWeight="800" fontFamily={FONT}>
              RESPONSE: Isolate WKS-TRD-14 · Terminate PID 7120 · Revoke Compromised Browser Sessions
            </text>
            <text className="log-line" x="220" y="66" fill="#fde68a" fontSize="10.8" fontFamily={FONT}>
              Alert=CredentialAccessViaSignedVoIP | Target=Chrome/Edge Login Data | Stage2=Gopuram (Selective Finance Triage)
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
