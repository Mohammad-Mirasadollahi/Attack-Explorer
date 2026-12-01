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
    title: 'MSHTML inside mmc.exe opens res://C:\\Windows\\System32\\apds.dll/redirect.html',
    story: 'An amber light beam from the filing index card strikes the built-in help-glass prism mounted inside the desk.',
    technical: 'mmc.exe loads built-in Microsoft library apds.dll and renders its embedded legacy HTML resource redirect.html.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Unsanitized DOM sink reflects #target=javascript:... directly in Local Computer Zone',
    story: 'Because the glass prism is cracked, it bends the amber ray into a crimson trigger beam straight down the hidden chute.',
    technical: 'CVE-2024-43572 DOM XSS in apds.dll executes javascript:eval(...) with privileged Local Computer Zone script rights.',
  },
  {
    id: 2,
    tag: '03',
    title: 'jscript.dll and vbscript.dll load in-process inside mmc.exe (zero wscript.exe child)',
    story: 'Hidden brass script reels spin inside the management room itself without ever calling an outside runner.',
    technical: 'Executing inside PID 6148 avoids ProcessCreate alerts for powershell.exe, cmd.exe, or wscript.exe.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Sysmon Event ID 7 exposes the abnormal apds.dll + jscript.dll load pair inside mmc.exe',
    story: 'Watchtower sensors immediately log the impossible sight of prism glass and script reels spinning together.',
    technical: 'Sigma critical rule flags mmc.exe loading apds.dll alongside jscript.dll / jscript9.dll / vbscript.dll.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'APDS URI', transform: 'scale(1.24) translate(110px, -12px)' },
  { id: 'XSS PRISM', transform: 'scale(1.24) translate(0px, -12px)' },
  { id: 'SYSMON 7', transform: 'scale(1.24) translate(-110px, -12px)' },
];

export function GrimStep2XssScriptClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.g2-beam1'), { strokeDasharray: 180, strokeDashoffset: 180 });
    tl.set(q('.g2-prism'), { scale: 0.85, opacity: 0.35, transformOrigin: '165px 150px' });
    tl.set(q('.g2-beam2'), { strokeDasharray: 180, strokeDashoffset: 180 });
    tl.set(q('.g2-dll'), { y: -18, opacity: 0.2 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.g2-beam1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b0');

    tl.addLabel('b1', `+=${clipPace.hold}`).call(() => setBeat(1), [], 'b1');
    tl.to(q('.g2-prism'), { scale: 1, opacity: 1, duration: 0.85, ease: 'back.out(1.6)' }, 'b1');

    tl.addLabel('b2', `+=${clipPace.hold}`).call(() => setBeat(2), [], 'b2');
    tl.to(q('.g2-beam2'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b2');
    tl.to(q('.g2-dll'), { y: 0, opacity: 1, stagger: 0.2, duration: 0.75, ease: 'power2.out' }, 'b2+=0.2');

    tl.addLabel('b3', `+=${clipPace.hold}`).call(() => setBeat(3), [], 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-grim-step2"
      stageLabel="STEP 02 · APDS.DLL XSS DOM REDIRECT & JSCRIPT LOAD"
      mitreId="T1059.005"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="w-full h-full select-none" aria-label="Step 2 apds.dll XSS redirect and jscript load blueprint">
        <FilmBackdrop prefix="g2" />

        <g transform="translate(28, 20)">
          <rect width="1144" height="44" rx="8" fill="#0d182b" stroke="#9f1239" strokeWidth="1.5" />
          <rect x="0" y="0" width="8" height="44" rx="4" fill="#f43f5e" />
          <text x="22" y="27" fill="#f8fafc" fontFamily={FONT} fontSize="13" fontWeight="700">
            PROCESS: mmc.exe (PID 6148) · BUILT-IN RESOURCE DLL: C:\Windows\System32\apds.dll
          </text>
          <text x="1124" y="27" textAnchor="end" fill="#fda4af" fontFamily={FONT} fontSize="12" fontWeight="700">
            LOCAL COMPUTER ZONE XSS · SYSMON EID 7
          </text>
        </g>

        {/* COLUMN 1: RESOURCE URI */}
        <g transform="translate(36, 92)">
          <rect width="318" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#fbbf24" fontFamily={FONT} fontSize="12" fontWeight="800">
            01 · RES:// PROTOCOL CALL
          </text>
          <line x1="18" y1="42" x2="300" y2="42" stroke="#1e293b" strokeWidth="1" />

          <rect x="20" y="68" width="278" height="162" rx="10" fill="#172033" stroke="#f59e0b" strokeWidth="1.8" />
          <text x="34" y="96" fill="#fde68a" fontFamily={FONT} fontSize="11.5" fontWeight="800">
            MSHTML EMBEDDED FRAME
          </text>
          <text x="34" y="122" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
            Loads signed apds.dll resource:
          </text>
          <text x="34" y="148" fill="#fbbf24" fontFamily={FONT} fontSize="10.5" fontWeight="700">
            res://apds.dll/redirect.html
          </text>
          <text x="34" y="174" fill="#fda4af" fontFamily={FONT} fontSize="10.5">
            #target=javascript:eval(...)
          </text>
          <text x="34" y="204" fill="#94a3b8" fontFamily={FONT} fontSize="10">
            No web server needed — local DLL
          </text>

          <rect x="20" y="256" width="278" height="142" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1" />
          <text x="34" y="284" fill="#38bdf8" fontFamily={FONT} fontSize="11" fontWeight="700">
            TRUST ZONE ESCALATION
          </text>
          <text x="34" y="310" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
            • Local Computer Zone (Zone 0)
          </text>
          <text x="34" y="334" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
            • Permits ActiveXObject creation
          </text>
          <text x="34" y="358" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
            • Runs directly inside mmc.exe
          </text>
        </g>

        <path className="g2-beam1" d="M 358 296 L 418 296" stroke="#f59e0b" strokeWidth="3.5" fill="none" strokeLinecap="round" />

        {/* COLUMN 2: APDS.DLL DOM XSS PRISM */}
        <g transform="translate(422, 92)">
          <rect width="346" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#fb7185" fontFamily={FONT} fontSize="12" fontWeight="800">
            02 · APDS.DLL REDIRECT.HTML XSS
          </text>
          <line x1="18" y1="42" x2="328" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(18, 66)">
            <g className="g2-prism">
              <rect width="310" height="196" rx="10" fill="#1e1222" stroke="#e11d48" strokeWidth="2" />
              <polygon points="155,22 218,108 92,108" fill="#3b1224" stroke="#fb7185" strokeWidth="2" />
              <text x="155" y="88" textAnchor="middle" fill="#fda4af" fontFamily={FONT} fontSize="11" fontWeight="800">
                DOM XSS
              </text>
              <text x="16" y="136" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                location.href = targetParam
              </text>
              <text x="16" y="160" fill="#fbbf24" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                No scheme check -&gt; javascript:
              </text>
              <text x="16" y="182" fill="#38bdf8" fontFamily={FONT} fontSize="10">
                Patched in MSRC CVE-2024-43572
              </text>
            </g>
          </g>

          <rect x="18" y="282" width="310" height="118" rx="8" fill="#0f172a" stroke="#1e3a5f" strokeWidth="1.2" />
          <text x="30" y="308" fill="#7dd3fc" fontFamily={FONT} fontSize="11" fontWeight="800">
            STEALTH EVASION EFFECT
          </text>
          <text x="30" y="332" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
            • NO wscript.exe or cscript.exe
          </text>
          <text x="30" y="354" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
            • NO powershell.exe spawned
          </text>
          <text x="30" y="376" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
            • Script runs inside signed mmc
          </text>
        </g>

        <path className="g2-beam2" d="M 772 296 L 830 296" stroke="#f43f5e" strokeWidth="3.5" fill="none" strokeLinecap="round" />

        {/* COLUMN 3: IN-PROCESS SCRIPT ENGINES + SYSMON EID 7 */}
        <g transform="translate(834, 92)">
          <rect width="330" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#34d399" fontFamily={FONT} fontSize="12" fontWeight="800">
            03 · SYSMON EID 7 LOAD TRIAD
          </text>
          <line x1="18" y1="42" x2="312" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(18, 66)">
            <g className="g2-dll">
              <rect width="294" height="72" rx="8" fill="#23121b" stroke="#f43f5e" strokeWidth="1.8" />
              <text x="14" y="28" fill="#fda4af" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                1. C:\Windows\System32\apds.dll
              </text>
              <text x="14" y="52" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                AppHelp resource XSS trigger
              </text>
            </g>
          </g>

          <g transform="translate(18, 152)">
            <g className="g2-dll">
              <rect width="294" height="72" rx="8" fill="#23121b" stroke="#f59e0b" strokeWidth="1.8" />
              <text x="14" y="28" fill="#fde68a" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                2. jscript.dll &amp; vbscript.dll
              </text>
              <text x="14" y="52" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                ActiveX script engines in mmc
              </text>
            </g>
          </g>

          <g transform="translate(18, 244)">
            <g className="g2-dll">
              <rect width="294" height="154" rx="9" fill="#17241e" stroke="#10b981" strokeWidth="1.8" />
              <text x="14" y="28" fill="#6ee7b7" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                CRITICAL SIGMA DETECTION
              </text>
              <text x="14" y="54" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                EventID: 7 (ImageLoad)
              </text>
              <text x="14" y="78" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                Image: *\mmc.exe
              </text>
              <text x="14" y="102" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                Loaded: apds.dll + jscript.dll
              </text>
              <text x="14" y="128" fill="#34d399" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                Near-zero false positives
              </text>
            </g>
          </g>
        </g>

        <g transform="translate(28, 540)">
          <rect width="1144" height="72" rx="10" fill="#0b1322" stroke="#1e293b" strokeWidth="1.5" />
          <text x="20" y="30" fill="#fda4af" fontFamily={FONT} fontSize="12" fontWeight="800">
            GROUNDED FORENSIC TAKEAWAY · CVE-2024-43572 &amp; SYSMON EVENT ID 7
          </text>
          <text x="20" y="54" fill="#cbd5e1" fontFamily={FONT} fontSize="11">
            Legitimate MMC snap-ins never pair apds.dll with jscript.dll/vbscript.dll — ImageLoad telemetry exposes the XSS pivot instantly.
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
