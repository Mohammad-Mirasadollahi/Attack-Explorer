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
    title: 'Clean mmc.exe baseline maps only signed SEC_IMAGE pages (0x00007FF7A4100000 · R-X)',
    story:
      'Inside the left glass chamber sits a spotless emerald factory block with locked permissions and zero floating gears or hidden prisms.',
    technical:
      'Standard signed snap-in (services.msc): 1,920 KB SEC_IMAGE R-X (4D 5A 90 00...) with zero apds.dll, zero jscript.dll, and zero clr.dll.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Compromised mmc.exe (PID 6148) holds unbacked MEM_PRIVATE PASTELOADER (256 KB RWX)',
    story:
      'In the center chamber hovers the unlisted crimson engine assembled midair with zero backing file on the workbench.',
    technical:
      '0x000001E422010000 MEM_PRIVATE RWX (4D 5A 50 41 53 54 45 4C · MZPASTELOADER) hydrated by BinaryFormatter (.NET ETW EID 152 empty path).',
  },
  {
    id: 2,
    tag: '03',
    title: 'Sacrificial dllhost.exe (PID 7320) holds 312 KB shared RwSection Cobalt Strike shellcode',
    story:
      'On the right glows the amber twin storage locker slipped into the courier booth so the covert radio survives folder closure.',
    technical:
      '0x0000021908400000 Shared RwSection RWX (FC 48 83 E4 F0 E8 C8 00) mapped by mmc.exe (Sysmon EID 10 · CallTrace: clr.dll|UNKNOWN).',
  },
  {
    id: 3,
    tag: '04',
    title: 'PE-Sieve / Moneta sweep + Sysmon EID 7 & ETW 152 deliver triple forensic proof',
    story:
      'Sweeping the overhead forensic laser across all three chambers locks in the irrefutable proof of fileless compromise.',
    technical:
      'Three-way diff confirms clean SEC_IMAGE vs unbacked dynamic CLR in mmc.exe vs shared RwSection implant in dllhost.exe.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'CLEAN MMC', transform: 'scale(1.34) translate(16%, 6%)' },
  { id: 'UNBACKED CLR', transform: 'scale(1.34) translate(0%, 6%)' },
  { id: 'RWSECTION', transform: 'scale(1.34) translate(-16%, 6%)' },
];

export function GrimMemoryClrDiffClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });

    gsap.set(q('.gm-col1'), { autoAlpha: 0.3, y: 12 });
    gsap.set(q('.gm-col2'), { autoAlpha: 0.2, y: 14 });
    gsap.set(q('.gm-col3'), { autoAlpha: 0.2, y: 14 });
    gsap.set(q('.gm-lock-ok'), { scale: 0.5, autoAlpha: 0, transformOrigin: '50% 50%' });
    gsap.set(q('.gm-flag-clr'), { scale: 0.5, autoAlpha: 0, transformOrigin: '50% 50%' });
    gsap.set(q('.gm-flag-sec'), { scale: 0.5, autoAlpha: 0, transformOrigin: '50% 50%' });
    gsap.set(q('.gm-scan-beam'), { x: 0, autoAlpha: 0 });
    gsap.set(q('.gm-verdict'), { scale: 1.15, autoAlpha: 0, transformOrigin: '50% 50%' });
    gsap.set(q('.gm-log'), { x: -10, autoAlpha: 0 });

    const log = (sel: string, at: string | number) =>
      tl.to(q(sel), { autoAlpha: 1, x: 0, duration: 0.35 }, at);

    // Beat 0: Clean baseline chamber
    tl.addLabel('beat0', 0);
    tl.call(() => setBeat(0), [], 'beat0');
    tl.to(q('.gm-col1'), { autoAlpha: 1, y: 0, duration: clipPace.travel, ease: 'power2.out' }, 'beat0');
    tl.to(q('.gm-lock-ok'), { scale: 1, autoAlpha: 1, duration: 0.5, ease: 'back.out(1.6)' }, 'beat0+=0.55');
    log('.gm-log-0', 'beat0+=0.85');
    tl.to({}, { duration: clipPace.hold });

    // Beat 1: Compromised mmc.exe unbacked CLR chamber
    tl.addLabel('beat1');
    tl.call(() => setBeat(1), [], 'beat1');
    tl.to(q('.gm-col2'), { autoAlpha: 1, y: 0, duration: 0.75, ease: 'power2.out' }, 'beat1');
    tl.to(q('.gm-flag-clr'), { scale: 1, autoAlpha: 1, duration: 0.55, ease: 'back.out(1.7)' }, 'beat1+=0.45');
    log('.gm-log-1', 'beat1+=0.8');
    tl.to({}, { duration: clipPace.hold });

    // Beat 2: Sacrificial dllhost.exe shared RwSection chamber
    tl.addLabel('beat2');
    tl.call(() => setBeat(2), [], 'beat2');
    tl.to(q('.gm-col3'), { autoAlpha: 1, y: 0, duration: 0.75, ease: 'power2.out' }, 'beat2');
    tl.to(q('.gm-flag-sec'), { scale: 1, autoAlpha: 1, duration: 0.55, ease: 'back.out(1.7)' }, 'beat2+=0.45');
    log('.gm-log-2', 'beat2+=0.8');
    tl.to({}, { duration: clipPace.hold });

    // Beat 3: Full-width PE-Sieve / Moneta X-Ray sweep + triple verdict stamp
    tl.addLabel('beat3');
    tl.call(() => setBeat(3), [], 'beat3');
    tl.set(q('.gm-scan-beam'), { autoAlpha: 1, x: 0 }, 'beat3');
    tl.to(q('.gm-scan-beam'), { x: 1106, duration: 1.85, ease: 'none' }, 'beat3');
    tl.to(q('.gm-scan-beam'), { autoAlpha: 0, duration: 0.25 }, 'beat3+=1.85');
    tl.to(q('.gm-verdict'), { scale: 1, autoAlpha: 1, duration: 0.6, ease: 'back.out(1.6)' }, 'beat3+=1.2');
    log('.gm-log-3', 'beat3+=1.35');
    tl.to({}, { duration: clipPace.end });

    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-grim-memory"
      stageLabel="MEMORY FORENSICS · CLEAN MMC vs UNBACKED CLR & RWSECTION"
      mitreId="T1620 / T1055.002"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full select-none"
        role="img"
        aria-label="Three-way memory forensics diff comparing clean signed mmc.exe SEC_IMAGE, unbacked MEM_PRIVATE PASTELOADER CLR in PID 6148, and shared RwSection Cobalt Strike shellcode in dllhost.exe PID 7320"
      >
        <FilmBackdrop prefix="gm" />
        <defs>
          <linearGradient id="gm-beam-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0" />
            <stop offset="55%" stopColor="#d8b4fe" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#f5d0fe" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Header */}
        <text className="clip-label" x="28" y="28" fill="#d8b4fe" fontSize="11.5" fontFamily={FONT} fontWeight="700" letterSpacing="0.12em">
          MEMORY FORENSICS · THREE-WAY VIRTUAL MEMORY DIFF (PID 6148 &amp; PID 7320)
        </text>
        <text x="1172" y="28" textAnchor="end" fill="#94a3b8" fontSize="11.5" fontFamily={FONT}>
          PE-Sieve · Moneta · .NET ETW EID 152 · Sysmon EID 7 / 10
        </text>

        {/* CHAMBER 1: CLEAN SIGNED MMC.EXE BASELINE */}
        <g className="gm-col1">
          <rect x="28" y="48" width="364" height="364" rx="12" fill="#081a14" stroke="#10b981" strokeWidth="2" />
          <rect x="28" y="48" width="364" height="32" rx="12" fill="#064e3b" />
          <text x="44" y="69" fill="#a7f3d0" fontSize="11.5" fontFamily={FONT} fontWeight="700">
            1 · CLEAN MMC.EXE BASELINE
          </text>

          {/* Locked SEC_IMAGE VAD Block */}
          <rect x="44" y="96" width="332" height="114" rx="8" fill="#0c261d" stroke="#34d399" strokeWidth="1.4" />
          <text x="58" y="119" fill="#f8fafc" fontSize="11.5" fontFamily={FONT} fontWeight="700">
            0x00007FF7A4100000 · R-X
          </text>
          <text x="58" y="142" fill="#a7f3d0" fontSize="10.5" fontFamily={FONT}>
            Type: SEC_IMAGE (Disk Backed)
          </text>
          <text x="58" y="164" fill="#cbd5e1" fontSize="10.5" fontFamily={FONT}>
            Size: 1,920 KB · Microsoft Signed
          </text>
          <text x="58" y="190" fill="#34d399" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            HEX: 4D 5A 90 00 03 00 00 00 (MZ)
          </text>

          {/* Sealed Padlock Icon */}
          <g transform="translate(334 114)">
            <g className="gm-lock-ok">
              <path d="M 6 11 v -4 a 6 6 0 0 1 12 0 v 4" fill="none" stroke="#4ade80" strokeWidth="2.4" />
              <rect x="2" y="11" width="20" height="15" rx="2.5" fill="#052e16" stroke="#4ade80" strokeWidth="1.6" />
            </g>
          </g>

          {/* Module Checklist */}
          <rect x="44" y="224" width="332" height="172" rx="8" fill="#09111e" stroke="#1e3a2f" />
          <text x="58" y="248" fill="#6ee7b7" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            SIGNED SNAP-IN MODULE PROFILE
          </text>
          <text x="58" y="274" fill="#dcfce7" fontSize="10.5" fontFamily={FONT}>
            ✓ apds.dll:     ABSENT
          </text>
          <text x="58" y="298" fill="#dcfce7" fontSize="10.5" fontFamily={FONT}>
            ✓ jscript.dll:  ABSENT
          </text>
          <text x="58" y="322" fill="#dcfce7" fontSize="10.5" fontFamily={FONT}>
            ✓ clr.dll:      ABSENT
          </text>
          <text x="58" y="346" fill="#dcfce7" fontSize="10.5" fontFamily={FONT}>
            ✓ ETW EID 152:  NONE
          </text>
          <rect x="58" y="360" width="304" height="24" rx="5" fill="#052e16" stroke="#4ade80" />
          <text x="210" y="376" textAnchor="middle" fill="#86efac" fontSize="10" fontFamily={FONT} fontWeight="700">
            VERDICT: CLEAN BASELINE
          </text>
        </g>

        {/* CHAMBER 2: COMPROMISED MMC.EXE UNBACKED DYNAMIC CLR */}
        <g className="gm-col2">
          <rect x="418" y="48" width="364" height="364" rx="12" fill="#1d0b14" stroke="#f43f5e" strokeWidth="2" />
          <rect x="418" y="48" width="364" height="32" rx="12" fill="#881337" />
          <text x="434" y="69" fill="#ffe4e6" fontSize="11.5" fontFamily={FONT} fontWeight="700">
            2 · COMPROMISED MMC (PID 6148)
          </text>

          {/* Unbacked MEM_PRIVATE RWX VAD Block */}
          <rect x="434" y="96" width="332" height="114" rx="8" fill="#2e0f1d" stroke="#fb7185" strokeWidth="1.6" />
          <text x="448" y="119" fill="#f8fafc" fontSize="11.5" fontFamily={FONT} fontWeight="700">
            0x000001E422010000 · RWX
          </text>
          <text x="448" y="142" fill="#fda4af" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            Type: MEM_PRIVATE (Unbacked!)
          </text>
          <text x="448" y="164" fill="#fbbf24" fontSize="10.5" fontFamily={FONT}>
            Assembly: PASTELOADER · 256 KB
          </text>
          <text x="448" y="190" fill="#fb7185" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            HEX: 4D 5A 50 41 53 54 45 4C
          </text>

          {/* Unlocked Shackle Warning */}
          <g transform="translate(724 114)">
            <g className="gm-flag-clr">
              <path d="M 14 9 a 6 6 0 0 1 9 4" fill="none" stroke="#fb7185" strokeWidth="2.4" />
              <rect x="2" y="11" width="20" height="15" rx="2.5" fill="#7f1d1d" stroke="#fb7185" strokeWidth="1.6" />
            </g>
          </g>

          {/* Anomalous Module Triad */}
          <rect x="434" y="224" width="332" height="172" rx="8" fill="#09111e" stroke="#4c1d2e" />
          <text x="448" y="248" fill="#fda4af" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            IMPOSSIBLE MODULE TRIAD (EID 7)
          </text>
          <text x="448" y="274" fill="#fb7185" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            ✗ apds.dll:     LOADED (DOM XSS)
          </text>
          <text x="448" y="298" fill="#fb7185" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            ✗ jscript.dll:  LOADED (Script)
          </text>
          <text x="448" y="322" fill="#fb7185" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            ✗ clr.dll:      LOADED (v4.0 CLR)
          </text>
          <text x="448" y="346" fill="#fbbf24" fontSize="10.5" fontFamily={FONT}>
            ✗ ETW EID 152:  &lt;EMPTY PATH&gt;
          </text>
          <rect x="448" y="360" width="304" height="24" rx="5" fill="#4c0519" stroke="#fb7185" />
          <text x="600" y="376" textAnchor="middle" fill="#fecdd3" fontSize="10" fontFamily={FONT} fontWeight="700">
            FLAG: UNBACKED DYNAMIC CLR
          </text>
        </g>

        {/* CHAMBER 3: SACRIFICIAL DLLHOST.EXE SHARED RWSECTION */}
        <g className="gm-col3">
          <rect x="808" y="48" width="364" height="364" rx="12" fill="#1b1509" stroke="#f59e0b" strokeWidth="2" />
          <rect x="808" y="48" width="364" height="32" rx="12" fill="#78350f" />
          <text x="824" y="69" fill="#fef3c7" fontSize="11.5" fontFamily={FONT} fontWeight="700">
            3 · DLLHOST.EXE (PID 7320)
          </text>

          {/* Shared RwSection VAD Block */}
          <rect x="824" y="96" width="332" height="114" rx="8" fill="#2a1d0b" stroke="#fbbf24" strokeWidth="1.6" />
          <text x="838" y="119" fill="#f8fafc" fontSize="11.5" fontFamily={FONT} fontWeight="700">
            0x0000021908400000 · RWX
          </text>
          <text x="838" y="142" fill="#fde68a" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            Type: Shared RwSection View
          </text>
          <text x="838" y="164" fill="#fb7185" fontSize="10.5" fontFamily={FONT}>
            Implant: Cobalt Strike · 312 KB
          </text>
          <text x="838" y="190" fill="#fbbf24" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            HEX: FC 48 83 E4 F0 E8 C8 00
          </text>

          {/* Alert Badge */}
          <g transform="translate(1114 114)">
            <g className="gm-flag-sec">
              <circle cx="12" cy="14" r="12" fill="#78350f" stroke="#fbbf24" strokeWidth="2" />
              <text x="12" y="19" textAnchor="middle" fill="#fef3c7" fontSize="14" fontFamily={FONT} fontWeight="800">
                !
              </text>
            </g>
          </g>

          {/* PE-Sieve / Moneta Findings */}
          <rect x="824" y="224" width="332" height="172" rx="8" fill="#09111e" stroke="#4d3815" />
          <text x="838" y="248" fill="#fde68a" fontSize="10.5" fontFamily={FONT} fontWeight="700">
            PE-SIEVE / MONETA FINDINGS
          </text>
          <text x="838" y="274" fill="#e2e8f0" fontSize="10.5" fontFamily={FONT}>
            • Mapped by: mmc.exe (EID 10)
          </text>
          <text x="838" y="298" fill="#fb7185" fontSize="10.5" fontFamily={FONT}>
            • CallTrace: clr.dll | UNKNOWN
          </text>
          <text x="838" y="322" fill="#38bdf8" fontSize="10.5" fontFamily={FONT}>
            • Egress: 198.51.100.84:443
          </text>
          <text x="838" y="346" fill="#34d399" fontSize="10.5" fontFamily={FONT}>
            • Action: Dump RAM &amp; Isolate
          </text>
          <rect x="838" y="360" width="304" height="24" rx="5" fill="#451a03" stroke="#fbbf24" />
          <text x="990" y="376" textAnchor="middle" fill="#fef3c7" fontSize="10" fontFamily={FONT} fontWeight="700">
            FLAG: SHARED RWSECTION BEACON
          </text>
        </g>

        {/* FULL-WIDTH PE-SIEVE / MONETA X-RAY SCAN BEAM */}
        <g className="gm-scan-beam">
          <rect x="28" y="82" width="34" height="328" fill="url(#gm-beam-grad)" />
          <line x1="60" y1="82" x2="60" y2="410" stroke="#f5d0fe" strokeWidth="3.2" filter="url(#gm-soft-glow)" />
        </g>

        {/* BOTTOM TRIPLE FORENSIC VERDICT STAMP */}
        <g className="gm-verdict">
          <rect x="28" y="426" width="1144" height="72" rx="10" fill="#221036" stroke="#c084fc" strokeWidth="2" filter="url(#gm-soft-glow)" />
          <rect x="28" y="426" width="10" height="72" rx="4" fill="#a855f7" />
          <text x="52" y="452" fill="#f3e8ff" fontSize="12.5" fontFamily={FONT} fontWeight="800">
            TRIPLE FORENSIC VERDICT · FILELESS GRIMRESOURCE COMPROMISE PROVEN (PID 6148 &amp; PID 7320)
          </text>
          <text x="52" y="478" fill="#d8b4fe" fontSize="11.5" fontFamily={FONT}>
            Clean SEC_IMAGE mmc.exe ≠ Unbacked PASTELOADER CLR (0x1E422010000) + Shared RwSection Beacon (0x21908400000)
          </text>
        </g>

        {/* Live Forensic Trace */}
        <text className="clip-label" x="28" y="524" fill="#64748b" fontSize="10" fontFamily={FONT} letterSpacing="0.14em">
          MEMORY DIFF &amp; DETECTION TRACE
        </text>
        {[
          ['gm-log-0', 'Baseline mmc.exe: 0x00007FF7A4100000 SEC_IMAGE (1,920 KB R-X · 4D 5A 90 00) — zero script or CLR DLLs'],
          ['gm-log-1', 'Compromised PID 6148: 0x000001E422010000 unbacked MEM_PRIVATE RWX PASTELOADER (256 KB · ETW EID 152)'],
          ['gm-log-2', 'Injected PID 7320: 0x0000021908400000 shared RwSection Cobalt Strike (312 KB · FC 48 83 E4)'],
          ['gm-log-3', 'PE-Sieve / Moneta sweep + Sysmon EID 7/10 confirm end-to-end GrimResource execution chain'],
        ].map(([cls, text], idx) => (
          <text
            key={cls}
            className={`gm-log ${cls}`}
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
