'use client';

import { useCallback } from 'react';
import gsap from 'gsap';
import {
  AnimeClipStage,
  type ClipBeat,
  type ClipCamera,
  type ClipTimelineApi,
} from '../../AnimeClipStage';
import { FilmBackdrop } from '../../FilmBackdrop';
import { clipPace } from '../../clipPace';

const BEATS: ClipBeat[] = [
  {
    id: 0,
    tag: '01',
    title: 'Export the RC4 ticket blob to an air-gapped GPU cracking rig',
    story: 'The attacker carries the sealed bronze ticket out of the network into a soundproof basement where domain lockouts cannot reach.',
    technical: 'Exported $krb5tgs$23$ blob loaded into offline Hashcat mode -m 13100 on 198.51.100.77.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Saturate parallel MD4/RC4 GPU lanes at 1.42 GH/s',
    story: 'Four GPU lanes spin through millions of wordlists and mutation rules per second because RC4 has zero key-stretching cost.',
    technical: 'hashcat -m 13100 tgs.txt rockyou.txt -r best64.rule tests 1.42 billion candidates/sec offline.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Recover the plaintext secret while DC failed-logon counters stay at zero',
    story: 'The service password snaps open cleanly while the corporate Domain Controller shows zero bad password attempts.',
    technical: 'Plaintext secret cracked offline; CORP-DC01 Security EID 4625 (Failed Logon) count remains 0.',
  },
];

const CAMERAS: ClipCamera[] = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'GPU LANES', transform: 'scale(1.38) translate(14%, 6%)' },
  { id: 'CRACKED', transform: 'scale(1.4) translate(12%, -14%)' },
  { id: 'ZERO 4625', transform: 'scale(1.38) translate(-18%, 2%)' },
];

export function KerbStep3HashcatCrackClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });

    gsap.set(q('.k3-lane-fill'), { scaleX: 0.08, transformOrigin: 'left center' });
    gsap.set(q('.k3-cracked-box'), { opacity: 0, scale: 0.92 });
    gsap.set(q('.k3-dc-zero'), { opacity: 0.4 });

    tl.addLabel('beat0', 0)
      .call(() => setBeat(0), [], 'beat0')
      .to(q('.k3-lane-fill'), { scaleX: 0.45, duration: clipPace.travel, stagger: 0.15, ease: 'power2.out' }, 'beat0+=0.3')
      .addLabel('beat1', '+=0.1')
      .call(() => setBeat(1), [], 'beat1')
      .to(q('.k3-lane-fill'), { scaleX: 1, duration: clipPace.teach, stagger: 0.2, ease: 'power2.out' }, 'beat1')
      .addLabel('beat2', '+=0.15')
      .call(() => setBeat(2), [], 'beat2')
      .to(q('.k3-cracked-box'), { opacity: 1, scale: 1, duration: clipPace.teach, transformOrigin: 'center center' }, 'beat2')
      .to(q('.k3-dc-zero'), { opacity: 1, duration: clipPace.repeat }, 'beat2+=0.3')
      .to({}, { duration: clipPace.end });

    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-kerb-step3"
      stageLabel="STEP #3"
      mitreId="T1558.003"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="h-full w-full select-none">
        <FilmBackdrop prefix="k3" />
        <defs>
          <linearGradient id="k3-gpu" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#090d16" />
          </linearGradient>
          <linearGradient id="k3-heat" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#d97706" />
            <stop offset="55%" stopColor="#e11d48" />
            <stop offset="100%" stopColor="#fb7185" />
          </linearGradient>
        </defs>

        {/* Left 62% Chassis: Off-Network GPU Cracking Rig (198.51.100.77) */}
        <g>
          <rect x="44" y="64" width="712" height="422" rx="16" fill="url(#k3-gpu)" stroke="#f43f5e" strokeWidth="2" />
          <rect x="64" y="84" width="672" height="44" rx="8" fill="#4c0519" stroke="#fb7185" />
          <text x="84" y="111" fill="#fff1f2" fontSize="14" fontWeight="800" fontFamily="ui-monospace, monospace">
            OFF-NETWORK GPU RIG (198.51.100.77) · hashcat -m 13100
          </text>
          <text x="716" y="111" textAnchor="end" fill="#fde047" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace">
            1.42 GH/s
          </text>

          {/* 3 Parallel Hardware MD4/RC4 Compute Lanes */}
          {[
            { y: 148, label: 'GPU LANE 0 · rockyou.txt + best64.rule', stat: '480 MH/s · Seasonal Patterns' },
            { y: 214, label: 'GPU LANE 1 · Unsalted MD4 -> RC4-HMAC', stat: '475 MH/s · Zero Slowdown' },
            { y: 280, label: 'GPU LANE 2 · Checksum Verify EncTicketPart', stat: '465 MH/s · MATCH FOUND @ 6s' },
          ].map((lane, idx) => (
            <g key={idx}>
              <rect x="64" y={lane.y} width="672" height="52" rx="10" fill="#0d1424" stroke="#334155" />
              <rect className="k3-lane-fill" x="68" y={lane.y + 4} width="664" height="44" rx="8" fill="url(#k3-heat)" fillOpacity="0.34" />
              <text x="84" y={lane.y + 24} fill="#f8fafc" fontSize="12.5" fontWeight="800" fontFamily="ui-monospace, monospace">
                {lane.label}
              </text>
              <text x="84" y={lane.y + 42} fill="#fde68a" fontSize="11.5" fontFamily="ui-monospace, monospace">
                {lane.stat}
              </text>
            </g>
          ))}

          {/* Recovered Plaintext & Raw NTLM Hash Plate */}
          <g className="k3-cracked-box">
            <rect x="64" y="356" width="672" height="108" rx="12" fill="#231407" stroke="#fbbf24" strokeWidth="2.2" />
            <text x="86" y="388" fill="#fde047" fontSize="14.5" fontWeight="900" fontFamily="ui-monospace, monospace">
              CRACKED SECRET: Winter2024!SQL  (Elapsed: 6.0 seconds)
            </text>
            <text x="86" y="416" fill="#fff1f2" fontSize="13" fontWeight="700" fontFamily="ui-monospace, monospace" className="log-line">
              NTLM HASH: 8846F7EAEE8FB117AD06BDD830B7586C
            </text>
            <text x="86" y="444" fill="#94a3b8" fontSize="11.5" fontFamily="ui-monospace, monospace" className="cutaway-guts">
              Because RC4-HMAC uses unsalted MD4 directly, offline cracking scales linearly on commodity GPUs.
            </text>
          </g>
        </g>

        {/* Air-Gap Firewall Divider */}
        <g>
          <line x1="788" y1="68" x2="788" y2="484" stroke="#64748b" strokeWidth="3" strokeDasharray="10 8" />
          <rect x="760" y="220" width="56" height="122" rx="8" fill="#0f172a" stroke="#94a3b8" />
          <text x="788" y="274" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="800" fontFamily="ui-monospace, monospace">
            AIR
          </text>
          <text x="788" y="294" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="800" fontFamily="ui-monospace, monospace">
            GAP
          </text>
          <text x="788" y="314" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="700" fontFamily="ui-monospace, monospace">
            0 PKT
          </text>
        </g>

        {/* Right 30% Chassis: Completely Silent Domain Controller Monitor */}
        <g className="k3-dc-zero">
          <rect x="824" y="64" width="332" height="422" rx="16" fill="url(#k3-gpu)" stroke="#38bdf8" strokeWidth="2" />
          <rect x="842" y="84" width="296" height="44" rx="8" fill="#082f49" stroke="#38bdf8" />
          <text x="990" y="111" textAnchor="middle" fill="#e0f2fe" fontSize="13.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            CORP-DC01 TELEMETRY
          </text>

          <rect x="842" y="152" width="296" height="128" rx="12" fill="#071525" stroke="#0284c7" strokeWidth="1.6" />
          <text x="990" y="184" textAnchor="middle" fill="#7dd3fc" fontSize="12.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            SECURITY EID 4625 (FAILED LOGON)
          </text>
          <text x="990" y="246" textAnchor="middle" fill="#38bdf8" fontSize="54" fontWeight="900" fontFamily="ui-monospace, monospace">
            0
          </text>

          <rect x="842" y="300" width="296" height="164" rx="12" fill="#0b1322" stroke="#334155" />
          <text x="860" y="330" fill="#fde68a" fontSize="12" fontWeight="800" fontFamily="ui-monospace, monospace">
            WHY LOCKOUT RULES MISS THIS:
          </text>
          <text x="860" y="358" fill="#cbd5e1" fontSize="11.5" fontFamily="ui-monospace, monospace">
            • 0 network auth packets to DC
          </text>
          <text x="860" y="384" fill="#cbd5e1" fontSize="11.5" fontFamily="ui-monospace, monospace">
            • 0 EID 4740 account lockouts
          </text>
          <text x="860" y="410" fill="#cbd5e1" fontSize="11.5" fontFamily="ui-monospace, monospace">
            • Brute-force thresholds never fire
          </text>
          <text x="860" y="442" fill="#34d399" fontSize="11.5" fontWeight="700" fontFamily="ui-monospace, monospace">
            Fix: 120-char gMSA + AES-256
          </text>
        </g>

        {/* Bottom Footplate */}
        <g className="clip-label">
          <rect x="44" y="512" width="1112" height="74" rx="14" fill="#0b1322" stroke="#334155" strokeWidth="1.5" />
          <text x="600" y="555" textAnchor="middle" fill="#e2e8f0" fontSize="13.5" fontWeight="700" fontFamily="ui-monospace, monospace">
            SILENT CRACKING: Every guess runs offline on attacker GPUs — EID 4769 (Step 2) was the last alert before lateral movement.
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
