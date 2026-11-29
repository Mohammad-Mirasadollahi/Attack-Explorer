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
    title: 'SUNSPOT (taskhostsvc.exe PID 3912) polls BLD-ORION-02 every 1s for MsBuild.exe',
    story: 'Hidden beside the humming foundry conveyor, the factory ghost watches every second for the master blueprint press to spin up.',
    technical: 'SUNSPOT calls CreateToolhelp32Snapshot() on BLD-ORION-02, reading MsBuild.exe memory to detect Orion Core builds.',
  },
  {
    id: 1,
    tag: '02',
    title: 'After MD5 check, ReplaceFileW swaps InventoryManager.cs on disk for 4.2 seconds',
    story: 'The ghost lifts the genuine brass plate aside and slides in a rigged plate hiding one secret crimson gear mid-press.',
    technical: 'Verifying MD5 prevents compile errors; D:\\Builds\\OrionCore\\InventoryManager.cs carries OrionImprovementBusinessLayer.Initialize().',
  },
  {
    id: 2,
    tag: '03',
    title: 'MsBuild compiles the trojanized DLL while SUNSPOT restores the clean .cs with zero Git diff',
    story: 'Four seconds later, the untouched original plate sits right back on the rack while the compiled plate rolls out carrying the gear.',
    technical: 'Compiled SolarWinds.Orion.Core.BusinessLayer.dll embeds SUNBURST while GitDiff=NONE leaves PR reviews completely blind.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Sysmon Event ID 11 file monitoring & SLSA Level 3 hermetic builds catch transient swaps',
    story: 'Watching who touches plates during the press run and checking finished plates against a clean vault master stops the ghost.',
    technical: 'Sigma alerts on Sysmon EID 11 .cs writes by non-VCS processes (not git.exe/devenv.exe/msbuild.exe) plus SLSA-3 build hashing.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'POLLING', transform: 'scale(1.22) translate(95px, 28px)' },
  { id: '4.2S SWAP', transform: 'scale(1.24) translate(-10px, -48px)' },
  { id: 'SYSMON 11', transform: 'scale(1.22) translate(-35px, -115px)' },
];

export function SunburstStep1SunspotClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.sunb1-poll-needle'), { rotation: 0, transformOrigin: '50% 50%' });
    tl.set(q('.sunb1-pipe-1, .sunb1-pipe-2, .sunb1-pipe-3'), {
      strokeDasharray: 180,
      strokeDashoffset: 180,
    });
    tl.set(q('.sunb1-clean-plate'), { y: 0, opacity: 1 });
    tl.set(q('.sunb1-rigged-plate'), { y: -32, opacity: 0 });
    tl.set(q('.sunb1-crimson-gear'), { rotation: 0, transformOrigin: '50% 50%' });
    tl.set(q('.sunb1-swap-cursor'), { x: 0 });
    tl.set(q('.sunb1-swap-window'), { opacity: 0.25 });
    tl.set(q('.sunb1-output-card'), { opacity: 0.25, scale: 0.94, transformOrigin: '50% 50%' });
    tl.set(q('.sunb1-git-zero'), { opacity: 0.25 });
    tl.set(q('.sunb1-bar'), { opacity: 0.25, y: 12 });

    // Beat 0: SUNSPOT polls every 1s & locks onto MsBuild.exe
    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.sunb1-poll-needle'), { rotation: 360, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to(q('.sunb1-pipe-1'), { strokeDashoffset: 0, duration: clipPace.travel * 0.85, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    // Beat 1: 4.2s ReplaceFileW swap on disk + timeline cursor sweep
    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.sunb1-pipe-2'), { strokeDashoffset: 0, duration: 0.55, ease: 'none' }, 'b1');
    tl.to(q('.sunb1-clean-plate'), { y: 42, opacity: 0.22, duration: clipPace.teach * 0.55, ease: 'power2.inOut' }, 'b1+=0.1');
    tl.to(q('.sunb1-rigged-plate'), { y: 0, opacity: 1, duration: clipPace.teach * 0.65, ease: 'back.out(1.4)' }, 'b1+=0.2');
    tl.to(q('.sunb1-crimson-gear'), { rotation: 240, duration: clipPace.teach * 1.1, ease: 'none' }, 'b1+=0.2');
    tl.to(q('.sunb1-swap-window'), { opacity: 1, duration: 0.4 }, 'b1+=0.15');
    tl.to(q('.sunb1-swap-cursor'), { x: 430, duration: clipPace.teach * 1.1, ease: 'power1.inOut' }, 'b1+=0.15');
    tl.to({}, { duration: clipPace.hold });

    // Beat 2: Compiled DLL exits with backdoor while clean file is restored (GitDiff=NONE)
    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.sunb1-pipe-3'), { strokeDashoffset: 0, duration: 0.6, ease: 'none' }, 'b2');
    tl.to(q('.sunb1-output-card'), { opacity: 1, scale: 1, duration: clipPace.teach * 0.75, ease: 'back.out(1.5)' }, 'b2+=0.15');
    tl.to(q('.sunb1-clean-plate'), { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }, 'b2+=0.35');
    tl.to(q('.sunb1-rigged-plate'), { opacity: 0.18, duration: 0.5, ease: 'power2.out' }, 'b2+=0.35');
    tl.to(q('.sunb1-swap-cursor'), { x: 640, duration: 0.6, ease: 'power2.out' }, 'b2+=0.35');
    tl.to(q('.sunb1-git-zero'), { opacity: 1, duration: 0.45 }, 'b2+=0.45');
    tl.to({}, { duration: clipPace.hold });

    // Beat 3: Sysmon EID 11 Sigma & SLSA Level 3 defense bar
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
        aria-label="SUNSPOT taskhostsvc.exe PID 3912 swapping InventoryManager.cs for 4.2 seconds during MsBuild.exe compilation on BLD-ORION-02"
      >
        <defs>
          <linearGradient id="sunb1-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#09101d" />
          </linearGradient>
          <linearGradient id="sunb1-copper" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="50%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
          <linearGradient id="sunb1-crimson" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#be123c" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="sunb1" />

        {/* Header */}
        <text x="32" y="34" fill="#94a3b8" fontSize="12.5" fontWeight="700" fontFamily={FONT} letterSpacing="0.1em">
          BLD-ORION-02.BUILD.LOCAL · SUNSPOT MID-COMPILE SOURCE INTERCEPT PIPELINE
        </text>
        <text x="1168" y="34" textAnchor="end" fill="#fb7185" fontSize="12" fontWeight="700" fontFamily={FONT}>
          TASKHOSTSVC.EXE PID 3912 → MSBUILD.EXE
        </text>

        {/* TOP HORIZONTAL CI/CD PIPELINE (y=62..294) */}
        {/* Stage A: Clean Git Repo Source Rack */}
        <rect x="32" y="66" width="236" height="224" rx="14" fill="url(#sunb1-slate)" stroke="#22c55e" strokeWidth="2.2" />
        <rect x="46" y="78" width="208" height="30" rx="6" fill="#052e16" stroke="#22c55e" strokeWidth="1.2" />
        <text x="150" y="98" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          1. GIT REPOSITORY (CLEAN)
        </text>
        <rect x="48" y="122" width="204" height="72" rx="8" fill="#0b1322" stroke="#334155" strokeWidth="1.5" />
        <text x="150" y="146" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700" fontFamily={FONT}>
          InventoryManager.cs
        </text>
        <text x="150" y="166" textAnchor="middle" fill="#94a3b8" fontSize="9.8" fontFamily={FONT}>
          D:\Builds\OrionCore\
        </text>
        <text x="150" y="184" textAnchor="middle" fill="#86efac" fontSize="9.8" fontFamily={FONT}>
          MD5 Verified · Clean Source
        </text>
        <g transform="translate(48, 206)">
          <g className="sunb1-git-zero">
            <rect x="0" y="0" width="204" height="68" rx="8" fill="#052e16" stroke="#10b981" strokeWidth="1.6" />
            <text x="102" y="27" textAnchor="middle" fill="#bbf7d0" fontSize="11" fontWeight="800" fontFamily={FONT}>
              GitDiff = NONE
            </text>
            <text x="102" y="48" textAnchor="middle" fill="#cbd5e1" fontSize="9.6" fontFamily={FONT}>
              Zero unauthorized commits
            </text>
          </g>
        </g>

        {/* Pipe 1: Git -> MsBuild Swap Chamber */}
        <line x1="270" y1="178" x2="316" y2="178" stroke="#334155" strokeWidth="9" strokeLinecap="round" />
        <line className="sunb1-pipe-1" x1="272" y1="178" x2="314" y2="178" stroke="#38bdf8" strokeWidth="4" strokeDasharray="8 6" />

        {/* Stage B: SUNSPOT Watcher + Active MsBuild.exe Swap Chamber */}
        <rect x="318" y="66" width="548" height="224" rx="14" fill="url(#sunb1-slate)" stroke="#f43f5e" strokeWidth="2.4" />
        <rect x="334" y="78" width="516" height="30" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
        <text x="592" y="98" textAnchor="middle" fill="#fda4af" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          2. ACTIVE MSBUILD.EXE WINDOW · SUNSPOT REPLACEFILEW() SWAP
        </text>

        {/* Left sub-dial: 1s Process Poll Radar */}
        <rect x="336" y="120" width="164" height="154" rx="10" fill="#090f1a" stroke="#f59e0b" strokeWidth="1.6" />
        <text x="418" y="140" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700" fontFamily={FONT}>
          1s SNAPSHOT POLL
        </text>
        <g transform="translate(418, 194)">
          <circle cx="0" cy="0" r="38" fill="#0b1322" stroke="#f59e0b" strokeWidth="2" />
          <circle cx="0" cy="0" r="22" fill="none" stroke="#334155" strokeDasharray="4 4" />
          <g className="sunb1-poll-needle">
            <line x1="0" y1="0" x2="0" y2="-32" stroke="#fb7185" strokeWidth="3" strokeLinecap="round" />
            <circle cx="0" cy="-30" r="4.5" fill="#fb7185" />
          </g>
          <circle cx="0" cy="0" r="5" fill="#fde68a" />
        </g>
        <text x="418" y="252" textAnchor="middle" fill="#cbd5e1" fontSize="9.4" fontFamily={FONT}>
          CreateToolhelp32
        </text>
        <text x="418" y="266" textAnchor="middle" fill="#fda4af" fontSize="9.2" fontFamily={FONT}>
          Matches MsBuild args
        </text>

        {/* Right sub-chamber: Clean Plate Lifted Aside vs Rigged Plate with Crimson Gear */}
        <rect x="514" y="120" width="336" height="154" rx="10" fill="#090f1a" stroke="#475569" strokeWidth="1.6" />
        <g transform="translate(530, 132)">
          <g className="sunb1-clean-plate">
            <rect x="0" y="0" width="304" height="54" rx="7" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
            <text x="152" y="23" textAnchor="middle" fill="#86efac" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
              CLEAN: InventoryManager.cs (Saved .bk)
            </text>
            <text x="152" y="42" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily={FONT}>
              Lifted aside during compile · Restored at t=4.2s
            </text>
          </g>
        </g>

        <g transform="translate(530, 198)">
          <g className="sunb1-rigged-plate">
            <rect x="0" y="0" width="304" height="64" rx="7" fill="url(#sunb1-crimson)" stroke="#fecdd3" strokeWidth="1.8" />
            <rect x="6" y="6" width="292" height="52" rx="5" fill="#3f0814" />
            <g transform="translate(32, 32)">
              <g className="sunb1-crimson-gear">
                <circle cx="0" cy="0" r="14" fill="none" stroke="#fb7185" strokeWidth="4" strokeDasharray="6 3" />
                <circle cx="0" cy="0" r="6" fill="#fde68a" />
              </g>
            </g>
            <text x="170" y="27" textAnchor="middle" fill="#fef08a" fontSize="10.4" fontWeight="800" fontFamily={FONT}>
              OrionImprovementBusinessLayer
            </text>
            <text x="170" y="46" textAnchor="middle" fill="#fda4af" fontSize="9.6" fontFamily={FONT}>
              .Initialize() injected · Zero build warnings
            </text>
          </g>
        </g>

        {/* Pipe 2: Swap Chamber -> Compiled Output */}
        <line x1="868" y1="178" x2="914" y2="178" stroke="#334155" strokeWidth="9" strokeLinecap="round" />
        <line className="sunb1-pipe-2" x1="870" y1="178" x2="912" y2="178" stroke="#f59e0b" strokeWidth="4" strokeDasharray="8 6" />
        <line className="sunb1-pipe-3" x1="870" y1="178" x2="912" y2="178" stroke="#f43f5e" strokeWidth="4" strokeDasharray="8 6" />

        {/* Stage C: Compiled Trojanized DLL Output */}
        <g transform="translate(916, 66)">
          <g className="sunb1-output-card">
            <rect x="0" y="0" width="252" height="224" rx="14" fill="url(#sunb1-slate)" stroke="#f59e0b" strokeWidth="2.4" />
            <rect x="14" y="12" width="224" height="30" rx="6" fill="#422006" stroke="#f59e0b" strokeWidth="1.2" />
            <text x="126" y="32" textAnchor="middle" fill="#fde68a" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              3. COMPILED .NET MSIL
            </text>
            <rect x="18" y="56" width="216" height="88" rx="9" fill="url(#sunb1-copper)" stroke="#fef3c7" strokeWidth="2" />
            <rect x="26" y="64" width="200" height="72" rx="6" fill="#1c1917" />
            <text x="126" y="88" textAnchor="middle" fill="#fde68a" fontSize="10.8" fontWeight="800" fontFamily={FONT}>
              BusinessLayer.dll
            </text>
            <text x="126" y="108" textAnchor="middle" fill="#fda4af" fontSize="9.8" fontFamily={FONT}>
              SUNBURST compiled inside
            </text>
            <text x="126" y="126" textAnchor="middle" fill="#7dd3fc" fontSize="9.4" fontFamily={FONT}>
              Ready for Authentic Signing
            </text>
            <rect x="18" y="156" width="216" height="54" rx="8" fill="#180710" stroke="#e11d48" strokeWidth="1.4" />
            <text x="126" y="179" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700" fontFamily={FONT}>
              NO BUILD ERRORS RAISED
            </text>
            <text x="126" y="198" textAnchor="middle" fill="#cbd5e1" fontSize="9.4" fontFamily={FONT}>
              MD5 guard avoided compile fail
            </text>
          </g>
        </g>

        {/* MIDDLE DEDICATED 4.2-SECOND SWAP TIMELINE OSCILLOSCOPE (y=312..486) */}
        <rect x="32" y="314" width="1136" height="170" rx="14" fill="#09101d" stroke="#475569" strokeWidth="2" />
        <text x="54" y="342" fill="#38bdf8" fontSize="12" fontWeight="700" fontFamily={FONT}>
          TRANSIENT 4.2-SECOND SWAP TIMELINE (BLD-ORION-02 · SYSMON EID 11 WINDOW)
        </text>
        <text x="1146" y="342" textAnchor="end" fill="#fde68a" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          DurationSwapped = 4.2s
        </text>

        {/* Timeline Track */}
        <line x1="88" y1="406" x2="1112" y2="406" stroke="#334155" strokeWidth="6" strokeLinecap="round" />

        {/* Highlighted 4.2s Malicious Window */}
        <g transform="translate(278, 360)">
          <g className="sunb1-swap-window">
            <rect x="0" y="0" width="440" height="92" rx="10" fill="#450a0a" fillOpacity="0.65" stroke="#f43f5e" strokeWidth="2" strokeDasharray="8 4" />
            <text x="220" y="25" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
              4.2s IN-FLIGHT SWAP WINDOW (ReplaceFileW)
            </text>
            <text x="220" y="76" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontFamily={FONT}>
              csc.exe parses trojanized InventoryManager.cs into MSIL
            </text>
          </g>
        </g>

        {/* Timeline Milestones */}
        <circle cx="120" cy="406" r="10" fill="#22c55e" stroke="#bbf7d0" strokeWidth="2" />
        <text x="120" y="438" textAnchor="middle" fill="#86efac" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
          t = 0.0s
        </text>
        <text x="120" y="458" textAnchor="middle" fill="#94a3b8" fontSize="9.6" fontFamily={FONT}>
          MsBuild starts
        </text>

        <circle cx="278" cy="406" r="10" fill="#f43f5e" stroke="#fecdd3" strokeWidth="2" />
        <text x="278" y="468" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700" fontFamily={FONT}>
          t = 0.4s: Swap In (.cs)
        </text>

        <circle cx="718" cy="406" r="10" fill="#22c55e" stroke="#bbf7d0" strokeWidth="2" />
        <text x="718" y="468" textAnchor="middle" fill="#86efac" fontSize="10" fontWeight="700" fontFamily={FONT}>
          t = 4.6s: Clean Restore
        </text>

        <circle cx="1010" cy="406" r="10" fill="#f59e0b" stroke="#fef3c7" strokeWidth="2" />
        <text x="1010" y="438" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
          Build Done
        </text>
        <text x="1010" y="458" textAnchor="middle" fill="#94a3b8" fontSize="9.6" fontFamily={FONT}>
          GitDiff=NONE · DLL Poisoned
        </text>

        {/* Sweeping Cursor on Timeline */}
        <g transform="translate(278, 358)">
          <g className="sunb1-swap-cursor">
            <line x1="0" y1="0" x2="0" y2="96" stroke="#38bdf8" strokeWidth="3.5" />
            <polygon points="-7,0 7,0 0,10" fill="#38bdf8" />
          </g>
        </g>

        {/* BOTTOM SIGMA & SLSA LEVEL 3 TELEMETRY BAR (y=506..604) */}
        <g transform="translate(32, 506)">
          <g className="sunb1-bar">
            <rect x="0" y="0" width="1136" height="96" rx="12" fill="#0f172a" stroke="#10b981" strokeWidth="2.4" />
            <rect x="18" y="18" width="176" height="60" rx="8" fill="#052e16" stroke="#34d399" strokeWidth="1.6" />
            <text x="106" y="43" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="800" fontFamily={FONT}>
              SYSMON EID 11
            </text>
            <text x="106" y="64" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
              SIGMA + SLSA-3
            </text>
            <text x="216" y="42" fill="#f8fafc" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              DETECTION: Alert when non-VCS process (not git.exe / devenv.exe / msbuild.exe) writes .cs files
            </text>
            <text x="216" y="69" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              HARDENING: Hermetic ephemeral CI/CD build runners + SLSA Level 3 reproducible hash verification before signing
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
