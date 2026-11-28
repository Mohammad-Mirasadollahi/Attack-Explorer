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
    title: 'Inspect the exposed LSASS security descriptor memory plate',
    story: 'On the left, live controller memory still holds a rogue permission entry allowing a regular service account to act like a peer vault.',
    technical: 'lsass.exe (ntdsai.dll) RAM holds non-DC ACE for svc_helpdesk_adm granting 1131f6aa & 1131f6ad.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Sweep the precision optical audit caliper across both memory states',
    story: 'An overhead brass caliper glides across the divider, contrasting the exposed descriptor against the hardened baseline.',
    technical: 'Memory diff compares AccessCheck() evaluation on IDL_DRSGetNCChanges (Opnum 3) before vs. after remediation.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Confirm DC-only hardened ACL plate rejecting non-controller peers',
    story: 'On the right, only verified Domain Controllers hold replication badges and any side-street request is rejected immediately.',
    technical: 'Hardened nTSecurityDescriptor restricts replication strictly to S-1-5-9; rogue callers receive STATUS_ACCESS_DENIED.',
  },
];

const CAMERAS: ClipCamera[] = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'EXPOSED RAM', transform: 'scale(1.38) translate(16%, 4%)' },
  { id: 'HARDENED RAM', transform: 'scale(1.38) translate(-16%, 4%)' },
  { id: 'VERDICT BAR', transform: 'scale(1.34) translate(0%, -18%)' },
];

export function DcsyncMemoryAclDiffClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });

    gsap.set(q('.dm-caliper'), { x: 0 });
    gsap.set(q('.dm-left-alert'), { opacity: 0.35 });
    gsap.set(q('.dm-right-shield'), { opacity: 0.35 });
    gsap.set(q('.dm-summary'), { opacity: 0, y: 14 });

    tl.addLabel('beat0', 0)
      .call(() => setBeat(0), [], 'beat0')
      .to(q('.dm-left-alert'), { opacity: 1, duration: clipPace.repeat }, 'beat0+=0.35')
      .addLabel('beat1', '+=0.25')
      .call(() => setBeat(1), [], 'beat1')
      .to(q('.dm-caliper'), { x: 540, duration: clipPace.teach, ease: 'power2.inOut' }, 'beat1')
      .addLabel('beat2', '-=0.5')
      .call(() => setBeat(2), [], 'beat2')
      .to(q('.dm-right-shield'), { opacity: 1, duration: clipPace.teach }, 'beat2')
      .to(q('.dm-summary'), { opacity: 1, y: 0, duration: clipPace.repeat, ease: 'power3.out' }, '+=0.15')
      .to({}, { duration: clipPace.end });

    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-dcsync-memory"
      stageLabel="MEMORY DIFF"
      mitreId="T1003.006"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="h-full w-full select-none">
        <FilmBackdrop prefix="dm" />
        <defs>
          <linearGradient id="dm-plate" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#090d16" />
          </linearGradient>
        </defs>

        {/* Overhead Caliper Rail */}
        <rect x="52" y="54" width="1096" height="12" rx="6" fill="#334155" stroke="#64748b" />

        {/* Left Plate: Exposed LSASS Memory Region */}
        <g>
          <rect x="52" y="102" width="516" height="392" rx="16" fill="url(#dm-plate)" stroke="#f43f5e" strokeWidth="2.2" />
          <rect x="70" y="120" width="480" height="48" rx="10" fill="#4c0519" stroke="#fb7185" />
          <text x="310" y="149" textAnchor="middle" fill="#fff1f2" fontSize="14.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            VULNERABLE · 0x7FF9D1100000
          </text>

          <g className="dm-left-alert">
            <rect x="70" y="186" width="480" height="86" rx="10" fill="#1e0a12" stroke="#e11d48" />
            <text x="90" y="214" fill="#fb7185" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace">
              ALLOW ACE: CORP\svc_dir_sync
            </text>
            <text x="90" y="238" fill="#fde68a" fontSize="12" fontFamily="ui-monospace, monospace">
              ObjectType: 1131f6aa + 1131f6ad
            </text>
            <text x="90" y="260" fill="#fda4af" fontSize="11.5" fontFamily="ui-monospace, monospace">
              AccessMask: 0x100 (Control Access)
            </text>
          </g>

          <rect x="70" y="290" width="480" height="90" rx="10" fill="#0c1220" stroke="#334155" />
          <text x="90" y="318" fill="#94a3b8" fontSize="12" fontWeight="700" fontFamily="ui-monospace, monospace">
            IN-MEMORY EXPOSURE (ntdsai.dll)
          </text>
          <text x="90" y="344" fill="#fca5a5" fontSize="12" fontFamily="ui-monospace, monospace">
            DRSGetNCChanges returns krbtgt hash directly
          </text>
          <text x="90" y="366" fill="#cbd5e1" fontSize="11.5" fontFamily="ui-monospace, monospace" className="cutaway-guts">
            0x7FF9D1100040: 01 00 14 80 [ROGUE SID MATCH]
          </text>

          <rect x="70" y="400" width="480" height="72" rx="10" fill="#2b0812" stroke="#f43f5e" />
          <text x="310" y="442" textAnchor="middle" fill="#fecdd3" fontSize="13.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            RESULT: FULL FOREST COMPROMISE VIA RPC
          </text>
        </g>

        {/* Right Plate: Hardened LSASS Memory Region */}
        <g>
          <rect x="632" y="102" width="516" height="392" rx="16" fill="url(#dm-plate)" stroke="#10b981" strokeWidth="2.2" />
          <rect x="650" y="120" width="480" height="48" rx="10" fill="#064e3b" stroke="#34d399" />
          <text x="890" y="149" textAnchor="middle" fill="#ecfdf5" fontSize="14.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            HARDENED · 0x7FF9D1280000
          </text>

          <g className="dm-right-shield">
            <rect x="650" y="186" width="480" height="86" rx="10" fill="#06221a" stroke="#10b981" />
            <text x="670" y="214" fill="#34d399" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace">
              STRICT ACL: ENTERPRISE DCs ONLY (S-1-5-9)
            </text>
            <text x="670" y="238" fill="#a7f3d0" fontSize="12" fontFamily="ui-monospace, monospace">
              Non-DC Replication ACEs: 0 (Purged)
            </text>
            <text x="670" y="260" fill="#7dd3fc" fontSize="11.5" fontFamily="ui-monospace, monospace">
              krbtgt KVNO: v3 (Double Rotated)
            </text>
          </g>

          <rect x="650" y="290" width="480" height="90" rx="10" fill="#0c1220" stroke="#334155" />
          <text x="670" y="318" fill="#94a3b8" fontSize="12" fontWeight="700" fontFamily="ui-monospace, monospace">
            IN-MEMORY ENFORCEMENT (ntdsai.dll)
          </text>
          <text x="670" y="344" fill="#6ee7b7" fontSize="12" fontFamily="ui-monospace, monospace">
            Unprivileged DRSGetNCChanges -&gt; ACCESS_DENIED
          </text>
          <text x="670" y="366" fill="#cbd5e1" fontSize="11.5" fontFamily="ui-monospace, monospace" className="cutaway-guts">
            0x7FF9D1280040: 01 00 14 80 [S-1-5-9 VERIFIED]
          </text>

          <rect x="650" y="400" width="480" height="72" rx="10" fill="#052e22" stroke="#10b981" />
          <text x="890" y="442" textAnchor="middle" fill="#a7f3d0" fontSize="13.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            RESULT: PEER DC REPLICATION LOCKED TIGHT
          </text>
        </g>

        {/* Sweeping Precision Optical Caliper Carriage */}
        <g transform="translate(260, 44)">
          <g className="dm-caliper">
            <rect x="0" y="0" width="110" height="34" rx="8" fill="#d97706" stroke="#fef08a" strokeWidth="1.6" />
            <text x="55" y="22" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="900" fontFamily="ui-monospace, monospace">
              AUDIT SCAN
            </text>
            <rect x="52" y="34" width="6" height="432" fill="#fbbf24" fillOpacity="0.65" filter="url(#dm-soft-glow)" />
          </g>
        </g>

        {/* Bottom Diff Summary */}
        <g className="dm-summary">
          <rect x="52" y="520" width="1096" height="68" rx="14" fill="#0b1322" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="600" y="560" textAnchor="middle" fill="#e0f2fe" fontSize="14" fontWeight="800" fontFamily="ui-monospace, monospace" className="clip-label">
            MEMORY DIFF: Restricting cached nTSecurityDescriptor ACEs to Enterprise DCs blocks DCSync at the kernel RPC check.
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
