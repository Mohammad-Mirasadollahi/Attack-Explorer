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
    title: 'Sensitive database records are compressed and sliced into tiny fixed-length payloads',
    story: 'A harbor smuggler breaks a locked cargo crate into pocket-sized parcels small enough to hide behind signal flags.',
    technical: 'The implant reads payroll.csv, applies gzip compression, and splits the byte stream into 30-byte blocks.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Binary blocks are Base32-encoded to survive case-insensitive DNS hostname rules',
    story: 'Every parcel is stamped with a harmless alphabet code so port clerks mistake it for routine ship callsigns.',
    technical: 'RFC 1035 restricts labels to 63 ASCII bytes (A-Z, 0-9, hyphen); Base32 avoids illegal punctuation.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Encoded slices become high-entropy subdomain labels prepended to an attacker domain',
    story: 'Coded flags are hoisted in numbered order along the pier so the distant lighthouse can reassemble the ledger.',
    technical: 'Queries take the form <seq>.<base32-chunk>.exfil.c2-harbor.tld with Shannon entropy exceeding 3.9 bits/char.',
  },
  {
    id: 3,
    tag: '04',
    title: 'DNS label length and Shannon entropy anomalies flag covert chunking before full loss',
    story: 'Harbor customs immediately notice dozens of nonsensical 58-character ship names departing every minute.',
    technical: 'Alert on outbound DNS queries with subdomain length >= 48 chars and Shannon entropy > 3.8.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'SLICER', transform: 'scale(1.24) translate(105px, -18px)' },
  { id: 'ENCODER', transform: 'scale(1.26) translate(-8px, -18px)' },
  { id: 'FQDN OUT', transform: 'scale(1.24) translate(-96px, -20px)' },
];

export function DnstunStep1ChunkClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline();

    tl.set(q('.dt1-file'), { y: -18, autoAlpha: 0.92 });
    tl.set(q('.dt1-w1, .dt1-w2'), { strokeDasharray: 220, strokeDashoffset: 220 });
    tl.set(q('.dt1-mid'), { opacity: 0.28 });
    tl.set(q('.dt1-chunk'), { x: -24, opacity: 0 });
    tl.set(q('.dt1-right'), { opacity: 0.28 });
    tl.set(q('.dt1-fqdn'), { y: 14, opacity: 0 });
    tl.set(q('.dt1-bar'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.dt1-file'), { y: 0, duration: clipPace.travel, ease: 'power2.out' }, 'b0');
    tl.to(q('.dt1-w1'), { strokeDashoffset: 0, duration: clipPace.travel, ease: 'none' }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.dt1-mid'), { opacity: 1, duration: 0.4, ease: 'power2.out' }, 'b1');
    tl.to(q('.dt1-chunk'), { x: 0, opacity: 1, stagger: 0.14, duration: clipPace.teach, ease: 'power2.out' }, 'b1+=0.1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.dt1-w2'), { strokeDashoffset: 0, duration: 0.72, ease: 'none' }, 'b2');
    tl.to(q('.dt1-right'), { opacity: 1, duration: 0.4, ease: 'power2.out' }, 'b2+=0.18');
    tl.to(q('.dt1-fqdn'), { y: 0, opacity: 1, stagger: 0.14, duration: clipPace.teach, ease: 'back.out(1.4)' }, 'b2+=0.26');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.dt1-bar'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power2.out' }, 'b3');
    tl.to({}, { duration: clipPace.end });
    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-dnstun-step1"
      stageLabel="STEP #1"
      mitreId="T1048.003"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="DNS tunneling payload compression, Base32 chunking into 63-byte RFC 1035 labels, and high-entropy FQDN assembly"
      >
        <defs>
          <linearGradient id="dt1-slate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#09111f" />
          </linearGradient>
          <linearGradient id="dt1-amber" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
          <linearGradient id="dt1-teal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f766e" />
            <stop offset="100%" stopColor="#134e4a" />
          </linearGradient>
          <linearGradient id="dt1-crimson" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f43f5e" />
            <stop offset="100%" stopColor="#be123c" />
          </linearGradient>
        </defs>

        <FilmBackdrop prefix="dt1" />

        <text x="28" y="30" fill="#94a3b8" fontSize="12" fontFamily={FONT} letterSpacing="0.12em">
          DNS TUNNELING EXFILTRATION · BASE32 SUBDOMAIN LABEL CHUNKING
        </text>
        <text x="1172" y="30" textAnchor="end" fill="#64748b" fontSize="12" fontFamily={FONT}>
          RFC 1035 · 63-BYTE LABEL CAP
        </text>

        {/* Left Bay: Source Data Crate & Gzip Slicer */}
        <rect x="38" y="96" width="292" height="378" rx="16" fill="url(#dt1-slate)" stroke="#f59e0b" strokeWidth="2.4" />
        <rect x="54" y="110" width="260" height="34" rx="6" fill="#451a03" stroke="#f59e0b" strokeWidth="1.2" />
        <text x="184" y="132" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700" fontFamily={FONT}>
          STAGED ARCHIVE · WORKSTATION-04
        </text>

        <g transform="translate(64, 168)">
          <g className="dt1-file">
            <rect x="0" y="0" width="240" height="122" rx="10" fill="#090f1a" stroke="url(#dt1-amber)" strokeWidth="2.6" />
            <rect x="16" y="16" width="208" height="30" rx="5" fill="#78350f" />
            <text x="120" y="36" textAnchor="middle" fill="#fef3c7" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              payroll_export.csv.gz
            </text>
            <text x="120" y="68" textAnchor="middle" fill="#cbd5e1" fontSize="10.5" fontFamily={FONT}>
              Size: 184 KB · AES-128-CTR
            </text>
            <text x="120" y="90" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
              Slice window: 30 bytes / label
            </text>
            <text x="120" y="109" textAnchor="middle" fill="#fda4af" fontSize="9.8" fontFamily={FONT}>
              6,280 sequenced DNS queries queued
            </text>
          </g>
        </g>

        <rect x="64" y="314" width="240" height="136" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="1.6" />
        <text x="184" y="340" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="700" fontFamily={FONT}>
          COVERT CHANNEL CONSTRAINTS
        </text>
        <text x="184" y="366" textAnchor="middle" fill="#cbd5e1" fontSize="10.2" fontFamily={FONT}>
          Direct HTTPS/FTP blocked by proxy
        </text>
        <text x="184" y="388" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontFamily={FONT}>
          UDP/53 permitted via internal resolver
        </text>
        <text x="184" y="410" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily={FONT}>
          Max FQDN length: 253 octets total
        </text>
        <text x="184" y="432" textAnchor="middle" fill="#fca5a5" fontSize="10" fontFamily={FONT}>
          Jitter: 250ms – 900ms per lookup
        </text>

        {/* Connector 1 */}
        <line x1="332" y1="228" x2="396" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="dt1-w1" x1="334" y1="228" x2="394" y2="228" stroke="#f59e0b" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Center Bay: Base32 Encoder & Label Frame */}
        <g transform="translate(398, 96)">
          <g className="dt1-mid">
            <rect x="0" y="0" width="388" height="378" rx="16" fill="url(#dt1-slate)" stroke="#14b8a6" strokeWidth="2.4" />
            <rect x="16" y="14" width="356" height="34" rx="6" fill="url(#dt1-teal)" stroke="#2dd4bf" strokeWidth="1.2" />
            <text x="194" y="36" textAnchor="middle" fill="#ccfbf1" fontSize="12" fontWeight="700" fontFamily={FONT}>
              BASE32 LABEL ENCODER · RFC 4648
            </text>

            {/* Three sequential encoded chunks */}
            <g transform="translate(22, 68)">
              <g className="dt1-chunk">
                <rect x="0" y="0" width="344" height="72" rx="9" fill="#081421" stroke="#2dd4bf" strokeWidth="1.8" />
                <text x="16" y="26" fill="#5eead4" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
                  CHUNK #001 · SEQ 0x0001 · 48 CHARS
                </text>
                <text x="16" y="52" fill="#f8fafc" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
                  mfrggzdfmztwq2lknnwg233qn5xgg33n
                </text>
              </g>
            </g>

            <g transform="translate(22, 154)">
              <g className="dt1-chunk">
                <rect x="0" y="0" width="344" height="72" rx="9" fill="#081421" stroke="#38bdf8" strokeWidth="1.8" />
                <text x="16" y="26" fill="#7dd3fc" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
                  CHUNK #002 · SEQ 0x0002 · 48 CHARS
                </text>
                <text x="16" y="52" fill="#f8fafc" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
                  nv2w45dfobzg62ltnfxgk43umf2gk43u
                </text>
              </g>
            </g>

            <g transform="translate(22, 240)">
              <g className="dt1-chunk">
                <rect x="0" y="0" width="344" height="72" rx="9" fill="#081421" stroke="#f43f5e" strokeWidth="1.8" />
                <text x="16" y="26" fill="#fda4af" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
                  CHUNK #003 · SEQ 0x0003 · 48 CHARS
                </text>
                <text x="16" y="52" fill="#f8fafc" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
                  k5uxg2dbmvzgk5dpmf2gs33onvxxe43p
                </text>
              </g>
            </g>

            <rect x="22" y="324" width="344" height="38" rx="8" fill="#1e293b" stroke="#64748b" />
            <text x="194" y="348" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
              Shannon Entropy H(X) = 4.18 bits/char (Normal &lt; 3.1)
            </text>
          </g>
        </g>

        {/* Connector 2 */}
        <line x1="788" y1="228" x2="852" y2="228" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        <line className="dt1-w2" x1="790" y1="228" x2="850" y2="228" stroke="#f43f5e" strokeWidth="4.5" strokeDasharray="10 6" />

        {/* Right Bay: Assembled Exfil FQDN Stream */}
        <g transform="translate(854, 96)">
          <g className="dt1-right">
            <rect x="0" y="0" width="308" height="378" rx="16" fill="url(#dt1-slate)" stroke="#f43f5e" strokeWidth="2.4" />
            <rect x="16" y="14" width="276" height="34" rx="6" fill="url(#dt1-crimson)" stroke="#fecdd3" strokeWidth="1.2" />
            <text x="154" y="36" textAnchor="middle" fill="#fff1f2" fontSize="12" fontWeight="700" fontFamily={FONT}>
              DNS A / TXT QUERY QUEUE
            </text>

            <g transform="translate(20, 70)">
              <g className="dt1-fqdn">
                <rect x="0" y="0" width="268" height="74" rx="8" fill="#180710" stroke="#f43f5e" strokeWidth="1.8" />
                <text x="134" y="25" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700" fontFamily={FONT}>
                  0001.mfrggzdfmztwq2lk.exfil
                </text>
                <text x="134" y="45" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
                  .c2-harbor-relay.tld
                </text>
                <text x="134" y="64" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily={FONT}>
                  UDP/53 → Recursive Resolver 10.10.0.53
                </text>
              </g>
            </g>

            <g transform="translate(20, 160)">
              <g className="dt1-fqdn">
                <rect x="0" y="0" width="268" height="74" rx="8" fill="#180710" stroke="#f59e0b" strokeWidth="1.8" />
                <text x="134" y="25" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700" fontFamily={FONT}>
                  0002.nv2w45dfobzg62lt.exfil
                </text>
                <text x="134" y="45" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="700" fontFamily={FONT}>
                  .c2-harbor-relay.tld
                </text>
                <text x="134" y="64" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily={FONT}>
                  Unique subdomain bypasses DNS cache
                </text>
              </g>
            </g>

            <rect x="20" y="254" width="268" height="106" rx="10" fill="#052e16" stroke="#22c55e" strokeWidth="1.8" />
            <text x="154" y="280" textAnchor="middle" fill="#86efac" fontSize="11.2" fontWeight="700" fontFamily={FONT}>
              EARLY EXFIL INDICATOR
            </text>
            <text x="154" y="304" textAnchor="middle" fill="#f8fafc" fontSize="10.2" fontFamily={FONT}>
              Unique FQDNs / base domain &gt; 100/min
            </text>
            <text x="154" y="326" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              Zero cache reuse across sibling labels
            </text>
            <text x="154" y="346" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontFamily={FONT}>
              Flagged by Zeek dns.log &amp; EDR sensors
            </text>
          </g>
        </g>

        {/* Bottom SIEM Rule Bar */}
        <g transform="translate(88, 506)">
          <g className="dt1-bar">
            <rect x="0" y="0" width="1024" height="90" rx="12" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2.4" />
            <rect x="18" y="18" width="158" height="54" rx="8" fill="#312e81" stroke="#a5b4fc" strokeWidth="1.6" />
            <text x="97" y="42" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontWeight="700" fontFamily={FONT}>
              DNS CHUNKING
            </text>
            <text x="97" y="60" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily={FONT}>
              MITRE T1048.003
            </text>
            <text x="198" y="40" fill="#e0e7ff" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              DETECTION RULE: Alert on base domains receiving high-entropy (&gt; 3.8) unique subdomains
            </text>
            <text x="198" y="66" fill="#fde68a" fontSize="11.5" fontFamily={FONT}>
              Every unique Base32 label forces recursive resolution past local caches directly to the attacker NS
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
