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
    title: 'Left Vault (PPL = 0): OpenProcess(0x1010) cuts cleanly into lsasrv.dll!LogonSessionList',
    story: 'Inside the unshielded left safe-deposit vault, the brass X-ray camera floods every golden drawer in plain view.',
    technical: '0x00007FF7A8100000 (128 KB RW-) + 0x00007FFAD4200000 (msv1_0 & kerberos 64 KB R--) -> 0x000001C840200000 (48.2 MB MDMP).',
  },
  {
    id: 1,
    tag: '02',
    title: 'Right Vault (RunAsPPL = 1): PsProtectedSignerLsa-Light blocks rundll32.exe with STATUS_ACCESS_DENIED',
    story: 'A glowing cyan armored blast shield seals the hardened right vault, bouncing the crimson X-ray lens harmlessly back.',
    technical: 'Kernel ObRegisterCallbacks strips PROCESS_VM_READ and returns NTSTATUS 0xC0000022 (STATUS_ACCESS_DENIED) to non-PPL callers.',
  },
  {
    id: 2,
    tag: '03',
    title: 'VBS Credential Guard moves NTLM hashes & Kerberos TGTs into LsaIso.exe inside VTL1',
    story: 'Even the gold bars themselves are relocated into a hypervisor sub-vault beneath the marble floor where no Ring 3 or Ring 0 camera can reach.',
    technical: 'lsass.exe holds only opaque RPC tokens; LsaIso.exe inside Virtualization-Based Security VTL1 keeps secrets completely off-limits.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Audit WinInit Event ID 12 fleet-wide to guarantee zero workstations drift back to PPL = 0',
    story: 'A sweeping golden audit beam verifies both the cyan blast shield and VTL1 sub-vault across the entire bank.',
    technical: 'Confirm WinInit Event 12 ("LSASS.exe was started as a protected process") + LsaCfgFlags = 1 (UEFI Lock).',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'PPL = 0', transform: 'scale(1.24) translate(110px, -16px)' },
  { id: 'RUNASPPL', transform: 'scale(1.24) translate(-110px, -16px)' },
  { id: 'VTL1 VAULT', transform: 'scale(1.24) translate(-95px, -85px)' },
];

export function LsassMemoryPplDiffClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.lsmem-gantry'), { x: 0 });
    tl.set(q('.lsmem-left-cone'), { opacity: 0.2, scaleX: 0.3, transformOrigin: 'left center' });
    tl.set(q('.lsmem-repel'), { opacity: 0, scale: 0.6, transformOrigin: 'center center' });
    tl.set(q('.lsmem-vtl1'), { opacity: 0.3, y: 10 });
    tl.set(q('.lsmem-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.lsmem-gantry'), { x: -250, duration: clipPace.travel, ease: 'power2.inOut' }, 'b0');
    tl.to(q('.lsmem-left-cone'), { opacity: 1, scaleX: 1, duration: clipPace.teach, ease: 'power2.out' }, 'b0+=0.15');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.lsmem-gantry'), { x: 250, duration: clipPace.travel, ease: 'power2.inOut' }, 'b1');
    tl.to(q('.lsmem-repel'), { opacity: 1, scale: 1.08, duration: 0.55, ease: 'back.out(1.6)' }, 'b1+=0.2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.lsmem-vtl1'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.lsmem-gantry'), { x: 0, duration: 0.8, ease: 'power2.inOut' }, 'b3');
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
        aria-label="Side-by-side bank safe-deposit vault memory comparison showing unshielded PPL=0 lsass.exe exposed to OpenProcess 0x1010 versus RunAsPPL=1 cyan blast shield and VTL1 LsaIso.exe sub-vault"
      >
        <defs>
          <linearGradient id="lsmem-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#121B2E" />
            <stop offset="75%" stopColor="#1D2A42" />
            <stop offset="100%" stopColor="#0C1322" />
          </linearGradient>
          <linearGradient id="lsmem-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>
          <linearGradient id="lsmem-xray" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#FB7185" stopOpacity="0.14" />
          </linearGradient>
          <linearGradient id="lsmem-audit" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FACC15" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#FACC15" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="lsmem" />

        {/* Armored Vault Comparison Hall Backdrop */}
        <rect x="24" y="48" width="1152" height="440" rx="14" fill="url(#lsmem-wall)" stroke="#334155" strokeWidth="1.8" />
        {/* Overhead Brass Audit Gantry Rail */}
        <rect x="64" y="64" width="1072" height="10" rx="4" fill="url(#lsmem-brass)" />
        {/* Marble Floor Divider */}
        <rect x="26" y="410" width="1148" height="76" rx="4" fill="#1E293B" />
        <line x1="26" y1="410" x2="1174" y2="410" stroke="#D9A54C" strokeWidth="2.4" />

        {/* Header */}
        <text x="28" y="30" fill="#E2E8F0" fontSize="12" fontWeight="700" fontFamily={FONT} letterSpacing="0.1em">
          LSASS MEMORY FORENSICS · UNSHIELDED VAULT (PPL = 0) VS. RUNASPPL = 1 + VBS CREDENTIAL GUARD
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#7DD3FC" fontSize="12" fontWeight="700" fontFamily={FONT}>
          0x00007FF7A8100000 · LsaIso.exe
        </text>

        {/* SWEEPING GOLDEN OVERHEAD AUDIT GANTRY BEAM (Starts centered at x=600) */}
        <g transform="translate(600, 69)">
          <g className="lsmem-gantry">
            <rect x="-26" y="-8" width="52" height="20" rx="4" fill="#1E293B" stroke="#FACC15" strokeWidth="2" />
            <polygon points="-14,12 14,12 58,340 -58,340" fill="url(#lsmem-audit)" />
            <line x1="0" y1="12" x2="0" y2="340" stroke="#FACC15" strokeWidth="2" strokeDasharray="6 5" opacity="0.65" />
          </g>
        </g>

        {/* LEFT HALF: UNSHIELDED SAFE-DEPOSIT VAULT (PPL = 0) */}
        <g transform="translate(46, 94)">
          <rect x="0" y="0" width="524" height="314" rx="14" fill="#14101C" stroke="#F43F5E" strokeWidth="2.4" />
          <rect x="14" y="12" width="496" height="36" rx="6" fill="#450A0A" stroke="#FB7185" strokeWidth="1.4" />
          <text x="262" y="34" textAnchor="middle" fill="#FEF08A" fontSize="11.6" fontWeight="800" fontFamily={FONT}>
            UNSHIELDED VAULT #684 · PPL = 0 (EPROCESS.Protection = 0x00)
          </text>

          {/* Mini Brass X-Ray Lens Emitter (Left) */}
          <rect x="20" y="126" width="66" height="54" rx="6" fill="#5C2D16" stroke="url(#lsmem-brass)" strokeWidth="2.6" />
          <rect x="86" y="138" width="32" height="30" rx="3" fill="url(#lsmem-brass)" />
          <circle cx="120" cy="153" r="11" fill="#F43F5E" stroke="#FEF08A" strokeWidth="2" />
          <text x="64" y="200" textAnchor="middle" fill="#FDA4AF" fontSize="9.4" fontWeight="700" fontFamily={FONT}>
            rundll32 #24
          </text>
          <text x="64" y="214" textAnchor="middle" fill="#FEF08A" fontSize="9.2" fontFamily={FONT}>
            0x1010 OPEN
          </text>

          {/* Crimson X-Ray Cone Penetrating Exposed Vault Drawers */}
          <g transform="translate(128, 153)">
            <g className="lsmem-left-cone">
              <polygon points="0,-12 96,-88 96,88 0,12" fill="url(#lsmem-xray)" />
              <line x1="0" y1="0" x2="96" y2="0" stroke="#FDA4AF" strokeWidth="2.2" strokeDasharray="7 5" />
            </g>
          </g>

          {/* Exposed Safe-Deposit Memory Regions */}
          <rect x="224" y="62" width="282" height="236" rx="8" fill="#0B1220" stroke="#F59E0B" strokeWidth="2" />
          <rect x="236" y="74" width="258" height="62" rx="6" fill="#451A03" stroke="#FBBF24" strokeWidth="1.8" />
          <text x="365" y="97" textAnchor="middle" fill="#FEF08A" fontSize="10.4" fontWeight="800" fontFamily={FONT}>
            0x00007FF7A8100000 (128 KB RW-)
          </text>
          <text x="365" y="119" textAnchor="middle" fill="#FDA4AF" fontSize="9.5" fontFamily={FONT}>
            lsasrv.dll!LogonSessionList (Cleartext RAM)
          </text>

          <rect x="236" y="148" width="258" height="62" rx="6" fill="#451A03" stroke="#FBBF24" strokeWidth="1.8" />
          <text x="365" y="171" textAnchor="middle" fill="#FEF08A" fontSize="10.4" fontWeight="800" fontFamily={FONT}>
            0x00007FFAD4200000 (64 KB R--)
          </text>
          <text x="365" y="193" textAnchor="middle" fill="#FDA4AF" fontSize="9.1" fontFamily={FONT}>
            msv1_0 &amp; kerberos Credential Providers
          </text>

          <rect x="236" y="222" width="258" height="64" rx="6" fill="#450A0A" stroke="#FB7185" strokeWidth="2" />
          <text x="365" y="246" textAnchor="middle" fill="#FEF08A" fontSize="10.4" fontWeight="800" fontFamily={FONT}>
            0x000001C840200000 · 48.2 MB MDMP
          </text>
          <text x="365" y="268" textAnchor="middle" fill="#FDA4AF" fontSize="9.6" fontWeight="700" fontFamily={FONT}>
            VERDICT: FULL NTLM &amp; TGT EXTRACTION
          </text>
        </g>

        {/* RIGHT HALF: HARDENED VAULT (RUNASPPL = 1 + VBS CREDENTIAL GUARD) */}
        <g transform="translate(630, 94)">
          <rect x="0" y="0" width="524" height="314" rx="14" fill="#0B1826" stroke="#38BDF8" strokeWidth="2.4" />
          <rect x="14" y="12" width="496" height="36" rx="6" fill="#062B45" stroke="#38BDF8" strokeWidth="1.4" />
          <text x="262" y="34" textAnchor="middle" fill="#7DD3FC" fontSize="11.6" fontWeight="800" fontFamily={FONT}>
            HARDENED VAULT · RUNASPPL = 1 (Lsa-Light 0x41) + VBS
          </text>

          {/* Blocked Brass X-Ray Lens Emitter (Left of Right Vault) */}
          <rect x="20" y="126" width="66" height="54" rx="6" fill="#5C2D16" stroke="url(#lsmem-brass)" strokeWidth="2.6" />
          <rect x="86" y="138" width="32" height="30" rx="3" fill="url(#lsmem-brass)" />
          <circle cx="120" cy="153" r="11" fill="#F43F5E" />
          <polygon points="128,145 190,122 190,184 128,161" fill="#F43F5E" fillOpacity="0.34" />
          <text x="64" y="200" textAnchor="middle" fill="#94A3B8" fontSize="9.4" fontWeight="700" fontFamily={FONT}>
            rundll32 #24
          </text>
          <text x="64" y="214" textAnchor="middle" fill="#86EFAC" fontSize="9.2" fontWeight="800" fontFamily={FONT}>
            BLOCKED
          </text>

          {/* Glowing Cyan RunAsPPL Armored Blast Shield Wall */}
          <rect x="192" y="62" width="24" height="236" rx="6" fill="#38BDF8" fillOpacity="0.82" stroke="#E0F2FE" strokeWidth="2.4" />

          {/* Emerald Deflection Repel Ring at Impact Face */}
          <g transform="translate(192, 153)">
            <g className="lsmem-repel">
              <circle cx="0" cy="0" r="30" fill="none" stroke="#10B981" strokeWidth="4" />
              <circle cx="0" cy="0" r="18" fill="#052E16" stroke="#34D399" strokeWidth="2.2" />
              <text x="0" y="4" textAnchor="middle" fill="#86EFAC" fontSize="10" fontWeight="800" fontFamily={FONT}>
                DENY
              </text>
            </g>
          </g>

          {/* Protected lsass.exe Space + VTL1 Sub-Vault */}
          <rect x="228" y="62" width="278" height="122" rx="8" fill="#071929" stroke="#38BDF8" strokeWidth="1.8" />
          <text x="367" y="88" textAnchor="middle" fill="#86EFAC" fontSize="11" fontWeight="800" fontFamily={FONT}>
            STATUS_ACCESS_DENIED (0xC0000022)
          </text>
          <text x="367" y="114" textAnchor="middle" fill="#E0F2FE" fontSize="9.8" fontFamily={FONT}>
            Kernel ObRegisterCallbacks strips VM_READ
          </text>
          <text x="367" y="138" textAnchor="middle" fill="#7DD3FC" fontSize="9.8" fontFamily={FONT}>
            lsass.exe holds only opaque VTL1 RPC handles
          </text>
          <text x="367" y="164" textAnchor="middle" fill="#FEF08A" fontSize="9.1" fontWeight="700" fontFamily={FONT}>
            WinInit EID 12 · Protected Process Light
          </text>

          {/* Hypervisor VTL1 Sub-Vault (LsaIso.exe) */}
          <g transform="translate(228, 198)">
            <g className="lsmem-vtl1">
              <rect x="0" y="0" width="278" height="100" rx="8" fill="#052E16" stroke="#22C55E" strokeWidth="2.2" />
              <text x="139" y="28" textAnchor="middle" fill="#86EFAC" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
                VTL1 SUB-VAULT · LsaIso.exe
              </text>
              <text x="139" y="54" textAnchor="middle" fill="#F8FAFC" fontSize="9.8" fontFamily={FONT}>
                NTLM Hashes &amp; Kerberos TGTs isolated by Hyper-V
              </text>
              <text x="139" y="78" textAnchor="middle" fill="#FEF08A" fontSize="9.8" fontWeight="700" fontFamily={FONT}>
                ZERO SECRETS EVEN UNDER RING 0 DUMP
              </text>
            </g>
          </g>
        </g>

        {/* Bottom Verification Telemetry Bar */}
        <g transform="translate(42, 508)">
          <g className="lsmem-bar">
            <rect x="0" y="0" width="1116" height="92" rx="12" fill="#0E1B30" stroke="#38BDF8" strokeWidth="2.2" />
            <rect x="18" y="18" width="168" height="56" rx="8" fill="#062B45" stroke="#7DD3FC" strokeWidth="1.6" />
            <text x="102" y="42" textAnchor="middle" fill="#E0F2FE" fontSize="12" fontWeight="800" fontFamily={FONT}>
              PPL + VTL1
            </text>
            <text x="102" y="61" textAnchor="middle" fill="#86EFAC" fontSize="10" fontFamily={FONT}>
              WININIT EID 12
            </text>
            <text x="208" y="41" fill="#F8FAFC" fontSize="13.2" fontWeight="700" fontFamily={FONT}>
              DEFENSE IN DEPTH: RunAsPPL = 1 blocks Ring 3 dumps while VBS Credential Guard isolates keys in VTL1 (LsaIso.exe)
            </text>
            <text x="208" y="67" fill="#FDE68A" fontSize="11.4" fontFamily={FONT}>
              Audit WinInit Event ID 12 and LsaCfgFlags = 1 (UEFI Lock) across every endpoint so no host drifts back to PPL = 0
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
