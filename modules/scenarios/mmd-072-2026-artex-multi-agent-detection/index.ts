import type { AttackScenario } from '../types';
import type { RawScenarioStepGuideData } from '@/modules/scenarios/contracts';
import { ARTEX_TELEMETRY } from './telemetry';

export const scenario: AttackScenario = {
  id: 'mmd-072-2026-artex-multi-agent-detection',
  affectedHost: { name: 'WEB-APP-04', address: '10.30.14.22', os: 'Web and build server', kind: 'Target Server' },
  code: 'T1595.003',
  name: 'MalwareMustDie & GTIG — ARTEX Multi-Agent Intrusion: Behavior-First Detection (MMD-072-2026)',
  shortSubtitle:
    'AI & LLM Agent Security · ARTEX Multi-Agent Recon, B4/B6 Cloud Escalation & MMD-072-2026 Behavior-First Detection',
  category: 'AI_LLM_MLOPS_SECURITY',
  severity: 'CRITICAL',
  primaryMitrePhase: 2,
  overview:
    'Documented in MalwareMustDie advisory MMD-072-2026 (pack v1.1.7, TLP:CLEAR) and corroborated by Microsoft Threat Intelligence, Google GTIG/Mandiant, Sophos X-Ops, Wiz, CrowdStrike, and JPCERT/CC across 2026 intrusions, ARTEX is an open-source LLM-driven multi-agent offensive harness misused at machine speed. Because operators trivially rename static markers like ArtExVerify/1.0 or X-ARTX-KEY, defenders must hunt behavioral chains across four stages: automated source-map/API recon and ~1-second distributed password spraying (B1–B3), LLM self-correcting cloud ARM retries and IP-agnostic multi-tenant vendor Service Principal privilege escalation (B4, B6 — Storm-0940 / ConnectWise case), prefixed webshells and host/CI-CD/Kubernetes pivots (B5, B7–B10), and an 8-gate T1–T4 detection pipeline spanning Zeek, Sentinel KQL, Sigma, Suricata, Snort, osquery, YARA, and STIX 2.1.',
  specs: [
    {
      term: 'MITRE TECHNIQUES',
      value: 'T1595.003 (API Recon) · T1110.003 (Spray) · T1098.001 (SP Creds) · T1505.003 (Webshell)',
    },
    {
      term: 'PRIMARY ADVISORY',
      value: 'MalwareMustDie MMD-072-2026 (v1.1.7 · 29 Nov 2026 · TLP:CLEAR · DRL 1.1)',
    },
    {
      term: 'HARNESS FOOTPRINT',
      value: 'Console Ports 8787 / 8790 / 8890 · Datastore 5435 · Workspaces .claude/.codex/.qwen',
    },
    {
      term: 'BEHAVIORAL RULES',
      value: 'B1–B3 Recon/Spray · B4 28–80s ARM Retry · B6 Vendor SP -> Global Admin + 2028 Secret',
    },
    {
      term: 'HOST & CI/CD PIVOT',
      value: 'zzartx\\d+.php (?k=x9f3c2b7e) · C:\\ProgramData\\artx5v\\ · sink-* Runner · K8s hostPath',
    },
    {
      term: '8-GATE DEFENSE',
      value: 'G1–G8 Pipeline · T3 + T2 -> T1 Escalation · Zeek + KQL + Sigma + Suricata + osquery + YARA',
    },
  ],
  nodes: [
    {
      id: 'artex-harness',
      label: 'ARTEX Multi-Agent Core',
      sublabel: 'Ports 8787/5435 · LLM Orchestrator',
      role: 'attacker',
      x: 8,
      y: 26,
      details: {
        osOrType: 'Autonomous LLM Multi-Agent Offensive Harness (ARTEX)',
        pidOrPort: '198.51.100.62 · Console 8787/8790/8890 · DB 5435',
        privilege: 'Machine-Speed Tasking & Sub-Agent Swarm',
        artifacts: [
          'Coordinates specialist sub-agents for recon, auth probing, exploitation, and post-exploitation',
          'Calls external LLM gateway endpoints (xcai.pro) and OAST callbacks (*.oast.me, webhook.site, *.dnslog.cn)',
          'Leaves operator workspace folders (.claude/, .codex/, .qwen/, CLAUDE.md) beside local console ports',
        ],
        description:
          'Open-source LLM-driven multi-agent harness misused to compress multi-day reconnaissance, cloud escalation, and exploitation into minutes.',
      },
    },
    {
      id: 'edge-api-sso',
      label: 'Edge API & SSO Gateway',
      sublabel: '203.0.113.18 · B1/B2/B3 Surface',
      role: 'server',
      x: 29,
      y: 26,
      details: {
        osOrType: 'Internet-Facing Web API & Federated SSO Endpoint',
        pidOrPort: 'TCP/443 · .js.map -> OpenAPI -> /sso/*',
        privilege: 'External Attack Surface (Rules B1, B2, B3)',
        artifacts: [
          'B1: Fetches *.js.map / env.js / config.json -> swagger/openapi -> unseen /admin/* APIs & SSRF 302 metadata',
          'B2: Sends >=60 SSO route variants inside 120s, alg:none JWTs, malformed OAuth, and low-and-slow ~25k enum',
          'B3: ~1-second median password spray rotating UAs/IPs (Storm-0940 calibrated at 327 accounts, >151k failures)',
        ],
        description:
          'Public API and SSO authentication perimeter hit by machine-speed ARTEX discovery, token-validation probing, and distributed credential sprays.',
      },
    },
    {
      id: 'cloud-sp-tenant',
      label: 'Multi-Tenant Cloud Plane',
      sublabel: 'Entra ID / ARM · B4 & B6 Pivot',
      role: 'server',
      x: 52,
      y: 24,
      details: {
        osOrType: 'Azure ARM & Multi-Tenant Entra ID Identity Plane',
        pidOrPort: 'B4 28–80s ARM Retry · B6 Vendor SP -> Global Admin',
        privilege: 'Cross-Tenant Privileged Identity Escalation',
        artifacts: [
          'B4: Service Principal signs in without MFA, hits ARM 4xx, and LLM self-corrects api-version in 28–80s',
          'B6 (Storm-0940 / ConnectWise case): Compromised vendor SP grants itself Global Admin across ~50 tenants from internal IPv6',
          'Within minutes, Python-urllib/3.12 adds multi-year client secrets (expiring 2028) and sweeps Graph tokens in sorted GUID order',
        ],
        description:
          'Cloud control plane where agentic API error-recovery loops and compromised multi-tenant vendor Service Principals defeat IP allow-lists.',
      },
    },
    {
      id: 'webshell-cicd-host',
      label: 'Web, Host & CI/CD Fleet',
      sublabel: 'WEB-APP-04 · B5 & B7–B10',
      role: 'victim_host',
      x: 76,
      y: 24,
      details: {
        osOrType: 'Web Server, Windows Host & DevOps/Kubernetes Cluster',
        pidOrPort: '10.30.14.22 · zzartx01.php · ProgramData\\artx5v',
        privilege: 'Persistence, Webshell & Container/CI-CD Pivot',
        artifacts: [
          'B5: Drops ### ARTX-AGENT / ^zzartx\\d+\\.php$ (?k=x9f3c2b7e) via SQL INTO OUTFILE, creates qa_* / ArtexProbe accounts, registers sink-* runners',
          'Sophos-confirmed Windows staging: C:\\ProgramData\\artx5v\\, C:\\Windows\\Temp\\artx*, i<intentID>_<purpose>.<ext>, MARKER123/ARTX123',
          'B7–B10: CI/CD secret encoding, Kubernetes hostPath / nsenter escape, GCP workload pivot, and GitLab-to-DB dumps',
        ],
        description:
          'Downstream web, endpoint, and DevOps workloads where ARTEX agents plant webshells, local staging artifacts, rogue CI runners, and container escapes.',
      },
    },
    {
      id: 'llm-oast-egress',
      label: 'LLM Gateway & OAST Mesh',
      sublabel: 'xcai.pro · *.oast.me · webhook.site',
      role: 'attacker',
      x: 52,
      y: 66,
      details: {
        osOrType: 'External LLM Inference Gateway & Out-of-Band Callback Infrastructure',
        pidOrPort: 'TLS SNI / DNS · Class E (T3 Enrichment Signals)',
        privilege: 'Agent Reasoning Loop & Blind-Exploit Verification',
        artifacts: [
          'Observed inference and infrastructure domains: xcai.pro, artex[.]lol',
          'Out-of-band SSRF/RCE verification callbacks: webhook.site, *.oast.me, *.dnslog.cn',
          'Treated as Tier T3 enrichment on its own, auto-escalating to Tier T1 whenever paired with T2 behaviors',
        ],
        description:
          'External reasoning and blind-callback endpoints monitored by Zeek DNS/SNI to corroborate autonomous agent activity without standalone false positives.',
      },
    },
    {
      id: 'mmd-8gate-soc',
      label: 'MMD-072-2026 8-Gate SOC',
      sublabel: 'Zeek · KQL · Sigma · osquery · YARA',
      role: 'firewall_siem',
      x: 76,
      y: 66,
      details: {
        osOrType: 'Behavior-First 8-Gate Detection & T1–T4 Escalation Engine',
        pidOrPort: 'G1–G8 Pipeline · 7 Export Formats · 90d IP Decay',
        privilege: 'High-Fidelity Multi-Layer Containment',
        artifacts: [
          'Enforces 8 gates: Intake -> Source V1–V4 -> Class A–F -> Exclusions/HOLD -> Tier T1–T4 -> 7 Formats -> Co-occurrence -> Lifetime/FP test',
          'Escalation law: T4 generic strings never page alone; T4 + T1/T2 boosts severity and T3 + T2 auto-escalates to T1',
          'Spans Zeek SumStats, Sentinel KQL (k01–k08), Sigma (B1–B10), Suricata 7/Snort 3, osquery, YARA, and STIX 2.1',
        ],
        description:
          'MalwareMustDie MMD-072-2026 multi-layer defensive architecture replacing brittle keyword alerts with correlated behavior-first incident response.',
      },
    },
  ],
  processTree: [
    {
      pid: 3108,
      ppid: 1,
      name: 'artex-orchestrator (Console :8787 / Datastore :5435)',
      commandLine:
        'python3 -m artex.server --port 8787 --db-port 5435 --llm-gateway https://xcai.pro/v1',
      user: 'operator',
      integrity: 'High',
      status: 'malicious',
      activeFromStage: 1,
      apiCalls: [
        'B1: GET /app.bundle.js.map -> /openapi.json -> /api/v2/internal/admin/export',
        'B2/B3: 64 /sso/* route variants in 92s + 1.02s-cadence spray (ArtExVerify/1.0)',
      ],
    },
    {
      pid: 4820,
      ppid: 3108,
      name: 'python3 (B4 ARM Retry & B6 Vendor SP Secret Minting)',
      commandLine:
        'python3 /workspace/.claude/scripts/sp_elevate.py --ua "Python-urllib/3.12" --secret-exp 2028-11-29',
      user: 'sp-cloud-backup (Entra ID)',
      integrity: 'SYSTEM',
      status: 'injected',
      activeFromStage: 2,
      apiCalls: [
        'B4: ARM 400 InvalidApiVersion -> LLM reads error -> 42s corrected Key Vault read',
        'B6: Add member to Global Administrator (internal IPv6) -> Add 2028 Client Secret',
      ],
      memoryBlocks: [
        {
          address: '0x000000010000B000',
          section: 'Normal Single-Operator Traffic · Baseline API & Scoped SP',
          permissions: 'R-X',
          size: '48 KB',
          status: 'clean',
          description:
            'Nominal enterprise operations: human-paced requests against documented API paths, interactive MFA-backed admin sessions, and zero unexpected Service Principal role grants or client-secret additions.',
          hexPreview: '47 45 54 20 2F 61 70 69 2F 76 32 2F 68 65 61 6C  GET /api/v2/heal',
        },
        {
          address: '0x000000020000T400',
          section: 'Uncorrelated T4 Generic Strings · HOLD / Enrich Only (No Page)',
          permissions: 'RW-',
          size: '128 KB',
          status: 'patched',
          description:
            'Noisy Class F / Tier T4 indicators such as standalone references to "claude", "codex", "verify", or isolated 404 probes. MMD-072-2026 Gate G4/G5 holds these for enrichment only to eliminate SOC alert fatigue.',
          hexPreview: '54 34 5F 48 4F 4C 44 3A 20 63 6C 61 75 64 65 2F  T4_HOLD: claude/',
        },
        {
          address: '0x000000030000T100',
          section: 'Correlated T1/T2 Behavioral Chain · B1–B6 + T3 Escalation Lock',
          permissions: 'RWX',
          size: '384 KB',
          status: 'injected',
          description:
            'High-confidence Tier T1 incident triggered when Gate G7 correlates B1/B2/B3 recon-spray + B4 42s ARM retry + B6 IP-agnostic vendor SP Global Admin + 2028 secret + T3 xcai.pro / oast.me egress + zzartx01.php.',
          hexPreview: '23 23 23 20 41 52 54 58 2D 41 47 45 4E 54 0A 54  ### ARTX-AGENT.T',
        },
      ],
    },
    {
      pid: 6294,
      ppid: 1410,
      name: 'php-fpm / powershell.exe (B5 Webshell, artx5v Staging & K8s Pivot)',
      commandLine:
        'php-fpm: /var/www/html/zzartx01.php?k=x9f3c2b7e | C:\\ProgramData\\artx5v\\i402_enum.ps1',
      user: 'www-data / SYSTEM',
      integrity: 'High',
      status: 'malicious',
      activeFromStage: 3,
      apiCalls: [
        'B5: SQL INTO OUTFILE zzartx01.php (### ARTX-AGENT) -> useradd qa_verify01',
        'B7-B10: nsenter -t 1 escape / sink-* GitHub runner / K8s hostPath mount',
      ],
    },
  ],
  stages: [
    {
      index: 1,
      title: 'Machine-Speed API Recon, Auth Probing & ~1s Distributed Spray (B1, B2, B3)',
      subtitle: 'ARTEX Mines .js.map/OpenAPI, Probes 60+ SSO Routes & Sprays Accounts at Machine Cadence',
      description:
        'Operating from console ports 8787/8790/8890 and local datastore 5435, the ARTEX multi-agent runner chains source-map and swagger discovery into unseen admin APIs (B1), hammers >=60 SSO/JWT variants in 120 seconds (B2), and shifts into a ~1-second distributed password spray rotating User-Agents and IPs (B3).',
      mitreTacticPhase: 1,
      mitreTechniqueId: 'T1595.003',
      mitreTechniqueName: 'Active Scanning: Wordlist & API Surface Discovery + Distributed Spray (B1–B3)',
      activeNodeIds: ['artex-harness', 'edge-api-sso'],
      compromisedNodeIds: ['artex-harness', 'edge-api-sso'],
      keySpecs: [
        { term: 'RULES B1 & B2', value: '.js.map -> OpenAPI -> Unseen Admin API + >=60 SSO Routes / 120s' },
        { term: 'RULE B3 SPRAY', value: '~1s Cadence Rotating UAs/IPs (Storm-0940: 327 Accts, ~2,900/min)' },
        { term: 'CLASS A/B MARKERS', value: '### ARTX-AGENT · X-ARTX-KEY · ArtExVerify/1.0 · artex-probe-*' },
      ],
    },
    {
      index: 2,
      title: 'Agentic Cloud Retry (B4) & Vendor Service Principal Role Escalation (B6)',
      subtitle: 'LLM Self-Corrects ARM 4xx in 28–80s While Compromised Vendor SP Grants Global Admin From Internal IPv6',
      description:
        'When a Service Principal without MFA receives an Azure ARM 4xx rejection, the LLM parses the error and issues a self-corrected api-version retry within 28–80 seconds to read Key Vault (B4). In the Storm-0940 / ConnectWise case (B6), a compromised multi-tenant vendor SP assigns itself Global Administrator from a Microsoft-internal private IPv6—defeating IP allow-lists—and mints 2028 client secrets via Python-urllib/3.12.',
      mitreTacticPhase: 2,
      mitreTechniqueId: 'T1098.001',
      mitreTechniqueName: 'Account Manipulation: Additional Cloud Credentials & Vendor SP Escalation (B4, B6)',
      activeNodeIds: ['edge-api-sso', 'cloud-sp-tenant'],
      compromisedNodeIds: ['artex-harness', 'edge-api-sso', 'cloud-sp-tenant'],
      keySpecs: [
        { term: 'RULE B4 RETRY', value: 'No-MFA SP -> ARM 4xx -> 28–80s Self-Corrected api-version -> Key Vault' },
        { term: 'RULE B6 CASE', value: 'Vendor SP -> Global/Exchange Admin (~50 Tenants, Internal IPv6)' },
        { term: 'PERSISTENCE', value: 'Python-urllib/3.12 Adds 2028 Client Secrets + Sorted-GUID Graph Sweep' },
      ],
    },
    {
      index: 3,
      title: 'Webshell Foothold (B5), Host Workspace Artifacts & CI/CD / Kubernetes Pivot (B7–B10)',
      subtitle: 'Prefixed PHP Webshells, C:\\ProgramData\\artx5v\\ Staging, Rogue Runners & Container Escapes',
      description:
        'ARTEX sub-agents write prefixed webshells (^zzartx\\d+\\.php$, ?k=x9f3c2b7e, ### ARTX-AGENT) via SQL INTO OUTFILE, create qa_* / ArtexProbe accounts, drop Sophos-confirmed Windows artifacts (C:\\ProgramData\\artx5v\\, i<intentID>_<purpose>.<ext>, MARKER123), register sink-* GitHub runners, and pivot across CI/CD secret pipelines and Kubernetes hostPath mounts (B7–B10).',
      mitreTacticPhase: 3,
      mitreTechniqueId: 'T1505.003',
      mitreTechniqueName: 'Server Software Component: Web Shell, Host Staging & CI/CD / K8s Pivot (B5, B7–B10)',
      activeNodeIds: ['cloud-sp-tenant', 'webshell-cicd-host'],
      compromisedNodeIds: ['artex-harness', 'edge-api-sso', 'cloud-sp-tenant', 'webshell-cicd-host'],
      keySpecs: [
        { term: 'RULE B5 SHELL', value: 'zzartx01.php (?k=x9f3c2b7e) · SQL INTO OUTFILE · qa_* / ArtexProbe' },
        { term: 'HOST & WORKSPACE', value: 'C:\\ProgramData\\artx5v\\ · MARKER123 · .claude/.codex + Ports 8787/5435' },
        { term: 'RULES B7–B10', value: 'CI/CD Secret Encode · K8s hostPath/nsenter · sink-* Runner · GitLab->DB' },
      ],
    },
    {
      index: 4,
      title: 'MMD-072-2026 8-Gate Playbook, T1–T4 Escalation & Multi-Layer Detection Lock',
      subtitle: 'G1–G8 Pipeline Turns Noisy T4 Strings + T3 LLM/OAST Egress + T2 Behaviors Into Confirmed T1 Containment',
      description:
        'Defenders operationalize MalwareMustDie MMD-072-2026 across 8 engineering gates (G1 Intake through G8 90-day IP decay and FP testing). Standalone T4 strings are held for enrichment while T3 LLM/OAST telemetry (xcai.pro, *.oast.me, webhook.site) paired with T2 behavioral rules (B1–B10) auto-escalates to Tier T1 across Zeek, Sentinel KQL (k01–k08), Sigma, Suricata 7, Snort 3, osquery, YARA, and STIX 2.1.',
      mitreTacticPhase: 4,
      mitreTechniqueId: 'T1071.001',
      mitreTechniqueName: 'Application Layer Protocol & Behavior-First 8-Gate Detection (MMD-072-2026)',
      activeNodeIds: ['webshell-cicd-host', 'llm-oast-egress', 'mmd-8gate-soc'],
      compromisedNodeIds: ['artex-harness'],
      keySpecs: [
        { term: '8-GATE PIPELINE', value: 'G1 Intake -> G2 V1–V4 -> G3 Class A–F -> G4 HOLD -> G5 T1–T4 -> G6–G8' },
        { term: 'ESCALATION LAW', value: 'T4 + T1/T2 -> Higher Tier · T3 + T2 -> Auto-Escalate to T1' },
        { term: '7-FORMAT PACK', value: 'Zeek + KQL (k01–k08) + Sigma + Suricata/Snort + osquery + YARA + STIX' },
      ],
    },
  ],
  telemetry: ARTEX_TELEMETRY,
};

export const stepGuide: RawScenarioStepGuideData = {
  scenarioId: 'mmd-072-2026-artex-multi-agent-detection',
  briefing: {
    headline: 'How a Swarm of Clockwork Courier Drones Outran Static Guards — Until an Eight-Gate Sorting Tower Trapped Their Rhythm',
    storyAnalogy:
      'Imagine a gleaming brass telegraph and dispatch exchange where human clerks usually walk from desk to desk checking one ledger at a time. Overnight, an unseen operator switches on an automated dispatch rail launching a swarm of brass clockwork scout drones. First, the drones fan out across the public blueprint racks, pry open hidden rear corridors, and spin a rapid-fire keycard dialer ticking once every second against hundreds of employee doors. Next, inside the executive vault wing, a robotic brass arm hits a jammed latch, reads the rejection stamp, waits forty seconds, adjusts its own grip, and opens the cabinet—while a trusted outside contractor pass walks down an internal glass corridor, promotes itself to Chief Director across fifty branch offices, and stamps spare multi-year vault keys for neighboring booths. Below the floorboards, a tiny marked brass relay drops through a basement hatch, copies storage ledgers, and slips through a maintenance crawlspace into the workshop annex. Because the intruder can repaint any single drone’s nameplate in seconds, perimeter guards stop chasing single paint colors and instead erect an eight-gate inspection sorting tower that drops noisy generic envelopes into amber holding bins while snapping crimson confirmed locks onto the unmistakable chain of drone cadence, self-correcting vault retries, contractor badge minting, and rooftop courier flashes.',
    plainSummary:
      'In this scenario (T1595.003 / MMD-072-2026, ARTEX Multi-Agent Intrusion & Behavior-First Detection), an adversary misuses the open-source ARTEX LLM-driven multi-agent harness across an internet-facing API gateway, multi-tenant cloud plane, and web/CI-CD fleet. The intrusion unfolds in one continuous arc: sub-agents mine source maps and run a ~1-second distributed password spray, then self-correct cloud ARM 4xx rejections and escalate a multi-tenant vendor Service Principal from internal IPv6 before planting prefixed webshells and pivoting across Kubernetes and CI/CD pipelines. Steps #1 through #4 and the Memory tab trace each behavioral handoff (B1–B10) alongside the MalwareMustDie 8-gate playbook (Zeek SumStats, Azure AD / Sentinel KQL, Sigma, Suricata 7, Sysmon, auditd, osquery, and YARA) that elevates T3 + T2 telemetry to Tier T1 while holding noisy T4 strings.',
    diagramTopologySummary:
      'Six-node autonomous intrusion and defense architecture linking ARTEX Multi-Agent Core (ports 8787/8790/8890/5435), Edge API & SSO Gateway (B1–B3), Multi-Tenant Cloud Plane (B4 ARM retry & B6 vendor SP escalation), Web/Host/CI-CD Fleet (B5 webshells, ProgramData\\artx5v, B7–B10), LLM Gateway & OAST Mesh (xcai.pro, *.oast.me, webhook.site), and the MMD-072-2026 8-Gate SOC.',
    documentedAdvisory:
      'Grounded in MalwareMustDie MMD-072-2026 (Pack v1.1.7, 29 Nov 2026, TLP:CLEAR), Microsoft Threat Intelligence / Storm-0940 ConnectWise Cloud Backup disclosures, Sophos X-Ops, Google GTIG/Mandiant, Wiz, CrowdStrike, JPCERT/CC, and MITRE ATT&CK T1595.003 / T1098.001 / T1505.003.',
  },
  steps: [
    {
      stepNumber: 1,
      mitreId: 'T1595.003',
      plainTitle: 'Machine-Speed API Recon, Auth Probing & ~1-Second Distributed Spray (Rules B1–B3)',
      storyAnalogy:
        'A cluster of brass clockwork scout drones zips out of the dispatch rail toward the public lobby racks. In seconds they strip down unguarded building blueprints to find unlisted backroom doors, rattle sixty entrance turnstiles in two minutes, and roll a revolving brass keycard wheel clicking once every second against hundreds of staff lockers from dozens of rotating disguises.',
      simpleExplanation:
        'Just as the clockwork scout drones strip public lobby blueprints and spin a one-second keycard dialer, the ARTEX multi-agent runner launches specialized sub-agents from console ports 8787/8790/8890 (the local web operator control plane) backed by datastore port 5435 (an embedded PostgreSQL database storing discovered endpoints and credential state). Within minutes, those agents automatically harvest exposed source maps, enumerate hidden API routes, stress-test federated SSO endpoints, and launch a machine-paced distributed password spray across hundreds of accounts.',
      howItWorksInPractice:
        'Under MMD-072-2026 behavioral rules: B1 chains JavaScript source-map/config mining (*.js.map, env.js, config.json) into swagger/openapi specs and newly touched admin APIs or SSRF 302 metadata checks; B2 probes >=60 SSO route variants inside 120 seconds alongside alg:none JWTs, malformed OAuth flows, and ~25,000-record low-and-slow enumeration; and B3 executes a ~1-second cadence distributed password spray rotating User-Agents and source IPs (calibrated on Storm-0940 hitting 327 accounts across 8 organizations with >151k failed logons at ~2,900/min peak).',
      diagramAlignment:
        'Follow Step #1 from Node 1 (ARTEX Multi-Agent Core) into Node 2 (Edge API & SSO Gateway) across Suricata 7 and Zeek SumStats.',
      detectionAndEvidence:
        'Remove production .js.map and swagger endpoints from public edges, flag Class A/B markers (X-ARTX-KEY, ArtExVerify/1.0, Mozilla/5.0 (ARTEX), artex-probe-*) via Suricata 7 and reverse-proxy access_log rules, and run Zeek SumStats B1/B2/B3 behavioral windows so renamed agents are still caught.',
    },
    {
      stepNumber: 2,
      mitreId: 'T1098.001',
      plainTitle: 'Agentic Cloud Retry (B4) & IP-Agnostic Vendor Service Principal Escalation (B6)',
      storyAnalogy:
        'Inside the high-security vault wing, a mechanical brass arm tries an outdated vault combination and gets a red rejection stamp. Instead of giving up, it pauses forty seconds to read the error slip, recalibrates its dial, and swings the safe door wide open—while down an internal glass corridor, a trusted contractor pass promotes itself to Chief Director across fifty branch offices and stamps multi-year duplicate keys for neighboring booths.',
      simpleExplanation:
        'Mirroring the mechanical arm that reads a rejection slip and adjusts its dial forty seconds later, an LLM-backed cloud agent parses rejected Azure Resource Manager responses (HTTP 4xx control-plane errors returning supported API schema versions) and automatically replays corrected requests against secret stores. Simultaneously, compromising a multi-tenant vendor Service Principal (an automated cross-tenant identity trusted by customer directories) lets operators elevate privileges and mint long-lived credentials from Microsoft-internal IPv6 addresses that bypass traditional IP allow-lists.',
      howItWorksInPractice:
        'Rule B4 tracks a Service Principal signing in without MFA, receiving an Azure ARM 4xx error, and issuing a self-corrected api-version retry 28–80 seconds later before reading Key Vault or Storage secrets. Rule B6 captures the October 2026 Storm-0940 / ConnectWise Cloud Backup pattern: a compromised multi-tenant vendor Service Principal grants itself Global Administrator or Exchange Administrator across ~50 tenants from a Microsoft-internal private IPv6 address (completely defeating IP allow-lists), followed within minutes by a Python-urllib/3.12 script minting multi-year client secrets (expiring 2028) and sweeping Graph tokens in sorted GUID order.',
      diagramAlignment:
        'Follow Step #2 from Node 2 (Edge API & SSO Gateway) into Node 3 (Multi-Tenant Cloud Plane) via Entra ID AuditLogs and AzureActivity.',
      detectionAndEvidence:
        'Deploy Azure AD (Entra ID) AuditLogs Sentinel KQL rules (k01–k08 / B6) and Sigma cloud rules that alert IP-agnostically whenever a Service Principal receives a privileged directory role and adds client secrets within 30 minutes, and hunt B4 AzureActivity 4xx -> 28–80s corrected-retry -> Key Vault read chains.',
    },
    {
      stepNumber: 3,
      mitreId: 'T1505.003',
      plainTitle: 'Webshell Foothold (B5), Host Workspace Artifacts & CI/CD / Kubernetes Pivot (B7–B10)',
      storyAnalogy:
        'With master passes in hand, the swarm pries up a loose floorboard tile to install a small marked brass relay box beneath the front desk. The hidden box quietly photocopies ledger drawers, issues unauthorized helper badges, stashes numbered toolkits inside a utility closet, and opens a maintenance crawlspace straight into the factory workshop next door.',
      simpleExplanation:
        'Just as the hidden brass relay box slips under a loose floorboard tile and opens a crawlspace into the workshop annex, ARTEX sub-agents convert initial web or cloud footholds into durable multi-layer persistence. They drop prefixed webshells (lightweight remote-command scripts written directly into public webroots via database file-write clauses), plant numbered Windows staging folders, register rogue CI/CD build runners (automated pipeline workers that silently harvest repository secrets), and mount host filesystems from Kubernetes pods to break out onto underlying cluster nodes.',
      howItWorksInPractice:
        'Rule B5 catches prefixed PHP webshells (^artx[_-], ^zzartx\\d+\\.php$, ?k=x9f3c2b7e, ### ARTX-AGENT) written via SQL INTO OUTFILE or LOAD DATA LOCAL, rogue qa_* / ArtexProbe accounts, sink-* GitHub runners, and nsenter container escapes. On Windows hosts, Sophos-confirmed staging leaves C:\\ProgramData\\artx5v\\, C:\\Windows\\Temp\\artx*, i<intentID>_<purpose>.<ext>, and MARKER123/ARTX123, while operator boxes expose .claude/, .codex/, .qwen/, and CLAUDE.md alongside ports 8787/8790/8890/5435. Rules B7–B10 extend coverage to Barracuda CI/CD secret encoding, Kubernetes hostPath mounts, Bitrise GCP pivots, and 91APP GitLab-to-DB dumps.',
      diagramAlignment:
        'Follow Step #3 from Node 3 (Multi-Tenant Cloud Plane) into Node 4 (Web, Host & CI/CD Fleet) via YARA, Auditd, Sysmon EID 11, and osquery.',
      detectionAndEvidence:
        'Monitor webroot and ProgramData writes via Sysmon Event ID 11, Linux auditd, and EDR alerts backed by MMD-072-2026 YARA rules, query endpoints with osquery for ports 8787/8790/8890/5435 beside .claude/.codex/.qwen folders, and audit kube-apiserver logs to block hostPath mounts.',
    },
    {
      stepNumber: 4,
      mitreId: 'T1071.001',
      plainTitle: 'MMD-072-2026 8-Gate Playbook, T1–T4 Escalation & Multi-Layer Detection Lock',
      storyAnalogy:
        'To end false alarms without missing a disguised swarm, chief inspectors activate an eight-gate brass sorting tower spanning the entire dispatch hall. Lone generic envelopes drop harmlessly into amber observation trays, while any rooftop courier flash that arrives alongside a spinning keycard wheel, self-correcting vault arm, or contractor badge print snaps an immediate crimson lockdown shutter across all seven inspection lines.',
      simpleExplanation:
        'Like the eight-gate brass sorting tower that diverts generic mail into amber holding trays while locking onto correlated courier flashes and vault retries, catching autonomous LLM agents in production requires disciplined signal engineering. Instead of paging analysts on noisy standalone keywords (generic Class F / Tier T4 strings that appear in everyday developer workflows), the MMD-072-2026 playbook scores indicator reliability, enforces time-bounded co-occurrence windows across network, cloud, and host telemetry, and ages out ephemeral attacker IPs automatically.',
      howItWorksInPractice:
        'MalwareMustDie MMD-072-2026 routes every indicator through 8 gates: G1 Intake -> G2 Source Validation (V1–V4) -> G3 Indicator Class (A–F) -> G4 Exclusions & HOLD -> G5 Severity Tier (T1–T4) -> G6 7-Format Routing -> G7 Co-Occurrence Windows -> G8 Lifetime & False-Positive Testing (IPs alert 90 days, hunt 1 year). Standalone T4 strings never page; T4 + T1/T2 boosts severity, and T3 LLM/OAST egress (xcai.pro, artex[.]lol, webhook.site, *.oast.me, *.dnslog.cn) paired with T2 behaviors (B1–B10) auto-escalates to confirmed Tier T1 across Zeek, Sentinel KQL, Sigma, Suricata 7, Snort 3, osquery, YARA, and STIX 2.1.',
      diagramAlignment:
        'Follow Step #4 across Node 4 (Web, Host & CI/CD Fleet), Node 5 (LLM Gateway & OAST Mesh), and Node 6 (MMD-072-2026 8-Gate SOC).',
      detectionAndEvidence:
        'Deploy the correlated 7-format MMD-072-2026 pack across Zeek SumStats + DNS/SNI, Azure AD / Sentinel KQL (k01–k08), Sigma (B1–B10), Suricata 7/Snort 3, osquery, YARA, and STIX 2.1, enforce 90-day IP alert expiration, and trigger automated containment on T3 + T2 -> T1 escalations.',
    },
  ],
};
