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
    title: 'SolarWinds signing press stamps trojanized BusinessLayer.dll with a genuine Authenticode cert',
    story: 'The towering golden wax-seal press drops with a heavy thud, embossing the genuine royal crest straight onto the tampered crate.',
    technical: 'Release automation signs SolarWinds.Orion.Core.BusinessLayer.dll with valid SolarWinds Worldwide, LLC X.509 certificate.',
  },
  {
    id: 1,
    tag: '02',
    title: 'X-Ray inspection shows valid Authenticode outside while OrionImprovementBusinessLayer hides inside',
    story: 'Sliding the walnut crate open exposes the glowing crimson clockwork gear resting silently beneath the authentic golden wax seal.',
    technical: 'SHA256=32519b85c0b422e4656de6e6c41878e9... validates SignatureStatus=Valid while carrying malicious .NET MSIL.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Official update CDN ships the signed DLL into ~18,000 networks running as SYSTEM',
    story: 'City gatekeepers wave the royal-sealed shipments straight into core server halls across eighteen thousand treasuries.',
    technical: 'On ORION-MON-01, SolarWinds.BusinessLayerHost.exe (PID 4120 SYSTEM) loads the signed DLL past AV/EDR trust exclusions.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Pair Sysmon EID 7 SHA-256 hash checks with YARA MSIL namespace scanning & VLAN isolation',
    story: 'Never judge a shipment solely by its wax crest—verify its exact blueprint hash and inspect the gears inside.',
    technical: 'YARA rule APT29_SUNBURST_Orion_BusinessLayer_Backdoor flags OrionImprovementBusinessLayer & avsvmcloud.com inside signed DLLs.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'WAX PRESS', transform: 'scale(1.22) translate(100px, 15px)' },
  { id: '18K FLEETS', transform: 'scale(1.24) translate(-115px, 10px)' },
  { id: 'YARA EID 7', transform: 'scale(1.22) translate(-30px, -115px)' },
];

export function SunburstStep2SignClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.sunb2-ram'), { y: -38 });
    tl.set(q('.sunb2-wax-crest'), { scale: 0.2, opacity: 0, transformOrigin: '50% 50%' });
    tl.set(q('.sunb2-xray-shutter'), { x: 0 });
    tl.set(q('.sunb2-msil-gear'), { rotation: 0, transformOrigin: '50% 50%' });
    tl.set(q('.sunb2-fan-line'), { strokeDasharray: 200, strokeDashoffset: 200 });
    tl.set(q('.sunb2-fleet-card'), { opacity: 0.22, x: 14 });
    tl.set(q('.sunb2-bar'), { opacity: 0.25, y: 12 });

    // Beat 0: Royal Wax-Seal Press drops & embosses valid SolarWinds Authenticode seal
    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.sunb2-ram'), { y: 0, duration: 0.52, ease: 'power3.in' }, 'b0');
    tl.to(q('.sunb2-wax-crest'), { scale: 1, opacity: 1, duration: clipPace.teach * 0.7, ease: 'back.out(1.7)' }, 'b0+=0.42');
    tl.to(q('.sunb2-ram'), { y: -26, duration: 0.42, ease: 'power2.out' }, 'b0+=0.7');
    tl.to({}, { duration: clipPace.hold });

    // Beat 1: X-Ray cutaway shutter slides open revealing crimson MSIL gear under valid gold seal
    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.sunb2-xray-shutter'), { x: 248, duration: clipPace.teach * 0.8, ease: 'power2.inOut' }, 'b1');
    tl.to(q('.sunb2-msil-gear'), { rotation: 270, duration: clipPace.teach * 1.4, ease: 'none' }, 'b1+=0.15');
    tl.to({}, { duration: clipPace.hold });

    // Beat 2: Fan-out to ~18,000 Enterprise & Gov Networks + ORION-MON-01 PID 4120 SYSTEM
    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.sunb2-fan-line'), { strokeDashoffset: 0, stagger: 0.12, duration: 0.65, ease: 'none' }, 'b2');
    tl.to(q('.sunb2-fleet-card'), { opacity: 1, x: 0, stagger: 0.16, duration: 0.55, ease: 'power2.out' }, 'b2+=0.2');
    tl.to({}, { duration: clipPace.hold });

    // Beat 3: Sysmon EID 7 + YARA defense strip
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
        aria-label="SolarWinds Worldwide LLC Authenticode signing press stamping trojanized BusinessLayer.dll and fanning out to 18000 networks including ORION-MON-01 PID 4120 SYSTEM"
      >
        <defs>
          <linearGradient id="sunb2-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#09101d" />
          </linearGradient>
          <linearGradient id="sunb2-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#854d0e" />
          </linearGradient>
          <clipPath id="sunb2-xray-clip">
            <rect x="64" y="222" width="548" height="236" rx="10" />
          </clipPath>
        </defs>

        <FilmBackdrop prefix="sunb2" />

        {/* Header */}
        <text x="32" y="34" fill="#94a3b8" fontSize="12.5" fontWeight="700" fontFamily={FONT} letterSpacing="0.1em">
          ROYAL WAX-SEAL AUTHENTICODE SIGNING · X-RAY DLL CUTAWAY &amp; 18,000-NETWORK FAN-OUT
        </text>
        <text x="1168" y="34" textAnchor="end" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
          SYSMON EID 7 · SIGNATURESTATUS=VALID
        </text>

        {/* LEFT-CENTER HERO TOWER: VERTICAL SIGNING PRESS + X-RAY CUTAWAY DLL (x=32..646, y=64..486) */}
        <rect x="32" y="64" width="612" height="422" rx="16" fill="url(#sunb2-slate)" stroke="#eab308" strokeWidth="2.4" />
        <rect x="48" y="76" width="580" height="32" rx="6" fill="#422006" stroke="#eab308" strokeWidth="1.2" />
        <text x="338" y="97" textAnchor="middle" fill="#fef08a" fontSize="12" fontWeight="700" fontFamily={FONT}>
          AUTOMATED RELEASE SIGNING · SOLARWINDS WORLDWIDE, LLC X.509 CERT
        </text>

        {/* Top Hydraulic Press Ram descending onto the DLL */}
        <rect x="64" y="120" width="548" height="88" rx="10" fill="#090f1a" stroke="#854d0e" strokeWidth="1.6" />
        <g transform="translate(218, 128)">
          <g className="sunb2-ram">
            <rect x="86" y="0" width="68" height="26" rx="4" fill="#64748b" />
            <rect x="18" y="24" width="204" height="30" rx="6" fill="url(#sunb2-gold)" stroke="#fef9c3" strokeWidth="1.8" />
            <text x="120" y="43" textAnchor="middle" fill="#1c1917" fontSize="10.8" fontWeight="800" fontFamily={FONT}>
              AUTHENTICODE SIGNING RAM
            </text>
          </g>
        </g>

        {/* Cutaway DLL Chamber (Exterior Valid Gold Seal + Exposed Interior Crimson MSIL Backdoor) */}
        <rect x="64" y="222" width="548" height="246" rx="12" fill="#080e1a" stroke="#f59e0b" strokeWidth="2" />

        {/* Left Side Inside Cutaway: Genuine Gold Wax Seal + SHA-256 Header */}
        <rect x="80" y="238" width="232" height="214" rx="10" fill="#111827" stroke="#eab308" strokeWidth="1.6" />
        <g transform="translate(196, 304)">
          <g className="sunb2-wax-crest">
            <circle cx="0" cy="0" r="49" fill="url(#sunb2-gold)" stroke="#fef9c3" strokeWidth="2.4" />
            <circle cx="0" cy="0" r="39" fill="#1c1917" stroke="#eab308" strokeWidth="1.4" />
            <text x="0" y="-4" textAnchor="middle" fill="#fef08a" fontSize="10.4" fontWeight="800" fontFamily={FONT}>
              VALID SEAL
            </text>
            <text x="0" y="13" textAnchor="middle" fill="#86efac" fontSize="8.4" fontWeight="700" fontFamily={FONT}>
              SolarWinds LLC
            </text>
          </g>
        </g>
        <text x="196" y="376" textAnchor="middle" fill="#fef08a" fontSize="10.4" fontWeight="700" fontFamily={FONT}>
          Signed=true · Valid
        </text>
        <text x="196" y="398" textAnchor="middle" fill="#cbd5e1" fontSize="9.4" fontFamily={FONT}>
          SHA256: 32519b85c0b422e4
        </text>
        <text x="196" y="418" textAnchor="middle" fill="#94a3b8" fontSize="9.2" fontFamily={FONT}>
          656de6e6c41878e95fd95026...
        </text>
        <text x="196" y="438" textAnchor="middle" fill="#86efac" fontSize="9.4" fontWeight="700" fontFamily={FONT}>
          Trusted by AV/EDR allowlists
        </text>

        {/* Right Side Inside Cutaway: Hidden Crimson MSIL Backdoor Chamber */}
        <rect x="328" y="238" width="268" height="214" rx="10" fill="#1b0710" stroke="#f43f5e" strokeWidth="2" />
        <text x="462" y="264" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="800" fontFamily={FONT}>
          HIDDEN .NET MSIL CHAMBER
        </text>
        <g transform="translate(462, 326)">
          <g className="sunb2-msil-gear">
            <circle cx="0" cy="0" r="34" fill="none" stroke="#f43f5e" strokeWidth="7" strokeDasharray="10 5" />
            <circle cx="0" cy="0" r="20" fill="#450a0a" stroke="#fb7185" strokeWidth="2" />
            <circle cx="0" cy="0" r="7" fill="#fde68a" />
          </g>
        </g>
        <text x="462" y="390" textAnchor="middle" fill="#fef08a" fontSize="10.2" fontWeight="800" fontFamily={FONT}>
          OrionImprovementBusinessLayer
        </text>
        <text x="462" y="412" textAnchor="middle" fill="#fda4af" fontSize="9.6" fontFamily={FONT}>
          Loaded into CLR alongside Orion polling
        </text>
        <text x="462" y="434" textAnchor="middle" fill="#cbd5e1" fontSize="9.4" fontFamily={FONT}>
          Zero unsigned executable ever dropped
        </text>

        {/* Sliding Walnut/Steel Outer Shell Curtain revealing the MSIL chamber */}
        <g clipPath="url(#sunb2-xray-clip)">
          <g transform="translate(328, 238)">
            <g className="sunb2-xray-shutter">
              <rect x="0" y="0" width="268" height="214" rx="10" fill="#3b2618" stroke="#ca8a04" strokeWidth="2.2" />
              <line x1="0" y1="54" x2="268" y2="54" stroke="#24150c" strokeWidth="2" />
              <line x1="0" y1="108" x2="268" y2="108" stroke="#24150c" strokeWidth="2" />
              <line x1="0" y1="162" x2="268" y2="162" stroke="#24150c" strokeWidth="2" />
              <text x="134" y="96" textAnchor="middle" fill="#fef3c7" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
                SEALED ORION CRATE LID
              </text>
              <text x="134" y="124" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
                Looks 100% authentic outside
              </text>
            </g>
          </g>
        </g>

        {/* FAN-OUT DISTRIBUTION ARROWS (x=648..756) */}
        <path d="M 646 210 C 696 210, 704 142, 756 142" fill="none" stroke="#334155" strokeWidth="7" />
        <path className="sunb2-fan-line" d="M 646 210 C 696 210, 704 142, 756 142" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeDasharray="8 6" />

        <path d="M 646 278 L 756 278" fill="none" stroke="#334155" strokeWidth="7" />
        <path className="sunb2-fan-line" d="M 646 278 L 756 278" fill="none" stroke="#f59e0b" strokeWidth="3.5" strokeDasharray="8 6" />

        <path d="M 646 346 C 696 346, 704 416, 756 416" fill="none" stroke="#334155" strokeWidth="7" />
        <path className="sunb2-fan-line" d="M 646 346 C 696 346, 704 416, 756 416" fill="none" stroke="#f43f5e" strokeWidth="3.5" strokeDasharray="8 6" />

        {/* RIGHT FAN-OUT STACK: ~18,000 FLEETS + ORION-MON-01 SYSTEM LOAD (x=758..1168) */}
        <g transform="translate(758, 72)">
          <g className="sunb2-fleet-card">
            <rect x="0" y="0" width="410" height="122" rx="14" fill="url(#sunb2-slate)" stroke="#38bdf8" strokeWidth="2.2" />
            <rect x="14" y="12" width="382" height="28" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="205" y="31" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              OFFICIAL VENDOR UPDATE CDN · ~18,000 FLEETS
            </text>
            <text x="205" y="68" textAnchor="middle" fill="#f8fafc" fontSize="11.2" fontWeight="700" fontFamily={FONT}>
              Fortune 500, Enterprise &amp; Gov Monitoring Servers
            </text>
            <text x="205" y="96" textAnchor="middle" fill="#94a3b8" fontSize="10.2" fontFamily={FONT}>
              City gatekeepers wave genuine signed hotfixes straight in
            </text>
          </g>
        </g>

        <g transform="translate(758, 214)">
          <g className="sunb2-fleet-card">
            <rect x="0" y="0" width="410" height="128" rx="14" fill="url(#sunb2-slate)" stroke="#f59e0b" strokeWidth="2.2" />
            <rect x="14" y="12" width="382" height="28" rx="6" fill="#422006" stroke="#f59e0b" strokeWidth="1.2" />
            <text x="205" y="31" textAnchor="middle" fill="#fde68a" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              ORION-MON-01.CORP.LOCAL · SYSMON EID 7
            </text>
            <text x="205" y="66" textAnchor="middle" fill="#fef08a" fontSize="11" fontWeight="800" fontFamily={FONT}>
              SolarWinds.BusinessLayerHost.exe (PID 4120)
            </text>
            <text x="205" y="90" textAnchor="middle" fill="#86efac" fontSize="10.2" fontFamily={FONT}>
              Privilege: NT AUTHORITY\SYSTEM · AD Domain Joined
            </text>
            <text x="205" y="112" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
              ImageLoaded: SolarWinds.Orion.Core.BusinessLayer.dll
            </text>
          </g>
        </g>

        <g transform="translate(758, 360)">
          <g className="sunb2-fleet-card">
            <rect x="0" y="0" width="410" height="124" rx="14" fill="#180710" stroke="#f43f5e" strokeWidth="2.2" />
            <rect x="14" y="12" width="382" height="28" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
            <text x="205" y="31" textAnchor="middle" fill="#fda4af" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              WHY DEFAULT SECURITY TRUST CONTROLS MISS IT
            </text>
            <text x="205" y="66" textAnchor="middle" fill="#f8fafc" fontSize="10.6" fontFamily={FONT}>
              Signed vendor directories often excluded by AV/EDR
            </text>
            <text x="205" y="92" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
              Valid Authenticode proves signer origin, NOT clean code
            </text>
          </g>
        </g>

        {/* BOTTOM YARA + SYSMON EID 7 TELEMETRY BAR (y=506..604) */}
        <g transform="translate(32, 506)">
          <g className="sunb2-bar">
            <rect x="0" y="0" width="1136" height="96" rx="12" fill="#0f172a" stroke="#10b981" strokeWidth="2.4" />
            <rect x="18" y="18" width="176" height="60" rx="8" fill="#052e16" stroke="#34d399" strokeWidth="1.6" />
            <text x="106" y="43" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="800" fontFamily={FONT}>
              YARA + EID 7
            </text>
            <text x="106" y="64" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
              T1553.002
            </text>
            <text x="216" y="42" fill="#f8fafc" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              YARA: rule APT29_SUNBURST_Orion_BusinessLayer_Backdoor ($ns=&quot;OrionImprovementBusinessLayer&quot;)
            </text>
            <text x="216" y="69" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              CONTAINMENT: Correlate Sysmon EID 7 SHA-256 hashes against advisories &amp; isolate Orion into zero-internet VLANs
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
