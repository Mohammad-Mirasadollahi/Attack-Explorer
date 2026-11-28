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
    title: 'Bind the MS-DRSR replication interface from a non-DC workstation',
    story: 'An ordinary workstation opens the elevated controller-to-controller bridge over RPC and presents its forged replication permission.',
    technical: 'DCE-RPC bind to DRSUAPI UUID e3514235-4b06-11d1-ab04-00c04fc2dcd2 from 10.20.14.88 to CORP-DC01:49155.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Pull krbtgt hashes directly from LSASS memory via DRSGetNCChanges',
    story: 'The domain controller streams the master krbtgt hash straight out of live memory back across the wire without reading the disk vault.',
    technical: 'Opnum 3 (IDL_DRSGetNCChanges) returns krbtgt NTLM + AES-256 keys from lsass.exe (ntdsai.dll) RAM.',
  },
  {
    id: 2,
    tag: '03',
    title: 'Verify zero NTDS.dit disk I/O while Zeek flags the non-DC RPC peer',
    story: 'Because the disk file stays completely untouched, endpoint disk monitors stay quiet — only the network tap catches the rogue source IP.',
    technical: 'NTDS.dit disk reads = 0; Zeek dce_rpc.log raises alert for non-DC source IP calling DRSGetNCChanges.',
  },
];

const CAMERAS: ClipCamera[] = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'RPC BRIDGE', transform: 'scale(1.38) translate(0%, 8%)' },
  { id: 'LSASS RAM', transform: 'scale(1.4) translate(-16%, 6%)' },
  { id: 'ZEEK TAP', transform: 'scale(1.36) translate(0%, -14%)' },
];

export function DcsyncStep2DrsrClip() {
  const build = useCallback(({ q, setBeat }: ClipTimelineApi) => {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });

    gsap.set(q('.dc2-req-pkt'), { x: 0, opacity: 0 });
    gsap.set(q('.dc2-resp-pkt'), { x: 0, opacity: 0 });
    gsap.set(q('.dc2-ram-glow'), { opacity: 0 });
    gsap.set(q('.dc2-zero-lock'), { opacity: 0, scale: 0.9 });
    gsap.set(q('.dc2-zeek-alert'), { opacity: 0, y: 14 });

    tl.addLabel('beat0', 0)
      .call(() => setBeat(0), [], 'beat0')
      .to(q('.dc2-req-pkt'), { opacity: 1, duration: 0.3 }, 'beat0+=0.3')
      .to(q('.dc2-req-pkt'), { x: 430, duration: clipPace.travel, ease: 'power2.inOut' }, 'beat0+=0.45')
      .addLabel('beat1', '+=0.1')
      .call(() => setBeat(1), [], 'beat1')
      .to(q('.dc2-ram-glow'), { opacity: 1, duration: clipPace.repeat }, 'beat1')
      .to(q('.dc2-resp-pkt'), { opacity: 1, duration: 0.25 }, 'beat1+=0.25')
      .to(q('.dc2-resp-pkt'), { x: -430, duration: clipPace.teach, ease: 'power2.inOut' }, 'beat1+=0.4')
      .addLabel('beat2', '-=0.4')
      .call(() => setBeat(2), [], 'beat2')
      .to(q('.dc2-zero-lock'), { opacity: 1, scale: 1, duration: clipPace.repeat, transformOrigin: 'center center' }, 'beat2')
      .to(q('.dc2-zeek-alert'), { opacity: 1, y: 0, duration: clipPace.teach, ease: 'power3.out' }, 'beat2+=0.4')
      .to({}, { duration: clipPace.end });

    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-dcsync-step2"
      stageLabel="STEP #2"
      mitreId="T1003.006"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg viewBox="0 0 1200 640" className="h-full w-full select-none">
        <FilmBackdrop prefix="dc2" />
        <defs>
          <linearGradient id="dc2-metal" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#090e18" />
          </linearGradient>
          <linearGradient id="dc2-bridge" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0c4a6e" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#082f49" stopOpacity="0.22" />
          </linearGradient>
          <radialGradient id="dc2-platter" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="55%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#0f172a" />
          </radialGradient>
        </defs>

        {/* Left Chassis: Non-DC Rogue Workstation (WKS-FIN-09) */}
        <g>
          <rect x="44" y="96" width="290" height="396" rx="16" fill="url(#dc2-metal)" stroke="#f43f5e" strokeWidth="2" />
          <rect x="62" y="114" width="254" height="44" rx="8" fill="#4c0519" stroke="#fb7185" />
          <text x="189" y="142" textAnchor="middle" fill="#fff1f2" fontSize="14" fontWeight="800" fontFamily="ui-monospace, monospace">
            WKS-FIN-09 (10.20.14.88)
          </text>
          <text x="66" y="188" fill="#fda4af" fontSize="12.5" fontWeight="700" fontFamily="ui-monospace, monospace">
            NON-DC WORKSTATION
          </text>
          <text x="66" y="212" fill="#cbd5e1" fontSize="12" fontFamily="ui-monospace, monospace">
            Token: CORP\svc_dir_sync
          </text>
          <rect x="62" y="238" width="254" height="106" rx="10" fill="#130912" stroke="#9f1239" />
          <text x="76" y="264" fill="#fde047" fontSize="12" fontWeight="700" fontFamily="ui-monospace, monospace">
            RPC CALL PAYLOAD:
          </text>
          <text x="76" y="288" fill="#f8fafc" fontSize="11.5" fontFamily="ui-monospace, monospace">
            UUID: e3514235-4b06-11d1...
          </text>
          <text x="76" y="310" fill="#fb7185" fontSize="11.5" fontFamily="ui-monospace, monospace">
            Opnum 3: DRSGetNCChanges
          </text>
          <text x="76" y="330" fill="#94a3b8" fontSize="11" fontFamily="ui-monospace, monospace">
            Port: TCP/135 -&gt; TCP/49668
          </text>

          <rect x="62" y="366" width="254" height="104" rx="10" fill="#0b1322" stroke="#334155" />
          <text x="76" y="394" fill="#fbbf24" fontSize="12" fontWeight="800" fontFamily="ui-monospace, monospace">
            CAPTURED REPLICATION KEY
          </text>
          <text x="76" y="420" fill="#e2e8f0" fontSize="11.5" fontFamily="ui-monospace, monospace">
            krbtgt NTLM: 9f4e2a...8c11
          </text>
          <text x="76" y="446" fill="#fda4af" fontSize="11.5" fontFamily="ui-monospace, monospace">
            Zero binaries dropped on DC
          </text>
        </g>

        {/* Elevated Glass RPC Bridge Corridor (Center) */}
        <g>
          <rect x="334" y="132" width="490" height="176" rx="10" fill="url(#dc2-bridge)" stroke="#38bdf8" strokeWidth="1.6" />
          <text x="579" y="156" textAnchor="middle" fill="#7dd3fc" fontSize="12.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            ENCRYPTED MS-DRSR RPC BRIDGE (TCP/49668)
          </text>
          {/* Forward Request Rail */}
          <line x1="354" y1="202" x2="804" y2="202" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="8 6" />
          {/* Return Hash Stream Rail */}
          <line x1="804" y1="262" x2="354" y2="262" stroke="#fb7185" strokeWidth="2.5" strokeDasharray="8 6" />

          {/* Moving Request Packet */}
          <g transform="translate(362, 184)">
            <g className="dc2-req-pkt">
              <rect x="0" y="0" width="142" height="36" rx="8" fill="#0369a1" stroke="#7dd3fc" strokeWidth="1.6" />
              <text x="71" y="23" textAnchor="middle" fill="#f8fafc" fontSize="11.5" fontWeight="800" fontFamily="ui-monospace, monospace">
                Opnum 3 · REQ
              </text>
            </g>
          </g>

          {/* Moving Returned Secret Hash Packet */}
          <g transform="translate(658, 244)">
            <g className="dc2-resp-pkt">
              <rect x="0" y="0" width="146" height="36" rx="8" fill="#9f1239" stroke="#fda4af" strokeWidth="1.6" />
              <text x="73" y="23" textAnchor="middle" fill="#fff1f2" fontSize="11.5" fontWeight="800" fontFamily="ui-monospace, monospace">
                krbtgt NTLM
              </text>
            </g>
          </g>
        </g>

        {/* Inline Wire-Tap Sensor Below RPC Bridge */}
        <g className="dc2-zeek-alert">
          <line x1="579" y1="308" x2="579" y2="362" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="4 4" />
          <rect x="382" y="362" width="394" height="128" rx="14" fill="#181208" stroke="#f59e0b" strokeWidth="1.8" />
          <text x="404" y="390" fill="#fbbf24" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace" className="log-line">
            ZEEK / SURICATA INLINE WIRE TAP
          </text>
          <text x="404" y="416" fill="#f8fafc" fontSize="12" fontFamily="ui-monospace, monospace" className="log-line">
            dce_rpc.log: drsuapi::DRSGetNCChanges
          </text>
          <text x="404" y="440" fill="#fb7185" fontSize="12" fontFamily="ui-monospace, monospace" className="log-line">
            src_ip 10.20.14.88 NOT IN DC_SUBNET_ROSTER
          </text>
          <text x="404" y="468" fill="#34d399" fontSize="11.5" fontWeight="700" fontFamily="ui-monospace, monospace" className="clip-label">
            HIGH-FIDELITY NETWORK DETECTION
          </text>
        </g>

        {/* Right Tower: CORP-DC01 Split Architecture (Top RAM vs Bottom Disk Platter) */}
        <g>
          <rect x="824" y="96" width="332" height="396" rx="16" fill="url(#dc2-metal)" stroke="#38bdf8" strokeWidth="2" />
          <rect x="842" y="114" width="296" height="40" rx="8" fill="#082f49" stroke="#38bdf8" />
          <text x="990" y="139" textAnchor="middle" fill="#e0f2fe" fontSize="14" fontWeight="800" fontFamily="ui-monospace, monospace">
            CORP-DC01 · INTERNAL SPLIT
          </text>

          {/* Upper Bay: Active LSASS.EXE RAM (Serving Replication Directly) */}
          <rect x="842" y="168" width="296" height="132" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          <rect className="dc2-ram-glow" x="842" y="168" width="296" height="132" rx="12" fill="#be123c" fillOpacity="0.24" stroke="#fb7185" strokeWidth="2.2" />
          <text x="860" y="196" fill="#38bdf8" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace">
            LSASS.EXE · ntdsai.dll (RAM)
          </text>
          <text x="860" y="222" fill="#e2e8f0" fontSize="12" fontFamily="ui-monospace, monospace">
            Serves DRSGetNCChanges over RPC
          </text>
          <text x="860" y="246" fill="#fda4af" fontSize="12" fontFamily="ui-monospace, monospace">
            Streams krbtgt + DA secrets
          </text>
          <text x="860" y="274" fill="#fde68a" fontSize="11.5" fontFamily="ui-monospace, monospace" className="cutaway-guts">
            No remote process injection on DC!
          </text>

          {/* Lower Bay: Untouched NTDS.dit Disk Platter (0 I/O Lock) */}
          <rect x="842" y="318" width="296" height="156" rx="12" fill="#09101d" stroke="#334155" strokeWidth="1.5" />
          <circle cx="914" cy="396" r="46" fill="url(#dc2-platter)" stroke="#64748b" strokeWidth="2" />
          <circle cx="914" cy="396" r="14" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.8" />
          <text x="976" y="362" fill="#94a3b8" fontSize="12.5" fontWeight="800" fontFamily="ui-monospace, monospace">
            NTDS.dit DISK FILE
          </text>
          <text x="976" y="388" fill="#64748b" fontSize="11.5" fontFamily="ui-monospace, monospace">
            No VSS Shadow Copy
          </text>
          <text x="976" y="410" fill="#64748b" fontSize="11.5" fontFamily="ui-monospace, monospace">
            No ntdsutil / File Read
          </text>
          <g className="dc2-zero-lock">
            <rect x="976" y="424" width="144" height="32" rx="6" fill="#064e3b" stroke="#10b981" strokeWidth="1.6" />
            <text x="1048" y="445" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="800" fontFamily="ui-monospace, monospace">
              0 DISK I/O · CLEAN
            </text>
          </g>
        </g>

        {/* Bottom Footplate */}
        <g className="clip-label">
          <rect x="44" y="528" width="1112" height="58" rx="12" fill="#0b1322" stroke="#334155" strokeWidth="1.4" />
          <text x="72" y="562" fill="#e2e8f0" fontSize="13.5" fontWeight="700" fontFamily="ui-monospace, monospace">
            FORENSIC REALITY: DCSync extracts credentials cleanly over RPC from RAM — disk-based NTDS.dit alerts stay completely silent.
          </text>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
