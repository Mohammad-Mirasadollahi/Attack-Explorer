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
    title: 'dbgcore.dll!MiniDumpWriteDump reads lsass.exe virtual memory through the 0x1010 handle',
    story: 'The brass camera flash fires into Vault #684 and prints an instant X-ray negative of every credential drawer.',
    technical: 'MiniDumpWithFullMemory captures complete heap pages including msv1_0 and kerberos logon session blocks.',
  },
  {
    id: 1,
    tag: '02',
    title: 'A 48 MB dump file stamped with magic bytes 4D 44 4D 50 ("MDMP") is written to C:\\Temp\\debug.dmp',
    story: 'The glowing negative slides straight into a plain brown kraft sleeve labeled "debug.dmp" on the corridor table.',
    technical: 'Sysmon EID 11 records rundll32.exe creating a large binary file even if renamed to .txt, .log, or .png.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Attackers exfiltrate debug.dmp off-host and run pypykatz offline to extract NTLM hashes with zero AV alerts',
    story: 'Developing the stolen film off-site yields every employee’s key without waking any alarm inside the bank.',
    technical: 'Offline pypykatz lsa minidump debug.dmp recovers NTLM hashes and Kerberos tickets for Pass-the-Hash.',
  },
  {
    id: 3,
    tag: '04',
    title: 'File-magic inspection (4D 44 4D 50) + Sysmon EID 11 from rundll32.exe catches renamed LSASS dumps',
    story: 'Scanning every parcel leaving the corridor for the MDMP watermark exposes disguised negatives immediately.',
    technical: 'Alert when rundll32.exe creates files > 10 MB or files starting with magic header 4D 44 4D 50.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'MINIDUMP', transform: 'scale(1.24) translate(105px, -20px)' },
  { id: 'MDMP FILE', transform: 'scale(1.26) translate(-10px, -20px)' },
  { id: 'OFFLINE', transform: 'scale(1.24) translate(-40px, -110px)' },
];

export function LsassStep3MiniDumpFileClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.ls3-w1, .ls3-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.ls3-mid'), { opacity: 0.3 });
    tl.set(q('.ls3-mdmp'), { y: -22, opacity: 0 });
    tl.set(q('.ls3-right'), { opacity: 0.28 });
    tl.set(q('.ls3-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.ls3-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.ls3-mid'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b1');
    tl.to(q('.ls3-mdmp'), { y: 0, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.5)' }, 'b1+=0.2');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.ls3-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2');
    tl.to(q('.ls3-right'), { opacity: 1, duration: 0.5, ease: 'power2.out' }, 'b2+=0.18');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.ls3-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-lsass-step3"
      stageLabel="STEP #3"
      mitreId="T1003.001"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="MiniDumpWriteDump writing 48 MB MDMP file to disk and offline pypykatz NTLM hash extraction"
      >
        <defs>
          <linearGradient id="ls3-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="ls3" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          MINIDUMPWRITEDUMP STAGING · MAGIC HEADER 4D 44 4D 50 (MDMP)
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          SYSMON EID 11 · 48.2 MB
        </text>

        {/* Left Bay: MiniDumpWriteDump Snapshot */}
        <rect x="38" y="102" width="292" height="368" rx="16" fill="url(#ls3-slate)" stroke="#f43f5e" strokeWidth="2.4" />
        <rect x="54" y="114" width="260" height="34" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
        <text x="184" y="136" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily={FONT}>
          DBGCORE!MINIDUMPWRITEDUMP
        </text>
        <rect x="58" y="174" width="252" height="122" rx="10" fill="#090f1a" stroke="#fb7185" strokeWidth="2" />
        <text x="184" y="206" textAnchor="middle" fill="#fef08a" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
          MiniDumpWithFullMemory
        </text>
        <text x="184" y="236" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontFamily={FONT}>
          Reads all lsass.exe private heaps
        </text>
        <text x="184" y="264" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
          Captures msv1_0 + kerberos + wdigest
        </text>

        <rect x="58" y="318" width="252" height="130" rx="10" fill="#0f172a" stroke="#475569" />
        <text x="184" y="350" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700" fontFamily={FONT}>
          SYSMON EID 11 (FILECREATE)
        </text>
        <text x="184" y="378" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
          Image: C:\Windows\System32\rundll32.exe
        </text>
        <text x="184" y="404" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily={FONT}>
          Target: C:\Temp\debug.dmp (48.2 MB)
        </text>

        {/* Connector 1 */}
        <line x1="332" y1="228" x2="396" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="ls3-w1" x1="334" y1="228" x2="394" y2="228" stroke="#f43f5e" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: MDMP Magic Bytes Artifact */}
        <g transform="translate(398, 102)">
          <g className="ls3-mid">
            <rect x="0" y="0" width="388" height="368" rx="16" fill="url(#ls3-slate)" stroke="#f59e0b" strokeWidth="2.4" />
            <rect x="16" y="12" width="356" height="34" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
            <text x="194" y="34" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
              STAGED NEGATIVE · DEBUG.DMP
            </text>

            <g transform="translate(24, 68)">
              <g className="ls3-mdmp">
                <rect x="0" y="0" width="340" height="136" rx="10" fill="#450a0a" stroke="#fb7185" strokeWidth="2.2" />
                <text x="170" y="34" textAnchor="middle" fill="#fef08a" fontSize="14" fontWeight="800" fontFamily={FONT}>
                  4D 44 4D 50 93 A7 00 00
                </text>
                <text x="170" y="64" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700" fontFamily={FONT}>
                  ASCII Magic: &quot;MDMP&quot; · Size: 48.2 MB
                </text>
                <text x="170" y="92" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily={FONT}>
                  Extension spoofing (.log / .png) never hides
                </text>
                <text x="170" y="114" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
                  the immutable 4-byte MDMP file signature!
                </text>
              </g>
            </g>

            <rect x="24" y="224" width="340" height="124" rx="10" fill="#090f1a" stroke="#475569" />
            <text x="194" y="254" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700" fontFamily={FONT}>
              TIMELINE CORRELATION
            </text>
            <text x="194" y="282" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily={FONT}>
              EID 10 (OpenProcess) + EID 11 (FileCreate)
            </text>
            <text x="194" y="308" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              Occur within &lt; 350 ms inside same rundll32 PID
            </text>
          </g>
        </g>

        {/* Connector 2 */}
        <line x1="788" y1="228" x2="852" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="ls3-w2" x1="790" y1="228" x2="850" y2="228" stroke="#38bdf8" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Offline Pypykatz Parsing */}
        <g transform="translate(854, 102)">
          <g className="ls3-right">
            <rect x="0" y="0" width="308" height="368" rx="16" fill="url(#ls3-slate)" stroke="#38bdf8" strokeWidth="2.4" />
            <rect x="16" y="12" width="276" height="34" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="154" y="34" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700" fontFamily={FONT}>
              OFFLINE CREDENTIAL PARSE
            </text>

            <rect x="24" y="68" width="260" height="148" rx="10" fill="#090f1a" stroke="#f43f5e" strokeWidth="2" />
            <text x="154" y="96" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700" fontFamily={FONT}>
              PYPYKATZ LSA MINIDUMP
            </text>
            <text x="154" y="128" textAnchor="middle" fill="#fef08a" fontSize="10.2" fontFamily={FONT}>
              User: CORP\da-svc-backup
            </text>
            <text x="154" y="156" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontFamily={FONT}>
              NT: 8846F7EAEE8FB117AD06...
            </text>
            <text x="154" y="184" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontFamily={FONT}>
              Ready for Pass-the-Hash lateral move
            </text>

            <rect x="24" y="236" width="260" height="114" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
            <text x="154" y="264" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              IR CONTAINMENT ACTION
            </text>
            <text x="154" y="290" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily={FONT}>
              Reset all logged-in NTLM accounts
            </text>
            <text x="154" y="314" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              Revoke Kerberos TGTs + isolate host
            </text>
          </g>
        </g>

        {/* Bottom Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="ls3-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              MDMP FILE
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              SYSMON EID 11
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              FORENSIC ARTIFACT: rundll32.exe writing a &gt;10 MB file with 4D 44 4D 50 header confirms LSASS dump
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Even if the attacker deletes debug.dmp immediately, Sysmon EID 11 + USN Journal preserve the creation proof
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
