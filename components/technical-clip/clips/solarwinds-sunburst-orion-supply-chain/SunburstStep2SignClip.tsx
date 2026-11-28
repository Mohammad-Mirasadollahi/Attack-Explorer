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
    title: 'The trojanized Orion DLL moves straight into SolarWinds legitimate code-signing pipeline',
    story: 'The altered bronze printing plate rolls down the conveyor right under the royal wax-seal press.',
    technical: 'Because SUNSPOT injected pre-compilation, the automated signing step sees an ordinary release artifact.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Authenticode stamps the backdoored DLL with a valid Symantec SolarWinds certificate',
    story: 'The heavy gold stamp presses an authentic royal seal directly onto the sabotaged plate.',
    technical: 'SHA-256 Authenticode signature validates cleanly against Windows trust roots and enterprise allowlists.',
  },
  {
    id: 2,
    tag: '03',
    title: '18,000+ enterprises download and deploy the signed Orion hotfix from official CDNs',
    story: 'Security guards wave every sealed crate straight into high-security server rooms without inspecting inside.',
    technical: 'Signed SolarWinds Orion 2019.4 HF5 through 2020.2.1 installs as privileged SYSTEM monitoring software.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Certificate validity proves origin of signing, never behavioral integrity of the binary',
    story: 'A genuine wax seal only proves which press stamped it—not whether a spy tampered with the ink first.',
    technical: 'Pair Authenticode checks with behavioral egress allowlisting and post-signing binary transparency logs.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'STAMP', transform: 'scale(1.25) translate(80px, -20px)' },
  { id: 'CDN FLEET', transform: 'scale(1.26) translate(-45px, -20px)' },
  { id: 'TRUST AUDIT', transform: 'scale(1.24) translate(-40px, -110px)' },
];

export function SunburstStep2SignClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.sunb2-stamp'), { y: -48 });
    tl.set(q('.sunb2-seal'), { scale: 0.2, opacity: 0, transformOrigin: '60px 60px' });
    tl.set(q('.sunb2-w1, .sunb2-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.sunb2-right'), { opacity: 0.28 });
    tl.set(q('.sunb2-node'), { opacity: 0.2, y: 10 });
    tl.set(q('.sunb2-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.sunb2-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.sunb2-stamp'), { y: 0, duration: 0.55, ease: 'power3.in' }, 'b1');
    tl.to(q('.sunb2-seal'), { scale: 1, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.7)' }, 'b1+=0.45');
    tl.to(q('.sunb2-stamp'), { y: -32, duration: 0.45, ease: 'power2.out' }, 'b1+=0.75');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.sunb2-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2');
    tl.to(q('.sunb2-right'), { opacity: 1, duration: 0.4, ease: 'power2.out' }, 'b2+=0.15');
    tl.to(q('.sunb2-node'), { opacity: 1, y: 0, stagger: 0.16, duration: 0.55, ease: 'power2.out' }, 'b2+=0.28');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.sunb2-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-sunburst-step2"
      stageLabel="STEP #2"
      mitreId="T1553.002"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Authenticode code-signing of trojanized SolarWinds Orion DLL and distribution to 18000 enterprise networks"
      >
        <defs>
          <linearGradient id="sunb2-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="sunb2-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#854d0e" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="sunb2" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          AUTHENTICODE CODE-SIGNING PRESS · TRUSTED DISTRIBUTION PIPELINE
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          ORION 2020.2.1 · VALID CERT
        </text>

        {/* Left Bay: Unsigned Trojanized DLL */}
        <rect x="38" y="102" width="292" height="368" rx="16" fill="url(#sunb2-slate)" stroke="#f43f5e" strokeWidth="2.4" />
        <rect x="54" y="114" width="260" height="34" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
        <text x="184" y="136" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily={FONT}>
          TROJANIZED ARTIFACT INTAKE
        </text>
        <rect x="58" y="176" width="252" height="122" rx="10" fill="#090f1a" stroke="#fb7185" strokeWidth="2" />
        <text x="184" y="210" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          Core.BusinessLayer.dll
        </text>
        <text x="184" y="236" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontFamily={FONT}>
          Contains 4,000 lines of SUNBURST
        </text>
        <text x="184" y="262" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          SHA-256: 32519b85c0b422e4...
        </text>
        <rect x="58" y="324" width="252" height="120" rx="10" fill="#0f172a" stroke="#475569" />
        <text x="184" y="356" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700" fontFamily={FONT}>
          WHY SIGNER TRUSTS IT
        </text>
        <text x="184" y="382" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          Produced by official CI pipeline
        </text>
        <text x="184" y="406" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
          No pre-sign SBOM or diff gate
        </text>

        {/* Connector 1 */}
        <line x1="332" y1="238" x2="396" y2="238" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="sunb2-w1" x1="334" y1="238" x2="394" y2="238" stroke="#f59e0b" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: HSM Code Signing Press */}
        <rect x="398" y="102" width="388" height="368" rx="16" fill="url(#sunb2-slate)" stroke="#eab308" strokeWidth="2.4" />
        <rect x="414" y="114" width="356" height="34" rx="6" fill="#422006" stroke="#eab308" strokeWidth="1.2" />
        <text x="592" y="136" textAnchor="middle" fill="#fef08a" fontSize="12" fontWeight="700" fontFamily={FONT}>
          HSM AUTHENTICODE SIGNING PRESS
        </text>

        <rect x="422" y="168" width="340" height="196" rx="10" fill="#090f1a" stroke="#854d0e" strokeWidth="2" />
        <g transform="translate(532, 182)">
          <g className="sunb2-stamp">
            <rect x="36" y="0" width="48" height="34" rx="6" fill="#94a3b8" />
            <rect x="12" y="32" width="96" height="24" rx="6" fill="url(#sunb2-gold)" stroke="#fef9c3" strokeWidth="1.8" />
            <text x="60" y="48" textAnchor="middle" fill="#1c1917" fontSize="9.5" fontWeight="800" fontFamily={FONT}>
              SYMANTEC HSM
            </text>
          </g>
        </g>

        <g transform="translate(532, 232)">
          <g className="sunb2-seal">
            <circle cx="60" cy="60" r="46" fill="url(#sunb2-gold)" stroke="#fef9c3" strokeWidth="2.4" />
            <circle cx="60" cy="60" r="34" fill="#1c1917" stroke="#eab308" strokeWidth="1.4" />
            <text x="60" y="56" textAnchor="middle" fill="#fef08a" fontSize="10.5" fontWeight="800" fontFamily={FONT}>
              VERIFIED
            </text>
            <text x="60" y="72" textAnchor="middle" fill="#86efac" fontSize="9.2" fontWeight="700" fontFamily={FONT}>
              SolarWinds
            </text>
          </g>
        </g>

        <rect x="422" y="382" width="340" height="68" rx="8" fill="#1e293b" stroke="#64748b" />
        <text x="592" y="409" textAnchor="middle" fill="#fef08a" fontSize="11" fontWeight="700" fontFamily={FONT}>
          Signature Status: VALID (Timestamped 2020-03-24)
        </text>
        <text x="592" y="432" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
          Windows Defender &amp; AppLocker trust signer CN
        </text>

        {/* Connector 2 */}
        <line x1="788" y1="238" x2="852" y2="238" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="sunb2-w2" x1="790" y1="238" x2="850" y2="238" stroke="#22c55e" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Enterprise CDN Distribution */}
        <g transform="translate(854, 102)">
          <g className="sunb2-right">
            <rect x="0" y="0" width="308" height="368" rx="16" fill="url(#sunb2-slate)" stroke="#22c55e" strokeWidth="2.4" />
            <rect x="16" y="12" width="276" height="34" rx="6" fill="#052e16" stroke="#22c55e" strokeWidth="1.2" />
            <text x="154" y="34" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="700" fontFamily={FONT}>
              18,000+ ENTERPRISE FLEETS
            </text>

            <g transform="translate(24, 68)">
              <g className="sunb2-node">
                <rect x="0" y="0" width="260" height="72" rx="10" fill="#090f1a" stroke="#38bdf8" strokeWidth="1.6" />
                <text x="130" y="28" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700" fontFamily={FONT}>
                  FORTUNE 500 &amp; GOV NETWORKS
                </text>
                <text x="130" y="50" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
                  Official CDN MSI update accepted
                </text>
              </g>
            </g>

            <g transform="translate(24, 156)">
              <g className="sunb2-node">
                <rect x="0" y="0" width="260" height="72" rx="10" fill="#090f1a" stroke="#f59e0b" strokeWidth="1.6" />
                <text x="130" y="28" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700" fontFamily={FONT}>
                  HIGH-PRIVILEGE NMS POSITION
                </text>
                <text x="130" y="50" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
                  Runs as SYSTEM with AD visibility
                </text>
              </g>
            </g>

            <g transform="translate(24, 244)">
              <g className="sunb2-node">
                <rect x="0" y="0" width="260" height="96" rx="10" fill="#180710" stroke="#e11d48" strokeWidth="1.6" />
                <text x="130" y="28" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700" fontFamily={FONT}>
                  12–14 DAY DORMANT SLEEP
                </text>
                <text x="130" y="52" textAnchor="middle" fill="#fef08a" fontSize="10" fontFamily={FONT}>
                  Skips sandbox detonation windows
                </text>
                <text x="130" y="74" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
                  Checks blocklist of AV/EDR drivers
                </text>
              </g>
            </g>
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="sunb2-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              TRUST ABUSE
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              T1553.002
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              LESSON: Valid Authenticode signatures never exempt management servers from egress segmentation
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Restrict Orion NMS appliances to internal RFC1918 networks and block direct public DNS/HTTPS egress
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
