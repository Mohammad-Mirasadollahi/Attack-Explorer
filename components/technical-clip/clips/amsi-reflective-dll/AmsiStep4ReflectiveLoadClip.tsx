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
    title: 'With AMSI blinded, PowerShell decodes a Base64 .NET assembly directly into a byte[] array in RAM',
    story: 'A pneumatic air-capsule drops from the ceiling chute without ever touching the floor scale.',
    technical: 'Zero bytes are written to NTFS disk, bypassing traditional on-write file antivirus scanners.',
  },
  {
    id: 1,
    tag: '02',
    title: 'System.Reflection.Assembly.Load(byte[]) maps and JIT-compiles the offensive .NET payload in memory',
    story: 'A violet hover-drone assembles itself mid-air inside the workshop while the floor scale reads 0.0 kg.',
    technical: 'CLR allocates private executable JIT memory regions with zero backing file path on disk.',
  },
  {
    id: 2,
    tag: '03',
    title: 'EntryPoint.Invoke() executes Rubeus, SharpHound, or Cobalt Strike Beacon straight inside powershell.exe',
    story: 'The hovering drone begins scanning the enterprise vault from inside an approved workshop host.',
    technical: 'Process tree still looks like ordinary powershell.exe with no suspicious child binary on disk.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Microsoft-Windows-DotNETRuntime ETW (AssemblyLoad_V1) catches fileless reflective loads',
    story: 'An emerald optical beam locks onto the hovering drone and reveals it has no registration papers on the floor.',
    technical: 'Alert on CLR ETW AssemblyLoad events with ModuleILPath empty / memory-only + unbacked RX/RWX call stacks.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'BYTE STREAM', transform: 'scale(1.24) translate(105px, -20px)' },
  { id: 'CLR LOAD', transform: 'scale(1.26) translate(-10px, -20px)' },
  { id: 'CLR ETW', transform: 'scale(1.24) translate(-40px, -110px)' },
];

export function AmsiStep4ReflectiveLoadClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.amsi4-bytes'), { y: -24, opacity: 0.25 });
    tl.set(q('.amsi4-w1, .amsi4-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.amsi4-mid'), { opacity: 0.3 });
    tl.set(q('.amsi4-drone'), { scale: 0.85, opacity: 0, transformOrigin: '170px 64px' });
    tl.set(q('.amsi4-right'), { opacity: 0.28 });
    tl.set(q('.amsi4-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.amsi4-bytes'), { y: 0, opacity: 1, duration: clipPace.travel, ease: 'back.out(1.4)' }, 'b0');
    tl.to(q('.amsi4-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.amsi4-mid'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b1');
    tl.to(q('.amsi4-drone'), { scale: 1, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.5)' }, 'b1+=0.2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.amsi4-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2');
    tl.to(q('.amsi4-right'), { opacity: 1, duration: 0.5, ease: 'power2.out' }, 'b2+=0.18');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.amsi4-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-amsi-step4"
      stageLabel="STEP #4"
      mitreId="T1620"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Fileless reflective .NET Assembly.Load(byte[]) executing in RAM with zero disk writes and caught by CLR ETW"
      >
        <defs>
          <linearGradient id="amsi4-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="amsi4" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          REFLECTIVE .NET ASSEMBLY.LOAD(BYTE[]) · ZERO-DISK RAM EXECUTION
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          FLOOR SCALE: 0.0 KG · CLR ETW
        </text>

        {/* Left Bay: Encoded Payload Stream */}
        <rect x="38" y="102" width="292" height="368" rx="16" fill="url(#amsi4-slate)" stroke="#a855f7" strokeWidth="2.4" />
        <rect x="54" y="114" width="260" height="34" rx="6" fill="#3b0764" stroke="#a855f7" strokeWidth="1.2" />
        <text x="184" y="136" textAnchor="middle" fill="#e9d5ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
          MEMORY-ONLY BYTE[] PAYLOAD
        </text>

        <g transform="translate(58, 174)">
          <g className="amsi4-bytes">
            <rect x="0" y="0" width="252" height="122" rx="10" fill="#090f1a" stroke="#a855f7" strokeWidth="2" />
            <text x="126" y="30" textAnchor="middle" fill="#e9d5ff" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
              4D 5A 90 00 03 00 ...
            </text>
            <text x="126" y="58" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
              FromBase64String() in RAM
            </text>
            <text x="126" y="84" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontFamily={FONT}>
              Disk Writes: 0 bytes (Fileless)
            </text>
            <text x="126" y="106" textAnchor="middle" fill="#fda4af" fontSize="9.8" fontFamily={FONT}>
              AMSI scan skipped via Step #3
            </text>
          </g>
        </g>

        <rect x="58" y="318" width="252" height="130" rx="10" fill="#0f172a" stroke="#475569" />
        <text x="184" y="350" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700" fontFamily={FONT}>
          REFLECTIVE LOAD CALL
        </text>
        <text x="184" y="378" textAnchor="middle" fill="#e9d5ff" fontSize="10" fontFamily={FONT}>
          [Reflection.Assembly]::Load($b)
        </text>
        <text x="184" y="404" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
          .EntryPoint.Invoke($null, $args)
        </text>

        {/* Connector 1 */}
        <line x1="332" y1="228" x2="396" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="amsi4-w1" x1="334" y1="228" x2="394" y2="228" stroke="#a855f7" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: CLR Unbacked Memory Execution */}
        <g transform="translate(398, 102)">
          <g className="amsi4-mid">
            <rect x="0" y="0" width="388" height="368" rx="16" fill="url(#amsi4-slate)" stroke="#a855f7" strokeWidth="2.4" />
            <rect x="16" y="12" width="356" height="34" rx="6" fill="#3b0764" stroke="#a855f7" strokeWidth="1.2" />
            <text x="194" y="34" textAnchor="middle" fill="#e9d5ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              .NET CLR · UNBACKED JIT REGION
            </text>

            <g transform="translate(24, 68)">
              <g className="amsi4-drone">
                <rect x="0" y="0" width="340" height="132" rx="10" fill="#1e0836" stroke="#c084fc" strokeWidth="2.2" />
                <text x="170" y="34" textAnchor="middle" fill="#fef08a" fontSize="12" fontWeight="800" fontFamily={FONT}>
                  LEVITATING UNBACKED ASSEMBLY
                </text>
                <text x="170" y="64" textAnchor="middle" fill="#e9d5ff" fontSize="10.5" fontFamily={FONT}>
                  MEM_PRIVATE · PAGE_EXECUTE_READWRITE
                </text>
                <text x="170" y="92" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontFamily={FONT}>
                  Mapped File Path: &lt;NONE / EMPTY&gt;
                </text>
                <text x="170" y="116" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
                  Executes directly inside powershell.exe PID
                </text>
              </g>
            </g>

            <rect x="24" y="220" width="340" height="128" rx="10" fill="#090f1a" stroke="#475569" />
            <text x="194" y="250" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700" fontFamily={FONT}>
              WHY DISK AV MISSES THIS
            </text>
            <text x="194" y="278" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily={FONT}>
              No Sysmon EID 11 (FileCreate) occurs
            </text>
            <text x="194" y="302" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              No Sysmon EID 1 (ProcessCreate) for payload
            </text>
            <text x="194" y="326" textAnchor="middle" fill="#86efac" fontSize="10" fontFamily={FONT}>
              Must inspect CLR ETW + memory call stacks!
            </text>
          </g>
        </g>

        {/* Connector 2 */}
        <line x1="788" y1="228" x2="852" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="amsi4-w2" x1="790" y1="228" x2="850" y2="228" stroke="#22c55e" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: CLR ETW Optical Catch */}
        <g transform="translate(854, 102)">
          <g className="amsi4-right">
            <rect x="0" y="0" width="308" height="368" rx="16" fill="url(#amsi4-slate)" stroke="#22c55e" strokeWidth="2.4" />
            <rect x="16" y="12" width="276" height="34" rx="6" fill="#052e16" stroke="#22c55e" strokeWidth="1.2" />
            <text x="154" y="34" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="700" fontFamily={FONT}>
              DOTNET RUNTIME ETW CATCH
            </text>

            <rect x="24" y="68" width="260" height="136" rx="10" fill="#052e16" stroke="#34d399" strokeWidth="2" />
            <text x="154" y="98" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
              ASSEMBLYLOAD_V1 ALERT
            </text>
            <text x="154" y="126" textAnchor="middle" fill="#fef08a" fontSize="10.2" fontFamily={FONT}>
              ModuleILPath: &quot;&quot; (Dynamic RAM)
            </text>
            <text x="154" y="152" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily={FONT}>
              AssemblyFlags: 0x00000002 (Dynamic)
            </text>
            <text x="154" y="178" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
              Matches Rubeus / SharpHound metadata
            </text>

            <rect x="24" y="224" width="260" height="126" rx="10" fill="#090f1a" stroke="#38bdf8" strokeWidth="1.6" />
            <text x="154" y="254" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700" fontFamily={FONT}>
              PREVENTION CONTROLS
            </text>
            <text x="154" y="282" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily={FONT}>
              • WDAC Dynamic Code Security
            </text>
            <text x="154" y="306" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily={FONT}>
              • PowerShell Constrained Language
            </text>
            <text x="154" y="330" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              • EDR Call-Stack Spoof Detection
            </text>
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="amsi4-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              FILELESS CLR
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              MITRE T1620
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              HUNT RULE: Monitor Microsoft-Windows-DotNETRuntime ETW for in-memory AssemblyLoad with empty IL path
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Enforce PowerShell Constrained Language Mode + WDAC to block both AMSI patching and untrusted Assembly.Load
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
