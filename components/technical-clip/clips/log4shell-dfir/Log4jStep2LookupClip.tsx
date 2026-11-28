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
    title: 'Log4j2 MessagePatternConverter parses ${jndi:ldap://...} inside StrSubstitutor',
    story: 'Instead of writing the address in plain ink, the over-helpful mailroom clerk obeys the stamped directive.',
    technical: 'log4j-core 2.14.1 evaluates lookups inside message arguments and dispatches the prefix "jndi:" to JndiLookup.',
  },
  {
    id: 1,
    tag: '02',
    title: 'JndiManager.lookup() opens an outbound TCP connection to the attacker LDAP server',
    story: 'The clerk picks up the external phone line and dials a foreign directory office on port 1389.',
    technical: 'java.exe initiates outbound LDAP Bind + SearchRequest to 198.51.100.44:1389 for object "/Exploit".',
  },
  {
    id: 2,
    tag: '03',
    title: 'The rogue LDAP directory answers with a javaNamingReference pointing at an HTTP codebase',
    story: 'The foreign operator hands back a forwarding voucher instructing the clerk where to fetch a live parcel.',
    technical: 'LDAP SearchResultEntry returns javaClassName, javaFactory=Exploit, and javaCodeBase=http://198.51.100.44:8080/.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Outbound LDAP/RMI/DNS traffic from a Java web server is a high-fidelity Log4Shell indicator',
    story: 'An internet-facing lobby kiosk should never dial foreign directory servers on outbound LDAP ports.',
    technical: 'Alert on any JVM web/app process establishing outbound TCP/389, 636, 1389, or 1099 to untrusted IPs.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'LOG4J CORE', transform: 'scale(1.24) translate(102px, -18px)' },
  { id: 'LDAP DIAL', transform: 'scale(1.26) translate(-8px, -18px)' },
  { id: 'REFERENCE', transform: 'scale(1.24) translate(-96px, -20px)' },
];

export function Log4jStep2LookupClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.l4s2-parse'), { y: -16, opacity: 0.35 });
    tl.set(q('.l4s2-w1, .l4s2-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.l4s2-mid'), { opacity: 0.28 });
    tl.set(q('.l4s2-dial'), { x: -24, opacity: 0 });
    tl.set(q('.l4s2-right'), { opacity: 0.28 });
    tl.set(q('.l4s2-ref'), { scale: 0.9, opacity: 0, transformOrigin: 'center center' });
    tl.set(q('.l4s2-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.l4s2-parse'), { y: 0, opacity: 1, duration: clipPace.travel, ease: 'power2.out' }, 'b0');
    tl.to(q('.l4s2-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.l4s2-mid'), { opacity: 1, duration: 0.4, ease: 'power2.out' }, 'b1');
    tl.to(q('.l4s2-dial'), { x: 0, opacity: 1, stagger: 0.14, duration: clipPace.teach, ease: 'power2.out' }, 'b1+=0.1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.l4s2-w2'), { strokeDashoffset: 0, duration: 0.72, ease: 'none' }, 'b2');
    tl.to(q('.l4s2-right'), { opacity: 1, duration: 0.4, ease: 'power2.out' }, 'b2+=0.18');
    tl.to(q('.l4s2-ref'), { scale: 1, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.4)' }, 'b2+=0.26');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.l4s2-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-log4j-step2"
      stageLabel="STEP #2"
      mitreId="T1190"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Log4j2 JndiLookup evaluating the string and dialing an external attacker LDAP directory for a Java Reference object"
      >
        <defs>
          <linearGradient id="l4s2-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#09111f" />
          </linearGradient>
          <linearGradient id="l4s2-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="100%" stopColor="#0c4a6e" />
          </linearGradient>
          <linearGradient id="l4s2-crimson" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f43f5e" />
            <stop offset="100%" stopColor="#9f1239" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="l4s2" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          JNDI LOOKUP DISPATCH · OUTBOUND LDAP DIRECTORY RESOLUTION
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          JNDIMANAGER → TCP/1389
        </text>

        {/* Left Bay: Log4j2 Interpolator */}
        <rect x="38" y="96" width="292" height="378" rx="16" fill="url(#l4s2-slate)" stroke="#38bdf8" strokeWidth="2.4" />
        <rect x="54" y="110" width="260" height="34" rx="6" fill="url(#l4s2-sky)" stroke="#7dd3fc" strokeWidth="1.2" />
        <text x="184" y="132" textAnchor="middle" fill="#e0f2fe" fontSize="12" fontWeight="700" fontFamily={FONT}>
          LOG4J2 STR-SUBSTITUTOR
        </text>

        <g transform="translate(58, 168)">
          <g className="l4s2-parse">
            <rect x="0" y="0" width="252" height="148" rx="10" fill="#081421" stroke="#38bdf8" strokeWidth="2.2" />
            <text x="126" y="28" textAnchor="middle" fill="#7dd3fc" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
              CALL STACK INSIDE JVM
            </text>
            <text x="126" y="54" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily={FONT}>
              1. MessagePatternConverter.format()
            </text>
            <text x="126" y="78" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              2. Interpolator.lookup(&quot;jndi&quot;)
            </text>
            <text x="126" y="102" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700" fontFamily={FONT}>
              3. JndiManager.lookup(uri)
            </text>
            <text x="126" y="128" textAnchor="middle" fill="#94a3b8" fontSize="9.6" fontFamily={FONT}>
              No protocol or host allowlist check
            </text>
          </g>
        </g>

        <rect x="58" y="336" width="252" height="118" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="1.6" />
        <text x="184" y="364" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
          SUPPORTED JNDI SCHEMES
        </text>
        <text x="184" y="390" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontFamily={FONT}>
          ldap:// · ldaps:// · rmi:// · dns://
        </text>
        <text x="184" y="414" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
          DNS lookup alone leaks env secrets
        </text>
        <text x="184" y="438" textAnchor="middle" fill="#94a3b8" fontSize="9.6" fontFamily={FONT}>
          {'e.g. ${env:AWS_SECRET_ACCESS_KEY}'}
        </text>

        {/* Connector 1 */}
        <line x1="332" y1="228" x2="396" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="l4s2-w1" x1="334" y1="228" x2="394" y2="228" stroke="#f43f5e" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: Outbound LDAP Handshake */}
        <g transform="translate(398, 96)">
          <g className="l4s2-mid">
            <rect x="0" y="0" width="388" height="378" rx="16" fill="url(#l4s2-slate)" stroke="#f59e0b" strokeWidth="2.4" />
            <rect x="16" y="14" width="356" height="34" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
            <text x="194" y="36" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
              OUTBOUND LDAP EGRESS · TCP/1389
            </text>

            <g transform="translate(22, 68)">
              <g className="l4s2-dial">
                <rect x="0" y="0" width="344" height="82" rx="8" fill="#180710" stroke="#f59e0b" strokeWidth="1.8" />
                <text x="16" y="26" fill="#fde68a" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
                  EGRESS CONNECTION · SYSMON EID 3
                </text>
                <text x="16" y="50" fill="#f8fafc" fontSize="10.5" fontFamily={FONT}>
                  java.exe (PID 2814) → 198.51.100.44:1389
                </text>
                <text x="16" y="70" fill="#fda4af" fontSize="9.8" fontFamily={FONT}>
                  Web server dialing external LDAP directory
                </text>
              </g>
            </g>

            <g transform="translate(22, 168)">
              <g className="l4s2-dial">
                <rect x="0" y="0" width="344" height="82" rx="8" fill="#081421" stroke="#38bdf8" strokeWidth="1.8" />
                <text x="16" y="26" fill="#7dd3fc" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
                  LDAP SEARCH REQUEST
                </text>
                <text x="16" y="50" fill="#f8fafc" fontSize="10.5" fontFamily={FONT}>
                  baseObject: &quot;Exploit&quot; · scope: baseObject
                </text>
                <text x="16" y="70" fill="#94a3b8" fontSize="9.8" fontFamily={FONT}>
                  Requests serialized Java object or Reference
                </text>
              </g>
            </g>

            <rect x="22" y="272" width="344" height="88" rx="8" fill="#1e293b" stroke="#64748b" />
            <text x="194" y="300" textAnchor="middle" fill="#fda4af" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
              ZERO EGRESS FIREWALL CHECK
            </text>
            <text x="194" y="324" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              Unrestricted outbound TCP allows web tier
            </text>
            <text x="194" y="346" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              to complete remote JNDI directory lookups
            </text>
          </g>
        </g>

        {/* Connector 2 */}
        <line x1="788" y1="228" x2="852" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="l4s2-w2" x1="790" y1="228" x2="850" y2="228" stroke="#f43f5e" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Attacker LDAP Reference Response */}
        <g transform="translate(854, 96)">
          <g className="l4s2-right">
            <rect x="0" y="0" width="308" height="378" rx="16" fill="url(#l4s2-slate)" stroke="#f43f5e" strokeWidth="2.4" />
            <rect x="16" y="14" width="276" height="34" rx="6" fill="url(#l4s2-crimson)" stroke="#fecdd3" strokeWidth="1.2" />
            <text x="154" y="36" textAnchor="middle" fill="#fff1f2" fontSize="12" fontWeight="700" fontFamily={FONT}>
              ROGUE LDAP · 198.51.100.44
            </text>

            <g transform="translate(20, 74)">
              <g className="l4s2-ref">
                <rect x="0" y="0" width="268" height="156" rx="10" fill="#180710" stroke="#fb7185" strokeWidth="2.2" />
                <text x="134" y="28" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700" fontFamily={FONT}>
                  LDAP SEARCH RESULT ENTRY
                </text>
                <text x="134" y="54" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontFamily={FONT}>
                  objectClass: javaNamingReference
                </text>
                <text x="134" y="78" textAnchor="middle" fill="#f8fafc" fontSize="9.8" fontFamily={FONT}>
                  javaClassName: Exploit
                </text>
                <text x="134" y="102" textAnchor="middle" fill="#7dd3fc" fontSize="9.8" fontWeight="700" fontFamily={FONT}>
                  javaFactory: Exploit
                </text>
                <text x="134" y="128" textAnchor="middle" fill="#fca5a5" fontSize="9.6" fontFamily={FONT}>
                  javaCodeBase: http://198.51.100.44:8080/
                </text>
              </g>
            </g>

            <rect x="20" y="250" width="268" height="108" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
            <text x="154" y="278" textAnchor="middle" fill="#86efac" fontSize="11.2" fontWeight="700" fontFamily={FONT}>
              HIGH-FIDELITY ALERT
            </text>
            <text x="154" y="302" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily={FONT}>
              Zeek / Suricata detects javaCodeBase
            </text>
            <text x="154" y="324" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              in external LDAP SearchResultEntry
            </text>
            <text x="154" y="344" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
              Confirm active exploitation vs scan
            </text>
          </g>
        </g>

        {/* Bottom SIEM Rule Bar */}
        <g transform="translate(88, 506)">
          <g className="l4s2-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="158" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="97" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              LDAP CALLBACK
            </text>
            <text x="97" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              MITRE T1190
            </text>
            <text x="198" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              DETECTION RULE: Alert on any java.exe process opening outbound LDAP/RMI connections (389/1389/1099)
            </text>
            <text x="198" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              An outbound LDAP callback proves the server is vulnerable and actively evaluated the attacker payload
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
