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
    title: 'Cascading X_TRADER compromise pivots into the 3CX Windows CI/CD build server',
    story:
      'A compromised tool from an earlier vendor sneaks through an upstream duct straight onto the 3CX factory assembly conveyor before signing.',
    technical:
      'Lazarus (UNC4736) pivots from a trojanized Trading Technologies X_TRADER binary onto 3CX Windows build infrastructure (MITRE T1195.002).',
  },
  {
    id: 1,
    tag: '02',
    title: 'Clean ffmpeg.dll and d3dcompiler_47.dll are swapped for trojanized builds pre-signing',
    story:
      'While the phone casing sits open on the belt, an overhead arm pulls out two clean parts and drops in a rigged brass gear and an oversized prism.',
    technical:
      'Unsigned ffmpeg.dll (hijacked av_buffer_create export) and 4.4 MB d3dcompiler_47.dll (+0xFEEDFACE overlay) replace clean staging DLLs.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Genuine 3CX EV Authenticode press signs the outer installer while inner ffmpeg.dll stays unsigned',
    story:
      'The official gold factory press stamps a 100% real hologram onto the outer box—passing routine signature checks while hiding the unsealed inner gear.',
    technical:
      '3CXDesktopApp-18.12.407.msi receives a valid 3CX Ltd. EV Authenticode signature and ships via official auto-update to WKS-TRD-14.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Sysmon Event ID 11 & Event ID 7 expose unsigned ffmpeg.dll inside signed 3CXDesktopApp.exe',
    story:
      'Inspecting the internal parts instead of trusting the outer hologram immediately catches the unsealed gear spinning inside a validly stamped phone.',
    technical:
      'Sysmon EID 11 logs DLL creation in app-18.12.407\\ and EID 7 alerts on ImageLoaded=ffmpeg.dll (Signed=false) inside signed PID 7120.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'DLL SWAP', transform: 'scale(1.26) translate(75px, -18px)' },
  { id: 'EV PRESS', transform: 'scale(1.28) translate(-115px, -22px)' },
  { id: 'SYSMON 11/7', transform: 'scale(1.24) translate(0px, -110px)' },
];

export function ThreeCxStep1BuildSignClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.cx1-duct-flow'), { strokeDasharray: 260, strokeDashoffset: 260 });
    tl.set(q('.cx1-belt-flow'), { strokeDasharray: 260, strokeDashoffset: 260 });
    tl.set(q('.cx1-arm'), { y: -44 });
    tl.set(q('.cx1-old-dlls'), { opacity: 1, y: 0 });
    tl.set(q('.cx1-bad-dlls'), { opacity: 0.12, y: -24 });
    tl.set(q('.cx1-press'), { y: -46 });
    tl.set(q('.cx1-ev-envelope'), { opacity: 0.14, scale: 0.92, transformOrigin: '170px 115px' });
    tl.set(q('.cx1-unsigned-alert'), { opacity: 0.25 });
    tl.set(q('.cx1-audit-strip'), { opacity: 0.28, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.cx1-duct-flow'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.cx1-arm'), { y: 0, duration: 0.65, ease: 'power2.inOut' }, 'b1');
    tl.to(q('.cx1-old-dlls'), { opacity: 0.18, y: -26, duration: 0.85, ease: 'power2.in' }, 'b1+=0.2');
    tl.to(q('.cx1-bad-dlls'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'back.out(1.4)' }, 'b1+=0.35');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.cx1-belt-flow'), { strokeDashoffset: 0, duration: 0.8, ease: 'none' }, 'b2');
    tl.to(q('.cx1-press'), { y: 0, duration: 0.55, ease: 'bounce.out' }, 'b2+=0.25');
    tl.to(q('.cx1-ev-envelope'), { opacity: 1, scale: 1, duration: clipPace.teach, ease: 'power2.out' }, 'b2+=0.55');
    tl.to(q('.cx1-unsigned-alert'), { opacity: 1, duration: 0.6, ease: 'power2.out' }, 'b2+=0.9');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.cx1-audit-strip'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-threecx-step1"
      stageLabel="STEP #1"
      mitreId="T1195.002"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="X_TRADER cascading breach pivots into 3CX CI/CD build staging, swaps unsigned ffmpeg.dll and oversized d3dcompiler_47.dll prior to genuine EV Authenticode signing, detected by Sysmon EID 11 and EID 7"
      >
        <defs>
          <linearGradient id="cx1-panel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#172336" />
            <stop offset="100%" stopColor="#09101c" />
          </linearGradient>
          <linearGradient id="cx1-belt" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="50%" stopColor="#334155" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <linearGradient id="cx1-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="55%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#854d0e" />
          </linearGradient>
          <linearGradient id="cx1-crimson" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#be123c" />
          </linearGradient>
          <linearGradient id="cx1-emerald" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6ee7b7" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="cx1" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          CI/CD CLEANROOM CONVEYOR · PRE-SIGNING DLL SWAP · VALID EV AUTHENTICODE ENVELOPE
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          UNC4736 · 3CXDesktopApp v18.12.407
        </text>

        {/* TOP-LEFT UPSTREAM BREACH DUCT (X_TRADER -> 3CX CI/CD) */}
        <g transform="translate(36, 58)">
          <rect x="0" y="0" width="236" height="122" rx="12" fill="url(#cx1-panel)" stroke="#f59e0b" strokeWidth="2.2" />
          <rect x="0" y="0" width="236" height="28" rx="10" fill="#451a03" />
          <text x="118" y="19" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="800" fontFamily={FONT}>
            UPSTREAM BREACH · X_TRADER
          </text>
          <text x="118" y="54" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700" fontFamily={FONT}>
            Trading Technologies MSI
          </text>
          <text className="clip-label" x="118" y="78" textAnchor="middle" fill="#fca5a5" fontSize="10.2" fontFamily={FONT}>
            Employee Host → Build VPN
          </text>
          <text className="clip-label" x="118" y="102" textAnchor="middle" fill="#94a3b8" fontSize="9.8" fontFamily={FONT}>
            Cascading Supply-Chain Pivot
          </text>
        </g>

        {/* Overhead Sabotage Duct Pipe connecting X_TRADER into CI/CD Staging Gantry */}
        <path
          d="M 272 118 L 474 118 L 474 156"
          fill="none"
          stroke="#334155"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="cx1-duct-flow"
          d="M 272 118 L 474 118 L 474 156"
          fill="none"
          stroke="#f43f5e"
          strokeWidth="4.5"
          strokeDasharray="10 6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* FULL-WIDTH HORIZONTAL ASSEMBLY CONVEYOR DECK */}
        <g transform="translate(36, 444)">
          <rect x="0" y="0" width="1128" height="36" rx="18" fill="url(#cx1-belt)" stroke="#64748b" strokeWidth="2" />
          {[24, 58, 1070, 1104].map((cx) => (
            <circle key={cx} cx={cx} cy="18" r="9" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
          ))}
          <rect x="96" y="6" width="936" height="24" rx="12" fill="#09101c" stroke="#334155" strokeWidth="1.2" />
          <text x="564" y="22" textAnchor="middle" fill="#cbd5e1" fontSize="10.5" fontWeight="700" fontFamily={FONT} letterSpacing="0.14em">
            WINDOWS ELECTRON RELEASE PIPELINE · %BUILD%\3CXDesktopApp\app-18.12.407\
          </text>
        </g>

        {/* LEFT-CENTER: OPEN PRE-SIGNING BUILD CRATE + OVERHEAD SABOTAGE ARM */}
        <g transform="translate(296, 152)">
          {/* Robotic Sabotage Gantry Arm */}
          <g className="cx1-arm">
            <rect x="164" y="0" width="28" height="44" rx="4" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
            <rect x="132" y="40" width="92" height="18" rx="5" fill="url(#cx1-crimson)" stroke="#fecdd3" strokeWidth="1.5" />
            <rect x="142" y="58" width="10" height="16" rx="2" fill="#cbd5e1" />
            <rect x="204" y="58" width="10" height="16" rx="2" fill="#cbd5e1" />
          </g>
        </g>

        {/* Staging Package Crate Sitting Directly on Conveyor */}
        <g transform="translate(262, 222)">
          <rect x="0" y="0" width="424" height="218" rx="14" fill="url(#cx1-panel)" stroke="#38bdf8" strokeWidth="2.2" />
          <rect x="0" y="0" width="424" height="30" rx="12" fill="#082f49" />
          <text x="212" y="20" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
            STAGING PACKAGE · UNSEALED BUILD WORKSPACE
          </text>

          {/* Clean Stock DLLs Ejected Upward */}
          <g className="cx1-old-dlls">
            <rect x="18" y="42" width="186" height="40" rx="6" fill="#052e16" stroke="#22c55e" strokeDasharray="4 3" />
            <text x="111" y="66" textAnchor="middle" fill="#86efac" fontSize="10.2" fontFamily={FONT}>
              Stock ffmpeg.dll [REPLACED]
            </text>
            <rect x="220" y="42" width="186" height="40" rx="6" fill="#052e16" stroke="#22c55e" strokeDasharray="4 3" />
            <text x="313" y="66" textAnchor="middle" fill="#86efac" fontSize="10.2" fontFamily={FONT}>
              Stock d3dcompiler [REPLACED]
            </text>
          </g>

          {/* Trojanized Swapped DLLs Dropping Into Crate */}
          <g className="cx1-bad-dlls">
            <rect x="18" y="92" width="186" height="110" rx="9" fill="#450a0a" stroke="#ef4444" strokeWidth="2" />
            <text x="111" y="116" textAnchor="middle" fill="#fecaca" fontSize="12" fontWeight="800" fontFamily={FONT}>
              ffmpeg.dll
            </text>
            <text x="111" y="138" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700" fontFamily={FONT}>
              Signed = FALSE
            </text>
            <text className="clip-label" x="111" y="160" textAnchor="middle" fill="#fca5a5" fontSize="9.8" fontFamily={FONT}>
              Hijacked Export:
            </text>
            <text x="111" y="182" textAnchor="middle" fill="#ffffff" fontSize="10.4" fontWeight="700" fontFamily={FONT}>
              av_buffer_create
            </text>

            <rect x="220" y="92" width="186" height="110" rx="9" fill="#451a03" stroke="#f59e0b" strokeWidth="2" />
            <text x="313" y="116" textAnchor="middle" fill="#fef08a" fontSize="12" fontWeight="800" fontFamily={FONT}>
              d3dcompiler_47.dll
            </text>
            <text x="313" y="138" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700" fontFamily={FONT}>
              4.4 MB Oversized Blob
            </text>
            <text className="clip-label" x="313" y="160" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontFamily={FONT}>
              Appended Magic Marker:
            </text>
            <text x="313" y="182" textAnchor="middle" fill="#ffffff" fontSize="10.4" fontWeight="700" fontFamily={FONT}>
              0xFEEDFACE + 312KB RC4
            </text>
          </g>
        </g>

        {/* Conveyor Transfer Beam from Staging Crate to EV Signing Press */}
        <line x1="688" y1="336" x2="778" y2="336" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line
          className="cx1-belt-flow"
          x1="690"
          y1="336"
          x2="776"
          y2="336"
          stroke="#eab308"
          strokeWidth="4.5"
          strokeDasharray="10 6"
        />

        {/* RIGHT: HYDRAULIC DIGICERT EV AUTHENTICODE PRESS + SIGNED OUTER ENVELOPE (WITH CUTAWAY X-RAY!) */}
        <g transform="translate(808, 66)">
          <g className="cx1-press">
            {/* Press hydraulic cylinder + brass stamping die */}
            <rect x="132" y="0" width="60" height="34" rx="4" fill="#475569" stroke="#cbd5e1" strokeWidth="1.5" />
            <rect x="16" y="30" width="292" height="72" rx="10" fill="url(#cx1-gold)" stroke="#fef9c3" strokeWidth="2.2" />
            <rect x="26" y="40" width="272" height="52" rx="6" fill="#451a03" />
            <text x="162" y="62" textAnchor="middle" fill="#fef3c7" fontSize="12.5" fontWeight="800" fontFamily={FONT}>
              3CX EV AUTHENTICODE PRESS
            </text>
            <text x="162" y="81" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              DigiCert EV Cert · Signs Outer Binary Only
            </text>
          </g>
        </g>

        {/* Signed Release Artifact with Cutaway Interior Revealing Unsigned Inner DLL */}
        <g transform="translate(780, 198)">
          <g className="cx1-ev-envelope">
            <rect x="0" y="0" width="382" height="242" rx="14" fill="#052e16" stroke="#22c55e" strokeWidth="2.8" />
            {/* Gold-Emerald Hologram Seal Emblem */}
            <circle cx="48" cy="48" r="28" fill="url(#cx1-emerald)" stroke="#fef08a" strokeWidth="3" />
            <text x="48" y="46" textAnchor="middle" fill="#052e16" fontSize="12" fontWeight="900" fontFamily={FONT}>
              EV
            </text>
            <text x="48" y="60" textAnchor="middle" fill="#052e16" fontSize="8.5" fontWeight="800" fontFamily={FONT}>
              VALID
            </text>

            <text x="90" y="38" fill="#86efac" fontSize="12.5" fontWeight="800" fontFamily={FONT}>
              3CXDesktopApp-18.12.407.msi
            </text>
            <text x="90" y="58" fill="#f8fafc" fontSize="10" fontFamily={FONT}>
              Outer Authenticode: SIGNED = TRUE (3CX Ltd.)
            </text>
            <text className="clip-label" x="90" y="76" fill="#bbf7d0" fontSize="9.4" fontFamily={FONT}>
              Official CDN → WKS-TRD-14 (10.10.8.41)
            </text>

            {/* Cutaway X-Ray Window Inside Validly Signed Package */}
            <g className="cutaway-guts">
              <rect x="18" y="96" width="346" height="128" rx="10" fill="#09101c" stroke="#f43f5e" strokeWidth="2" strokeDasharray="6 4" />
              <text x="34" y="118" fill="#fda4af" fontSize="10.5" fontWeight="800" fontFamily={FONT}>
                CUTAWAY X-RAY · INSIDE SIGNED INSTALLER
              </text>
              <g className="cx1-unsigned-alert">
                <rect x="32" y="130" width="318" height="36" rx="6" fill="#450a0a" stroke="#ef4444" strokeWidth="1.5" />
                <text x="44" y="152" fill="#fecaca" fontSize="10.4" fontWeight="700" fontFamily={FONT}>
                  ffmpeg.dll
                </text>
                <text x="338" y="152" textAnchor="end" fill="#fca5a5" fontSize="9.8" fontWeight="800" fontFamily={FONT}>
                  [SIGNED = FALSE · UNSEALED]
                </text>
                <rect x="32" y="174" width="318" height="36" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.5" />
                <text x="44" y="196" fill="#fef08a" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
                  d3dcompiler_47.dll
                </text>
                <text x="338" y="196" textAnchor="end" fill="#fcd34d" fontSize="9.6" fontWeight="800" fontFamily={FONT}>
                  [0xFEEDFACE · 4.4 MB]
                </text>
              </g>
            </g>
          </g>
        </g>

        {/* Left-Bottom Endpoint Target Card */}
        <g transform="translate(36, 222)">
          <rect x="0" y="0" width="204" height="218" rx="12" fill="url(#cx1-panel)" stroke="#475569" strokeWidth="1.8" />
          <text x="102" y="30" textAnchor="middle" fill="#cbd5e1" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
            ENDPOINT INSTALL
          </text>
          <line x1="18" y1="44" x2="186" y2="44" stroke="#334155" />
          <text x="18" y="72" fill="#7dd3fc" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
            Host: WKS-TRD-14
          </text>
          <text x="18" y="96" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
            IP: 10.10.8.41
          </text>
          <text x="18" y="120" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
            User: CORP\d.chen
          </text>
          <text x="18" y="144" fill="#86efac" fontSize="10" fontWeight="700" fontFamily={FONT}>
            OS Gate: EV PASS
          </text>
          <text x="18" y="174" fill="#fca5a5" fontSize="9.8" fontFamily={FONT}>
            userinit (1480) →
          </text>
          <text x="18" y="194" fill="#fca5a5" fontSize="9.8" fontFamily={FONT}>
            explorer → 3CX (7120)
          </text>
        </g>

        {/* BOTTOM DUAL-DETECTION STRIP: SYSMON EID 11 + EID 7 */}
        <g transform="translate(36, 502)">
          <g className="cx1-audit-strip">
            <rect x="0" y="0" width="1128" height="106" rx="12" fill="#2e1065" stroke="#a855f7" strokeWidth="2.2" />
            <rect x="16" y="16" width="170" height="74" rx="8" fill="#581c87" stroke="#e9d5ff" strokeWidth="1.6" />
            <text x="101" y="42" textAnchor="middle" fill="#f5d0fe" fontSize="12" fontWeight="800" fontFamily={FONT}>
              SYSMON EID 11
            </text>
            <text x="101" y="64" textAnchor="middle" fill="#fde68a" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
              + EID 7 ALERT
            </text>
            <text x="206" y="34" fill="#f5d0fe" fontSize="13.2" fontWeight="800" fontFamily={FONT}>
              DEFENDER CATCH: Signed 3CXDesktopApp.exe (PID 7120) Loads Unsigned ffmpeg.dll
            </text>
            <text className="log-line" x="206" y="58" fill="#fde68a" fontSize="10.8" fontFamily={FONT}>
              EID 11 FileCreate: %LOCALAPPDATA%\Programs\3CXDesktopApp\app-18.12.407\ffmpeg.dll + d3dcompiler_47.dll
            </text>
            <text className="log-line" x="206" y="82" fill="#fca5a5" fontSize="10.8" fontFamily={FONT}>
              EID 7 ImageLoad: Image=3CXDesktopApp.exe (Signed=true) | ImageLoaded=ffmpeg.dll (Signed=false)
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
