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
    title: 'Prior X_TRADER compromise pivots into the 3CX CI/CD build server',
    story:
      'A compromised tool from an earlier vendor sneaks through the back wall of a cleanroom factory straight onto the main assembly conveyor.',
    technical:
      'Lazarus pivots from a previously trojanized Trading Technologies X_TRADER binary onto 3CX build infrastructure (MITRE T1195.002).',
  },
  {
    id: 1,
    tag: '02',
    title: 'Two unsigned DLL modules are swapped inside the installer package before signing',
    story:
      'Before the quality press stamps the package, an intruder swaps two inner components inside the waiting casing for hollow decoys.',
    technical:
      'Trojanized ffmpeg.dll (unsigned loader) and d3dcompiler_47.dll (encrypted blob carrier) replace clean builds inside v18.12.407.',
  },
  {
    id: 2,
    tag: '03',
    title: '3CX EV Authenticode press seals the tampered installer as genuinely signed',
    story:
      'The heavy gold factory hologram press descends and seals the outer box, making the rigged unit look indistinguishable from factory stock.',
    technical:
      '3CXDesktopApp-18.12.407.msi receives a valid 3CX Ltd EV Authenticode certificate and ships through official auto-update channels.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Sysmon Event ID 7 exposes unsigned ffmpeg.dll inside a signed host binary',
    story:
      'At the customer receiving desk, an inspection beam notices one internal gear lacks the factory gold seal even though the outer casing shines.',
    technical:
      'Sysmon EID 7 logs ImageLoaded=ffmpeg.dll (Signed=false) inside signed 3CXDesktopApp.exe (PID 7120) on WKS-TRD-14.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'CI/CD SWAP', transform: 'scale(1.25) translate(105px, -25px)' },
  { id: 'EV SIGNING', transform: 'scale(1.28) translate(-95px, -30px)' },
  { id: 'SYSMON 7', transform: 'scale(1.26) translate(-30px, -110px)' },
];

export function ThreeCxStep1BuildSignClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.cx1-w1, .cx1-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.cx1-arm'), { y: -38 });
    tl.set(q('.cx1-swap'), { opacity: 0.28 });
    tl.set(q('.cx1-press'), { y: -34 });
    tl.set(q('.cx1-seal'), { opacity: 0, scale: 0.72, transformOrigin: '140px 56px' });
    tl.set(q('.cx1-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.cx1-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.cx1-arm'), { y: 0, duration: 0.6, ease: 'power2.inOut' }, 'b1');
    tl.to(q('.cx1-swap'), { opacity: 1, duration: clipPace.teach, ease: 'power2.out' }, 'b1+=0.15');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.cx1-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2');
    tl.to(q('.cx1-press'), { y: 0, duration: 0.6, ease: 'bounce.out' }, 'b2+=0.25');
    tl.to(q('.cx1-seal'), { opacity: 1, scale: 1, duration: clipPace.teach, ease: 'back.out(1.6)' }, 'b2+=0.55');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.cx1-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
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
        aria-label="X_TRADER pivot tampers with 3CX CI/CD build swapping ffmpeg.dll and d3dcompiler_47.dll prior to genuine EV Authenticode signing, caught by Sysmon Event ID 7"
      >
        <defs>
          <linearGradient id="cx1-steel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="cx1-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#eab308" />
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
          CASCADING SUPPLY CHAIN · CI/CD BUILD TAMPER · VALID EV AUTHENTICODE SIGNING
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          X_TRADER → 3CXDesktopApp v18.12.407
        </text>

        {/* Left Bay: Upstream X_TRADER Compromise */}
        <rect x="38" y="102" width="268" height="368" rx="16" fill="url(#cx1-steel)" stroke="#f59e0b" strokeWidth="2.4" />
        <rect x="54" y="114" width="236" height="34" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
        <text x="172" y="136" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
          UPSTREAM PIVOT · UNC4736
        </text>
        <rect x="56" y="172" width="232" height="122" rx="10" fill="#090f1a" stroke="#f59e0b" strokeWidth="1.8" />
        <text x="172" y="204" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="700" fontFamily={FONT}>
          X_TRADER Binary
        </text>
        <text x="172" y="230" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontFamily={FONT}>
          Trading Technologies Breach
        </text>
        <text x="172" y="256" textAnchor="middle" fill="#fca5a5" fontSize="10.2" fontFamily={FONT}>
          Developer Host → Build VPN
        </text>
        <text x="172" y="278" textAnchor="middle" fill="#94a3b8" fontSize="9.8" fontFamily={FONT}>
          Supply-Chain-of-Supply-Chains
        </text>
        <rect x="56" y="314" width="232" height="136" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="1.6" />
        <text x="172" y="346" textAnchor="middle" fill="#cbd5e1" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          BUILD PIPELINE ENTRY
        </text>
        <text x="172" y="374" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          Reaches Windows Electron
        </text>
        <text x="172" y="398" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          staging directory prior to
        </text>
        <text x="172" y="422" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
          EV Authenticode release sign
        </text>

        {/* Connector Tube 1 */}
        <line x1="308" y1="226" x2="366" y2="226" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="cx1-w1" x1="310" y1="226" x2="364" y2="226" stroke="#f59e0b" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: Cleanroom Robotic Arm Swapping 2 DLLs */}
        <rect x="368" y="102" width="404" height="368" rx="16" fill="url(#cx1-steel)" stroke="#38bdf8" strokeWidth="2.4" />
        <rect x="384" y="114" width="372" height="34" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="570" y="136" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700" fontFamily={FONT}>
          3CX CI/CD STAGING · PRE-SIGNING SWAP
        </text>

        {/* Robotic Sabotage Arm Descending */}
        <g transform="translate(534, 154)">
          <g className="cx1-arm">
            <rect x="28" y="0" width="16" height="38" rx="4" fill="#475569" stroke="#94a3b8" />
            <rect x="4" y="34" width="64" height="16" rx="5" fill="url(#cx1-crimson)" stroke="#fecdd3" strokeWidth="1.4" />
          </g>
        </g>

        <g transform="translate(392, 212)">
          <g className="cx1-swap">
            <rect x="0" y="0" width="356" height="104" rx="10" fill="#450a0a" stroke="#ef4444" strokeWidth="2" />
            <text x="178" y="28" textAnchor="middle" fill="#fecaca" fontSize="12.5" fontWeight="700" fontFamily={FONT}>
              ffmpeg.dll  [UNSIGNED SIDELOAD PROXY]
            </text>
            <text x="178" y="54" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontFamily={FONT}>
              Swapped inside Electron app-18.12.407/
            </text>
            <text x="178" y="80" textAnchor="middle" fill="#fca5a5" fontSize="10" fontFamily={FONT}>
              Triggers DllMain RC4 decryption on launch
            </text>

            <rect x="0" y="122" width="356" height="114" rx="10" fill="#451a03" stroke="#f59e0b" strokeWidth="2" />
            <text x="178" y="152" textAnchor="middle" fill="#fef08a" fontSize="12.5" fontWeight="700" fontFamily={FONT}>
              d3dcompiler_47.dll  [4.4 MB CARRIER]
            </text>
            <text x="178" y="178" textAnchor="middle" fill="#fcd34d" fontSize="10.5" fontFamily={FONT}>
              + 0xFEEDFACE Marker + 312 KB RC4 Blob
            </text>
            <text x="178" y="204" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              Appended cleanly past authentic PE sections
            </text>
          </g>
        </g>

        {/* Connector Tube 2 */}
        <line x1="774" y1="226" x2="832" y2="226" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="cx1-w2" x1="776" y1="226" x2="830" y2="226" stroke="#eab308" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Official Gold Hologram EV Signing Press */}
        <rect x="834" y="102" width="328" height="368" rx="16" fill="url(#cx1-steel)" stroke="#eab308" strokeWidth="2.4" />
        <g transform="translate(856, 120)">
          <g className="cx1-press">
            <rect x="0" y="0" width="284" height="86" rx="10" fill="url(#cx1-gold)" stroke="#fef9c3" strokeWidth="2" />
            <rect x="10" y="10" width="264" height="66" rx="6" fill="#451a03" />
            <text x="142" y="36" textAnchor="middle" fill="#fef3c7" fontSize="12.5" fontWeight="800" fontFamily={FONT}>
              3CX EV AUTHENTICODE PRESS
            </text>
            <text x="142" y="58" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
              Genuine DigiCert EV Certificate
            </text>
          </g>
        </g>

        <g transform="translate(856, 224)">
          <g className="cx1-seal">
            <rect x="0" y="0" width="284" height="128" rx="12" fill="#052e16" stroke="#22c55e" strokeWidth="2.2" />
            <circle cx="44" cy="48" r="24" fill="url(#cx1-emerald)" stroke="#d1fae5" strokeWidth="2" />
            <text x="44" y="53" textAnchor="middle" fill="#052e16" fontSize="13" fontWeight="800" fontFamily={FONT}>
              EV
            </text>
            <text x="174" y="38" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              SIGNED = TRUE (3CX LTD)
            </text>
            <text x="174" y="60" textAnchor="middle" fill="#f8fafc" fontSize="10.2" fontFamily={FONT}>
              3CXDesktopApp-18.12.407.msi
            </text>
            <text x="142" y="94" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
              Shipped via Official CDN Auto-Update
            </text>
            <text x="142" y="114" textAnchor="middle" fill="#fca5a5" fontSize="10" fontFamily={FONT}>
              Outer MSI valid · Inner ffmpeg unsigned
            </text>
          </g>
        </g>

        <rect x="856" y="370" width="284" height="80" rx="10" fill="#0f172a" stroke="#64748b" />
        <text x="998" y="400" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700" fontFamily={FONT}>
          ENDPOINT DEPLOYMENT
        </text>
        <text x="998" y="426" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          WKS-TRD-14 (10.10.8.41) · PID 7120
        </text>

        {/* Bottom Sysmon EID 7 Bar */}
        <g transform="translate(88, 506)">
          <g className="cx1-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#2e1065" stroke="#a855f7" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#581c87" stroke="#e9d5ff" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#f5d0fe" fontSize="12" fontWeight="700" fontFamily={FONT}>
              SYSMON EID 7
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              IMAGE LOAD
            </text>
            <text x="194" y="40" fill="#f5d0fe" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              SYSMON EID 7 WITNESS: Signed 3CXDesktopApp.exe Loads Unsigned ffmpeg.dll
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Outer MSI passes Authenticode verification, but child DLL signature mismatch exposes the supply-chain swap
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
