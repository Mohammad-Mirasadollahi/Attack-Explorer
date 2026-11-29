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
    title: 'SUNBURST sleeps 12–14 days, verifies AD membership & hashes running processes with FNV-1a',
    story: 'Inside the quiet customer hall, the clock refuses to tick for two full weeks behind frosted glass while checking for watchmen.',
    technical: 'Randomized 12–14d dormancy evades sandboxes; FNV-1a hash check skips hosts running blocklisted EDR/forensic tools.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Victim AD domain is Base32-encoded into *.appsync-api.us-west-2.avsvmcloud.com DNS queries',
    story: 'Once the frosted shutter lifts, the rooftop radio spire whispers tiny scrambled callsigns disguised as cloud chatter.',
    technical: 'ORION-MON-01 (PID 4120) issues Sysmon EID 22 DNS query: 7sb13g8e5k2p9r4t.appsync-api.us-west-2.avsvmcloud.com.',
  },
  {
    id: 2,
    tag: '03',
    title: 'APT29 passively triages 18,000 victims and returns CNAME freescanonline.com only to priority targets',
    story: 'Ordinary treasuries receive silence so the clock stays asleep, while prized targets get a coded crimson green-light reply.',
    technical: 'Low-priority networks receive inert IPs; high-value targets receive QueryResults=type: 5 freescanonline.com Stage-2 C2.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Sysmon EID 22, Suricata SID 2031401 & DNS RPZ sinkholing break the DGA CNAME channel',
    story: 'Monitoring the mailroom ledger spots an internal clock tower whispering to a foreign dispatch spire and cuts the wire.',
    technical: 'Alert on *.avsvmcloud.com lookups (Suricata SID 2031401), sinkhole via DNS RPZ, and block management-server internet DNS.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: '14D GATE', transform: 'scale(1.24) translate(115px, 15px)' },
  { id: 'DGA ANATOMY', transform: 'scale(1.22) translate(-55px, 65px)' },
  { id: 'CNAME SPLIT', transform: 'scale(1.22) translate(-70px, -60px)' },
];

export function SunburstStep3DgaClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.sunb3-sand-top'), { scaleY: 1, transformOrigin: '50% 100%' });
    tl.set(q('.sunb3-sand-bot'), { scaleY: 0.15, transformOrigin: '50% 100%' });
    tl.set(q('.sunb3-fnv-check'), { opacity: 0.25 });
    tl.set(q('.sunb3-anatomy-seg'), { opacity: 0.2, y: -10 });
    tl.set(q('.sunb3-wire-dormant, .sunb3-wire-cname'), { strokeDasharray: 260, strokeDashoffset: 260 });
    tl.set(q('.sunb3-branch-inert, .sunb3-branch-priority'), { opacity: 0.22, scale: 0.95, transformOrigin: '50% 50%' });
    tl.set(q('.sunb3-bar'), { opacity: 0.25, y: 12 });

    // Beat 0: 12-14 Day Sand Timer completes & FNV-1a Watchman check passes
    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.sunb3-sand-top'), { scaleY: 0.08, duration: clipPace.travel, ease: 'power1.inOut' }, 'b0');
    tl.to(q('.sunb3-sand-bot'), { scaleY: 1, duration: clipPace.travel, ease: 'power1.inOut' }, 'b0');
    tl.to(q('.sunb3-fnv-check'), { opacity: 1, duration: 0.5 }, 'b0+=0.55');
    tl.to({}, { duration: clipPace.hold });

    // Beat 1: Dissected Base32 DGA DNS query lights up segment by segment
    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.sunb3-anatomy-seg'), { opacity: 1, y: 0, stagger: 0.2, duration: clipPace.teach * 0.55, ease: 'back.out(1.4)' }, 'b1');
    tl.to({}, { duration: clipPace.hold });

    // Beat 2: Selective Triage Y-Split — inert IP vs Priority CNAME freescanonline.com
    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.sunb3-wire-dormant'), { strokeDashoffset: 0, duration: 0.65, ease: 'none' }, 'b2');
    tl.to(q('.sunb3-branch-inert'), { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' }, 'b2+=0.2');
    tl.to(q('.sunb3-wire-cname'), { strokeDashoffset: 0, duration: 0.7, ease: 'none' }, 'b2+=0.35');
    tl.to(q('.sunb3-branch-priority'), { opacity: 1, scale: 1, duration: clipPace.teach * 0.75, ease: 'back.out(1.5)' }, 'b2+=0.5');
    tl.to({}, { duration: clipPace.hold });

    // Beat 3: Sysmon EID 22 + Suricata SID 2031401 + DNS RPZ bar
    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.sunb3-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-sunburst-step3"
      stageLabel="STEP #3"
      mitreId="T1568.002"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="SUNBURST 12 to 14 day dormancy, FNV-1a EDR blocklist check, Base32 DGA DNS anatomy to avsvmcloud.com, and selective CNAME freescanonline.com activation"
      >
        <defs>
          <linearGradient id="sunb3-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#09101d" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="sunb3" />

        {/* Header */}
        <text x="32" y="34" fill="#94a3b8" fontSize="12.5" fontWeight="700" fontFamily={FONT} letterSpacing="0.1em">
          ORION-MON-01 (PID 4120) · 14-DAY DORMANCY, BASE32 DGA ANATOMY &amp; SELECTIVE CNAME TRIAGE
        </text>
        <text x="1168" y="34" textAnchor="end" fill="#38bdf8" fontSize="12" fontWeight="700" fontFamily={FONT}>
          UDP/53 · SYSMON EID 22 · SID 2031401
        </text>

        {/* LEFT VERTICAL GATE: 14-DAY SAND TIMER + FNV-1A BLOCKLIST (x=32..308, y=64..486) */}
        <rect x="32" y="64" width="276" height="422" rx="16" fill="url(#sunb3-slate)" stroke="#f59e0b" strokeWidth="2.4" />
        <rect x="46" y="76" width="248" height="30" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
        <text x="170" y="96" textAnchor="middle" fill="#fde68a" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          1. EVASION &amp; SLEEP GATE
        </text>

        {/* Sculpted SVG Brass Hourglass */}
        <rect x="52" y="118" width="236" height="176" rx="10" fill="#090f1a" stroke="#78350f" strokeWidth="1.6" />
        <text x="170" y="140" textAnchor="middle" fill="#fde68a" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
          12–14 DAY SLEEP TIMER
        </text>
        <g transform="translate(170, 212)">
          <rect x="-46" y="-56" width="92" height="8" rx="3" fill="#d97706" />
          <rect x="-46" y="48" width="92" height="8" rx="3" fill="#d97706" />
          <path d="M -36 -48 L 36 -48 L 6 0 L 36 48 L -36 48 L -6 0 Z" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.2" />
          <g className="sunb3-sand-top">
            <polygon points="-28,-42 28,-42 4,-4 -4,-4" fill="#f59e0b" />
          </g>
          <g className="sunb3-sand-bot">
            <polygon points="-28,44 28,44 6,6 -6,6" fill="#f59e0b" />
          </g>
        </g>
        <text x="170" y="284" textAnchor="middle" fill="#94a3b8" fontSize="9.6" fontFamily={FONT}>
          Defeats short-window sandboxes
        </text>

        {/* FNV-1a Watchman Checklist */}
        <g transform="translate(52, 308)">
          <g className="sunb3-fnv-check">
            <rect x="0" y="0" width="236" height="162" rx="10" fill="#0b1322" stroke="#38bdf8" strokeWidth="1.8" />
            <text x="118" y="26" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="800" fontFamily={FONT}>
              FNV-1a WATCHMAN GATE
            </text>
            <text x="18" y="54" fill="#86efac" fontSize="10" fontFamily={FONT}>
              [✓] AD Domain Joined Verified
            </text>
            <text x="18" y="80" fill="#86efac" fontSize="10" fontFamily={FONT}>
              [✓] FNV-1a Process Hash Scan
            </text>
            <text x="18" y="106" fill="#cbd5e1" fontSize="9.6" fontFamily={FONT}>
              Skips hosts with EDR/analyst tools
            </text>
            <rect x="16" y="120" width="204" height="30" rx="6" fill="#052e16" stroke="#22c55e" />
            <text x="118" y="139" textAnchor="middle" fill="#bbf7d0" fontSize="10" fontWeight="700" fontFamily={FONT}>
              SHUTTER OPEN → BEACON ARMED
            </text>
          </g>
        </g>

        {/* TOP-RIGHT DISSECTED BASE32 DNS QUERY ANATOMY (x=338..1168, y=64..224) */}
        <rect x="338" y="64" width="830" height="162" rx="16" fill="url(#sunb3-slate)" stroke="#38bdf8" strokeWidth="2.4" />
        <rect x="354" y="76" width="798" height="30" rx="6" fill="#082f49" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="753" y="96" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          2. SYSMON EID 22 QUERY ANATOMY · DISGUISED AS AWS APPSYNC TELEMETRY
        </text>

        {/* Segment 1: Custom Base32 Victim AD Domain */}
        <g transform="translate(358, 120)">
          <g className="sunb3-anatomy-seg">
            <rect x="0" y="0" width="268" height="90" rx="10" fill="#450a0a" stroke="#fb7185" strokeWidth="2" />
            <text x="134" y="28" textAnchor="middle" fill="#fef08a" fontSize="13.5" fontWeight="800" fontFamily={FONT}>
              7sb13g8e5k2p9r4t
            </text>
            <text x="134" y="52" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
              CUSTOM BASE32 VICTIM LABEL
            </text>
            <text x="134" y="74" textAnchor="middle" fill="#cbd5e1" fontSize="9.4" fontFamily={FONT}>
              Exfiltrates victim AD domain name
            </text>
          </g>
        </g>

        <text x="634" y="168" textAnchor="middle" fill="#f8fafc" fontSize="22" fontWeight="800" fontFamily={FONT}>.</text>

        {/* Segment 2: AppSync Region Decoy */}
        <g transform="translate(644, 120)">
          <g className="sunb3-anatomy-seg">
            <rect x="0" y="0" width="262" height="90" rx="10" fill="#0b1322" stroke="#38bdf8" strokeWidth="2" />
            <text x="131" y="28" textAnchor="middle" fill="#7dd3fc" fontSize="13" fontWeight="800" fontFamily={FONT}>
              appsync-api.us-west-2
            </text>
            <text x="131" y="52" textAnchor="middle" fill="#bae6fd" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
              CLOUD TELEMETRY CAMOUFLAGE
            </text>
            <text x="131" y="74" textAnchor="middle" fill="#94a3b8" fontSize="9.4" fontFamily={FONT}>
              Blends into corporate DNS logs
            </text>
          </g>
        </g>

        <text x="914" y="168" textAnchor="middle" fill="#f8fafc" fontSize="22" fontWeight="800" fontFamily={FONT}>.</text>

        {/* Segment 3: APT29 Authoritative DGA NS */}
        <g transform="translate(924, 120)">
          <g className="sunb3-anatomy-seg">
            <rect x="0" y="0" width="226" height="90" rx="10" fill="#422006" stroke="#f59e0b" strokeWidth="2" />
            <text x="113" y="28" textAnchor="middle" fill="#fde68a" fontSize="13.5" fontWeight="800" fontFamily={FONT}>
              avsvmcloud.com
            </text>
            <text x="113" y="52" textAnchor="middle" fill="#fef08a" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
              APT29 TRIAGE NAMESERVER
            </text>
            <text x="113" y="74" textAnchor="middle" fill="#cbd5e1" fontSize="9.4" fontFamily={FONT}>
              Passively sorts 18,000 hosts
            </text>
          </g>
        </g>

        {/* BOTTOM-RIGHT SELECTIVE TRIAGE Y-SPLIT (x=338..1168, y=246..486) */}
        <rect x="338" y="246" width="830" height="240" rx="16" fill="url(#sunb3-slate)" stroke="#f43f5e" strokeWidth="2.2" />
        <rect x="354" y="258" width="798" height="30" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
        <text x="753" y="278" textAnchor="middle" fill="#fda4af" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          3. SELECTIVE OPERATOR TRIAGE · INERT SLEEP VS. PRIORITY CNAME ACTIVATION
        </text>

        {/* Center Triage Router Hub */}
        <rect x="360" y="330" width="184" height="114" rx="12" fill="#0b1322" stroke="#f59e0b" strokeWidth="2" />
        <text x="452" y="362" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="800" fontFamily={FONT}>
          PASSIVE DNS TRIAGE
        </text>
        <text x="452" y="388" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
          Decodes AD domain
        </text>
        <text x="452" y="410" textAnchor="middle" fill="#94a3b8" fontSize="9.6" fontFamily={FONT}>
          from Base32 label
        </text>
        <text x="452" y="432" textAnchor="middle" fill="#7dd3fc" fontSize="9.4" fontFamily={FONT}>
          Picks high-value targets
        </text>

        {/* Y-Split Connectors */}
        <path d="M 546 364 C 606 364, 608 338, 668 338" fill="none" stroke="#334155" strokeWidth="6" />
        <path className="sunb3-wire-dormant" d="M 546 364 C 606 364, 608 338, 668 338" fill="none" stroke="#64748b" strokeWidth="3.5" strokeDasharray="8 6" />

        <path d="M 546 412 C 606 412, 608 432, 668 432" fill="none" stroke="#334155" strokeWidth="6" />
        <path className="sunb3-wire-cname" d="M 546 412 C 606 412, 608 432, 668 432" fill="none" stroke="#f43f5e" strokeWidth="4" strokeDasharray="8 6" />

        {/* Branch A: Ordinary Network -> Inert IP (Stay Silent Forever) */}
        <g transform="translate(670, 300)">
          <g className="sunb3-branch-inert">
            <rect x="0" y="0" width="478" height="76" rx="10" fill="#0f172a" stroke="#64748b" strokeWidth="1.8" />
            <text x="18" y="28" fill="#cbd5e1" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
              ORDINARY NETWORKS → INERT IP RESPONSE
            </text>
            <text x="18" y="54" fill="#94a3b8" fontSize="10.2" fontFamily={FONT}>
              SUNBURST stays permanently dormant · avoids noisy mass exposure
            </text>
          </g>
        </g>

        {/* Branch B: Priority Target -> CNAME freescanonline.com */}
        <g transform="translate(670, 390)">
          <g className="sunb3-branch-priority">
            <rect x="0" y="0" width="478" height="82" rx="10" fill="#450a0a" stroke="#fb7185" strokeWidth="2.2" />
            <text x="18" y="28" fill="#fef08a" fontSize="11.8" fontWeight="800" fontFamily={FONT}>
              PRIORITY TARGET → CNAME (type: 5) freescanonline.com
            </text>
            <text x="18" y="52" fill="#fda4af" fontSize="10.2" fontFamily={FONT}>
              Activates bespoke Stage-2 HTTPS C2 channel for hands-on tasking
            </text>
            <text x="18" y="70" fill="#cbd5e1" fontSize="9.6" fontFamily={FONT}>
              Deploys TEARDROP memory loader in next stage
            </text>
          </g>
        </g>

        {/* BOTTOM SURICATA + DNS RPZ TELEMETRY BAR (y=506..604) */}
        <g transform="translate(32, 506)">
          <g className="sunb3-bar">
            <rect x="0" y="0" width="1136" height="96" rx="12" fill="#0f172a" stroke="#10b981" strokeWidth="2.4" />
            <rect x="18" y="18" width="176" height="60" rx="8" fill="#052e16" stroke="#34d399" strokeWidth="1.6" />
            <text x="106" y="43" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="800" fontFamily={FONT}>
              SURICATA + RPZ
            </text>
            <text x="106" y="64" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
              SID 2031401
            </text>
            <text x="216" y="42" fill="#f8fafc" fontSize="13.2" fontWeight="700" fontFamily={FONT}>
              SURICATA: alert dns $HOME_NET any -&gt; any 53 (dns.query; content:&quot;avsvmcloud.com&quot;; sid:2031401;)
            </text>
            <text x="216" y="69" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              MITIGATION: Sinkhole *.avsvmcloud.com via DNS RPZ &amp; block outbound internet DNS from Orion monitoring servers
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
