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
    title: 'SUNSPOT watches the build server process list every second for msbuild.exe',
    story: 'A silent saboteur hides beside the printing press conveyor waiting for the Orion blueprint run.',
    technical: 'SUNSPOT registers as a persistent Windows service polling CreateToolhelp32Snapshot for msbuild.exe.',
  },
  {
    id: 1,
    tag: '02',
    title: 'During compilation, SUNSPOT swaps InventoryManager.cs on disk for 400 milliseconds',
    story: 'While the press rollers spin, the saboteur slides a counterfeit copper plate onto the cylinder.',
    technical: 'Original source is backed up as .bk, overwritten with AES-decrypted SUNBURST C#, then restored after csc.exe reads it.',
  },
  {
    id: 2,
    tag: '03',
    title: 'MSBuild compiles the trojanized C# directly into SolarWinds.Orion.Core.BusinessLayer.dll',
    story: 'The press stamps the hidden backdoor straight into the master bronze plate without tripping a single build error.',
    technical: 'Because injection happens pre-compile, Git repositories and static PR reviews show zero malicious commits.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Reproducible builds and file-integrity monitoring on build agents expose the swap',
    story: 'Comparing the finished plate against a clean vault master reveals extra engraved gears.',
    technical: 'Verify build artifacts via SLSA provenance, hermetic ephemeral runners, and Sysmon EID 11 on CI workspaces.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'SUNSPOT', transform: 'scale(1.24) translate(105px, -20px)' },
  { id: 'MSBUILD', transform: 'scale(1.26) translate(-10px, -20px)' },
  { id: 'SLSA AUDIT', transform: 'scale(1.24) translate(-40px, -110px)' },
];

export function SunburstStep1SunspotClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.sunb1-radar'), { rotation: 0, transformOrigin: '60px 60px' });
    tl.set(q('.sunb1-w1, .sunb1-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.sunb1-clean-src'), { y: 0, opacity: 1 });
    tl.set(q('.sunb1-evil-src'), { y: -36, opacity: 0 });
    tl.set(q('.sunb1-right'), { opacity: 0.28 });
    tl.set(q('.sunb1-dll-badge'), { scale: 0.85, opacity: 0, transformOrigin: '108px 42px' });
    tl.set(q('.sunb1-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.sunb1-radar'), { rotation: 360, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to(q('.sunb1-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.sunb1-clean-src'), { y: 42, opacity: 0.25, duration: clipPace.teach * 0.6, ease: 'power2.inOut' }, 'b1');
    tl.to(q('.sunb1-evil-src'), { y: 0, opacity: 1, duration: clipPace.teach * 0.7, ease: 'back.out(1.4)' }, 'b1+=0.2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.sunb1-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2');
    tl.to(q('.sunb1-right'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b2+=0.15');
    tl.to(q('.sunb1-dll-badge'), { scale: 1, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.5)' }, 'b2+=0.3');
    tl.to(q('.sunb1-clean-src'), { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b2+=0.5');
    tl.to(q('.sunb1-evil-src'), { opacity: 0.2, duration: 0.45, ease: 'power2.out' }, 'b2+=0.5');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.sunb1-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-sunburst-step1"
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
        aria-label="SUNSPOT build-time source swap injecting SUNBURST into SolarWinds Orion MSBuild pipeline"
      >
        <defs>
          <linearGradient id="sunb1-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="sunb1-amber" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
          <linearGradient id="sunb1-crimson" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#be123c" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="sunb1" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          SOLARWINDS ORION BUILD SERVER · SUNSPOT TRANSIENT SOURCE SWAP
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          BUILD-AGENT-01 · MSBUILD.EXE
        </text>

        {/* Left Bay: SUNSPOT Process Watcher */}
        <rect x="38" y="102" width="292" height="368" rx="16" fill="url(#sunb1-slate)" stroke="#f59e0b" strokeWidth="2.4" />
        <rect x="54" y="114" width="260" height="34" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
        <text x="184" y="136" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
          SUNSPOT WATCHER DAEMON
        </text>

        <g transform="translate(124, 168)">
          <circle cx="60" cy="60" r="54" fill="#090f1a" stroke="#f59e0b" strokeWidth="2.2" />
          <circle cx="60" cy="60" r="34" fill="none" stroke="#334155" strokeWidth="1.4" strokeDasharray="4 4" />
          <g className="sunb1-radar">
            <line x1="60" y1="60" x2="60" y2="10" stroke="#fb7185" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="60" cy="14" r="5" fill="#fb7185" />
          </g>
          <circle cx="60" cy="60" r="6" fill="#fde68a" />
        </g>

        <rect x="56" y="298" width="256" height="76" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="1.6" />
        <text x="184" y="324" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700" fontFamily={FONT}>
          POLL INTERVAL: 1000 MS
        </text>
        <text x="184" y="346" textAnchor="middle" fill="#94a3b8" fontSize="10.2" fontFamily={FONT}>
          Wait for msbuild.exe + Orion args
        </text>
        <text x="184" y="364" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
          AES-128-CBC payload in memory
        </text>

        <rect x="56" y="388" width="256" height="62" rx="8" fill="#1e293b" stroke="#64748b" />
        <text x="184" y="414" textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
          GIT REPO REMAINS 100% CLEAN
        </text>
        <text x="184" y="434" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          Restores .bk file right after compile
        </text>

        {/* Connector 1 */}
        <line x1="332" y1="228" x2="396" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="sunb1-w1" x1="334" y1="228" x2="394" y2="228" stroke="#f59e0b" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: Transient Disk Source Swap Chamber */}
        <rect x="398" y="102" width="388" height="368" rx="16" fill="url(#sunb1-slate)" stroke="#f43f5e" strokeWidth="2.4" />
        <rect x="414" y="114" width="356" height="34" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
        <text x="592" y="136" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily={FONT}>
          WORKSPACE SWAP · INVENTORYMANAGER.CS
        </text>

        <rect x="420" y="168" width="344" height="172" rx="10" fill="#090f1a" stroke="#475569" strokeWidth="1.8" />
        <g transform="translate(442, 184)">
          <g className="sunb1-clean-src">
            <rect x="0" y="0" width="300" height="62" rx="8" fill="#052e16" stroke="#22c55e" strokeWidth="2" />
            <text x="150" y="26" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              InventoryManager.cs (CLEAN GIT)
            </text>
            <text x="150" y="48" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              Copied aside to InventoryManager.bk
            </text>
          </g>
        </g>

        <g transform="translate(442, 258)">
          <g className="sunb1-evil-src">
            <rect x="0" y="0" width="300" height="66" rx="8" fill="url(#sunb1-crimson)" stroke="#fecdd3" strokeWidth="2" />
            <rect x="8" y="8" width="284" height="50" rx="5" fill="#450a0a" />
            <text x="150" y="29" textAnchor="middle" fill="#fef08a" fontSize="11" fontWeight="700" fontFamily={FONT}>
              + OrionImprovementBusinessLayer.Initialize()
            </text>
            <text x="150" y="48" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
              Injected for 400 ms before csc.exe parse
            </text>
          </g>
        </g>

        <rect x="420" y="358" width="344" height="92" rx="10" fill="#180710" stroke="#e11d48" strokeWidth="1.6" />
        <text x="592" y="384" textAnchor="middle" fill="#fda4af" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          ZERO BUILD WARNINGS · ZERO DIFF AFTER RUN
        </text>
        <text x="592" y="408" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
          Mutex lock guards race window; original .cs restored
        </text>
        <text x="592" y="430" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
          Source control history stays completely untainted
        </text>

        {/* Connector 2 */}
        <line x1="788" y1="228" x2="852" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="sunb1-w2" x1="790" y1="228" x2="850" y2="228" stroke="#38bdf8" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Compiled Backdoored DLL */}
        <g transform="translate(854, 102)">
          <g className="sunb1-right">
            <rect x="0" y="0" width="308" height="368" rx="16" fill="url(#sunb1-slate)" stroke="#38bdf8" strokeWidth="2.4" />
            <rect x="16" y="12" width="276" height="34" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="154" y="34" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700" fontFamily={FONT}>
              MSBUILD ARTIFACT OUTPUT
            </text>

            <rect x="24" y="64" width="260" height="148" rx="10" fill="#051322" stroke="url(#sunb1-amber)" strokeWidth="2.8" />
            <text x="154" y="90" textAnchor="middle" fill="#bae6fd" fontSize="11" fontWeight="700" fontFamily={FONT}>
              COMPILED .NET MSIL ASSEMBLY
            </text>

            <g transform="translate(46, 108)">
              <g className="sunb1-dll-badge">
                <rect x="0" y="0" width="216" height="84" rx="8" fill="url(#sunb1-amber)" stroke="#fef3c7" strokeWidth="2" />
                <rect x="10" y="10" width="196" height="64" rx="5" fill="#1c1917" />
                <text x="108" y="34" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="800" fontFamily={FONT}>
                  Core.BusinessLayer.dll
                </text>
                <text x="108" y="56" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
                  SUNBURST backdoor embedded
                </text>
              </g>
            </g>

            <rect x="24" y="232" width="260" height="118" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
            <text x="154" y="260" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              SLSA PROVENANCE CHECK
            </text>
            <text x="154" y="286" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontFamily={FONT}>
              Rebuild from Git ≠ Shipped DLL
            </text>
            <text x="154" y="310" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              Ephemeral runners defeat persistence
            </text>
            <text x="154" y="332" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              Monitor csc.exe file-write races
            </text>
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="sunb1-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              BUILD HIJACK
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              T1195.002
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              DEFENSE: Ephemeral hermetic CI builders + reproducible binary diffing catch build-time swaps
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Sysmon EID 11 alerts when a non-compiler service rewrites .cs files milliseconds before csc.exe reads them
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
