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
    title: 'Obfuscated JScript decodes a Base64 serialized gadget into System.IO.MemoryStream',
    story: 'Encoded paper strips unwind from the spool and feed straight into the brass folding press.',
    technical: 'ActiveXObject instantiates System.IO.MemoryStream inside mmc.exe (PID 6148) holding the DotNetToJScript byte array.',
  },
  {
    id: 1,
    tag: '02',
    title: 'BinaryFormatter.Deserialize_2 forces mmc.exe to load clr.dll and mscorlib',
    story: 'Twin clockwork rollers spin up, unfolding flat strips into a full running crimson engine right in midair.',
    technical: 'DotNetToJScript deserialization bootstraps the .NET CLR inside native mmc.exe without touching disk.',
  },
  {
    id: 2,
    tag: '03',
    title: 'PASTELOADER .NET assembly hydrates at 0x000001E422010000 (256 KB unbacked RAM)',
    story: 'The workbench beneath stays completely spotless — zero metal parts or files ever drop onto disk.',
    technical: 'PASTELOADER executes in MEM_PRIVATE RWX memory with full P/Invoke and indirect syscall capabilities.',
  },
  {
    id: 3,
    tag: '04',
    title: '.NET Runtime ETW Event ID 152 + Sysmon EID 7 (clr.dll) catch the fileless assembly',
    story: 'Overhead inspection telemetry records the airborne machine even though the table below is empty.',
    technical: 'DotNETRuntime EID 152 logs AssemblyLoad for PasteLoader with empty file path alongside clr.dll in mmc.exe.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'MEMORY STREAM', transform: 'scale(1.24) translate(110px, -12px)' },
  { id: 'BINARYFORMATTER', transform: 'scale(1.24) translate(0px, -12px)' },
  { id: 'ETW 152', transform: 'scale(1.24) translate(-110px, -12px)' },
];

export function GrimStep3DotNetLoaderClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.g3-stream'), { x: -42, opacity: 0.3 });
    tl.set(q('.g3-arr1'), { strokeDasharray: 160, strokeDashoffset: 160 });
    tl.set(q('.g3-core'), { scale: 0.72, opacity: 0, transformOrigin: '155px 90px' });
    tl.set(q('.g3-arr2'), { strokeDasharray: 160, strokeDashoffset: 160 });
    tl.set(q('.g3-etw'), { y: 16, opacity: 0.2 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.g3-stream'), { x: 0, opacity: 1, duration: clipPace.travel, ease: 'power2.out' }, 'b0');

    tl.addLabel('b1', `+=${clipPace.hold}`).call(() => setBeat(1), [], 'b1');
    tl.to(q('.g3-arr1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b1');
    tl.to(q('.g3-core'), { scale: 1, opacity: 1, duration: 0.85, ease: 'back.out(1.6)' }, 'b1+=0.2');

    tl.addLabel('b2', `+=${clipPace.hold}`).call(() => setBeat(2), [], 'b2');
    tl.to(q('.g3-arr2'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b2');

    tl.addLabel('b3', `+=${clipPace.hold}`).call(() => setBeat(3), [], 'b3');
    tl.to(q('.g3-etw'), { y: 0, opacity: 1, stagger: 0.2, duration: 0.75, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-grim-step3"
      stageLabel="STEP 03 · DOTNETTOJSCRIPT & FILELESS CLR LOAD"
      mitreId="T1620"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="w-full h-full select-none" aria-label="Step 3 DotNetToJScript BinaryFormatter in-memory CLR load blueprint">
        <FilmBackdrop prefix="g3" />

        <g transform="translate(28, 20)">
          <rect width="1144" height="44" rx="8" fill="#0d182b" stroke="#7e22ce" strokeWidth="1.5" />
          <rect x="0" y="0" width="8" height="44" rx="4" fill="#a855f7" />
          <text x="22" y="27" fill="#f8fafc" fontFamily={FONT} fontSize="13" fontWeight="700">
            IN-MEMORY CLR BRIDGE · mmc.exe (PID 6148) -&gt; clr.dll + PASTELOADER (ZERO DISK FILE)
          </text>
          <text x="1124" y="27" textAnchor="end" fill="#d8b4fe" fontFamily={FONT} fontSize="12" fontWeight="700">
            MITRE T1620 · .NET ETW EID 152
          </text>
        </g>

        {/* COLUMN 1: BASE64 MEMORYSTREAM */}
        <g transform="translate(36, 92)">
          <rect width="318" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#fbbf24" fontFamily={FONT} fontSize="12" fontWeight="800">
            01 · SERIALIZED STREAM
          </text>
          <line x1="18" y1="42" x2="300" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(20, 68)">
            <g className="g3-stream">
              <rect width="278" height="162" rx="10" fill="#23190d" stroke="#f59e0b" strokeWidth="1.8" />
              <text x="14" y="28" fill="#fde68a" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                ActiveXObject In JScript
              </text>
              <text x="14" y="54" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                Base64 -&gt; FromBase64Transform
              </text>
              <text x="14" y="78" fill="#fbbf24" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                System.IO.MemoryStream
              </text>
              <text x="14" y="102" fill="#cbd5e1" fontFamily={FONT} fontSize="10.5">
                Holds serialized .NET gadget
              </text>
              <text x="14" y="128" fill="#34d399" fontFamily={FONT} fontSize="10.5">
                Zero bytes written to NTFS
              </text>
            </g>
          </g>

          <rect x="20" y="256" width="278" height="142" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1" />
          <text x="34" y="284" fill="#38bdf8" fontFamily={FONT} fontSize="11" fontWeight="700">
            WHY DOTNETTOJSCRIPT?
          </text>
          <text x="34" y="310" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
            • JScript lacks Win32 API access
          </text>
          <text x="34" y="334" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
            • BinaryFormatter loads C# code
          </text>
          <text x="34" y="358" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
            • Unlocks P/Invoke &amp; syscalls
          </text>
        </g>

        <path className="g3-arr1" d="M 358 296 L 418 296" stroke="#f59e0b" strokeWidth="3.5" fill="none" strokeLinecap="round" />

        {/* COLUMN 2: BINARYFORMATTER -> PASTELOADER */}
        <g transform="translate(422, 92)">
          <rect width="346" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#d8b4fe" fontFamily={FONT} fontSize="12" fontWeight="800">
            02 · BINARYFORMATTER -&gt; CLR
          </text>
          <line x1="18" y1="42" x2="328" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(18, 66)">
            <g className="g3-core">
              <rect width="310" height="186" rx="10" fill="#1e1226" stroke="#a855f7" strokeWidth="2" />
              <text x="16" y="28" fill="#d8b4fe" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                BinaryFormatter.Deserialize_2()
              </text>
              <text x="16" y="56" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                1. Loads clr.dll + mscorlib.ni.dll
              </text>
              <text x="16" y="80" fill="#fb7185" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                2. Hydrates PASTELOADER (256 KB)
              </text>
              <text x="16" y="104" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                3. Base: 0x000001E422010000 RWX
              </text>
              <text x="16" y="128" fill="#38bdf8" fontFamily={FONT} fontSize="10.5">
                4. Type: MEM_PRIVATE (Unbacked)
              </text>
              <text x="16" y="156" fill="#94a3b8" fontFamily={FONT} fontSize="10">
                Header: 4D 5A (MZPASTELOADER...)
              </text>
            </g>
          </g>

          <rect x="18" y="274" width="310" height="126" rx="8" fill="#0f172a" stroke="#1e3a5f" strokeWidth="1.2" />
          <text x="30" y="300" fill="#7dd3fc" fontFamily={FONT} fontSize="11" fontWeight="800">
            IN-MEMORY CAPABILITIES
          </text>
          <text x="30" y="324" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
            • Decrypts Cobalt Strike Beacon
          </text>
          <text x="30" y="346" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
            • Resolves NtCreateSection / Map
          </text>
          <text x="30" y="368" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
            • Prepares dllhost.exe migration
          </text>
        </g>

        <path className="g3-arr2" d="M 772 296 L 830 296" stroke="#a855f7" strokeWidth="3.5" fill="none" strokeLinecap="round" />

        {/* COLUMN 3: ETW 152 + AMSI + YARA */}
        <g transform="translate(834, 92)">
          <rect width="330" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#34d399" fontFamily={FONT} fontSize="12" fontWeight="800">
            03 · .NET ETW 152 &amp; YARA
          </text>
          <line x1="18" y1="42" x2="312" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(18, 66)">
            <g className="g3-etw">
              <rect width="294" height="148" rx="9" fill="#17241e" stroke="#10b981" strokeWidth="1.8" />
              <text x="14" y="28" fill="#6ee7b7" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                DOTNETRUNTIME ETW EID 152
              </text>
              <text x="14" y="54" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                Process: mmc.exe (PID 6148)
              </text>
              <text x="14" y="78" fill="#fb7185" fontFamily={FONT} fontSize="10.5">
                Assembly: PasteLoader (Dynamic)
              </text>
              <text x="14" y="102" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                FilePath: &lt;EMPTY — IN RAM&gt;
              </text>
              <text x="14" y="126" fill="#34d399" fontFamily={FONT} fontSize="10.5">
                Sysmon EID 7: clr.dll in mmc
              </text>
            </g>
          </g>

          <g transform="translate(18, 234)">
            <g className="g3-etw">
              <rect width="294" height="164" rx="9" fill="#1e1b2e" stroke="#a855f7" strokeWidth="1.5" />
              <text x="14" y="28" fill="#d8b4fe" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                YARA &amp; AMSI .NET 4.8+
              </text>
              <text x="14" y="56" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                • Scan .msc for apds.dll string
              </text>
              <text x="14" y="80" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                • Match BinaryFormatter gadget
              </text>
              <text x="14" y="104" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                • AMSI inspects Assembly.Load
              </text>
              <text x="14" y="132" fill="#34d399" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                Catches fileless CLR before C2
              </text>
            </g>
          </g>
        </g>

        <g transform="translate(28, 540)">
          <rect width="1144" height="72" rx="10" fill="#0b1322" stroke="#1e293b" strokeWidth="1.5" />
          <text x="20" y="30" fill="#d8b4fe" fontFamily={FONT} fontSize="12" fontWeight="800">
            GROUNDED FORENSIC TAKEAWAY · MDSEC DOTNETTOJSCRIPT &amp; .NET ETW EID 152
          </text>
          <text x="20" y="54" fill="#cbd5e1" fontFamily={FONT} fontSize="11">
            Even with zero payload files on disk, loading clr.dll inside mmc.exe and emitting dynamic ETW EID 152 leaves high-signal proof.
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
