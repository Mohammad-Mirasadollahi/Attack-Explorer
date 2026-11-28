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
    title: 'An external client sends a crafted URL to the misconfigured reverse proxy',
    story: 'A sly visitor at the hotel lobby slides a handwritten request slip across the front desk.',
    technical: 'ModSecurity WAF reverse proxy forwards unvalidated destination URLs without egress allowlisting.',
  },
  {
    id: 1,
    tag: '02',
    title: 'The proxy resolves the internal link-local address 169.254.169.254 on the attacker behalf',
    story: 'The polite lobby clerk walks straight up the private staff staircase to the rooftop concierge counter.',
    technical: 'SSRF pivots inbound internet traffic to http://169.254.169.254/latest/meta-data/iam/security-credentials/.',
  },
  {
    id: 2,
    tag: '03',
    title: 'IMDSv1 honors plain GET requests with zero session token or custom header validation',
    story: 'The rooftop clerk never asks for a stamped brass pass and immediately reads the master room number aloud.',
    technical: 'IMDSv1 answers single-step HTTP GET requests and returns the attached EC2 IAM role name.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Proxy access logs capture the link-local destination IP as the primary SSRF indicator',
    story: 'The lobby guestbook records that an outdoor visitor somehow triggered a private rooftop errand.',
    technical: 'Alert on any reverse proxy or web application emitting outbound requests toward 169.254.169.254.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'PROXY', transform: 'scale(1.24) translate(105px, -20px)' },
  { id: 'IMDSV1', transform: 'scale(1.26) translate(-10px, -20px)' },
  { id: 'SIEM RULE', transform: 'scale(1.24) translate(-40px, -110px)' },
];

export function ImdsStep1SsrfClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.imds1-slip'), { x: -120, autoAlpha: 0.95 });
    tl.set(q('.imds1-w1, .imds1-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.imds1-mid'), { opacity: 0.3 });
    tl.set(q('.imds1-switch-arm'), { rotation: -28, transformOrigin: '16px 16px' });
    tl.set(q('.imds1-right'), { opacity: 0.28 });
    tl.set(q('.imds1-role-badge'), { y: -26, opacity: 0 });
    tl.set(q('.imds1-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.imds1-slip'), { x: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b0');
    tl.to(q('.imds1-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.imds1-mid'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b1');
    tl.to(q('.imds1-switch-arm'), { rotation: 24, duration: clipPace.teach, ease: 'back.out(1.6)' }, 'b1+=0.12');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.imds1-w2'), { strokeDashoffset: 0, duration: 0.75, ease: 'none' }, 'b2');
    tl.to(q('.imds1-right'), { opacity: 1, duration: 0.45, ease: 'power2.out' }, 'b2+=0.2');
    tl.to(q('.imds1-role-badge'), { y: 0, opacity: 1, duration: clipPace.teach, ease: 'back.out(1.5)' }, 'b2+=0.35');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.imds1-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-imds-step1"
      stageLabel="STEP #1"
      mitreId="T1190"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Reverse proxy Host-header SSRF pivoting to AWS IMDSv1 169.254.169.254 and disclosing ISRM-WAF-Role"
      >
        <defs>
          <linearGradient id="imds1-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id="imds1-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="50%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>
          <linearGradient id="imds1-crimson" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#be123c" />
          </linearGradient>
          <linearGradient id="imds1-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0c4a6e" />
            <stop offset="100%" stopColor="#082f49" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="imds1" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          AWS EC2 REVERSE PROXY SSRF · LINK-LOCAL 169.254.169.254 PIVOT
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          WAF-EDGE-01 · IMDSv1
        </text>

        {/* Left Bay: External Client & Sliding Forged Host Slip */}
        <rect x="38" y="102" width="292" height="368" rx="16" fill="url(#imds1-slate)" stroke="#f59e0b" strokeWidth="2.4" />
        <rect x="54" y="114" width="260" height="34" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
        <text x="184" y="136" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
          EXTERNAL COURIER · 198.51.100.88
        </text>

        {/* Brass Counter Intake Slot */}
        <rect x="56" y="170" width="256" height="96" rx="10" fill="#090f1a" stroke="url(#imds1-brass)" strokeWidth="3" />
        <g transform="translate(76, 184)">
          <g className="imds1-slip">
            <rect x="0" y="0" width="216" height="68" rx="8" fill="url(#imds1-crimson)" stroke="#fecdd3" strokeWidth="1.8" />
            <rect x="10" y="8" width="196" height="52" rx="5" fill="#450a0a" />
            <text x="108" y="27" textAnchor="middle" fill="#fef08a" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              GET /latest/meta-data/iam/
            </text>
            <text x="108" y="45" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              Host: 169.254.169.254
            </text>
          </g>
        </g>

        <rect x="56" y="286" width="256" height="82" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="1.6" />
        <text x="184" y="314" textAnchor="middle" fill="#cbd5e1" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
          UNVALIDATED HOST HEADER
        </text>
        <text x="184" y="338" textAnchor="middle" fill="#94a3b8" fontSize="10.2" fontFamily={FONT}>
          No Egress Allowlist · No IMDSv2 Token
        </text>
        <text x="184" y="356" textAnchor="middle" fill="#fca5a5" fontSize="10" fontFamily={FONT}>
          Single-step HTTP/1.1 GET probe
        </text>

        <rect x="56" y="384" width="256" height="66" rx="8" fill="#1e293b" stroke="#64748b" />
        <text x="184" y="410" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
          TCP/443 INGRESS → WAF EDGE
        </text>
        <text x="184" y="432" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
          Disguised as standard upstream host
        </text>

        {/* Connector Tube 1 */}
        <line x1="332" y1="220" x2="396" y2="220" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="imds1-w1" x1="334" y1="220" x2="394" y2="220" stroke="#f59e0b" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: Mechanical Reverse Proxy Switchboard */}
        <g transform="translate(398, 102)">
          <g className="imds1-mid">
            <rect x="0" y="0" width="388" height="368" rx="16" fill="url(#imds1-slate)" stroke="#f43f5e" strokeWidth="2.4" />
            <rect x="16" y="12" width="356" height="34" rx="6" fill="#450a0a" stroke="#f43f5e" strokeWidth="1.2" />
            <text x="194" y="34" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="700" fontFamily={FONT}>
              WAF REVERSE PROXY · EC2-WAF-EDGE-01
            </text>

            {/* Mechanical Relay Switch Gauge */}
            <rect x="22" y="64" width="344" height="142" rx="10" fill="#090f1a" stroke="#f43f5e" strokeWidth="1.8" />
            <text x="194" y="88" textAnchor="middle" fill="#fecaca" fontSize="11" fontWeight="700" fontFamily={FONT}>
              nginx proxy_pass http://$http_host;
            </text>

            {/* Left normal contact vs Right internal IMDS contact */}
            <circle cx="72" cy="146" r="14" fill="#1e293b" stroke="#64748b" strokeWidth="2.5" />
            <text x="72" y="182" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily={FONT}>
              APP POOL
            </text>

            <circle cx="316" cy="146" r="14" fill="#451a03" stroke="#f59e0b" strokeWidth="2.5" />
            <text x="316" y="182" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="700" fontFamily={FONT}>
              169.254.169.254
            </text>

            {/* Pivoting Brass Switch Lever */}
            <g transform="translate(178, 130)">
              <g className="imds1-switch-arm">
                <rect x="10" y="10" width="128" height="12" rx="6" fill="url(#imds1-brass)" stroke="#fef3c7" strokeWidth="1.4" />
                <circle cx="16" cy="16" r="11" fill="#f43f5e" stroke="#fecdd3" strokeWidth="2" />
              </g>
            </g>

            {/* Rewritten Source IP Readout */}
            <rect x="22" y="224" width="344" height="62" rx="10" fill="#180710" stroke="#e11d48" strokeWidth="1.6" />
            <text x="194" y="249" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700" fontFamily={FONT}>
              SOURCE IP REWRITTEN TO LOCAL EC2 HOST
            </text>
            <text x="194" y="271" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
              i-0a9f21c84d7e301b2 → Link-Local TCP/80
            </text>

            <rect x="22" y="300" width="344" height="50" rx="8" fill="#1e293b" stroke="#64748b" />
            <text x="194" y="329" textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontFamily={FONT}>
              Path: /latest/meta-data/iam/security-credentials/
            </text>
          </g>
        </g>

        {/* Connector Tube 2 */}
        <line x1="788" y1="220" x2="852" y2="220" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="imds1-w2" x1="790" y1="220" x2="850" y2="220" stroke="#38bdf8" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Brass IMDSv1 Dispenser & Role Plaque */}
        <g transform="translate(854, 102)">
          <g className="imds1-right">
            <rect x="0" y="0" width="308" height="368" rx="16" fill="url(#imds1-slate)" stroke="#38bdf8" strokeWidth="2.4" />
            <rect x="16" y="12" width="276" height="34" rx="6" fill="url(#imds1-sky)" stroke="#38bdf8" strokeWidth="1.2" />
            <text x="154" y="34" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700" fontFamily={FONT}>
              IMDSv1 KIOSK · 169.254.169.254
            </text>

            {/* Dispenser Output Window */}
            <rect x="24" y="64" width="260" height="148" rx="10" fill="#051322" stroke="url(#imds1-brass)" strokeWidth="2.8" />
            <text x="154" y="90" textAnchor="middle" fill="#bae6fd" fontSize="11" fontWeight="700" fontFamily={FONT}>
              HTTP/1.1 200 OK · ZERO TOKEN CHECK
            </text>

            <g transform="translate(46, 108)">
              <g className="imds1-role-badge">
                <rect x="0" y="0" width="216" height="84" rx="8" fill="url(#imds1-brass)" stroke="#fef3c7" strokeWidth="2" />
                <rect x="10" y="10" width="196" height="64" rx="5" fill="#1c1917" />
                <text x="108" y="35" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="800" fontFamily={FONT}>
                  ISRM-WAF-Role
                </text>
                <text x="108" y="57" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontFamily={FONT}>
                  Echoed verbatim to external caller
                </text>
              </g>
            </g>

            <rect x="24" y="232" width="260" height="118" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
            <text x="154" y="262" textAnchor="middle" fill="#86efac" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              DFIR DETECTION SIGNAL
            </text>
            <text x="154" y="288" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontFamily={FONT}>
              Proxy upstream_addr == 169.254.169.254
            </text>
            <text x="154" y="312" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              Zero CloudTrail event on IMDS read
            </text>
            <text x="154" y="334" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily={FONT}>
              Inspect nginx/Apache access logs first
            </text>
          </g>
        </g>

        {/* Bottom SIEM Telemetry Bar */}
        <g transform="translate(88, 506)">
          <g className="imds1-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="154" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="95" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              SSRF PIVOT
            </text>
            <text x="95" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              MITRE T1190
            </text>
            <text x="194" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              DETECTION RULE: Alert on any reverse proxy request resolving link-local 169.254.169.254
            </text>
            <text x="194" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Single-step HTTP GET access to IMDSv1 turns a web proxy bug directly into IAM role discovery
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
