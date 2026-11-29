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
    title: 'winword.exe (PID 3820) spawns hidden PowerShell (PID 5412) inside the same memory room as amsi.dll',
    story: 'A covert technician slips out of the executive mail chute onto the workshop floor right beside the built-in X-Ray belt.',
    technical: 'Q4_Budget_Review.docm launches powershell.exe -NoP -W Hidden -Enc on WKS-FIN-09 (logged by Sysmon Event ID 1).',
  },
  {
    id: 1,
    tag: '02',
    title: 'P/Invoke calls LoadLibrary("amsi.dll") and GetProcAddress(hAmsi, "AmsiScanBuffer") in-process',
    story: 'Holding a glowing brass magnifier over the X-Ray cabinet plaque, the technician inspects the live export ledger.',
    technical: 'Because amsi.dll is mapped inside PID 5412 Ring 3 RAM, user-mode code resolves its exports without admin rights.',
  },
  {
    id: 2,
    tag: '03',
    title: 'GetProcAddress returns live virtual address 0x7FF9C2142840 inside read-only amsi.dll!.text',
    story: 'The brass magnifier snaps amber onto the stamped serial coordinates of the 6-pin inspection circuit box.',
    technical: 'Pointer 0x7FF9C2142840 targets the opening 6-byte prologue (4C 8B DC 49 89 5B) currently locked as 0x20 RX.',
  },
  {
    id: 3,
    tag: '04',
    title: 'PowerShell Operational Event ID 4104 reels out the full decoded script block before AMSI is disabled',
    story: 'Overhead, a mechanical paper-tape printer clicks steadily and spools a permanent transcript of the setup plan.',
    technical: 'Script Block Logging decodes -Enc automatically, capturing amsi.dll, AmsiScanBuffer, and GetProcAddress pre-bypass.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'MAIL CHUTE', transform: 'scale(1.24) translate(110px, -14px)' },
  { id: 'EXPORT TABLE', transform: 'scale(1.26) translate(-6px, -14px)' },
  { id: 'EID 4104 TAPE', transform: 'scale(1.24) translate(-110px, -14px)' },
];

export function AmsiStep1LookupClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.amsi1-doc'), { y: -32, opacity: 0.25 });
    tl.set(q('.amsi1-proc-arrow'), { strokeDasharray: 140, strokeDashoffset: 140 });
    tl.set(q('.amsi1-mag'), { x: -115, opacity: 0.94 });
    tl.set(q('.amsi1-lock'), { scale: 0.82, opacity: 0, transformOrigin: '200px 26px' });
    tl.set(q('.amsi1-link-tape'), { strokeDasharray: 180, strokeDashoffset: 180 });
    tl.set(q('.amsi1-tape-scroll'), { y: 120 });
    tl.set(q('.amsi1-sigma'), { opacity: 0.28, y: 10 });

    // Beat 01: Word macro chute spawns hidden powershell.exe (PID 5412)
    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.amsi1-doc'), { y: 0, opacity: 1, duration: clipPace.travel, ease: 'power2.out' }, 'b0');
    tl.to(
      q('.amsi1-proc-arrow'),
      { strokeDashoffset: 0, duration: clipPace.travel, stagger: 0.2, ease: 'power2.out' },
      'b0+=0.25'
    );

    // Beat 02: Brass magnifier sweeps across amsi.dll export table
    tl.addLabel('b1', `+=${clipPace.hold}`).call(() => setBeat(1), [], 'b1');
    tl.to(q('.amsi1-mag'), { x: -24, duration: clipPace.teach, ease: 'power2.inOut' }, 'b1');

    // Beat 03: Address locks onto 0x7FF9C2142840
    tl.addLabel('b2', `+=${clipPace.hold}`).call(() => setBeat(2), [], 'b2');
    tl.to(q('.amsi1-mag'), { x: 42, duration: clipPace.travel, ease: 'power3.out' }, 'b2');
    tl.to(q('.amsi1-lock'), { scale: 1, opacity: 1, duration: 0.75, ease: 'back.out(1.7)' }, 'b2+=0.25');

    // Beat 04: Paper-tape printer captures pre-bypass EID 4104 + Sigma hit
    tl.addLabel('b3', `+=${clipPace.hold}`).call(() => setBeat(3), [], 'b3');
    tl.to(q('.amsi1-link-tape'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b3');
    tl.to(q('.amsi1-tape-scroll'), { y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3+=0.2');
    tl.to(q('.amsi1-sigma'), { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 'b3+=0.5');

    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-amsi-step1"
      stageLabel="STEP 01 · IN-PROCESS AMSISCANBUFFER LOOKUP"
      mitreId="T1059.001"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="w-full h-full select-none" aria-label="Step 1 AMSI export lookup technical blueprint">
        <defs>
          <linearGradient id="amsi1-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="55%" stopColor="#ca8a04" />
            <stop offset="100%" stopColor="#854d0e" />
          </linearGradient>
          <clipPath id="amsi1-tape-clip">
            <rect x="852" y="138" width="278" height="288" rx="6" />
          </clipPath>
        </defs>

        <FilmBackdrop prefix="amsi1" />

        {/* TOP TELEMETRY BANNER */}
        <g transform="translate(28, 20)">
          <rect width="1144" height="44" rx="8" fill="#0d182b" stroke="#1e3a5f" strokeWidth="1.5" />
          <rect x="0" y="0" width="8" height="44" rx="4" fill="#38bdf8" />
          <text x="22" y="27" fill="#f8fafc" fontFamily={FONT} fontSize="13.5" fontWeight="700">
            HOST: WKS-FIN-09 (10.10.4.27)  ·  USER: CORP\a.miller (Medium Integrity)
          </text>
          <text x="1124" y="27" textAnchor="end" fill="#7dd3fc" fontFamily={FONT} fontSize="12.5" fontWeight="700">
            MITRE T1059.001 · SAME-PROCESS RING 3 LOOKUP
          </text>
        </g>

        {/* LEFT COLUMN: EXECUTIVE MAIL CHUTE & PROCESS SPAWN CHAIN */}
        <g transform="translate(28, 82)">
          <rect width="318" height="432" rx="10" fill="#0d1729" stroke="#334155" strokeWidth="1.5" />
          <rect width="318" height="32" rx="10" fill="#17253d" />
          <text x="14" y="21" fill="#fbbf24" fontFamily={FONT} fontSize="12" fontWeight="700">
            1 · MAIL CHUTE &amp; PROCESS ANCESTRY
          </text>

          {/* Explorer 2188 */}
          <g transform="translate(18, 48)">
            <rect width="282" height="58" rx="7" fill="#111f35" stroke="#475569" strokeWidth="1.2" />
            <text x="12" y="22" fill="#94a3b8" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              GRANDPARENT PROCESS
            </text>
            <text x="12" y="43" fill="#e2e8f0" fontFamily={FONT} fontSize="13" fontWeight="700">
              explorer.exe (PID 2188)
            </text>
          </g>

          <path className="amsi1-proc-arrow" d="M159 106 L159 138" stroke="#f59e0b" strokeWidth="2.5" fill="none" />
          <polygon points="153,134 165,134 159,144" fill="#f59e0b" />

          {/* Winword 3820 + Macro Slip */}
          <g transform="translate(18, 146)">
            <rect width="282" height="86" rx="7" fill="#1c1820" stroke="#f59e0b" strokeWidth="1.4" />
            <text x="12" y="21" fill="#fbbf24" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              MAIL CHUTE · MACRO HOST
            </text>
            <text x="12" y="42" fill="#f8fafc" fontFamily={FONT} fontSize="13" fontWeight="700">
              winword.exe (PID 3820)
            </text>
            <g className="amsi1-doc">
              <rect x="12" y="52" width="258" height="24" rx="4" fill="#7f1d1d" stroke="#f43f5e" strokeWidth="1" />
              <text x="20" y="68" fill="#fecdd3" fontFamily={FONT} fontSize="11" fontWeight="700">
                DOCM: Q4_Budget_Review.docm
              </text>
            </g>
          </g>

          <path className="amsi1-proc-arrow" d="M159 232 L159 266" stroke="#f43f5e" strokeWidth="2.5" fill="none" />
          <polygon points="153,262 165,262 159,272" fill="#f43f5e" />

          {/* PowerShell 5412 */}
          <g transform="translate(18, 274)">
            <rect width="282" height="106" rx="7" fill="#1f1224" stroke="#f43f5e" strokeWidth="1.6" />
            <text x="12" y="21" fill="#fb7185" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              SPAWNED ENGINE · SYSMON EID 1
            </text>
            <text x="12" y="42" fill="#ffffff" fontFamily={FONT} fontSize="13.5" fontWeight="700">
              powershell.exe (PID 5412)
            </text>
            <text x="12" y="63" fill="#fda4af" fontFamily={FONT} fontSize="11">
              -NoP -W Hidden -Enc JAB...
            </text>
            <rect x="12" y="74" width="258" height="22" rx="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="1" />
            <text x="20" y="89" fill="#7dd3fc" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              SHARED ROOM: amsi.dll LOADED IN-PROC
            </text>
          </g>

          {/* Bottom note */}
          <text x="18" y="410" fill="#94a3b8" fontFamily={FONT} fontSize="10.5">
            No Admin / UAC needed: user owns PID 5412 RAM
          </text>
        </g>

        {/* CENTER COLUMN: X-RAY CABINET EXPORT TABLE & BRASS MAGNIFIER */}
        <g transform="translate(364, 82)">
          <rect width="446" height="432" rx="10" fill="#0d1729" stroke="#0284c7" strokeWidth="1.6" />
          <rect width="446" height="32" rx="10" fill="#0e2942" />
          <text x="14" y="21" fill="#38bdf8" fontFamily={FONT} fontSize="12" fontWeight="700">
            2 · X-RAY CABINET SERIAL PLAQUE (amsi.dll EXPORTS)
          </text>

          {/* P/Invoke API Call Box */}
          <g transform="translate(18, 46)">
            <rect width="410" height="72" rx="7" fill="#091322" stroke="#1e3a5f" strokeWidth="1.2" />
            <text x="12" y="21" fill="#7dd3fc" fontFamily={FONT} fontSize="11" fontWeight="700">
              IN-PROCESS P/INVOKE RESOLUTION (kernel32.dll)
            </text>
            <text x="12" y="42" fill="#e2e8f0" fontFamily={FONT} fontSize="11.5">
              $h = LoadLibrary(&quot;amsi.dll&quot;)
            </text>
            <text x="12" y="60" fill="#fde047" fontFamily={FONT} fontSize="11.5" fontWeight="700">
              $ptr = GetProcAddress($h, &quot;AmsiScanBuffer&quot;)
            </text>
          </g>

          {/* Stamped Brass Export Table Plaque */}
          <g transform="translate(18, 134)">
            <rect width="410" height="226" rx="8" fill="#0b1220" stroke="url(#amsi1-brass)" strokeWidth="2.4" />
            <rect x="8" y="8" width="394" height="26" rx="4" fill="#17253d" />
            <text x="18" y="25" fill="#94a3b8" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              EXPORT SYMBOL
            </text>
            <text x="218" y="25" fill="#94a3b8" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              LIVE VIRTUAL ADDR
            </text>
            <text x="355" y="25" fill="#94a3b8" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              PROT
            </text>

            {/* Row 1 */}
            <text x="18" y="58" fill="#cbd5e1" fontFamily={FONT} fontSize="11.5">
              AmsiInitialize
            </text>
            <text x="218" y="58" fill="#94a3b8" fontFamily={FONT} fontSize="11.5">
              0x7FF9C2141E20
            </text>
            <text x="355" y="58" fill="#38bdf8" fontFamily={FONT} fontSize="11">
              0x20 RX
            </text>
            <line x1="12" y1="70" x2="398" y2="70" stroke="#1e293b" strokeWidth="1" />

            {/* Row 2 */}
            <text x="18" y="94" fill="#cbd5e1" fontFamily={FONT} fontSize="11.5">
              AmsiOpenSession
            </text>
            <text x="218" y="94" fill="#94a3b8" fontFamily={FONT} fontSize="11.5">
              0x7FF9C2142310
            </text>
            <text x="355" y="94" fill="#38bdf8" fontFamily={FONT} fontSize="11">
              0x20 RX
            </text>
            <line x1="12" y1="106" x2="398" y2="106" stroke="#1e293b" strokeWidth="1" />

            {/* Row 3: TARGET AmsiScanBuffer */}
            <g transform="translate(8, 114)">
              <rect width="394" height="52" rx="6" fill="#23190d" stroke="#f59e0b" strokeWidth="1.6" />
              <g className="amsi1-lock">
                <rect x="-3" y="-3" width="400" height="58" rx="8" fill="none" stroke="#fde047" strokeWidth="2.4" />
              </g>
              <text x="12" y="22" fill="#fef08a" fontFamily={FONT} fontSize="12.5" fontWeight="700">
                AmsiScanBuffer
              </text>
              <text x="210" y="22" fill="#f59e0b" fontFamily={FONT} fontSize="12.5" fontWeight="700">
                0x7FF9C2142840
              </text>
              <text x="346" y="22" fill="#38bdf8" fontFamily={FONT} fontSize="11" fontWeight="700">
                0x20 RX
              </text>
              <text x="12" y="42" fill="#94a3b8" fontFamily={FONT} fontSize="10.5">
                PROLOGUE: <tspan fill="#7dd3fc" fontWeight="700">4C 8B DC 49 89 5B</tspan> (mov r11, rsp)
              </text>
            </g>

            {/* Row 4 */}
            <text x="18" y="192" fill="#cbd5e1" fontFamily={FONT} fontSize="11.5">
              AmsiCloseSession
            </text>
            <text x="218" y="192" fill="#94a3b8" fontFamily={FONT} fontSize="11.5">
              0x7FF9C2142C90
            </text>
            <text x="355" y="192" fill="#38bdf8" fontFamily={FONT} fontSize="11">
              0x20 RX
            </text>

            {/* Sliding Brass Optical Magnifier Reticle (outer group positions, inner group animates) */}
            <g transform="translate(226, 140)">
              <g className="amsi1-mag">
                <circle cx="0" cy="0" r="34" fill="#38bdf8" fillOpacity="0.14" stroke="url(#amsi1-brass)" strokeWidth="5.5" />
                <line x1="-22" y1="0" x2="22" y2="0" stroke="#fde047" strokeWidth="1.2" strokeDasharray="4 3" />
                <line x1="0" y1="-22" x2="0" y2="22" stroke="#fde047" strokeWidth="1.2" strokeDasharray="4 3" />
                <line x1="24" y1="24" x2="50" y2="50" stroke="#854d0e" strokeWidth="9" strokeLinecap="round" />
                <line x1="24" y1="24" x2="48" y2="48" stroke="#eab308" strokeWidth="4" strokeLinecap="round" />
              </g>
            </g>
          </g>

          {/* Bottom Memory Summary Strip */}
          <g transform="translate(18, 374)">
            <rect width="410" height="42" rx="6" fill="#0b1d2e" stroke="#0284c7" strokeWidth="1" />
            <text x="14" y="18" fill="#7dd3fc" fontFamily={FONT} fontSize="10.5" fontWeight="700">
              MODULE: C:\Windows\System32\amsi.dll  ·  SIZE: 4 KB PAGE
            </text>
            <text x="14" y="34" fill="#cbd5e1" fontFamily={FONT} fontSize="10.5">
              STATUS: Read/Execute Locked · Direct write raises 0xC0000005
            </text>
          </g>
        </g>

        {/* CONNECTOR TO PAPER-TAPE PRINTER */}
        <path
          className="amsi1-link-tape"
          d="M810 250 L840 250"
          stroke="#10b981"
          strokeWidth="3"
          fill="none"
        />
        <polygon points="834,244 834,256 844,250" fill="#10b981" />

        {/* RIGHT COLUMN: MECHANICAL PAPER-TAPE PRINTER (EID 4104) */}
        <g transform="translate(840, 82)">
          <rect width="332" height="432" rx="10" fill="#0d1729" stroke="#10b981" strokeWidth="1.6" />
          <rect width="332" height="32" rx="10" fill="#0d2b24" />
          <text x="14" y="21" fill="#34d399" fontFamily={FONT} fontSize="12" fontWeight="700">
            3 · PAPER-TAPE PRINTER (EID 4104)
          </text>

          {/* Brass Feed Roller Top */}
          <rect x="18" y="42" width="296" height="14" rx="7" fill="url(#amsi1-brass)" />

          {/* Tractor-Feed Paper Ribbon Window */}
          <rect x="12" y="56" width="308" height="296" rx="6" fill="#09131f" stroke="#1e3a32" strokeWidth="1.2" />
          <g clipPath="url(#amsi1-tape-clip)" transform="translate(-840, -82)">
            <g transform="translate(856, 142)">
              <g className="amsi1-tape-scroll">
                <rect width="270" height="280" rx="4" fill="#fef9c3" stroke="#ca8a04" strokeWidth="1.5" />
                {/* Sprocket feed holes */}
                {[18, 46, 74, 102, 130, 158, 186, 214, 242, 266].map((cy) => (
                  <g key={cy}>
                    <circle cx="12" cy={cy} r="3.5" fill="#64748b" />
                    <circle cx="258" cy={cy} r="3.5" fill="#64748b" />
                  </g>
                ))}
                <text x="26" y="24" fill="#065f46" fontFamily={FONT} fontSize="11" fontWeight="700">
                  PowerShell Operational EID 4104
                </text>
                <line x1="26" y1="33" x2="244" y2="33" stroke="#065f46" strokeWidth="1" />
                <text x="26" y="52" fill="#0f172a" fontFamily={FONT} fontSize="10.5">
                  Host: WKS-FIN-09  PID: 5412
                </text>
                <text x="26" y="72" fill="#0f172a" fontFamily={FONT} fontSize="10.5">
                  Decoded -Enc Script Block:
                </text>
                <text x="26" y="96" fill="#991b1b" fontFamily={FONT} fontSize="11" fontWeight="700">
                  LoadLibrary(&quot;amsi.dll&quot;)
                </text>
                <text x="26" y="118" fill="#991b1b" fontFamily={FONT} fontSize="11" fontWeight="700">
                  GetProcAddress(
                </text>
                <text x="34" y="138" fill="#991b1b" fontFamily={FONT} fontSize="11" fontWeight="700">
                  &quot;AmsiScanBuffer&quot;)
                </text>
                <text x="26" y="162" fill="#b45309" fontFamily={FONT} fontSize="11" fontWeight="700">
                  VA = 0x7FF9C2142840
                </text>
                <text x="26" y="186" fill="#991b1b" fontFamily={FONT} fontSize="11" fontWeight="700">
                  VirtualProtect(..., 0x40)
                </text>
                <text x="26" y="210" fill="#991b1b" fontFamily={FONT} fontSize="11" fontWeight="700">
                  Marshal.Copy(6B Patch)
                </text>
                <rect x="24" y="226" width="222" height="36" rx="4" fill="#065f46" />
                <text x="135" y="248" textAnchor="middle" fill="#ecfdf5" fontFamily={FONT} fontSize="10.5" fontWeight="700">
                  CAPTURED BEFORE BYPASS
                </text>
              </g>
            </g>
          </g>

          {/* Printer Status Footer */}
          <g transform="translate(14, 364)">
            <rect width="304" height="52" rx="6" fill="#0a241f" stroke="#10b981" strokeWidth="1.2" />
            <circle cx="18" cy="26" r="6" fill="#10b981" />
            <text x="32" y="21" fill="#6ee7b7" fontFamily={FONT} fontSize="11" fontWeight="700">
              PRE-BYPASS TELEMETRY INTACT
            </text>
            <text x="32" y="39" fill="#cbd5e1" fontFamily={FONT} fontSize="10.5">
              Decoded plaintext logged automatically
            </text>
          </g>
        </g>

        {/* BOTTOM SIGMA DETECTION RULE BAR */}
        <g transform="translate(28, 530)">
          <g className="amsi1-sigma">
            <rect width="1144" height="88" rx="10" fill="#0b1726" stroke="#10b981" strokeWidth="1.5" />
            <rect x="0" y="0" width="176" height="88" rx="10" fill="#064e3b" />
            <text x="88" y="38" textAnchor="middle" fill="#6ee7b7" fontFamily={FONT} fontSize="12" fontWeight="700">
              SIGMA DETECTION
            </text>
            <text x="88" y="58" textAnchor="middle" fill="#ecfdf5" fontFamily={FONT} fontSize="11">
              EID 4104 + SYSMON 1
            </text>

            <text x="196" y="28" fill="#fde047" fontFamily={FONT} fontSize="12" fontWeight="700">
              selection_amsi: ScriptBlockText|contains|all: [&apos;amsi.dll&apos;, &apos;AmsiScanBuffer&apos;]
            </text>
            <text x="196" y="50" fill="#7dd3fc" fontFamily={FONT} fontSize="12" fontWeight="700">
              selection_api:  ScriptBlockText|contains|all: [&apos;GetProcAddress&apos;, &apos;VirtualProtect&apos;]
            </text>
            <text x="196" y="72" fill="#cbd5e1" fontFamily={FONT} fontSize="11.5">
              ParentImage|endswith: &apos;\winword.exe&apos;  -&gt;  Image|endswith: &apos;\powershell.exe&apos; (-NoP -W Hidden -Enc)
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
