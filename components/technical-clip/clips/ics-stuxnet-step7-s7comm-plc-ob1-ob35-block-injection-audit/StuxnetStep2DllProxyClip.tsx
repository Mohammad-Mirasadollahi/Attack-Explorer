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
    title: 'Stuxnet renames legitimate Siemens s7otbxdx.dll to s7otbxsx.dll inside System32',
    story: 'The original teal factory coupler is unbolted from the copper trunk line and slid one slot to the right so nothing breaks.',
    technical: 'Sysmon EID 11 captures file relocation of Siemens-signed s7otbxdx.dll -> s7otbxsx.dll on ENG-WS01.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Unsigned 109-export proxy s7otbxdx.dll drops into the canonical Siemens search path',
    story: 'A hollow brass splitter shim drops straight into the opened gap and clamps onto both ends of the copper line.',
    technical: 'When engineers launch S7tgtopx.exe (STEP 7), Windows loads the unsigned proxy DLL first (MITRE T1574.001).',
  },
  {
    id: 2,
    tag: '03',
    title: '16 of 109 exports (including s7blk_read / s7blk_write) hook live PLC reads and writes',
    story: 'Routine blueprints pass cleanly through the splitter, while hidden gears filter out every counterfeit rule card during inspection.',
    technical: '93 exports forward untouched to s7otbxsx.dll; 16 hooked APIs strip injected OB1/OB35/DB890 blocks whenever STEP 7 reads the PLC.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Sysmon Event ID 7 (ImageLoad) flags Signed=false on s7otbxdx.dll inside S7tgtopx.exe',
    story: 'An independent signature monitor beside the bench spots that the gleaming brass shim lacks the factory manufacturer seal.',
    technical: 'Hunting S7tgtopx.exe loading unsigned s7otbxdx.dll or presence of sibling s7otbxsx.dll immediately exposes the hijack.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'RENAME SHIFT', transform: 'scale(1.24) translate(100px, -12px)' },
  { id: 'BRASS PROXY', transform: 'scale(1.24) translate(0px, -12px)' },
  { id: 'EID 7 AUDIT', transform: 'scale(1.24) translate(-100px, -12px)' },
];

export function StuxnetStep2DllProxyClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.stx2-orig-dll'), { x: -165 });
    tl.set(q('.stx2-proxy-shim'), { y: -92, opacity: 0 });
    tl.set(q('.stx2-hook-wire'), { strokeDasharray: 200, strokeDashoffset: 200 });
    tl.set(q('.stx2-eid7'), { opacity: 0.22, y: 10 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.stx2-orig-dll'), { x: 0, duration: clipPace.travel, ease: 'power2.inOut' }, 'b0');

    tl.addLabel('b1', `+=${clipPace.hold}`).call(() => setBeat(1), [], 'b1');
    tl.to(q('.stx2-proxy-shim'), { y: 0, opacity: 1, duration: clipPace.travel, ease: 'back.out(1.4)' }, 'b1');

    tl.addLabel('b2', `+=${clipPace.hold}`).call(() => setBeat(2), [], 'b2');
    tl.to(q('.stx2-hook-wire'), { strokeDashoffset: 0, stagger: 0.18, duration: clipPace.teach * 0.7, ease: 'power2.out' }, 'b2');

    tl.addLabel('b3', `+=${clipPace.hold}`).call(() => setBeat(3), [], 'b3');
    tl.to(q('.stx2-eid7'), { opacity: 1, y: 0, duration: 0.85, ease: 'power2.out' }, 'b3');

    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-stuxnet-step2"
      stageLabel="STEP 02 · s7otbxdx.dll PROXY INTERCEPTION"
      mitreId="T1574.001"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="w-full h-full select-none" aria-label="Step 2 Stuxnet s7otbxdx.dll proxy interception technical blueprint">
        <FilmBackdrop prefix="stx2" />

        {/* TOP TELEMETRY BANNER */}
        <g transform="translate(28, 20)">
          <rect width="1144" height="44" rx="8" fill="#0d182b" stroke="#0f766e" strokeWidth="1.5" />
          <rect x="0" y="0" width="8" height="44" rx="4" fill="#f59e0b" />
          <text x="22" y="27" fill="#f8fafc" fontFamily={FONT} fontSize="13.5" fontWeight="700">
            PROCESS: S7tgtopx.exe (SIMATIC STEP 7)  ·  PATH: C:\Windows\System32\
          </text>
          <text x="1124" y="27" textAnchor="end" fill="#fcd34d" fontFamily={FONT} fontSize="12.5" fontWeight="700">
            T1574.001 · SYSMON EID 7 / 11
          </text>
        </g>

        {/* STEP 7 CALLER NODE */}
        <g transform="translate(36, 98)">
          <rect width="236" height="414" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#38bdf8" fontFamily={FONT} fontSize="12.5" fontWeight="800">
            STEP 7 CLIENT
          </text>
          <line x1="18" y1="42" x2="218" y2="42" stroke="#1e293b" strokeWidth="1" />
          <rect x="18" y="64" width="200" height="84" rx="8" fill="#0f2336" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="118" y="96" textAnchor="middle" fill="#f8fafc" fontFamily={FONT} fontSize="13" fontWeight="800">
            S7tgtopx.exe
          </text>
          <text x="118" y="122" textAnchor="middle" fill="#7dd3fc" fontFamily={FONT} fontSize="10.5">
            Loads s7otbxdx.dll
          </text>
          <rect x="18" y="176" width="200" height="214" rx="8" fill="#0f172a" stroke="#1e293b" strokeWidth="1" />
          <text x="30" y="204" fill="#fbbf24" fontFamily={FONT} fontSize="11" fontWeight="700">
            ENGINEER QUERIES:
          </text>
          <text x="30" y="232" fill="#cbd5e1" fontFamily={FONT} fontSize="10.5">
            • s7blk_read(OB1)
          </text>
          <text x="30" y="258" fill="#cbd5e1" fontFamily={FONT} fontSize="10.5">
            • s7blk_findfirst()
          </text>
          <text x="30" y="284" fill="#cbd5e1" fontFamily={FONT} fontSize="10.5">
            • s7blk_write()
          </text>
          <text x="30" y="318" fill="#34d399" fontFamily={FONT} fontSize="10.5">
            Result shown in GUI:
          </text>
          <text x="30" y="340" fill="#6ee7b7" fontFamily={FONT} fontSize="10.5" fontWeight="700">
            &quot;OB1 CLEAN (412B)&quot;
          </text>
          <text x="30" y="366" fill="#94a3b8" fontFamily={FONT} fontSize="10">
            (Malicious blocks hidden!)
          </text>
        </g>

        {/* INLINE SPLICE STAGE: PROXY SHIM + RENAMED ORIGINAL */}
        <g transform="translate(306, 98)">
          <rect width="538" height="414" rx="12" fill="#0c1525" stroke="#475569" strokeWidth="1.5" />
          <text x="18" y="30" fill="#fbbf24" fontFamily={FONT} fontSize="12.5" fontWeight="800">
            INLINE DLL PROXY SPLICE (109 EXPORTS)
          </text>
          <line x1="18" y1="42" x2="520" y2="42" stroke="#1e293b" strokeWidth="1" />

          {/* Wire from STEP 7 -> Proxy */}
          <path className="stx2-hook-wire" d="M 0 184 L 40 184" stroke="#f59e0b" strokeWidth="3.5" fill="none" />

          {/* Hollow Brass Proxy Shim (s7otbxdx.dll) */}
          <g transform="translate(34, 88)">
            <g className="stx2-proxy-shim">
              <rect width="218" height="202" rx="10" fill="#291b0a" stroke="#f59e0b" strokeWidth="2.2" />
              <rect x="0" y="0" width="218" height="32" rx="8" fill="#b45309" />
              <text x="109" y="21" textAnchor="middle" fill="#fffbeb" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                s7otbxdx.dll [PROXY]
              </text>
              <text x="14" y="58" fill="#fda4af" fontFamily={FONT} fontSize="11" fontWeight="700">
                Signed: FALSE (Unsigned!)
              </text>
              <text x="14" y="84" fill="#fde68a" fontFamily={FONT} fontSize="10.5">
                • 16 Hooked Functions:
              </text>
              <text x="22" y="106" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                s7blk_read  -&gt; Strip OB35
              </text>
              <text x="22" y="128" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                s7blk_write -&gt; Inject OB1
              </text>
              <text x="14" y="156" fill="#34d399" fontFamily={FONT} fontSize="10.5">
                • 93 Pass-through exports
              </text>
              <text x="14" y="180" fill="#94a3b8" fontFamily={FONT} fontSize="10">
                Forwards to s7otbxsx.dll
              </text>
            </g>
          </g>

          {/* Wire Proxy -> Renamed Original */}
          <path className="stx2-hook-wire" d="M 254 184 L 296 184" stroke="#e11d48" strokeWidth="3.5" fill="none" />

          {/* Renamed Original Siemens DLL (s7otbxsx.dll) */}
          <g transform="translate(300, 88)">
            <g className="stx2-orig-dll">
              <rect width="210" height="202" rx="10" fill="#0b2424" stroke="#0f766e" strokeWidth="2" />
              <rect x="0" y="0" width="210" height="32" rx="8" fill="#0f766e" />
              <text x="105" y="21" textAnchor="middle" fill="#f0fdfa" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                s7otbxsx.dll [REAL]
              </text>
              <text x="14" y="58" fill="#6ee7b7" fontFamily={FONT} fontSize="11" fontWeight="700">
                Signed: Siemens AG
              </text>
              <text x="14" y="86" fill="#cbd5e1" fontFamily={FONT} fontSize="10.5">
                Original s7otbxdx.dll
              </text>
              <text x="14" y="108" fill="#cbd5e1" fontFamily={FONT} fontSize="10.5">
                quietly renamed by dropper
              </text>
              <text x="14" y="140" fill="#38bdf8" fontFamily={FONT} fontSize="10.5">
                Talks S7comm TCP/102
              </text>
              <text x="14" y="164" fill="#38bdf8" fontFamily={FONT} fontSize="10.5">
                to S7-315 Controller
              </text>
            </g>
          </g>

          {/* Bottom Call Flow Legend */}
          <rect x="18" y="316" width="502" height="78" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1" />
          <text x="32" y="344" fill="#f8fafc" fontFamily={FONT} fontSize="11.5" fontWeight="700">
            WHY ENGINEERS NEVER SAW THE INJECTION IN STEP 7:
          </text>
          <text x="32" y="370" fill="#cbd5e1" fontFamily={FONT} fontSize="11">
            Any infected workstation reads PLC blocks through the unsigned shim, which masks OB1/OB35.
          </text>
        </g>

        {/* COLUMN 3: SYSMON EID 7 DETECTION */}
        <g transform="translate(874, 98)">
          <g className="stx2-eid7">
            <rect width="290" height="414" rx="12" fill="#131024" stroke="#a855f7" strokeWidth="1.8" />
            <text x="18" y="30" fill="#d8b4fe" fontFamily={FONT} fontSize="12.5" fontWeight="800">
              SYSMON EID 7 · ALERT
            </text>
            <line x1="18" y1="42" x2="272" y2="42" stroke="#3b0764" strokeWidth="1" />

            <rect x="16" y="62" width="258" height="170" rx="8" fill="#090d1a" stroke="#7e22ce" strokeWidth="1.2" />
            <text x="28" y="88" fill="#fbbf24" fontFamily={FONT} fontSize="11" fontWeight="700">
              EventID: 7 (ImageLoad)
            </text>
            <text x="28" y="114" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
              Image: S7tgtopx.exe
            </text>
            <text x="28" y="138" fill="#fda4af" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              Loaded: s7otbxdx.dll
            </text>
            <text x="28" y="162" fill="#fb7185" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              Signed: false [VIOLATION]
            </text>
            <text x="28" y="186" fill="#7dd3fc" fontFamily={FONT} fontSize="10.5">
              Sibling: s7otbxsx.dll found
            </text>
            <text x="28" y="212" fill="#34d399" fontFamily={FONT} fontSize="10.5">
              Severity: CRITICAL
            </text>

            <rect x="16" y="254" width="258" height="136" rx="8" fill="#0f172a" stroke="#10b981" strokeWidth="1.2" />
            <text x="28" y="280" fill="#6ee7b7" fontFamily={FONT} fontSize="11" fontWeight="800">
              BLUE TEAM REMEDIATION
            </text>
            <text x="28" y="306" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
              1. Audit Siemens Authenticode
            </text>
            <text x="28" y="330" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
              2. Hunt s7otbxsx.dll rename
            </text>
            <text x="28" y="354" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
              3. Audit PLC from clean host
            </text>
          </g>
        </g>

        {/* BOTTOM FOOTER BAR */}
        <g transform="translate(28, 540)">
          <rect width="1144" height="72" rx="10" fill="#0b1322" stroke="#1e293b" strokeWidth="1.5" />
          <text x="20" y="30" fill="#fbbf24" fontFamily={FONT} fontSize="12.5" fontWeight="800">
            GROUNDED FORENSIC TAKEAWAY · MITRE ATT&amp;CK T1574.001 &amp; SYMANTEC DOSSIER
          </text>
          <text x="20" y="54" fill="#cbd5e1" fontFamily={FONT} fontSize="11.5">
            Never trust STEP 7 block readbacks from a potentially infected workstation — verify s7otbxdx.dll signature before inspecting PLCs.
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
