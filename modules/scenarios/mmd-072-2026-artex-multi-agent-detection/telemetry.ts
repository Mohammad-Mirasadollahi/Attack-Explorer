import type { TelemetryEvent } from '../types';

export const ARTEX_TELEMETRY: TelemetryEvent[] = [
  {
    id: 'artex-log-1',
    no: 1,
    stageIndex: 1,
    timestamp: '00:00.240',
    sourceNodeId: 'artex-harness',
    targetNodeId: 'edge-api-sso',
    sourceLabel: 'ARTEX Harness (198.51.100.62 · Ports 8787/5435)',
    targetLabel: 'API Gateway & SSO Edge (203.0.113.18:443)',
    sourceType: 'IDS_ALERT',
    protocolOrEventId: 'Suricata 7 / Zeek HTTP · Rules B1 + B2 + B3',
    shortAction: 'B1/B2/B3 AUTONOMOUS RECON & ~1s SPRAY',
    info: 'ARTEX multi-agent runner chains .js.map/env.js -> swagger/openapi -> unseen admin APIs (B1), sends 60+ SSO route probes and alg:none JWT tests inside 120s (B2), and shifts into a ~1s-cadence distributed password spray rotating UAs and IPs (B3)',
    sizeOrCode: 'B1·B2·B3 T2',
    severity: 'HIGH',
    mitreId: 'T1595.003',
    explanation:
      'MalwareMustDie MMD-072-2026 shows that static markers (ArtExVerify/1.0, X-ARTX-KEY, Mozilla/5.0 (ARTEX)) are trivial for operators to rename. Reliable detection tracks behavior chains: JS source-map mining into undocumented admin routes (B1), high-velocity SSO/JWT auth-surface probing (B2), and ~1-second distributed password spraying (B3 — calibrated on Storm-0940 hitting 327 accounts across 8 orgs with >151k failures at ~2,900/min peak).',
    rawLog: `Zeek http.log + Suricata 7 | Sensor=EDGE-TAP-01 | src=198.51.100.62 -> dst=203.0.113.18:443
[+00.24s] GET /assets/app.bundle.js.map -> 200 OK | GET /config.json -> 200 OK | GET /openapi.json -> 200 OK
[+14.80s] GET /api/v2/internal/admin/export (never seen in 30d baseline) | Header: X-ARTX-KEY: probe-9a4f
[+38.15s] POST /oauth/token (JWT alg:none) + 64 distinct /sso/* route variants in 92s | UA=ArtExVerify/1.0
[+71.02s] Password Spray Burst: 1.02s median inter-request cadence | 48 rotating IPs | 2,840 failed logons/min`,
    detectionRule: {
      type: 'SURICATA',
      title: 'MMD-072-2026 ARTEX B1/B2/B3 Recon, Auth Probing & Confirmed Marker Correlation',
      ruleCode: `alert http $EXTERNAL_NET any -> $HOME_NET any (
  msg:"MMD-072-2026 ARTEX T1/T2 Confirmed Verification Header or Agent Marker";
  flow:to_server,established;
  http.header; content:"X-ARTX-KEY"; nocase;
  classtype:web-application-attack;
  sid:7202601; rev:1;
)
# Pair with Zeek SumStats B1/B2 behavioral policy:
# >= 1 (.js.map|env.js|config.json) + (swagger|openapi) + unseen /admin/* API within 15m
# OR >= 60 distinct SSO/OAuth route variants from a rotating cluster inside 120s`,
      mitigation:
        'Strip production JavaScript source maps (.js.map) and swagger/openapi specs from internet-facing edges, enforce phishing-resistant MFA + smart lockout against ~1s distributed sprays, and correlate Zeek SumStats B1/B2/B3 chains rather than relying on User-Agent strings alone.',
    },
  },
  {
    id: 'artex-log-2',
    no: 2,
    stageIndex: 2,
    timestamp: '00:46.610',
    sourceNodeId: 'edge-api-sso',
    targetNodeId: 'cloud-sp-tenant',
    sourceLabel: 'Compromised Vendor SP & Python-urllib/3.12',
    targetLabel: 'Multi-Tenant Entra ID / Azure ARM Control Plane',
    sourceType: 'NETWORK',
    protocolOrEventId: 'Entra ID AuditLogs + AzureActivity · Rules B4 + B6',
    shortAction: 'B4 LLM RETRY & B6 VENDOR SP ROLE ESCALATION',
    info: 'B4: Service Principal receives ARM 4xx error and self-corrects api-version in 42s to read Key Vault. B6: Compromised multi-tenant vendor SP assigns itself Global Administrator from a Microsoft-internal private IPv6 and adds a 2028 client secret via Python-urllib/3.12',
    sizeOrCode: 'B4·B6 T1',
    severity: 'CRITICAL',
    mitreId: 'T1098.001',
    explanation:
      'In the October 2026 Storm-0940 / ConnectWise Cloud Backup intrusion documented in MMD-072-2026, a compromised multi-tenant vendor Service Principal escalated itself to Global Administrator / Exchange Administrator across ~50 tenants from a Microsoft-internal private IPv6 address (bypassing IP allow-lists), followed within minutes by a Python-urllib/3.12 script adding multi-year client secrets (expiring 2028) and sweeping Graph API tokens in sorted GUID order.',
    rawLog: `EntraID AuditLogs + AzureActivity | Tenant=contoso-prod-tenant (synthetic)
[B4 +00s] Caller=sp-cloud-sync (No MFA) -> PUT /providers/Microsoft.KeyVault/vaults/kv-fin?api-version=2021-01 -> 400 InvalidApiVersion
[B4 +42s] LLM Self-Correction Retry -> GET /providers/Microsoft.KeyVault/vaults/kv-fin/secrets?api-version=2023-07-01 -> 200 OK
[B6 +03m] Operation="Add member to role" | Role="Global Administrator" | Actor=VendorSP(CloudBackup-App) | SrcIP=::ffff:internal-msft-ipv6
[B6 +06m] Operation="Update application - Certificates and secrets management" | UA="Python-urllib/3.12" | SecretEndDate=2028-11-29`,
    detectionRule: {
      type: 'KQL',
      title: 'MMD-072-2026 KQL B6 — IP-Agnostic Vendor Service Principal Role Elevation & Multi-Year Secret Add',
      ruleCode: `let RoleGrants = AuditLogs
| where TimeGenerated > ago(24h)
| where OperationName has_any ("Add member to role", "Add app role assignment")
| where tostring(TargetResources) has_any ("Global Administrator", "Exchange Administrator", "Privileged Role Administrator")
| project GrantTime = TimeGenerated, ActorAppId = tostring(InitiatedBy.app.appId), ActorName = tostring(InitiatedBy.app.displayName);
let SecretAdds = AuditLogs
| where TimeGenerated > ago(24h)
| where OperationName has "Certificates and secrets management"
| project SecretTime = TimeGenerated, TargetApp = tostring(TargetResources[0].displayName), SecretActor = tostring(InitiatedBy.app.appId);
RoleGrants
| join kind=inner SecretAdds on $left.ActorAppId == $right.SecretActor
| where SecretTime between (GrantTime .. (GrantTime + 30m))`,
      mitigation:
        'Alert IP-agnostically on any Service Principal self-assigning privileged directory roles or adding client secrets (especially multi-year secrets expiring 1-2+ years out), enforce least-privilege vendor GDAP/SP scopes, and audit cross-tenant Graph token sweeps.',
    },
  },
  {
    id: 'artex-log-3',
    no: 3,
    stageIndex: 3,
    timestamp: '01:52.890',
    sourceNodeId: 'cloud-sp-tenant',
    targetNodeId: 'webshell-cicd-host',
    sourceLabel: 'ARTEX Sub-Agent (Webshell / CI-CD / Host)',
    targetLabel: 'WEB-APP-04 & Build Runner (10.30.14.22)',
    sourceType: 'SYSMON',
    protocolOrEventId: 'osquery + YARA + Auditd · Rules B5, B7–B10',
    shortAction: 'B5 WEBSHELL, HOST WORKSPACE & CI/CD PIVOT',
    info: 'Agent writes zzartx01.php (?k=x9f3c2b7e) with ### ARTX-AGENT marker via SQL INTO OUTFILE, drops Sophos-confirmed Windows artifacts (C:\\ProgramData\\artx5v\\, i104_probe.ps1, MARKER123), and pivots to CI/CD secret encoding + Kubernetes hostPath escape',
    sizeOrCode: 'B5·B7-B10',
    severity: 'CRITICAL',
    mitreId: 'T1505.003',
    explanation:
      'Once an initial exploit succeeds, ARTEX sub-agents establish durable footholds across web, host, and DevOps planes: dropping prefixed PHP webshells (^artx[_-], ^zzartx\\d+\\.php$) and rogue qa_* / ArtexProbe accounts (B5), leaving Sophos-confirmed staging paths (C:\\ProgramData\\artx5v\\, C:\\Windows\\Temp\\artx*) and local agent workspaces (.claude/, .codex/, .qwen/, CLAUDE.md alongside ports 8787/8790/8890/5435), and abusing CI/CD secret exfiltration or Kubernetes hostPath mounts (B7–B10).',
    rawLog: `Auditd + Sysmon EID 11 + osquery | Host=WEB-APP-04 & DEV-OPS-09 (10.30.14.22)
[B5] MySQL INTO OUTFILE '/var/www/html/zzartx01.php' | Header="### ARTX-AGENT" | Query="?k=x9f3c2b7e"
[B5] UserAdd: qa_verify01 (ArtexProbe) + GitHub Runner Register: sink-runner-04 | nsenter -t 1 -m -u -n -i
[HOST] FileCreate: C:\\ProgramData\\artx5v\\i402_enum.ps1 (contains MARKER123 / ARTX123)
[OPS] osquery listening_ports: 127.0.0.1:8787, :8790, :5435 | Workspace: /home/ops/.claude/ + CLAUDE.md`,
    detectionRule: {
      type: 'YARA',
      title: 'MMD-072-2026 YARA + osquery — ARTEX Webshell, Staging Folder & Harness Port Discovery',
      ruleCode: `rule MMD_072_2026_ARTEX_Webshell_And_Staging_Artifacts {
  meta:
    author = "MalwareMustDie MMD-072-2026 (Pack v1.1.7, TLP:CLEAR)"
    reference = "https://blog.malwaremustdie.org/2026/11/mmd-072-2026-artex-detection-signature.html"
  strings:
    $banner = "### ARTX-AGENT" ascii wide
    $hdr    = "X-ARTX-KEY" ascii wide
    $ua     = "ArtExVerify/1.0" ascii wide
    $kparam = "k=x9f3c2b7e" ascii wide
    $mark1  = "MARKER123" ascii wide
    $mark2  = "ARTX123" ascii wide
    $path   = "ProgramData\\artx5v" ascii wide nocase
  condition:
    any of ($banner, $hdr, $ua, $kparam) or ($path and any of ($mark1, $mark2))
}`,
      mitigation:
        'Deploy YARA scans on webroots and C:\\ProgramData\\artx* / C:\\Windows\\Temp\\artx*, run osquery checks for listening ports 8787/8790/8890/5435 paired with .claude/.codex/.qwen workspaces, disable FILE privileges on SQL accounts, and block Kubernetes hostPath mounts via Pod Security Admission.',
    },
  },
  {
    id: 'artex-log-4',
    no: 4,
    stageIndex: 4,
    timestamp: '03:18.420',
    sourceNodeId: 'webshell-cicd-host',
    targetNodeId: 'mmd-8gate-soc',
    sourceLabel: 'Zeek Tap + Sentinel KQL + Sigma + osquery',
    targetLabel: 'MMD-072-2026 8-Gate T1–T4 Detection Engine',
    sourceType: 'IDS_ALERT',
    protocolOrEventId: '8-Gate Pipeline (G1–G8) · Tier Escalation T3+T2 -> T1',
    shortAction: '8-GATE PLAYBOOK & T1–T4 CORRELATION LOCK',
    info: 'MMD-072-2026 8-Gate playbook filters noisy T4 generic strings (HOLD/enrich), correlates T3 LLM gateway/OAST egress (xcai.pro, *.oast.me) + T2 behavioral chain (B1–B6) into confirmed T1 incident response across 7 detection formats',
    sizeOrCode: 'G1-G8 · T1',
    severity: 'CRITICAL',
    mitreId: 'T1071.001',
    explanation:
      'Rather than flooding SOC queues with brittle T4 generic strings (like "claude", "codex", or single-request scans), MalwareMustDie MMD-072-2026 enforces an 8-gate engineering pipeline (G1 Intake -> G2 Source Validation V1-V4 -> G3 Class A-F -> G4 Exclusions/HOLD -> G5 Tier T1-T4 -> G6 7-Format Routing -> G7 Co-occurrence Windows -> G8 Lifetime/FP Testing: IP alerts expire at 90d, hunt 1y). Escalation law: T4 + T1/T2 promotes severity, and T3 + T2 auto-escalates to T1.',
    rawLog: `MMD-072-2026 Pack v1.1.7 | 8-Gate Correlation Engine | License: DRL 1.1 (TLP:CLEAR)
[G1-G3] Ingested Signals: Class A (X-ARTX-KEY) + Class C (B4 ARM 4xx->42s retry, B6 SP Global Admin) + Class E (xcai.pro SNI)
[G4-G5] Generic T4 strings ("claude", "verify") -> HELD for enrichment only (0 standalone pages)
[G6-G7] Co-occurrence Trigger: T3 (xcai.pro + webhook.site OAST) + T2 (B1/B2/B4/B6 chain) ==> AUTO-ESCALATE TO TIER T1
[G8]    Lifecycle Policy: Ephemeral Infra IPs = 90d Alert / 1y Hunt | Formats Emitted: Sigma, KQL, Suricata, Snort, Zeek, osquery, YARA, STIX 2.1`,
    detectionRule: {
      type: 'SIGMA',
      title: 'MMD-072-2026 Sigma — ARTEX Local Harness Ports (8787/8790/8890/5435) & OAST/LLM Gateway Co-Occurrence',
      ruleCode: `title: MMD-072-2026 ARTEX Autonomous Agent Harness & LLM/OAST Egress Correlation
status: stable
logsource:
  category: network_connection
detection:
  selection_harness_ports:
    DestinationPort:
      - 8787
      - 8790
      - 8890
      - 5435
  selection_llm_oast_egress:
    DestinationHostname|endswith:
      - 'xcai.pro'
      - '.oast.me'
      - '.dnslog.cn'
      - 'webhook.site'
      - 'artex.lol'
  condition: selection_harness_ports or selection_llm_oast_egress
falsepositives:
  - Authorized security research labs (verify against G4 exclusion list; escalate when paired with B1-B6)
level: critical`,
      mitigation:
        'Implement the full 7-format MMD-072-2026 pack (Zeek L3/L4 + SumStats, Sentinel KQL k01-k08, Sigma B1-B10, Suricata 7/Snort 3, osquery, YARA, STIX 2.1), enforce 90-day IP alert decay, and isolate any host firing T3 + T2 -> T1 escalation.',
    },
  },
];
