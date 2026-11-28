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
    title: 'Upgrade all Log4j2 artifacts to version 2.17.1+ where message lookups are permanently removed',
    story: 'The mailroom installs a new sorting press that treats every return address strictly as dead ink.',
    technical: 'Log4j >= 2.17.1 disables message-pattern lookups by default and restricts JNDI to local java: protocol.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Audit nested fat JARs, WARs, and containers to purge every legacy JndiLookup.class',
    story: 'Inspectors check every side cabinet and nested shipping box so no forgotten old stamp remains inside.',
    technical: 'SBOM & filesystem scan (syft/trivy) locates shaded log4j-core-*.jar copies and verifies class removal.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Enforce strict outbound egress airlocks blocking LDAP, LDAPS, RMI, and raw HTTP from app tiers',
    story: 'External phone lines out of the mailroom are physically severed behind an airlock bulkhead.',
    technical: 'NetworkPolicy / Security Group denies outbound TCP/389, 636, 1389, 1099 from all DMZ web workloads.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Rotate exposed credentials and verify zero persistence artifacts before restoring service',
    story: 'Every vault key handled during the breach window is re-cut before the front lobby reopens.',
    technical: 'Rotate DB passwords, cloud IAM keys, and TLS certs; redeploy from immutable patched container images.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'PATCH 2.17', transform: 'scale(1.24) translate(102px, -18px)' },
  { id: 'AIRLOCK', transform: 'scale(1.26) translate(-8px, -18px)' },
  { id: 'VERIFIED', transform: 'scale(1.24) translate(-96px, -20px)' },
];

export function Log4jStep4AirlockClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.l4s4-patch'), { y: -16, opacity: 0.35 });
    tl.set(q('.l4s4-w1, .l4s4-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.l4s4-mid'), { opacity: 0.28 });
    tl.set(q('.l4s4-lock'), { y: -32, opacity: 0 });
    tl.set(q('.l4s4-right'), { opacity: 0.28 });
    tl.set(q('.l4s4-check'), { scale: 0.9, opacity: 0, transformOrigin: 'center center' });
    tl.set(q('.l4s4-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.l4s4-patch'), { y: 0, opacity: 1, duration: clipPace.travel, ease: 'power2.out' }, 'b0');
    tl.to(q('.l4s4-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.l4s4-mid'), { opacity: 1, duration: 0.4, ease: 'power2.out' }, 'b1');
    tl.to(q('.l4s4-lock'), { y: 0, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.5)' }, 'b1+=0.14');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.l4s4-w2'), { strokeDashoffset: 0, duration: 0.72, ease: 'none' }, 'b2');
    tl.to(q('.l4s4-right'), { opacity: 1, duration: 0.4, ease: 'power2.out' }, 'b2+=0.18');
    tl.to(q('.l4s4-check'), { scale: 1, opacity: 1, stagger: 0.14, duration: clipPace.teach, ease: 'power2.out' }, 'b2+=0.26');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.l4s4-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-log4j-step4"
      stageLabel="STEP #4"
      mitreId="M1051"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Log4j 2.17.1+ patching, shaded JAR SBOM remediation, and outbound LDAP/RMI egress airlock"
      >
        <defs>
          <linearGradient id="l4s4-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#09111f" />
          </linearGradient>
          <linearGradient id="l4s4-emerald" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#15803d" />
            <stop offset="100%" stopColor="#14532d" />
          </linearGradient>
          <linearGradient id="l4s4-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="100%" stopColor="#0c4a6e" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="l4s4" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          REMEDIATION &amp; EGRESS AIRLOCK · LOG4J 2.17.1+ HARDENING
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          MITRE M1051 · UPDATE SOFTWARE
        </text>

        {/* Left Bay: Patch & SBOM Verification */}
        <rect x="38" y="96" width="292" height="378" rx="16" fill="url(#l4s4-slate)" stroke="#22c55e" strokeWidth="2.4" />
        <rect x="54" y="110" width="260" height="34" rx="6" fill="url(#l4s4-emerald)" stroke="#86efac" strokeWidth="1.2" />
        <text x="184" y="132" textAnchor="middle" fill="#dcfce7" fontSize="12" fontWeight="700" fontFamily={FONT}>
          LOG4J-CORE 2.17.1+ PATCH
        </text>

        <g transform="translate(58, 168)">
          <g className="l4s4-patch">
            <rect x="0" y="0" width="252" height="148" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="2.2" />
            <text x="126" y="28" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="700" fontFamily={FONT}>
              MESSAGE LOOKUPS REMOVED
            </text>
            <text x="126" y="54" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily={FONT}>
              {'${jndi:...} logged as literal text'}
            </text>
            <text x="126" y="80" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              JNDI disabled by default globally
            </text>
            <text x="126" y="106" textAnchor="middle" fill="#86efac" fontSize="10" fontWeight="700" fontFamily={FONT}>
              SBOM verified across fat JARs
            </text>
            <text x="126" y="130" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily={FONT}>
              Zero nested 2.x vulnerable copies
            </text>
          </g>
        </g>

        <rect x="58" y="336" width="252" height="118" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="1.6" />
        <text x="184" y="364" textAnchor="middle" fill="#7dd3fc" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
          EMERGENCY MITIGATION NOTE
        </text>
        <text x="184" y="390" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
          zip -q -d log4j-core-*.jar
        </text>
        <text x="184" y="412" textAnchor="middle" fill="#fde68a" fontSize="9.6" fontFamily={FONT}>
          org/.../lookup/JndiLookup.class
        </text>
        <text x="184" y="434" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily={FONT}>
          Use only until 2.17.1+ rollout finishes
        </text>

        {/* Connector 1 */}
        <line x1="332" y1="228" x2="396" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="l4s4-w1" x1="334" y1="228" x2="394" y2="228" stroke="#22c55e" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: Outbound Egress Airlock */}
        <g transform="translate(398, 96)">
          <g className="l4s4-mid">
            <rect x="0" y="0" width="388" height="378" rx="16" fill="url(#l4s4-slate)" stroke="#38bdf8" strokeWidth="2.4" />
            <rect x="16" y="14" width="356" height="34" rx="6" fill="url(#l4s4-sky)" stroke="#7dd3fc" strokeWidth="1.2" />
            <text x="194" y="36" textAnchor="middle" fill="#e0f2fe" fontSize="12" fontWeight="700" fontFamily={FONT}>
              DMZ EGRESS AIRLOCK · DEFAULT DENY
            </text>

            <g transform="translate(22, 68)">
              <g className="l4s4-lock">
                <rect x="0" y="0" width="344" height="190" rx="10" fill="#081421" stroke="#38bdf8" strokeWidth="2.4" />
                <text x="172" y="30" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
                  EGRESS POLICY LOCKED
                </text>
                <rect x="16" y="46" width="312" height="72" rx="6" fill="#09111f" stroke="#22c55e" strokeWidth="1.4" />
                <text x="172" y="72" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
                  DENY OUTBOUND: TCP 389 / 636 / 1389 / 1099
                </text>
                <text x="172" y="98" textAnchor="middle" fill="#86efac" fontSize="10.2" fontFamily={FONT}>
                  ALLOWLIST: Internal DB &amp; Auth Proxy ONLY
                </text>
                <text x="172" y="146" textAnchor="middle" fill="#f8fafc" fontSize="10.2" fontFamily={FONT}>
                  Even zero-day JNDI bugs fail to reach C2
                </text>
                <text x="172" y="170" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontFamily={FONT}>
                  Stops remote codebase &amp; reverse shells cold
                </text>
              </g>
            </g>

            <rect x="22" y="278" width="344" height="82" rx="8" fill="#1e293b" stroke="#64748b" />
            <text x="194" y="306" textAnchor="middle" fill="#86efac" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
              IMMUTABLE CONTAINER REBUILD
            </text>
            <text x="194" y="330" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              Replace running pods from verified CI/CD image
            </text>
            <text x="194" y="348" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              Evicts any in-memory web shells or implants
            </text>
          </g>
        </g>

        {/* Connector 2 */}
        <line x1="788" y1="228" x2="852" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="l4s4-w2" x1="790" y1="228" x2="850" y2="228" stroke="#22c55e" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Post-Incident Verification */}
        <g transform="translate(854, 96)">
          <g className="l4s4-right">
            <rect x="0" y="0" width="308" height="378" rx="16" fill="url(#l4s4-slate)" stroke="#22c55e" strokeWidth="2.4" />
            <rect x="16" y="14" width="276" height="34" rx="6" fill="url(#l4s4-emerald)" stroke="#86efac" strokeWidth="1.2" />
            <text x="154" y="36" textAnchor="middle" fill="#dcfce7" fontSize="12" fontWeight="700" fontFamily={FONT}>
              RECOVERY CHECKLIST
            </text>

            <g transform="translate(20, 70)">
              <g className="l4s4-check">
                <rect x="0" y="0" width="268" height="82" rx="8" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
                <text x="134" y="28" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="700" fontFamily={FONT}>
                  SECRETS ROTATED
                </text>
                <text x="134" y="50" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily={FONT}>
                  IAM keys, DB creds &amp; JWT signing keys
                </text>
                <text x="134" y="68" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontFamily={FONT}>
                  Prevents post-patch credential replay
                </text>
              </g>
            </g>

            <g transform="translate(20, 170)">
              <g className="l4s4-check">
                <rect x="0" y="0" width="268" height="82" rx="8" fill="#081421" stroke="#38bdf8" strokeWidth="1.8" />
                <text x="134" y="28" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700" fontFamily={FONT}>
                  JVM MEMORY &amp; DISK CLEAN
                </text>
                <text x="134" y="50" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily={FONT}>
                  No cron, SSH keys, or rogue classes
                </text>
                <text x="134" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
                  Verified via clean golden image boot
                </text>
              </g>
            </g>

            <rect x="20" y="272" width="268" height="86" rx="10" fill="#1e293b" stroke="#818cf8" strokeWidth="1.6" />
            <text x="154" y="300" textAnchor="middle" fill="#c7d2fe" fontSize="11" fontWeight="700" fontFamily={FONT}>
              CONTINUOUS SBOM GATE
            </text>
            <text x="154" y="324" textAnchor="middle" fill="#86efac" fontSize="10.2" fontFamily={FONT}>
              CI fails builds shipping Log4j &lt; 2.17.1
            </text>
            <text x="154" y="344" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
              Zero vulnerable transitive pulls
            </text>
          </g>
        </g>

        {/* Bottom Hardening Bar */}
        <g transform="translate(88, 506)">
          <g className="l4s4-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#052e16" stroke="#22c55e" strokeWidth="2.4" />
            <rect x="18" y="18" width="158" height="54" rx="8" fill="#14532d" stroke="#86efac" strokeWidth="1.6" />
            <text x="97" y="42" textAnchor="middle" fill="#dcfce7" fontSize="12" fontWeight="700" fontFamily={FONT}>
              AIRLOCK SEALED
            </text>
            <text x="97" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              MITRE M1051
            </text>
            <text x="198" y="40" fill="#dcfce7" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              HARDENING STANDARD: Upgrade to Log4j 2.17.1+, audit shaded JARs, and enforce strict egress airlocks
            </text>
            <text x="198" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Combining patched dependencies with default-deny outbound firewalling breaks both JNDI and C2 stages
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
