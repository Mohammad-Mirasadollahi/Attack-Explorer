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
    title: 'After a multi-day dormancy delay, 3CXDesktopApp fetches icon12.ico',
    story:
      'After waiting quietly for days, the office phone reaches out to a public web gallery wall and fetches one small numbered picture frame.',
    technical:
      '3CXDesktopApp.exe queries raw.githubusercontent.com (Sysmon EID 22) and opens TLS 443 to /IconStorages/images/main/icon12.ico (EID 3).',
  },
  {
    id: 1,
    tag: '02',
    title: 'Valid ICO header and pixels fool casual inspection, but EOF hides Base64',
    story:
      'From the front the framed picture looks completely normal, but peeled off the backing paper is a folded strip of coded letters.',
    technical:
      'Loader skips the valid .ico bitmap bytes, reads past the end-of-file boundary, and extracts the appended Base64 cipher block.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Base64 decodes into the active C2 domain akamaitechcloudservices[.]com',
    story:
      'Unfolding the hidden strip reveals a secret forwarding address disguised to sound like a major global web service.',
    technical:
      'Decoded C2 URL resolves to akamaitechcloudservices[.]com over TLS 443, letting operators rotate dead-drop servers via GitHub.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Sysmon EID 22 + EID 3 flag a VoIP client pulling raw GitHub icons',
    story:
      'Network guards flag why a corporate desk telephone is quietly visiting a public picture gallery and then calling a lookalike relay.',
    technical:
      'Correlating Sysmon EID 22 (raw.githubusercontent.com) + EID 3 from 3CXDesktopApp.exe exposes the T1102.001 dead-drop resolver.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'GITHUB ICO', transform: 'scale(1.26) translate(55px, -25px)' },
  { id: 'EOF BASE64', transform: 'scale(1.30) translate(-45px, -25px)' },
  { id: 'C2 RELAY', transform: 'scale(1.26) translate(-120px, -25px)' },
];

export function ThreeCxStep3IconDeadDropClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.cx3-w1, .cx3-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.cx3-strip'), { y: -22, opacity: 0.15 });
    tl.set(q('.cx3-c2'), { opacity: 0.25, scale: 0.94, transformOrigin: '162px 184px' });
    tl.set(q('.cx3-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.cx3-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.cx3-strip'), { y: 0, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.6)' }, 'b1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.cx3-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2');
    tl.to(q('.cx3-c2'), { opacity: 1, scale: 1, duration: clipPace.teach, ease: 'back.out(1.4)' }, 'b2+=0.25');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.cx3-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-threecx-step3"
      stageLabel="STEP #3"
      mitreId="T1102.001"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="3CXDesktopApp.exe downloads icon12.ico from GitHub IconStorages, extracts trailing Base64 past EOF, and beacons to akamaitechcloudservices.com"
      >
        <defs>
          <linearGradient id="cx3-steel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="cx3-frame" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
          <linearGradient id="cx3-peel" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#e11d48" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="cx3" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          GITHUB DEAD-DROP RESOLVER · STEGANOGRAPHIC .ICO EOF · DYNAMIC C2 BEACON
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          Sysmon EID 22 (DNS) + EID 3 (TLS 443)
        </text>

        {/* Left Bay: 3CXDesktopApp.exe Dormant Timer Wakeup */}
        <rect x="38" y="102" width="276" height="368" rx="16" fill="url(#cx3-steel)" stroke="#38bdf8" strokeWidth="2.4" />
        <rect x="54" y="114" width="244" height="34" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="176" y="136" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700" fontFamily={FONT}>
          3CXDesktopApp.exe · PID 7120
        </text>

        <rect x="56" y="170" width="240" height="122" rx="10" fill="#090f1a" stroke="#38bdf8" strokeWidth="1.8" />
        <text x="176" y="200" textAnchor="middle" fill="#fde68a" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          7-DAY SLEEP TIMER EXPIRED
        </text>
        <text x="176" y="226" textAnchor="middle" fill="#f8fafc" fontSize="10.8" fontFamily={FONT}>
          HTTPS GET icon12.ico
        </text>
        <text x="176" y="252" textAnchor="middle" fill="#38bdf8" fontSize="10.2" fontFamily={FONT}>
          raw.githubusercontent.com
        </text>
        <text x="176" y="274" textAnchor="middle" fill="#94a3b8" fontSize="9.6" fontFamily={FONT}>
          /IconStorages/images/main/
        </text>

        <rect x="56" y="310" width="240" height="140" rx="10" fill="#0f172a" stroke="#475569" />
        <text x="176" y="340" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700" fontFamily={FONT}>
          DEAD-DROP ADVANTAGE
        </text>
        <text x="176" y="368" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          Zero hardcoded C2 domain inside
        </text>
        <text x="176" y="392" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          initial MSI installer; blends into
        </text>
        <text x="176" y="416" textAnchor="middle" fill="#86efac" fontSize="10.2" fontFamily={FONT}>
          trusted GitHub TLS 443 traffic
        </text>

        {/* Connector Tube 1 */}
        <line x1="316" y1="226" x2="380" y2="226" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="cx3-w1" x1="318" y1="226" x2="378" y2="226" stroke="#38bdf8" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: Framed icon12.ico & Peeling Past-EOF Crimson Strip */}
        <rect x="382" y="102" width="388" height="368" rx="16" fill="url(#cx3-steel)" stroke="#38bdf8" strokeWidth="2.4" />
        <rect x="398" y="114" width="356" height="34" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="576" y="136" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700" fontFamily={FONT}>
          GITHUB · IconStorages/images/icon12.ico
        </text>

        {/* Framed Portrait Tile */}
        <rect x="424" y="166" width="304" height="122" rx="10" fill="url(#cx3-frame)" stroke="#fef08a" strokeWidth="2" />
        <rect x="436" y="178" width="280" height="98" rx="6" fill="#0f172a" />
        <text x="576" y="206" textAnchor="middle" fill="#86efac" fontSize="12.5" fontWeight="700" fontFamily={FONT}>
          VALID .ICO BITMAP PIXELS
        </text>
        <text x="576" y="232" textAnchor="middle" fill="#cbd5e1" fontSize="10.5" fontFamily={FONT}>
          00 00 01 00 Header · Normal Icon
        </text>
        <text x="576" y="258" textAnchor="middle" fill="#64748b" fontSize="9.8" fontFamily={FONT}>
          ─── Standard Image EOF Boundary ───
        </text>

        {/* Peeling Hidden Crimson Base64 Strip */}
        <g transform="translate(424, 304)">
          <g className="cx3-strip">
            <rect x="0" y="0" width="304" height="142" rx="10" fill="#450a0a" stroke="url(#cx3-peel)" strokeWidth="2.6" />
            <rect x="0" y="0" width="304" height="28" rx="6" fill="url(#cx3-peel)" />
            <text x="152" y="19" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800" fontFamily={FONT}>
              PEELED PAST-EOF BASE64 STRIP
            </text>
            <text x="152" y="60" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              $3aHR0cHM6Ly9ha2FtYWl0ZWNo...
            </text>
            <text x="152" y="90" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontFamily={FONT}>
              Appended strictly past image EOF
            </text>
            <text x="152" y="118" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              Decoded in RAM → Encrypted C2 URL
            </text>
          </g>
        </g>

        {/* Connector Tube 2 */}
        <line x1="772" y1="350" x2="836" y2="350" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="cx3-w2" x1="774" y1="350" x2="834" y2="350" stroke="#ef4444" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Lookalike CDN Lazarus C2 */}
        <g transform="translate(838, 102)">
          <g className="cx3-c2">
            <rect x="0" y="0" width="324" height="368" rx="16" fill="#450a0a" stroke="#ef4444" strokeWidth="2.6" />
            <rect x="16" y="12" width="292" height="34" rx="6" fill="#7f1d1d" stroke="#f87171" strokeWidth="1.2" />
            <text x="162" y="34" textAnchor="middle" fill="#fecaca" fontSize="12" fontWeight="700" fontFamily={FONT}>
              LAZARUS C2 SERVER · TLS 443
            </text>

            <rect x="22" y="68" width="280" height="144" rx="10" fill="#18050a" stroke="#fb7185" strokeWidth="2" />
            <text x="162" y="100" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="800" fontFamily={FONT}>
              akamaitechcloudservices[.]com
            </text>
            <text x="162" y="130" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontFamily={FONT}>
              Lookalike CDN Infrastructure
            </text>
            <text x="162" y="160" textAnchor="middle" fill="#cbd5e1" fontSize="10.2" fontFamily={FONT}>
              Receives Host UUID &amp; Domain Info
            </text>
            <text x="162" y="188" textAnchor="middle" fill="#f87171" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
              Stages ICONICSTEALER / Gopuram
            </text>

            <rect x="22" y="232" width="280" height="116" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.8" />
            <text x="162" y="262" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              DNS + PROXY CORRELATION
            </text>
            <text x="162" y="290" textAnchor="middle" fill="#f8fafc" fontSize="10.2" fontFamily={FONT}>
              1. Sysmon EID 22: GitHub raw .ico
            </text>
            <text x="162" y="316" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
              2. Sysmon EID 3: CDN lookalike IP
            </text>
          </g>
        </g>

        {/* Bottom Witness Bar */}
        <g transform="translate(88, 506)">
          <g className="cx3-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#2e1065" stroke="#a855f7" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#581c87" stroke="#e9d5ff" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#f5d0fe" fontSize="12" fontWeight="700" fontFamily={FONT}>
              EID 22 + 3
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              T1102.001
            </text>
            <text x="194" y="40" fill="#f5d0fe" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              NETWORK WITNESS: Sysmon EID 22 (raw.githubusercontent.com) → akamaitechcloudservices[.]com
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              A VoIP desktop client downloading raw GitHub icon files before connecting to a newly registered CDN lookalike
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
