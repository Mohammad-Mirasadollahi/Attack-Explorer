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
    title: 'Crafted sccm-update.msc archive arrives in user Downloads folder (Zone.Identifier = 3)',
    story: 'A gilded administrative filing folder enters the mailroom tray carrying the building’s own console seal.',
    technical: 'User extracts sccm-update.msc from phishing archive into C:\\Users\\m.patel\\Downloads\\, bypassing Office macro blocks.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Double-click invokes Microsoft-signed C:\\Windows\\System32\\mmc.exe (PID 6148)',
    story: 'Security guards wave the folder straight onto the official management switchboard desk without ringing an alarm.',
    technical: 'explorer.exe calls ShellExecuteExW spawning trusted System32\\mmc.exe with sccm-update.msc as argument (Sysmon EID 1).',
  },
  {
    id: 2,
    tag: '03',
    title: 'mmc.exe parses crafted XML StringTable pointing MSHTML to res://apds.dll/redirect.html',
    story: 'Flipping open the gilded cover exposes a glowing amber index card aimed straight at an old glass prism.',
    technical: 'StringTable entry injects res://C:\\Windows\\System32\\apds.dll/redirect.html#target=javascript:... into the MMC snap-in view.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Early defense: Sigma Sysmon EID 1 flags mmc.exe opening .msc from Downloads/Temp',
    story: 'Mailroom rules and desk monitors flag any administrative ledger arriving from outside public folders.',
    technical: 'Block .msc attachments at email gateways, patch CVE-2024-43572, and alert on mmc.exe parsing user-writable paths.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'MSC LURE', transform: 'scale(1.24) translate(110px, -12px)' },
  { id: 'MMC PARSE', transform: 'scale(1.24) translate(0px, -12px)' },
  { id: 'EID 1 RULE', transform: 'scale(1.24) translate(-110px, -12px)' },
];

export function GrimStep1MscApdsClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.g1-lure'), { x: -64, opacity: 0.3 });
    tl.set(q('.g1-arr1'), { strokeDasharray: 160, strokeDashoffset: 160 });
    tl.set(q('.g1-xml'), { scale: 0.82, opacity: 0, transformOrigin: '155px 86px' });
    tl.set(q('.g1-arr2'), { strokeDasharray: 160, strokeDashoffset: 160 });
    tl.set(q('.g1-det'), { y: 14, opacity: 0.2 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.g1-lure'), { x: 0, opacity: 1, duration: clipPace.travel, ease: 'power2.out' }, 'b0');

    tl.addLabel('b1', `+=${clipPace.hold}`).call(() => setBeat(1), [], 'b1');
    tl.to(q('.g1-arr1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b1');

    tl.addLabel('b2', `+=${clipPace.hold}`).call(() => setBeat(2), [], 'b2');
    tl.to(q('.g1-xml'), { scale: 1, opacity: 1, duration: 0.85, ease: 'back.out(1.5)' }, 'b2');

    tl.addLabel('b3', `+=${clipPace.hold}`).call(() => setBeat(3), [], 'b3');
    tl.to(q('.g1-arr2'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b3');
    tl.to(q('.g1-det'), { y: 0, opacity: 1, stagger: 0.2, duration: 0.75, ease: 'power2.out' }, 'b3+=0.2');

    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-grim-step1"
      stageLabel="STEP 01 · WEAPONIZED .MSC & SIGNED MMC.EXE LAUNCH"
      mitreId="T1218.014"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="w-full h-full select-none" aria-label="Step 1 GrimResource weaponized msc launch blueprint">
        <FilmBackdrop prefix="g1" />

        <g transform="translate(28, 20)">
          <rect width="1144" height="44" rx="8" fill="#0d182b" stroke="#92400e" strokeWidth="1.5" />
          <rect x="0" y="0" width="8" height="44" rx="4" fill="#f59e0b" />
          <text x="22" y="27" fill="#f8fafc" fontFamily={FONT} fontSize="13" fontWeight="700">
            HOST: WKS-OPS-22 (10.24.18.42) · SIGNED PROXY: C:\Windows\System32\mmc.exe
          </text>
          <text x="1124" y="27" textAnchor="end" fill="#fcd34d" fontFamily={FONT} fontSize="12" fontWeight="700">
            CVE-2024-43572 · SYSMON EID 1 &amp; 15
          </text>
        </g>

        {/* COLUMN 1: ARCHIVE LURE */}
        <g transform="translate(36, 92)">
          <rect width="318" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#fbbf24" fontFamily={FONT} fontSize="12" fontWeight="800">
            01 · PHISHING .MSC LURE
          </text>
          <line x1="18" y1="42" x2="300" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(20, 68)">
            <g className="g1-lure">
              <rect width="278" height="142" rx="10" fill="#23190d" stroke="#f59e0b" strokeWidth="2" />
              <text x="16" y="28" fill="#fde68a" fontFamily={FONT} fontSize="12" fontWeight="800">
                sccm-update.msc
              </text>
              <text x="16" y="54" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                Path: Users\m.patel\Downloads\
              </text>
              <text x="16" y="76" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                ADS: Zone.Identifier (ZoneId=3)
              </text>
              <text x="16" y="98" fill="#cbd5e1" fontFamily={FONT} fontSize="10.5">
                Format: MMC XML Console File
              </text>
              <text x="16" y="122" fill="#34d399" fontFamily={FONT} fontSize="10.5">
                Bypasses Office Macro Blocks
              </text>
            </g>
          </g>

          <rect x="20" y="240" width="278" height="156" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1" />
          <text x="32" y="266" fill="#38bdf8" fontFamily={FONT} fontSize="11" fontWeight="700">
            SHELL ASSOCIATION HANDOFF
          </text>
          <text x="32" y="292" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
            Parent: explorer.exe (PID 4412)
          </text>
          <text x="32" y="314" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
            API: ShellExecuteExW(.msc)
          </text>
          <text x="32" y="336" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
            Child: System32\mmc.exe (6148)
          </text>
          <text x="32" y="358" fill="#94a3b8" fontFamily={FONT} fontSize="10">
            Signature: Microsoft Windows
          </text>
          <text x="32" y="380" fill="#94a3b8" fontFamily={FONT} fontSize="10">
            Integrity: Medium (CORP\m.patel)
          </text>
        </g>

        <path className="g1-arr1" d="M 358 296 L 418 296" stroke="#f59e0b" strokeWidth="3.5" fill="none" strokeLinecap="round" />

        {/* COLUMN 2: MMC XML STRINGTABLE */}
        <g transform="translate(422, 92)">
          <rect width="346" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#fb7185" fontFamily={FONT} fontSize="12" fontWeight="800">
            02 · CRAFTED XML STRINGTABLE
          </text>
          <line x1="18" y1="42" x2="328" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(18, 66)">
            <g className="g1-xml">
              <rect width="310" height="176" rx="10" fill="#1e1222" stroke="#e11d48" strokeWidth="2" />
              <text x="14" y="28" fill="#fda4af" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                &lt;MMC_ConsoleFile&gt; -&gt; StringTable
              </text>
              <text x="14" y="54" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                &lt;String ID=&quot;3&quot;&gt;
              </text>
              <text x="14" y="78" fill="#fbbf24" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                res://C:\Windows\System32\
              </text>
              <text x="14" y="100" fill="#fb7185" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                apds.dll/redirect.html#target=
              </text>
              <text x="14" y="122" fill="#38bdf8" fontFamily={FONT} fontSize="10.5">
                javascript:eval(atob(&quot;...&quot;))
              </text>
              <text x="14" y="148" fill="#94a3b8" fontFamily={FONT} fontSize="10">
                &lt;/String&gt; -&gt; MSHTML Help Pane
              </text>
            </g>
          </g>

          <rect x="18" y="264" width="310" height="136" rx="8" fill="#0f172a" stroke="#1e3a5f" strokeWidth="1.2" />
          <text x="30" y="290" fill="#7dd3fc" fontFamily={FONT} fontSize="11" fontWeight="800">
            WHY MMC.EXE EVADES ALLOW-LISTS
          </text>
          <text x="30" y="314" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
            • Signed Microsoft System32 Binary
          </text>
          <text x="30" y="336" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
            • Embeds Legacy MSHTML Engine
          </text>
          <text x="30" y="358" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
            • Zero External Script Binary Yet
          </text>
          <text x="30" y="380" fill="#94a3b8" fontFamily={FONT} fontSize="10">
            • Next: apds.dll Local Zone XSS
          </text>
        </g>

        <path className="g1-arr2" d="M 772 296 L 830 296" stroke="#10b981" strokeWidth="3.5" fill="none" strokeLinecap="round" />

        {/* COLUMN 3: EARLY DETECTION */}
        <g transform="translate(834, 92)">
          <rect width="330" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#34d399" fontFamily={FONT} fontSize="12" fontWeight="800">
            03 · SYSMON EID 1 &amp; POLICY
          </text>
          <line x1="18" y1="42" x2="312" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(18, 66)">
            <g className="g1-det">
              <rect width="294" height="136" rx="9" fill="#17241e" stroke="#10b981" strokeWidth="1.8" />
              <text x="14" y="28" fill="#6ee7b7" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                SIGMA · USER-PATH .MSC HUNT
              </text>
              <text x="14" y="54" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                Image: *\mmc.exe
              </text>
              <text x="14" y="76" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                Cmd: *\Downloads\*.msc
              </text>
              <text x="14" y="98" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                Or:  *\AppData\Local\Temp\*.msc
              </text>
              <text x="14" y="120" fill="#34d399" fontFamily={FONT} fontSize="10.5">
                Level: HIGH (Initial Access)
              </text>
            </g>
          </g>

          <g transform="translate(18, 224)">
            <g className="g1-det">
              <rect width="294" height="174" rx="9" fill="#1e1b2e" stroke="#a855f7" strokeWidth="1.5" />
              <text x="14" y="28" fill="#d8b4fe" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                HARDENING CONTROLS
              </text>
              <text x="14" y="56" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                1. Block .msc at Email Gateway
              </text>
              <text x="14" y="82" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                2. Apply MSRC CVE-2024-43572
              </text>
              <text x="14" y="108" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                3. Restrict .msc via WDAC / GPO
              </text>
              <text x="14" y="134" fill="#34d399" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                4. Inspect Zone.Identifier = 3
              </text>
            </g>
          </g>
        </g>

        <g transform="translate(28, 540)">
          <rect width="1144" height="72" rx="10" fill="#0b1322" stroke="#1e293b" strokeWidth="1.5" />
          <text x="20" y="30" fill="#fbbf24" fontFamily={FONT} fontSize="12" fontWeight="800">
            GROUNDED FORENSIC TAKEAWAY · ELASTIC SECURITY LABS &amp; MITRE T1218.014
          </text>
          <text x="20" y="54" fill="#cbd5e1" fontFamily={FONT} fontSize="11">
            Trusted System32\mmc.exe parses untrusted XML .msc consoles from user folders; blocking .msc ingress breaks GrimResource early.
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
