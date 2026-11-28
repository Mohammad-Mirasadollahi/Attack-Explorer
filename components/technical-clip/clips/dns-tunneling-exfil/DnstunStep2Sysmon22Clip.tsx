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
    title: 'An unexpected background process issues rapid bursts of DNS lookups via DnsQuery_W',
    story: 'An unscheduled harbor clerk keeps dashing into the signal tower waving coded maritime flags every second.',
    technical: 'powershell.exe (PID 4912) invokes Dnsapi.dll!DnsQuery_W for hundreds of unique subdomains per minute.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Sysmon Event ID 22 binds every outbound DNS query directly to the originating Image and PID',
    story: 'The tower logbook records both the exact coded flag and the badge number of the clerk who raised it.',
    technical: 'Sysmon EID 22 logs QueryName, ProcessId=4912, Image=powershell.exe, and QueryStatus before egress.',
  },
  {
    id: 2,
    tag: '03',
    title: 'The internal recursive resolver forwards uncached misses straight out to the attacker nameserver',
    story: 'Because each ship code is brand new, the harbor master must telegraph the foreign lighthouse every time.',
    technical: 'Corporate DNS 10.10.0.53 has 0% cache hit rate on random prefixes and forwards iterative lookups upstream.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Correlating Sysmon EID 22 with resolver burst logs isolates the exact tunneling host and binary',
    story: 'Matching the tower ledger with the offshore telegraph log pinpoints the smuggler inside minutes.',
    technical: 'SIEM joins Sysmon EID 22 ProcessGuid with DNS server logs to identify rogue non-browser DNS clients.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'ENDPOINT', transform: 'scale(1.24) translate(102px, -18px)' },
  { id: 'SYSMON 22', transform: 'scale(1.26) translate(-6px, -20px)' },
  { id: 'RESOLVER', transform: 'scale(1.24) translate(-96px, -18px)' },
];

export function DnstunStep2Sysmon22Clip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.dt2-burst'), { x: -30, opacity: 0.2 });
    tl.set(q('.dt2-w1, .dt2-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.dt2-mid'), { opacity: 0.28 });
    tl.set(q('.dt2-event'), { y: 16, opacity: 0 });
    tl.set(q('.dt2-right'), { opacity: 0.28 });
    tl.set(q('.dt2-miss'), { scale: 0.9, opacity: 0, transformOrigin: 'center center' });
    tl.set(q('.dt2-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.dt2-burst'), { x: 0, opacity: 1, stagger: 0.12, duration: clipPace.travel, ease: 'power2.out' }, 'b0');
    tl.to(q('.dt2-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.dt2-mid'), { opacity: 1, duration: 0.4, ease: 'power2.out' }, 'b1');
    tl.to(q('.dt2-event'), { y: 0, opacity: 1, stagger: 0.12, duration: clipPace.teach, ease: 'power2.out' }, 'b1+=0.1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.dt2-w2'), { strokeDashoffset: 0, duration: 0.72, ease: 'none' }, 'b2');
    tl.to(q('.dt2-right'), { opacity: 1, duration: 0.4, ease: 'power2.out' }, 'b2+=0.18');
    tl.to(q('.dt2-miss'), { scale: 1, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.4)' }, 'b2+=0.28');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.dt2-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-dnstun-step2"
      stageLabel="STEP #2"
      mitreId="T1071.004"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Sysmon Event ID 22 process-to-DNS attribution and corporate recursive resolver cache-miss forwarding"
      >
        <defs>
          <linearGradient id="dt2-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#09111f" />
          </linearGradient>
          <linearGradient id="dt2-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="100%" stopColor="#0c4a6e" />
          </linearGradient>
          <linearGradient id="dt2-crimson" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f43f5e" />
            <stop offset="100%" stopColor="#9f1239" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="dt2" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          ENDPOINT TELEMETRY · SYSMON EID 22 PROCESS-TO-DNS ATTRIBUTION
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          DNSAPI.DLL → RECURSIVE RESOLVER
        </text>

        {/* Left Bay: Rogue Process Burst */}
        <rect x="38" y="96" width="292" height="378" rx="16" fill="url(#dt2-slate)" stroke="#f43f5e" strokeWidth="2.4" />
        <rect x="54" y="110" width="260" height="34" rx="6" fill="url(#dt2-crimson)" stroke="#fecdd3" strokeWidth="1.2" />
        <text x="184" y="132" textAnchor="middle" fill="#fff1f2" fontSize="12" fontWeight="700" fontFamily={FONT}>
          POWERSHELL.EXE · PID 4912
        </text>

        <g transform="translate(58, 168)">
          <g className="dt2-burst">
            <rect x="0" y="0" width="252" height="58" rx="8" fill="#180710" stroke="#f43f5e" strokeWidth="1.6" />
            <text x="126" y="24" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              DnsQuery_W(&quot;0001.mfrgg...&quot;)
            </text>
            <text x="126" y="44" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
              Type: TXT (16) · Flag: BYPASS_CACHE
            </text>
          </g>
        </g>

        <g transform="translate(58, 240)">
          <g className="dt2-burst">
            <rect x="0" y="0" width="252" height="58" rx="8" fill="#180710" stroke="#f59e0b" strokeWidth="1.6" />
            <text x="126" y="24" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              DnsQuery_W(&quot;0002.nv2w4...&quot;)
            </text>
            <text x="126" y="44" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
              Rate: 410 queries / minute
            </text>
          </g>
        </g>

        <g transform="translate(58, 312)">
          <g className="dt2-burst">
            <rect x="0" y="0" width="252" height="58" rx="8" fill="#180710" stroke="#38bdf8" strokeWidth="1.6" />
            <text x="126" y="24" textAnchor="middle" fill="#7dd3fc" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              DnsQuery_W(&quot;0003.k5uxg...&quot;)
            </text>
            <text x="126" y="44" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
              Non-browser binary talking DNS
            </text>
          </g>
        </g>

        <rect x="58" y="388" width="252" height="68" rx="8" fill="#0f172a" stroke="#64748b" />
        <text x="184" y="414" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
          DNS_QUERY_BYPASS_CACHE = 0x08
        </text>
        <text x="184" y="438" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          Forces every chunk onto the wire
        </text>

        {/* Connector 1 */}
        <line x1="332" y1="228" x2="396" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="dt2-w1" x1="334" y1="228" x2="394" y2="228" stroke="#38bdf8" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: Sysmon Event ID 22 Telemetry Card */}
        <g transform="translate(398, 96)">
          <g className="dt2-mid">
            <rect x="0" y="0" width="388" height="378" rx="16" fill="url(#dt2-slate)" stroke="#38bdf8" strokeWidth="2.4" />
            <rect x="16" y="14" width="356" height="34" rx="6" fill="url(#dt2-sky)" stroke="#7dd3fc" strokeWidth="1.2" />
            <text x="194" y="36" textAnchor="middle" fill="#e0f2fe" fontSize="12" fontWeight="700" fontFamily={FONT}>
              SYSMON EVENT ID 22 · DNSQUERY
            </text>

            <g transform="translate(22, 68)">
              <g className="dt2-event">
                <rect x="0" y="0" width="344" height="64" rx="8" fill="#081421" stroke="#38bdf8" strokeWidth="1.6" />
                <text x="16" y="25" fill="#7dd3fc" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
                  Image &amp; ProcessGuid
                </text>
                <text x="16" y="48" fill="#f8fafc" fontSize="10.8" fontFamily={FONT}>
                  C:\Windows\...\powershell.exe (PID 4912)
                </text>
              </g>
            </g>

            <g transform="translate(22, 146)">
              <g className="dt2-event">
                <rect x="0" y="0" width="344" height="64" rx="8" fill="#081421" stroke="#f59e0b" strokeWidth="1.6" />
                <text x="16" y="25" fill="#fde68a" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
                  QueryName (High-Entropy Prefix)
                </text>
                <text x="16" y="48" fill="#fef08a" fontSize="10.4" fontFamily={FONT}>
                  0001.mfrggzdfmztwq2lk.exfil.c2-harbor.tld
                </text>
              </g>
            </g>

            <g transform="translate(22, 224)">
              <g className="dt2-event">
                <rect x="0" y="0" width="344" height="64" rx="8" fill="#081421" stroke="#22c55e" strokeWidth="1.6" />
                <text x="16" y="25" fill="#86efac" fontSize="10.2" fontWeight="700" fontFamily={FONT}>
                  User &amp; UtcTime Correlation
                </text>
                <text x="16" y="48" fill="#e2e8f0" fontSize="10.5" fontFamily={FONT}>
                  CORP\svc_backup · 14:22:09.418Z
                </text>
              </g>
            </g>

            <rect x="22" y="304" width="344" height="56" rx="8" fill="#1e293b" stroke="#818cf8" strokeWidth="1.5" />
            <text x="194" y="328" textAnchor="middle" fill="#c7d2fe" fontSize="10.8" fontWeight="700" fontFamily={FONT}>
              WHY SYSMON EID 22 MATTERS
            </text>
            <text x="194" y="348" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              DNS servers only see client IP; EID 22 proves exact binary
            </text>
          </g>
        </g>

        {/* Connector 2 */}
        <line x1="788" y1="228" x2="852" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="dt2-w2" x1="790" y1="228" x2="850" y2="228" stroke="#f59e0b" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Corporate Recursive Resolver */}
        <g transform="translate(854, 96)">
          <g className="dt2-right">
            <rect x="0" y="0" width="308" height="378" rx="16" fill="url(#dt2-slate)" stroke="#f59e0b" strokeWidth="2.4" />
            <rect x="16" y="14" width="276" height="34" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
            <text x="154" y="36" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
              DNS RESOLVER · 10.10.0.53
            </text>

            <g transform="translate(22, 74)">
              <g className="dt2-miss">
                <rect x="0" y="0" width="264" height="148" rx="10" fill="#180710" stroke="#f43f5e" strokeWidth="2.2" />
                <text x="132" y="32" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="800" fontFamily={FONT}>
                  CACHE MISS · 100%
                </text>
                <text x="132" y="60" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontFamily={FONT}>
                  Forwarding iterative lookup:
                </text>
                <text x="132" y="84" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
                  → ns1.c2-harbor-relay.tld
                </text>
                <text x="132" y="110" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
                  198.51.100.77 : UDP/53
                </text>
                <text x="132" y="132" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily={FONT}>
                  Internal resolver acts as unwitting mule
                </text>
              </g>
            </g>

            <rect x="22" y="244" width="264" height="114" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
            <text x="154" y="272" textAnchor="middle" fill="#86efac" fontSize="11.2" fontWeight="700" fontFamily={FONT}>
              RESOLVER ANOMALY SCORE
            </text>
            <text x="154" y="298" textAnchor="middle" fill="#f8fafc" fontSize="10.2" fontFamily={FONT}>
              TXT / NULL / CNAME ratio spike: +940%
            </text>
            <text x="154" y="320" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              Parent domain age: 4 days registered
            </text>
            <text x="154" y="342" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
              Cross-joined with EDR ProcessGuid
            </text>
          </g>
        </g>

        {/* Bottom SIEM Rule Bar */}
        <g transform="translate(88, 506)">
          <g className="dt2-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="158" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="97" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              SYSMON EID 22
            </text>
            <text x="97" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              MITRE T1071.004
            </text>
            <text x="198" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              DETECTION RULE: Correlate non-browser Sysmon EID 22 bursts with resolver cache-miss spikes
            </text>
            <text x="198" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Even when egress goes through the trusted corporate DNS server, EID 22 exposes the exact process
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
