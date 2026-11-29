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
    title: 'Proxy opens S7comm TCP/102 Request Download (0x1A / 0x1B / 0x1C) to Siemens S7-315 controller',
    story: 'Crimson punched rule cards travel down the copper trunk line straight toward the industrial controller rack.',
    technical: 'Unauthenticated S7comm session over TCP/102 transfers tampered organization blocks into CPU 315-2DP SRAM.',
  },
  {
    id: 1,
    tag: '02',
    title: 'OB1 grows +136 bytes with UC FC1874 prologue hook while OB35 installs a 100ms cyclic interrupt',
    story: 'Inside the open controller rack, the original rule card swells with an extra detour instruction and a hidden watchdog card drops in.',
    technical: 'OB1 expands from 412B to 548B calling FC1874; OB35 executes every 100ms to monitor cascade state and trigger attack phases.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Profibus commands sweep centrifuge VFDs from nominal 1,064 Hz up to 1,410 Hz, then crash down to 2 Hz',
    story: 'The drive box whips the tall spinning silver rotor past its safe ceiling into violent red shuddering before slamming it to a crawl.',
    technical: '15 minutes at 1,410 Hz overspeed followed by 50 minutes at 2 Hz stall cycles induce severe harmonic bearing fatigue.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Suricata SID 2011892 & Zeek S7comm analyzer flag unauthorized PLC block downloads on TCP/102',
    story: 'A passive copper wire monitor beside the rack records every forged rule card crossing the conduit.',
    technical: 'Alert fires whenever S7comm Download Block (0x1A) occurs outside an approved maintenance window or targets OB1/OB35.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'S7COMM PACKET', transform: 'scale(1.24) translate(105px, -12px)' },
  { id: 'OB1 / OB35 RAM', transform: 'scale(1.24) translate(0px, -12px)' },
  { id: 'ROTOR SWEEP', transform: 'scale(1.24) translate(-105px, -12px)' },
];

export function StuxnetStep3S7InjectClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.stx3-pkt'), { x: -95, opacity: 0.25 });
    tl.set(q('.stx3-ob-inject'), { scale: 0.85, opacity: 0.18, transformOrigin: '160px 60px' });
    tl.set(q('.stx3-wave'), { strokeDasharray: 320, strokeDashoffset: 320 });
    tl.set(q('.stx3-suricata'), { opacity: 0.25, y: 8 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.stx3-pkt'), { x: 0, opacity: 1, duration: clipPace.travel, ease: 'power2.out' }, 'b0');

    tl.addLabel('b1', `+=${clipPace.hold}`).call(() => setBeat(1), [], 'b1');
    tl.to(q('.stx3-ob-inject'), { scale: 1, opacity: 1, stagger: 0.2, duration: clipPace.teach * 0.65, ease: 'back.out(1.4)' }, 'b1');

    tl.addLabel('b2', `+=${clipPace.hold}`).call(() => setBeat(2), [], 'b2');
    tl.to(q('.stx3-wave'), { strokeDashoffset: 0, duration: clipPace.teach, ease: 'power2.inOut' }, 'b2');

    tl.addLabel('b3', `+=${clipPace.hold}`).call(() => setBeat(3), [], 'b3');
    tl.to(q('.stx3-suricata'), { opacity: 1, y: 0, duration: 0.85, ease: 'power2.out' }, 'b3');

    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-stuxnet-step3"
      stageLabel="STEP 03 · S7COMM TCP/102 OB1 & OB35 BLOCK INJECTION"
      mitreId="T0831"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="w-full h-full select-none" aria-label="Step 3 Stuxnet S7comm TCP 102 OB1 and OB35 block injection blueprint">
        <FilmBackdrop prefix="stx3" />

        {/* TOP TELEMETRY BANNER */}
        <g transform="translate(28, 20)">
          <rect width="1144" height="44" rx="8" fill="#0d182b" stroke="#9f1239" strokeWidth="1.5" />
          <rect x="0" y="0" width="8" height="44" rx="4" fill="#e11d48" />
          <text x="22" y="27" fill="#f8fafc" fontFamily={FONT} fontSize="13.5" fontWeight="700">
            PROTOCOL: S7comm / ISO-TSAP TCP/102  ·  TARGET: SIEMENS CPU 315-2DP (192.168.50.102)
          </text>
          <text x="1124" y="27" textAnchor="end" fill="#fda4af" fontFamily={FONT} fontSize="12.5" fontWeight="700">
            MITRE ICS T0831 · SURICATA SID 2011892
          </text>
        </g>

        {/* COLUMN 1: S7COMM TCP/102 PACKET SEQUENCE */}
        <g transform="translate(36, 94)">
          <rect width="308" height="420" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#fb7185" fontFamily={FONT} fontSize="12.5" fontWeight="800">
            01 · S7COMM TCP/102 WRITE
          </text>
          <line x1="18" y1="42" x2="290" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(18, 66)">
            <g className="stx3-pkt">
              <rect width="272" height="74" rx="8" fill="#23101a" stroke="#e11d48" strokeWidth="1.8" />
              <text x="14" y="28" fill="#fda4af" fontFamily={FONT} fontSize="12" fontWeight="800">
                0x1A · Request Download
              </text>
              <text x="14" y="52" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                Block: _0800001A (OB1 / OB35)
              </text>
            </g>
          </g>

          <g transform="translate(18, 158)">
            <g className="stx3-pkt">
              <rect width="272" height="74" rx="8" fill="#23101a" stroke="#f59e0b" strokeWidth="1.8" />
              <text x="14" y="28" fill="#fde68a" fontFamily={FONT} fontSize="12" fontWeight="800">
                0x1B · Download Block
              </text>
              <text x="14" y="52" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                Streams MC7 bytecode (+136B)
              </text>
            </g>
          </g>

          <g transform="translate(18, 250)">
            <g className="stx3-pkt">
              <rect width="272" height="74" rx="8" fill="#23101a" stroke="#e11d48" strokeWidth="1.8" />
              <text x="14" y="28" fill="#fda4af" fontFamily={FONT} fontSize="12" fontWeight="800">
                0x1C · Download Ended
              </text>
              <text x="14" y="52" fill="#e2e8f0" fontFamily={FONT} fontSize="10.5">
                Commits blocks to active SRAM
              </text>
            </g>
          </g>

          <rect x="18" y="344" width="272" height="56" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1" />
          <text x="30" y="368" fill="#38bdf8" fontFamily={FONT} fontSize="11" fontWeight="700">
            KEY SWITCH: RUN-P (NO AUTH)
          </text>
          <text x="30" y="388" fill="#94a3b8" fontFamily={FONT} fontSize="10">
            S7comm lacks native packet signing
          </text>
        </g>

        {/* COLUMN 2: S7-315 SRAM BLOCK LAYOUT */}
        <g transform="translate(376, 94)">
          <rect width="388" height="420" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#38bdf8" fontFamily={FONT} fontSize="12.5" fontWeight="800">
            02 · CPU 315-2DP SRAM BLOCKS
          </text>
          <line x1="18" y1="42" x2="370" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(18, 64)">
            <g className="stx3-ob-inject">
              <rect width="352" height="106" rx="9" fill="#23101a" stroke="#e11d48" strokeWidth="2" />
              <text x="16" y="28" fill="#fda4af" fontFamily={FONT} fontSize="12.5" fontWeight="800">
                OB1 · Main Scan Cycle (412B -&gt; 548B)
              </text>
              <text x="16" y="54" fill="#fbbf24" fontFamily={FONT} fontSize="11.5" fontWeight="700">
                + UC FC1874   // Injected Stuxnet Hook
              </text>
              <text x="16" y="78" fill="#cbd5e1" fontFamily={FONT} fontSize="10.5">
                Original plant cascade logic preserved below
              </text>
              <text x="16" y="96" fill="#94a3b8" fontFamily={FONT} fontSize="10">
                Executes malicious routine on every PLC scan
              </text>
            </g>
          </g>

          <g transform="translate(18, 188)">
            <g className="stx3-ob-inject">
              <rect width="352" height="96" rx="9" fill="#23101a" stroke="#f59e0b" strokeWidth="1.8" />
              <text x="16" y="28" fill="#fde68a" fontFamily={FONT} fontSize="12.5" fontWeight="800">
                OB35 · 100ms Cyclic Interrupt (NEW)
              </text>
              <text x="16" y="54" fill="#f8fafc" fontFamily={FONT} fontSize="11">
                Monitors centrifuge pressure &amp; timer gates
              </text>
              <text x="16" y="76" fill="#cbd5e1" fontFamily={FONT} fontSize="10.5">
                Triggers Profibus VFD speed surge sequence
              </text>
            </g>
          </g>

          <g transform="translate(18, 302)">
            <g className="stx3-ob-inject">
              <rect width="352" height="98" rx="9" fill="#17241e" stroke="#10b981" strokeWidth="1.5" />
              <text x="16" y="28" fill="#6ee7b7" fontFamily={FONT} fontSize="12" fontWeight="800">
                DB890 · Telemetry Capture Buffer (NEW)
              </text>
              <text x="16" y="54" fill="#e2e8f0" fontFamily={FONT} fontSize="11">
                Pre-records 21s of healthy 1,064 Hz state
              </text>
              <text x="16" y="78" fill="#94a3b8" fontFamily={FONT} fontSize="10.5">
                Prepares WinCC HMI deception (Step 4)
              </text>
            </g>
          </g>
        </g>

        {/* COLUMN 3: FREQUENCY SWEEP GRAPH & SURICATA ALERT */}
        <g transform="translate(796, 94)">
          <rect width="368" height="420" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#fbbf24" fontFamily={FONT} fontSize="12.5" fontWeight="800">
            03 · VFD FREQUENCY SWEEP (HZ)
          </text>
          <line x1="18" y1="42" x2="350" y2="42" stroke="#1e293b" strokeWidth="1" />

          {/* Frequency Chart Box */}
          <rect x="18" y="60" width="332" height="196" rx="8" fill="#070d18" stroke="#1e293b" strokeWidth="1.2" />
          {/* Safe 1,064 Hz dashed baseline */}
          <line x1="34" y1="142" x2="336" y2="142" stroke="#10b981" strokeDasharray="5 4" strokeWidth="1.2" />
          <text x="38" y="135" fill="#34d399" fontFamily={FONT} fontSize="10">
            1,064 Hz Nominal
          </text>
          <text x="136" y="84" fill="#fb7185" fontFamily={FONT} fontSize="10.5" fontWeight="800">
            1,410 Hz (15m)
          </text>
          <text x="224" y="242" fill="#fbbf24" fontFamily={FONT} fontSize="10.5" fontWeight="800">
            2 Hz Stall (50m)
          </text>

          {/* Animated Frequency Sweep Curve */}
          <path
            className="stx3-wave"
            d="M 36 142 L 96 142 L 136 92 L 194 92 L 222 224 L 288 224 L 316 142 L 336 142"
            fill="none"
            stroke="#f43f5e"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />

          {/* Suricata SID 2011892 Detection Box */}
          <g transform="translate(18, 274)">
            <g className="stx3-suricata">
              <rect width="332" height="126" rx="9" fill="#1b1024" stroke="#a855f7" strokeWidth="1.8" />
              <text x="14" y="26" fill="#d8b4fe" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                SURICATA SID 2011892 · PASSIVE TAP
              </text>
              <text x="14" y="52" fill="#f8fafc" fontFamily={FONT} fontSize="10.5">
                alert tcp any any -&gt; $PLC_NET 102
              </text>
              <text x="14" y="74" fill="#fda4af" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                msg:&quot;S7comm Download Block OB1/OB35&quot;
              </text>
              <text x="14" y="98" fill="#34d399" fontFamily={FONT} fontSize="10.5">
                Action: Alert SOC + Lock RUN key switch
              </text>
            </g>
          </g>
        </g>

        {/* BOTTOM FOOTER BAR */}
        <g transform="translate(28, 540)">
          <rect width="1144" height="72" rx="10" fill="#0b1322" stroke="#1e293b" strokeWidth="1.5" />
          <text x="20" y="30" fill="#fda4af" fontFamily={FONT} fontSize="12.5" fontWeight="800">
            GROUNDED FORENSIC TAKEAWAY · CISA ICSA-10-272-01 &amp; MITRE ICS T0831
          </text>
          <text x="20" y="54" fill="#cbd5e1" fontFamily={FONT} fontSize="11.5">
            Physical PLC key-switches kept in RUN (not RUN-P) and passive S7comm TCP/102 network TAP monitoring block unauthorized logic writes.
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
