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
    title: '3CXDesktopApp.exe side-loads the trojanized ffmpeg.dll at startup',
    story:
      'When the office phone application powers on, it reaches into its own folder and wakes up the counterfeit internal component right beside it.',
    technical:
      '3CXDesktopApp.exe (PID 7120) loads unsigned ffmpeg.dll from %LOCALAPPDATA%\\Programs\\3CXDesktopApp\\app-18.12.407\\.',
  },
  {
    id: 1,
    tag: '02',
    title: 'ffmpeg.dll scans d3dcompiler_47.dll for the 0xFEEDFACE magic marker',
    story:
      'The counterfeit component shines a scanner beam along the neighboring sealed plate until a four-letter marker lights up past the real seam.',
    technical:
      'ffmpeg.dll reads sibling d3dcompiler_47.dll (0x7FF8A1000000) and locates the 4-byte sentinel FE ED FA CE (0xFEEDFACE).',
  },
  {
    id: 2,
    tag: '03',
    title: 'Trailing 312 KB payload is RC4-decrypted with key 3jB(2bsG#@c7',
    story:
      'A spinning cipher tumbler unlocks the scrambled blueprint tucked behind that marker using a hardcoded twelve-character key.',
    technical:
      'The embedded loader runs RC4 decryption using key "3jB(2bsG#@c7" over the 312 KB ciphertext trailing 0xFEEDFACE.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Decrypted loader lands in unbacked VirtualAlloc RWX memory',
    story:
      'The freshly unlocked instructions step onto a blank, unmarked glass workbench in private memory where no official file certificate exists.',
    technical:
      'VirtualAlloc(PAGE_EXECUTE_READWRITE) maps the payload at 0x000001C948200000 (MEM_PRIVATE RWX) with zero disk file backing.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: '0xFEEDFACE', transform: 'scale(1.26) translate(75px, -20px)' },
  { id: 'RC4 KEY', transform: 'scale(1.28) translate(-35px, -30px)' },
  { id: 'RWX HEAP', transform: 'scale(1.26) translate(-125px, -25px)' },
];

export function ThreeCxStep2FeedfaceRc4Clip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.cx2-gear'), { rotation: 0, transformOrigin: '48px 48px' });
    tl.set(q('.cx2-w1, .cx2-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.cx2-marker'), { opacity: 0.22, scaleX: 0.7, transformOrigin: 'left center' });
    tl.set(q('.cx2-tumbler'), { rotation: 0, transformOrigin: '30px 30px' });
    tl.set(q('.cx2-rc4-bar'), { opacity: 0.25, y: 10 });
    tl.set(q('.cx2-rwx'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.cx2-gear'), { rotation: 180, duration: clipPace.travel, ease: 'power1.inOut' }, 'b0');
    tl.to(q('.cx2-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.cx2-marker'), { opacity: 1, scaleX: 1, duration: clipPace.teach, ease: 'back.out(1.4)' }, 'b1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.cx2-rc4-bar'), { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 'b2');
    tl.to(q('.cx2-tumbler'), { rotation: 360, duration: clipPace.teach, ease: 'power2.inOut' }, 'b2+=0.1');
    tl.to(q('.cx2-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2+=0.35');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.cx2-rwx'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'back.out(1.4)' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-threecx-step2"
      stageLabel="STEP #2"
      mitreId="T1574.002"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="ffmpeg.dll sideload locates 0xFEEDFACE marker in d3dcompiler_47.dll, RC4-decrypts 312 KB shellcode with key 3jB(2bsG#@c7, and maps MEM_PRIVATE RWX memory at 0x000001C948200000"
      >
        <defs>
          <linearGradient id="cx2-steel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="cx2-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
          <linearGradient id="cx2-amber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#dc2626" />
          </linearGradient>
          <linearGradient id="cx2-rwx" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7f1d1d" />
            <stop offset="100%" stopColor="#2a0710" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="cx2" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          DLL SIDELOAD · 0xFEEDFACE MARKER · RC4 DECRYPT → UNBACKED RWX ALLOCATION
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          3CXDesktopApp.exe (PID 7120) · WKS-TRD-14
        </text>

        {/* Left Bay: 3CXDesktopApp + Spinning Brass Audio Gear (ffmpeg.dll) */}
        <rect x="38" y="102" width="276" height="368" rx="16" fill="url(#cx2-steel)" stroke="#38bdf8" strokeWidth="2.4" />
        <rect x="54" y="114" width="244" height="34" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="176" y="136" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700" fontFamily={FONT}>
          3CXDesktopApp.exe · PID 7120
        </text>

        {/* Mechanical Brass Sideload Gear */}
        <g transform="translate(128, 168)">
          <g className="cx2-gear">
            <circle cx="48" cy="48" r="34" fill="url(#cx2-brass)" stroke="#fef08a" strokeWidth="2" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <rect
                key={deg}
                x="42"
                y="4"
                width="12"
                height="14"
                rx="3"
                fill="#ef4444"
                transform={`rotate(${deg} 48 48)`}
              />
            ))}
            <circle cx="48" cy="48" r="14" fill="#1e293b" stroke="#fbbf24" strokeWidth="2" />
          </g>
        </g>

        <rect x="56" y="280" width="240" height="170" rx="10" fill="#450a0a" stroke="#ef4444" strokeWidth="2" />
        <text x="176" y="310" textAnchor="middle" fill="#fecaca" fontSize="13" fontWeight="700" fontFamily={FONT}>
          ffmpeg.dll (SIDELOAD)
        </text>
        <text x="176" y="336" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontFamily={FONT}>
          Unsigned Proxy in App Folder
        </text>
        <text x="176" y="366" textAnchor="middle" fill="#cbd5e1" fontSize="10.2" fontFamily={FONT}>
          DllMain scans sibling module
        </text>
        <text x="176" y="392" textAnchor="middle" fill="#7dd3fc" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
          d3dcompiler_47.dll
        </text>
        <text x="176" y="422" textAnchor="middle" fill="#fca5a5" fontSize="10" fontFamily={FONT}>
          Seeks 4-byte magic 0xFEEDFACE
        </text>

        {/* Connector Tube 1 */}
        <line x1="316" y1="226" x2="380" y2="226" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="cx2-w1" x1="318" y1="226" x2="378" y2="226" stroke="#f59e0b" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: d3dcompiler_47.dll PE Layout & 0xFEEDFACE Marker */}
        <rect x="382" y="102" width="388" height="368" rx="16" fill="url(#cx2-steel)" stroke="#f59e0b" strokeWidth="2.4" />
        <rect x="398" y="114" width="356" height="34" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
        <text x="576" y="136" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
          d3dcompiler_47.dll · 0x7FF8A1000000
        </text>

        {/* Clean Authentic PE Sections */}
        <rect x="404" y="166" width="344" height="92" rx="10" fill="#090f1a" stroke="#22c55e" strokeWidth="1.8" />
        <text x="576" y="196" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="700" fontFamily={FONT}>
          AUTHENTIC MICROSOFT PE SECTIONS
        </text>
        <text x="576" y="222" textAnchor="middle" fill="#cbd5e1" fontSize="10.5" fontFamily={FONT}>
          .text (RX) · .rdata (R) · .data (RW)
        </text>
        <text x="576" y="244" textAnchor="middle" fill="#64748b" fontSize="9.8" fontFamily={FONT}>
          ──── Standard PE Image End-of-File ────
        </text>

        {/* 0xFEEDFACE Sentinel + 312 KB RC4 Overlay */}
        <g transform="translate(404, 274)">
          <g className="cx2-marker">
            <rect x="0" y="0" width="344" height="52" rx="8" fill="url(#cx2-amber)" stroke="#fef08a" strokeWidth="2" />
            <text x="172" y="32" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800" fontFamily={FONT}>
              MARKER: FE ED FA CE (0xFEEDFACE)
            </text>
            <rect x="0" y="64" width="344" height="112" rx="10" fill="#450a0a" stroke="#ef4444" strokeWidth="2" />
            <text x="172" y="96" textAnchor="middle" fill="#fecaca" fontSize="12.5" fontWeight="700" fontFamily={FONT}>
              312 KB RC4 CIPHERTEXT OVERLAY
            </text>
            <text x="172" y="124" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontFamily={FONT}>
              Shannon Entropy ~7.98 · SmoothOperator
            </text>
            <text x="172" y="150" textAnchor="middle" fill="#fca5a5" fontSize="10" fontFamily={FONT}>
              Decrypted directly into private heap RAM
            </text>
          </g>
        </g>

        {/* Connector Tube 2 */}
        <line x1="772" y1="350" x2="836" y2="350" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="cx2-w2" x1="774" y1="350" x2="834" y2="350" stroke="#ef4444" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Unbacked MEM_PRIVATE RWX Shellcode */}
        <g transform="translate(838, 102)">
          <g className="cx2-rwx">
            <rect x="0" y="0" width="324" height="368" rx="16" fill="url(#cx2-rwx)" stroke="#ef4444" strokeWidth="2.6" />
            <rect x="16" y="12" width="292" height="34" rx="6" fill="#450a0a" stroke="#f87171" strokeWidth="1.2" />
            <text x="162" y="34" textAnchor="middle" fill="#fecaca" fontSize="12" fontWeight="700" fontFamily={FONT}>
              UNBACKED PRIVATE MEMORY
            </text>

            <rect x="22" y="66" width="280" height="148" rx="10" fill="#18050a" stroke="#f87171" strokeWidth="2" />
            <text x="162" y="98" textAnchor="middle" fill="#fde68a" fontSize="13.5" fontWeight="800" fontFamily={FONT}>
              0x000001C948200000
            </text>
            <text x="162" y="128" textAnchor="middle" fill="#fb7185" fontSize="12" fontWeight="700" fontFamily={FONT}>
              PAGE_EXECUTE_READWRITE
            </text>
            <text x="162" y="156" textAnchor="middle" fill="#e2e8f0" fontSize="10.8" fontFamily={FONT}>
              MEM_PRIVATE · Zero File Backing
            </text>
            <text x="162" y="186" textAnchor="middle" fill="#94a3b8" fontSize="10.2" fontFamily={FONT}>
              VirtualAlloc(NULL, 0x4E000, 0x40)
            </text>

            <rect x="22" y="234" width="280" height="114" rx="10" fill="#2e1065" stroke="#c084fc" strokeWidth="1.8" />
            <text x="162" y="264" textAnchor="middle" fill="#f5d0fe" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              MONETA / PE-SIEVE SIGNAL
            </text>
            <text x="162" y="290" textAnchor="middle" fill="#fde68a" fontSize="10.4" fontFamily={FONT}>
              Active threads running inside
            </text>
            <text x="162" y="314" textAnchor="middle" fill="#e9d5ff" fontSize="10.4" fontFamily={FONT}>
              unbacked RWX VAD region
            </text>
          </g>
        </g>

        {/* Bottom RC4 Cipher Tumbler Bar */}
        <g transform="translate(88, 506)">
          <g className="cx2-rc4-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <g transform="translate(26, 15)">
              <g className="cx2-tumbler">
                <circle cx="30" cy="30" r="24" fill="#312e81" stroke="#fbbf24" strokeWidth="3" strokeDasharray="8 5" />
                <circle cx="30" cy="30" r="10" fill="#f59e0b" />
              </g>
            </g>
            <text x="110" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              RC4 STREAM DECRYPTION KEY: &quot;3jB(2bsG#@c7&quot; → 312 KB Stage-1 Loader in MEM_PRIVATE RWX
            </text>
            <text x="110" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Hunting 0xFEEDFACE overlays in d3dcompiler_47.dll or unbacked RWX memory inside 3CXDesktopApp catches the implant
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
