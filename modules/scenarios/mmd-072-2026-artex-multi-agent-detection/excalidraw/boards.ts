import type { Section3DKey } from '@/lib/section-3d-registry';
import type {
  TechnicalBoardDescriptor,
  TechnicalBoardSkeleton,
} from '@/lib/section-excalidraw-registry';
import {
  ARROW_GAP,
  box,
  hArrow,
  hArrowLeft,
  note,
  sticky,
  title,
  vArrow,
} from '@/modules/scenarios/dfir-lsass-minidump-comsvcs-sysmon-eid10/excalidraw/helpers';

const PAL = {
  amber: '#d97706',
  amberFill: '#fef3c7',
  crimson: '#e11d48',
  crimsonFill: '#ffe4e6',
  sky: '#0284c7',
  skyFill: '#e0f2fe',
  emerald: '#059669',
  emeraldFill: '#d1fae5',
  muted: '#64748b',
} as const;

const SCENARIO_ID = 'mmd-072-2026-artex-multi-agent-detection';

function makeOrthogonalBoard(cfg: {
  sectionKey: Section3DKey;
  boardBadge: string;
  title: string;
  subtitle: string;
  chalkHint: string;
  header: string;
  footer: string;
  p: string;
  r1: [
    { id: string; label: string; stroke: string; fill: string; tip: TechnicalBoardDescriptor['tooltips'][string] },
    { id: string; label: string; stroke: string; fill: string; tip: TechnicalBoardDescriptor['tooltips'][string] },
    { id: string; label: string; stroke: string; fill: string; tip: TechnicalBoardDescriptor['tooltips'][string] },
  ];
  a12: { cap: string; stroke: string };
  a23: { cap: string; stroke: string };
  a34: { cap: string; stroke: string };
  a45: { cap: string; stroke: string };
  r2Right: { id: string; label: string; stroke: string; fill: string; tip: TechnicalBoardDescriptor['tooltips'][string] };
  r2Mid: { id: string; label: string; stroke: string; fill: string; tip: TechnicalBoardDescriptor['tooltips'][string] };
  stickyBox: { id: string; label: string; tip: TechnicalBoardDescriptor['tooltips'][string] };
}): TechnicalBoardDescriptor {
  const y1 = 92;
  const h1 = 122;
  const y2 = 308;
  const h2 = 128;
  const b1 = { x: 40, w: 242 };
  const b2 = { x: b1.x + b1.w + ARROW_GAP, w: 256 };
  const b3 = { x: b2.x + b2.w + ARROW_GAP, w: 252 };

  const tooltips: TechnicalBoardDescriptor['tooltips'] = {
    [cfg.r1[0].id]: cfg.r1[0].tip,
    [cfg.r1[1].id]: cfg.r1[1].tip,
    [cfg.r1[2].id]: cfg.r1[2].tip,
    [cfg.r2Right.id]: cfg.r2Right.tip,
    [cfg.r2Mid.id]: cfg.r2Mid.tip,
    [cfg.stickyBox.id]: cfg.stickyBox.tip,
  };

  const skeletons: TechnicalBoardSkeleton[] = [
    title(40, 12, cfg.header),
    box({ id: cfg.r1[0].id, x: b1.x, y: y1, w: b1.w, h: h1, label: cfg.r1[0].label, stroke: cfg.r1[0].stroke, fill: cfg.r1[0].fill }),
    ...hArrow({ id: `${cfg.p}-a1`, fromId: cfg.r1[0].id, toId: cfg.r1[1].id, fromRight: b1.x + b1.w, toLeft: b2.x, midY: y1 + h1 / 2, caption: cfg.a12.cap, stroke: cfg.a12.stroke }),
    box({ id: cfg.r1[1].id, x: b2.x, y: y1, w: b2.w, h: h1, label: cfg.r1[1].label, stroke: cfg.r1[1].stroke, fill: cfg.r1[1].fill }),
    ...hArrow({ id: `${cfg.p}-a2`, fromId: cfg.r1[1].id, toId: cfg.r1[2].id, fromRight: b2.x + b2.w, toLeft: b3.x, midY: y1 + h1 / 2, caption: cfg.a23.cap, stroke: cfg.a23.stroke }),
    box({ id: cfg.r1[2].id, x: b3.x, y: y1, w: b3.w, h: h1, label: cfg.r1[2].label, stroke: cfg.r1[2].stroke, fill: cfg.r1[2].fill }),
    ...vArrow({ id: `${cfg.p}-a3`, fromId: cfg.r1[2].id, toId: cfg.r2Right.id, midX: b3.x + b3.w / 2, fromBottom: y1 + h1, toTop: y2, caption: cfg.a34.cap, stroke: cfg.a34.stroke, captionOffsetX: 16 }),
    sticky({ id: cfg.stickyBox.id, x: 40, y: y2, w: 350, h: h2, label: cfg.stickyBox.label }),
    box({ id: cfg.r2Mid.id, x: b2.x, y: y2, w: b2.w, h: h2, label: cfg.r2Mid.label, stroke: cfg.r2Mid.stroke, fill: cfg.r2Mid.fill }),
    ...hArrowLeft({ id: `${cfg.p}-a4`, fromId: cfg.r2Right.id, toId: cfg.r2Mid.id, fromLeft: b3.x, toRight: b2.x + b2.w, midY: y2 + h2 / 2, caption: cfg.a45.cap, stroke: cfg.a45.stroke }),
    box({ id: cfg.r2Right.id, x: b3.x, y: y2, w: b3.w, h: h2, label: cfg.r2Right.label, stroke: cfg.r2Right.stroke, fill: cfg.r2Right.fill }),
    note(40, 464, cfg.footer, PAL.muted),
  ];

  return {
    scenarioId: SCENARIO_ID,
    sectionKey: cfg.sectionKey,
    boardBadge: cfg.boardBadge,
    title: cfg.title,
    subtitle: cfg.subtitle,
    chalkHint: cfg.chalkHint,
    tooltips,
    skeletons,
  };
}

export const ARTEX_TECHNICAL_BOARDS: Partial<Record<Section3DKey, TechnicalBoardDescriptor>> = {
  briefing: makeOrthogonalBoard({
    sectionKey: 'briefing',
    boardBadge: 'TECH BOARD · MMD-072-2026 END-TO-END',
    title: 'ARTEX Multi-Agent Kill-Chain: B1–B3 Recon/Spray -> B4/B6 Cloud SP -> B5/B7–B10 Pivot -> 8-Gate T1–T4 Lock',
    subtitle: 'Full MalwareMustDie MMD-072-2026 (v1.1.7) autonomous intrusion arc and behavior-first detection pipeline.',
    chalkHint: 'Hover any chalk node for B1–B10 behavioral rules, Storm-0940 SP metrics, and G1–G8 tier escalation.',
    header: 'MMD-072-2026 ARTEX MULTI-AGENT INTRUSION & BEHAVIOR-FIRST DETECTION ARCHITECTURE',
    footer: 'Primary Sources: MalwareMustDie MMD-072-2026 (v1.1.7, TLP:CLEAR), Microsoft Threat Intel (Storm-0940) & MITRE ATT&CK',
    p: 'artb',
    r1: [
      { id: 'artb-b13', label: 'B1–B3 Edge Swarm\n.js.map -> OpenAPI\n60+ SSO & ~1s Spray', stroke: PAL.amber, fill: PAL.amberFill, tip: { kind: 'network', title: 'Machine-Speed Recon & Spray', module: 'Ports 8787/5435', fields: [{ key: 'Spray', value: '~1s cadence / ~2,900/m peak' }], explain: 'Chains source-map extraction into undocumented admin APIs and distributed credential sprays.' } },
      { id: 'artb-b46', label: 'B4/B6 Cloud Control\nARM 4xx -> 42s Retry\nVendor SP -> Global Admin', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'api', title: 'Agentic Cloud & SP Escalation', module: 'Entra ID / ARM', fields: [{ key: 'B6 Bypass', value: 'Internal IPv6 + 2028 Secret' }], explain: 'LLM self-corrects ARM errors while compromised vendor SP grants itself Global Admin across ~50 tenants.' } },
      { id: 'artb-b5', label: 'B5 & B7–B10 Pivot\nzzartx01.php / artx5v\nCI/CD & K8s hostPath', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'process', title: 'Host & DevOps Foothold', module: 'YARA + osquery', fields: [{ key: 'Artifacts', value: '### ARTX-AGENT / MARKER123' }], explain: 'Drops prefixed PHP webshells, Windows artx5v staging, sink-* runners, and hostPath container escapes.' } },
    ],
    a12: { cap: 'B1-B3 -> Cloud', stroke: PAL.amber },
    a23: { cap: 'B4/B6 -> Pivot', stroke: PAL.crimson },
    a34: { cap: 'LLM/OAST T3', stroke: PAL.sky },
    a45: { cap: 'T3 + T2 -> T1', stroke: PAL.emerald },
    r2Right: { id: 'artb-oast', label: 'LLM & OAST Egress\nxcai.pro / artex.lol\n*.oast.me / webhook.site', stroke: PAL.sky, fill: PAL.skyFill, tip: { kind: 'network', title: 'Tier T3 Enrichment Signals', module: 'Zeek DNS / TLS SNI', fields: [{ key: 'Tier', value: 'T3 (Escalates w/ T2)' }], explain: 'External inference and blind-callback domains corroborate autonomous agent chains.' } },
    r2Mid: { id: 'artb-8g', label: '8-Gate T1–T4 Engine\nG1–G8 · 7 Formats\nZeek/KQL/Sigma/YARA', stroke: PAL.emerald, fill: PAL.emeraldFill, tip: { kind: 'detect', title: 'MMD-072-2026 8-Gate Lock', module: 'Pack v1.1.7', fields: [{ key: 'IP Decay', value: '90d Alert / 1y Hunt' }], explain: 'Holds generic T4 strings while auto-escalating T3 + T2 chains to confirmed Tier T1.' } },
    stickyBox: { id: 'artb-note', label: 'WHY BEHAVIOR-FIRST WINS:\nStatic strings (ArtExVerify/1.0,\nX-ARTX-KEY) take seconds to edit.\nChained cadence (B1-B10) + 8-gate\ntiering stays durable at scale.', tip: { kind: 'note', title: 'Core MMD-072-2026 Thesis', module: 'MalwareMustDie', fields: [{ key: 'License', value: 'DRL 1.1 / TLP:CLEAR' }], explain: 'Behavior correlation beats string-only signatures against open-source LLM agents.' } },
  }),

  'step-1': makeOrthogonalBoard({
    sectionKey: 'step-1',
    boardBadge: 'TECH BOARD · STEP #1',
    title: 'Step #1 · Machine-Speed API Recon, SSO Probing & ~1s Spray (Rules B1, B2, B3)',
    subtitle: 'ARTEX orchestrator mines .js.map/OpenAPI, floods >=60 SSO routes in 120s, and sprays at ~1s cadence.',
    chalkHint: 'Hover any node for B1/B2/B3 thresholds, Storm-0940 spray metrics, and Zeek SumStats.',
    header: 'STEP #1 · B1/B2/B3 AUTONOMOUS RECONNAISSANCE & DISTRIBUTED SPRAY (T1595.003)',
    footer: 'Detection: Suricata 7 (X-ARTX-KEY / ArtExVerify/1.0) + Zeek SumStats B1/B2/B3 Correlation',
    p: 'art1',
    r1: [
      { id: 'art1-b1', label: 'Rule B1 · Recon Chain\n*.js.map / config.json\n-> OpenAPI -> Admin API', stroke: PAL.amber, fill: PAL.amberFill, tip: { kind: 'network', title: 'Source-Map to Admin API', module: 'Zeek HTTP', fields: [{ key: 'Probes', value: '.bak/.sql/.env + SSRF 302' }], explain: 'Extracts undocumented endpoints from bundled client source maps before probing admin routes.' } },
      { id: 'art1-b2', label: 'Rule B2 · Auth Probe\n>=60 SSO Routes / 120s\nalg:none JWT & OAuth', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'api', title: 'High-Velocity Auth Surface Probe', module: 'SSO / OAuth Edge', fields: [{ key: 'Slow Enum', value: '~25,000 records' }], explain: 'Tests authentication parsers with alg:none JWTs, NoSQL payloads, and rapid SSO route permutations.' } },
      { id: 'art1-b3', label: 'Rule B3 · ~1s Spray\nRotating UAs & IPs\n~2,900 Fail/min Peak', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'network', title: 'Distributed Password Spray', module: 'Storm-0940 Calibrated', fields: [{ key: 'Scale', value: '327 accts / 8 orgs / >151k fails' }], explain: 'Rotates residential/cloud exit IPs and User-Agents at steady ~1-second machine cadence.' } },
    ],
    a12: { cap: 'Map -> Auth', stroke: PAL.amber },
    a23: { cap: 'Auth -> Spray', stroke: PAL.crimson },
    a34: { cap: 'Class A/B', stroke: PAL.sky },
    a45: { cap: 'Zeek SumStats', stroke: PAL.emerald },
    r2Right: { id: 'art1-mk', label: 'Class A/B Markers\nX-ARTX-KEY Header\nArtExVerify/1.0 UA', stroke: PAL.sky, fill: PAL.skyFill, tip: { kind: 'detect', title: 'Confirmed Static Indicators', module: 'Suricata 7 / Snort 3', fields: [{ key: 'Markers', value: '### ARTX-AGENT / artex-probe-*' }], explain: 'High-confidence when present, but never relied upon exclusively because operators strip them.' } },
    r2Mid: { id: 'art1-det', label: 'Edge Hardening + Zeek\nStrip .js.map / OpenAPI\nCorrelate B1+B2+B3', stroke: PAL.emerald, fill: PAL.emeraldFill, tip: { kind: 'detect', title: 'Behavioral Perimeter Defense', module: 'Zeek + WAF', fields: [{ key: 'Control', value: 'Phishing-Resistant MFA' }], explain: 'Removes public source maps and flags chained B1/B2/B3 telemetry regardless of User-Agent.' } },
    stickyBox: { id: 'art1-note', label: 'CALIBRATED REAL-WORLD BASELINE:\nStorm-0940 spray telemetry logged\n327 targeted accounts across 8 orgs\nand >151,000 failed logons peaking\nat ~2,900 failures per minute.', tip: { kind: 'note', title: 'MMD-072-2026 Calibration', module: 'B3 Telemetry', fields: [{ key: 'Cadence', value: '~1s median interval' }], explain: 'Machine-paced cadence exposes multi-agent sprays even across rotating IP pools.' } },
  }),

  'step-2': makeOrthogonalBoard({
    sectionKey: 'step-2',
    boardBadge: 'TECH BOARD · STEP #2',
    title: 'Step #2 · Agentic Cloud Retry (B4) & Vendor Service Principal Escalation (B6)',
    subtitle: 'LLM self-corrects ARM 4xx in 28–80s while compromised vendor SP grants Global Admin from internal IPv6.',
    chalkHint: 'Hover any node for B4 ARM retry timing, Storm-0940 ConnectWise B6 mechanics, and KQL hunting.',
    header: 'STEP #2 · B4 AGENTIC CLOUD RETRY & B6 MULTI-TENANT VENDOR SP ESCALATION (T1098.001)',
    footer: 'Detection: Sentinel KQL (IP-Agnostic SP Role Grant + Multi-Year Client Secret Within 30m)',
    p: 'art2',
    r1: [
      { id: 'art2-b4', label: 'Rule B4 · ARM Retry\nNo-MFA SP -> ARM 4xx\n28–80s Self-Correction', stroke: PAL.amber, fill: PAL.amberFill, tip: { kind: 'api', title: 'LLM Error-Correction Loop', module: 'Azure ARM / Key Vault', fields: [{ key: 'Window', value: '28–80 seconds' }], explain: 'Agent parses the 4xx error message, repairs the api-version parameter, and reads Key Vault.' } },
      { id: 'art2-b6', label: 'Rule B6 · Vendor SP\nAssigns Global Admin\nMicrosoft Internal IPv6', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'process', title: 'ConnectWise / Storm-0940 Pattern', module: '~50 Tenants Impacted', fields: [{ key: 'Bypass', value: 'Defeats IP Allow-Lists' }], explain: 'Compromised multi-tenant vendor SP escalates itself to Global/Exchange Admin from internal IPv6.' } },
      { id: 'art2-sec', label: 'Python-urllib/3.12\nMints 2028 App Secret\nSorted-GUID Graph Sweep', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'api', title: 'Durable OAuth Backdoor', module: 'Entra ID AuditLogs', fields: [{ key: 'Expiry', value: 'Multi-Year (2028)' }], explain: 'Automated script adds long-lived client secrets to MSP/security apps and enumerates tenants.' } },
    ],
    a12: { cap: 'Key Vault -> SP', stroke: PAL.amber },
    a23: { cap: 'Minutes Later', stroke: PAL.crimson },
    a34: { cap: 'AuditLogs', stroke: PAL.sky },
    a45: { cap: 'KQL Join', stroke: PAL.emerald },
    r2Right: { id: 'art2-tr', label: 'Entra ID Audit Trail\nAdd Member to Role +\nUpdate App Credentials', stroke: PAL.sky, fill: PAL.skyFill, tip: { kind: 'detect', title: 'Invariant Cloud Telemetry', module: 'Entra ID + AzureActivity', fields: [{ key: 'Key', value: 'IP-Agnostic Correlation' }], explain: 'Even when traffic originates from internal IPv6, the role-grant + secret-add pair stays visible.' } },
    r2Mid: { id: 'art2-kql', label: 'Sentinel KQL k01–k08\nFlag SP Self-Elevation\nRevoke Secrets & GDAP', stroke: PAL.emerald, fill: PAL.emeraldFill, tip: { kind: 'detect', title: 'Cloud Control-Plane Defense', module: 'Microsoft Sentinel KQL', fields: [{ key: 'Window', value: '<= 30m Role->Secret Join' }], explain: 'Joins privileged role assignment and certificate/secret additions by ActorAppId without IP filters.' } },
    stickyBox: { id: 'art2-note', label: 'WHY IP ALLOW-LISTS FAILED IN B6:\nBecause the compromised multi-tenant\nvendor SP executed from Microsoft-\ninternal private IPv6 infrastructure,\nIP-based alerts stayed completely silent.', tip: { kind: 'note', title: 'IP-Agnostic Cloud Hunting', module: 'Storm-0940 Lesson', fields: [{ key: 'Rule', value: 'B6 Behavior Join' }], explain: 'Always correlate Service Principal privilege grants and secret minting regardless of source IP.' } },
  }),

  'step-3': makeOrthogonalBoard({
    sectionKey: 'step-3',
    boardBadge: 'TECH BOARD · STEP #3',
    title: 'Step #3 · Webshell Foothold (B5), Host Staging & CI/CD / K8s Pivot (B7–B10)',
    subtitle: 'Prefixed PHP webshells, Sophos-confirmed ProgramData\\artx5v staging, sink-* runners & hostPath escape.',
    chalkHint: 'Hover any box for B5 webshell regexes, osquery workspace checks, and B7–B10 DevOps rules.',
    header: 'STEP #3 · B5 WEBSHELL, HOST ARTIFACTS & B7–B10 CI/CD / KUBERNETES PIVOT (T1505.003)',
    footer: 'Detection: YARA (### ARTX-AGENT / MARKER123) + osquery (Ports 8787/8790/8890/5435 + .claude/.codex)',
    p: 'art3',
    r1: [
      { id: 'art3-web', label: 'Rule B5 · Webshell\n^zzartx\\d+\\.php$\n?k=x9f3c2b7e / SQL File', stroke: PAL.amber, fill: PAL.amberFill, tip: { kind: 'process', title: 'Prefixed Agent Webshell', module: '/var/www/html', fields: [{ key: 'Banner', value: '### ARTX-AGENT' }], explain: 'Drops prefixed PHP shells via SQL INTO OUTFILE / LOAD DATA LOCAL and adds qa_* accounts.' } },
      { id: 'art3-win', label: 'Sophos Host Staging\nC:\\ProgramData\\artx5v\\\ni<id>_<purpose>.<ext>', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'memory', title: 'Confirmed Windows Artifacts', module: 'Sysmon EID 11 / YARA', fields: [{ key: 'Markers', value: 'MARKER123 / ARTX123' }], explain: 'Stages intent-numbered scripts under ProgramData\\artx5v and Windows\\Temp\\artx*.' } },
      { id: 'art3-dev', label: 'Rules B7–B10 Pivot\nsink-* GitHub Runner\nK8s hostPath / nsenter', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'process', title: 'CI/CD & Container Breakout', module: 'Barracuda / Bitrise / 91APP', fields: [{ key: 'Scope', value: 'CI Secrets + GCP + GitLab->DB' }], explain: 'Encodes CI/CD secrets, mounts host filesystems via Kubernetes hostPath, or escapes via nsenter.' } },
    ],
    a12: { cap: 'Drop + Stage', stroke: PAL.amber },
    a23: { cap: 'Lateral Pivot', stroke: PAL.crimson },
    a34: { cap: 'osquery Host', stroke: PAL.sky },
    a45: { cap: 'YARA + PSA', stroke: PAL.emerald },
    r2Right: { id: 'art3-ws', label: 'Operator Workspace\n.claude / .codex / .qwen\nPorts 8787/8790/8890/5435', stroke: PAL.sky, fill: PAL.skyFill, tip: { kind: 'detect', title: 'Harness Footprint Discovery', module: 'osquery listening_ports', fields: [{ key: 'Files', value: 'CLAUDE.md + agent dirs' }], explain: 'Correlating local harness ports with AI agent workspace folders spots rogue operator nodes.' } },
    r2Mid: { id: 'art3-det', label: 'YARA + osquery + K8s PSA\nBlock hostPath / nsenter\nRevoke SQL FILE Rights', stroke: PAL.emerald, fill: PAL.emeraldFill, tip: { kind: 'detect', title: 'Endpoint & Cluster Hardening', module: 'YARA + Pod Security', fields: [{ key: 'Coverage', value: 'B5 + B7–B10' }], explain: 'Catches webshell banners and staging paths while removing container escape and SQL file-write primitives.' } },
    stickyBox: { id: 'art3-note', label: 'MULTI-PLANE EXPANSION (B7–B10):\n2026 ARTEX intrusions rarely stop at\none web server — sub-agents pivot\nfrom CI/CD secrets (B7) into K8s\nhostPath (B8), GCP (B9) & GitLab->DB.', tip: { kind: 'note', title: 'Cross-Plane Containment', module: 'MMD-072-2026', fields: [{ key: 'Cases', value: 'Barracuda, Bitrise, 91APP' }], explain: 'Defenders must pair host YARA/osquery with CI/CD runner and Kubernetes admission controls.' } },
  }),

  'step-4': makeOrthogonalBoard({
    sectionKey: 'step-4',
    boardBadge: 'TECH BOARD · STEP #4',
    title: 'Step #4 · MMD-072-2026 8-Gate Playbook, T1–T4 Tiering & 7-Format Enforcement',
    subtitle: 'G1–G8 signal pipeline separates noisy T4 strings from confirmed T3+T2 -> T1 multi-layer alerts.',
    chalkHint: 'Hover any gate to inspect V1–V4 validation, Class A–F taxonomy, escalation rules, and 90-day IP decay.',
    header: 'STEP #4 · MMD-072-2026 8-GATE PLAYBOOK & T1–T4 CORRELATION ENGINE',
    footer: '7 Formats: Zeek + Sentinel KQL + Sigma + Suricata 7 / Snort 3 + osquery + YARA + STIX 2.1',
    p: 'art4',
    r1: [
      { id: 'art4-g14', label: 'Gates G1–G4\nIntake -> Source V1–V4\nClass A–F -> HOLD/Excl', stroke: PAL.amber, fill: PAL.amberFill, tip: { kind: 'detect', title: 'Signal Hygiene Gates', module: 'G1–G4 Triage', fields: [{ key: 'Hold', value: 'Generic T4 Never Pages' }], explain: 'Validates provenance (V1–V4) and strips noisy generic tokens into enrichment-only HOLD queues.' } },
      { id: 'art4-g57', label: 'Gates G5–G7\nTier T1–T4 -> 7 Formats\nCo-Occurrence Windows', stroke: PAL.sky, fill: PAL.skyFill, tip: { kind: 'detect', title: 'Escalation & Routing', module: 'G5–G7 Correlation', fields: [{ key: 'Law', value: 'T3 + T2 -> T1 Auto-Escalate' }], explain: 'Combines LLM/OAST egress (T3) with B1–B10 behaviors (T2) to promote confirmed T1 incidents.' } },
      { id: 'art4-g8', label: 'Gate G8 · Lifecycle\nIP Alert Decay: 90 Days\nRetro-Hunt: 1 Year / FP', stroke: PAL.emerald, fill: PAL.emeraldFill, tip: { kind: 'detect', title: 'False-Positive & Decay Control', module: 'Gate G8 Hygiene', fields: [{ key: 'TTL', value: '90d Alert / 1y Hunt' }], explain: 'Prevents stale cloud/proxy IP indicators from creating permanent false positives.' } },
    ],
    a12: { cap: 'Filter & Tier', stroke: PAL.amber },
    a23: { cap: 'Decay & Test', stroke: PAL.sky },
    a34: { cap: 'Deploy Pack', stroke: PAL.emerald },
    a45: { cap: 'Contain T1', stroke: PAL.crimson },
    r2Right: { id: 'art4-7f', label: '7-Format Detection Mesh\nZeek + KQL + Sigma +\nSuricata/osquery/YARA/STIX', stroke: PAL.emerald, fill: PAL.emeraldFill, tip: { kind: 'detect', title: 'Defense-in-Depth Pack v1.1.7', module: 'TLP:CLEAR / DRL 1.1', fields: [{ key: 'Sensors', value: 'Network + Cloud + Host' }], explain: 'Distributes each indicator class only to the sensor layer where it achieves highest precision.' } },
    r2Mid: { id: 'art4-t1', label: 'Confirmed T1 Response\nIsolate Host & Revoke SP\nBlock xcai.pro / OAST', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'detect', title: 'Automated SOC Containment', module: 'Tier T1 Incident', fields: [{ key: 'Trigger', value: 'T3 + T2 or Class A + B' }], explain: 'Triggers immediate Service Principal secret revocation, host isolation, and webshell eradication.' } },
    stickyBox: { id: 'art4-note', label: 'TIER ESCALATION LAWS (G5/G7):\n• T4 alone -> Enrich / HOLD only\n• T4 + T1/T2 -> Promote Severity\n• T3 (xcai.pro/OAST) + T2 (B1-B10)\n  -> AUTO-ESCALATE TO TIER T1.', tip: { kind: 'note', title: 'Zero-Fatigue SOC Escalation', module: 'MMD-072-2026', fields: [{ key: 'Outcome', value: 'High Precision at Machine Speed' }], explain: 'Pairs weak enrichment signals with behavioral chains instead of paging on noisy keywords.' } },
  }),

  'memory-forensics': makeOrthogonalBoard({
    sectionKey: 'memory-forensics',
    boardBadge: 'TECH BOARD · SIGNAL TIER DIFF',
    title: 'Telemetry Diff · Normal Baseline vs. Uncorrelated T4 Noise vs. Correlated T1/T2 Behavioral Chain',
    subtitle: 'Comparing clean operator telemetry, held T4 generic strings, and confirmed T1 multi-signal locks.',
    chalkHint: 'Hover any chamber to compare baseline traffic, T4 HOLD noise, and T1/T2 B1–B6 correlation.',
    header: 'TELEMETRY & SIGNAL DIFF · BASELINE VS. T4 HOLD NOISE VS. CONFIRMED T1 CHAIN',
    footer: 'Forensics: Zeek SumStats + Sentinel KQL + osquery + YARA Correlated Against MMD-072-2026 Tiers',
    p: 'artm',
    r1: [
      { id: 'artm-ok', label: 'CHAMBER 1 · BASELINE\nHuman-Paced Known API\nMFA Admin · Zero SP Add', stroke: PAL.emerald, fill: PAL.emeraldFill, tip: { kind: 'memory', title: 'Normal Enterprise Baseline', module: '0x000000010000B000', fields: [{ key: 'State', value: 'Clean (R-X Baseline)' }], explain: 'Documented API traffic and MFA-enforced cloud administration with no anomalous SP grants.' } },
      { id: 'artm-t4', label: 'CHAMBER 2 · T4 HOLD\nLone "claude"/"verify"\nIsolated 404 · Enrich Only', stroke: PAL.amber, fill: PAL.amberFill, tip: { kind: 'memory', title: 'Noisy Class F / T4 Signals', module: '0x000000020000T400', fields: [{ key: 'Action', value: 'HOLD — Do Not Page' }], explain: 'Generic AI tool keywords or lone probes cannot distinguish developers from adversaries.' } },
      { id: 'artm-t1', label: 'CHAMBER 3 · T1 LOCK\nB1–B6 + T3 xcai.pro\nzzartx01.php / 2028 Secret', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'memory', title: 'Confirmed Tier T1 Compromise', module: '0x000000030000T100', fields: [{ key: 'Action', value: 'Immediate Containment' }], explain: 'Multi-sensor co-occurrence across network, cloud control plane, and host proves ARTEX intrusion.' } },
    ],
    a12: { cap: 'Noise Filter', stroke: PAL.amber },
    a23: { cap: 'G7 Correlate', stroke: PAL.crimson },
    a34: { cap: 'Verify Signals', stroke: PAL.sky },
    a45: { cap: 'Apply 90d TTL', stroke: PAL.emerald },
    r2Right: { id: 'artm-ev', label: 'Multi-Layer Evidence\nZeek B1/B2 + KQL B6\nYARA artx5v + osquery', stroke: PAL.sky, fill: PAL.skyFill, tip: { kind: 'detect', title: 'Cross-Plane Proof', module: 'Network + Cloud + Host', fields: [{ key: 'Confidence', value: 'Tier T1 Confirmed' }], explain: 'No single spoofable string drives the incident — three independent telemetry planes agree.' } },
    r2Mid: { id: 'artm-hyg', label: 'Gate G8 Hygiene\nZero T4 Alert Fatigue\n90d IP Decay · 1y Hunt', stroke: PAL.emerald, fill: PAL.emeraldFill, tip: { kind: 'detect', title: 'Sustainable Detection Engineering', module: 'MMD-072-2026 G8', fields: [{ key: 'Goal', value: 'Low FP / High Recall' }], explain: 'Keeps SOC queues focused on real autonomous agent chains while retiring ephemeral IPs.' } },
    stickyBox: { id: 'artm-note', label: 'SIGNAL SEPARATION SUMMARY:\nBaseline (Emerald) = pass.\nLone T4 keywords (Amber) = HOLD.\nT3 + T2 behavioral chain (Crimson)\n= confirmed T1 incident response.', tip: { kind: 'note', title: 'Three-Chamber Triage Model', module: 'MMD-072-2026', fields: [{ key: 'Tiers', value: 'Baseline / T4 / T1' }], explain: 'Visualizes why behavior correlation eliminates both false positives and missed renamed agents.' } },
  }),
};
