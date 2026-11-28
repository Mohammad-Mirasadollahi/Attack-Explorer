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
    title: 'Sysmon kernel driver logs Event ID 10 (ProcessAccess) the instant rundll32.exe opens lsass.exe',
    story: 'High above the corridor, the glass security booth flashes violet and snaps a spotlight onto the camera cart.',
    technical: 'Sysmon EID 10 captures SourceImage=rundll32.exe, TargetImage=lsass.exe, and GrantedAccess=0x1010.',
  },
  {
    id: 1,
    tag: '02',
    title: 'The EID 10 CallTrace field exposes comsvcs.dll + dbgcore.dll even if rundll32.exe was renamed',
    story: 'Even if the photographer repaints the cart, the glass booth’s stack trace catches the exact lens serial number.',
    technical: 'CallTrace contains ntdll.dll | KERNELBASE.dll | dbgcore.dll | comsvcs.dll — an unmistakable dump signature.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Enabling RunAsPPL=1 and Credential Guard drops a kernel blast shield across lsass.exe permanently',
    story: 'A solid cyan RunAsPPL bulkhead slams down across Vault #684, turning every X-ray lens away.',
    technical: 'HKLM\\SYSTEM\\CurrentControlSet\\Control\\Lsa\\RunAsPPL=1 rejects non-PPL OpenProcess with ACCESS_DENIED.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Combine Sysmon EID 10 CallTrace detection with RunAsPPL + VBS Credential Guard across every workstation',
    story: 'Both high-visibility guard telemetry and armored vault glass ensure credential dumping fails cold.',
    technical: 'Deploy ASR rule "Block credential stealing from LSASS" alongside RunAsPPL + UEFI Lock.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'EID 10', transform: 'scale(1.24) translate(105px, -20px)' },
  { id: 'CALLTRACE', transform: 'scale(1.26) translate(-10px, -20px)' },
  { id: 'RUNASPPL', transform: 'scale(1.24) translate(-40px, -110px)' },
];

export function LsassStep4SysmonCallTraceClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.ls4-eid'), { y: -22, opacity: 0.25 });
    tl.set(q('.ls4-w1, .ls4-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.ls4-mid'), { opacity: 0.3 });
    tl.set(q('.ls4-right'), { opacity: 0.28 });
    tl.set(q('.ls4-shield'), { y: -28, opacity: 0 });
    tl.set(q('.ls4-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.ls4-eid'), { y: 0, opacity: 1, duration: clipPace.travel, ease: 'back.out(1.4)' }, 'b0');
    tl.to(q('.ls4-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.ls4-mid'), { opacity: 1, duration: 0.5, ease: 'power2.out' }, 'b1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.ls4-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2');
    tl.to(q('.ls4-right'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b2+=0.15');
    tl.to(q('.ls4-shield'), { y: 0, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.5)' }, 'b2+=0.3');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.ls4-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-lsass-step4"
      stageLabel="STEP #4"
      mitreId="M1040"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Sysmon Event ID 10 CallTrace catching dbgcore.dll and comsvcs.dll plus RunAsPPL and Credential Guard hardening"
      >
        <defs>
          <linearGradient id="ls4-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="ls4" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          SYSMON EID 10 CALLTRACE FORENSICS &amp; RUNASPPL BLAST-SHIELD HARDENING
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          CALLTRACE · RUNASPPL + VBS
        </text>

        {/* Left Bay: Sysmon EID 10 Record */}
        <rect x="38" y="102" width="292" height="368" rx="16" fill="url(#ls4-slate)" stroke="#a855f7" strokeWidth="2.4" />
        <rect x="54" y="114" width="260" height="34" rx="6" fill="#3b0764" stroke="#a855f7" strokeWidth="1.2" />
        <text x="184" y="136" textAnchor="middle" fill="#e9d5ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
          SYSMON EVENT ID 10
        </text>

        <g transform="translate(58, 174)">
          <g className="ls4-eid">
            <rect x="0" y="0" width="252" height="132" rx="10" fill="#1e0836" stroke="#c084fc" strokeWidth="2" />
            <text x="126" y="30" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
              PROCESSACCESS ALERT
            </text>
            <text x="126" y="58" textAnchor="middle" fill="#e9d5ff" fontSize="10" fontFamily={FONT}>
              Source: System32\rundll32.exe
            </text>
            <text x="126" y="82" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
              Target: System32\lsass.exe
            </text>
            <text x="126" y="108" textAnchor="middle" fill="#7dd3fc" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              GrantedAccess: 0x1010
            </text>
          </g>
        </g>

        <rect x="58" y="326" width="252" height="122" rx="10" fill="#0f172a" stroke="#475569" />
        <text x="184" y="356" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700" fontFamily={FONT}>
          RENAMING DOES NOT HIDE IT
        </text>
        <text x="184" y="384" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          Even if rundll32 is copied to calc.exe,
        </text>
        <text x="184" y="408" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
          CallTrace still reveals dbgcore + comsvcs
        </text>

        {/* Connector 1 */}
        <line x1="332" y1="228" x2="396" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="ls4-w1" x1="334" y1="228" x2="394" y2="228" stroke="#a855f7" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: CallTrace Stack Proof */}
        <g transform="translate(398, 102)">
          <g className="ls4-mid">
            <rect x="0" y="0" width="388" height="368" rx="16" fill="url(#ls4-slate)" stroke="#a855f7" strokeWidth="2.4" />
            <rect x="16" y="12" width="356" height="34" rx="6" fill="#3b0764" stroke="#a855f7" strokeWidth="1.2" />
            <text x="194" y="34" textAnchor="middle" fill="#e9d5ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              EID 10 CALLTRACE STACK SIGNATURE
            </text>

            <rect x="24" y="68" width="340" height="156" rx="10" fill="#090f1a" stroke="#c084fc" strokeWidth="1.8" />
            <text x="42" y="96" fill="#94a3b8" fontSize="10.2" fontFamily={FONT}>
              [0] ntdll.dll+9d504 (NtOpenProcess)
            </text>
            <text x="42" y="122" fill="#94a3b8" fontSize="10.2" fontFamily={FONT}>
              [1] KERNELBASE.dll+2c11e (OpenProcess)
            </text>
            <rect x="34" y="136" width="320" height="34" rx="6" fill="#450a0a" stroke="#fb7185" />
            <text x="46" y="158" fill="#fef08a" fontSize="10.8" fontWeight="800" fontFamily={FONT}>
              [2] dbgcore.dll+16244 (MiniDumpWriteDump)
            </text>
            <rect x="34" y="178" width="320" height="34" rx="6" fill="#451a03" stroke="#f59e0b" />
            <text x="46" y="200" fill="#fde68a" fontSize="10.8" fontWeight="800" fontFamily={FONT}>
              [3] comsvcs.dll+3e820 (Ordinal #24)
            </text>

            <rect x="24" y="242" width="340" height="106" rx="10" fill="#052e16" stroke="#22c55e" />
            <text x="194" y="272" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="700" fontFamily={FONT}>
              ZERO FALSE POSITIVES
            </text>
            <text x="194" y="300" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily={FONT}>
              Sigma Rule: TargetImage endswith lsass.exe
            </text>
            <text x="194" y="324" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              AND CallTrace contains dbgcore.dll / comsvcs.dll
            </text>
          </g>
        </g>

        {/* Connector 2 */}
        <line x1="788" y1="228" x2="852" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="ls4-w2" x1="790" y1="228" x2="850" y2="228" stroke="#22c55e" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: RunAsPPL + Credential Guard */}
        <g transform="translate(854, 102)">
          <g className="ls4-right">
            <rect x="0" y="0" width="308" height="368" rx="16" fill="url(#ls4-slate)" stroke="#22c55e" strokeWidth="2.4" />
            <rect x="16" y="12" width="276" height="34" rx="6" fill="#052e16" stroke="#22c55e" strokeWidth="1.2" />
            <text x="154" y="34" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="700" fontFamily={FONT}>
              RUNASPPL + CRED GUARD
            </text>

            <rect x="24" y="68" width="260" height="148" rx="10" fill="#051322" stroke="#38bdf8" strokeWidth="2" />
            <text x="154" y="96" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700" fontFamily={FONT}>
              KERNEL PROTECTION ENFORCED
            </text>

            <g transform="translate(42, 112)">
              <g className="ls4-shield">
                <rect x="0" y="0" width="224" height="84" rx="8" fill="#052e16" stroke="#34d399" strokeWidth="2" />
                <text x="112" y="32" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
                  STATUS_ACCESS_DENIED
                </text>
                <text x="112" y="56" textAnchor="middle" fill="#fef08a" fontSize="10" fontFamily={FONT}>
                  RunAsPPL=1 blocks comsvcs #24
                </text>
              </g>
            </g>

            <rect x="24" y="236" width="260" height="114" rx="10" fill="#090f1a" stroke="#38bdf8" strokeWidth="1.6" />
            <text x="154" y="264" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700" fontFamily={FONT}>
              VBS CREDENTIAL GUARD
            </text>
            <text x="154" y="290" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily={FONT}>
              Moves NTLM/TGT secrets into VTL1
            </text>
            <text x="154" y="314" textAnchor="middle" fill="#86efac" fontSize="10" fontFamily={FONT}>
              Even Ring 0 dump holds 0 secrets
            </text>
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="ls4-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              PPL + EID 10
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              MITRE M1040
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              GOLD STANDARD: Enforce RunAsPPL + VBS Credential Guard and alert on Sysmon EID 10 CallTrace
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              CallTrace containing dbgcore.dll / dbghelp.dll targeting lsass.exe catches both comsvcs.dll and custom dumpers
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
