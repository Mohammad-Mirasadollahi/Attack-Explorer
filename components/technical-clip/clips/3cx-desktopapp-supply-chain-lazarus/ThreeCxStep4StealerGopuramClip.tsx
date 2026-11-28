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
    title: 'ICONICSTEALER executes in memory and reads Chrome & Edge credential stores',
    story:
      'From inside the phone app, a hidden mechanical arm reaches sideways into the neighboring browser drawer to copy saved login ledgers.',
    technical:
      'ICONICSTEALER (0x000001C948280000) opens Chrome/Edge Login Data & History SQLite stores plus OS profile metadata (MITRE T1555.003).',
  },
  {
    id: 1,
    tag: '02',
    title: 'Operators triage victim profiles and deploy Gopuram only to high-value firms',
    story:
      'While most victims only suffer quiet ledger theft, select finance and digital-asset desks receive a custom second-stage brass vault key.',
    technical:
      'Lazarus selectively pushes the Gopuram backdoor onto high-value cryptocurrency and financial targets identified via ICONICSTEALER.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Stolen profile data exfiltrates over TLS 443 to the lookalike relay',
    story:
      'Copied browser keys travel out through the encrypted relay tube disguised as normal office phone traffic.',
    technical:
      'Exfiltration beacons depart 3CXDesktopApp.exe (PID 7120) over HTTPS to akamaitechcloudservices[.]com.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Behavioral EDR fires when a signed VoIP binary reads browser Login Data',
    story:
      'The security alarm trips immediately because a desk telephone has zero legitimate reason to open a web browser password drawer.',
    technical:
      'CrowdStrike Falcon / EDR behavioral rule alerts on signed 3CXDesktopApp.exe reading %LOCALAPPDATA%\\Google\\Chrome\\User Data\\Default\\Login Data.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'BROWSER VAULT', transform: 'scale(1.26) translate(60px, -25px)' },
  { id: 'GOPURAM', transform: 'scale(1.28) translate(-110px, -25px)' },
  { id: 'EDR ALERT', transform: 'scale(1.26) translate(-25px, -110px)' },
];

export function ThreeCxStep4StealerGopuramClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.cx4-w1, .cx4-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.cx4-vault'), { opacity: 0.3 });
    tl.set(q('.cx4-card'), { x: 18, opacity: 0 });
    tl.set(q('.cx4-gopuram'), { opacity: 0.25, y: 12 });
    tl.set(q('.cx4-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.cx4-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to(q('.cx4-vault'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b0+=0.2');
    tl.to(q('.cx4-card'), { x: 0, opacity: 1, stagger: 0.14, duration: 0.55, ease: 'back.out(1.4)' }, 'b0+=0.35');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.cx4-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b1');
    tl.to(q('.cx4-gopuram'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'back.out(1.4)' }, 'b1+=0.25');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.cx4-gopuram'), { scale: 1.03, transformOrigin: '162px 184px', duration: 0.45, yoyo: true, repeat: 1 }, 'b2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.cx4-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-threecx-step4"
      stageLabel="STEP #4"
      mitreId="T1555.003"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="ICONICSTEALER inside 3CXDesktopApp.exe reads Chrome and Edge Login Data, hands off selective targets to Gopuram backdoor, and triggers CrowdStrike behavioral EDR detection"
      >
        <defs>
          <linearGradient id="cx4-steel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="cx4-vip" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4c1d95" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </linearGradient>
          <linearGradient id="cx4-key" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="cx4" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          CREDENTIAL HARVESTING · ICONICSTEALER → SELECTIVE GOPURAM · BEHAVIORAL EDR TRIP
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          WKS-TRD-14 · Trading Desk Workstation
        </text>

        {/* Left Bay: In-Memory ICONICSTEALER */}
        <rect x="38" y="102" width="276" height="368" rx="16" fill="#450a0a" stroke="#ef4444" strokeWidth="2.4" />
        <rect x="54" y="114" width="244" height="34" rx="6" fill="#7f1d1d" stroke="#f87171" strokeWidth="1.2" />
        <text x="176" y="136" textAnchor="middle" fill="#fecaca" fontSize="12" fontWeight="700" fontFamily={FONT}>
          ICONICSTEALER · PID 7120
        </text>

        <rect x="56" y="170" width="240" height="142" rx="10" fill="#18050a" stroke="#fb7185" strokeWidth="1.8" />
        <text x="176" y="200" textAnchor="middle" fill="#fde68a" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          0x000001C948280000
        </text>
        <text x="176" y="228" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontFamily={FONT}>
          Runs Inside Signed VoIP App
        </text>
        <text x="176" y="254" textAnchor="middle" fill="#fca5a5" fontSize="10.2" fontFamily={FONT}>
          Zero Child Process Spawned
        </text>
        <text x="176" y="282" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
          Opens Cross-App SQLite DBs
        </text>

        <rect x="56" y="328" width="240" height="122" rx="10" fill="#0f172a" stroke="#475569" />
        <text x="176" y="358" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700" fontFamily={FONT}>
          VICTIM TRIAGE PROFILE
        </text>
        <text x="176" y="386" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          Checks domain name, browser
        </text>
        <text x="176" y="410" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          history &amp; crypto wallet URLs
        </text>

        {/* Connector Tube 1 */}
        <line x1="316" y1="226" x2="380" y2="226" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="cx4-w1" x1="318" y1="226" x2="378" y2="226" stroke="#f59e0b" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: Browser Credential Drawer Siphon */}
        <g transform="translate(382, 102)">
          <g className="cx4-vault">
            <rect x="0" y="0" width="388" height="368" rx="16" fill="url(#cx4-steel)" stroke="#f59e0b" strokeWidth="2.4" />
            <rect x="16" y="12" width="356" height="34" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
            <text x="194" y="34" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
              CHROMIUM CREDENTIAL STORES
            </text>

            {[
              { y: 66, title: 'Chrome\\User Data\\Default\\Login Data', sub: 'Saved passwords + DPAPI blobs' },
              { y: 158, title: 'Edge\\User Data\\Default\\Login Data', sub: 'Corporate SSO session cookies' },
              { y: 250, title: 'Browser History & Bookmarks', sub: 'Identifies fintech / crypto desks' },
            ].map((item) => (
              <g key={item.title} transform={`translate(22, ${item.y})`}>
                <g className="cx4-card">
                  <rect x="0" y="0" width="344" height="76" rx="10" fill="#090f1a" stroke="#fbbf24" strokeWidth="1.8" />
                  <rect x="12" y="14" width="44" height="48" rx="6" fill="url(#cx4-key)" />
                  <text x="34" y="43" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800" fontFamily={FONT}>
                    DB
                  </text>
                  <text x="72" y="34" fill="#f8fafc" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
                    {item.title}
                  </text>
                  <text x="72" y="56" fill="#fda4af" fontSize="9.8" fontFamily={FONT}>
                    {item.sub}
                  </text>
                </g>
              </g>
            ))}
          </g>
        </g>

        {/* Connector Tube 2 */}
        <line x1="772" y1="226" x2="836" y2="226" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="cx4-w2" x1="774" y1="226" x2="834" y2="226" stroke="#c084fc" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Selective Gopuram VIP Backdoor */}
        <g transform="translate(838, 102)">
          <g className="cx4-gopuram">
            <rect x="0" y="0" width="324" height="368" rx="16" fill="url(#cx4-vip)" stroke="#c084fc" strokeWidth="2.6" />
            <rect x="16" y="12" width="292" height="34" rx="6" fill="#3b0764" stroke="#e9d5ff" strokeWidth="1.2" />
            <text x="162" y="34" textAnchor="middle" fill="#f5d0fe" fontSize="12" fontWeight="700" fontFamily={FONT}>
              SELECTIVE STAGE-2: GOPURAM
            </text>

            <rect x="22" y="66" width="280" height="162" rx="10" fill="#0f172a" stroke="#a855f7" strokeWidth="2" />
            <text x="162" y="98" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="800" fontFamily={FONT}>
              HIGH-VALUE TARGETS ONLY
            </text>
            <text x="162" y="126" textAnchor="middle" fill="#e9d5ff" fontSize="10.5" fontFamily={FONT}>
              Crypto Exchanges &amp; Finance
            </text>
            <text x="162" y="156" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontFamily={FONT}>
              Interactive Hands-On Backdoor
            </text>
            <text x="162" y="186" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              TLS 443 → akamaitechcloudservices
            </text>
            <text x="162" y="212" textAnchor="middle" fill="#38bdf8" fontSize="9.8" fontFamily={FONT}>
              Attribution: Lazarus / UNC4736
            </text>

            <rect x="22" y="246" width="280" height="102" rx="10" fill="#450a0a" stroke="#ef4444" strokeWidth="1.8" />
            <text x="162" y="276" textAnchor="middle" fill="#fecaca" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              SIGNATURE BYPASS LIMIT
            </text>
            <text x="162" y="302" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              Valid EV Cert Cannot Hide
            </text>
            <text x="162" y="326" textAnchor="middle" fill="#fca5a5" fontSize="10" fontFamily={FONT}>
              VoIP App Reading Chrome DBs
            </text>
          </g>
        </g>

        {/* Bottom Behavioral EDR Bar */}
        <g transform="translate(88, 506)">
          <g className="cx4-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#450a0a" stroke="#ef4444" strokeWidth="2.6" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#7f1d1d" stroke="#fca5a5" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#fecaca" fontSize="12" fontWeight="700" fontFamily={FONT}>
              FALCON EDR
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              T1555.003
            </text>
            <text x="194" y="40" fill="#fecaca" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              BEHAVIORAL EDR ALERT: Signed 3CXDesktopApp.exe Accessing Browser Login Data
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Even valid EV vendor signatures cannot mask a VoIP softphone harvesting Chrome/Edge credentials + unbacked RWX
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
