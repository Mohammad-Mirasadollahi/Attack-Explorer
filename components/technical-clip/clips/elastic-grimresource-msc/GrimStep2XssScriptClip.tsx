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
    title: 'MSHTML inside mmc.exe loads built-in C:\\Windows\\System32\\apds.dll/redirect.html',
    story:
      'An amber light beam from the open ledger index card strikes the old cracked help-glass prism mounted inside the switchboard frame.',
    technical:
      'Embedded MSHTML in mmc.exe (PID 6148) resolves res://C:\\Windows\\System32\\apds.dll/redirect.html inside Local Computer Zone (Zone 0).',
  },
  {
    id: 1,
    tag: '02',
    title: 'Unsanitized DOM sink reflects #target=javascript:... triggering CVE-2024-43572 XSS',
    story:
      'Because the help-glass prism is cracked, it bends the amber ray into a hot crimson trigger laser straight down a hidden brass script chute.',
    technical:
      'apds.dll!redirect.html assigns attacker #target=javascript:eval(...) directly into the DOM without protocol sanitization (MSRC CVE-2024-43572).',
  },
  {
    id: 2,
    tag: '03',
    title: 'jscript.dll and vbscript.dll execute in-process inside mmc.exe (zero child script host)',
    story:
      'Hidden brass script reels spin rapidly inside the management room itself, running instructions without ever calling an outside runner.',
    technical:
      'ActiveX script engines load directly into PID 6148, evading ProcessCreate alerts for powershell.exe, cmd.exe, or wscript.exe.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Sysmon Event ID 7 exposes the impossible apds.dll + jscript.dll pair inside mmc.exe',
    story:
      'Watchtower sensors immediately catch the abnormal combination of help-glass prism and script reels spinning together inside the desk.',
    technical:
      'Critical Sigma rule on Sysmon EID 7 flags mmc.exe loading apds.dll alongside jscript.dll / jscript9.dll / vbscript.dll with near-zero false positives.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'MSHTML ZONE', transform: 'scale(1.34) translate(15%, 6%)' },
  { id: 'XSS PRISM', transform: 'scale(1.36) translate(0%, 6%)' },
  { id: 'SYSMON 7', transform: 'scale(1.34) translate(-15%, 6%)' },
];

export function GrimStep2XssScriptClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });

    gsap.set(q('.g2-zone-needle'), { rotate: -55, svgOrigin: '164 294' });
    gsap.set(q('.g2-beam-in'), { strokeDashoffset: 130 });
    gsap.set(q('.g2-orb-in'), { x: 0, autoAlpha: 0 });
    gsap.set(q('.g2-prism-core'), { scale: 0.88, autoAlpha: 0.4, transformOrigin: '50% 50%' });
    gsap.set(q('.g2-crack-flash'), { autoAlpha: 0 });
    gsap.set(q('.g2-beam-out'), { strokeDashoffset: 130 });
    gsap.set(q('.g2-orb-out'), { x: 0, autoAlpha: 0 });
    gsap.set(q('.g2-dll-card'), { y: -14, autoAlpha: 0.15 });
    gsap.set(q('.g2-ghost-box'), { autoAlpha: 0 });
    gsap.set(q('.g2-sigma-bar'), { y: 14, autoAlpha: 0 });
    gsap.set(q('.g2-log'), { x: -10, autoAlpha: 0 });

    const log = (sel: string, at: string | number) =>
      tl.to(q(sel), { autoAlpha: 1, x: 0, duration: 0.35 }, at);

    // Beat 0: MSHTML resolves res://apds.dll/redirect.html in Zone 0 & fires amber beam
    tl.addLabel('beat0', 0);
    tl.call(() => setBeat(0), [], 'beat0');
    tl.to(q('.g2-zone-needle'), { rotate: 52, duration: clipPace.teach, ease: 'power2.inOut' }, 'beat0');
    tl.set(q('.g2-orb-in'), { autoAlpha: 1, x: 0 }, 'beat0+=0.35');
    tl.to(q('.g2-beam-in'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'beat0+=0.35');
    tl.to(q('.g2-orb-in'), { x: 74, duration: 0.75, ease: 'none' }, 'beat0+=0.35');
    tl.to(q('.g2-orb-in'), { autoAlpha: 0, duration: 0.15 }, 'beat0+=1.1');
    log('.g2-log-0', 'beat0+=0.9');
    tl.to({}, { duration: clipPace.hold });

    // Beat 1: Cracked prism reflects #target=javascript: DOM XSS
    tl.addLabel('beat1');
    tl.call(() => setBeat(1), [], 'beat1');
    tl.to(q('.g2-prism-core'), { scale: 1, autoAlpha: 1, duration: 0.65, ease: 'back.out(1.5)' }, 'beat1');
    tl.to(q('.g2-crack-flash'), { autoAlpha: 1, duration: 0.45 }, 'beat1+=0.3');
    log('.g2-log-1', 'beat1+=0.75');
    tl.to({}, { duration: clipPace.hold });

    // Beat 2: Refracted crimson beam loads jscript.dll + vbscript.dll in-process (zero child shells)
    tl.addLabel('beat2');
    tl.call(() => setBeat(2), [], 'beat2');
    tl.set(q('.g2-orb-out'), { autoAlpha: 1, x: 0 }, 'beat2');
    tl.to(q('.g2-beam-out'), { strokeDashoffset: 0, duration: 0.7, ease: 'none' }, 'beat2');
    tl.to(q('.g2-orb-out'), { x: 74, duration: 0.7, ease: 'none' }, 'beat2');
    tl.to(q('.g2-orb-out'), { autoAlpha: 0, duration: 0.15 }, 'beat2+=0.7');
    tl.to(q('.g2-dll-card'), { y: 0, autoAlpha: 1, stagger: 0.22, duration: 0.55, ease: 'power2.out' }, 'beat2+=0.35');
    tl.to(q('.g2-ghost-box'), { autoAlpha: 1, duration: 0.5 }, 'beat2+=0.9');
    log('.g2-log-2', 'beat2+=1.05');
    tl.to({}, { duration: clipPace.hold });

    // Beat 3: Sysmon Event ID 7 ImageLoad critical Sigma match
    tl.addLabel('beat3');
    tl.call(() => setBeat(3), [], 'beat3');
    tl.to(q('.g2-sigma-bar'), { y: 0, autoAlpha: 1, duration: 0.65, ease: 'back.out(1.4)' }, 'beat3');
    log('.g2-log-3', 'beat3+=0.55');
    tl.to({}, { duration: clipPace.end });

    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-grim-step2"
      stageLabel="STEP #2 · APDS.DLL DOM XSS & IN-PROCESS SCRIPT LOAD"
      mitreId="T1059.005"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full select-none"
        role="img"
        aria-label="Step 2 apds.dll redirect.html DOM XSS inside mmc.exe Local Computer Zone refracting into in-process jscript.dll and vbscript.dll caught by Sysmon Event ID 7"
      >
        <FilmBackdrop prefix="g2" />

        {/* Header */}
        <text className="clip-label" x="28" y="28" fill="#fda4af" fontSize="11.5" fontFamily={FONT} fontWeight="700" letterSpacing="0.12em">
          STEP #2 · BUILT-IN APDS.DLL REDIRECT.HTML DOM XSS (T1059.005 · CVE-2024-43572)
        </text>
        <text x="1172" y="28" textAnchor="end" fill="#94a3b8" fontSize="11.5" fontFamily={FONT}>
          INSIDE mmc.exe (PID 6148) · LOCAL COMPUTER ZONE (ZONE 0)
        </text>

        {/* Outer mmc.exe Process Boundary */}
        <rect x="20" y="42" width="1160" height="366" rx="14" fill="none" stroke="#334155" strokeWidth="1.5" strokeDasharray="8 5" />
        <text x="42" y="59" fill="#64748b" fontSize="10" fontFamily={FONT} letterSpacing="0.12em">
          PROCESS BOUNDARY: C:\Windows\System32\mmc.exe (PID 6148 — ALL EXECUTION STAYS IN-PROCESS)
        </text>

        {/* COLUMN 1: MSHTML EMBEDDED FRAME & ZONE 0 GAUGE */}
        <rect x="36" y="70" width="290" height="324" rx="11" fill="#0d1526" stroke="#f59e0b" strokeWidth="1.8" />
        <rect x="36" y="70" width="290" height="30" rx="11" fill="#451a03" />
        <text x="52" y="90" fill="#fde68a" fontSize="11" fontFamily={FONT} fontWeight="700">
          01 · MSHTML RES:// REQUEST
        </text>

        <rect x="52" y="114" width="258" height="114" rx="8" fill="#172033" stroke="#d97706" />
        <text x="64" y="136" fill="#fef3c7" fontSize="11" fontFamily={FONT} fontWeight="700">
          res:// Protocol Navigation
        </text>
        <text x="64" y="159" fill="#fbbf24" fontSize="10.5" fontFamily={FONT} fontWeight="700">
          res://C:\Windows\System32\
        </text>
        <text x="64" y="179" fill="#fb7185" fontSize="10.5" fontFamily={FONT} fontWeight="700">
          apds.dll/redirect.html
        </text>
        <text x="64" y="200" fill="#38bdf8" fontSize="10.5" fontFamily={FONT}>
          #target=javascript:eval(...)
        </text>
        <text x="64" y="218" fill="#94a3b8" fontSize="9.5" fontFamily={FONT}>
          Local Microsoft DLL · Zero HTTP
        </text>

        {/* Rotary Security Zone Gauge (Internet Zone 3 -> Local Computer Zone 0) */}
        <rect x="52" y="240" width="258" height="140" rx="8" fill="#09101d" stroke="#334155" />
        <text x="181" y="259" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontFamily={FONT} fontWeight="700">
          MSHTML SECURITY ZONE DIAL
        </text>
        <circle cx="164" cy="294" r="28" fill="#020617" stroke="#f59e0b" strokeWidth="1.8" />
        <path d="M 140 282 A 25 25 0 0 1 188 282" fill="none" stroke="#334155" strokeWidth="3" />
        <path d="M 181 306 A 25 25 0 0 1 190 288" fill="none" stroke="#fb7185" strokeWidth="4" />
        <line className="g2-zone-needle" x1="164" y1="294" x2="164" y2="270" stroke="#f8fafc" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="164" cy="294" r="4" fill="#fbbf24" />
        <text x="204" y="288" fill="#fb7185" fontSize="10.5" fontFamily={FONT} fontWeight="700">
          ZONE 0
        </text>
        <text x="204" y="304" fill="#e2e8f0" fontSize="9.5" fontFamily={FONT}>
          Local Computer
        </text>
        <text x="181" y="346" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontFamily={FONT}>
          Permits ActiveXObject Creation
        </text>
        <text x="181" y="366" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily={FONT}>
          No Mark-of-the-Web Script Prompt
        </text>

        {/* DIRECTIONAL AMBER OPTICAL BEAM: MSHTML -> Cracked Prism */}
        <path d="M 326 218 H 408" fill="none" stroke="#1e293b" strokeWidth="5" />
        <path
          className="g2-beam-in"
          d="M 326 218 H 408"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="3.2"
          strokeDasharray="130"
          markerEnd="url(#g2-arrow-amber)"
        />
        <circle className="g2-orb-in" cx="328" cy="218" r="6" fill="#fef08a" filter="url(#g2-soft-glow)" />

        {/* COLUMN 2: CRACKED APDS.DLL HELP-GLASS PRISM & DOM XSS SINK */}
        <g className="g2-prism-core">
          <rect x="416" y="70" width="356" height="324" rx="11" fill="#180c15" stroke="#f43f5e" strokeWidth="2" />
          <rect x="416" y="70" width="356" height="30" rx="11" fill="#881337" />
          <text x="432" y="90" fill="#ffe4e6" fontSize="11" fontFamily={FONT} fontWeight="700">
            02 · APDS.DLL REDIRECT.HTML XSS PRISM
          </text>

          {/* Faceted Optical Glass Prism Diagram with Jagged Fracture */}
          <polygon points="594,114 676,222 512,222" fill="#172554" fillOpacity="0.65" stroke="#7dd3fc" strokeWidth="2.2" />
          <polygon points="594,124 662,216 526,216" fill="#3b0724" fillOpacity="0.55" stroke="#38bdf8" strokeWidth="1" />
          {/* Internal refraction rays */}
          <line x1="548" y1="176" x2="594" y2="176" stroke="#fbbf24" strokeWidth="2.8" />
          <line x1="594" y1="176" x2="646" y2="188" stroke="#f43f5e" strokeWidth="3.2" filter="url(#g2-soft-glow)" />
          {/* Jagged fracture crack inside prism */}
          <polyline
            className="g2-crack-flash"
            points="586,128 602,158 584,178 608,214"
            fill="none"
            stroke="#fda4af"
            strokeWidth="3"
            filter="url(#g2-glow)"
          />
          <text x="594" y="210" textAnchor="middle" fill="#fecdd3" fontSize="10" fontFamily={FONT} fontWeight="800">
            CVE-2024-43572 FLAW
          </text>

          {/* DOM Sink Code Box */}
          <rect x="434" y="236" width="320" height="144" rx="8" fill="#0b1120" stroke="#e11d48" strokeWidth="1.5" />
          <text x="448" y="258" fill="#fda4af" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            UNSANITIZED DOM REFLECTION SINK
          </text>
          <text x="448" y="282" fill="#f8fafc" fontSize="11" fontFamily={FONT}>
            var t = location.hash.split(&apos;target=&apos;)[1];
          </text>
          <text x="448" y="304" fill="#fbbf24" fontSize="11" fontFamily={FONT} fontWeight="700">
            window.location.href = t; // NO CHECK!
          </text>
          <text x="448" y="328" fill="#38bdf8" fontSize="10.5" fontFamily={FONT}>
            Evaluates javascript: directly in DOM
          </text>
          <text x="448" y="352" fill="#34d399" fontSize="10" fontFamily={FONT}>
            Patched by MSRC Oct 2024 (CVE-2024-43572)
          </text>
        </g>

        {/* DIRECTIONAL CRIMSON REFRACTED RAY: Prism -> In-Process Script Engines */}
        <path d="M 772 218 H 854" fill="none" stroke="#1e293b" strokeWidth="5" />
        <path
          className="g2-beam-out"
          d="M 772 218 H 854"
          fill="none"
          stroke="#fb7185"
          strokeWidth="3.2"
          strokeDasharray="130"
          markerEnd="url(#g2-arrow-rose)"
        />
        <circle className="g2-orb-out" cx="774" cy="218" r="6" fill="#fecdd3" filter="url(#g2-soft-glow)" />

        {/* COLUMN 3: IN-PROCESS SCRIPT ENGINES + ZERO CHILD SHELL PROOF */}
        <rect x="862" y="70" width="302" height="324" rx="11" fill="#0d1526" stroke="#fb7185" strokeWidth="1.8" />
        <rect x="862" y="70" width="302" height="30" rx="11" fill="#4c0519" />
        <text x="878" y="90" fill="#fecdd3" fontSize="11" fontFamily={FONT} fontWeight="700">
          03 · IN-PROCESS SCRIPT RACK
        </text>

        <g className="g2-dll-card cutaway-guts">
          <rect x="878" y="114" width="270" height="54" rx="7" fill="#23101a" stroke="#f43f5e" strokeWidth="1.6" />
          <text x="892" y="136" fill="#fda4af" fontSize="11.5" fontFamily={FONT} fontWeight="700">
            1. System32\apds.dll
          </text>
          <text x="892" y="156" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
            Signed AppHelp Resource DLL (XSS)
          </text>
        </g>

        <g className="g2-dll-card cutaway-guts">
          <rect x="878" y="178" width="270" height="54" rx="7" fill="#26180a" stroke="#f59e0b" strokeWidth="1.6" />
          <text x="892" y="200" fill="#fde68a" fontSize="11.5" fontFamily={FONT} fontWeight="700">
            2. mshtml.dll + jscript.dll
          </text>
          <text x="892" y="220" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
            DOM Renderer + JScript ActiveX Engine
          </text>
        </g>

        <g className="g2-dll-card cutaway-guts">
          <rect x="878" y="242" width="270" height="54" rx="7" fill="#1e132d" stroke="#a855f7" strokeWidth="1.6" />
          <text x="892" y="264" fill="#d8b4fe" fontSize="11.5" fontFamily={FONT} fontWeight="700">
            3. vbscript.dll (In-Process)
          </text>
          <text x="892" y="284" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
            Bridges to DotNetToJScript (Step #3)
          </text>
        </g>

        <g className="g2-ghost-box">
          <rect x="878" y="308" width="270" height="72" rx="7" fill="#09101d" stroke="#475569" strokeDasharray="5 4" />
          <text x="892" y="330" fill="#94a3b8" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            STEALTH · 0 CHILD SHELLS SPAWNED
          </text>
          <text x="892" y="352" fill="#64748b" fontSize="10.5" fontFamily={FONT}>
            ✗ wscript.exe  ✗ cmd.exe  ✗ powershell
          </text>
          <text x="892" y="370" fill="#34d399" fontSize="9.5" fontFamily={FONT}>
            Evades naive parent-child ProcessCreate rules
          </text>
        </g>

        {/* BOTTOM SYSMON EVENT ID 7 CRITICAL SIGMA BAR */}
        <g className="g2-sigma-bar">
          <rect x="28" y="424" width="1144" height="74" rx="10" fill="#052e16" stroke="#10b981" strokeWidth="2" />
          <rect x="28" y="424" width="10" height="74" rx="4" fill="#10b981" />
          <text x="52" y="450" fill="#6ee7b7" fontSize="12" fontFamily={FONT} fontWeight="800">
            CRITICAL SIGMA DETECTION · SYSMON EVENT ID 7 (ImageLoad) — NEAR-ZERO FALSE POSITIVES
          </text>
          <text x="52" y="476" fill="#ecfdf5" fontSize="12" fontFamily={FONT}>
            Image: *\mmc.exe (PID 6148)  AND  ImageLoaded: apds.dll + (jscript.dll | jscript9.dll | vbscript.dll)
          </text>
        </g>

        {/* Live Telemetry Trace */}
        <text className="clip-label" x="28" y="524" fill="#64748b" fontSize="10" fontFamily={FONT} letterSpacing="0.14em">
          SYSCALL &amp; TELEMETRY TRACE
        </text>
        {[
          ['g2-log-0', 'mmc.exe (6148) MSHTML loads C:\\Windows\\System32\\apds.dll/redirect.html in Local Computer Zone'],
          ['g2-log-1', 'CVE-2024-43572: redirect.html reflects #target=javascript:eval(...) directly into privileged DOM'],
          ['g2-log-2', 'In-process script engines load (mshtml.dll + jscript.dll + vbscript.dll) with zero child binaries'],
          ['g2-log-3', 'Sysmon EID 7 fires CRITICAL Sigma alert on abnormal mmc.exe + apds.dll + jscript.dll triad'],
        ].map(([cls, text], idx) => (
          <text
            key={cls}
            className={`g2-log ${cls}`}
            x="28"
            y={548 + idx * 22}
            fill="#cbd5e1"
            fontSize="12"
            fontFamily={FONT}
          >
            {`› ${text}`}
          </text>
        ))}
      </svg>
    </AnimeClipStage>
  );
}
