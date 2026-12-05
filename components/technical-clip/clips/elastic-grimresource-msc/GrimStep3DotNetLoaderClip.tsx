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
    title: 'Reflected JScript decodes Base64 DotNetToJScript gadget into System.IO.MemoryStream',
    story:
      'Encoded paper strips unwind from the spool and feed smoothly into the brass clockwork folding press inside the desk.',
    technical:
      'ActiveXObject calls FromBase64Transform inside mmc.exe (PID 6148), loading serialized bytes into System.IO.MemoryStream with zero disk writes.',
  },
  {
    id: 1,
    tag: '02',
    title: 'BinaryFormatter.Deserialize_2 forces native mmc.exe to load clr.dll and mscorlib',
    story:
      'Twin clockwork rollers spin up, unfolding flat encoded strips into a complete running crimson engine right in thin air.',
    technical:
      'System.Runtime.Serialization.Formatters.Binary.BinaryFormatter::Deserialize_2 bootstraps .NET v4.0.30319 (clr.dll + mscorlib.ni.dll) in RAM.',
  },
  {
    id: 2,
    tag: '03',
    title: 'PASTELOADER .NET assembly hydrates at 0x000001E422010000 (256 KB unbacked RAM)',
    story:
      'The glass-domed inspection workbench beneath stays spotless — zero executable files or metal scraps ever touch disk.',
    technical:
      'Unbacked MEM_PRIVATE RWX region (4D 5A 50 41 53 54 45 4C · MZPASTELOADER) runs full P/Invoke & indirect syscalls in memory.',
  },
  {
    id: 3,
    tag: '04',
    title: '.NET Runtime ETW Event ID 152 + Sysmon EID 7 (clr.dll) & YARA expose fileless load',
    story:
      'Overhead inspection sensors record the sudden airborne machine even though the physical workbench below holds zero stray parts.',
    technical:
      'DotNETRuntime ETW EID 152 logs PasteLoader (AssemblyFlags=Dynamic, FilePath=<EMPTY>) alongside Sysmon EID 7 clr.dll load and AMSI .NET 4.8+.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'STREAM', transform: 'scale(1.34) translate(15%, 6%)' },
  { id: 'CLR HYDRATE', transform: 'scale(1.34) translate(0%, 6%)' },
  { id: 'ETW 152', transform: 'scale(1.34) translate(-15%, 6%)' },
];

export function GrimStep3DotNetLoaderClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });

    gsap.set(q('.g3-stream-box'), { x: -24, autoAlpha: 0.3 });
    gsap.set(q('.g3-bus-1'), { strokeDashoffset: 130 });
    gsap.set(q('.g3-orb-1'), { x: 0, autoAlpha: 0 });
    gsap.set(q('.g3-gear-a'), { rotate: 0, svgOrigin: '546 164' });
    gsap.set(q('.g3-gear-b'), { rotate: 0, svgOrigin: '600 164' });
    gsap.set(q('.g3-ram-block'), { scale: 0.78, autoAlpha: 0, transformOrigin: '50% 50%' });
    gsap.set(q('.g3-disk-clean'), { autoAlpha: 0.35 });
    gsap.set(q('.g3-bus-2'), { strokeDashoffset: 130 });
    gsap.set(q('.g3-orb-2'), { x: 0, autoAlpha: 0 });
    gsap.set(q('.g3-etw-card'), { y: 14, autoAlpha: 0.15 });
    gsap.set(q('.g3-log'), { x: -10, autoAlpha: 0 });

    const log = (sel: string, at: string | number) =>
      tl.to(q(sel), { autoAlpha: 1, x: 0, duration: 0.35 }, at);

    // Beat 0: Base64 MemoryStream feeds from JScript
    tl.addLabel('beat0', 0);
    tl.call(() => setBeat(0), [], 'beat0');
    tl.to(q('.g3-stream-box'), { x: 0, autoAlpha: 1, duration: clipPace.travel, ease: 'power2.out' }, 'beat0');
    log('.g3-log-0', 'beat0+=0.85');
    tl.to({}, { duration: clipPace.hold });

    // Beat 1: Stream crosses into BinaryFormatter.Deserialize_2 gears -> clr.dll loads
    tl.addLabel('beat1');
    tl.call(() => setBeat(1), [], 'beat1');
    tl.set(q('.g3-orb-1'), { autoAlpha: 1, x: 0 }, 'beat1');
    tl.to(q('.g3-bus-1'), { strokeDashoffset: 0, duration: 0.7, ease: 'none' }, 'beat1');
    tl.to(q('.g3-orb-1'), { x: 74, duration: 0.7, ease: 'none' }, 'beat1');
    tl.to(q('.g3-orb-1'), { autoAlpha: 0, duration: 0.15 }, 'beat1+=0.7');
    tl.to(q('.g3-gear-a'), { rotate: 240, duration: clipPace.teach, ease: 'power1.inOut' }, 'beat1+=0.2');
    tl.to(q('.g3-gear-b'), { rotate: -240, duration: clipPace.teach, ease: 'power1.inOut' }, 'beat1+=0.2');
    log('.g3-log-1', 'beat1+=0.95');
    tl.to({}, { duration: clipPace.hold });

    // Beat 2: PASTELOADER hydrates in unbacked MEM_PRIVATE RAM while NTFS disk stays empty
    tl.addLabel('beat2');
    tl.call(() => setBeat(2), [], 'beat2');
    tl.to(q('.g3-ram-block'), { scale: 1, autoAlpha: 1, duration: 0.75, ease: 'back.out(1.5)' }, 'beat2');
    tl.to(q('.g3-disk-clean'), { autoAlpha: 1, duration: 0.55 }, 'beat2+=0.4');
    log('.g3-log-2', 'beat2+=0.8');
    tl.to({}, { duration: clipPace.hold });

    // Beat 3: ETW EID 152 + Sysmon EID 7 + YARA / AMSI lock on
    tl.addLabel('beat3');
    tl.call(() => setBeat(3), [], 'beat3');
    tl.set(q('.g3-orb-2'), { autoAlpha: 1, x: 0 }, 'beat3');
    tl.to(q('.g3-bus-2'), { strokeDashoffset: 0, duration: 0.7, ease: 'none' }, 'beat3');
    tl.to(q('.g3-orb-2'), { x: 74, duration: 0.7, ease: 'none' }, 'beat3');
    tl.to(q('.g3-orb-2'), { autoAlpha: 0, duration: 0.15 }, 'beat3+=0.7');
    tl.to(q('.g3-etw-card'), { y: 0, autoAlpha: 1, stagger: 0.22, duration: 0.6, ease: 'power2.out' }, 'beat3+=0.35');
    log('.g3-log-3', 'beat3+=0.95');
    tl.to({}, { duration: clipPace.end });

    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-grim-step3"
      stageLabel="STEP #3 · DOTNETTOJSCRIPT & FILELESS CLR LOAD"
      mitreId="T1620"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full select-none"
        role="img"
        aria-label="Step 3 DotNetToJScript Base64 MemoryStream feeding BinaryFormatter Deserialize_2 to hydrate unbacked PASTELOADER in mmc.exe RAM with zero disk files and caught by ETW EID 152"
      >
        <FilmBackdrop prefix="g3" />

        {/* Header */}
        <text className="clip-label" x="28" y="28" fill="#d8b4fe" fontSize="11.5" fontFamily={FONT} fontWeight="700" letterSpacing="0.12em">
          STEP #3 · REFLECTIVE .NET CLR DESERIALIZATION IN RAM (T1620 · ZERO DISK WRITE)
        </text>
        <text x="1172" y="28" textAnchor="end" fill="#94a3b8" fontSize="11.5" fontFamily={FONT}>
          mmc.exe (PID 6148) -&gt; clr.dll + mscorlib · .NET ETW EID 152
        </text>

        {/* COLUMN 1: BASE64 MEMORYSTREAM SPOOL */}
        <g className="g3-stream-box">
          <rect x="28" y="48" width="298" height="442" rx="12" fill="#13100b" stroke="#f59e0b" strokeWidth="1.8" />
          <rect x="28" y="48" width="298" height="32" rx="12" fill="#451a03" />
          <text x="44" y="69" fill="#fde68a" fontSize="11.5" fontFamily={FONT} fontWeight="700">
            01 · BASE64 MEMORYSTREAM
          </text>

          {/* Encoded Paper Tape Visual */}
          <rect x="44" y="96" width="266" height="92" rx="8" fill="#291a04" stroke="#fbbf24" strokeWidth="1.5" />
          <text x="56" y="118" fill="#fde68a" fontSize="11" fontFamily={FONT} fontWeight="700">
            ActiveXObject (JScript Heap)
          </text>
          <text x="56" y="140" fill="#fef3c7" fontSize="10" fontFamily={FONT}>
            AAEAAAD/////AQAAAAAAAAAMAgAAA...
          </text>
          <text x="56" y="160" fill="#fbbf24" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            FromBase64Transform()
          </text>
          <text x="56" y="178" fill="#38bdf8" fontSize="10.5" fontFamily={FONT}>
            -&gt; System.IO.MemoryStream
          </text>

          {/* Bridge Explanation */}
          <rect x="44" y="204" width="266" height="134" rx="8" fill="#0b1120" stroke="#334155" />
          <text x="56" y="228" fill="#7dd3fc" fontSize="11" fontFamily={FONT} fontWeight="700">
            WHY DOTNETTOJSCRIPT?
          </text>
          <text x="56" y="252" fill="#e2e8f0" fontSize="10.5" fontFamily={FONT}>
            • JScript lacks raw Win32 APIs
          </text>
          <text x="56" y="276" fill="#e2e8f0" fontSize="10.5" fontFamily={FONT}>
            • ActiveX loads .NET serializer
          </text>
          <text x="56" y="300" fill="#fbbf24" fontSize="10.5" fontFamily={FONT}>
            • Unlocks P/Invoke &amp; Nt* syscalls
          </text>
          <text x="56" y="324" fill="#34d399" fontSize="10.5" fontFamily={FONT}>
            • Zero EXE ever touches NTFS
          </text>

          {/* YARA Static Signature Box */}
          <rect x="44" y="352" width="266" height="122" rx="8" fill="#1e152d" stroke="#a855f7" strokeWidth="1.4" />
          <text x="56" y="374" fill="#d8b4fe" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            YARA STATIC RULE MATCH
          </text>
          <text x="56" y="398" fill="#e2e8f0" fontSize="10" fontFamily={FONT}>
            $xml   = &quot;&lt;MMC_ConsoleFile&quot;
          </text>
          <text x="56" y="418" fill="#fb7185" fontSize="10" fontFamily={FONT}>
            $apds  = &quot;apds.dll/redirect.html&quot;
          </text>
          <text x="56" y="438" fill="#fbbf24" fontSize="10" fontFamily={FONT}>
            $bf    = &quot;BinaryFormatter&quot;
          </text>
          <text x="56" y="458" fill="#38bdf8" fontSize="10" fontFamily={FONT}>
            $deser = &quot;Deserialize_2&quot;
          </text>
        </g>

        {/* DIRECTIONAL CONDUIT 1: Stream -> BinaryFormatter Press */}
        <path d="M 326 164 H 408" fill="none" stroke="#1e293b" strokeWidth="4.5" />
        <path
          className="g3-bus-1"
          d="M 326 164 H 408"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="3"
          strokeDasharray="130"
          markerEnd="url(#g3-arrow-amber)"
        />
        <circle className="g3-orb-1" cx="328" cy="164" r="5.5" fill="#fef08a" filter="url(#g3-soft-glow)" />

        {/* COLUMN 2: BINARYFORMATTER CLOCKWORK HYDRATOR -> UNBACKED RAM vs EMPTY DISK */}
        <rect x="416" y="48" width="372" height="442" rx="12" fill="#130d1d" stroke="#a855f7" strokeWidth="2" />
        <rect x="416" y="48" width="372" height="32" rx="12" fill="#581c87" />
        <text x="432" y="69" fill="#f3e8ff" fontSize="11.5" fontFamily={FONT} fontWeight="700">
          02 · BINARYFORMATTER -&gt; RAM vs DISK
        </text>

        {/* Meshed Deserializer Gears (BinaryFormatter.Deserialize_2) */}
        <rect x="434" y="96" width="336" height="114" rx="9" fill="#1e132b" stroke="#c084fc" strokeWidth="1.5" />
        <g className="g3-gear-a">
          <circle cx="546" cy="164" r="24" fill="#3b1d5e" stroke="#fbbf24" strokeWidth="3.5" strokeDasharray="7 4" />
          <circle cx="546" cy="164" r="8" fill="#fbbf24" />
        </g>
        <g className="g3-gear-b">
          <circle cx="600" cy="164" r="24" fill="#3b1d5e" stroke="#38bdf8" strokeWidth="3.5" strokeDasharray="7 4" />
          <circle cx="600" cy="164" r="8" fill="#38bdf8" />
        </g>
        <text x="602" y="118" textAnchor="middle" fill="#e9d5ff" fontSize="11.5" fontFamily={FONT} fontWeight="800">
          BinaryFormatter.Deserialize_2()
        </text>
        <text x="646" y="158" fill="#fde68a" fontSize="10.5" fontFamily={FONT} fontWeight="700">
          clr.dll
        </text>
        <text x="646" y="176" fill="#7dd3fc" fontSize="10.5" fontFamily={FONT}>
          + mscorlib
        </text>
        <text x="448" y="158" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
          v4.0.30319
        </text>
        <text x="448" y="176" fill="#fb7185" fontSize="10" fontFamily={FONT}>
          In-Process
        </text>

        {/* Airborne Unbacked MEM_PRIVATE RAM Block (PASTELOADER) */}
        <g className="g3-ram-block cutaway-guts">
          <rect x="434" y="224" width="336" height="148" rx="9" fill="#2c0c19" stroke="#f43f5e" strokeWidth="2" filter="url(#g3-soft-glow)" />
          <rect x="434" y="224" width="336" height="26" rx="9" fill="#881337" />
          <text x="448" y="241" fill="#ffe4e6" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            AIRBORNE UNBACKED RAM · PASTELOADER
          </text>
          <text x="448" y="272" fill="#f8fafc" fontSize="12" fontFamily={FONT} fontWeight="700">
            Base: 0x000001E422010000 · 256 KB
          </text>
          <text x="448" y="295" fill="#fbbf24" fontSize="11" fontFamily={FONT} fontWeight="700">
            Type: MEM_PRIVATE · Protect: RWX
          </text>
          <text x="448" y="318" fill="#fda4af" fontSize="10.5" fontFamily={FONT}>
            Hex: 4D 5A 50 41 53 54 45 4C (MZPASTELOADER)
          </text>
          <text x="448" y="342" fill="#7dd3fc" fontSize="10.5" fontFamily={FONT}>
            Next: Decrypt Beacon &amp; Map into dllhost.exe
          </text>
          <text x="448" y="362" fill="#94a3b8" fontSize="9.5" fontFamily={FONT}>
            (Suspends completely in RAM — no PE file on disk)
          </text>
        </g>

        {/* Empty Glass-Domed NTFS Disk Surface Underneath */}
        <g className="g3-disk-clean">
          <rect x="434" y="388" width="336" height="86" rx="9" fill="#052e16" stroke="#10b981" strokeWidth="1.8" strokeDasharray="5 3" />
          <text x="450" y="412" fill="#6ee7b7" fontSize="11" fontFamily={FONT} fontWeight="800">
            NTFS DISK WORKBENCH · SPOTLESS / EMPTY
          </text>
          <text x="450" y="436" fill="#dcfce7" fontSize="11" fontFamily={FONT}>
            Backing FilePath: &lt;EMPTY — 0 BYTES WRITTEN&gt;
          </text>
          <text x="450" y="458" fill="#34d399" fontSize="10" fontFamily={FONT}>
            File-based AV scanners see no dropped .exe or .dll
          </text>
        </g>

        {/* DIRECTIONAL CONDUIT 2: CLR Load -> ETW EID 152 & AMSI */}
        <path d="M 788 296 H 870" fill="none" stroke="#1e293b" strokeWidth="4.5" />
        <path
          className="g3-bus-2"
          d="M 788 296 H 870"
          fill="none"
          stroke="#4ade80"
          strokeWidth="3"
          strokeDasharray="130"
          markerEnd="url(#g3-arrow-emerald)"
        />
        <circle className="g3-orb-2" cx="790" cy="296" r="5.5" fill="#86efac" filter="url(#g3-soft-glow)" />

        {/* COLUMN 3: .NET RUNTIME ETW EID 152 + SYSMON EID 7 + AMSI */}
        <rect x="878" y="48" width="294" height="442" rx="12" fill="#0a1614" stroke="#10b981" strokeWidth="1.8" />
        <rect x="878" y="48" width="294" height="32" rx="12" fill="#064e3b" />
        <text x="894" y="69" fill="#a7f3d0" fontSize="11.5" fontFamily={FONT} fontWeight="700">
          03 · ETW 152 &amp; AMSI HUNT
        </text>

        <g className="g3-etw-card cutaway-guts">
          <rect x="894" y="96" width="262" height="178" rx="9" fill="#0b1f1a" stroke="#10b981" strokeWidth="1.8" />
          <text x="908" y="120" fill="#6ee7b7" fontSize="11" fontFamily={FONT} fontWeight="800">
            DOTNETRUNTIME ETW EID 152
          </text>
          <text x="908" y="144" fill="#f8fafc" fontSize="10.5" fontFamily={FONT}>
            Event:   AssemblyLoad
          </text>
          <text x="908" y="168" fill="#f8fafc" fontSize="10.5" fontFamily={FONT}>
            Process: mmc.exe (PID 6148)
          </text>
          <text x="908" y="192" fill="#fb7185" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            Name:    PasteLoader v1.0.0.0
          </text>
          <text x="908" y="216" fill="#fbbf24" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            Flags:   Dynamic (No FilePath)
          </text>
          <text x="908" y="242" fill="#34d399" fontSize="10" fontFamily={FONT}>
            Smoking gun for reflective CLR
          </text>
        </g>

        <g className="g3-etw-card">
          <rect x="894" y="290" width="262" height="184" rx="9" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="908" y="314" fill="#7dd3fc" fontSize="11" fontFamily={FONT} fontWeight="800">
            CORRELATED DEFENSES
          </text>
          <text x="908" y="340" fill="#e2e8f0" fontSize="10.5" fontFamily={FONT}>
            1. Sysmon EID 7: clr.dll loaded
          </text>
          <text x="926" y="358" fill="#fbbf24" fontSize="10" fontFamily={FONT}>
            inside signed mmc.exe
          </text>
          <text x="908" y="386" fill="#e2e8f0" fontSize="10.5" fontFamily={FONT}>
            2. AMSI (.NET 4.8+) scans raw
          </text>
          <text x="926" y="404" fill="#fbbf24" fontSize="10" fontFamily={FONT}>
            Assembly.Load byte buffer
          </text>
          <text x="908" y="432" fill="#34d399" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            3. Catches PASTELOADER pre-C2
          </text>
        </g>

        {/* Live Forensic Trace */}
        <text className="clip-label" x="28" y="524" fill="#64748b" fontSize="10" fontFamily={FONT} letterSpacing="0.14em">
          SYSCALL &amp; TELEMETRY TRACE
        </text>
        {[
          ['g3-log-0', 'JScript ActiveXObject decodes Base64 DotNetToJScript payload into System.IO.MemoryStream'],
          ['g3-log-1', 'BinaryFormatter::Deserialize_2 forces mmc.exe (6148) to load clr.dll & mscorlib.ni.dll'],
          ['g3-log-2', 'PASTELOADER hydrates at 0x000001E422010000 (256 KB MEM_PRIVATE RWX) — zero bytes on disk'],
          ['g3-log-3', 'Microsoft-Windows-DotNETRuntime EID 152 logs dynamic PasteLoader load with empty backing file path'],
        ].map(([cls, text], idx) => (
          <text
            key={cls}
            className={`g3-log ${cls}`}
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
