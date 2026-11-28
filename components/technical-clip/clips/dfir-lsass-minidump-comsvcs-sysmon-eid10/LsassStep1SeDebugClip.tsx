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
    title: 'An elevated administrator session obtains SeDebugPrivilege inside its Windows access token',
    story: 'A visitor at the bank reception desk lifts a hexagonal golden master inspector badge from its velvet case.',
    technical: 'Windows Security Event 4672 logs Special Privileges Assigned (SeDebugPrivilege) to the elevated logon.',
  },
  {
    id: 1,
    tag: '02',
    title: 'The operator enumerates running system processes to locate the live PID of lsass.exe',
    story: 'A bright cyan scanner sweeps down the brass bank directory until Safe-Deposit Vault #684 lights up.',
    technical: 'tasklist /fi "imagename eq lsass.exe" or Get-Process lsass reveals PID 684 without dropping custom tools.',
  },
  {
    id: 2,
    tag: '03',
    title: 'With SeDebugPrivilege enabled, the operator can request a memory-read handle to non-PPL lsass.exe',
    story: 'Holding both the master badge and the exact vault room number, the visitor prepares the camera cart.',
    technical: 'When RunAsPPL is unset (PPL=0), SeDebugPrivilege allows opening lsass.exe with 0x1010 (VM_READ | QUERY).',
  },
  {
    id: 3,
    tag: '04',
    title: 'Correlating Security EID 4672 with rapid lsass.exe PID discovery provides early pre-dump warning',
    story: 'The reception ledger records who drew a master badge and immediately asked for Vault #684.',
    technical: 'Restrict SeDebugPrivilege via GPO and baseline interactive tasklist/wmic queries targeting lsass.exe.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'SEDEBUG', transform: 'scale(1.24) translate(105px, -20px)' },
  { id: 'PID 684', transform: 'scale(1.26) translate(-10px, -20px)' },
  { id: 'EID 4672', transform: 'scale(1.24) translate(-40px, -110px)' },
];

export function LsassStep1SeDebugClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.ls1-badge'), { y: 18, opacity: 0.25 });
    tl.set(q('.ls1-w1, .ls1-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.ls1-mid'), { opacity: 0.3 });
    tl.set(q('.ls1-right'), { opacity: 0.28 });
    tl.set(q('.ls1-pid'), { scale: 0.88, opacity: 0, transformOrigin: '108px 42px' });
    tl.set(q('.ls1-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.ls1-badge'), { y: 0, opacity: 1, duration: clipPace.travel, ease: 'back.out(1.4)' }, 'b0');
    tl.to(q('.ls1-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.ls1-mid'), { opacity: 1, duration: 0.5, ease: 'power2.out' }, 'b1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.ls1-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2');
    tl.to(q('.ls1-right'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b2+=0.15');
    tl.to(q('.ls1-pid'), { scale: 1, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.5)' }, 'b2+=0.3');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.ls1-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-lsass-step1"
      stageLabel="STEP #1"
      mitreId="T1003.001"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="SeDebugPrivilege elevation and tasklist enumeration locating lsass.exe PID 684"
      >
        <defs>
          <linearGradient id="ls1-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="ls1-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="55%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="ls1" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          LSASS CREDENTIAL DUMP STEP 1 · SEDEBUGPRIVILEGE &amp; PID 684 DISCOVERY
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          SECURITY EID 4672 · TASKLIST
        </text>

        {/* Left Bay: Elevated Token Badge */}
        <rect x="38" y="102" width="292" height="368" rx="16" fill="url(#ls1-slate)" stroke="#f59e0b" strokeWidth="2.4" />
        <rect x="54" y="114" width="260" height="34" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
        <text x="184" y="136" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
          ELEVATED ADMIN TOKEN
        </text>

        <g transform="translate(58, 174)">
          <g className="ls1-badge">
            <rect x="0" y="0" width="252" height="122" rx="10" fill="#090f1a" stroke="url(#ls1-brass)" strokeWidth="2.4" />
            <text x="126" y="32" textAnchor="middle" fill="#fef08a" fontSize="12" fontWeight="800" fontFamily={FONT}>
              SeDebugPrivilege
            </text>
            <text x="126" y="60" textAnchor="middle" fill="#86efac" fontSize="10.2" fontFamily={FONT}>
              State: Enabled (AdjustToken)
            </text>
            <text x="126" y="86" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              Event 4672: Special Logon
            </text>
            <text x="126" y="108" textAnchor="middle" fill="#fda4af" fontSize="9.8" fontFamily={FONT}>
              Debug any non-PPL process
            </text>
          </g>
        </g>

        <rect x="58" y="318" width="252" height="130" rx="10" fill="#0f172a" stroke="#475569" />
        <text x="184" y="350" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700" fontFamily={FONT}>
          LIVING-OFF-THE-LAND RECON
        </text>
        <text x="184" y="378" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
          tasklist /fi &quot;imagename eq lsass.exe&quot;
        </text>
        <text x="184" y="404" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          Zero custom binaries dropped on disk
        </text>

        {/* Connector 1 */}
        <line x1="332" y1="228" x2="396" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="ls1-w1" x1="334" y1="228" x2="394" y2="228" stroke="#f59e0b" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: Vault Directory Lookup */}
        <g transform="translate(398, 102)">
          <g className="ls1-mid">
            <rect x="0" y="0" width="388" height="368" rx="16" fill="url(#ls1-slate)" stroke="#38bdf8" strokeWidth="2.4" />
            <rect x="16" y="12" width="356" height="34" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="194" y="34" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700" fontFamily={FONT}>
              WINDOWS PROCESS TABLE SCAN
            </text>

            <rect x="24" y="68" width="340" height="148" rx="10" fill="#090f1a" stroke="#38bdf8" strokeWidth="1.8" />
            <text x="194" y="96" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontFamily={FONT}>
              PID 420 · csrss.exe (Session 0)
            </text>
            <text x="194" y="122" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontFamily={FONT}>
              PID 612 · services.exe (SYSTEM)
            </text>
            <rect x="42" y="136" width="304" height="38" rx="6" fill="#450a0a" stroke="#fb7185" strokeWidth="2" />
            <text x="194" y="160" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
              PID 684 · lsass.exe → TARGET LOCKED
            </text>
            <text x="194" y="198" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontFamily={FONT}>
              PID 816 · svchost.exe (RpcSs)
            </text>

            <rect x="24" y="234" width="340" height="114" rx="10" fill="#180710" stroke="#e11d48" />
            <text x="194" y="264" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700" fontFamily={FONT}>
              VAULT STATUS: UNSHIELDED (PPL = 0)
            </text>
            <text x="194" y="292" textAnchor="middle" fill="#e2e8f0" fontSize="10.2" fontFamily={FONT}>
              Holds live NTLM hashes &amp; Kerberos TGTs
            </text>
            <text x="194" y="318" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              RunAsPPL not configured in HKLM\Lsa
            </text>
          </g>
        </g>

        {/* Connector 2 */}
        <line x1="788" y1="228" x2="852" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="ls1-w2" x1="790" y1="228" x2="850" y2="228" stroke="#38bdf8" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Target PID Confirmed */}
        <g transform="translate(854, 102)">
          <g className="ls1-right">
            <rect x="0" y="0" width="308" height="368" rx="16" fill="url(#ls1-slate)" stroke="#22c55e" strokeWidth="2.4" />
            <rect x="16" y="12" width="276" height="34" rx="6" fill="#052e16" stroke="#22c55e" strokeWidth="1.2" />
            <text x="154" y="34" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="700" fontFamily={FONT}>
              TARGET ARMED FOR COMSVCS
            </text>

            <rect x="24" y="68" width="260" height="148" rx="10" fill="#051322" stroke="#f59e0b" strokeWidth="2" />
            <text x="154" y="96" textAnchor="middle" fill="#bae6fd" fontSize="11" fontWeight="700" fontFamily={FONT}>
              VAULT ROOM IDENTIFIED
            </text>

            <g transform="translate(46, 112)">
              <g className="ls1-pid">
                <rect x="0" y="0" width="216" height="84" rx="8" fill="#450a0a" stroke="#fb7185" strokeWidth="2" />
                <text x="108" y="34" textAnchor="middle" fill="#fef08a" fontSize="13" fontWeight="800" fontFamily={FONT}>
                  lsass.exe · PID 684
                </text>
                <text x="108" y="58" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
                  Passed to comsvcs.dll,#24 next
                </text>
              </g>
            </g>

            <rect x="24" y="236" width="260" height="114" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
            <text x="154" y="264" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              EARLY SIEM CORRELATION
            </text>
            <text x="154" y="290" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily={FONT}>
              Security EID 4672 + Sysmon EID 1
            </text>
            <text x="154" y="314" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              tasklist/PowerShell querying lsass
            </text>
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="ls1-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              PID RECON
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              T1003.001
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              PRECURSOR: Elevated SeDebugPrivilege (EID 4672) + lsass.exe PID discovery sets up the LOLBin dump
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Remove unnecessary local admin rights and restrict SeDebugPrivilege strictly to dedicated break-glass accounts
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
