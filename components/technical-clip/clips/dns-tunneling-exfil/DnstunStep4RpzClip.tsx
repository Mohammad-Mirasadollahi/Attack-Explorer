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
    title: 'Perimeter firewall rules block direct outbound UDP/TCP 53 from all user workstations',
    story: 'Harbor customs shuts every private side-dock so every ship must pass through the central signal tower.',
    technical: 'Egress ACLs permit UDP/53 and DoH/DoT (853) exclusively from authorized internal recursive resolvers.',
  },
  {
    id: 1,
    tag: '02',
    title: 'A DNS Response Policy Zone (RPZ) sinkhole intercepts the rogue exfiltration parent domain',
    story: 'The signal master slides a brass customs gate over the smuggler lighthouse route, returning a dead channel.',
    technical: 'BIND/Infoblox RPZ rule *.c2-harbor-relay.tld CNAME . rewrites every tunnel query to NXDOMAIN or sinkhole.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Real-time Shannon entropy and subdomain-rate analytics quarantine the compromised host',
    story: 'The moment the alarm gate trips, harbor guards lock the pier and inspect the rogue clerk’s workstation.',
    technical: 'EDR isolates WORKSTATION-04 (PID 4912 terminated) while preserving RAM and Sysmon EID 22 artifacts.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Layered DNS egress control, RPZ sinkholing, and EID 22 monitoring collapse covert exfiltration',
    story: 'With side-docks sealed and the customs gate active, coded flags can never reach the offshore lighthouse.',
    technical: 'Combine egress UDP/53 restriction + RPZ sinkhole + Zeek entropy scoring for defense-in-depth containment.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'EGRESS ACL', transform: 'scale(1.24) translate(102px, -18px)' },
  { id: 'RPZ GATE', transform: 'scale(1.26) translate(-8px, -18px)' },
  { id: 'CONTAINED', transform: 'scale(1.24) translate(-96px, -20px)' },
];

export function DnstunStep4RpzClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.dt4-acl'), { y: -16, opacity: 0.35 });
    tl.set(q('.dt4-w1, .dt4-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.dt4-mid'), { opacity: 0.28 });
    tl.set(q('.dt4-gate'), { y: -36, opacity: 0 });
    tl.set(q('.dt4-right'), { opacity: 0.28 });
    tl.set(q('.dt4-badge'), { scale: 0.9, opacity: 0, transformOrigin: 'center center' });
    tl.set(q('.dt4-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.dt4-acl'), { y: 0, opacity: 1, duration: clipPace.travel, ease: 'power2.out' }, 'b0');
    tl.to(q('.dt4-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.dt4-mid'), { opacity: 1, duration: 0.4, ease: 'power2.out' }, 'b1');
    tl.to(q('.dt4-gate'), { y: 0, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.5)' }, 'b1+=0.14');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.dt4-w2'), { strokeDashoffset: 0, duration: 0.72, ease: 'none' }, 'b2');
    tl.to(q('.dt4-right'), { opacity: 1, duration: 0.4, ease: 'power2.out' }, 'b2+=0.18');
    tl.to(q('.dt4-badge'), { scale: 1, opacity: 1, stagger: 0.14, duration: clipPace.teach, ease: 'power2.out' }, 'b2+=0.26');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.dt4-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-dnstun-step4"
      stageLabel="STEP #4"
      mitreId="M1037"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="DNS RPZ sinkhole enforcement, perimeter UDP/53 egress blocking, and host containment"
      >
        <defs>
          <linearGradient id="dt4-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#09111f" />
          </linearGradient>
          <linearGradient id="dt4-emerald" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#15803d" />
            <stop offset="100%" stopColor="#14532d" />
          </linearGradient>
          <linearGradient id="dt4-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="100%" stopColor="#0c4a6e" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="dt4" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          CONTAINMENT &amp; HARDENING · DNS RPZ SINKHOLE &amp; EGRESS FILTERING
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          MITRE M1037 · NETWORK FILTERING
        </text>

        {/* Left Bay: Perimeter Egress ACL */}
        <rect x="38" y="96" width="292" height="378" rx="16" fill="url(#dt4-slate)" stroke="#38bdf8" strokeWidth="2.4" />
        <rect x="54" y="110" width="260" height="34" rx="6" fill="url(#dt4-sky)" stroke="#7dd3fc" strokeWidth="1.2" />
        <text x="184" y="132" textAnchor="middle" fill="#e0f2fe" fontSize="12" fontWeight="700" fontFamily={FONT}>
          PERIMETER FIREWALL ACL
        </text>

        <g transform="translate(58, 168)">
          <g className="dt4-acl">
            <rect x="0" y="0" width="252" height="142" rx="10" fill="#081421" stroke="#38bdf8" strokeWidth="2" />
            <text x="126" y="28" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="700" fontFamily={FONT}>
              ALLOW: 10.10.0.53 → ANY:53
            </text>
            <text x="126" y="56" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700" fontFamily={FONT}>
              DENY: LAN_USERS → ANY:53
            </text>
            <text x="126" y="84" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              DENY: LAN_USERS → ANY:853 (DoT)
            </text>
            <text x="126" y="112" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              Block public DoH endpoints at proxy
            </text>
          </g>
        </g>

        <rect x="58" y="330" width="252" height="122" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="1.6" />
        <text x="184" y="358" textAnchor="middle" fill="#7dd3fc" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
          NO BYPASS PATHS LEFT
        </text>
        <text x="184" y="384" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
          Implants cannot dial 8.8.8.8 directly
        </text>
        <text x="184" y="408" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
          100% of queries hit monitored RPZ
        </text>
        <text x="184" y="432" textAnchor="middle" fill="#86efac" fontSize="10" fontFamily={FONT}>
          Full visibility in Zeek &amp; SIEM
        </text>

        {/* Connector 1 */}
        <line x1="332" y1="228" x2="396" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="dt4-w1" x1="334" y1="228" x2="394" y2="228" stroke="#22c55e" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: DNS RPZ Sinkhole Gate */}
        <g transform="translate(398, 96)">
          <g className="dt4-mid">
            <rect x="0" y="0" width="388" height="378" rx="16" fill="url(#dt4-slate)" stroke="#22c55e" strokeWidth="2.4" />
            <rect x="16" y="14" width="356" height="34" rx="6" fill="url(#dt4-emerald)" stroke="#86efac" strokeWidth="1.2" />
            <text x="194" y="36" textAnchor="middle" fill="#dcfce7" fontSize="12" fontWeight="700" fontFamily={FONT}>
              DNS RPZ SINKHOLE · POLICY ZONE
            </text>

            <g transform="translate(22, 68)">
              <g className="dt4-gate">
                <rect x="0" y="0" width="344" height="190" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="2.4" />
                <text x="172" y="30" textAnchor="middle" fill="#86efac" fontSize="12" fontWeight="800" fontFamily={FONT}>
                  RPZ RULE MATCHED → DROP
                </text>
                <rect x="16" y="46" width="312" height="62" rx="6" fill="#09111f" stroke="#4ade80" strokeWidth="1.4" />
                <text x="172" y="72" textAnchor="middle" fill="#fde68a" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
                  *.c2-harbor-relay.tld  CNAME  .
                </text>
                <text x="172" y="94" textAnchor="middle" fill="#86efac" fontSize="10.2" fontFamily={FONT}>
                  Action: NXDOMAIN / Sinkhole 10.10.99.99
                </text>
                <text x="172" y="136" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontFamily={FONT}>
                  Upstream forwarding immediately severed
                </text>
                <text x="172" y="162" textAnchor="middle" fill="#bbf7d0" fontSize="10" fontFamily={FONT}>
                  Zero bytes reach 198.51.100.77
                </text>
              </g>
            </g>

            <rect x="22" y="278" width="344" height="82" rx="8" fill="#1e293b" stroke="#64748b" />
            <text x="194" y="306" textAnchor="middle" fill="#fde68a" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
              AUTOMATED ENTROPY GUARDRAIL
            </text>
            <text x="194" y="330" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              Rate-limits newly registered domains (&lt; 30 days)
            </text>
            <text x="194" y="348" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              Triggers instant SOAR containment ticket
            </text>
          </g>
        </g>

        {/* Connector 2 */}
        <line x1="788" y1="228" x2="852" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="dt4-w2" x1="790" y1="228" x2="850" y2="228" stroke="#22c55e" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Endpoint Containment & Evidence Preservation */}
        <g transform="translate(854, 96)">
          <g className="dt4-right">
            <rect x="0" y="0" width="308" height="378" rx="16" fill="url(#dt4-slate)" stroke="#22c55e" strokeWidth="2.4" />
            <rect x="16" y="14" width="276" height="34" rx="6" fill="url(#dt4-emerald)" stroke="#86efac" strokeWidth="1.2" />
            <text x="154" y="36" textAnchor="middle" fill="#dcfce7" fontSize="12" fontWeight="700" fontFamily={FONT}>
              ENDPOINT CONTAINMENT
            </text>

            <g transform="translate(20, 70)">
              <g className="dt4-badge">
                <rect x="0" y="0" width="268" height="82" rx="8" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
                <text x="134" y="28" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="700" fontFamily={FONT}>
                  HOST ISOLATED · WORKSTATION-04
                </text>
                <text x="134" y="50" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily={FONT}>
                  PID 4912 terminated; C2 loop broken
                </text>
                <text x="134" y="68" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontFamily={FONT}>
                  Volatile memory &amp; PCAP preserved
                </text>
              </g>
            </g>

            <g transform="translate(20, 170)">
              <g className="dt4-badge">
                <rect x="0" y="0" width="268" height="82" rx="8" fill="#081421" stroke="#38bdf8" strokeWidth="1.8" />
                <text x="134" y="28" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700" fontFamily={FONT}>
                  FORENSIC SCOPE CONFIRMED
                </text>
                <text x="134" y="50" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily={FONT}>
                  Exact exfil byte count from DNS logs
                </text>
                <text x="134" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
                  Credentials rotated for svc_backup
                </text>
              </g>
            </g>

            <rect x="20" y="272" width="268" height="86" rx="10" fill="#1e293b" stroke="#818cf8" strokeWidth="1.6" />
            <text x="154" y="300" textAnchor="middle" fill="#c7d2fe" fontSize="11" fontWeight="700" fontFamily={FONT}>
              ZERO RE-INFECTION VERIFIED
            </text>
            <text x="154" y="324" textAnchor="middle" fill="#86efac" fontSize="10.2" fontFamily={FONT}>
              RPZ sinkhole stays active enterprise-wide
            </text>
            <text x="154" y="344" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
              0 residual hits over 24h watch window
            </text>
          </g>
        </g>

        {/* Bottom Hardening Bar */}
        <g transform="translate(88, 506)">
          <g className="dt4-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#052e16" stroke="#22c55e" strokeWidth="2.4" />
            <rect x="18" y="18" width="158" height="54" rx="8" fill="#14532d" stroke="#86efac" strokeWidth="1.6" />
            <text x="97" y="42" textAnchor="middle" fill="#dcfce7" fontSize="12" fontWeight="700" fontFamily={FONT}>
              RPZ CONTAINED
            </text>
            <text x="97" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              MITRE M1037
            </text>
            <text x="198" y="40" fill="#dcfce7" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              HARDENING STANDARD: Force all DNS through RPZ-protected resolvers and block direct UDP/53 + DoT
            </text>
            <text x="198" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Centralized recursive DNS with RPZ sinkholing stops covert exfiltration before data crosses the border
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
