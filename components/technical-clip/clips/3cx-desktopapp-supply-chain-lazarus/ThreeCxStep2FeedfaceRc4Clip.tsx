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
    title: 'Signed 3CXDesktopApp.exe side-loads co-located ffmpeg.dll and invokes av_buffer_create',
    story:
      'When the trader turns on the desk phone, the signed main chassis automatically spins up the rigged brass audio gear sitting right beside it.',
    technical:
      '3CXDesktopApp.exe (PID 7120) resolves ffmpeg.dll from app-18.12.407\\ via Windows DLL search order and executes hijacked export av_buffer_create.',
  },
  {
    id: 1,
    tag: '02',
    title: 'ffmpeg.dll scans neighbor d3dcompiler_47.dll for magic marker FE ED FA CE (0xFEEDFACE)',
    story:
      'The spinning gear slides a magnetic fork across the neighboring frosted glass prism until it clicks onto a hidden four-byte seam.',
    technical:
      'Loader opens d3dcompiler_47.dll (0x7FF8A1000000, 4.4 MB), locates 4-byte sentinel 0xFEEDFACE past PE EOF, and reads 312 KB encrypted trailer.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Hardcoded RC4 key "3jB(2bsG#@c7" decrypts SmoothOperator shellcode in memory',
    story:
      'The golden ribbon unwinds off the cracked amber capsule, turning scrambled noise into clear operating instructions without touching disk.',
    technical:
      'RC4 stream cipher keyed with "3jB(2bsG#@c7" transforms ciphertext (91 4A C7 2B...) into x64 shellcode prologue (48 83 EC 28 48 8D 0D...).',
  },
  {
    id: 3,
    tag: '04',
    title: 'VirtualAlloc carves unbacked MEM_PRIVATE RWX memory at 0x000001C948200000',
    story:
      'A hovering holographic micro-radio floats free inside the phone bay with no factory file underneath it—exposing the hidden payload to memory scanners.',
    technical:
      'VirtualAlloc(NULL, 319488, MEM_COMMIT|MEM_RESERVE, PAGE_EXECUTE_READWRITE) stages SmoothOperator at 0x000001C948200000 (unbacked MEM_PRIVATE RWX).',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: '0xFEEDFACE', transform: 'scale(1.28) translate(-35px, 28px)' },
  { id: 'RC4 ENGINE', transform: 'scale(1.3) translate(110px, -65px)' },
  { id: 'RWX SLAB', transform: 'scale(1.28) translate(-115px, -72px)' },
];

export function ThreeCxStep2FeedfaceRc4Clip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.cx2-call-wire'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.cx2-cursor'), { x: 0 });
    tl.set(q('.cx2-marker-glow'), { opacity: 0.25 });
    tl.set(q('.cx2-extract-wire'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.cx2-rc4-ring'), { rotation: 0, transformOrigin: '50% 50%' });
    tl.set(q('.cx2-rwx-slab'), { opacity: 0.16, y: 18 });
    tl.set(q('.cx2-witness'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.cx2-call-wire'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.cx2-cursor'), { x: 524, duration: clipPace.teach, ease: 'power2.inOut' }, 'b1');
    tl.to(q('.cx2-marker-glow'), { opacity: 1, duration: 0.6, ease: 'power2.out' }, 'b1+=1.15');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.cx2-extract-wire'), { strokeDashoffset: 0, duration: 0.85, ease: 'none' }, 'b2');
    tl.to(q('.cx2-rc4-ring'), { rotation: 240, duration: clipPace.teach, ease: 'power2.inOut' }, 'b2+=0.2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.cx2-rwx-slab'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'back.out(1.4)' }, 'b3');
    tl.to(q('.cx2-witness'), { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out' }, 'b3+=0.45');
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
        aria-label="3CXDesktopApp.exe side-loads ffmpeg.dll av_buffer_create, scans d3dcompiler_47.dll for 0xFEEDFACE, RC4-decrypts 312 KB shellcode with key 3jB(2bsG#@c7, and allocates unbacked MEM_PRIVATE RWX memory at 0x000001C948200000"
      >
        <defs>
          <linearGradient id="cx2-panel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#172336" />
            <stop offset="100%" stopColor="#09101c" />
          </linearGradient>
          <linearGradient id="cx2-amber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#dc2626" />
          </linearGradient>
          <linearGradient id="cx2-cyan" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="cx2" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          DLL SIDE-LOAD · BINARY 0xFEEDFACE MARKER SCAN · RC4 STREAM DECRYPTION · VIRTUALALLOC RWX
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          PID 7120 · KEY: 3jB(2bsG#@c7
        </text>

        {/* TOP ROW: DLL SEARCH ORDER & HIJACKED EXPORT RIBBON */}
        <g transform="translate(36, 54)">
          <rect x="0" y="0" width="380" height="88" rx="12" fill="url(#cx2-panel)" stroke="#22c55e" strokeWidth="2.2" />
          <text x="18" y="28" fill="#86efac" fontSize="12" fontWeight="800" fontFamily={FONT}>
            3CXDesktopApp.exe (PID 7120)
          </text>
          <text className="clip-label" x="18" y="50" fill="#cbd5e1" fontSize="10.2" fontFamily={FONT}>
            Valid EV Sig · CWD Search Order Priority #1
          </text>
          <text x="18" y="72" fill="#38bdf8" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
            LoadLibrary(&quot;app-18.12.407\\ffmpeg.dll&quot;)
          </text>

          {/* Animated Search-Order Call Wire */}
          <line x1="382" y1="44" x2="486" y2="44" stroke="#334155" strokeWidth="8" strokeLinecap="round" />
          <line
            className="cx2-call-wire"
            x1="384"
            y1="44"
            x2="484"
            y2="44"
            stroke="#f43f5e"
            strokeWidth="4"
            strokeDasharray="10 5"
          />

          <rect x="488" y="0" width="640" height="88" rx="12" fill="#3f0d16" stroke="#ef4444" strokeWidth="2.2" />
          <text x="508" y="28" fill="#fecaca" fontSize="12" fontWeight="800" fontFamily={FONT}>
            ffmpeg.dll [UNSIGNED PROXY] · HIJACKED EXPORT TABLE
          </text>
          <rect x="508" y="40" width="234" height="34" rx="6" fill="#7f1d1d" stroke="#fca5a5" strokeWidth="1.4" />
          <text x="625" y="61" textAnchor="middle" fill="#ffffff" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
            EXPORT: av_buffer_create()
          </text>
          <text className="clip-label" x="760" y="54" fill="#fde68a" fontSize="10.4" fontFamily={FONT}>
            Reads neighbor d3dcompiler_47.dll
          </text>
          <text className="clip-label" x="760" y="72" fill="#fca5a5" fontSize="10" fontFamily={FONT}>
            Scans linear file bytes for 0xFEEDFACE
          </text>
        </g>

        {/* MIDDLE FULL-WIDTH HERO: PROPORTIONAL PE + HEX BYTE STRIP OF d3dcompiler_47.dll */}
        <g transform="translate(36, 166)">
          <rect x="0" y="0" width="1128" height="148" rx="14" fill="url(#cx2-panel)" stroke="#f59e0b" strokeWidth="2.2" />
          <text x="20" y="26" fill="#fde68a" fontSize="12" fontWeight="800" fontFamily={FONT}>
            d3dcompiler_47.dll @ 0x7FF8A1000000 (4.4 MB · TAMPERED CARRIER BINARY)
          </text>
          <text x="1108" y="26" textAnchor="end" fill="#94a3b8" fontSize="10.5" fontFamily={FONT}>
            STANDARD PE SECTIONS → EOF BOUNDARY → HIDDEN 312 KB OVERLAY
          </text>

          {/* Proportional Binary Strip */}
          <rect x="20" y="42" width="116" height="58" rx="6" fill="#0f172a" stroke="#64748b" strokeWidth="1.5" />
          <text x="78" y="66" textAnchor="middle" fill="#cbd5e1" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
            DOS/PE HDR
          </text>
          <text x="78" y="86" textAnchor="middle" fill="#94a3b8" fontSize="9.4" fontFamily={FONT}>
            4D 5A 90 00
          </text>

          <rect x="142" y="42" width="194" height="58" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="239" y="66" textAnchor="middle" fill="#7dd3fc" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
            .text (R-X Direct3D)
          </text>
          <text x="239" y="86" textAnchor="middle" fill="#bae6fd" fontSize="9.4" fontFamily={FONT}>
            Authentic Shader Code
          </text>

          <rect x="342" y="42" width="190" height="58" rx="6" fill="#0f172a" stroke="#64748b" strokeWidth="1.5" />
          <text x="437" y="66" textAnchor="middle" fill="#cbd5e1" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
            .rdata / .data / .rsrc
          </text>
          <text x="437" y="86" textAnchor="middle" fill="#94a3b8" fontSize="9.4" fontFamily={FONT}>
            Valid PE Section End
          </text>

          {/* Glowing 0xFEEDFACE 4-byte Magic Sentinel */}
          <g className="cx2-marker-glow">
            <rect x="540" y="38" width="146" height="66" rx="8" fill="url(#cx2-amber)" stroke="#fef08a" strokeWidth="2.5" />
            <text x="613" y="64" textAnchor="middle" fill="#090f1a" fontSize="13" fontWeight="900" fontFamily={FONT}>
              FE ED FA CE
            </text>
            <text x="613" y="86" textAnchor="middle" fill="#451a03" fontSize="10.2" fontWeight="800" fontFamily={FONT}>
              0xFEEDFACE
            </text>
          </g>

          {/* 312 KB RC4 Encrypted Ciphertext Trailer */}
          <rect x="694" y="42" width="414" height="58" rx="6" fill="#450a0a" stroke="#ef4444" strokeWidth="2" />
          <text x="901" y="64" textAnchor="middle" fill="#fecaca" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
            312 KB HIGH-ENTROPY RC4 CIPHERTEXT OVERLAY
          </text>
          <text x="901" y="86" textAnchor="middle" fill="#fde68a" fontSize="10.4" fontFamily={FONT}>
            91 4A C7 2B 8E 03 F1 6D 44 19 A0 7C 5E B2 89 3F ...
          </text>

          {/* Animated Optical Byte-Scanner Bracket (frames FE ED FA CE without crossing letters) */}
          <g transform="translate(89, 36)">
            <g className="cx2-cursor">
              <polygon points="0,-7 9,5 -9,5" fill="#38bdf8" />
              <rect x="-73" y="2" width="146" height="66" rx="8" fill="none" stroke="#38bdf8" strokeWidth="2.8" strokeDasharray="10 6" opacity="0.92" />
            </g>
          </g>

          <text className="clip-label" x="20" y="128" fill="#94a3b8" fontSize="10.4" fontFamily={FONT}>
            Offset 0x000000: Normal Microsoft PE layout
          </text>
          <text x="613" y="128" textAnchor="middle" fill="#fde68a" fontSize="10.4" fontWeight="700" fontFamily={FONT}>
            ▲ Magic Marker Hit
          </text>
          <text className="clip-label" x="1108" y="128" textAnchor="end" fill="#fca5a5" fontSize="10.4" fontFamily={FONT}>
            Size: 319,488 Bytes (Trailing Past PE EOF)
          </text>
        </g>

        {/* EXTRACTION PIPE FROM OVERLAY DOWN INTO RC4 ENGINE */}
        <path
          d="M 900 314 L 900 340 L 288 340 L 288 368"
          fill="none"
          stroke="#334155"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="cx2-extract-wire"
          d="M 900 314 L 900 340 L 288 340 L 288 368"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="4"
          strokeDasharray="10 6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* LOWER-LEFT: RC4 STREAM DECRYPTION TUMBLER ENGINE */}
        <g transform="translate(36, 368)">
          <rect x="0" y="0" width="520" height="134" rx="14" fill="url(#cx2-panel)" stroke="#f59e0b" strokeWidth="2.2" />
          {/* Rotating RC4 Keystream Gear (centered at 0,0 so rotation stays dead-center on text) */}
          <g transform="translate(84, 67)">
            <g className="cx2-rc4-ring">
              <circle cx="0" cy="0" r="46" fill="#451a03" stroke="#f59e0b" strokeWidth="4" strokeDasharray="12 6" />
              <circle cx="0" cy="0" r="28" fill="#09101c" stroke="#fde68a" strokeWidth="2.5" />
            </g>
            <text x="0" y="-4" textAnchor="middle" fill="#fef08a" fontSize="13" fontWeight="900" fontFamily={FONT}>
              RC4
            </text>
            <text x="0" y="12" textAnchor="middle" fill="#fcd34d" fontSize="9.2" fontWeight="700" fontFamily={FONT}>
              XOR KSA
            </text>
          </g>

          <text x="166" y="34" fill="#fef08a" fontSize="12.5" fontWeight="800" fontFamily={FONT}>
            IN-MEMORY RC4 STREAM DECRYPTION
          </text>
          <rect x="166" y="46" width="332" height="30" rx="6" fill="#451a03" stroke="#f59e0b" />
          <text x="332" y="65" textAnchor="middle" fill="#ffffff" fontSize="11.2" fontWeight="800" fontFamily={FONT}>
            KEY: &quot;3jB(2bsG#@c7&quot; (Hardcoded)
          </text>
          <text x="166" y="98" fill="#fca5a5" fontSize="10.2" fontFamily={FONT}>
            IN : 91 4A C7 2B 8E 03 ... (Ciphertext)
          </text>
          <text x="166" y="118" fill="#86efac" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
            OUT: 48 83 EC 28 48 8D 0D ... (x64 Shellcode)
          </text>
        </g>

        {/* Connector from RC4 to VirtualAlloc RWX Slab */}
        <line x1="558" y1="435" x2="606" y2="435" stroke="#38bdf8" strokeWidth="5" strokeDasharray="8 5" />

        {/* LOWER-RIGHT: VIRTUALALLOC UNBACKED MEM_PRIVATE RWX SLAB */}
        <g transform="translate(608, 368)">
          <g className="cx2-rwx-slab">
            <rect x="0" y="0" width="556" height="134" rx="14" fill="#082f49" stroke="#38bdf8" strokeWidth="2.4" />
            <g className="cutaway-guts">
              <rect x="14" y="14" width="376" height="106" rx="10" fill="#450a0a" stroke="#f43f5e" strokeWidth="2.2" />
              <text x="28" y="38" fill="#fef08a" fontSize="12.2" fontWeight="800" fontFamily={FONT}>
                0x000001C948200000 · MEM_PRIVATE RWX
              </text>
              <text x="28" y="60" fill="#fecaca" fontSize="10.6" fontWeight="700" fontFamily={FONT}>
                VirtualAlloc(NULL, 319488, PAGE_EXECUTE_READWRITE)
              </text>
              <text x="28" y="82" fill="#7dd3fc" fontSize="10.4" fontFamily={FONT}>
                SmoothOperator Stage-1 Shellcode (312 KB)
              </text>
              <text x="28" y="104" fill="#fca5a5" fontSize="10" fontWeight="700" fontFamily={FONT}>
                FILE BACKING: NONE · UNBACKED EXECUTABLE PAGE
              </text>
            </g>

            {/* Control Contrast Bar */}
            <rect x="404" y="14" width="138" height="106" rx="10" fill="#0f172a" stroke="#475569" strokeDasharray="5 4" />
            <text x="473" y="42" textAnchor="middle" fill="#94a3b8" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
              VS. NORMAL
            </text>
            <text x="473" y="66" textAnchor="middle" fill="#86efac" fontSize="10.4" fontWeight="700" fontFamily={FONT}>
              MEM_IMAGE
            </text>
            <text x="473" y="88" textAnchor="middle" fill="#cbd5e1" fontSize="9.6" fontFamily={FONT}>
              RX Disk-Backed
            </text>
            <text x="473" y="106" textAnchor="middle" fill="#cbd5e1" fontSize="9.6" fontFamily={FONT}>
              0 RWX Regions
            </text>
          </g>
        </g>

        {/* BOTTOM FORENSIC TELEMETRY WITNESS */}
        <g transform="translate(36, 518)">
          <g className="cx2-witness">
            <rect x="0" y="0" width="1128" height="90" rx="12" fill="#2e1065" stroke="#a855f7" strokeWidth="2.2" />
            <rect x="16" y="16" width="166" height="58" rx="8" fill="#581c87" stroke="#e9d5ff" strokeWidth="1.5" />
            <text x="99" y="42" textAnchor="middle" fill="#f5d0fe" fontSize="12" fontWeight="800" fontFamily={FONT}>
              YARA + VAD
            </text>
            <text x="99" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              PID 7120 RAM
            </text>
            <text x="202" y="38" fill="#f5d0fe" fontSize="13" fontWeight="800" fontFamily={FONT}>
              MEMORY ANOMALY: Signed VoIP App Executes Unbacked RWX Shellcode Decrypted From 0xFEEDFACE
            </text>
            <text className="log-line" x="202" y="66" fill="#fde68a" fontSize="11" fontFamily={FONT}>
              ETW-Ti / Moneta: Base=0x000001C948200000 | Protect=0x40 (PAGE_EXECUTE_READWRITE) | Backing=UNBACKED
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
