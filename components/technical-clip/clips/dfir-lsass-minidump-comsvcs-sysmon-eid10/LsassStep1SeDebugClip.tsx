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
    title: 'CORP\\adm_jchen opens an elevated cmd.exe (PID 4920) on WKS-ADM-07 carrying SeDebugPrivilege',
    story: 'At the mahogany reception desk, the insider flips open the velvet display case and raises the hexagonal golden inspector badge.',
    technical: 'Windows Security Event ID 4672 logs Special Privileges Assigned (SeDebugPrivilege) on the High-integrity logon token.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Elevated shell runs tasklist /fi "imagename eq lsass.exe" to resolve the live numeric PID',
    story: 'A brass conduit sweeps the marble hall’s glowing cyan room directory until the scanner pins Vault Room #684.',
    technical: 'comsvcs.dll MiniDump requires an exact decimal PID argument; services.exe (PID 620) spawns lsass.exe as PID 684.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Target Vault #684 (lsass.exe · SYSTEM) is confirmed unprotected with RunAsPPL disabled (PPL = 0)',
    story: 'With no armored steel blast shield bolted over Room #684, the golden badge clears the way to summon the vault photographer.',
    technical: 'On WKS-ADM-07 (10.20.14.37), EPROCESS.Protection is 0x00, leaving LSASS open to SeDebugPrivilege PROCESS_VM_READ handles.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Correlate Security EID 4672 with Sysmon EID 1 tasklist discovery before rundll32.exe launches',
    story: 'Noticing an inspector badge pulled right before a vault room lookup gives bank security an early warning before any film is exposed.',
    technical: 'Hunt for High-integrity cmd.exe/powershell.exe running tasklist or Get-Process lsass immediately after EID 4672.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'BADGE DESK', transform: 'scale(1.24) translate(110px, -16px)' },
  { id: 'VAULT #684', transform: 'scale(1.25) translate(-100px, -16px)' },
  { id: 'TELEMETRY', transform: 'scale(1.22) translate(-10px, -110px)' },
];

export function LsassStep1SeDebugClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.ls1-badge'), { y: 36, opacity: 0.4, scale: 0.88, transformOrigin: 'center center' });
    tl.set(q('.ls1-lid'), { rotation: 0, transformOrigin: 'left bottom' });
    tl.set(q('.ls1-wire'), { strokeDasharray: 260, strokeDashoffset: 260 });
    tl.set(q('.ls1-scan'), { y: -96, opacity: 0.9 });
    tl.set(q('.ls1-pid-lock'), { opacity: 0.25 });
    tl.set(q('.ls1-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.ls1-lid'), { rotation: -58, duration: 0.65, ease: 'power2.out' }, 'b0');
    tl.to(q('.ls1-badge'), { y: 0, opacity: 1, scale: 1, duration: clipPace.travel, ease: 'back.out(1.6)' }, 'b0+=0.15');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.ls1-wire'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b1');
    tl.to(q('.ls1-scan'), { y: 0, duration: clipPace.teach, ease: 'power2.inOut' }, 'b1+=0.15');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.ls1-pid-lock'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b2');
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
      mitreId="T1134"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Armored bank hall reception desk raising SeDebugPrivilege golden inspector badge and scanning the vault room directory for lsass.exe PID 684"
      >
        <defs>
          <linearGradient id="ls1-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#162033" />
            <stop offset="72%" stopColor="#1E2B42" />
            <stop offset="100%" stopColor="#0E1525" />
          </linearGradient>
          <linearGradient id="ls1-wood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6D381E" />
            <stop offset="100%" stopColor="#3B1A0D" />
          </linearGradient>
          <linearGradient id="ls1-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>
          <linearGradient id="ls1-marble" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2A3548" />
            <stop offset="50%" stopColor="#36435A" />
            <stop offset="100%" stopColor="#253042" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="ls1" />

        {/* Architectural Bank Hall Backdrop */}
        <rect x="24" y="48" width="1152" height="436" rx="14" fill="url(#ls1-wall)" stroke="#334155" strokeWidth="1.8" />
        {/* Architectural Bank Fluted Pilasters */}
        <rect x="44" y="56" width="28" height="360" fill="#23314A" stroke="#475569" strokeWidth="1" />
        <rect x="1128" y="56" width="28" height="360" fill="#23314A" stroke="#475569" strokeWidth="1" />
        {/* Brass Wainscot Dado Rail */}
        <line x1="26" y1="354" x2="1174" y2="354" stroke="#B47E2F" strokeWidth="3" opacity="0.65" />
        {/* Marble Hall Floor */}
        <rect x="26" y="414" width="1148" height="68" rx="4" fill="url(#ls1-marble)" />
        <line x1="26" y1="414" x2="1174" y2="414" stroke="#D9A54C" strokeWidth="2.5" />

        {/* Header Metadata */}
        <text x="28" y="30" fill="#E2E8F0" fontSize="12" fontWeight="700" fontFamily={FONT} letterSpacing="0.1em">
          WKS-ADM-07 (10.20.14.37) · ELEVATED GOLDEN INSPECTOR BADGE &amp; VAULT DIRECTORY #684
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#FBBF24" fontSize="12" fontWeight="700" fontFamily={FONT}>
          SECURITY EID 4672 · SeDebugPrivilege
        </text>

        {/* LEFT ZONE: Executive Mahogany Reception Desk & Velvet Case */}
        <g transform="translate(88, 92)">
          {/* Wall Plaque Behind Desk */}
          <rect x="14" y="0" width="388" height="44" rx="8" fill="#1E140B" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="208" y="18" textAnchor="middle" fill="#FDE68A" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
            CORP\adm_jchen · HIGH INTEGRITY TOKEN
          </text>
          <text x="208" y="35" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily={FONT}>
            cmd.exe (PID 4920) · Security Event ID 4672
          </text>

          {/* Rising Hexagonal Golden Inspector Badge */}
          <g transform="translate(208, 128)">
            <g className="ls1-badge">
              <circle cx="0" cy="0" r="54" fill="#F59E0B" opacity="0.16" />
              <polygon
                points="0,-42 36,-21 36,21 0,42 -36,21 -36,-21"
                fill="url(#ls1-brass)"
                stroke="#FEF08A"
                strokeWidth="2.6"
              />
              <circle cx="0" cy="0" r="24" fill="#7F1D1D" stroke="#FDE68A" strokeWidth="1.8" />
              <polygon
                points="0,-14 4,-4 15,-4 6,3 9,14 0,7 -9,14 -6,3 -15,-4 -4,-4"
                fill="#FEF08A"
              />
              <rect x="-74" y="48" width="148" height="22" rx="5" fill="#451A03" stroke="#F59E0B" strokeWidth="1.4" />
              <text x="0" y="63" textAnchor="middle" fill="#FEF08A" fontSize="10.2" fontWeight="800" fontFamily={FONT}>
                SeDebugPrivilege
              </text>
            </g>
          </g>

          {/* Hinged Glass Velvet Presentation Case Lid */}
          <g transform="translate(132, 206)">
            <g className="ls1-lid">
              <rect x="0" y="-44" width="152" height="44" rx="5" fill="#38BDF8" fillOpacity="0.16" stroke="#7DD3FC" strokeWidth="2" />
            </g>
          </g>
          {/* Velvet Tray Base */}
          <rect x="128" y="206" width="160" height="18" rx="4" fill="#064E3B" stroke="#D97706" strokeWidth="1.8" />

          {/* Executive Mahogany Desk */}
          <rect x="12" y="224" width="392" height="18" rx="4" fill="url(#ls1-wood)" stroke="#D9A54C" strokeWidth="2" />
          <rect x="26" y="242" width="110" height="106" rx="4" fill="url(#ls1-wood)" stroke="#78350F" strokeWidth="1.5" />
          <rect x="280" y="242" width="110" height="106" rx="4" fill="url(#ls1-wood)" stroke="#78350F" strokeWidth="1.5" />
          <rect x="136" y="242" width="144" height="94" fill="#2A130A" stroke="#78350F" strokeWidth="1.4" />
          {/* Brass Drawer Pulls */}
          <rect x="64" y="266" width="34" height="6" rx="2" fill="#D9A54C" />
          <rect x="64" y="302" width="34" height="6" rx="2" fill="#D9A54C" />
          <rect x="318" y="266" width="34" height="6" rx="2" fill="#D9A54C" />
          <rect x="318" y="302" width="34" height="6" rx="2" fill="#D9A54C" />
          {/* Desk Front Brass Nameplate */}
          <rect x="148" y="266" width="120" height="44" rx="5" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.4" />
          <text x="208" y="285" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="800" fontFamily={FONT}>
            ADMIN DESK
          </text>
          <text x="208" y="301" textAnchor="middle" fill="#7DD3FC" fontSize="9.2" fontFamily={FONT}>
            EID 4672 LOGON
          </text>
        </g>

        {/* CENTER CONDUIT: Privilege Verification Link -> Directory Lookup */}
        <path d="M 498 256 L 640 256" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <path className="ls1-wire" d="M 500 256 L 638 256" stroke="#F59E0B" strokeWidth="4.5" strokeDasharray="10 6" />
        <rect x="512" y="218" width="114" height="24" rx="5" fill="#1E140B" stroke="#F59E0B" strokeWidth="1.2" />
        <text x="569" y="234" textAnchor="middle" fill="#FDE68A" fontSize="9.8" fontWeight="700" fontFamily={FONT}>
          tasklist QUERY
        </text>

        {/* RIGHT ZONE: Brass-Framed Bank Vault Room Directory Kiosk */}
        <g transform="translate(646, 86)">
          {/* Kiosk Brass Frame */}
          <rect x="0" y="0" width="466" height="314" rx="14" fill="#0B1324" stroke="url(#ls1-brass)" strokeWidth="4" />
          {/* Kiosk Top Banner */}
          <rect x="14" y="14" width="438" height="42" rx="6" fill="#0C2544" stroke="#38BDF8" strokeWidth="1.4" />
          <text x="233" y="34" textAnchor="middle" fill="#7DD3FC" fontSize="12.5" fontWeight="800" fontFamily={FONT}>
            BANK VAULT ROOM DIRECTORY · tasklist
          </text>
          <text x="233" y="50" textAnchor="middle" fill="#94A3B8" fontSize="9.8" fontFamily={FONT}>
            tasklist /fi &quot;imagename eq lsass.exe&quot;
          </text>

          {/* Directory Rows */}
          <rect x="20" y="72" width="426" height="42" rx="6" fill="#111C30" stroke="#334155" />
          <text x="36" y="98" fill="#94A3B8" fontSize="11" fontFamily={FONT}>
            PID 4 · System (Kernel Root)
          </text>

          <rect x="20" y="122" width="426" height="42" rx="6" fill="#111C30" stroke="#334155" />
          <text x="36" y="148" fill="#CBD5E1" fontSize="11" fontFamily={FONT}>
            PID 620 · services.exe (Service Control Manager)
          </text>

          {/* Target Locked Vault Room #684 Row */}
          <g transform="translate(20, 174)">
            <g className="ls1-pid-lock">
              <rect x="0" y="0" width="426" height="62" rx="8" fill="#450A0A" stroke="#F59E0B" strokeWidth="2.4" />
              <text x="16" y="25" fill="#FEF08A" fontSize="12.5" fontWeight="800" fontFamily={FONT}>
                VAULT #684 · lsass.exe · SYSTEM
              </text>
              <text x="16" y="47" fill="#FDA4AF" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
                STATUS: UNPROTECTED (PPL = 0) · READY FOR #24
              </text>
              <rect x="334" y="14" width="78" height="32" rx="6" fill="#B45309" stroke="#FEF08A" strokeWidth="1.4" />
              <text x="373" y="34" textAnchor="middle" fill="#FEF9C3" fontSize="11" fontWeight="800" fontFamily={FONT}>
                LOCKED
              </text>
            </g>
          </g>

          {/* Sweeping Cyan Laser Scan Line */}
          <g transform="translate(20, 204)">
            <g className="ls1-scan">
              <rect x="0" y="-3" width="426" height="6" rx="3" fill="#38BDF8" opacity="0.88" />
            </g>
          </g>

          {/* Parent Chain Footer Inside Kiosk */}
          <rect x="20" y="250" width="426" height="46" rx="6" fill="#091120" stroke="#1E3A5F" />
          <text x="233" y="270" textAnchor="middle" fill="#7DD3FC" fontSize="10.4" fontWeight="700" fontFamily={FONT}>
            PROCESS TREE: services.exe (620) -&gt; lsass.exe (684)
          </text>
          <text x="233" y="287" textAnchor="middle" fill="#FDE68A" fontSize="10" fontFamily={FONT}>
            NUMERIC PID 684 REQUIRED BY comsvcs.dll, MiniDump (#24)
          </text>

          {/* Kiosk Mahogany Pedestal */}
          <rect x="36" y="314" width="394" height="34" rx="4" fill="url(#ls1-wood)" stroke="#D9A54C" strokeWidth="1.6" />
        </g>

        {/* Bottom DFIR Correlation Telemetry Bar */}
        <g transform="translate(42, 508)">
          <g className="ls1-bar">
            <rect x="0" y="0" width="1116" height="92" rx="12" fill="#131B36" stroke="#F59E0B" strokeWidth="2.2" />
            <rect x="18" y="18" width="168" height="56" rx="8" fill="#451A03" stroke="#FBBF24" strokeWidth="1.6" />
            <text x="102" y="42" textAnchor="middle" fill="#FEF08A" fontSize="12" fontWeight="800" fontFamily={FONT}>
              PRE-DUMP GATE
            </text>
            <text x="102" y="61" textAnchor="middle" fill="#FDE68A" fontSize="10" fontFamily={FONT}>
              EID 4672 + EID 1
            </text>
            <text x="208" y="41" fill="#F8FAFC" fontSize="13.2" fontWeight="700" fontFamily={FONT}>
              DFIR PRECURSOR: Security EID 4672 (SeDebugPrivilege) + cmd.exe PID 4920 tasklist lookup for lsass.exe (PID 684)
            </text>
            <text x="208" y="67" fill="#FDE68A" fontSize="11.4" fontFamily={FONT}>
              Flagging LSASS PID discovery immediately after elevated privilege assignment alerts defenders before OpenProcess(0x1010)
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
