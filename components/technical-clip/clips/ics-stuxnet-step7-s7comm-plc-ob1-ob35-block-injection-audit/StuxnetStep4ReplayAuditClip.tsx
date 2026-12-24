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
    title: 'DB890 replays 21 seconds of pre-recorded healthy telemetry back to WinCC SCADA operator screens',
    story: 'Up on the gauge balcony, twin amber tape reels play back twenty-one seconds of calm green dial readings in an endless loop.',
    technical: 'In-PLC rootkit intercepts process-image inputs so WinCC displays steady 1,064 Hz with zero alarms (MITRE ICS T1692.002).',
  },
  {
    id: 1,
    tag: '02',
    title: 'Split reality: physical centrifuge rotors shudder at 1,410 Hz / 2 Hz while safety interlocks stay silent',
    story: 'Down on the concrete floor the tall silver rotor vibrates violently in red distress while every upstairs lamp stays peacefully emerald.',
    technical: 'Because both STEP 7 (via s7otbxdx.dll) and WinCC (via DB890 replay) lie, operators see no fault until rotors physically fail.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Out-of-band passive copper TAP + clean offline STEP 7 laptop bypass the infected workstation shim',
    story: 'An auditor brings in a sealed offline golden blueprint binder and clips an independent watch gauge directly onto the copper bus.',
    technical: 'Reading S7-315 blocks from a clean engineering host outside s7otbxdx.dll reveals live OB1 (548B), OB35, and DB890.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Forensic KQL & block checksum comparison verify the sabotage and guide clean golden backup re-flash',
    story: 'Comparing the golden binder line by line against the live controller exposes every forged card and restores safe rotor spin.',
    technical: 'Re-flashing from offline golden STEP 7 archive after replacing s7otbxdx.dll and rotating PLC RUN key switches completes containment.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'REAL ROTOR', transform: 'scale(1.24) translate(105px, -12px)' },
  { id: 'DB890 REPLAY', transform: 'scale(1.24) translate(0px, -12px)' },
  { id: 'GOLDEN AUDIT', transform: 'scale(1.24) translate(-105px, -12px)' },
];

export function StuxnetStep4ReplayAuditClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.stx4-tape-loop'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.stx4-rotor-alert'), { opacity: 0.25 });
    tl.set(q('.stx4-audit-beam'), { strokeDasharray: 260, strokeDashoffset: 260 });
    tl.set(q('.stx4-verdict'), { scale: 0.88, opacity: 0, transformOrigin: '160px 60px' });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.stx4-tape-loop'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b0');

    tl.addLabel('b1', `+=${clipPace.hold}`).call(() => setBeat(1), [], 'b1');
    tl.to(q('.stx4-rotor-alert'), { opacity: 1, duration: 0.8, ease: 'power2.out' }, 'b1');

    tl.addLabel('b2', `+=${clipPace.hold}`).call(() => setBeat(2), [], 'b2');
    tl.to(q('.stx4-audit-beam'), { strokeDashoffset: 0, duration: clipPace.teach * 0.75, ease: 'power2.out' }, 'b2');

    tl.addLabel('b3', `+=${clipPace.hold}`).call(() => setBeat(3), [], 'b3');
    tl.to(q('.stx4-verdict'), { scale: 1, opacity: 1, duration: 0.85, ease: 'back.out(1.4)' }, 'b3');

    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-stuxnet-step4"
      stageLabel="STEP 04 · 21s DB890 TELEMETRY REPLAY & CLEAN GOLDEN AUDIT"
      mitreId="T1692.002"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="w-full h-full select-none" aria-label="Step 4 Stuxnet 21-second DB890 telemetry replay and offline golden audit blueprint">
        <FilmBackdrop prefix="stx4" />

        {/* TOP TELEMETRY BANNER */}
        <g transform="translate(28, 20)">
          <rect width="1144" height="44" rx="8" fill="#0d182b" stroke="#059669" strokeWidth="1.5" />
          <rect x="0" y="0" width="8" height="44" rx="4" fill="#10b981" />
          <text x="22" y="27" fill="#f8fafc" fontFamily={FONT} fontSize="13.5" fontWeight="700">
            SPLIT-REALITY DECEPTION: WINCC HMI (1,064 Hz) vs PHYSICAL CASCADE (1,410 Hz -&gt; 2 Hz)
          </text>
          <text x="1124" y="27" textAnchor="end" fill="#6ee7b7" fontFamily={FONT} fontSize="12.5" fontWeight="700">
            MITRE ICS T1692.002 · OFFLINE DIFF
          </text>
        </g>

        {/* COLUMN 1: PHYSICAL REALITY (SHAKING ROTOR) */}
        <g transform="translate(36, 94)">
          <rect width="340" height="420" rx="12" fill="#0c1525" stroke="#9f1239" strokeWidth="1.6" />
          <text x="18" y="30" fill="#fb7185" fontFamily={FONT} fontSize="12.5" fontWeight="800">
            PHYSICAL FLOOR REALITY
          </text>
          <line x1="18" y1="42" x2="322" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(18, 66)">
            <g className="stx4-rotor-alert">
              <rect width="304" height="174" rx="10" fill="#23101a" stroke="#e11d48" strokeWidth="2" />
              <text x="16" y="30" fill="#fda4af" fontFamily={FONT} fontSize="13" fontWeight="800">
                CENTRIFUGE CASCADE #4
              </text>
              <text x="16" y="60" fill="#f8fafc" fontFamily={FONT} fontSize="12">
                Actual Speed: 1,410 Hz -&gt; 2 Hz
              </text>
              <text x="16" y="88" fill="#fbbf24" fontFamily={FONT} fontSize="11.5" fontWeight="700">
                Status: HARMONIC RESONANCE
              </text>
              <text x="16" y="116" fill="#cbd5e1" fontFamily={FONT} fontSize="10.5">
                Mechanical bearing stress spiking
              </text>
              <text x="16" y="144" fill="#fb7185" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                Emergency interlocks: SUPPRESSED
              </text>
            </g>
          </g>

          <rect x="18" y="262" width="304" height="138" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1" />
          <text x="32" y="290" fill="#38bdf8" fontFamily={FONT} fontSize="11.5" fontWeight="700">
            PASSIVE COPPER TAP READING
          </text>
          <text x="32" y="316" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
            Profibus VFD Command != WinCC HMI
          </text>
          <text x="32" y="340" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
            Delta: +346 Hz overspeed hidden
          </text>
          <text x="32" y="366" fill="#34d399" fontFamily={FONT} fontSize="10.5">
            Out-of-band sensor cannot be spoofed
          </text>
        </g>

        {/* COLUMN 2: DB890 21-SECOND TAPE REPLAY -> WINCC */}
        <g transform="translate(406, 94)">
          <rect width="368" height="420" rx="12" fill="#0c1525" stroke="#059669" strokeWidth="1.6" />
          <text x="18" y="30" fill="#34d399" fontFamily={FONT} fontSize="12.5" fontWeight="800">
            WINCC HMI · SPOOFED REPLAY
          </text>
          <line x1="18" y1="42" x2="350" y2="42" stroke="#1e293b" strokeWidth="1" />

          {/* DB890 Tape Loop Box */}
          <rect x="18" y="64" width="332" height="126" rx="9" fill="#1e190b" stroke="#f59e0b" strokeWidth="1.8" />
          <text x="32" y="92" fill="#fde68a" fontFamily={FONT} fontSize="12" fontWeight="800">
            DB890 · 21-SECOND LOOP BUFFER
          </text>
          <text x="32" y="118" fill="#e2e8f0" fontFamily={FONT} fontSize="11">
            Replays nominal 1,064 Hz sensor frame
          </text>
          <path
            className="stx4-tape-loop"
            d="M 42 154 C 98 134, 240 134, 318 154 C 240 174, 98 174, 42 154 Z"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="2.8"
          />

          {/* Calm Green WinCC Display */}
          <rect x="18" y="214" width="332" height="186" rx="9" fill="#08241d" stroke="#10b981" strokeWidth="2" />
          <text x="184" y="246" textAnchor="middle" fill="#6ee7b7" fontFamily={FONT} fontSize="13" fontWeight="800">
            WINCC OPERATOR BALCONY
          </text>
          <text x="184" y="294" textAnchor="middle" fill="#34d399" fontFamily={FONT} fontSize="28" fontWeight="800">
            1,064 Hz · OK
          </text>
          <text x="184" y="328" textAnchor="middle" fill="#a7f3d0" fontFamily={FONT} fontSize="11">
            Alarms: 0 Active · Pressure: Nominal
          </text>
          <text x="184" y="362" textAnchor="middle" fill="#fbbf24" fontFamily={FONT} fontSize="10.5" fontWeight="700">
            DECEPTION: 21s stale recording looped
          </text>
        </g>

        {/* AUDIT LASER CONNECTING TO COLUMN 3 */}
        <path className="stx4-audit-beam" d="M 776 260 L 806 260" stroke="#a855f7" strokeWidth="4" fill="none" />

        {/* COLUMN 3: CLEAN OFFLINE GOLDEN BACKUP AUDIT */}
        <g transform="translate(806, 94)">
          <rect width="358" height="420" rx="12" fill="#131024" stroke="#a855f7" strokeWidth="1.8" />
          <text x="18" y="30" fill="#d8b4fe" fontFamily={FONT} fontSize="12.5" fontWeight="800">
            CLEAN OFFLINE GOLDEN AUDIT
          </text>
          <line x1="18" y1="42" x2="340" y2="42" stroke="#3b0764" strokeWidth="1" />

          <rect x="18" y="64" width="322" height="148" rx="8" fill="#0b1322" stroke="#fbbf24" strokeWidth="1.6" />
          <text x="32" y="90" fill="#fde68a" fontFamily={FONT} fontSize="11.5" fontWeight="800">
            OFFLINE GOLDEN STEP 7 BACKUP
          </text>
          <text x="32" y="116" fill="#34d399" fontFamily={FONT} fontSize="11">
            • OB1 Expected:  412 Bytes
          </text>
          <text x="32" y="140" fill="#fb7185" fontFamily={FONT} fontSize="11" fontWeight="700">
            • OB1 Live SRAM: 548 Bytes (+136B!)
          </text>
          <text x="32" y="164" fill="#fb7185" fontFamily={FONT} fontSize="11" fontWeight="700">
            • Unauthorized:  OB35 &amp; DB890
          </text>
          <text x="32" y="190" fill="#7dd3fc" fontFamily={FONT} fontSize="10.5">
            Read from clean air-gapped laptop
          </text>

          <g transform="translate(18, 234)">
            <g className="stx4-verdict">
              <rect width="322" height="166" rx="9" fill="#09201a" stroke="#10b981" strokeWidth="2" />
              <text x="16" y="28" fill="#6ee7b7" fontFamily={FONT} fontSize="12" fontWeight="800">
                CONTAINMENT &amp; RECOVERY
              </text>
              <text x="16" y="56" fill="#f8fafc" fontFamily={FONT} fontSize="11">
                1. Isolate infected ENG-WS01 shim
              </text>
              <text x="16" y="82" fill="#f8fafc" fontFamily={FONT} fontSize="11">
                2. Re-flash golden OB1/OB35 archive
              </text>
              <text x="16" y="108" fill="#f8fafc" fontFamily={FONT} fontSize="11">
                3. Lock S7-315 key switch to RUN
              </text>
              <text x="16" y="138" fill="#34d399" fontFamily={FONT} fontSize="11" fontWeight="800">
                VERDICT: REPLAY EXPOSED &amp; PURGED
              </text>
            </g>
          </g>
        </g>

        {/* BOTTOM FOOTER BAR */}
        <g transform="translate(28, 540)">
          <rect width="1144" height="72" rx="10" fill="#0b1322" stroke="#1e293b" strokeWidth="1.5" />
          <text x="20" y="30" fill="#6ee7b7" fontFamily={FONT} fontSize="12.5" fontWeight="800">
            GROUNDED FORENSIC TAKEAWAY · MITRE ICS T1692.002 &amp; CISA ICS-ALERT-10-196-01
          </text>
          <text x="20" y="54" fill="#cbd5e1" fontFamily={FONT} fontSize="11.5">
            When HMI telemetry is spoofed inside the PLC itself, only independent out-of-band physical sensors and clean-host block diffs reveal truth.
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
