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
    title: 'Instead of dropping Mimikatz, the attacker invokes signed rundll32.exe with comsvcs.dll,#24',
    story: 'A bank-certified brass camera cart rolls right up to Vault #684 carrying an official Windows stamp.',
    technical: 'rundll32.exe C:\\Windows\\System32\\comsvcs.dll, #24 684 C:\\Temp\\debug.dmp full abuses ordinal #24 (MiniDump).',
  },
  {
    id: 1,
    tag: '02',
    title: 'comsvcs.dll calls OpenProcess(0x1010, FALSE, 684) to acquire VM_READ access on lsass.exe',
    story: 'The camera iris opens wide to aperture 0x1010 and projects a crimson X-ray cone straight through the vault wall.',
    technical: 'GrantedAccess 0x1010 combines PROCESS_VM_READ (0x0010) and PROCESS_QUERY_INFORMATION (0x1000).',
  },
  {
    id: 2,
    tag: '03',
    title: 'Because lsass.exe lacks RunAsPPL, Windows grants the cross-process memory handle immediately',
    story: 'With no cyan blast shield on the vault, every drawer of NTLM hashes and Kerberos tickets illuminates.',
    technical: 'Using ordinal #24 instead of the string "MiniDump" bypasses brittle command-line keyword signatures.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Alert on rundll32.exe loading comsvcs.dll by ordinal (#24) or emitting Sysmon EID 10 into lsass.exe',
    story: 'Even if the photographer hides his job title under Code #24, aiming an X-ray lens at Vault #684 triggers alarms.',
    technical: 'Match Sysmon EID 1 (comsvcs + #24/MiniDump) paired with Sysmon EID 10 TargetImage=lsass.exe.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'ORDINAL #24', transform: 'scale(1.24) translate(105px, -20px)' },
  { id: '0x1010 MASK', transform: 'scale(1.26) translate(-10px, -20px)' },
  { id: 'LSASS VAULT', transform: 'scale(1.24) translate(-40px, -110px)' },
];

export function LsassStep2ComsvcsOpenProcessClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.ls2-cmd'), { x: -30, opacity: 0.25 });
    tl.set(q('.ls2-w1, .ls2-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.ls2-mid'), { opacity: 0.3 });
    tl.set(q('.ls2-right'), { opacity: 0.28 });
    tl.set(q('.ls2-beam'), { scale: 0.88, opacity: 0, transformOrigin: '108px 42px' });
    tl.set(q('.ls2-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.ls2-cmd'), { x: 0, opacity: 1, duration: clipPace.travel, ease: 'power2.out' }, 'b0');
    tl.to(q('.ls2-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.ls2-mid'), { opacity: 1, duration: 0.5, ease: 'power2.out' }, 'b1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.ls2-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2');
    tl.to(q('.ls2-right'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b2+=0.15');
    tl.to(q('.ls2-beam'), { scale: 1, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.5)' }, 'b2+=0.3');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.ls2-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-lsass-step2"
      stageLabel="STEP #2"
      mitreId="T1003.001"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Signed rundll32.exe invoking comsvcs.dll ordinal #24 to call OpenProcess 0x1010 against lsass.exe"
      >
        <defs>
          <linearGradient id="ls2-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="ls2" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          LOLBIN PROXY · RUNDLL32 COMSVCS.DLL,#24 → OPENPROCESS(0x1010)
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          MICROSOFT-SIGNED · ORDINAL #24
        </text>

        {/* Left Bay: Signed LOLBin Command */}
        <rect x="38" y="102" width="292" height="368" rx="16" fill="url(#ls2-slate)" stroke="#f59e0b" strokeWidth="2.4" />
        <rect x="54" y="114" width="260" height="34" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
        <text x="184" y="136" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
          SIGNED RUNDLL32 PROXY
        </text>

        <g transform="translate(58, 174)">
          <g className="ls2-cmd">
            <rect x="0" y="0" width="252" height="122" rx="10" fill="#090f1a" stroke="#f59e0b" strokeWidth="2" />
            <text x="126" y="30" textAnchor="middle" fill="#fef08a" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
              rundll32.exe comsvcs.dll,#24
            </text>
            <text x="126" y="58" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontFamily={FONT}>
              684 C:\Temp\debug.dmp full
            </text>
            <text x="126" y="86" textAnchor="middle" fill="#86efac" fontSize="10" fontFamily={FONT}>
              Signed by Microsoft Windows
            </text>
            <text x="126" y="108" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily={FONT}>
              Ordinal #24 == MiniDump export
            </text>
          </g>
        </g>

        <rect x="58" y="318" width="252" height="130" rx="10" fill="#0f172a" stroke="#475569" />
        <text x="184" y="350" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700" fontFamily={FONT}>
          EVASION ADVANTAGE
        </text>
        <text x="184" y="378" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          Bypasses AppLocker binary rules
        </text>
        <text x="184" y="404" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
          Hides &quot;MiniDump&quot; string via #24
        </text>

        {/* Connector 1 */}
        <line x1="332" y1="228" x2="396" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="ls2-w1" x1="334" y1="228" x2="394" y2="228" stroke="#f59e0b" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: OpenProcess 0x1010 Mask */}
        <g transform="translate(398, 102)">
          <g className="ls2-mid">
            <rect x="0" y="0" width="388" height="368" rx="16" fill="url(#ls2-slate)" stroke="#f43f5e" strokeWidth="2.4" />
            <rect x="16" y="12" width="356" height="34" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
            <text x="194" y="34" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily={FONT}>
              OPENPROCESS ACCESS MASK · 0x1010
            </text>

            <rect x="24" y="68" width="340" height="140" rx="10" fill="#090f1a" stroke="#f43f5e" strokeWidth="1.8" />
            <text x="194" y="98" textAnchor="middle" fill="#fef08a" fontSize="12" fontWeight="800" fontFamily={FONT}>
              GrantedAccess = 0x1010 (or 0x1FFFFF)
            </text>
            <text x="194" y="128" textAnchor="middle" fill="#7dd3fc" fontSize="10.5" fontFamily={FONT}>
              0x0010 · PROCESS_VM_READ
            </text>
            <text x="194" y="154" textAnchor="middle" fill="#86efac" fontSize="10.5" fontFamily={FONT}>
              0x1000 · PROCESS_QUERY_LIMITED_INFO
            </text>
            <text x="194" y="184" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
              Minimal mask required for MiniDumpWriteDump!
            </text>

            <rect x="24" y="226" width="340" height="122" rx="10" fill="#180710" stroke="#e11d48" />
            <text x="194" y="256" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700" fontFamily={FONT}>
              CALL STACK INSIDE RUNDLL32.EXE
            </text>
            <text x="194" y="284" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily={FONT}>
              comsvcs.dll → dbgcore.dll → ntdll!NtOpenProcess
            </text>
            <text x="194" y="310" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              Every frame is captured by Sysmon EID 10
            </text>
          </g>
        </g>

        {/* Connector 2 */}
        <line x1="788" y1="228" x2="852" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="ls2-w2" x1="790" y1="228" x2="850" y2="228" stroke="#f43f5e" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Unshielded LSASS Vault */}
        <g transform="translate(854, 102)">
          <g className="ls2-right">
            <rect x="0" y="0" width="308" height="368" rx="16" fill="url(#ls2-slate)" stroke="#f43f5e" strokeWidth="2.4" />
            <rect x="16" y="12" width="276" height="34" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
            <text x="154" y="34" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily={FONT}>
              LSASS.EXE · PPL=0 VAULT
            </text>

            <rect x="24" y="68" width="260" height="148" rx="10" fill="#090f1a" stroke="#f43f5e" strokeWidth="2" />
            <text x="154" y="96" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700" fontFamily={FONT}>
              MEMORY HANDLE GRANTED
            </text>

            <g transform="translate(46, 112)">
              <g className="ls2-beam">
                <rect x="0" y="0" width="216" height="84" rx="8" fill="#450a0a" stroke="#fb7185" strokeWidth="2" />
                <text x="108" y="32" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
                  LOGONSESSIONLIST
                </text>
                <text x="108" y="56" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
                  NTLM + Kerberos RAM exposed
                </text>
              </g>
            </g>

            <rect x="24" y="236" width="260" height="114" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
            <text x="154" y="264" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              DETECTION ANCHOR
            </text>
            <text x="154" y="290" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily={FONT}>
              Alert on 0x1010 GrantedAccess
            </text>
            <text x="154" y="314" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              Not only 0x1FFFFF (ALL_ACCESS)!
            </text>
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="ls2-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              0x1010 OPEN
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              T1003.001
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              SIEM TUNING: Always alert on GrantedAccess 0x1010 / 0x1410 to lsass.exe—not just 0x1FFFFF
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Ordinal #24 hides &quot;MiniDump&quot; on the command line, making Sysmon EID 10 CallTrace the gold standard
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
