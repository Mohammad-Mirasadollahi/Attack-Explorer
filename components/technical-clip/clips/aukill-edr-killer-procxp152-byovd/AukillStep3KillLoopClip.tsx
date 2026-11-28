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
    title: 'AuKill enumerates active processes against a hardcoded list of AV and EDR sensor executables',
    story: 'With the stolen master key in hand, the intruder walks down the watchtower circuit breaker panel.',
    technical: 'Targets MsMpEng.exe, CSFalconService.exe, SentinelAgent.exe, and CarbonBlack sensors in a tight polling loop.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Each matched EDR process is terminated through the kernel-granted handle, blinding endpoint telemetry',
    story: 'One by one, each security alarm breaker snaps dark, silencing every local camera on the floor.',
    technical: 'TerminateProcess(hKernelHandle, 0) kills the PPL service; if SCM restarts the sensor, the loop kills it again.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Once sensors go silent, operators deploy ransomware or credential dumpers without local alerts',
    story: 'Under complete darkness, the heavy vault-cracking crew rolls into the unguarded hall.',
    technical: 'MedusaLocker and LockBit affiliates run AuKill immediately prior to mass encryption to neutralize EDR prevention.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Cloud heartbeat-loss alerts and Service Control Manager Event 7031 detect sudden EDR termination',
    story: 'Central dispatch notices every camera on Floor 4 went dead simultaneously and dispatches backup.',
    technical: 'Correlate EDR cloud sensor offline alerts with Windows System EID 7031/7034 unexpected service termination.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'KILL LOOP', transform: 'scale(1.24) translate(105px, -20px)' },
  { id: 'SENSORS', transform: 'scale(1.26) translate(-10px, -20px)' },
  { id: 'HEARTBEAT', transform: 'scale(1.24) translate(-40px, -110px)' },
];

export function AukillStep3KillLoopClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.auk3-w1, .auk3-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.auk3-sensor-off'), { opacity: 0 });
    tl.set(q('.auk3-right'), { opacity: 0.28 });
    tl.set(q('.auk3-heart'), { scale: 0.88, opacity: 0, transformOrigin: '130px 55px' });
    tl.set(q('.auk3-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.auk3-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.auk3-sensor-off'), { opacity: 1, stagger: 0.28, duration: 0.4, ease: 'power2.out' }, 'b1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.auk3-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2');
    tl.to(q('.auk3-right'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b2+=0.15');
    tl.to(q('.auk3-heart'), { scale: 1, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.5)' }, 'b2+=0.3');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.auk3-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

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
        aria-label="AuKill continuous kill loop terminating PPL-protected EDR services and triggering cloud heartbeat-loss detection"
      >
        <defs>
          <linearGradient id="auk3-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="auk3" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          CONTINUOUS EDR TERMINATION LOOP · TELEMETRY BLACKOUT &amp; HEARTBEAT LOSS
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          EVENT 7031 · SENSOR OFFLINE
        </text>

        {/* Left Bay: Kill Loop Controller */}
        <rect x="38" y="102" width="292" height="368" rx="16" fill="url(#auk3-slate)" stroke="#f43f5e" strokeWidth="2.4" />
        <rect x="54" y="114" width="260" height="34" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
        <text x="184" y="136" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily={FONT}>
          AUKILL PERSISTENT LOOP
        </text>
        <rect x="58" y="170" width="252" height="148" rx="10" fill="#090f1a" stroke="#e11d48" strokeWidth="1.8" />
        <text x="184" y="200" textAnchor="middle" fill="#fef08a" fontSize="11" fontWeight="700" fontFamily={FONT}>
          while (true) &#123;
        </text>
        <text x="184" y="228" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
          pid = FindEdrTarget();
        </text>
        <text x="184" y="252" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
          h = IoctlOpen(0x8335003C, pid);
        </text>
        <text x="184" y="276" textAnchor="middle" fill="#fb7185" fontSize="10" fontFamily={FONT}>
          TerminateProcess(h, 0);
        </text>
        <text x="184" y="300" textAnchor="middle" fill="#fef08a" fontSize="11" fontWeight="700" fontFamily={FONT}>
          &#125; // Kills SCM auto-restarts
        </text>

        <rect x="58" y="336" width="252" height="114" rx="10" fill="#0f172a" stroke="#475569" />
        <text x="184" y="368" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700" fontFamily={FONT}>
          PRE-RANSOMWARE STAGING
        </text>
        <text x="184" y="396" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          Runs silently alongside locker binary
        </text>
        <text x="184" y="422" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
          Prevents real-time behavioral kill
        </text>

        {/* Connector 1 */}
        <line x1="332" y1="228" x2="396" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="auk3-w1" x1="334" y1="228" x2="394" y2="228" stroke="#f43f5e" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: EDR Breaker Panel */}
        <rect x="398" y="102" width="388" height="368" rx="16" fill="url(#auk3-slate)" stroke="#f59e0b" strokeWidth="2.4" />
        <rect x="414" y="114" width="356" height="34" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
        <text x="592" y="136" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
          ENDPOINT SECURITY SENSORS (PPL)
        </text>

        {[
          { y: 168, name: 'MsMpEng.exe (Defender PPL)', pid: 'PID 4128' },
          { y: 264, name: 'CSFalconService.exe (EDR)', pid: 'PID 3892' },
          { y: 360, name: 'SentinelAgent.exe (EDR)', pid: 'PID 5016' },
        ].map((item) => (
          <g key={item.name} transform={`translate(422, ${item.y})`}>
            <rect x="0" y="0" width="340" height="78" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
            <text x="18" y="32" fill="#86efac" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              {item.name}
            </text>
            <text x="18" y="56" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              {item.pid} · Active Protection
            </text>
            <g className="auk3-sensor-off">
              <rect x="0" y="0" width="340" height="78" rx="10" fill="#450a0a" stroke="#fb7185" strokeWidth="2" />
              <text x="18" y="32" fill="#fda4af" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
                {item.name} · TERMINATED
              </text>
              <text x="18" y="56" fill="#fef08a" fontSize="10" fontFamily={FONT}>
                Killed via Ring 0 handle · Event 7031 logged
              </text>
            </g>
          </g>
        ))}

        {/* Connector 2 */}
        <line x1="788" y1="228" x2="852" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="auk3-w2" x1="790" y1="228" x2="850" y2="228" stroke="#38bdf8" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Cloud SIEM Out-of-Band Detection */}
        <g transform="translate(854, 102)">
          <g className="auk3-right">
            <rect x="0" y="0" width="308" height="368" rx="16" fill="url(#auk3-slate)" stroke="#38bdf8" strokeWidth="2.4" />
            <rect x="16" y="12" width="276" height="34" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="154" y="34" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700" fontFamily={FONT}>
              CLOUD SOC · OUT-OF-BAND ALERT
            </text>

            <g transform="translate(24, 68)">
              <g className="auk3-heart">
                <rect x="0" y="0" width="260" height="132" rx="10" fill="#450a0a" stroke="#fb7185" strokeWidth="2.2" />
                <text x="130" y="32" textAnchor="middle" fill="#fef08a" fontSize="12" fontWeight="800" fontFamily={FONT}>
                  HEARTBEAT LOST!
                </text>
                <text x="130" y="60" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontFamily={FONT}>
                  Host online via AD/DHCP,
                </text>
                <text x="130" y="84" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontFamily={FONT}>
                  but EDR telemetry flatlined
                </text>
                <text x="130" y="112" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontFamily={FONT}>
                  Trigger automated network quarantine
                </text>
              </g>
            </g>

            <rect x="24" y="220" width="260" height="130" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
            <text x="154" y="250" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              CORRELATED WINDOWS LOGS
            </text>
            <text x="154" y="278" textAnchor="middle" fill="#f8fafc" fontSize="10.2" fontFamily={FONT}>
              Event 7045: PROCEXP152 installed
            </text>
            <text x="154" y="302" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
              Event 7031: EDR crashed repeatedly
            </text>
            <text x="154" y="326" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              Forward Windows Event Logs off-box
            </text>
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="auk3-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              SENSOR KILL
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              T1562.001
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              PLAYBOOK: Treat abrupt EDR heartbeat loss + Event 7031 as active pre-ransomware emergency
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Off-host WEF/Syslog forwarding preserves Event 7045 &amp; 7031 even when local EDR agents are blinded
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
