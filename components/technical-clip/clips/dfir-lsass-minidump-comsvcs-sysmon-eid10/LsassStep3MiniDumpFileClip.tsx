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
    title: 'dbgcore.dll!MiniDumpWriteDump (MiniDumpWithFullMemory 0x2) snapshots lsass.exe RAM',
    story: 'In one blazing crimson flash across Vault #684, the certified brass camera captures every glowing golden safety-deposit drawer.',
    technical: 'Reads lsasrv.dll!LogonSessionList, msv1_0.dll, and kerberos.dll private heaps into a 48.2 MB memory image.',
  },
  {
    id: 1,
    tag: '02',
    title: 'An instant negative stamped 4D 44 4D 50 93 A7 ("MDMP") writes to C:\\Windows\\Temp\\debug.dmp',
    story: 'A crisp white-bordered X-ray negative glides out the back of the camera onto the corridor mahogany packing table.',
    technical: 'Sysmon Event ID 11 records rundll32.exe (PID 5412) creating C:\\Windows\\Temp\\debug.dmp (48.2 MB) at 0x000001C840200000.',
  },
  {
    id: 2,
    tag: '03',
    title: 'The negative slips into an unlabeled kraft sleeve for quiet off-host pypykatz darkroom parsing',
    story: 'Sliding the negative into a plain brown courier envelope lets the insider leave the bank and develop every key off-site.',
    technical: 'Offline pypykatz lsa minidump debug.dmp extracts NTLM hashes and Kerberos TGTs without touching endpoint AV.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Magic-byte scanning (4D 44 4D 50 93 A7) + Sysmon EID 11 catches renamed LSASS dumps instantly',
    story: 'Inspecting every courier parcel leaving the hall for the MDMP watermark exposes disguised negatives even if relabeled .txt or .png.',
    technical: 'Correlate Sysmon EID 10 + EID 11 from rundll32.exe within 1 second and scan suspicious Temp files for MDMP header.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'X-RAY FLASH', transform: 'scale(1.24) translate(-100px, -16px)' },
  { id: 'MDMP PHOTO', transform: 'scale(1.28) translate(40px, -16px)' },
  { id: 'DARKROOM', transform: 'scale(1.24) translate(110px, -28px)' },
];

export function LsassStep3MiniDumpFileClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.ls3-flash'), { opacity: 0.15, scale: 0.85, transformOrigin: 'center center' });
    tl.set(q('.ls3-neg'), { x: 165, y: -54, opacity: 0 });
    tl.set(q('.ls3-sleeve'), { opacity: 0.45 });
    tl.set(q('.ls3-darkroom'), { opacity: 0.25, y: 12 });
    tl.set(q('.ls3-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.ls3-flash'), { opacity: 1, scale: 1.15, duration: 0.45, ease: 'power2.out' }, 'b0');
    tl.to(q('.ls3-flash'), { opacity: 0.45, scale: 1, duration: 0.45 }, 'b0+=0.48');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.ls3-neg'), { x: 0, y: 0, opacity: 1, duration: clipPace.travel, ease: 'power2.out' }, 'b1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.ls3-neg'), { x: -124, duration: clipPace.teach, ease: 'power2.inOut' }, 'b2');
    tl.to(q('.ls3-sleeve'), { opacity: 1, duration: 0.4 }, 'b2');
    tl.to(q('.ls3-darkroom'), { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' }, 'b2+=0.25');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.ls3-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-lsass-step3"
      stageLabel="STEP #3"
      mitreId="T1003.001"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Brass X-ray camera flashing Vault 684, ejecting instant MDMP photo negative onto mahogany packing table into unlabeled kraft sleeve for offline pypykatz parsing"
      >
        <defs>
          <linearGradient id="ls3-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#151E30" />
            <stop offset="75%" stopColor="#1E293E" />
            <stop offset="100%" stopColor="#0E1525" />
          </linearGradient>
          <linearGradient id="ls3-wood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6D381E" />
            <stop offset="100%" stopColor="#3B1A0D" />
          </linearGradient>
          <linearGradient id="ls3-kraft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C99B63" />
            <stop offset="100%" stopColor="#9A6D39" />
          </linearGradient>
          <linearGradient id="ls3-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>
          <radialGradient id="ls3-burst" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDA4AF" stopOpacity="0.88" />
            <stop offset="50%" stopColor="#E11D48" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#E11D48" stopOpacity="0" />
          </radialGradient>
        </defs>

        <FilmBackdrop prefix="ls3" />

        {/* Bank Hall Corridor Backdrop */}
        <rect x="24" y="48" width="1152" height="436" rx="14" fill="url(#ls3-wall)" stroke="#334155" strokeWidth="1.8" />
        <rect x="26" y="416" width="1148" height="66" rx="4" fill="#232E42" />
        <line x1="26" y1="416" x2="1174" y2="416" stroke="#D9A54C" strokeWidth="2.4" />

        {/* Header */}
        <text x="28" y="30" fill="#E2E8F0" fontSize="12" fontWeight="700" fontFamily={FONT} letterSpacing="0.1em">
          dbgcore!MiniDumpWriteDump (0x2) · C:\Windows\Temp\debug.dmp (48.2 MB) · MAGIC 4D 44 4D 50 93 A7
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#FBBF24" fontSize="12" fontWeight="700" fontFamily={FONT}>
          SYSMON EID 11 · MDMP
        </text>

        {/* LEFT ZONE: Corridor Mahogany Packing Table + Kraft Courier Sleeve + Off-Site Darkroom */}
        <g transform="translate(52, 72)">
          {/* Off-Site Darkroom Risk Inset Card (Top Left) */}
          <g className="ls3-darkroom">
            <rect x="0" y="0" width="388" height="114" rx="10" fill="#0B1324" stroke="#38BDF8" strokeWidth="1.8" />
            <rect x="12" y="10" width="364" height="26" rx="5" fill="#082F49" stroke="#38BDF8" strokeWidth="1" />
            <text x="194" y="27" textAnchor="middle" fill="#7DD3FC" fontSize="10.6" fontWeight="800" fontFamily={FONT}>
              OFF-SITE DARKROOM RISK · pypykatz
            </text>
            <text x="20" y="57" fill="#FEF08A" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
              $ pypykatz lsa minidump debug.dmp
            </text>
            <text x="20" y="78" fill="#FDA4AF" fontSize="9.8" fontFamily={FONT}>
              Extracts NTLM Hashes &amp; Kerberos TGTs offline
            </text>
            <text x="20" y="99" fill="#94A3B8" fontSize="9.4" fontFamily={FONT}>
              Zero endpoint AV alerts once file leaves WKS-ADM-07
            </text>
          </g>

          {/* Corridor Mahogany Packing Table */}
          <rect x="8" y="294" width="448" height="18" rx="4" fill="url(#ls3-wood)" stroke="#D9A54C" strokeWidth="2" />
          <rect x="28" y="312" width="16" height="82" fill="#4A2210" />
          <rect x="420" y="312" width="16" height="82" fill="#4A2210" />
          <rect x="28" y="362" width="408" height="10" fill="#5C2D16" />
          <rect x="114" y="324" width="236" height="30" rx="5" fill="#160A16" stroke="#F43F5E" strokeWidth="1.3" />
          <text x="232" y="343" textAnchor="middle" fill="#FDA4AF" fontSize="10" fontWeight="700" fontFamily={FONT}>
            CORRIDOR PACKING TABLE · EID 11
          </text>

          {/* Unlabeled Brown Kraft Courier Sleeve on Table (Left side) */}
          <g transform="translate(26, 174)">
            <g className="ls3-sleeve">
              <rect x="0" y="0" width="176" height="118" rx="6" fill="url(#ls3-kraft)" stroke="#78350F" strokeWidth="2.4" />
              <polyline points="2,2 88,52 174,2" fill="none" stroke="#78350F" strokeWidth="2" />
              <circle cx="88" cy="52" r="7" fill="#D9A54C" stroke="#451A03" strokeWidth="1.5" />
              <text x="88" y="80" textAnchor="middle" fill="#3B1A0D" fontSize="10.2" fontWeight="800" fontFamily={FONT}>
                KRAFT COURIER
              </text>
              <text x="88" y="97" textAnchor="middle" fill="#7F1D1D" fontSize="9.2" fontWeight="700" fontFamily={FONT}>
                debug.dmp (48.2 MB)
              </text>
            </g>
          </g>

          {/* Instant White-Bordered X-Ray Photo Negative Gliding Into Kraft Sleeve */}
          <g transform="translate(228, 158)">
            <g className="ls3-neg">
              <rect x="0" y="0" width="166" height="134" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
              <rect x="10" y="10" width="146" height="82" rx="4" fill="#180A1C" stroke="#FB7185" strokeWidth="1.5" />
              {/* Mini X-ray of 6 credential drawers inside photo */}
              {[0, 1, 2].map((r) => (
                <g key={r}>
                  <rect x="20" y={18 + r * 24} width="58" height="18" rx="2" fill="#9F1239" fillOpacity="0.65" stroke="#FBBF24" strokeWidth="1" />
                  <rect x="86" y={18 + r * 24} width="58" height="18" rx="2" fill="#9F1239" fillOpacity="0.65" stroke="#FBBF24" strokeWidth="1" />
                </g>
              ))}
              <text x="83" y="108" textAnchor="middle" fill="#0F172A" fontSize="10.2" fontWeight="800" fontFamily={FONT}>
                4D 44 4D 50 93 A7
              </text>
              <text x="83" y="123" textAnchor="middle" fill="#BE123C" fontSize="9" fontWeight="700" fontFamily={FONT}>
                &quot;MDMP&quot; · 0x1C840200000
              </text>
            </g>
          </g>
        </g>

        {/* CENTER: Brass Photographer Camera Firing Blazing Crimson Flash */}
        <g transform="translate(534, 154)">
          {/* Blazing Flash Burst Halo */}
          <g transform="translate(152, 34)">
            <g className="ls3-flash">
              <circle cx="0" cy="0" r="88" fill="url(#ls3-burst)" />
            </g>
          </g>

          {/* Flash Reflector Hood */}
          <line x1="120" y1="36" x2="120" y2="72" stroke="#D9A54C" strokeWidth="5" />
          <path d="M 102 18 L 144 26 L 144 50 L 102 58 Z" fill="url(#ls3-brass)" />
          <circle cx="144" cy="38" r="10" fill="#FEF08A" />

          {/* Camera Body & Rear Negative Eject Slot */}
          <rect x="42" y="72" width="88" height="74" rx="6" fill="#5C2D16" stroke="url(#ls3-brass)" strokeWidth="3.2" />
          <rect x="34" y="102" width="10" height="24" rx="2" fill="#0F172A" stroke="#FB7185" strokeWidth="1.4" />
          <polygon points="130,80 184,88 184,132 130,140" fill="#1E293B" stroke="#475569" strokeWidth="2" />
          <rect x="184" y="90" width="44" height="40" rx="4" fill="url(#ls3-brass)" />
          <circle cx="232" cy="110" r="16" fill="#F43F5E" stroke="#FEF08A" strokeWidth="2.5" />

          {/* Tripod & Cart Base */}
          <line x1="112" y1="146" x2="72" y2="226" stroke="#D9A54C" strokeWidth="6" />
          <line x1="112" y1="146" x2="112" y2="226" stroke="#D9A54C" strokeWidth="7" />
          <line x1="112" y1="146" x2="154" y2="226" stroke="#D9A54C" strokeWidth="6" />
          <rect x="44" y="226" width="154" height="18" rx="4" fill="#5C2D16" stroke="#D9A54C" strokeWidth="2.2" />
          <circle cx="72" cy="254" r="12" fill="#1E293B" stroke="#D9A54C" strokeWidth="3" />
          <circle cx="172" cy="254" r="12" fill="#1E293B" stroke="#D9A54C" strokeWidth="3" />

          <rect x="26" y="182" width="192" height="32" rx="5" fill="#1A0B14" stroke="#FB7185" strokeWidth="1.4" />
          <text x="122" y="202" textAnchor="middle" fill="#FEF08A" fontSize="9.6" fontWeight="800" fontFamily={FONT}>
            MiniDumpWithFullMemory (0x2)
          </text>
        </g>

        {/* Crimson Exposure Cone Into Vault */}
        <polygon points="774,254 868,142 868,386 774,274" fill="#F43F5E" fillOpacity="0.3" />

        {/* RIGHT ZONE: Illuminated Cutaway Vault #684 */}
        <g transform="translate(866, 98)">
          <rect x="0" y="0" width="286" height="318" rx="14" fill="#334155" stroke="#94A3B8" strokeWidth="2.8" />
          <rect x="16" y="14" width="254" height="38" rx="6" fill="#0B1324" stroke="#F43F5E" strokeWidth="1.6" />
          <text x="143" y="38" textAnchor="middle" fill="#FEF08A" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
            VAULT #684 · FULL SNAPSHOT
          </text>

          <rect x="18" y="64" width="250" height="236" rx="8" fill="#120914" stroke="#FB7185" strokeWidth="2" />
          {[
            { y: 76, a: 'lsasrv.dll', b: 'LogonSessionList' },
            { y: 150, a: 'msv1_0.dll', b: 'NTLM Hash Pool' },
            { y: 224, a: 'kerberos.dll', b: 'TGT & Session Keys' },
          ].map((row, idx) => (
            <g key={idx} transform={`translate(28, ${row.y})`}>
              <rect x="0" y="0" width="230" height="62" rx="6" fill="#451A03" stroke="#FBBF24" strokeWidth="2" />
              <text x="115" y="25" textAnchor="middle" fill="#FEF08A" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
                {row.a}
              </text>
              <text x="115" y="45" textAnchor="middle" fill="#FDA4AF" fontSize="9.8" fontFamily={FONT}>
                {row.b}
              </text>
            </g>
          ))}
        </g>

        {/* Bottom Forensic Telemetry Bar */}
        <g transform="translate(42, 508)">
          <g className="ls3-bar">
            <rect x="0" y="0" width="1116" height="92" rx="12" fill="#191330" stroke="#F59E0B" strokeWidth="2.2" />
            <rect x="18" y="18" width="168" height="56" rx="8" fill="#450A0A" stroke="#FB7185" strokeWidth="1.6" />
            <text x="102" y="42" textAnchor="middle" fill="#FEF08A" fontSize="12" fontWeight="800" fontFamily={FONT}>
              MDMP WATERMARK
            </text>
            <text x="102" y="61" textAnchor="middle" fill="#FDA4AF" fontSize="10" fontFamily={FONT}>
              4D 44 4D 50 93 A7
            </text>
            <text x="208" y="41" fill="#F8FAFC" fontSize="13.2" fontWeight="700" fontFamily={FONT}>
              ARTIFACT PROOF: Renaming debug.dmp to .log or .png NEVER erases magic bytes 4D 44 4D 50 (&quot;MDMP&quot;)
            </text>
            <text x="208" y="67" fill="#FDE68A" fontSize="11.4" fontFamily={FONT}>
              Sysmon EID 11 (rundll32.exe creating &gt;10 MB Temp file) + USN Journal preserve creation proof even after deletion
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
