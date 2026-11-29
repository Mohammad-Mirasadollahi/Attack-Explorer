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
    title: 'Contractor USB drive crosses the physical air-gap boundary into ENG-WS01 (Field PG)',
    story: 'No outside cable reaches the room, so a contractor thumb drive walks past the heavy steel air-gap door and seats into the engineering console.',
    technical: 'Removable USB drive mounts as E:\\ on air-gapped SIMATIC STEP 7 workstation ENG-WS01 (192.168.50.14).',
  },
  {
    id: 1,
    tag: '02',
    title: 'Windows Explorer parses crafted .LNK shortcut icon (CVE-2010-2568) and auto-loads ~WTR4141.tmp',
    story: 'The instant the drive window opens, a hidden shortcut trigger fires automatically without a single mouse click.',
    technical: 'explorer.exe invokes LoadLibraryW on E:\\~WTR4141.tmp via Control Panel CPL icon parsing zero-day CVE-2010-2568.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Dropper writes mrxnet.sys and mrxcls.sys signed with stolen Realtek Semiconductor certificate',
    story: 'Two gleaming forged brass badges bearing a trusted hardware stamp bolt directly onto the station security arch.',
    technical: 'Sysmon EID 11 + EID 6 record driver drops in C:\\Windows\\System32\\drivers\\ passing kernel signature verification.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Filesystem filter driver mrxnet.sys cloaks ~WTR*.tmp and .LNK files from subsequent USB inspection',
    story: 'With the forged badges bolted in place, the stowaway packages vanish from the station inspection window.',
    technical: 'IRP_MJ_DIRECTORY_CONTROL hooks hide dropped dropper files while Sysmon EID 6 + revoked Realtek cert thumbprint expose persistence.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'AIR-GAP USB', transform: 'scale(1.24) translate(110px, -12px)' },
  { id: 'LNK PARSE', transform: 'scale(1.24) translate(0px, -12px)' },
  { id: 'DRIVER CLOAK', transform: 'scale(1.24) translate(-110px, -12px)' },
];

export function StuxnetStep1UsbLnkClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.stx1-usb'), { x: -72, opacity: 0.35 });
    tl.set(q('.stx1-arrow1'), { strokeDasharray: 160, strokeDashoffset: 160 });
    tl.set(q('.stx1-lnk-pop'), { scale: 0.78, opacity: 0, transformOrigin: '165px 86px' });
    tl.set(q('.stx1-arrow2'), { strokeDasharray: 160, strokeDashoffset: 160 });
    tl.set(q('.stx1-badge'), { y: -28, opacity: 0.15 });
    tl.set(q('.stx1-cloak-bar'), { opacity: 0.25, y: 8 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.stx1-usb'), { x: 0, opacity: 1, duration: clipPace.travel, ease: 'power2.out' }, 'b0');

    tl.addLabel('b1', `+=${clipPace.hold}`).call(() => setBeat(1), [], 'b1');
    tl.to(q('.stx1-arrow1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b1');
    tl.to(q('.stx1-lnk-pop'), { scale: 1, opacity: 1, duration: 0.85, ease: 'back.out(1.6)' }, 'b1+=0.25');

    tl.addLabel('b2', `+=${clipPace.hold}`).call(() => setBeat(2), [], 'b2');
    tl.to(q('.stx1-arrow2'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b2');
    tl.to(q('.stx1-badge'), { y: 0, opacity: 1, stagger: 0.22, duration: clipPace.teach * 0.65, ease: 'power2.out' }, 'b2+=0.2');

    tl.addLabel('b3', `+=${clipPace.hold}`).call(() => setBeat(3), [], 'b3');
    tl.to(q('.stx1-cloak-bar'), { opacity: 1, y: 0, duration: 0.85, ease: 'power2.out' }, 'b3');

    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-stuxnet-step1"
      stageLabel="STEP 01 · AIR-GAP USB ENTRY & REALTEK-SIGNED CLOAKING"
      mitreId="T1091"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="w-full h-full select-none" aria-label="Step 1 Stuxnet USB air-gap entry and signed driver blueprint">
        <FilmBackdrop prefix="stx1" />

        {/* TOP TELEMETRY BANNER */}
        <g transform="translate(28, 20)">
          <rect width="1144" height="44" rx="8" fill="#0d182b" stroke="#92400e" strokeWidth="1.5" />
          <rect x="0" y="0" width="8" height="44" rx="4" fill="#f59e0b" />
          <text x="22" y="27" fill="#f8fafc" fontFamily={FONT} fontSize="13.5" fontWeight="700">
            ZONE: AIR-GAPPED OT CELL  ·  HOST: ENG-WS01 (SIMATIC FIELD PG)
          </text>
          <text x="1124" y="27" textAnchor="end" fill="#fcd34d" fontFamily={FONT} fontSize="12.5" fontWeight="700">
            CVE-2010-2568 · SYSMON EID 6 / 11
          </text>
        </g>

        {/* COLUMN 1: AIR-GAP WALL + CONTRACTOR USB */}
        <g transform="translate(36, 92)">
          <rect width="318" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#fbbf24" fontFamily={FONT} fontSize="12.5" fontWeight="800">
            01 · AIR-GAP BOUNDARY
          </text>
          <line x1="18" y1="42" x2="300" y2="42" stroke="#1e293b" strokeWidth="1" />

          {/* Steel Air-Gap Wall */}
          <rect x="22" y="64" width="274" height="68" rx="8" fill="#172033" stroke="#f59e0b" strokeDasharray="6 4" strokeWidth="1.5" />
          <text x="159" y="92" textAnchor="middle" fill="#fde68a" fontFamily={FONT} fontSize="12.5" fontWeight="700">
            NO INTERNET / NO IT ROUTE
          </text>
          <text x="159" y="114" textAnchor="middle" fill="#94a3b8" fontFamily={FONT} fontSize="11">
            Physical USB sneaker-net only
          </text>

          {/* Animated USB Thumb Drive */}
          <g transform="translate(32, 168)">
            <g className="stx1-usb">
              <rect x="0" y="14" width="166" height="62" rx="10" fill="#b45309" stroke="#fbbf24" strokeWidth="2" />
              <rect x="166" y="27" width="44" height="36" rx="4" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />
              <rect x="176" y="36" width="10" height="7" fill="#334155" />
              <rect x="176" y="48" width="10" height="7" fill="#334155" />
              <circle cx="24" cy="45" r="6" fill="#fb7185" />
              <text x="90" y="42" textAnchor="middle" fill="#fffbeb" fontFamily={FONT} fontSize="12" fontWeight="800">
                USB VOLUME E:\
              </text>
              <text x="90" y="60" textAnchor="middle" fill="#fde68a" fontFamily={FONT} fontSize="10.5">
                Copy of Shortcut.lnk
              </text>
            </g>
          </g>

          <rect x="22" y="294" width="274" height="106" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1" />
          <text x="34" y="320" fill="#38bdf8" fontFamily={FONT} fontSize="11.5" fontWeight="700">
            PAYLOAD ARTIFACTS ON E:\
          </text>
          <text x="34" y="344" fill="#e2e8f0" fontFamily={FONT} fontSize="11">
            • Copy of Shortcut to.lnk (4,171 B)
          </text>
          <text x="34" y="366" fill="#e2e8f0" fontFamily={FONT} fontSize="11">
            • ~WTR4141.tmp (Loader DLL)
          </text>
          <text x="34" y="388" fill="#e2e8f0" fontFamily={FONT} fontSize="11">
            • ~WTR4132.tmp (Main Encrypted DLL)
          </text>
        </g>

        {/* ARROW 1 -> 2 */}
        <path className="stx1-arrow1" d="M 358 296 L 418 296" stroke="#f59e0b" strokeWidth="3.5" fill="none" strokeLinecap="round" />

        {/* COLUMN 2: EXPLORER.EXE .LNK PARSE */}
        <g transform="translate(422, 92)">
          <rect width="346" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#fb7185" fontFamily={FONT} fontSize="12.5" fontWeight="800">
            02 · CVE-2010-2568 .LNK PARSE
          </text>
          <line x1="18" y1="42" x2="328" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(18, 66)">
            <g className="stx1-lnk-pop">
              <rect width="310" height="172" rx="10" fill="#1e1222" stroke="#e11d48" strokeWidth="2" />
              <text x="16" y="28" fill="#fda4af" fontFamily={FONT} fontSize="12.5" fontWeight="800">
                explorer.exe (NO CLICK REQUIRED)
              </text>
              <text x="16" y="54" fill="#f8fafc" fontFamily={FONT} fontSize="11.5">
                1. Renders folder icon for .LNK file
              </text>
              <text x="16" y="78" fill="#f8fafc" fontFamily={FONT} fontSize="11.5">
                2. Follows Control Panel CPL reference
              </text>
              <text x="16" y="102" fill="#fbbf24" fontFamily={FONT} fontSize="11.5" fontWeight="700">
                3. LoadLibraryW(&quot;E:\~WTR4141.tmp&quot;)
              </text>
              <text x="16" y="128" fill="#cbd5e1" fontFamily={FONT} fontSize="11">
                4. Decrypts ~WTR4132.tmp in RAM
              </text>
              <text x="16" y="152" fill="#38bdf8" fontFamily={FONT} fontSize="11">
                5. Escalates to SYSTEM via LPE
              </text>
            </g>
          </g>

          <rect x="18" y="264" width="310" height="136" rx="8" fill="#0f172a" stroke="#1e3a5f" strokeWidth="1.2" />
          <text x="32" y="290" fill="#7dd3fc" fontFamily={FONT} fontSize="11.5" fontWeight="800">
            HOST TELEMETRY SNAPSHOT
          </text>
          <text x="32" y="314" fill="#e2e8f0" fontFamily={FONT} fontSize="11">
            Process: C:\Windows\explorer.exe
          </text>
          <text x="32" y="336" fill="#e2e8f0" fontFamily={FONT} fontSize="11">
            Module:  E:\~WTR4141.tmp (Unsigned)
          </text>
          <text x="32" y="358" fill="#fbbf24" fontFamily={FONT} fontSize="11">
            Target:  S7tgtopx.exe (STEP 7 Host)
          </text>
          <text x="32" y="380" fill="#94a3b8" fontFamily={FONT} fontSize="10.5">
            Next: Install Realtek-signed rootkit
          </text>
        </g>

        {/* ARROW 2 -> 3 */}
        <path className="stx1-arrow2" d="M 772 296 L 830 296" stroke="#10b981" strokeWidth="3.5" fill="none" strokeLinecap="round" />

        {/* COLUMN 3: REALTEK-SIGNED KERNEL DRIVERS */}
        <g transform="translate(834, 92)">
          <rect width="330" height="422" rx="12" fill="#0c1525" stroke="#334155" strokeWidth="1.5" />
          <text x="18" y="30" fill="#34d399" fontFamily={FONT} fontSize="12.5" fontWeight="800">
            03 · REALTEK-SIGNED CLOAK
          </text>
          <line x1="18" y1="42" x2="312" y2="42" stroke="#1e293b" strokeWidth="1" />

          <g transform="translate(18, 64)">
            <g className="stx1-badge">
              <rect width="294" height="92" rx="9" fill="#17241e" stroke="#10b981" strokeWidth="1.8" />
              <text x="16" y="28" fill="#6ee7b7" fontFamily={FONT} fontSize="12.5" fontWeight="800">
                mrxnet.sys (FS Filter Driver)
              </text>
              <text x="16" y="52" fill="#e2e8f0" fontFamily={FONT} fontSize="11">
                Signer: Realtek Semiconductor Corp
              </text>
              <text x="16" y="74" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                Hides ~WTR*.tmp &amp; .LNK on USB
              </text>
            </g>
          </g>

          <g transform="translate(18, 174)">
            <g className="stx1-badge">
              <rect width="294" height="92" rx="9" fill="#17241e" stroke="#10b981" strokeWidth="1.8" />
              <text x="16" y="28" fill="#6ee7b7" fontFamily={FONT} fontSize="12.5" fontWeight="800">
                mrxcls.sys (Persistence Loader)
              </text>
              <text x="16" y="52" fill="#e2e8f0" fontFamily={FONT} fontSize="11">
                Signer: Stolen Realtek Valid Cert
              </text>
              <text x="16" y="74" fill="#fbbf24" fontFamily={FONT} fontSize="10.5">
                Boot-start injection into services
              </text>
            </g>
          </g>

          <g transform="translate(18, 286)">
            <g className="stx1-cloak-bar">
              <rect width="294" height="114" rx="8" fill="#1e1b2e" stroke="#a855f7" strokeWidth="1.5" />
              <text x="16" y="26" fill="#d8b4fe" fontFamily={FONT} fontSize="11.5" fontWeight="800">
                DETECTION · SYSMON EID 6 + 11
              </text>
              <text x="16" y="50" fill="#f8fafc" fontFamily={FONT} fontSize="11">
                • Flag mrxnet.sys / mrxcls.sys load
              </text>
              <text x="16" y="72" fill="#f8fafc" fontFamily={FONT} fontSize="11">
                • Match revoked Realtek cert hash
              </text>
              <text x="16" y="94" fill="#34d399" fontFamily={FONT} fontSize="11" fontWeight="700">
                • Enforce USB Media Allow-Listing
              </text>
            </g>
          </g>
        </g>

        {/* BOTTOM FOOTER BAR */}
        <g transform="translate(28, 540)">
          <rect width="1144" height="72" rx="10" fill="#0b1322" stroke="#1e293b" strokeWidth="1.5" />
          <text x="20" y="30" fill="#fbbf24" fontFamily={FONT} fontSize="12.5" fontWeight="800">
            GROUNDED FORENSIC TAKEAWAY · CISA ICSA-10-272-01 &amp; SYMANTEC DOSSIER
          </text>
          <text x="20" y="54" fill="#cbd5e1" fontFamily={FONT} fontSize="11.5">
            Air-gapped OT enclaves remain vulnerable to physical USB transit; stolen vendor signing keys defeat naive driver allow-lists.
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
