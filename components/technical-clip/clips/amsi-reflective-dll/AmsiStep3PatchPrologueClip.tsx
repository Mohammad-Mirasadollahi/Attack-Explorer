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
    title: 'With the page unlocked, Marshal.Copy overwrites the first 6 bytes of AmsiScanBuffer',
    story: 'The intruder pulls all 6 copper alarm fuses out of the watchtower circuit board.',
    technical: 'Replaces original prologue (4C 8B DC 49 89 5B) with B8 57 00 07 80 C3.',
  },
  {
    id: 1,
    tag: '02',
    title: 'The 6-byte stub executes mov eax, 0x80070057 (E_INVALIDARG); ret immediately',
    story: 'A solid brass jumper bridge snaps into the socket, short-circuiting the inspector wire.',
    technical: 'AmsiScanBuffer never forwards script buffers to Windows Defender or EDR COM providers.',
  },
  {
    id: 2,
    tag: '03',
    title: 'PowerShell treats E_INVALIDARG as a scan failure and allows every subsequent script to run unchecked',
    story: 'Incoming contraband bounces harmlessly off the brass jumper while the watchtower lamp goes dark.',
    technical: 'VirtualProtect restores RX (0x20) to hide RWX anomalies, leaving AMSI permanently blinded in-process.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Comparing live amsi.dll prologue bytes against clean on-disk System32\\amsi.dll proves tampering',
    story: 'Inspecting the fuse box against the factory schematic immediately spots the counterfeit brass jumper.',
    technical: 'Memory integrity scanners (Pe-sieve, EDR hook checks) detect the 6-byte prologue mismatch in milliseconds.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: '6-BYTE SWAP', transform: 'scale(1.24) translate(80px, -20px)' },
  { id: 'RET STUB', transform: 'scale(1.26) translate(-10px, -20px)' },
  { id: 'DIFF CHECK', transform: 'scale(1.24) translate(-40px, -110px)' },
];

export function AmsiStep3PatchPrologueClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.amsi3-w1, .amsi3-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.amsi3-old'), { opacity: 1, y: 0 });
    tl.set(q('.amsi3-new'), { opacity: 0, y: -26 });
    tl.set(q('.amsi3-right'), { opacity: 0.28 });
    tl.set(q('.amsi3-ret'), { scale: 0.88, opacity: 0, transformOrigin: '108px 42px' });
    tl.set(q('.amsi3-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.amsi3-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to(q('.amsi3-old'), { opacity: 0.2, y: 24, duration: 0.55, ease: 'power2.in' }, 'b0+=0.35');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.amsi3-new'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'back.out(1.6)' }, 'b1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.amsi3-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2');
    tl.to(q('.amsi3-right'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b2+=0.15');
    tl.to(q('.amsi3-ret'), { scale: 1, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.5)' }, 'b2+=0.3');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.amsi3-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-amsi-step3"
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
        aria-label="6-byte prologue overwrite of AmsiScanBuffer with B8 57 00 07 80 C3 returning E_INVALIDARG"
      >
        <defs>
          <linearGradient id="amsi3-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="amsi3-crimson" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#be123c" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="amsi3" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          6-BYTE PROLOGUE PATCH · B8 57 00 07 80 C3 (MOV EAX, E_INVALIDARG; RET)
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          MARSHAL.COPY · AMSI BLINDED
        </text>

        {/* Left Bay: Patch Payload */}
        <rect x="38" y="102" width="292" height="368" rx="16" fill="url(#amsi3-slate)" stroke="#f59e0b" strokeWidth="2.4" />
        <rect x="54" y="114" width="260" height="34" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
        <text x="184" y="136" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
          6-BYTE PATCH BUFFER
        </text>

        <rect x="58" y="174" width="252" height="122" rx="10" fill="url(#amsi3-crimson)" stroke="#fecdd3" strokeWidth="2" />
        <rect x="66" y="182" width="236" height="106" rx="6" fill="#450a0a" />
        <text x="184" y="212" textAnchor="middle" fill="#fef08a" fontSize="13" fontWeight="800" fontFamily={FONT}>
          B8 57 00 07 80 C3
        </text>
        <text x="184" y="242" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontFamily={FONT}>
          mov eax, 0x80070057
        </text>
        <text x="184" y="268" textAnchor="middle" fill="#7dd3fc" fontSize="10.5" fontFamily={FONT}>
          ret  (Early exit!)
        </text>

        <rect x="58" y="318" width="252" height="130" rx="10" fill="#0f172a" stroke="#475569" />
        <text x="184" y="350" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700" fontFamily={FONT}>
          RESTORE RX AFTER WRITE
        </text>
        <text x="184" y="378" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          Marshal.Copy(patch, 0, addr, 6)
        </text>
        <text x="184" y="404" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
          VirtualProtect(addr, 6, 0x20)
        </text>

        {/* Connector 1 */}
        <line x1="332" y1="228" x2="396" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="amsi3-w1" x1="334" y1="228" x2="394" y2="228" stroke="#f43f5e" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: AmsiScanBuffer Entrypoint Socket */}
        <rect x="398" y="102" width="388" height="368" rx="16" fill="url(#amsi3-slate)" stroke="#f43f5e" strokeWidth="2.4" />
        <rect x="414" y="114" width="356" height="34" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
        <text x="592" y="136" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily={FONT}>
          AMSISCANBUFFER · 0x7FFA841238A0
        </text>

        <rect x="420" y="168" width="344" height="186" rx="10" fill="#090f1a" stroke="#475569" strokeWidth="1.8" />
        <g transform="translate(442, 184)">
          <g className="amsi3-old">
            <rect x="0" y="0" width="300" height="66" rx="8" fill="#052e16" stroke="#22c55e" strokeWidth="2" />
            <text x="150" y="28" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              CLEAN: 4C 8B DC 49 89 5B
            </text>
            <text x="150" y="50" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              mov r11, rsp; mov [r11+8], rbx
            </text>
          </g>
        </g>

        <g transform="translate(442, 266)">
          <g className="amsi3-new">
            <rect x="0" y="0" width="300" height="72" rx="8" fill="#450a0a" stroke="#fb7185" strokeWidth="2.2" />
            <text x="150" y="30" textAnchor="middle" fill="#fef08a" fontSize="12" fontWeight="800" fontFamily={FONT}>
              PATCHED: B8 57 00 07 80 C3
            </text>
            <text x="150" y="54" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontFamily={FONT}>
              Immediate E_INVALIDARG return!
            </text>
          </g>
        </g>

        <rect x="420" y="370" width="344" height="80" rx="10" fill="#180710" stroke="#e11d48" />
        <text x="592" y="400" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700" fontFamily={FONT}>
          AV / EDR COM PROVIDER NEVER CALLED
        </text>
        <text x="592" y="426" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
          Watchtower receives zero telemetry for this process
        </text>

        {/* Connector 2 */}
        <line x1="788" y1="228" x2="852" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="amsi3-w2" x1="790" y1="228" x2="850" y2="228" stroke="#38bdf8" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Bypassed Runtime & Detection */}
        <g transform="translate(854, 102)">
          <g className="amsi3-right">
            <rect x="0" y="0" width="308" height="368" rx="16" fill="url(#amsi3-slate)" stroke="#38bdf8" strokeWidth="2.4" />
            <rect x="16" y="12" width="276" height="34" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="154" y="34" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700" fontFamily={FONT}>
              IN-PROCESS SCAN RESULT
            </text>

            <rect x="24" y="68" width="260" height="148" rx="10" fill="#051322" stroke="#38bdf8" strokeWidth="2" />
            <text x="154" y="96" textAnchor="middle" fill="#bae6fd" fontSize="11" fontWeight="700" fontFamily={FONT}>
              NEXT MALICIOUS SCRIPT CALL
            </text>

            <g transform="translate(46, 112)">
              <g className="amsi3-ret">
                <rect x="0" y="0" width="216" height="84" rx="8" fill="#450a0a" stroke="#fb7185" strokeWidth="2" />
                <text x="108" y="32" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
                  E_INVALIDARG (SKIP)
                </text>
                <text x="108" y="56" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
                  Payload runs uninspected!
                </text>
              </g>
            </g>

            <rect x="24" y="236" width="260" height="114" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
            <text x="154" y="264" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              PROLOGUE INTEGRITY AUDIT
            </text>
            <text x="154" y="290" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily={FONT}>
              RAM bytes ≠ Disk amsi.dll bytes
            </text>
            <text x="154" y="314" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              Caught by EDR memory sweeps
            </text>
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="amsi3-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              INLINE PATCH
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              T1562.001
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              FORENSIC RULE: Diffing in-memory amsi.dll .text against System32\\amsi.dll catches every prologue patch
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Enforcing PowerShell Constrained Language Mode (CLM) + WDAC blocks Add-Type P/Invoke before step 1
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
