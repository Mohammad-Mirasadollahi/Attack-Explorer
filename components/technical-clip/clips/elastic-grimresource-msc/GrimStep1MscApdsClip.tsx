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
    title: 'Crafted sccm-update.msc arrives in Downloads with Zone.Identifier = 3 (Sysmon EID 15)',
    story:
      'A gilded administrative filing folder enters the mailroom tray carrying the building’s own console seal, waving right past Office document guards.',
    technical:
      'User extracts sccm-update.msc into C:\\Users\\m.patel\\Downloads\\ (ZoneId=3 ADS) on WKS-OPS-22 (10.24.18.42), bypassing legacy Office macro blocks.',
  },
  {
    id: 1,
    tag: '02',
    title: 'explorer.exe (PID 4412) hands .msc to Microsoft-signed System32\\mmc.exe (PID 6148)',
    story:
      'Security guards wave the gilded folder straight onto the official brass management switchboard desk because it wears the building crest.',
    technical:
      'Double-click triggers ShellExecuteExW(".msc") launching Microsoft-signed C:\\Windows\\System32\\mmc.exe (PID 6148 · Medium Integrity · CORP\\m.patel).',
  },
  {
    id: 2,
    tag: '03',
    title: 'mmc.exe parses crafted <StringTable> pointing MSHTML to res://apds.dll/redirect.html',
    story:
      'Flipping open the gilded cover raises a glowing amber index card aimed straight at the desk’s built-in glass prism.',
    technical:
      '<MMC_ConsoleFile><StringTable><String ID="3"> injects res://C:\\Windows\\System32\\apds.dll/redirect.html#target=javascript:eval(atob(...)) into MSHTML.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Early Defense: Sysmon EID 1 flags mmc.exe parsing user-path .msc + MSRC CVE-2024-43572',
    story:
      'Mailroom rules and desk monitors catch any official ledger opened from public drop trays instead of the locked System32 cabinet.',
    technical:
      'Sigma Sysmon EID 1 flags mmc.exe loading \\Downloads\\ or \\Temp\\ .msc; block .msc at email gateways, enforce WDAC, and apply MSRC CVE-2024-43572.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'MSC LURE', transform: 'scale(1.34) translate(15%, 6%)' },
  { id: 'MMC XML', transform: 'scale(1.34) translate(-12%, 6%)' },
  { id: 'SYSMON 1', transform: 'scale(1.26) translate(0%, -12%)' },
];

export function GrimStep1MscApdsClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });

    gsap.set(q('.g1-file-card'), { x: -34, autoAlpha: 0.25 });
    gsap.set(q('.g1-zone-badge'), { scale: 0.72, autoAlpha: 0, transformOrigin: '50% 50%' });
    gsap.set(q('.g1-bus-1'), { strokeDashoffset: 130 });
    gsap.set(q('.g1-orb-1'), { x: 0, autoAlpha: 0 });
    gsap.set(q('.g1-shell-gate'), { autoAlpha: 0.35 });
    gsap.set(q('.g1-bus-2'), { strokeDashoffset: 130 });
    gsap.set(q('.g1-orb-2'), { x: 0, autoAlpha: 0 });
    gsap.set(q('.g1-mmc-shell'), { autoAlpha: 0.35, y: 10 });
    gsap.set(q('.g1-xml-card'), { scale: 0.86, autoAlpha: 0, transformOrigin: '50% 50%' });
    gsap.set(q('.g1-uri-highlight'), { autoAlpha: 0 });
    gsap.set(q('.g1-bus-3'), { strokeDashoffset: 240 });
    gsap.set(q('.g1-orb-3'), { y: 0, autoAlpha: 0 });
    gsap.set(q('.g1-det-expected'), { x: -16, autoAlpha: 0 });
    gsap.set(q('.g1-det-mismatch'), { scale: 0.4, autoAlpha: 0, transformOrigin: '50% 50%' });
    gsap.set(q('.g1-det-observed'), { x: 16, autoAlpha: 0 });
    gsap.set(q('.g1-log'), { x: -10, autoAlpha: 0 });

    const log = (sel: string, at: string | number) =>
      tl.to(q(sel), { autoAlpha: 1, x: 0, duration: 0.35 }, at);

    // Beat 0: Crafted sccm-update.msc extracted into Downloads with ZoneId=3
    tl.addLabel('beat0', 0);
    tl.call(() => setBeat(0), [], 'beat0');
    tl.to(q('.g1-file-card'), { x: 0, autoAlpha: 1, duration: clipPace.travel, ease: 'power2.out' }, 'beat0');
    tl.to(q('.g1-zone-badge'), { scale: 1, autoAlpha: 1, duration: 0.55, ease: 'back.out(1.6)' }, 'beat0+=0.55');
    log('.g1-log-0', 'beat0+=0.85');
    tl.to({}, { duration: clipPace.hold });

    // Beat 1: explorer.exe ShellExecuteExW -> Microsoft-signed mmc.exe (PID 6148)
    tl.addLabel('beat1');
    tl.call(() => setBeat(1), [], 'beat1');
    tl.set(q('.g1-orb-1'), { autoAlpha: 1, x: 0 }, 'beat1');
    tl.to(q('.g1-bus-1'), { strokeDashoffset: 0, duration: 0.65, ease: 'none' }, 'beat1');
    tl.to(q('.g1-orb-1'), { x: 64, duration: 0.65, ease: 'none' }, 'beat1');
    tl.to(q('.g1-orb-1'), { autoAlpha: 0, duration: 0.15 }, 'beat1+=0.65');
    tl.to(q('.g1-shell-gate'), { autoAlpha: 1, duration: 0.4 }, 'beat1+=0.45');
    tl.set(q('.g1-orb-2'), { autoAlpha: 1, x: 0 }, 'beat1+=0.7');
    tl.to(q('.g1-bus-2'), { strokeDashoffset: 0, duration: 0.65, ease: 'none' }, 'beat1+=0.7');
    tl.to(q('.g1-orb-2'), { x: 64, duration: 0.65, ease: 'none' }, 'beat1+=0.7');
    tl.to(q('.g1-orb-2'), { autoAlpha: 0, duration: 0.15 }, 'beat1+=1.35');
    tl.to(q('.g1-mmc-shell'), { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out' }, 'beat1+=1.05');
    log('.g1-log-1', 'beat1+=1.25');
    tl.to({}, { duration: clipPace.hold });

    // Beat 2: Crafted <MMC_ConsoleFile><StringTable> opens res://apds.dll/redirect.html
    tl.addLabel('beat2');
    tl.call(() => setBeat(2), [], 'beat2');
    tl.to(q('.g1-xml-card'), { scale: 1, autoAlpha: 1, duration: 0.75, ease: 'back.out(1.4)' }, 'beat2');
    tl.to(q('.g1-uri-highlight'), { autoAlpha: 1, duration: 0.55 }, 'beat2+=0.55');
    log('.g1-log-2', 'beat2+=0.9');
    tl.to({}, { duration: clipPace.hold });

    // Beat 3: Sysmon EID 1 + EID 15 comparison flags untrusted Downloads path
    tl.addLabel('beat3');
    tl.call(() => setBeat(3), [], 'beat3');
    tl.set(q('.g1-orb-3'), { autoAlpha: 1, y: 0 }, 'beat3');
    tl.to(q('.g1-bus-3'), { strokeDashoffset: 0, duration: 0.55, ease: 'none' }, 'beat3');
    tl.to(q('.g1-orb-3'), { y: 42, duration: 0.55, ease: 'none' }, 'beat3');
    tl.to(q('.g1-orb-3'), { autoAlpha: 0, duration: 0.15 }, 'beat3+=0.55');
    tl.to(q('.g1-det-expected'), { x: 0, autoAlpha: 1, duration: 0.55 }, 'beat3+=0.3');
    tl.to(q('.g1-det-observed'), { x: 0, autoAlpha: 1, duration: 0.55 }, 'beat3+=0.45');
    tl.to(q('.g1-det-mismatch'), { scale: 1, autoAlpha: 1, duration: 0.55, ease: 'back.out(1.8)' }, 'beat3+=0.75');
    log('.g1-log-3', 'beat3+=0.95');
    tl.to({}, { duration: clipPace.end });

    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-grim-step1"
      stageLabel="STEP #1 · WEAPONIZED .MSC & SIGNED MMC.EXE LAUNCH"
      mitreId="T1218.014"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full select-none"
        role="img"
        aria-label="Step 1 GrimResource technical blueprint showing sccm-update.msc with Zone.Identifier=3 launched by explorer.exe into signed mmc.exe parsing crafted StringTable res://apds.dll/redirect.html"
      >
        <FilmBackdrop prefix="g1" />

        {/* Top Telemetry Bar */}
        <text className="clip-label" x="28" y="28" fill="#fbbf24" fontSize="11.5" fontFamily={FONT} fontWeight="700" letterSpacing="0.12em">
          STEP #1 · INITIAL ACCESS &amp; TRUSTED BINARY PROXY (T1218.014)
        </text>
        <text x="1172" y="28" textAnchor="end" fill="#94a3b8" fontSize="11.5" fontFamily={FONT}>
          WKS-OPS-22 (10.24.18.42) · CORP\m.patel · CVE-2024-43572
        </text>

        {/* COLUMN 1: DOWNLOADS ARCHIVE LURE (.msc + NTFS Zone.Identifier ADS) */}
        <g className="g1-file-card">
          <rect x="28" y="48" width="286" height="328" rx="12" fill="#13100b" stroke="#f59e0b" strokeWidth="2" />
          <rect x="28" y="48" width="286" height="32" rx="12" fill="#451a03" />
          <text x="44" y="69" fill="#fde68a" fontSize="11.5" fontFamily={FONT} fontWeight="700">
            01 · DOWNLOADS LURE (.MSC)
          </text>

          {/* Realistic Document File Icon with folded corner + gilded console badge */}
          <path d="M 52 98 H 104 L 120 114 V 170 H 52 Z" fill="#1e1b4b" stroke="#fbbf24" strokeWidth="1.8" />
          <path d="M 104 98 V 114 H 120" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
          <circle cx="86" cy="138" r="14" fill="none" stroke="#fbbf24" strokeWidth="1.8" />
          <text x="86" y="142" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontFamily={FONT} fontWeight="800">
            MSC
          </text>

          <text x="134" y="118" fill="#fef3c7" fontSize="13.5" fontFamily={FONT} fontWeight="700">
            sccm-update.msc
          </text>
          <text x="134" y="138" fill="#cbd5e1" fontSize="10.5" fontFamily={FONT}>
            XML Console Definition
          </text>
          <text x="134" y="156" fill="#34d399" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            Evades Office Macro Block
          </text>

          {/* Path Box */}
          <rect x="44" y="184" width="254" height="54" rx="7" fill="#0b1120" stroke="#334155" />
          <text x="56" y="204" fill="#94a3b8" fontSize="9.5" fontFamily={FONT}>
            DISK LOCATION (USER-WRITABLE)
          </text>
          <text x="56" y="224" fill="#fbbf24" fontSize="11" fontFamily={FONT} fontWeight="700">
            C:\Users\m.patel\Downloads\
          </text>

          {/* NTFS Zone.Identifier ADS Badge (Sysmon EID 15) */}
          <g className="g1-zone-badge cutaway-guts">
            <rect x="44" y="252" width="254" height="106" rx="8" fill="#291506" stroke="#f59e0b" strokeWidth="1.6" />
            <text x="56" y="274" fill="#fde68a" fontSize="11" fontFamily={FONT} fontWeight="700">
              NTFS ADS · SYSMON EID 15
            </text>
            <text x="56" y="296" fill="#f8fafc" fontSize="11" fontFamily={FONT}>
              sccm-update.msc:Zone.Identifier
            </text>
            <text x="56" y="318" fill="#fb7185" fontSize="11.5" fontFamily={FONT} fontWeight="700">
              [ZoneTransfer] ZoneId=3
            </text>
            <text x="56" y="340" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
              Mark-of-the-Web (Internet Archive)
            </text>
          </g>
        </g>

        {/* DIRECTIONAL CONDUIT 1: Lure -> Explorer ShellExecuteExW */}
        <path d="M 314 212 H 382" fill="none" stroke="#1e293b" strokeWidth="4" />
        <path
          className="g1-bus-1"
          d="M 314 212 H 382"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="2.8"
          strokeDasharray="130"
          markerEnd="url(#g1-arrow-amber)"
        />
        <circle className="g1-orb-1" cx="316" cy="212" r="5.5" fill="#fef08a" filter="url(#g1-soft-glow)" />

        {/* COLUMN 2: WINDOWS SHELL HANDOFF (explorer.exe PID 4412) */}
        <g className="g1-shell-gate">
          <rect x="390" y="48" width="208" height="328" rx="12" fill="#0c1528" stroke="#38bdf8" strokeWidth="1.8" />
          <rect x="390" y="48" width="208" height="32" rx="12" fill="#0c4a6e" />
          <text x="494" y="69" textAnchor="middle" fill="#e0f2fe" fontSize="11" fontFamily={FONT} fontWeight="700">
            02 · SHELL HANDOFF
          </text>

          <rect x="406" y="98" width="176" height="66" rx="8" fill="#0f172a" stroke="#38bdf8" />
          <text x="494" y="120" textAnchor="middle" fill="#f8fafc" fontSize="12.5" fontFamily={FONT} fontWeight="700">
            explorer.exe
          </text>
          <text x="494" y="139" textAnchor="middle" fill="#7dd3fc" fontSize="10.5" fontFamily={FONT}>
            PID 4412 · PPID 1120
          </text>
          <text x="494" y="155" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily={FONT}>
            Medium Integrity Shell
          </text>

          {/* ShellExecuteExW Call Box */}
          <rect x="406" y="180" width="176" height="72" rx="8" fill="#172554" stroke="#60a5fa" />
          <text x="494" y="201" textAnchor="middle" fill="#bae6fd" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            ShellExecuteExW()
          </text>
          <text x="494" y="220" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
            .msc -&gt; MSCFile Assoc
          </text>
          <text x="494" y="238" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily={FONT}>
            System32\mmc.exe &quot;%1&quot;
          </text>

          {/* Signed Allow-List Bypass Box */}
          <rect x="406" y="268" width="176" height="90" rx="8" fill="#052e16" stroke="#4ade80" strokeWidth="1.4" />
          <text x="494" y="290" textAnchor="middle" fill="#86efac" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            TRUSTED CREST PASS
          </text>
          <text x="494" y="312" textAnchor="middle" fill="#dcfce7" fontSize="10" fontFamily={FONT}>
            Microsoft Signed EXE
          </text>
          <text x="494" y="330" textAnchor="middle" fill="#dcfce7" fontSize="10" fontFamily={FONT}>
            Lives in C:\Windows\
          </text>
          <text x="494" y="346" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontFamily={FONT}>
            System32\mmc.exe
          </text>
        </g>

        {/* DIRECTIONAL CONDUIT 2: Explorer -> Signed mmc.exe */}
        <path d="M 598 212 H 666" fill="none" stroke="#1e293b" strokeWidth="4" />
        <path
          className="g1-bus-2"
          d="M 598 212 H 666"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.8"
          strokeDasharray="130"
          markerEnd="url(#g1-arrow-cyan)"
        />
        <circle className="g1-orb-2" cx="600" cy="212" r="5.5" fill="#bae6fd" filter="url(#g1-soft-glow)" />

        {/* COLUMN 3: SIGNED MMC.EXE HOST (PID 6148) + CRAFTED XML STRINGTABLE */}
        <g className="g1-mmc-shell">
          <rect x="674" y="48" width="498" height="328" rx="12" fill="#0b1324" stroke="#64748b" strokeWidth="2" />
          {/* Realistic Windows MMC Title Bar */}
          <rect x="674" y="48" width="498" height="32" rx="12" fill="#1e293b" />
          <circle cx="694" cy="64" r="5" fill="#4ade80" />
          <text x="708" y="69" fill="#f8fafc" fontSize="11.5" fontFamily={FONT} fontWeight="700">
            03 · C:\Windows\System32\mmc.exe · PID 6148
          </text>
          <text x="1156" y="69" textAnchor="end" fill="#86efac" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            SIGNED MS
          </text>

          {/* XML Console Tree & Crafted StringTable Card */}
          <g className="g1-xml-card cutaway-guts">
            <rect x="692" y="96" width="462" height="176" rx="9" fill="#1a0d18" stroke="#fb7185" strokeWidth="2" />
            <rect x="692" y="96" width="462" height="28" rx="9" fill="#4c0519" />
            <text x="708" y="114" fill="#fecdd3" fontSize="11" fontFamily={FONT} fontWeight="700">
              CRAFTED XML · &lt;MMC_ConsoleFile&gt; -&gt; &lt;StringTable&gt;
            </text>

            <text x="708" y="144" fill="#94a3b8" fontSize="11" fontFamily={FONT}>
              &lt;StringTables&gt;&lt;StringTable&gt;
            </text>
            <text x="720" y="166" fill="#e2e8f0" fontSize="11" fontFamily={FONT}>
              &lt;String ID=&quot;3&quot; Refs=&quot;1&quot;&gt;
            </text>
            <g className="g1-uri-highlight">
              <rect x="716" y="176" width="424" height="58" rx="6" fill="#2e1018" stroke="#fbbf24" strokeWidth="1.4" />
              <text x="728" y="198" fill="#fbbf24" fontSize="11.5" fontFamily={FONT} fontWeight="700">
                res://C:\Windows\System32\apds.dll/redirect.html
              </text>
              <text x="728" y="220" fill="#38bdf8" fontSize="11.5" fontFamily={FONT} fontWeight="700">
                #target=javascript:eval(atob(&quot;...&quot;))
              </text>
            </g>
            <text x="720" y="256" fill="#94a3b8" fontSize="10.5" fontFamily={FONT}>
              &lt;/String&gt;  -&gt; Loaded into Embedded MSHTML Help Pane
            </text>
          </g>

          {/* Embedded MSHTML Target Bar */}
          <rect x="692" y="286" width="462" height="72" rx="8" fill="#0f172a" stroke="#1e3a5f" strokeWidth="1.4" />
          <text x="708" y="309" fill="#7dd3fc" fontSize="11" fontFamily={FONT} fontWeight="700">
            HOST PROCESS STATE (PRE-XSS)
          </text>
          <text x="708" y="330" fill="#e2e8f0" fontSize="10.5" fontFamily={FONT}>
            • Zero powershell.exe / cmd.exe / wscript.exe spawned
          </text>
          <text x="708" y="348" fill="#fbbf24" fontSize="10.5" fontFamily={FONT}>
            • Next (Step #2): MSHTML navigates to built-in apds.dll XSS
          </text>
        </g>

        {/* VERTICAL TELEMETRY TAP: mmc.exe -> Sysmon EID 1 Comparison */}
        <path d="M 922 376 V 420" fill="none" stroke="#1e293b" strokeWidth="3.5" />
        <path
          className="g1-bus-3"
          d="M 922 376 V 420"
          fill="none"
          stroke="#4ade80"
          strokeWidth="2.5"
          strokeDasharray="240"
          markerEnd="url(#g1-arrow-emerald)"
        />
        <circle className="g1-orb-3" cx="922" cy="378" r="5" fill="#86efac" filter="url(#g1-soft-glow)" />

        {/* BOTTOM WITNESS: EXPECTED VS OBSERVED SYSMON EID 1 */}
        <g className="g1-det-expected">
          <rect x="28" y="426" width="460" height="72" rx="10" fill="#052e16" stroke="#4ade80" strokeWidth="1.6" />
          <text x="46" y="450" fill="#86efac" fontSize="11" fontFamily={FONT} fontWeight="700">
            EXPECTED LEGITIMATE MMC CONSOLE PATH
          </text>
          <text x="46" y="476" fill="#dcfce7" fontSize="12" fontFamily={FONT}>
            mmc.exe &quot;C:\Windows\System32\services.msc&quot;
          </text>
        </g>

        <g className="g1-det-mismatch">
          <circle cx="518" cy="462" r="20" fill="#7f1d1d" stroke="#fb7185" strokeWidth="2" filter="url(#g1-soft-glow)" />
          <text x="518" y="469" textAnchor="middle" fill="#fecdd3" fontSize="20" fontFamily={FONT} fontWeight="700">
            ≠
          </text>
        </g>

        <g className="g1-det-observed">
          <rect x="548" y="426" width="624" height="72" rx="10" fill="#451a03" stroke="#fbbf24" strokeWidth="2" />
          <text x="566" y="450" fill="#fde68a" fontSize="11" fontFamily={FONT} fontWeight="700">
            SIGMA ALERT · SYSMON EID 1 (ProcessCreate) + EID 15
          </text>
          <text x="566" y="476" fill="#fef3c7" fontSize="11.5" fontFamily={FONT}>
            mmc.exe (6148) opens \Downloads\sccm-update.msc (ZoneId=3) · Block .msc
          </text>
        </g>

        {/* Live Forensic Trace */}
        <text className="clip-label" x="28" y="524" fill="#64748b" fontSize="10" fontFamily={FONT} letterSpacing="0.14em">
          SYSCALL &amp; TELEMETRY TRACE
        </text>
        {[
          ['g1-log-0', 'Sysmon EID 15: sccm-update.msc:Zone.Identifier created in C:\\Users\\m.patel\\Downloads\\ (ZoneId=3)'],
          ['g1-log-1', 'Sysmon EID 1: explorer.exe (4412) -> ShellExecuteExW -> System32\\mmc.exe (PID 6148)'],
          ['g1-log-2', 'XML StringTable directs embedded MSHTML frame to res://C:\\Windows\\System32\\apds.dll/redirect.html'],
          ['g1-log-3', 'Defense: Sigma flags user-writable .msc paths; block .msc at gateway & apply MSRC CVE-2024-43572'],
        ].map(([cls, text], idx) => (
          <text
            key={cls}
            className={`g1-log ${cls}`}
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
