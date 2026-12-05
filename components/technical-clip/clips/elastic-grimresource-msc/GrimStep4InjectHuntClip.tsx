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
    title: 'PASTELOADER spawns sacrificial dllhost.exe (PID 7320) to outlive mmc.exe closure',
    story:
      'Knowing the employee will soon shut the blank filing folder, the airborne crimson engine opens a sealed courier booth next door.',
    technical:
      'mmc.exe (PID 6148) spawns C:\\Windows\\System32\\dllhost.exe /Processid:{3E5FC7F9-9A51-4367-9063-A120244FBEC7} (PID 7320).',
  },
  {
    id: 1,
    tag: '02',
    title: 'Shared RwSection (NtCreateSection + NtMapViewOfSection) maps 312 KB Cobalt Strike Beacon',
    story:
      'A glowing crimson twin locker glides across the overhead transfer rail into the courier booth, turning its interior hot crimson.',
    technical:
      'PASTELOADER creates a 312 KB shared section and maps views into local & remote dllhost.exe @ 0x0000021908400000 (Sysmon EID 10 · 0x1FFFFF).',
  },
  {
    id: 2,
    tag: '03',
    title: 'Injected dllhost.exe opens TLS 1.3 HTTPS C2 beacon to 198.51.100.84:443',
    story:
      'Wearing the courier’s clean official uniform, the booth’s rooftop radio mast begins pulsing encrypted signals past the front gate.',
    technical:
      'Cobalt Strike runs FC 48 83 E4 shellcode via indirect syscalls & WinHttpConnect("198.51.100.84", 443), surviving mmc.exe termination.',
  },
  {
    id: 3,
    tag: '04',
    title: 'SOC KQL Triad Hunt & MSRC CVE-2024-43572 patch permanently neutralize GrimResource',
    story:
      'Watchtower inspectors lock an emerald beam onto the impossible prism-chute-and-gears trail and seal the switchboard flaw forever.',
    technical:
      'KQL correlates mmc.exe + apds.dll + jscript.dll + clr.dll + Sysmon EID 10 into dllhost.exe; MSRC CVE-2024-43572 & WDAC close the vector.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'RWSECTION', transform: 'scale(1.34) translate(15%, 6%)' },
  { id: 'DLLHOST C2', transform: 'scale(1.34) translate(0%, 6%)' },
  { id: 'KQL & PATCH', transform: 'scale(1.34) translate(-15%, 6%)' },
];

export function GrimStep4InjectHuntClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });

    gsap.set(q('.g4-src-box'), { x: -24, autoAlpha: 0.35 });
    gsap.set(q('.g4-bus-1'), { strokeDashoffset: 140 });
    gsap.set(q('.g4-orb-1'), { x: 0, autoAlpha: 0 });
    gsap.set(q('.g4-section-bridge'), { scale: 0.85, autoAlpha: 0, transformOrigin: '50% 50%' });
    gsap.set(q('.g4-bus-2'), { strokeDashoffset: 140 });
    gsap.set(q('.g4-orb-2'), { y: 0, autoAlpha: 0 });
    gsap.set(q('.g4-dllhost'), { scale: 0.9, autoAlpha: 0.2, transformOrigin: '50% 50%' });
    gsap.set(q('.g4-c2-wave'), { scale: 0.5, autoAlpha: 0, transformOrigin: '50% 50%' });
    gsap.set(q('.g4-bus-3'), { strokeDashoffset: 140 });
    gsap.set(q('.g4-orb-3'), { x: 0, autoAlpha: 0 });
    gsap.set(q('.g4-kql-card'), { y: 14, autoAlpha: 0.15 });
    gsap.set(q('.g4-log'), { x: -10, autoAlpha: 0 });

    const log = (sel: string, at: string | number) =>
      tl.to(q(sel), { autoAlpha: 1, x: 0, duration: 0.35 }, at);

    // Beat 0: PASTELOADER inside mmc.exe spawns sacrificial dllhost.exe
    tl.addLabel('beat0', 0);
    tl.call(() => setBeat(0), [], 'beat0');
    tl.to(q('.g4-src-box'), { x: 0, autoAlpha: 1, duration: clipPace.travel, ease: 'power2.out' }, 'beat0');
    log('.g4-log-0', 'beat0+=0.85');
    tl.to({}, { duration: clipPace.hold });

    // Beat 1: Shared RwSection maps Cobalt Strike into dllhost.exe
    tl.addLabel('beat1');
    tl.call(() => setBeat(1), [], 'beat1');
    tl.set(q('.g4-orb-1'), { autoAlpha: 1, x: 0 }, 'beat1');
    tl.to(q('.g4-bus-1'), { strokeDashoffset: 0, duration: 0.65, ease: 'none' }, 'beat1');
    tl.to(q('.g4-orb-1'), { x: 74, duration: 0.65, ease: 'none' }, 'beat1');
    tl.to(q('.g4-orb-1'), { autoAlpha: 0, duration: 0.15 }, 'beat1+=0.65');
    tl.to(q('.g4-section-bridge'), { scale: 1, autoAlpha: 1, duration: 0.6, ease: 'back.out(1.5)' }, 'beat1+=0.35');
    tl.set(q('.g4-orb-2'), { autoAlpha: 1, y: 0 }, 'beat1+=0.7');
    tl.to(q('.g4-bus-2'), { strokeDashoffset: 0, duration: 0.55, ease: 'none' }, 'beat1+=0.7');
    tl.to(q('.g4-orb-2'), { y: 42, duration: 0.55, ease: 'none' }, 'beat1+=0.7');
    tl.to(q('.g4-orb-2'), { autoAlpha: 0, duration: 0.15 }, 'beat1+=1.25');
    tl.to(q('.g4-dllhost'), { scale: 1, autoAlpha: 1, duration: 0.65, ease: 'back.out(1.4)' }, 'beat1+=0.95');
    log('.g4-log-1', 'beat1+=1.25');
    tl.to({}, { duration: clipPace.hold });

    // Beat 2: dllhost.exe beacons TLS 1.3 HTTPS C2 to 198.51.100.84:443
    tl.addLabel('beat2');
    tl.call(() => setBeat(2), [], 'beat2');
    tl.to(q('.g4-c2-wave'), { scale: 1, autoAlpha: 1, stagger: 0.18, duration: 0.65, ease: 'power2.out' }, 'beat2');
    log('.g4-log-2', 'beat2+=0.8');
    tl.to({}, { duration: clipPace.hold });

    // Beat 3: Watchtower KQL triad + MSRC CVE-2024-43572 lock on
    tl.addLabel('beat3');
    tl.call(() => setBeat(3), [], 'beat3');
    tl.set(q('.g4-orb-3'), { autoAlpha: 1, x: 0 }, 'beat3');
    tl.to(q('.g4-bus-3'), { strokeDashoffset: 0, duration: 0.65, ease: 'none' }, 'beat3');
    tl.to(q('.g4-orb-3'), { x: 74, duration: 0.65, ease: 'none' }, 'beat3');
    tl.to(q('.g4-orb-3'), { autoAlpha: 0, duration: 0.15 }, 'beat3+=0.65');
    tl.to(q('.g4-kql-card'), { y: 0, autoAlpha: 1, stagger: 0.22, duration: 0.6, ease: 'power2.out' }, 'beat3+=0.35');
    log('.g4-log-3', 'beat3+=0.95');
    tl.to({}, { duration: clipPace.end });

    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-grim-step4"
      stageLabel="STEP #4 · RWSECTION INJECTION INTO DLLHOST.EXE & KQL HUNT"
      mitreId="T1055.002"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full select-none"
        role="img"
        aria-label="Step 4 RwSection cross-process injection from mmc.exe into dllhost.exe hosting Cobalt Strike Beacon TLS 1.3 C2 caught by KQL triad hunt and MSRC CVE-2024-43572"
      >
        <FilmBackdrop prefix="g4" />

        {/* Header */}
        <text className="clip-label" x="28" y="28" fill="#6ee7b7" fontSize="11.5" fontFamily={FONT} fontWeight="700" letterSpacing="0.12em">
          STEP #4 · SHARED RWSECTION MIGRATION &amp; SOC KQL CONTAINMENT (T1055.002)
        </text>
        <text x="1172" y="28" textAnchor="end" fill="#94a3b8" fontSize="11.5" fontFamily={FONT}>
          mmc.exe (6148) -&gt; dllhost.exe (7320) · MSRC CVE-2024-43572
        </text>

        {/* COLUMN 1: SOURCE PROCESS (mmc.exe PID 6148 + PASTELOADER) */}
        <g className="g4-src-box">
          <rect x="28" y="48" width="298" height="442" rx="12" fill="#180d14" stroke="#f43f5e" strokeWidth="1.8" />
          <rect x="28" y="48" width="298" height="32" rx="12" fill="#881337" />
          <text x="44" y="69" fill="#ffe4e6" fontSize="11.5" fontFamily={FONT} fontWeight="700">
            01 · SOURCE: MMC.EXE (6148)
          </text>

          <rect x="44" y="96" width="266" height="174" rx="8" fill="#23101a" stroke="#e11d48" strokeWidth="1.5" />
          <text x="56" y="120" fill="#fda4af" fontSize="11.5" fontFamily={FONT} fontWeight="700">
            PASTELOADER INJECTION API
          </text>
          <text x="56" y="146" fill="#f8fafc" fontSize="10.5" fontFamily={FONT}>
            1. CreateProcess(&quot;dllhost.exe&quot;)
          </text>
          <text x="56" y="170" fill="#fbbf24" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            2. NtCreateSection(312 KB RWX)
          </text>
          <text x="56" y="194" fill="#38bdf8" fontSize="10.5" fontFamily={FONT}>
            3. NtMapViewOfSection(Local)
          </text>
          <text x="56" y="218" fill="#fb7185" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            4. NtMapViewOfSection(Remote)
          </text>
          <text x="56" y="246" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
            Skips noisy WriteProcessMemory
          </text>

          {/* Sysmon EID 10 Artifact Box */}
          <rect x="44" y="286" width="266" height="188" rx="8" fill="#0b1120" stroke="#f59e0b" strokeWidth="1.4" />
          <text x="56" y="310" fill="#fde68a" fontSize="11" fontFamily={FONT} fontWeight="700">
            SYSMON EID 10 (ProcessAccess)
          </text>
          <text x="56" y="336" fill="#e2e8f0" fontSize="10.5" fontFamily={FONT}>
            Source: System32\mmc.exe (6148)
          </text>
          <text x="56" y="360" fill="#7dd3fc" fontSize="10.5" fontFamily={FONT}>
            Target: dllhost.exe (PID 7320)
          </text>
          <text x="56" y="384" fill="#fb7185" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            Access: 0x1FFFFF (ALL_ACCESS)
          </text>
          <text x="56" y="408" fill="#fbbf24" fontSize="10" fontFamily={FONT}>
            CallTrace: ntdll | KERNELBASE |
          </text>
          <text x="56" y="428" fill="#fb7185" fontSize="10" fontFamily={FONT} fontWeight="700">
            clr.dll | UNKNOWN(1E422010000)
          </text>
          <text x="56" y="454" fill="#94a3b8" fontSize="9.5" fontFamily={FONT}>
            Unbacked CLR caller stack exposed
          </text>
        </g>

        {/* DIRECTIONAL CONDUIT 1: mmc.exe -> Shared RwSection Kernel Object */}
        <path d="M 326 146 H 408" fill="none" stroke="#1e293b" strokeWidth="4.5" />
        <path
          className="g4-bus-1"
          d="M 326 146 H 408"
          fill="none"
          stroke="#fb7185"
          strokeWidth="3"
          strokeDasharray="140"
          markerEnd="url(#g4-arrow-rose)"
        />
        <circle className="g4-orb-1" cx="328" cy="146" r="5.5" fill="#fecdd3" filter="url(#g4-soft-glow)" />

        {/* COLUMN 2: KERNEL SHARED RWSECTION + INJECTED DLLHOST.EXE BEACON */}
        <rect x="416" y="48" width="372" height="442" rx="12" fill="#0b1524" stroke="#38bdf8" strokeWidth="2" />
        <rect x="416" y="48" width="372" height="32" rx="12" fill="#0c4a6e" />
        <text x="432" y="69" fill="#e0f2fe" fontSize="11.5" fontFamily={FONT} fontWeight="700">
          02 · SHARED RWSECTION -&gt; DLLHOST.EXE
        </text>

        {/* Kernel Shared Section Bridge */}
        <g className="g4-section-bridge cutaway-guts">
          <rect x="434" y="96" width="336" height="96" rx="9" fill="#2b1707" stroke="#fbbf24" strokeWidth="1.8" />
          <text x="448" y="120" fill="#fde68a" fontSize="11" fontFamily={FONT} fontWeight="800">
            KERNEL SHARED SECTION · RwSection (312 KB)
          </text>
          <text x="448" y="144" fill="#fef3c7" fontSize="10.5" fontFamily={FONT}>
            Twin View: Local mmc.exe &lt;=&gt; Remote dllhost.exe
          </text>
          <text x="448" y="168" fill="#fb7185" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            Shellcode: FC 48 83 E4 F0 E8 C8 00 (Beacon)
          </text>
        </g>

        {/* VERTICAL DIRECTIONAL CONDUIT 2: Shared Section -> dllhost.exe */}
        <path d="M 602 192 V 242" fill="none" stroke="#1e293b" strokeWidth="4" />
        <path
          className="g4-bus-2"
          d="M 602 192 V 242"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="2.8"
          strokeDasharray="140"
          markerEnd="url(#g4-arrow-amber)"
        />
        <circle className="g4-orb-2" cx="602" cy="194" r="5" fill="#fef08a" filter="url(#g4-soft-glow)" />

        {/* Sacrificial COM Surrogate dllhost.exe (PID 7320) */}
        <g className="g4-dllhost">
          <rect x="434" y="248" width="336" height="226" rx="9" fill="#101c2e" stroke="#38bdf8" strokeWidth="2" />
          <rect x="434" y="248" width="336" height="28" rx="9" fill="#1e3a5f" />
          <text x="448" y="267" fill="#bae6fd" fontSize="11" fontFamily={FONT} fontWeight="700">
            dllhost.exe · PID 7320 (COM SURROGATE)
          </text>

          <text x="448" y="298" fill="#cbd5e1" fontSize="9.5" fontFamily={FONT}>
            /Processid:{'{'}3E5FC7F9-9A51-4367-9063-A120244FBEC7{'}'}
          </text>
          <text x="448" y="322" fill="#fb7185" fontSize="11" fontFamily={FONT} fontWeight="700">
            Mapped View: 0x0000021908400000 (RWX)
          </text>
          <text x="448" y="344" fill="#e2e8f0" fontSize="10.5" fontFamily={FONT}>
            Survives when employee closes mmc.exe UI
          </text>

          {/* Animated Outbound TLS 1.3 C2 Beacon Strip */}
          <rect x="448" y="362" width="308" height="96" rx="8" fill="#230d18" stroke="#f43f5e" strokeWidth="1.6" />
          <text x="462" y="384" fill="#fda4af" fontSize="10.5" fontFamily={FONT} fontWeight="800">
            OUTBOUND COVERT C2 BEACON
          </text>
          <text x="462" y="408" fill="#fef3c7" fontSize="11.5" fontFamily={FONT} fontWeight="700">
            WinHttpConnect(&quot;198.51.100.84&quot;, 443)
          </text>
          <text x="462" y="430" fill="#7dd3fc" fontSize="10" fontFamily={FONT}>
            TLS 1.3 Malleable HTTPS · Indirect Syscalls
          </text>
          <g className="g4-c2-wave">
            <circle cx="728" cy="408" r="16" fill="none" stroke="#f43f5e" strokeWidth="1.6" opacity="0.55" />
            <circle cx="728" cy="408" r="9" fill="none" stroke="#fb7185" strokeWidth="2" />
            <circle cx="728" cy="408" r="4" fill="#fda4af" filter="url(#g4-soft-glow)" />
          </g>
        </g>

        {/* DIRECTIONAL CONDUIT 3: dllhost.exe -> SOC KQL & MSRC Patch */}
        <path d="M 788 314 H 870" fill="none" stroke="#1e293b" strokeWidth="4.5" />
        <path
          className="g4-bus-3"
          d="M 788 314 H 870"
          fill="none"
          stroke="#4ade80"
          strokeWidth="3"
          strokeDasharray="140"
          markerEnd="url(#g4-arrow-emerald)"
        />
        <circle className="g4-orb-3" cx="790" cy="314" r="5.5" fill="#86efac" filter="url(#g4-soft-glow)" />

        {/* COLUMN 3: SOC KQL TRIAD HUNT & MSRC CVE-2024-43572 CONTAINMENT */}
        <rect x="878" y="48" width="294" height="442" rx="12" fill="#0a1614" stroke="#10b981" strokeWidth="1.8" />
        <rect x="878" y="48" width="294" height="32" rx="12" fill="#064e3b" />
        <text x="894" y="69" fill="#a7f3d0" fontSize="11.5" fontFamily={FONT} fontWeight="700">
          03 · KQL HUNT &amp; MSRC FIX
        </text>

        <g className="g4-kql-card cutaway-guts">
          <rect x="894" y="96" width="262" height="178" rx="9" fill="#0b1f1a" stroke="#10b981" strokeWidth="1.8" />
          <text x="908" y="120" fill="#6ee7b7" fontSize="11" fontFamily={FONT} fontWeight="800">
            DEFENDER / SIEM KQL QUERY
          </text>
          <text x="908" y="144" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
            DeviceImageLoadEvents
          </text>
          <text x="908" y="166" fill="#f8fafc" fontSize="10" fontFamily={FONT}>
            | where InitiatingProcess =~ &quot;mmc.exe&quot;
          </text>
          <text x="908" y="188" fill="#fbbf24" fontSize="10" fontFamily={FONT} fontWeight="700">
            | where LoadedDlls has &quot;apds.dll&quot;
          </text>
          <text x="908" y="210" fill="#fb7185" fontSize="10" fontFamily={FONT} fontWeight="700">
            and (has &quot;jscript.dll&quot; or &quot;clr.dll&quot;)
          </text>
          <text x="908" y="236" fill="#34d399" fontSize="10" fontFamily={FONT}>
            + Sysmon EID 10 (mmc -&gt; dllhost)
          </text>
          <text x="908" y="256" fill="#a7f3d0" fontSize="9.5" fontFamily={FONT}>
            Catches GrimResource regardless of C2
          </text>
        </g>

        <g className="g4-kql-card">
          <rect x="894" y="290" width="262" height="184" rx="9" fill="#171329" stroke="#a855f7" strokeWidth="1.6" />
          <text x="908" y="314" fill="#d8b4fe" fontSize="11" fontFamily={FONT} fontWeight="800">
            PERMANENT CONTAINMENT
          </text>
          <text x="908" y="342" fill="#f8fafc" fontSize="10.5" fontFamily={FONT}>
            1. Patch MSRC CVE-2024-43572
          </text>
          <text x="908" y="368" fill="#f8fafc" fontSize="10.5" fontFamily={FONT}>
            2. Kill PIDs 6148 &amp; 7320 + Dump
          </text>
          <text x="908" y="394" fill="#fbbf24" fontSize="10.5" fontFamily={FONT}>
            3. Block 198.51.100.84:443
          </text>
          <text x="908" y="420" fill="#34d399" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            4. Enforce WDAC / ASR on .msc
          </text>
          <text x="908" y="450" fill="#94a3b8" fontSize="9.5" fontFamily={FONT}>
            Blocks untrusted console execution
          </text>
        </g>

        {/* Live Forensic Trace */}
        <text className="clip-label" x="28" y="524" fill="#64748b" fontSize="10" fontFamily={FONT} letterSpacing="0.14em">
          SYSCALL &amp; TELEMETRY TRACE
        </text>
        {[
          ['g4-log-0', 'PASTELOADER spawns sacrificial System32\\dllhost.exe (PID 7320) to survive mmc.exe closure'],
          ['g4-log-1', 'NtCreateSection + NtMapViewOfSection maps 312 KB RwSection into PID 7320 @ 0x21908400000 (EID 10 0x1FFFFF)'],
          ['g4-log-2', 'Injected dllhost.exe executes Cobalt Strike Beacon and opens TLS 1.3 C2 to 198.51.100.84:443'],
          ['g4-log-3', 'KQL correlates mmc.exe (apds.dll + jscript.dll + clr.dll) & MSRC CVE-2024-43572 seals the vulnerability'],
        ].map(([cls, text], idx) => (
          <text
            key={cls}
            className={`g4-log ${cls}`}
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
