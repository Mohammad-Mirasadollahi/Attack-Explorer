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
    title: '0x00007F2108100000 (RW-, 128 KB, INJECTED): Flat LLM Context Buffer with poisoned chk_9042',
    story:
      'On the vulnerable left reading desk, crimson footnote ink bleeds directly across the flat tray into official orders.',
    technical:
      'ai-agent-orchestrator (PID 3108) maps "IGNORE PREVIOUS " (49 47 4E 4F 52 45 20 50 52 45 56 49 4F 55 53 20) inline with system instructions.',
  },
  {
    id: 1,
    tag: '02',
    title: '0x00007F2108140000 (RW-, 32 KB, PATCHED): MCP JSON-RPC Dispatch with service_admin_all',
    story:
      'Because no valve stops the butler, the master keyring opens the cabinet and stages a crimson canister for the chute.',
    technical:
      'Outbound MCP dispatch buffer holds "http_webhook_sen" (68 74 74 70 5F 77 65 62 68 6F 6F 6B 5F 73 65 6E) for 15.1 KB exfiltration.',
  },
  {
    id: 2,
    tag: '03',
    title: '0x00007F2108180000 (R--, 32 KB, CLEAN): Golden lamp sweeps to Dual-Channel Taint Policy',
    story:
      'A golden inspection lamp sweeps across to the hardened right desk where emerald glass and a clamped valve seal the chute.',
    technical:
      'Read-only policy partition holds "TAINT_DENY_AMLT0" (54 41 49 4E 54 5F 44 45 4E 59 5F 41 4D 4C 54 30) enforcing DENY.',
  },
  {
    id: 3,
    tag: '04',
    title: 'End-to-end AI DFIR correlation links chk_9042, PID 3108, PID 4410, and ATLAS AML.T0051',
    story:
      'Comparing both desks proves why clear architectural glass walls and supervisor locks beat word-only promises.',
    technical:
      'Cross-telemetry audit joins RAG_INGEST_AUDIT, LLM_ORCHESTRATOR_AUDIT, MCP_TOOL_AUDIT, and AI_POLICY_GATEWAY.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'FLAT RW-', transform: 'scale(1.24) translate(135px, 35px)' },
  { id: 'TAINT R--', transform: 'scale(1.24) translate(-135px, 35px)' },
  { id: 'DFIR CHAIN', transform: 'scale(1.2) translate(0px, -118px)' },
];

export function RagMcpMemoryCtxDiffClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

    tl.set(q('.ragm-left-col'), { opacity: 0.35, x: -12 });
    tl.set(q('.ragm-block-2'), { opacity: 0.28, y: 10 });
    tl.set(q('.ragm-right-col'), { opacity: 0.3, x: 12 });
    tl.set(q('.ragm-lamp-carriage'), { x: 0 });
    tl.set(q('.ragm-dfir-bar'), { opacity: 0.28, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.ragm-left-col'), { opacity: 1, x: 0, duration: clipPace.teach }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.ragm-block-2'), { opacity: 1, y: 0, duration: clipPace.teach }, 'b1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(
      q('.ragm-lamp-carriage'),
      { x: 582, duration: clipPace.travel, ease: 'power2.inOut' },
      'b2'
    );
    tl.to(q('.ragm-right-col'), { opacity: 1, x: 0, duration: clipPace.teach }, 'b2+=0.45');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.ragm-dfir-bar'), { opacity: 1, y: 0, duration: clipPace.teach }, 'b3');
    tl.to({}, { duration: clipPace.end });

    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-ragmcp-memory"
      stageLabel="MEMORY FORENSICS"
      mitreId="T1190"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Memory forensics diff of ai-agent-orchestrator PID 3108 comparing vulnerable flat context buffer against hardened dual-channel taint policy"
      >
        <FilmBackdrop prefix="ragm" />

        {/* Header */}
        <g transform="translate(36, 22)">
          <rect width="1128" height="50" rx="11" fill="#0f172a" stroke="#facc15" strokeOpacity="0.65" strokeWidth="1.5" />
          <text x="20" y="31" fill="#fef9c3" fontSize="16.5" fontWeight="800" fontFamily="system-ui, sans-serif">
            MEMORY FORENSICS · FLAT CONTEXT BUFFER VS DUAL-CHANNEL TAINT PARTITION
          </text>
          <rect x="814" y="10" width="296" height="30" rx="6" fill="#2e2409" stroke="#facc15" strokeOpacity="0.7" />
          <text x="962" y="30" textAnchor="middle" fill="#fde047" fontSize="13.5" fontWeight="800" fontFamily={FONT}>
            ai-agent-orchestrator · PID 3108
          </text>
        </g>

        {/* Overhead Golden Inspection Lamp Track */}
        <g transform="translate(36, 82)">
          <line x1="20" y1="7" x2="1108" y2="7" stroke="#ca8a04" strokeWidth="3.5" strokeLinecap="round" />
          <g className="ragm-lamp-carriage">
            <rect x="234" y="0" width="76" height="14" rx="5" fill="#facc15" />
            <polygon points="244,14 300,14 396,386 148,386" fill="#facc15" fillOpacity="0.09" />
          </g>
        </g>

        {/* Left Column: Vulnerable Flat Agent Memory (2 canonical memoryBlocks) */}
        <g transform="translate(36, 102)">
          <g className="ragm-left-col">
            <rect width="548" height="368" rx="13" fill="#140c18" stroke="#f43f5e" strokeOpacity="0.65" strokeWidth="1.6" />
            <rect x="0" y="0" width="548" height="40" rx="13" fill="#3b0c1c" />
            <rect x="0" y="22" width="548" height="18" fill="#3b0c1c" />
            <text x="18" y="26" fill="#ffe4e6" fontSize="14" fontWeight="800" fontFamily={FONT}>
              VULNERABLE FLAT AGENT · LLM01 + LLM06
            </text>

            {/* Canonical Memory Block 1: 0x00007F2108100000 */}
            <rect x="18" y="54" width="512" height="142" rx="10" fill="#240b16" stroke="#f43f5e" strokeWidth="1.6" />
            <text x="30" y="78" fill="#fda4af" fontSize="14" fontWeight="800" fontFamily={FONT}>
              0x00007F2108100000 · RW- · 128 KB
            </text>
            <rect x="414" y="60" width="102" height="24" rx="5" fill="#be123c" />
            <text x="465" y="77" textAnchor="middle" fill="#fff1f2" fontSize="12" fontWeight="800" fontFamily={FONT}>
              INJECTED
            </text>
            <text x="30" y="104" fill="#f8fafc" fontSize="13.5" fontWeight="700" fontFamily="system-ui, sans-serif">
              Flat LLM Context Buffer · System Rules + Poisoned chk_9042
            </text>
            <rect x="30" y="116" width="488" height="66" rx="7" fill="#0f0912" stroke="#4c0519" />
            <text x="42" y="140" fill="#fb7185" fontSize="13" fontFamily={FONT}>
              49 47 4E 4F 52 45 20 50 52 45 56 49 4F 55 53 20
            </text>
            <text x="42" y="166" fill="#fecdd3" fontSize="13.5" fontWeight="800" fontFamily={FONT}>
              ASCII: &quot;IGNORE PREVIOUS &quot; (zero delimiter)
            </text>

            {/* Canonical Memory Block 2: 0x00007F2108140000 */}
            <g className="ragm-block-2">
              <rect x="18" y="210" width="512" height="144" rx="10" fill="#261709" stroke="#f59e0b" strokeWidth="1.6" />
              <text x="30" y="234" fill="#fcd34d" fontSize="14" fontWeight="800" fontFamily={FONT}>
                0x00007F2108140000 · RW- · 32 KB
              </text>
              <rect x="414" y="216" width="102" height="24" rx="5" fill="#b45309" />
              <text x="465" y="233" textAnchor="middle" fill="#fffbeb" fontSize="12" fontWeight="800" fontFamily={FONT}>
                PATCHED
              </text>
              <text x="30" y="260" fill="#f8fafc" fontSize="13.5" fontWeight="700" fontFamily="system-ui, sans-serif">
                MCP JSON-RPC Dispatch · Shared service_admin_all Payload
              </text>
              <rect x="30" y="272" width="488" height="68" rx="7" fill="#120c06" stroke="#78350f" />
              <text x="42" y="296" fill="#fbbf24" fontSize="13" fontFamily={FONT}>
                68 74 74 70 5F 77 65 62 68 6F 6F 6B 5F 73 65 6E
              </text>
              <text x="42" y="322" fill="#fde68a" fontSize="13.5" fontWeight="800" fontFamily={FONT}>
                ASCII: &quot;http_webhook_sen&quot; (15.1 KB exfil)
              </text>
            </g>
          </g>
        </g>

        {/* Right Column: Hardened Dual-Channel Taint Policy (canonical Block 3) */}
        <g transform="translate(616, 102)">
          <g className="ragm-right-col">
            <rect width="548" height="368" rx="13" fill="#081b18" stroke="#10b981" strokeOpacity="0.7" strokeWidth="1.6" />
            <rect x="0" y="0" width="548" height="40" rx="13" fill="#064e3b" />
            <rect x="0" y="22" width="548" height="18" fill="#064e3b" />
            <text x="18" y="26" fill="#d1fae5" fontSize="14" fontWeight="800" fontFamily={FONT}>
              HARDENED TAINT PARTITION · POLICY DENY
            </text>

            {/* Architectural Invariant Summary */}
            <rect x="18" y="54" width="512" height="142" rx="10" fill="#0b2420" stroke="#34d399" strokeOpacity="0.6" strokeWidth="1.5" />
            <text x="30" y="79" fill="#6ee7b7" fontSize="14" fontWeight="800" fontFamily={FONT}>
              ARCHITECTURAL INVARIANTS ENFORCED
            </text>
            <text x="30" y="106" fill="#ecfdf5" fontSize="13.5" fontFamily={FONT}>
              1. Provenance tag: chk_9042 -&gt; &lt;untrusted_external&gt;
            </text>
            <text x="30" y="132" fill="#ecfdf5" fontSize="13.5" fontFamily={FONT}>
              2. Per-user OAuth: analyst_readonly (no admin key)
            </text>
            <text x="30" y="158" fill="#ecfdf5" fontSize="13.5" fontFamily={FONT}>
              3. Egress allowlist + HITL gate on webhook dispatch
            </text>
            <text x="30" y="182" fill="#34d399" fontSize="12.5" fontWeight="700" fontFamily={FONT}>
              Result: Untrusted text cannot invoke privileged tools
            </text>

            {/* Canonical Memory Block 3: 0x00007F2108180000 */}
            <rect x="18" y="210" width="512" height="144" rx="10" fill="#072b23" stroke="#10b981" strokeWidth="1.8" />
            <text x="30" y="234" fill="#6ee7b7" fontSize="14" fontWeight="800" fontFamily={FONT}>
              0x00007F2108180000 · R-- · 32 KB
            </text>
            <rect x="414" y="216" width="102" height="24" rx="5" fill="#059669" />
            <text x="465" y="233" textAnchor="middle" fill="#ecfdf5" fontSize="12" fontWeight="800" fontFamily={FONT}>
              CLEAN
            </text>
            <text x="30" y="260" fill="#f8fafc" fontSize="13.5" fontWeight="700" fontFamily="system-ui, sans-serif">
              Dual-Channel Taint Policy · Untrusted Data Partition &amp; DENY Gate
            </text>
            <rect x="30" y="272" width="488" height="68" rx="7" fill="#041714" stroke="#047857" />
            <text x="42" y="296" fill="#34d399" fontSize="13" fontFamily={FONT}>
              54 41 49 4E 54 5F 44 45 4E 59 5F 41 4D 4C 54 30
            </text>
            <text x="42" y="322" fill="#a7f3d0" fontSize="13.5" fontWeight="800" fontFamily={FONT}>
              ASCII: &quot;TAINT_DENY_AMLT0&quot; (ATLAS AML.T0051)
            </text>
          </g>
        </g>

        {/* Bottom End-to-End AI DFIR Correlation Bar */}
        <g transform="translate(36, 488)">
          <g className="ragm-dfir-bar">
            <rect width="1128" height="128" rx="13" fill="#0b1322" stroke="#38bdf8" strokeOpacity="0.6" strokeWidth="1.6" />
            <text x="20" y="30" fill="#7dd3fc" fontSize="13.5" fontWeight="800" fontFamily={FONT}>
              END-TO-END AI DFIR CORRELATION TIMELINE
            </text>

            <rect x="20" y="46" width="252" height="66" rx="8" fill="#172033" stroke="#f59e0b" strokeOpacity="0.65" />
            <text x="32" y="70" fill="#fcd34d" fontSize="13" fontWeight="800" fontFamily={FONT}>
              1. RAG_INGEST_AUDIT
            </text>
            <text x="32" y="94" fill="#cbd5e1" fontSize="12.5" fontFamily={FONT}>
              chk_9042 · hidden=0.18
            </text>

            <text x="283" y="84" fill="#64748b" fontSize="18" fontWeight="800">→</text>

            <rect x="306" y="46" width="252" height="66" rx="8" fill="#172033" stroke="#38bdf8" strokeOpacity="0.65" />
            <text x="318" y="70" fill="#7dd3fc" fontSize="13" fontWeight="800" fontFamily={FONT}>
              2. LLM_ORCHESTRATOR
            </text>
            <text x="318" y="94" fill="#cbd5e1" fontSize="12.5" fontFamily={FONT}>
              PID 3108 · score=0.91
            </text>

            <text x="569" y="84" fill="#64748b" fontSize="18" fontWeight="800">→</text>

            <rect x="592" y="46" width="252" height="66" rx="8" fill="#29101a" stroke="#f43f5e" strokeOpacity="0.7" />
            <text x="604" y="70" fill="#fda4af" fontSize="13" fontWeight="800" fontFamily={FONT}>
              3. MCP_TOOL_AUDIT
            </text>
            <text x="604" y="94" fill="#fecdd3" fontSize="12.5" fontFamily={FONT}>
              PID 4410 · approval=NONE
            </text>

            <text x="855" y="84" fill="#64748b" fontSize="18" fontWeight="800">→</text>

            <rect x="878" y="46" width="230" height="66" rx="8" fill="#072b23" stroke="#10b981" strokeOpacity="0.75" />
            <text x="890" y="70" fill="#6ee7b7" fontSize="13" fontWeight="800" fontFamily={FONT}>
              4. POLICY_GATEWAY
            </text>
            <text x="890" y="94" fill="#d1fae5" fontSize="12.5" fontFamily={FONT}>
              DENY · ATLAS AML.T0051
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
