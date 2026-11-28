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
    title: 'Without RunAsPPL (PPL=0), lsass.exe stores LogonSessionList NTLM hashes in standard Ring 3 RAM',
    story: 'Inside the unshielded left vault, every credential drawer glows openly under a standard X-ray lens.',
    technical: 'Any SeDebugPrivilege process opening lsass.exe with 0x1010 reads msv1_0!LogonSessionList in cleartext memory.',
  },
  {
    id: 1,
    tag: '02',
    title: 'With RunAsPPL=1, the Windows kernel enforces PsProtectedSignerLsa-Light on lsass.exe',
    story: 'A solid cyan blast shield seals the right vault, bouncing every non-PPL photographer cart away.',
    technical: 'OpenProcess(0x1010) from rundll32.exe fails inside kernel ObRegisterCallbacks with STATUS_ACCESS_DENIED.',
  },
  {
    id: 2,
    tag: '03',
    title: 'VBS Credential Guard goes further by moving secret key material completely out of lsass.exe into LsaIso (VTL1)',
    story: 'Even the gold bars inside the drawers are relocated into a separate hypervisor bunker beneath the floor.',
    technical: 'lsass.exe only holds opaque RPC handles to LsaIso.exe inside VTL1, rendering memory dumps empty of NTLM/TGTs.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Verify LsaCfgFlags and RunAsPPL via WinInit EID 12 across all domain-joined Windows endpoints',
    story: 'A routine vault audit checks both the cyan blast shield and the VTL1 bunker before attackers arrive.',
    technical: 'Confirm WinInit Event 12 ("LSASS.exe was started as a protected process") and msinfo32 Credential Guard Running.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'PPL = 0', transform: 'scale(1.24) translate(100px, -20px)' },
  { id: 'PPL + VBS', transform: 'scale(1.24) translate(-100px, -20px)' },
  { id: 'EID 12', transform: 'scale(1.24) translate(-40px, -110px)' },
];

export function LsassMemoryPplDiffClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.lsmem-scan'), { x: -240, opacity: 0.7 });
    tl.set(q('.lsmem-vuln'), { opacity: 0.25 });
    tl.set(q('.lsmem-safe'), { opacity: 0.25, y: 12 });
    tl.set(q('.lsmem-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.lsmem-scan'), { x: 0, duration: clipPace.travel, ease: 'power2.inOut' }, 'b0');
    tl.to(q('.lsmem-vuln'), { opacity: 1, duration: clipPace.teach, ease: 'power2.out' }, 'b0+=0.2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.lsmem-scan'), { x: 240, duration: clipPace.travel, ease: 'power2.inOut' }, 'b1');
    tl.to(q('.lsmem-safe'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'back.out(1.4)' }, 'b1+=0.2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.lsmem-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-lsass-memory"
      stageLabel="MEMORY FORENSICS"
      mitreId="T1003.001"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="LSASS memory forensics diff comparing unshielded PPL=0 LogonSessionList against RunAsPPL=1 and VBS Credential Guard"
      >
        <defs>
          <linearGradient id="lsmem-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="lsmem" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          LSASS MEMORY FORENSICS · PPL=0 EXPOSED VS. RUNASPPL=1 + VTL1 CREDENTIAL GUARD
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          0x7FF7A8100000 · LOGONSESSIONLIST
        </text>

        {/* Left Panel: Unshielded PPL=0 */}
        <rect x="48" y="96" width="516" height="378" rx="16" fill="url(#lsmem-slate)" stroke="#f43f5e" strokeWidth="2.4" />
        <rect x="66" y="110" width="480" height="34" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
        <text x="306" y="132" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily={FONT}>
          UNSHIELDED LSASS · PPL = 0 (EXPOSED)
        </text>

        <rect x="68" y="162" width="476" height="84" rx="10" fill="#090f1a" stroke="#f59e0b" strokeWidth="1.6" />
        <text x="306" y="192" textAnchor="middle" fill="#fde68a" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          OpenProcess(0x1010) from rundll32.exe → GRANTED
        </text>
        <text x="306" y="220" textAnchor="middle" fill="#cbd5e1" fontSize="10.2" fontFamily={FONT}>
          EPROCESS.Protection = 0x00 (No Protected Process Light)
        </text>

        <g transform="translate(68, 264)">
          <g className="lsmem-vuln">
            <rect x="0" y="0" width="476" height="190" rx="10" fill="#450a0a" stroke="#fb7185" strokeWidth="2.2" />
            <text x="238" y="34" textAnchor="middle" fill="#fef08a" fontSize="12" fontWeight="800" fontFamily={FONT}>
              msv1_0!LogonSessionList @ 0x7FF7A8100000
            </text>
            <text x="238" y="66" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontFamily={FONT}>
              AES/3DES keys + NTLM hashes resident in Ring 3 heap
            </text>
            <text x="238" y="96" textAnchor="middle" fill="#e2e8f0" fontSize="10.2" fontFamily={FONT}>
              comsvcs.dll,#24 writes full 48 MB MDMP snapshot
            </text>
            <text x="238" y="128" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
              Offline pypykatz recovers Domain Admin hashes instantly
            </text>
            <text x="238" y="160" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              VERDICT: FULL CREDENTIAL COMPROMISE
            </text>
          </g>
        </g>

        {/* Right Panel: Hardened RunAsPPL + VBS */}
        <rect x="636" y="96" width="516" height="378" rx="16" fill="url(#lsmem-slate)" stroke="#22c55e" strokeWidth="2.4" />
        <rect x="654" y="110" width="480" height="34" rx="6" fill="#052e16" stroke="#22c55e" strokeWidth="1.2" />
        <text x="894" y="132" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="700" fontFamily={FONT}>
          HARDENED LSASS · RUNASPPL=1 + CREDENTIAL GUARD
        </text>

        <rect x="656" y="162" width="476" height="84" rx="10" fill="#090f1a" stroke="#38bdf8" strokeWidth="1.6" />
        <text x="894" y="192" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          OpenProcess(0x1010) from rundll32.exe → DENIED
        </text>
        <text x="894" y="220" textAnchor="middle" fill="#cbd5e1" fontSize="10.2" fontFamily={FONT}>
          EPROCESS.Protection = PsProtectedSignerLsa-Light (0x41)
        </text>

        <g transform="translate(656, 264)">
          <g className="lsmem-safe">
            <rect x="0" y="0" width="476" height="190" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="2.2" />
            <text x="238" y="34" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="800" fontFamily={FONT}>
              LsaIso.exe INSIDE VTL1 HYPERVISOR ENCLAVE
            </text>
            <text x="238" y="66" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontFamily={FONT}>
              NTLM hashes &amp; Kerberos TGTs isolated outside Ring 0/3
            </text>
            <text x="238" y="96" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
              lsass.exe heap holds only encrypted VTL1 RPC tokens
            </text>
            <text x="238" y="128" textAnchor="middle" fill="#7dd3fc" fontSize="10.2" fontFamily={FONT}>
              WinInit Event 12 confirms Protected Process Light active
            </text>
            <text x="238" y="160" textAnchor="middle" fill="#86efac" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              VERDICT: ZERO CREDENTIALS EXTRACTABLE
            </text>
          </g>
        </g>

        {/* Center Scan Sweep Bar */}
        <g transform="translate(596, 86)">
          <g className="lsmem-scan">
            <rect x="-4" y="0" width="8" height="398" rx="4" fill="#38bdf8" opacity="0.55" />
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="lsmem-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              PPL DIFF
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              FORENSICS
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              HARDENING PROOF: RunAsPPL blocks Ring 3 dumps while VBS Credential Guard protects secrets from Ring 0
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Audit WinInit Event ID 12 fleet-wide to verify no workstation has drifted back to unshielded PPL = 0
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
