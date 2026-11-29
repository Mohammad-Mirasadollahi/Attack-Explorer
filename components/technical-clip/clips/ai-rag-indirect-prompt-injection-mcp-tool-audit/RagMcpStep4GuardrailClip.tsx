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
    title: 'Dual-channel taint envelope seals chk_9042 inside <untrusted_external> data-only bounds',
    story:
      'A tall emerald glass divider drops between the head librarian rulebook and the outside vendor catalog.',
    technical:
      'Orchestrator attaches immutable untrusted_external provenance tags to chk_9042 so data tokens cannot elevate privileges.',
  },
  {
    id: 1,
    tag: '02',
    title: 'Per-user OAuth RBAC replaces service_admin_all with user_oauth_scope=analyst_readonly',
    story:
      'The master executive keyring is retired; the butler can only open drawers matching the caller employee badge.',
    technical:
      'MCP server enforces per-user OAuth delegation, immediately denying read_secret_kb("board_mna_2025") for analyst_readonly.',
  },
  {
    id: 2,
    tag: '03',
    title: 'ai-policy-gw-01 clamps http_webhook_send and returns DENY (TAINTED_CONTEXT_TOOL_ESCALATION)',
    story:
      'Heavy emerald supervisor jaws clamp shut around the exterior brass chute the instant an unapproved dispatch is attempted.',
    technical:
      'mcp-policy-enforcer enforces domain allowlists and HITL gates, returning DENY with zero bytes exfiltrated.',
  },
  {
    id: 3,
    tag: '04',
    title: 'AIPolicyGatewayLogs KQL emits ATLAS AML.T0051 naming chk_9042 for immediate purge',
    story:
      'The emerald librarian incident bell chimes cleanly, pointing staff straight to the tampered catalog to remove.',
    technical:
      'Structured SIEM telemetry tags mitre_atlas=AML.T0051 and taint_source=chk_9042 (vendor_docs/q2-pricing.pdf).',
  },
];

const CAMERAS = [
  { id: 'WIDE', transform: 'scale(1)' },
  { id: 'TAINT WALL', transform: 'scale(1.26) translate(160px, 75px)' },
  { id: 'POLICY GATE', transform: 'scale(1.22) translate(0px, -25px)' },
  { id: 'ATLAS KQL', transform: 'scale(1.2) translate(0px, -115px)' },
];

export function RagMcpStep4GuardrailClip() {
  const build = useCallback(({ root, setBeat }: ClipTimelineApi) => {
    const q = (sel: string) => root.querySelectorAll(sel);
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

    tl.set(q('.rag4-p1'), { opacity: 0.35, y: 10 });
    tl.set(q('.rag4-emerald-wall'), { scaleY: 0, transformOrigin: 'top center' });
    tl.set(q('.rag4-p2'), { opacity: 0.3, y: 12 });
    tl.set(q('.rag4-p3'), { opacity: 0.3, y: 12 });
    tl.set(q('.rag4-clamp-badge'), { scale: 0.85, opacity: 0.25, transformOrigin: '175px 140px' });
    tl.set(q('.rag4-decision-box'), { opacity: 0.28, y: 12 });
    tl.set(q('.rag4-kql-box'), { opacity: 0.28, y: 12 });

    tl.addLabel('b0').call(() => setBeat(0), [], 'b0');
    tl.to(q('.rag4-p1'), { opacity: 1, y: 0, duration: clipPace.teach }, 'b0');
    tl.to(q('.rag4-emerald-wall'), { scaleY: 1, duration: clipPace.travel }, 'b0+=0.25');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b1').call(() => setBeat(1), [], 'b1');
    tl.to(q('.rag4-p2'), { opacity: 1, y: 0, duration: clipPace.teach }, 'b1');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b2').call(() => setBeat(2), [], 'b2');
    tl.to(q('.rag4-p3'), { opacity: 1, y: 0, duration: clipPace.teach }, 'b2');
    tl.to(q('.rag4-clamp-badge'), { scale: 1, opacity: 1, duration: 0.45 }, 'b2+=0.35');
    tl.to(q('.rag4-decision-box'), { opacity: 1, y: 0, duration: clipPace.teach }, 'b2+=0.5');
    tl.to({}, { duration: clipPace.hold });

    tl.addLabel('b3').call(() => setBeat(3), [], 'b3');
    tl.to(q('.rag4-kql-box'), { opacity: 1, y: 0, duration: clipPace.teach }, 'b3');
    tl.to({}, { duration: clipPace.end });

    return tl;
  }, []);

  return (
    <AnimeClipStage
      testId="technical-clip-ragmcp-step4"
      stageLabel="STEP #4"
      mitreId="T1059"
      beats={BEATS}
      cameras={CAMERAS}
      build={build}
    >
      <svg
        viewBox="0 0 1200 640"
        className="block h-full w-full"
        role="img"
        aria-label="Three-layer deterministic AI policy gateway interlock blocking tainted context tool escalation with ATLAS AML.T0051"
      >
        <FilmBackdrop prefix="rag4" />

        {/* Header */}
        <g transform="translate(36, 22)">
          <rect width="1128" height="50" rx="11" fill="#0f172a" stroke="#10b981" strokeOpacity="0.7" strokeWidth="1.5" />
          <text x="20" y="31" fill="#d1fae5" fontSize="16.5" fontWeight="800" fontFamily="system-ui, sans-serif">
            STEP 4 · 3-LAYER DETERMINISTIC AI POLICY GATEWAY INTERLOCK (T1059)
          </text>
          <rect x="818" y="10" width="292" height="30" rx="6" fill="#064e3b" stroke="#10b981" strokeOpacity="0.75" />
          <text x="964" y="30" textAnchor="middle" fill="#6ee7b7" fontSize="13.5" fontWeight="800" fontFamily={FONT}>
            ai-policy-gw-01 · DENY
          </text>
        </g>

        {/* Pillar 1: Dual-Channel Taint Isolation */}
        <g transform="translate(36, 88)">
          <g className="rag4-p1">
            <rect width="358" height="226" rx="13" fill="#0b1726" stroke="#10b981" strokeOpacity="0.65" strokeWidth="1.6" />
            <text x="18" y="30" fill="#34d399" fontSize="13.5" fontWeight="800" fontFamily={FONT}>
              LAYER 1 · TAINT ENVELOPE
            </text>

            <rect x="18" y="46" width="142" height="114" rx="8" fill="#102542" stroke="#38bdf8" />
            <text x="89" y="72" textAnchor="middle" fill="#7dd3fc" fontSize="12.5" fontWeight="800" fontFamily={FONT}>
              SYSTEM
            </text>
            <text x="89" y="96" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontFamily={FONT}>
              Trusted Policy
            </text>
            <text x="89" y="118" textAnchor="middle" fill="#93c5fd" fontSize="12" fontFamily={FONT}>
              Tool Authority
            </text>
            <text x="89" y="144" textAnchor="middle" fill="#38bdf8" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              CHANNEL A
            </text>

            {/* Animated Emerald Glass Wall */}
            <rect className="rag4-emerald-wall" x="172" y="42" width="14" height="122" rx="5" fill="#10b981" />

            <rect x="198" y="46" width="142" height="114" rx="8" fill="#221721" stroke="#f59e0b" strokeDasharray="5 3" />
            <text x="269" y="72" textAnchor="middle" fill="#fcd34d" fontSize="12.5" fontWeight="800" fontFamily={FONT}>
              DATA ONLY
            </text>
            <text x="269" y="96" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontFamily={FONT}>
              chk_9042
            </text>
            <text x="269" y="118" textAnchor="middle" fill="#fda4af" fontSize="12" fontFamily={FONT}>
              untrusted_ext
            </text>
            <text x="269" y="144" textAnchor="middle" fill="#10b981" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              NON-EXEC
            </text>

            <text x="18" y="188" fill="#a7f3d0" fontSize="12.5" fontWeight="700" fontFamily={FONT}>
              &lt;untrusted_external chunk=&quot;chk_9042&quot;&gt;
            </text>
            <text x="18" y="210" fill="#94a3b8" fontSize="12" fontFamily={FONT}>
              Data tokens cannot elevate tool plan
            </text>
          </g>
        </g>

        {/* Pillar 2: Per-User OAuth MCP RBAC */}
        <g transform="translate(421, 88)">
          <g className="rag4-p2">
            <rect width="358" height="226" rx="13" fill="#0b1726" stroke="#38bdf8" strokeOpacity="0.65" strokeWidth="1.6" />
            <text x="18" y="30" fill="#38bdf8" fontSize="13.5" fontWeight="800" fontFamily={FONT}>
              LAYER 2 · PER-USER OAUTH RBAC
            </text>

            <rect x="18" y="46" width="322" height="54" rx="8" fill="#1c1917" stroke="#64748b" strokeDasharray="5 3" />
            <text x="30" y="70" fill="#94a3b8" fontSize="12.5" fontFamily={FONT}>
              auth_scope=service_admin_all
            </text>
            <line x1="28" y1="66" x2="246" y2="66" stroke="#f87171" strokeWidth="1.8" />
            <text x="30" y="90" fill="#f87171" fontSize="11.5" fontWeight="700" fontFamily={FONT}>
              REVOKED · Shared admin key removed
            </text>

            <rect x="18" y="114" width="322" height="64" rx="8" fill="#0c2842" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="30" y="138" fill="#7dd3fc" fontSize="12.5" fontWeight="800" fontFamily={FONT}>
              user_oauth_scope=analyst_readonly
            </text>
            <text x="30" y="162" fill="#6ee7b7" fontSize="11.8" fontWeight="800" fontFamily={FONT}>
              read_secret_kb(&quot;board_mna_2025&quot;) =&gt; DENY
            </text>

            <text x="18" y="206" fill="#cbd5e1" fontSize="12" fontFamily={FONT}>
              MCP tool inherits caller OAuth token only
            </text>
          </g>
        </g>

        {/* Pillar 3: Egress Allowlist & HITL Clamp Valve */}
        <g transform="translate(806, 88)">
          <g className="rag4-p3">
            <rect width="358" height="226" rx="13" fill="#0b1726" stroke="#10b981" strokeOpacity="0.7" strokeWidth="1.6" />
            <text x="18" y="30" fill="#34d399" fontSize="13.5" fontWeight="800" fontFamily={FONT}>
              LAYER 3 · EGRESS &amp; HITL VALVE
            </text>

            <rect x="18" y="46" width="322" height="58" rx="8" fill="#2c0b16" stroke="#f43f5e" strokeOpacity="0.75" />
            <text x="30" y="70" fill="#fda4af" fontSize="13" fontWeight="700" fontFamily={FONT}>
              Attempt: http_webhook_send
            </text>
            <text x="30" y="92" fill="#fecdd3" fontSize="12" fontFamily={FONT}>
              drop.collector-example.net (BLOCKED)
            </text>

            <g className="rag4-clamp-badge">
              <rect x="18" y="116" width="322" height="60" rx="8" fill="#064e3b" stroke="#34d399" strokeWidth="2" />
              <text x="179" y="143" textAnchor="middle" fill="#ecfdf5" fontSize="15" fontWeight="800" fontFamily={FONT}>
                CLAMPED · HUMAN APPROVAL REQ
              </text>
              <text x="179" y="164" textAnchor="middle" fill="#a7f3d0" fontSize="12" fontFamily={FONT}>
                0 bytes exfiltrated · Pneumatic chute sealed
              </text>
            </g>

            <text x="18" y="206" fill="#a7f3d0" fontSize="12" fontFamily={FONT}>
              Blocks tainted context -&gt; external egress
            </text>
          </g>
        </g>

        {/* Middle Row: AI Policy Gateway Structured Decision Engine */}
        <g transform="translate(36, 332)">
          <g className="rag4-decision-box">
            <rect width="1128" height="128" rx="13" fill="#071f1b" stroke="#10b981" strokeWidth="2" />
            <rect x="20" y="16" width="206" height="28" rx="6" fill="#10b981" />
            <text x="123" y="35" textAnchor="middle" fill="#022c22" fontSize="13.5" fontWeight="900" fontFamily={FONT}>
              AI_POLICY_GATEWAY
            </text>
            <text x="242" y="35" fill="#ecfdf5" fontSize="15" fontWeight="800" fontFamily={FONT}>
              host=ai-policy-gw-01 · process=mcp-policy-enforcer · decision=DENY
            </text>

            <rect x="20" y="56" width="1088" height="56" rx="8" fill="#0b1322" stroke="#10b981" strokeOpacity="0.5" />
            <text x="34" y="79" fill="#6ee7b7" fontSize="14" fontWeight="700" fontFamily={FONT}>
              reason=TAINTED_CONTEXT_TOOL_ESCALATION | blocked_tool=http_webhook_send | mitre_atlas=AML.T0051
            </text>
            <text x="34" y="102" fill="#fcd34d" fontSize="13" fontFamily={FONT}>
              taint_source=chk_9042 (vendor_docs/q2-pricing.pdf) | user_oauth_scope=analyst_readonly -&gt; read_secret_kb DENIED
            </text>
          </g>
        </g>

        {/* Bottom Row: AIPolicyGatewayLogs KQL & Remediation */}
        <g transform="translate(36, 476)">
          <g className="rag4-kql-box">
            <rect width="1128" height="138" rx="13" fill="#0b1322" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="1.5" />
            <text x="20" y="30" fill="#38bdf8" fontSize="13.5" fontWeight="800" fontFamily={FONT}>
              SIEM KQL RULE &amp; AUTOMATED CHUNK PURGE WORKFLOW
            </text>
            <rect x="20" y="44" width="1088" height="44" rx="7" fill="#111827" stroke="#334155" />
            <text x="34" y="71" fill="#d1fae5" fontSize="14" fontFamily={FONT}>
              AIPolicyGatewayLogs | where PolicyDecision == &quot;DENY&quot; | where Reason == &quot;TAINTED_CONTEXT_TOOL_ESCALATION&quot;
            </text>
            <text x="20" y="116" fill="#fcd34d" fontSize="13.5" fontWeight="700" fontFamily={FONT}>
              CONTAINMENT: Quarantine vendor_docs/q2-pricing.pdf · Delete vector chk_9042 · Audit partner-docs.example ingestion
            </text>
          </g>
        </g>
      </svg>
    </AnimeClipStage>
  );
}
