'use client';

import { useCallback } from 'react';
import gsap from 'gsap';
import {
  AnimeClipStage,
  type ClipBeat,
  type ClipCamera,
  type ClipTimelineApi,
} from '../../AnimeClipStage';
import { FilmBackdrop } from '../../FilmBackdrop';
import { clipPace } from '../../clipPace';

const BEATS: ClipBeat[] = [
  {
    id: 0,
    tag: '01',
    title: 'Inspect the vulnerable RC4-HMAC (0x17) Kerberos ticket in LSASS RAM',
    story: 'Under the left microscope lens, the cached service ticket uses unsalted legacy RC4 with an extractable human password.',
    technical: 'LSASS Kerberos ticket cache holds etype 0x17 (RC4-HMAC-MD5) encrypted with static MD4 NTLM hash.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Sweep the optical cipher strength analyzer across both memory banks',
    story: 'The precision optical bridge glides right, contrasting offline crackability against 4,096-round PBKDF2 key derivation.',
    technical: 'Analyzer compares 1.42 GH/s RC4 cracking against PBKDF2-SHA1 + AES-256-CTS-HMAC-SHA1-96.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Verify AES-256 (0x12) + 120-character rotating gMSA defense',
    story: 'On the right plate, an automatically rotated 120-character machine secret makes offline brute-forcing mathematically impossible.',
    technical: 'etype 0x12 (AES256-CTS-HMAC-SHA1-96) + msDS-GroupManagedServiceAccount 30-day automatic key rotation.',
  },
];

const CAMERAS: ClipCamera[] = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'RC4 0x17', transform: 'scale(1.38) translate(16%, 4%)' },
  { id: 'AES 0x12', transform: 'scale(1.38) translate(-16%, 4%)' },
  { id: 'VERDICT', transform: 'scale(1.34) translate(0%, -18%)' },
];

export function KerbMemoryRc4AesDiffClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });

    gsap.set(q('.km-scanner'), { x: 0 });
    gsap.set(q('.km-weak-meter'), { scaleX: 0.12, transformOrigin: 'left center' });
    gsap.set(q('.km-strong-meter'), { scaleX: 0.12, transformOrigin: 'left center' });
    gsap.set(q('.km-verdict'), { opacity: 0, y: 14 });

    tl.addLabel('beat0', 0)
      .call(() => setBeat(0), [], 'beat0')
      .to(q('.km-weak-meter'), { scaleX: 0.94, duration: clipPace.repeat }, 'beat0+=0.35')
      .addLabel('beat1', '+=0.25')
      .call(() => setBeat(1), [], 'beat1')
      .to(q('.km-scanner'), { x: 540, duration: clipPace.teach, ease: 'power2.inOut' }, 'beat1')
      .addLabel('beat2', '-=0.5')
      .call(() => setBeat(2), [], 'beat2')
      .to(q('.km-strong-meter'), { scaleX: 1, duration: clipPace.teach }, 'beat2')
      .to(q('.km-verdict'), { opacity: 1, y: 0, duration: clipPace.repeat, ease: 'power3.out' }, '+=0.15')
      .to({}, { duration: clipPace.end });

    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-kerb-memory"
      stageLabel="MEMORY FORENSICS"
      mitreId="T1558.003"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="h-full w-full select-none">
        <FilmBackdrop prefix="km" />
        <defs>
          <linearGradient id="km-chamber" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#090d16" />
          </linearGradient>
        </defs>

        {/* Overhead Optical Analyzer Track */}
        <rect x="52" y="52" width="1096" height="12" rx="6" fill="#334155" stroke="#64748b" />

        {/* Left Microscope Plate: Vulnerable RC4-HMAC (0x17) */}
        <g>
          <rect x="52" y="98" width="516" height="394" rx="16" fill="url(#km-chamber)" stroke="#f43f5e" strokeWidth="2.2" />
          <rect x="70" y="116" width="480" height="46" rx="10" fill="#4c0519" stroke="#fb7185" />
          <text x="310" y="144" textAnchor="middle" fill="#fff1f2" fontSize="14.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            WEAK CACHE · 0x7FF9B4100000 (RC4 0x17)
          </text>

          <rect x="70" y="182" width="480" height="122" rx="10" fill="#150a10" stroke="#9f1239" />
          <text x="88" y="210" fill="#fb7185" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace">
            ETYPE 23 (0x17) · RC4-HMAC-MD5
          </text>
          <text x="88" y="236" fill="#fde68a" fontSize="12" fontFamily="ui-monospace, monospace">
            Key Derivation: Unsalted MD4(UTF16(Password))
          </text>
          <text x="88" y="262" fill="#fda4af" fontSize="12" fontFamily="ui-monospace, monospace">
            GPU Crack Rate: 1.42 GH/s (Winter2024!SQL -&gt; 6s)
          </text>
          <text x="88" y="288" fill="#cbd5e1" fontSize="11.5" fontFamily="ui-monospace, monospace" className="cutaway-guts">
            KerbRetrieveEncodedTicketMessage exports raw RAM blob
          </text>

          {/* Crackability Gauge Bar */}
          <text x="72" y="338" fill="#fda4af" fontSize="12" fontWeight="800" fontFamily="ui-monospace, monospace">
            OFFLINE CRACK RISK: CRITICAL (98%)
          </text>
          <rect x="70" y="352" width="480" height="24" rx="6" fill="#0f172a" stroke="#475569" />
          <rect className="km-weak-meter" x="74" y="356" width="472" height="16" rx="4" fill="#e11d48" />

          <rect x="70" y="398" width="480" height="72" rx="10" fill="#2b0812" stroke="#f43f5e" />
          <text x="310" y="440" textAnchor="middle" fill="#fecdd3" fontSize="13.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            VERDICT: TRIVIALLY CRACKABLE OFFLINE
          </text>
        </g>

        {/* Right Microscope Plate: Hardened AES-256 (0x12) + 120-Char gMSA */}
        <g>
          <rect x="632" y="98" width="516" height="394" rx="16" fill="url(#km-chamber)" stroke="#10b981" strokeWidth="2.2" />
          <rect x="650" y="116" width="480" height="46" rx="10" fill="#064e3b" stroke="#34d399" />
          <text x="890" y="144" textAnchor="middle" fill="#ecfdf5" fontSize="14.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            HARDENED · 0x7FF9B4200000 (AES-256 0x12)
          </text>

          <rect x="650" y="182" width="480" height="122" rx="10" fill="#061e17" stroke="#059669" />
          <text x="668" y="210" fill="#34d399" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace">
            ETYPE 18 (0x12) · AES256-CTS-HMAC-SHA1-96
          </text>
          <text x="668" y="236" fill="#a7f3d0" fontSize="12" fontFamily="ui-monospace, monospace">
            Key Derivation: 4,096x Salted PBKDF2-SHA1
          </text>
          <text x="668" y="262" fill="#7dd3fc" fontSize="12" fontFamily="ui-monospace, monospace">
            Secret: 120-Char Auto-Rotated gMSA (Every 30d)
          </text>
          <text x="668" y="288" fill="#cbd5e1" fontSize="11.5" fontFamily="ui-monospace, monospace" className="cutaway-guts">
            msDS-SupportedEncryptionTypes = 0x18 (AES only)
          </text>

          {/* Defense Strength Gauge Bar */}
          <text x="652" y="338" fill="#6ee7b7" fontSize="12" fontWeight="800" fontFamily="ui-monospace, monospace">
            OFFLINE RESISTANCE: MAXIMUM (INFEASIBLE)
          </text>
          <rect x="650" y="352" width="480" height="24" rx="6" fill="#0f172a" stroke="#475569" />
          <rect className="km-strong-meter" x="654" y="356" width="472" height="16" rx="4" fill="#10b981" />

          <rect x="650" y="398" width="480" height="72" rx="10" fill="#052e22" stroke="#10b981" />
          <text x="890" y="440" textAnchor="middle" fill="#a7f3d0" fontSize="13.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            VERDICT: STOPS OFFLINE HASHCAT COLD
          </text>
        </g>

        {/* Overhead Moving Optical Scanner */}
        <g transform="translate(260, 42)">
          <g className="km-scanner">
            <rect x="0" y="0" width="116" height="34" rx="8" fill="#0284c7" stroke="#7dd3fc" strokeWidth="1.6" />
            <text x="58" y="22" textAnchor="middle" fill="#f0f9ff" fontSize="11.5" fontWeight="900" fontFamily="ui-monospace, monospace">
              ETYPE DIFF
            </text>
            <rect x="55" y="34" width="6" height="432" fill="#38bdf8" fillOpacity="0.62" filter="url(#km-soft-glow)" />
          </g>
        </g>

        {/* Bottom Verdict */}
        <g className="km-verdict">
          <rect x="52" y="518" width="1096" height="68" rx="14" fill="#0b1322" stroke="#10b981" strokeWidth="1.8" />
          <text x="600" y="558" textAnchor="middle" fill="#ecfdf5" fontSize="14" fontWeight="800" fontFamily="ui-monospace, monospace" className="clip-label">
            MEMORY DIFF: Eliminating RC4 (0x17) and migrating SPN accounts to 120-char AES-256 gMSAs neutralizes Kerberoasting.
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
