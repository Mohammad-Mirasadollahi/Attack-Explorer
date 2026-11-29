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
    title: 'After multi-day dormancy, 3CXDesktopApp.exe queries raw.githubusercontent.com',
    story:
      'Rather than dialing an unknown number right away, the hidden desk radio waits quietly, then calmly glances at a public gallery wall.',
    technical:
      'SmoothOperator wakes after a 7-day sleep timer and issues Sysmon EID 22 DNS + EID 3 TLS 443 GET to raw.githubusercontent.com/IconStorages/images/main/icon12.ico.',
  },
  {
    id: 1,
    tag: '02',
    title: 'icon12.ico renders as a valid Windows icon while hiding an appended trailer past EOF',
    story:
      'To any passerby, framed portrait tile four looks completely ordinary—only a tiny crimson strip tucked past its bottom border carries the secret.',
    technical:
      'Standard ICO header (00 00 01 00) and bitmap bytes pass normal image validation; SmoothOperator seeks strictly past image EOF to slice the trailer.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Peeling and decoding the Base64 trailer resolves akamaitechcloudservices[.]com',
    story:
      'Peeling that crimson footer strip free and passing it through a decoding lens reveals the live external destination.',
    technical:
      'Trailing payload ($3aHR0cHM6Ly9ha2Ft...) Base64-decodes to https://akamaitechcloudservices[.]com/api/v2/sync (fake CDN masquerade).',
  },
  {
    id: 3,
    tag: '04',
    title: 'Sysmon EID 22 + EID 3 catch a VoIP client fetching GitHub .ico files and pivoting to fake CDN',
    story:
      'A business office telephone has zero reason to fetch public GitHub picture files and immediately call a masquerading cloud endpoint.',
    technical:
      'Correlating EID 22 (raw.githubusercontent.com) with EID 3 (akamaitechcloudservices[.]com:443) from 3CXDesktopApp.exe flags T1102.001 dead-drop resolution.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'ICO DISSECT', transform: 'scale(1.28) translate(12px, -18px)' },
  { id: 'EOF TRAILER', transform: 'scale(1.34) translate(-45px, -85px)' },
  { id: 'C2 RESOLVE', transform: 'scale(1.26) translate(-125px, -25px)' },
];

export function ThreeCxStep3IconDeadDropClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.cx3-clock-hand'), { rotation: 0, transformOrigin: '28px 28px' });
    tl.set(q('.cx3-get-wire'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.cx3-eof-cut'), { opacity: 0.2, scaleX: 0.25, transformOrigin: 'left center' });
    tl.set(q('.cx3-tail-peel'), { y: -12, opacity: 0.22 });
    tl.set(q('.cx3-c2-wire'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.cx3-c2-card'), { opacity: 0.18, scale: 0.92, transformOrigin: '165px 110px' });
    tl.set(q('.cx3-witness'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.cx3-clock-hand'), { rotation: 360, duration: 0.95, ease: 'power1.inOut' }, 'b0');
    tl.to(q('.cx3-get-wire'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0+=0.35');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.cx3-eof-cut'), { opacity: 1, scaleX: 1, duration: 0.85, ease: 'power2.out' }, 'b1');
    tl.to(q('.cx3-tail-peel'), { y: 14, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.5)' }, 'b1+=0.3');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.cx3-c2-wire'), { strokeDashoffset: 0, duration: 0.85, ease: 'none' }, 'b2');
    tl.to(q('.cx3-c2-card'), { opacity: 1, scale: 1, duration: clipPace.teach, ease: 'back.out(1.4)' }, 'b2+=0.28');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.cx3-witness'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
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
        aria-label="3CXDesktopApp.exe wakes after dormancy, fetches GitHub IconStorages icon12.ico over TLS 443, slices trailing Base64 string past ICO EOF boundary, and resolves live C2 akamaitechcloudservices.com"
      >
        <defs>
          <linearGradient id="cx3-panel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#172336" />
            <stop offset="100%" stopColor="#09101c" />
          </linearGradient>
          <linearGradient id="cx3-crimson" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#be123c" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="cx3" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          GITHUB DEAD-DROP RESOLVER · .ICO EOF STEGANOGRAPHY DISSECTOR · BASE64 C2 PIVOT
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          Sysmon EID 22 (DNS) + EID 3 (TLS 443)
        </text>

        {/* LEFT COLUMN: DORMANCY TIMER & LEGITIMATE GITHUB EGRESS */}
        <g transform="translate(36, 72)">
          <rect x="0" y="0" width="270" height="422" rx="14" fill="url(#cx3-panel)" stroke="#38bdf8" strokeWidth="2.2" />
          <rect x="0" y="0" width="270" height="32" rx="12" fill="#082f49" />
          <text x="135" y="21" textAnchor="middle" fill="#7dd3fc" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
            PID 7120 · SLEEP &amp; FETCH
          </text>

          {/* Animated 7-Day Dormancy Delay Dial */}
          <g transform="translate(107, 52)">
            <circle cx="28" cy="28" r="26" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.4" />
            <line x1="28" y1="28" x2="28" y2="12" stroke="#fde68a" strokeWidth="2.5" strokeLinecap="round" />
            <g className="cx3-clock-hand">
              <line x1="28" y1="28" x2="44" y2="28" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
            </g>
            <circle cx="28" cy="28" r="3.5" fill="#f8fafc" />
          </g>
          <text x="135" y="128" textAnchor="middle" fill="#fde68a" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
            7-DAY SLEEP EXPIRED
          </text>
          <text className="clip-label" x="135" y="148" textAnchor="middle" fill="#94a3b8" fontSize="9.8" fontFamily={FONT}>
            Evades short-window sandboxes
          </text>

          {/* EID 22 DNS Card */}
          <rect x="16" y="172" width="238" height="104" rx="10" fill="#09101c" stroke="#38bdf8" strokeWidth="1.6" />
          <text x="28" y="196" fill="#7dd3fc" fontSize="10.8" fontWeight="800" fontFamily={FONT}>
            SYSMON EID 22 · DNS
          </text>
          <text x="28" y="220" fill="#f8fafc" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
            raw.githubusercontent.com
          </text>
          <text className="clip-label" x="28" y="242" fill="#86efac" fontSize="9.6" fontFamily={FONT}>
            Blends with developer traffic
          </text>
          <text className="clip-label" x="28" y="262" fill="#94a3b8" fontSize="9.5" fontFamily={FONT}>
            Src: 3CXDesktopApp.exe
          </text>

          {/* EID 3 TLS GET Card */}
          <rect x="16" y="294" width="238" height="108" rx="10" fill="#09101c" stroke="#0ea5e9" strokeWidth="1.6" />
          <text x="28" y="318" fill="#7dd3fc" fontSize="10.8" fontWeight="800" fontFamily={FONT}>
            SYSMON EID 3 · TLS 443
          </text>
          <text x="28" y="342" fill="#fde68a" fontSize="9.8" fontWeight="700" fontFamily={FONT}>
            GET /IconStorages/images/
          </text>
          <text x="28" y="362" fill="#fde68a" fontSize="10.4" fontWeight="800" fontFamily={FONT}>
            main/icon12.ico
          </text>
          <text className="clip-label" x="28" y="386" fill="#94a3b8" fontSize="9.6" fontFamily={FONT}>
            Rotates icon1.ico .. icon15.ico
          </text>
        </g>

        {/* Wire 1: Phone -> GitHub .ico Dissector */}
        <line x1="308" y1="248" x2="362" y2="248" stroke="#334155" strokeWidth="9" strokeLinecap="round" />
        <line
          className="cx3-get-wire"
          x1="310"
          y1="248"
          x2="360"
          y2="248"
          stroke="#38bdf8"
          strokeWidth="4.5"
          strokeDasharray="10 5"
        />

        {/* CENTER HERO: MACRO SPLIT .ICO FILE ANATOMY (VALID IMAGE ABOVE, HIDDEN BASE64 BELOW EOF!) */}
        <g transform="translate(364, 72)">
          <rect x="0" y="0" width="436" height="422" rx="14" fill="url(#cx3-panel)" stroke="#0ea5e9" strokeWidth="2.4" />
          <rect x="0" y="0" width="436" height="32" rx="12" fill="#0c4a6e" />
          <text x="218" y="21" textAnchor="middle" fill="#e0f2fe" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
            icon12.ico · BINARY STEGANOGRAPHY ANATOMY
          </text>

          {/* Upper Valid Windows Icon Preview + Real ICO Header Bytes */}
          <rect x="18" y="48" width="400" height="172" rx="10" fill="#09101c" stroke="#22c55e" strokeWidth="1.8" />
          {/* Rendered Innocent Framed Shield Icon */}
          <rect x="34" y="66" width="116" height="136" rx="8" fill="#dbeafe" stroke="#f59e0b" strokeWidth="3" />
          <polygon points="92,84 128,100 122,138 92,162 62,138 56,100" fill="#1d4ed8" stroke="#fbbf24" strokeWidth="3.5" />
          <circle cx="92" cy="122" r="14" fill="#f8fafc" />
          <rect x="44" y="172" width="96" height="22" rx="4" fill="#0f172a" />
          <text x="92" y="187" textAnchor="middle" fill="#7dd3fc" fontSize="10.2" fontWeight="800" fontFamily={FONT}>
            icon12.ico
          </text>

          <text x="168" y="84" fill="#86efac" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
            VALID ICO BITMAP BODY
          </text>
          <text x="168" y="108" fill="#cbd5e1" fontSize="10.2" fontFamily={FONT}>
            Header: 00 00 01 00 01 00 20 20
          </text>
          <text x="168" y="130" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
            Renders as an ordinary 32×32 icon
          </text>
          <text x="168" y="152" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
            in browsers, GitHub UI &amp; Windows.
          </text>
          <rect x="168" y="168" width="232" height="32" rx="6" fill="#052e16" stroke="#22c55e" />
          <text x="284" y="188" textAnchor="middle" fill="#86efac" fontSize="10.4" fontWeight="700" fontFamily={FONT}>
            STATIC IMAGE CHECK: CLEAN ✓
          </text>

          {/* Animated EOF Boundary Cut Line */}
          <g transform="translate(18, 240)">
            <g className="cx3-eof-cut">
              <line x1="0" y1="0" x2="400" y2="0" stroke="#f59e0b" strokeWidth="3" strokeDasharray="10 6" />
              <rect x="108" y="-12" width="184" height="24" rx="5" fill="#451a03" stroke="#f59e0b" strokeWidth="1.5" />
              <text x="200" y="4" textAnchor="middle" fill="#fef08a" fontSize="10.2" fontWeight="800" fontFamily={FONT}>
                ── IMAGE EOF BOUNDARY ──
              </text>
            </g>
          </g>

          {/* Peeling Crimson Base64 Trailer Strip Strictly Past EOF */}
          <g transform="translate(18, 266)">
            <g className="cx3-tail-peel">
              <g className="cutaway-guts">
                <rect x="0" y="0" width="400" height="122" rx="10" fill="#450a0a" stroke="url(#cx3-crimson)" strokeWidth="2.4" />
                <text x="200" y="26" textAnchor="middle" fill="#fecaca" fontSize="11.8" fontWeight="800" fontFamily={FONT}>
                  HIDDEN APPENDED TRAILER (PAST EOF)
                </text>
                <rect x="16" y="40" width="368" height="36" rx="6" fill="#7f1d1d" stroke="#fda4af" strokeWidth="1.4" />
                <text x="200" y="63" textAnchor="middle" fill="#fef08a" fontSize="12" fontWeight="800" fontFamily={FONT}>
                  $3aHR0cHM6Ly9ha2FtYWl0ZWNo...
                </text>
                <text className="clip-label" x="200" y="96" textAnchor="middle" fill="#fca5a5" fontSize="10.2" fontFamily={FONT}>
                  Ignored by image parsers · Sliced by SmoothOperator
                </text>
                <text className="clip-label" x="200" y="112" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontFamily={FONT}>
                  Marker prefix &quot;$3&quot; delimits encrypted C2 config
                </text>
              </g>
            </g>
          </g>
        </g>

        {/* Wire 2: Peeled EOF Trailer -> Base64 Decoder & Live C2 Dish */}
        <line x1="802" y1="336" x2="854" y2="336" stroke="#334155" strokeWidth="9" strokeLinecap="round" />
        <line
          className="cx3-c2-wire"
          x1="804"
          y1="336"
          x2="852"
          y2="336"
          stroke="#f43f5e"
          strokeWidth="4.5"
          strokeDasharray="10 5"
        />

        {/* RIGHT COLUMN: BASE64 DECODER LENS & RESOLVED LIVE C2 ENDPOINT */}
        <g transform="translate(856, 72)">
          <g className="cx3-c2-card">
            <rect x="0" y="0" width="308" height="422" rx="14" fill="url(#cx3-panel)" stroke="#ef4444" strokeWidth="2.4" />
            <rect x="0" y="0" width="308" height="32" rx="12" fill="#450a0a" />
            <text x="154" y="21" textAnchor="middle" fill="#fecaca" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
              DECODED LIVE C2 DESTINATION
            </text>

            {/* Decoder Lens Emblem */}
            <rect x="20" y="52" width="268" height="82" rx="10" fill="#451a03" stroke="#f59e0b" strokeWidth="1.8" />
            <text x="154" y="78" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
              BASE64 + CIPHER DECODE
            </text>
            <text x="154" y="102" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              $3aHR0cHM6Ly9ha2Ft... → URL
            </text>
            <text x="154" y="122" textAnchor="middle" fill="#fca5a5" fontSize="9.8" fontFamily={FONT}>
              Zero hardcoded C2 IPs inside binary
            </text>

            {/* Parabolic Relay Graphic */}
            <path d="M 118 228 Q 154 166 190 228" fill="none" stroke="#f43f5e" strokeWidth="3.5" />
            <path d="M 130 212 Q 154 176 178 212" fill="none" stroke="#fda4af" strokeWidth="2" />
            <circle cx="154" cy="216" r="8" fill="#ef4444" stroke="#fef08a" strokeWidth="2" />
            <line x1="154" y1="224" x2="154" y2="254" stroke="#94a3b8" strokeWidth="4" />
            <line x1="130" y1="254" x2="178" y2="254" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />

            {/* Resolved Fake CDN C2 Box */}
            <rect x="16" y="272" width="276" height="128" rx="10" fill="#450a0a" stroke="#ef4444" strokeWidth="2" />
            <text x="154" y="298" textAnchor="middle" fill="#fecaca" fontSize="11" fontWeight="800" fontFamily={FONT}>
              HTTPS STAGE-2 BEACON (TLS 443)
            </text>
            <text x="154" y="324" textAnchor="middle" fill="#fef08a" fontSize="10.8" fontWeight="800" fontFamily={FONT}>
              akamaitechcloudservices[.]com
            </text>
            <text x="154" y="346" textAnchor="middle" fill="#7dd3fc" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
              POST /api/v2/sync
            </text>
            <text className="clip-label" x="154" y="372" textAnchor="middle" fill="#fca5a5" fontSize="9.8" fontFamily={FONT}>
              Masquerades as Akamai CDN traffic
            </text>
            <text className="clip-label" x="154" y="390" textAnchor="middle" fill="#cbd5e1" fontSize="9.6" fontFamily={FONT}>
              Pulls ICONICSTEALER &amp; selective Gopuram
            </text>
          </g>
        </g>

        {/* BOTTOM NETWORK DETECTION WITNESS */}
        <g transform="translate(36, 518)">
          <g className="cx3-witness">
            <rect x="0" y="0" width="1128" height="90" rx="12" fill="#2e1065" stroke="#a855f7" strokeWidth="2.2" />
            <rect x="16" y="16" width="174" height="58" rx="8" fill="#581c87" stroke="#e9d5ff" strokeWidth="1.5" />
            <text x="103" y="42" textAnchor="middle" fill="#f5d0fe" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
              EID 22 + EID 3
            </text>
            <text x="103" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              DEAD-DROP IOC
            </text>
            <text x="210" y="38" fill="#f5d0fe" fontSize="13" fontWeight="800" fontFamily={FONT}>
              NETWORK ANOMALY: VoIP Softphone Fetches GitHub .ico &amp; Immediately Calls Fake Akamai Domain
            </text>
            <text className="log-line" x="210" y="66" fill="#fde68a" fontSize="10.8" fontFamily={FONT}>
              Process=3CXDesktopApp.exe (PID 7120) | DNS=raw.githubusercontent.com → TLS443=akamaitechcloudservices[.]com/api/v2/sync
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
