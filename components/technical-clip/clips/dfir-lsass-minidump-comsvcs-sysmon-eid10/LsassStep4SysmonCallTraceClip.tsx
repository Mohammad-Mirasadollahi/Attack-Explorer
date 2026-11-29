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
    title: 'Sysmon kernel driver logs Event ID 10 (ProcessAccess) as rundll32.exe opens lsass.exe with 0x1010',
    story: 'High above the marble corridor, the elevated glass security guard booth flashes bright violet on its overhead SIEM console.',
    technical: 'SIEM correlates Sysmon EID 1 (ordinal #24), EID 10 (Source=rundll32.exe, Target=lsass.exe, 0x1010), and EID 11 (debug.dmp).',
  },
  {
    id: 1,
    tag: '02',
    title: 'The EID 10 CallTrace locks onto ntdll -> KERNELBASE -> comsvcs.dll -> dbgcore.dll',
    story: 'A sharp violet spotlight shoots straight from the glass guard booth onto the caught brass photographer cart and kraft parcel.',
    technical: 'CallTrace exposes comsvcs.dll + dbgcore.dll even if rundll32.exe is renamed or ordinal #24 hides "MiniDump".',
  },
  {
    id: 2,
    tag: '03',
    title: 'Containment isolates WKS-ADM-07 and slams a RunAsPPL = 1 + VBS Credential Guard blast shield over Vault #684',
    story: 'Security isolates the hall, revokes compromised keys, and bolts a glowing cyan armored blast shield permanently across the vault door.',
    technical: 'HKLM\\SYSTEM\\CurrentControlSet\\Control\\Lsa\\RunAsPPL = 1 (PsProtectedSignerLsa-Light) returns STATUS_ACCESS_DENIED (0xC0000022).',
  },
  {
    id: 3,
    tag: '04',
    title: 'Pair Sysmon EID 10 CallTrace detection with RunAsPPL + VBS Credential Guard + ASR LSASS blocking',
    story: 'Overhead guard-booth visibility combined with an armored cyan vault shield stops credential theft cold.',
    technical: 'Enforce RunAsPPL with UEFI Lock, VBS Credential Guard (LsaIso.exe), and Defender ASR rule for LSASS credential theft.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'GUARD BOOTH', transform: 'scale(1.24) translate(-10px, 60px)' },
  { id: 'CAUGHT CART', transform: 'scale(1.25) translate(115px, -35px)' },
  { id: 'PPL SHIELD', transform: 'scale(1.25) translate(-115px, -25px)' },
];

export function LsassStep4SysmonCallTraceClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.ls4-beacon'), { opacity: 0.35, scale: 0.85, transformOrigin: 'center center' });
    tl.set(q('.ls4-spotlight'), { opacity: 0 });
    tl.set(q('.ls4-trace-card'), { opacity: 0.25, y: 10 });
    tl.set(q('.ls4-shield'), { y: -180, opacity: 0 });
    tl.set(q('.ls4-denied'), { opacity: 0, scale: 0.85, transformOrigin: 'center center' });
    tl.set(q('.ls4-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.ls4-beacon'), { opacity: 1, scale: 1.2, duration: 0.55, ease: 'power2.out' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.ls4-spotlight'), { opacity: 1, duration: 0.65, ease: 'power2.out' }, 'b1');
    tl.to(q('.ls4-trace-card'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b1+=0.15');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.ls4-shield'), { y: 0, opacity: 1, duration: clipPace.travel, ease: 'power3.out' }, 'b2');
    tl.to(q('.ls4-denied'), { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(1.6)' }, 'b2+=0.45');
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
      mitreId="T1003.001"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Elevated glass security guard booth beaming violet Sysmon EID 10 CallTrace spotlight onto caught photographer cart while RunAsPPL cyan blast shield slams over Vault 684"
      >
        <defs>
          <linearGradient id="ls4-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#12182B" />
            <stop offset="75%" stopColor="#1C2540" />
            <stop offset="100%" stopColor="#0C1222" />
          </linearGradient>
          <linearGradient id="ls4-beam" x1="0.8" y1="0" x2="0.1" y2="1">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.62" />
            <stop offset="65%" stopColor="#7C3AED" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#A855F7" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="ls4-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>
          <linearGradient id="ls4-ppl" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.88" />
            <stop offset="50%" stopColor="#0284C7" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#0369A1" stopOpacity="0.86" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="ls4" />

        {/* Bank Vault Hall Backdrop */}
        <rect x="24" y="48" width="1152" height="436" rx="14" fill="url(#ls4-wall)" stroke="#334155" strokeWidth="1.8" />
        <rect x="26" y="416" width="1148" height="66" rx="4" fill="#202A3E" />
        <line x1="26" y1="416" x2="1174" y2="416" stroke="#D9A54C" strokeWidth="2.4" />

        {/* Header */}
        <text x="28" y="30" fill="#E2E8F0" fontSize="12" fontWeight="700" fontFamily={FONT} letterSpacing="0.1em">
          SYSMON EID 10 CALLTRACE SPOTLIGHT &amp; RUNASPPL = 1 + VBS CREDENTIAL GUARD CONTAINMENT
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#C084FC" fontSize="12" fontWeight="700" fontFamily={FONT}>
          EID 1 + 10 + 11 · 0xC0000022
        </text>

        {/* VIOLET CALLTRACE SPOTLIGHT BEAM FROM ELEVATED BOOTH TO CAUGHT CART */}
        <g className="ls4-spotlight">
          <polygon points="482,202 522,202 350,424 108,424" fill="url(#ls4-beam)" />
          <ellipse cx="228" cy="424" rx="124" ry="14" fill="#A855F7" fillOpacity="0.34" stroke="#C084FC" strokeWidth="1.8" />
        </g>

        {/* TOP-CENTER: Elevated Glass Security Guard Booth on Steel I-Beam Stanchions */}
        <g transform="translate(382, 58)">
          {/* Steel Support Columns */}
          <rect x="24" y="148" width="14" height="210" fill="#334155" stroke="#475569" />
          <rect x="394" y="148" width="14" height="210" fill="#334155" stroke="#475569" />

          {/* Rotating Violet Roof Alert Beacon */}
          <g transform="translate(216, 12)">
            <g className="ls4-beacon">
              <circle cx="0" cy="0" r="24" fill="#A855F7" fillOpacity="0.28" />
              <rect x="-12" y="-12" width="24" height="20" rx="6" fill="#C084FC" stroke="#F3E8FF" strokeWidth="1.6" />
            </g>
          </g>

          {/* Sloped Roof & Glass Observation Cabin */}
          <rect x="0" y="22" width="432" height="16" rx="4" fill="#1E293B" stroke="#A855F7" strokeWidth="1.8" />
          <rect x="14" y="38" width="404" height="110" rx="6" fill="#1E1038" fillOpacity="0.88" stroke="#A855F7" strokeWidth="2.2" />
          {/* Mullions */}
          <line x1="112" y1="38" x2="112" y2="148" stroke="#475569" strokeWidth="2" />
          <line x1="320" y1="38" x2="320" y2="148" stroke="#475569" strokeWidth="2" />

          {/* Interior Glowing Sysmon EID 10 SIEM Monitor */}
          <rect x="28" y="48" width="376" height="88" rx="6" fill="#0A071A" stroke="#C084FC" strokeWidth="1.6" />
          <text x="216" y="70" textAnchor="middle" fill="#F3E8FF" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
            ELEVATED GLASS GUARD BOOTH · SYSMON EID 10
          </text>
          <text x="216" y="92" textAnchor="middle" fill="#FDA4AF" fontSize="10.2" fontFamily={FONT}>
            Source: rundll32.exe (5412) -&gt; Target: lsass.exe (684)
          </text>
          <text x="216" y="112" textAnchor="middle" fill="#7DD3FC" fontSize="10.4" fontWeight="700" fontFamily={FONT}>
            GrantedAccess: 0x1010 · EID 1 + 10 + 11 CORRELATED
          </text>
          <text x="216" y="130" textAnchor="middle" fill="#FEF08A" fontSize="9.4" fontFamily={FONT}>
            ALERT: CONFIRMED COMSVCS LSASS MINIDUMP ON WKS-ADM-07
          </text>

          {/* Gantry Platform Deck */}
          <rect x="-8" y="148" width="448" height="14" rx="4" fill="#334155" stroke="#D9A54C" strokeWidth="1.6" />
        </g>

        {/* CENTER-BOTTOM: CallTrace Stack Proof Card */}
        <g transform="translate(426, 240)">
          <g className="ls4-trace-card">
            <rect x="0" y="0" width="352" height="162" rx="10" fill="#0B0A1F" stroke="#C084FC" strokeWidth="2" />
            <rect x="12" y="10" width="328" height="28" rx="5" fill="#3B0764" stroke="#A855F7" strokeWidth="1.2" />
            <text x="176" y="29" textAnchor="middle" fill="#F3E8FF" fontSize="11" fontWeight="800" fontFamily={FONT}>
              EID 10 CALLTRACE STACK PROOF
            </text>
            <text x="22" y="60" fill="#94A3B8" fontSize="10.2" fontFamily={FONT}>
              [0] ntdll.dll+9d504 (NtOpenProcess)
            </text>
            <text x="22" y="82" fill="#94A3B8" fontSize="10.2" fontFamily={FONT}>
              [1] KERNELBASE.dll+2c11e (OpenProcess)
            </text>
            <rect x="16" y="92" width="320" height="26" rx="4" fill="#451A03" stroke="#F59E0B" />
            <text x="26" y="109" fill="#FEF08A" fontSize="10.4" fontWeight="800" fontFamily={FONT}>
              [2] comsvcs.dll+3e820 (Ordinal #24)
            </text>
            <rect x="16" y="124" width="320" height="26" rx="4" fill="#450A0A" stroke="#FB7185" />
            <text x="26" y="141" fill="#FDA4AF" fontSize="10.4" fontWeight="800" fontFamily={FONT}>
              [3] dbgcore.dll+16244 (MiniDumpWriteDump)
            </text>
          </g>
        </g>

        {/* LEFT ZONE: Caught Brass Photographer Cart + Kraft Courier Sleeve Under Violet Spotlight */}
        <g transform="translate(86, 208)">
          <rect x="20" y="0" width="248" height="36" rx="7" fill="#3B0764" stroke="#C084FC" strokeWidth="1.6" />
          <text x="144" y="22" textAnchor="middle" fill="#FEF08A" fontSize="10.8" fontWeight="800" fontFamily={FONT}>
            CAUGHT RED-HANDED · #24 CART
          </text>

          {/* Brass Photographer Camera Silhouette */}
          <rect x="78" y="54" width="84" height="66" rx="6" fill="#5C2D16" stroke="url(#ls4-brass)" strokeWidth="3" />
          <polygon points="162,62 206,68 206,108 162,114" fill="#1E293B" stroke="#475569" strokeWidth="1.8" />
          <rect x="206" y="70" width="38" height="34" rx="4" fill="url(#ls4-brass)" />
          <line x1="138" y1="120" x2="104" y2="186" stroke="#D9A54C" strokeWidth="5.5" />
          <line x1="138" y1="120" x2="174" y2="186" stroke="#D9A54C" strokeWidth="5.5" />
          <rect x="76" y="186" width="128" height="16" rx="4" fill="#5C2D16" stroke="#D9A54C" strokeWidth="2" />
          <circle cx="96" cy="212" r="10" fill="#1E293B" stroke="#D9A54C" strokeWidth="2.8" />
          <circle cx="184" cy="212" r="10" fill="#1E293B" stroke="#D9A54C" strokeWidth="2.8" />

          {/* Staged Kraft Envelope Next to Cart */}
          <rect x="0" y="146" width="66" height="56" rx="5" fill="#B8874E" stroke="#78350F" strokeWidth="2" />
          <text x="33" y="178" textAnchor="middle" fill="#3B1A0D" fontSize="8.8" fontWeight="800" fontFamily={FONT}>
            MDMP
          </text>
        </g>

        {/* RIGHT ZONE: Vault #684 Slamming Permanent Cyan RunAsPPL + VBS Blast Shield */}
        <g transform="translate(832, 92)">
          {/* Outer Armored Vault Housing */}
          <rect x="0" y="0" width="318" height="324" rx="14" fill="#334155" stroke="#94A3B8" strokeWidth="2.8" />
          <rect x="16" y="14" width="286" height="40" rx="6" fill="#061D2E" stroke="#38BDF8" strokeWidth="1.6" />
          <text x="159" y="32" textAnchor="middle" fill="#7DD3FC" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
            VAULT #684 · HARDENED
          </text>
          <text x="159" y="47" textAnchor="middle" fill="#86EFAC" fontSize="9.4" fontFamily={FONT}>
            RunAsPPL = 1 + VBS LsaIso.exe
          </text>

          {/* Circular Steel Vault Door Behind Shield */}
          <circle cx="159" cy="192" r="96" fill="#475569" stroke="#CBD5E1" strokeWidth="4" />
          <circle cx="159" cy="192" r="46" fill="none" stroke="url(#ls4-brass)" strokeWidth="6" />
          <line x1="159" y1="146" x2="159" y2="238" stroke="#FDE68A" strokeWidth="3.5" />
          <line x1="113" y1="192" x2="205" y2="192" stroke="#FDE68A" strokeWidth="3.5" />

          {/* Slamming Glowing Cyan RunAsPPL Armored Blast Shield */}
          <g transform="translate(22, 66)">
            <g className="ls4-shield">
              <rect x="0" y="0" width="274" height="242" rx="10" fill="url(#ls4-ppl)" stroke="#7DD3FC" strokeWidth="3.2" />
              <line x1="14" y1="62" x2="260" y2="62" stroke="#BAE6FD" strokeWidth="2" opacity="0.6" />
              <line x1="14" y1="184" x2="260" y2="184" stroke="#BAE6FD" strokeWidth="2" opacity="0.6" />
              <text x="137" y="42" textAnchor="middle" fill="#F0F9FF" fontSize="12" fontWeight="800" fontFamily={FONT}>
                RUNASPPL BLAST SHIELD
              </text>
              <text x="137" y="210" textAnchor="middle" fill="#E0F2FE" fontSize="10" fontWeight="700" fontFamily={FONT}>
                PsProtectedSignerLsa-Light
              </text>
              <text x="137" y="229" textAnchor="middle" fill="#FEF08A" fontSize="9.4" fontFamily={FONT}>
                + VBS Credential Guard (VTL1)
              </text>
            </g>
          </g>

          {/* STATUS_ACCESS_DENIED Seal Stamp */}
          <g transform="translate(46, 154)">
            <g className="ls4-denied">
              <rect x="0" y="0" width="226" height="62" rx="8" fill="#052E16" stroke="#34D399" strokeWidth="2.4" />
              <text x="113" y="27" textAnchor="middle" fill="#86EFAC" fontSize="12.2" fontWeight="800" fontFamily={FONT}>
                STATUS_ACCESS_DENIED
              </text>
              <text x="113" y="48" textAnchor="middle" fill="#FEF08A" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
                NTSTATUS 0xC0000022
              </text>
            </g>
          </g>
        </g>

        {/* Bottom Hardening Bar */}
        <g transform="translate(42, 508)">
          <g className="ls4-bar">
            <rect x="0" y="0" width="1116" height="92" rx="12" fill="#171232" stroke="#A855F7" strokeWidth="2.2" />
            <rect x="18" y="18" width="168" height="56" rx="8" fill="#3B0764" stroke="#C084FC" strokeWidth="1.6" />
            <text x="102" y="42" textAnchor="middle" fill="#F3E8FF" fontSize="12" fontWeight="800" fontFamily={FONT}>
              DETECT + LOCK
            </text>
            <text x="102" y="61" textAnchor="middle" fill="#86EFAC" fontSize="10" fontFamily={FONT}>
              EID 10 + PPL
            </text>
            <text x="208" y="41" fill="#F8FAFC" fontSize="12.2" fontWeight="700" fontFamily={FONT}>
              CONTAINMENT: Isolate WKS-ADM-07, rotate exposed NTLM/Kerberos keys, enforce RunAsPPL=1 + VBS
            </text>
            <text x="208" y="67" fill="#FDE68A" fontSize="10.8" fontFamily={FONT}>
              Sysmon EID 10 CallTrace containing comsvcs.dll / dbgcore.dll against lsass.exe catches LOLBins &amp; dumpers
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
