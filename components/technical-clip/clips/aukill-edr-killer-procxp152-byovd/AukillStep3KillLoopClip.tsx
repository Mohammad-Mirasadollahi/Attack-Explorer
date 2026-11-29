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
    title: 'Holding handle 0x03A4, aukill.exe fires IOCTL 0x83350004 (nt!ZwTerminateProcess) in an endless loop',
    story: 'Cranking the shutoff dial in an endless rhythm, the intruder sends kill pulses straight down the watchtower breaker busbar.',
    technical: 'DeviceIoControl(0x83350004) terminates MsMpEng.exe (PID 2188), CSFalconService.exe, and SentinelAgent.exe from Ring 0.',
  },
  {
    id: 1,
    tag: '02',
    title: 'All three armored sapphire watchtowers snap dark one by one faster than SCM auto-restart can recover',
    story: 'Each sapphire watchtower breaker snaps violently down; whenever a backup generator tries to restart a tower, the loop cuts it again.',
    technical: 'Continuous polling kills restarted security services within milliseconds, defeating Windows SCM failure-recovery actions.',
  },
  {
    id: 2,
    tag: '03',
    title: 'System Event ID 7031 crash bursts fire as SOC sensor heartbeats flatline to zero on SRV-APP-09',
    story: 'Across the darkened turbine hall, every sapphire rooftop beacon goes dead while the control room heartbeat trace goes flat.',
    technical: 'Repeated System EID 7031/7034 crashes paired with abrupt 0/min cloud EDR heartbeats signal active pre-ransomware blinding.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Correlate off-host Windows Event 7031/7034 bursts with SOC dead-man-switch alerts to isolate SRV-APP-09',
    story: 'Before vault-breaking crews can enter the dark floor, off-site dispatch detects the sudden blackout and quarantines the plant.',
    technical: 'Sigma alert on System EID 7031/7034 for AV/EDR services + cloud sensor heartbeat loss -> automated host containment.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'KILL LOOP', transform: 'scale(1.24) translate(105px, -18px)' },
  { id: 'WATCHTOWERS', transform: 'scale(1.26) translate(-12px, -18px)' },
  { id: 'SOC BLACKOUT', transform: 'scale(1.24) translate(-115px, -18px)' },
];

export function AukillStep3KillLoopClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.auk3-bus-pulse'), { strokeDasharray: 320, strokeDashoffset: 320 });
    tl.set(q('.auk3-lever-1, .auk3-lever-2, .auk3-lever-3'), { rotation: -32, transformOrigin: '8px 26px' });
    tl.set(q('.auk3-beacon-1, .auk3-beacon-2, .auk3-beacon-3'), { opacity: 1 });
    tl.set(q('.auk3-dark-1, .auk3-dark-2, .auk3-dark-3'), { opacity: 0 });
    tl.set(q('.auk3-flatline'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.auk3-alert'), { scale: 0.86, opacity: 0, transformOrigin: '122px 48px' });
    tl.set(q('.auk3-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.auk3-bus-pulse'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    // Snap all three sapphire watchtower breakers dark sequentially
    tl.to(q('.auk3-lever-1'), { rotation: 38, duration: 0.35, ease: 'power3.in' }, 'b1');
    tl.to(q('.auk3-beacon-1'), { opacity: 0.12, duration: 0.3 }, 'b1+=0.15');
    tl.to(q('.auk3-dark-1'), { opacity: 1, duration: 0.3 }, 'b1+=0.15');

    tl.to(q('.auk3-lever-2'), { rotation: 38, duration: 0.35, ease: 'power3.in' }, 'b1+=0.45');
    tl.to(q('.auk3-beacon-2'), { opacity: 0.12, duration: 0.3 }, 'b1+=0.6');
    tl.to(q('.auk3-dark-2'), { opacity: 1, duration: 0.3 }, 'b1+=0.6');

    tl.to(q('.auk3-lever-3'), { rotation: 38, duration: 0.35, ease: 'power3.in' }, 'b1+=0.9');
    tl.to(q('.auk3-beacon-3'), { opacity: 0.12, duration: 0.3 }, 'b1+=1.05');
    tl.to(q('.auk3-dark-3'), { opacity: 1, duration: 0.3 }, 'b1+=1.05');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.auk3-flatline'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b2');
    tl.to(q('.auk3-alert'), { scale: 1, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.6)' }, 'b2+=0.35');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.auk3-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  const towers = [
    { idx: 1, x: 356, name: 'MsMpEng.exe', sub: 'Defender · PID 2188' },
    { idx: 2, x: 526, name: 'CSFalcon', sub: 'CrowdStrike PPL' },
    { idx: 3, x: 696, name: 'SentinelOne', sub: 'Endpoint Sensor' },
  ];

  return (
    <AnimeClipStage
      testId="technical-clip-aukill-step3"
      stageLabel="STEP #3"
      mitreId="T1562.001"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Three armored sapphire security watchtowers flipped dark sequentially by the continuous Ring 0 IOCTL 0x83350004 kill loop, causing System Event ID 7031 bursts and SOC heartbeat flatline"
      >
        <defs>
          <linearGradient id="auk3-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#172033" />
            <stop offset="100%" stopColor="#090e1a" />
          </linearGradient>
          <linearGradient id="auk3-steel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <radialGradient id="auk3-sapphire" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="45%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0369a1" stopOpacity="0" />
          </radialGradient>
        </defs>

        <FilmBackdrop prefix="auk3" />

        <rect x="24" y="48" width="1152" height="436" rx="14" fill="url(#auk3-wall)" stroke="#334155" strokeWidth="2" />
        <rect x="26" y="424" width="1148" height="58" fill="#0b1120" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          CONTINUOUS IOCTL 0x83350004 KILL LOOP · WATCHTOWER BLACKOUT &amp; HEARTBEAT SILENCE
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#fb7185" fontSize="12" fontFamily={FONT}>
          MITRE T1562.001 · SYSTEM EID 7031
        </text>

        {/* LEFT ZONE: Continuous Ring 0 Kill Loop Relay Console */}
        <g transform="translate(48, 96)">
          <rect x="0" y="0" width="260" height="328" rx="12" fill="#0f172a" stroke="#e11d48" strokeWidth="2.4" />
          <rect x="14" y="12" width="232" height="32" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.4" />
          <text x="130" y="32" textAnchor="middle" fill="#fda4af" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
            RING 0 KILL RELAY LOOP
          </text>

          <rect x="18" y="60" width="224" height="148" rx="8" fill="#060b16" stroke="#e11d48" strokeWidth="1.6" />
          <text x="130" y="88" textAnchor="middle" fill="#fef08a" fontSize="11" fontWeight="700" fontFamily={FONT}>
            while (true) &#123;
          </text>
          <text x="130" y="114" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontFamily={FONT}>
            IOCTL 0x8335003C → 0x03A4
          </text>
          <text x="130" y="140" textAnchor="middle" fill="#fb7185" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
            IOCTL 0x83350004
          </text>
          <text x="130" y="164" textAnchor="middle" fill="#fda4af" fontSize="9.8" fontFamily={FONT}>
            nt!ZwTerminateProcess()
          </text>
          <text x="130" y="190" textAnchor="middle" fill="#fef08a" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
            &#125; // Defeats SCM Restart
          </text>

          <rect x="18" y="224" width="224" height="88" rx="8" fill="#180710" stroke="#f59e0b" strokeWidth="1.4" />
          <text x="130" y="250" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
            RANSOMWARE WINDOW
          </text>
          <text x="130" y="274" textAnchor="middle" fill="#cbd5e1" fontSize="9.6" fontFamily={FONT}>
            LockBit / MedusaLocker stages
          </text>
          <text x="130" y="294" textAnchor="middle" fill="#fda4af" fontSize="9.6" fontFamily={FONT}>
            while all 3 watchtowers are dark
          </text>
        </g>

        {/* Crimson Kill-Loop Relay Busbar connecting Console -> Three Watchtower Breakers */}
        <path d="M308,396 L838,396" stroke="#334155" strokeWidth="12" strokeLinecap="round" />
        <path className="auk3-bus-pulse" d="M310,396 L836,396" stroke="#f43f5e" strokeWidth="5" strokeLinecap="round" />

        {/* CENTER ZONE: Three Tall Armored Sapphire Security Watchtowers */}
        {towers.map((t) => (
          <g key={t.name} transform={`translate(${t.x}, 92)`}>
            {/* Glowing Sapphire Beacon Aura (fades out when flipped dark) */}
            <g className={`auk3-beacon-${t.idx}`}>
              <circle cx="72" cy="40" r="44" fill="url(#auk3-sapphire)" />
              <circle cx="72" cy="40" r="14" fill="#7dd3fc" stroke="#e0f2fe" strokeWidth="2" />
            </g>
            {/* Darkened Beacon State */}
            <g className={`auk3-dark-${t.idx}`}>
              <circle cx="72" cy="40" r="14" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
              <text x="72" y="18" textAnchor="middle" fill="#fb7185" fontSize="9.5" fontWeight="800" fontFamily={FONT}>
                EID 7031 · OFF
              </text>
            </g>

            {/* Watchtower Roof & Glazed Sapphire Observation Deck */}
            <rect x="20" y="64" width="104" height="14" rx="3" fill="#334155" />
            <rect x="26" y="78" width="92" height="58" fill="#082f49" stroke="#38bdf8" strokeWidth="2" />
            <g className={`auk3-beacon-${t.idx}`}>
              <rect x="32" y="84" width="80" height="46" fill="#38bdf8" opacity="0.45" />
            </g>

            {/* Lower Armored PPL Blast-Door Shaft */}
            <rect x="18" y="136" width="108" height="162" rx="4" fill="url(#auk3-steel)" stroke="#64748b" strokeWidth="2" />
            <rect x="24" y="148" width="96" height="54" rx="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="72" y="170" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="800" fontFamily={FONT}>
              {t.name}
            </text>
            <text x="72" y="188" textAnchor="middle" fill="#7dd3fc" fontSize="8.2" fontFamily={FONT}>
              {t.sub}
            </text>

            {/* Heavy Breaker Switch Box + Pivoting Throw Handle */}
            <rect x="46" y="214" width="52" height="68" rx="6" fill="#090f1a" stroke="#f59e0b" strokeWidth="1.6" />
            <g transform="translate(64, 224)">
              <g className={`auk3-lever-${t.idx}`}>
                <rect x="4" y="0" width="8" height="32" rx="3" fill="#cbd5e1" />
                <rect x="-4" y="-6" width="24" height="10" rx="3" fill="#f59e0b" stroke="#fef08a" strokeWidth="1.2" />
              </g>
            </g>
            {/* Darkened Overlay Tag */}
            <g className={`auk3-dark-${t.idx}`}>
              <rect x="22" y="274" width="100" height="22" rx="4" fill="#450a0a" stroke="#fb7185" strokeWidth="1.4" />
              <text x="72" y="289" textAnchor="middle" fill="#fef08a" fontSize="9.2" fontWeight="800" fontFamily={FONT}>
                TERMINATED
              </text>
            </g>
          </g>
        ))}

        {/* RIGHT ZONE: SOC Cloud Dead-Man-Switch Heartbeat Monitor */}
        <g transform="translate(874, 96)">
          <rect x="0" y="0" width="278" height="328" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.4" />
          <rect x="14" y="12" width="250" height="32" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.4" />
          <text x="139" y="32" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
            SOC HEARTBEAT MONITOR
          </text>

          {/* Heartbeat ECG Waveform going flat */}
          <rect x="18" y="60" width="242" height="96" rx="8" fill="#060b16" stroke="#334155" strokeWidth="1.6" />
          <polyline
            points="28,112 52,112 62,84 72,136 82,112 106,112 116,86 126,134 136,112"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.6"
          />
          <line className="auk3-flatline" x1="136" y1="112" x2="250" y2="112" stroke="#fb7185" strokeWidth="3.2" />
          <text x="139" y="146" textAnchor="middle" fill="#fda4af" fontSize="9.8" fontWeight="700" fontFamily={FONT}>
            SRV-APP-09 · 0 HEARTBEATS / MIN
          </text>

          {/* P1 Dead-Man-Switch Alert Card */}
          <g transform="translate(18, 174)">
            <g className="auk3-alert">
              <rect x="0" y="0" width="242" height="134" rx="10" fill="#450a0a" stroke="#fb7185" strokeWidth="2.2" />
              <text x="121" y="30" textAnchor="middle" fill="#fef08a" fontSize="12" fontWeight="800" fontFamily={FONT}>
                P1 TELEMETRY BLACKOUT
              </text>
              <text x="121" y="56" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
                System EID 7031/7034 Burst
              </text>
              <text x="121" y="78" textAnchor="middle" fill="#e2e8f0" fontSize="9.8" fontFamily={FONT}>
                Defender + EDR killed in loop
              </text>
              <text x="121" y="106" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700" fontFamily={FONT}>
                ACTION: Auto-Isolate Host
              </text>
            </g>
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(64, 510)">
          <g className="auk3-bar">
            <rect x="0" y="0" width="1072" height="90" rx="12" fill="#0f172a" stroke="#e11d48" strokeWidth="2.2" />
            <rect x="18" y="16" width="174" height="58" rx="8" fill="#450a0a" stroke="#fb7185" strokeWidth="1.6" />
            <text x="105" y="40" textAnchor="middle" fill="#fda4af" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
              EDR BLACKOUT
            </text>
            <text x="105" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              MITRE T1562.001
            </text>
            <text x="214" y="38" fill="#f8fafc" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              PLAYBOOK: Correlate System EID 7031/7034 AV/EDR crash bursts with sudden SOC heartbeat loss
            </text>
            <text x="214" y="64" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Forward Windows System &amp; Sysmon logs off-host so Ring 0 EDR blinding still triggers immediate quarantine
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
