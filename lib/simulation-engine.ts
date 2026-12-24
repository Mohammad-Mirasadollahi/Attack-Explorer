import type {
  AttackCategory,
  AttackScenario,
  AttackStage,
  TelemetryEvent,
  TelemetrySourceType } from '@/modules/scenarios/types';
import {
  formatAttackCategoryLabel,
  getAttackCategoryGroupMeta,
} from './attack-category-labels';

export { formatAttackCategoryLabel };

export type ActiveEnvironmentId = 'WORKSTATION' | 'SERVER' | 'CLOUD';

export const DEFAULT_ACTIVE_ENVIRONMENT: ActiveEnvironmentId = 'WORKSTATION';

export interface ActiveEnvironmentProfile {
  id: ActiveEnvironmentId;
  shortLabel: string;
  badgeLabel: string;
  fullTitle: string;
  hostname: string;
  primaryHostname: string;
  ipSubnet: string;
  subnetBadge: string;
  osOrPlatform: string;
  osSummary: string;
  telemetryTag: string;
  environmentTag: string;
  logCollectorLabel: string;
  accentHex: string;
  architectureCode: string;
  architectureHeadline: string;
  architectureDescription: string;
}

export const ACTIVE_ENVIRONMENT_PROFILES: Record<
  ActiveEnvironmentId,
  ActiveEnvironmentProfile
> = {
  WORKSTATION: {
    id: 'WORKSTATION',
    shortLabel: 'Workstation',
    badgeLabel: 'Target Workstation',
    fullTitle: 'Target Workstation (WKS-04 · Windows 11 Endpoint)',
    hostname: 'WKS-04.corp.local',
    primaryHostname: 'WKS-04.corp.local',
    ipSubnet: '10.10.4.15 · VLAN 20',
    subnetBadge: '10.10.4.15 · VLAN 20',
    osOrPlatform: 'Windows 11 Enterprise 23H2 (Endpoint)',
    osSummary: 'Windows 11 Enterprise 23H2 (Endpoint)',
    telemetryTag: 'ENV:WORKSTATION/WKS-04',
    environmentTag: 'ENV:WORKSTATION/WKS-04',
    logCollectorLabel: 'Sysmon EID / WinSec Endpoint',
    accentHex: '#0284C7',
    architectureCode: 'ARCH-WKS-VLAN20',
    architectureHeadline: 'ARCHITECTURE: TARGET WORKSTATION (VLAN 20 ENDPOINT)',
    architectureDescription: 'Endpoint Access VLAN 20 (WKS-04) executing user-mode process & memory syscalls monitored by Sysmon EDR.' },
  SERVER: {
    id: 'SERVER',
    shortLabel: 'Server',
    badgeLabel: 'Domain Controller',
    fullTitle: 'Domain Controller (CORP-DC01 · Windows Server 2022 AD DS)',
    hostname: 'CORP-DC01.corp.local',
    primaryHostname: 'CORP-DC01.corp.local',
    ipSubnet: '10.10.0.5 · VLAN 10 Tier-0',
    subnetBadge: '10.10.0.5 · VLAN 10 Tier-0',
    osOrPlatform: 'Windows Server 2022 Datacenter (AD DS / KDC)',
    osSummary: 'Windows Server 2022 Datacenter (AD DS / KDC)',
    telemetryTag: 'ENV:SERVER/CORP-DC01',
    environmentTag: 'ENV:SERVER/CORP-DC01',
    logCollectorLabel: 'AD-DS KDC / WinSec Server Audit',
    accentHex: '#7C3AED',
    architectureCode: 'ARCH-DC01-TIER0',
    architectureHeadline: 'ARCHITECTURE: TIER-0 DOMAIN CONTROLLER & CORE SERVER (VLAN 10)',
    architectureDescription: 'Datacenter Core Switch routing SMB/Kerberos (:88/:445) to Tier-0 Domain Controller CORP-DC01 & NTDS.dit vault.' },
  CLOUD: {
    id: 'CLOUD',
    shortLabel: 'Cloud',
    badgeLabel: 'Cloud Environment',
    fullTitle: 'Cloud Environment (eks-prod-01 · AWS VPC & Kubernetes Cluster)',
    hostname: 'eks-prod-node-01.aws.internal',
    primaryHostname: 'eks-prod-node-01.aws.internal',
    ipSubnet: '172.31.16.40 · VPC prod-us-east-1',
    subnetBadge: '172.31.16.40 · VPC prod-us-east-1',
    osOrPlatform: 'AWS EKS Container Runtime & IAM Control Plane',
    osSummary: 'AWS EKS Container Runtime & IAM Control Plane',
    telemetryTag: 'ENV:CLOUD/AWS-EKS-VPC',
    environmentTag: 'ENV:CLOUD/AWS-EKS-VPC',
    logCollectorLabel: 'CloudTrail / GuardDuty & Falco eBPF',
    accentHex: '#059669',
    architectureCode: 'ARCH-CLOUD-VPC-EKS',
    architectureHeadline: 'ARCHITECTURE: CLOUD ENVIRONMENT (AWS VPC · EKS POD & IAM)',
    architectureDescription: 'Cloud ALB/WAF ingress into VPC Kubernetes Pod (eks-prod-01), container runtime execution & IAM IMDSv2/S3 plane.' } };

export const ACTIVE_ENVIRONMENT_LIST: ActiveEnvironmentProfile[] = [
  ACTIVE_ENVIRONMENT_PROFILES.WORKSTATION,
  ACTIVE_ENVIRONMENT_PROFILES.SERVER,
  ACTIVE_ENVIRONMENT_PROFILES.CLOUD,
];

export type HostSource = Pick<AttackScenario, 'affectedHost'>;

/** The default environment is the scenario's own affected host. The other two are chosen by the reader in the settings. */
export function getActiveEnvironmentProfile(
  envId: ActiveEnvironmentId = DEFAULT_ACTIVE_ENVIRONMENT,
  scenario?: HostSource
): ActiveEnvironmentProfile {
  const host = scenario?.affectedHost;
  if (host && envId === DEFAULT_ACTIVE_ENVIRONMENT) {
    return {
      ...ACTIVE_ENVIRONMENT_PROFILES[DEFAULT_ACTIVE_ENVIRONMENT],
      shortLabel: host.name,
      badgeLabel: host.kind,
      fullTitle: `${host.kind} (${host.name} · ${host.os})`,
      hostname: host.name,
      primaryHostname: host.name,
      ipSubnet: host.address,
      subnetBadge: host.address,
      osOrPlatform: host.os,
      osSummary: host.os,
      telemetryTag: `HOST:${host.name}`,
      environmentTag: `HOST:${host.name}`,
      logCollectorLabel: `Logs of ${host.name}`,
      architectureCode: host.name,
      architectureHeadline: `ARCHITECTURE: ${host.kind.toUpperCase()} ${host.name}`,
      architectureDescription: `${host.kind} ${host.name} (${host.address}), ${host.os}.`,
    };
  }
  return (
    ACTIVE_ENVIRONMENT_PROFILES[envId] ||
    ACTIVE_ENVIRONMENT_PROFILES.WORKSTATION
  );
}

export interface TaggedTelemetryEvent extends TelemetryEvent {
  activeEnvironmentId: ActiveEnvironmentId;
  activeEnvironmentBadge: string;
  activeEnvironmentTag: string;
  activeEnvironmentHost: string;
  activeEnvironmentIpSubnet: string;
  environmentTaggedInfo: string;
}

export function tagTelemetryEventWithEnvironment(
  event: TelemetryEvent,
  envId: ActiveEnvironmentId = DEFAULT_ACTIVE_ENVIRONMENT,
  scenario?: HostSource
): TaggedTelemetryEvent {
  const profile = getActiveEnvironmentProfile(envId, scenario);
  return {
    ...event,
    activeEnvironmentId: profile.id,
    activeEnvironmentBadge: profile.badgeLabel,
    activeEnvironmentTag: profile.telemetryTag,
    activeEnvironmentHost: profile.hostname,
    activeEnvironmentIpSubnet: profile.ipSubnet,
    environmentTaggedInfo: `[${profile.badgeLabel} · ${profile.telemetryTag}] ${event.info}` };
}

function tagTelemetryListWithEnvironment(
  events: TelemetryEvent[],
  envId: ActiveEnvironmentId = DEFAULT_ACTIVE_ENVIRONMENT,
  scenario?: HostSource
): TaggedTelemetryEvent[] {
  return events.map((ev) => tagTelemetryEventWithEnvironment(ev, envId, scenario));
}

export interface ComputedStageView {
  scenario: AttackScenario;
  currentStage: AttackStage | null; // null when activeStageIndex === 0
  activeMitrePhase: number;
  activeEnvironment: ActiveEnvironmentId;
  environmentProfile: ActiveEnvironmentProfile;
  visibleTelemetry: TaggedTelemetryEvent[];
  activeNodeIds: Set<string>;
  compromisedNodeIds: Set<string>;
  activeEdges: Array<{
    from: string;
    to: string;
    event: TaggedTelemetryEvent;
    isCurrentStepEdge: boolean;
  }>;
}

export type ScenarioSortOption =
  | 'DEFAULT'
  | 'NAME_ASC'
  | 'STAGES_DESC'
  | 'STAGES_ASC'
  | 'MITRE_CODE';

export type ScenarioGroupByMode = 'CATEGORY' | 'MITRE_PHASE' | 'FLAT';

type ScenarioSortable = {
  name: string;
  code: string;
  stageCount?: number;
  stages?: readonly unknown[];
};

type ScenarioGroupable = {
  category: Exclude<AttackCategory, 'ALL'>;
  primaryMitrePhase: number;
};

function scenarioStageCount(scenario: ScenarioSortable): number {
  return scenario.stageCount ?? scenario.stages?.length ?? 0;
}

export interface CategorizedScenarioGroup<
  T extends ScenarioGroupable = AttackScenario,
> {
  groupKey: string;
  label: string;
  scenarios: T[];
}

export function clampPanelDimension(
  value: number,
  min: number,
  max: number
): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, Math.round(value)));
}

export function filterScenarios(
  scenarios: AttackScenario[],
  category: AttackCategory,
  searchQuery: string
): AttackScenario[] {
  const q = searchQuery.trim().toLowerCase();
  return scenarios.filter((sc) => {
    if (category !== 'ALL') {
      if (category === 'ACTIVE_DIRECTORY') {
        if (
          sc.category !== 'ACTIVE_DIRECTORY' &&
          sc.category !== 'NETWORK_WEB'
        ) {
          return false;
        }
      } else if (sc.category !== category) {
        return false;
      }
    }
    if (!q) return true;
    const haystacks = [
      sc.id,
      sc.code,
      sc.name,
      sc.shortSubtitle,
      sc.overview,
      ...sc.specs.map((s) => s.value),
      ...sc.stages.map(
        (st) => `${st.mitreTechniqueId} ${st.mitreTechniqueName} ${st.title}`
      ),
      ...sc.telemetry.map((t) => `${t.protocolOrEventId} ${t.info} ${t.mitreId}`),
    ];
    return haystacks.some((h) => h.toLowerCase().includes(q));
  });
}

export function sortScenarios<T extends ScenarioSortable>(
  scenarios: T[],
  sortBy: ScenarioSortOption
): T[] {
  const copy = [...scenarios];
  switch (sortBy) {
    case 'NAME_ASC':
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    case 'STAGES_DESC':
      return copy.sort(
        (a, b) =>
          scenarioStageCount(b) - scenarioStageCount(a) ||
          a.name.localeCompare(b.name)
      );
    case 'STAGES_ASC':
      return copy.sort(
        (a, b) =>
          scenarioStageCount(a) - scenarioStageCount(b) ||
          a.name.localeCompare(b.name)
      );
    case 'MITRE_CODE':
      return copy.sort((a, b) => a.code.localeCompare(b.code));
    case 'DEFAULT':
    default:
      return copy;
  }
}

function getMitreTacticGroupMeta(phase: number): {
  key: string;
  label: string;
  order: number;
} {
  if (phase <= 2) {
    return {
      key: 'INITIAL_EXECUTION',
      label: 'Initial Access & Execution',
      order: 1,
    };
  }
  if (phase <= 5) {
    return {
      key: 'EVASION_PRIVILEGE',
      label: 'Defense Evasion & Injection',
      order: 2,
    };
  }
  if (phase <= 8) {
    return {
      key: 'CREDENTIAL_LATERAL',
      label: 'Credential Access & Lateral',
      order: 3,
    };
  }
  return {
    key: 'C2_EXFIL_IMPACT',
    label: 'C2, Exfiltration & Impact',
    order: 4,
  };
}

export function categorizeScenarios<T extends ScenarioGroupable>(
  scenarios: T[],
  groupBy: ScenarioGroupByMode
): CategorizedScenarioGroup<T>[] {
  if (groupBy === 'FLAT') {
    return [
      {
        groupKey: 'ALL',
        label: 'All Scenarios',
        scenarios },
    ];
  }

  if (groupBy === 'MITRE_PHASE') {
    const map = new Map<
      string,
      { label: string; order: number; list: T[] }
    >();
    for (const sc of scenarios) {
      const meta = getMitreTacticGroupMeta(sc.primaryMitrePhase);
      const existing = map.get(meta.key);
      if (existing) {
        existing.list.push(sc);
      } else {
        map.set(meta.key, {
          label: meta.label,
          order: meta.order,
          list: [sc],
        });
      }
    }
    return Array.from(map.entries())
      .sort((a, b) => a[1].order - b[1].order)
      .map(([groupKey, val]) => ({
        groupKey,
        label: val.label,
        scenarios: val.list }));
  }

  // Default: 'CATEGORY'
  const map = new Map<
    string,
    { label: string; order: number; list: T[] }
  >();
  for (const sc of scenarios) {
    const meta = getAttackCategoryGroupMeta(sc.category);
    const existing = map.get(sc.category);
    if (existing) {
      existing.list.push(sc);
    } else {
      map.set(sc.category, {
        label: meta.label,
        order: meta.order,
        list: [sc],
      });
    }
  }
  return Array.from(map.entries())
    .sort((a, b) => a[1].order - b[1].order)
    .map(([groupKey, val]) => ({
      groupKey,
      label: val.label,
      scenarios: val.list }));
}

export function stepForward(scenario: AttackScenario, currentStageIndex: number): number {
  if (currentStageIndex < scenario.stages.length) {
    return currentStageIndex + 1;
  }
  return scenario.stages.length;
}

export function stepBackward(currentStageIndex: number): number {
  if (currentStageIndex > 0) {
    return currentStageIndex - 1;
  }
  return 0;
}

export function computeStageView(
  scenario: AttackScenario,
  activeStageIndex: number,
  telemetryFilter: TelemetrySourceType | 'ALL' = 'ALL',
  activeEnvironment: ActiveEnvironmentId = DEFAULT_ACTIVE_ENVIRONMENT
): ComputedStageView {
  const clampedStageIndex = Math.max(0, Math.min(activeStageIndex, scenario.stages.length));
  const currentStage =
    clampedStageIndex === 0
      ? null
      : scenario.stages.find((s) => s.index === clampedStageIndex) || null;

  const activeMitrePhase = currentStage
    ? currentStage.mitreTacticPhase
    : scenario.primaryMitrePhase;

  const environmentProfile = getActiveEnvironmentProfile(activeEnvironment, scenario);

  // In Overview (stage 0), show all telemetry events.
  // In Step 1..N, show telemetry events up to and including the current stage!
  const stageFilteredTelemetry = tagTelemetryListWithEnvironment(
    clampedStageIndex === 0
      ? scenario.telemetry
      : scenario.telemetry.filter((t) => t.stageIndex <= clampedStageIndex),
    activeEnvironment,
    scenario
  );

  const visibleTelemetry =
    telemetryFilter === 'ALL'
      ? stageFilteredTelemetry
      : stageFilteredTelemetry.filter((t) => t.sourceType === telemetryFilter);

  const activeNodeIds = new Set<string>();
  const compromisedNodeIds = new Set<string>();

  if (clampedStageIndex === 0) {
    scenario.nodes.forEach((n) => activeNodeIds.add(n.id));
    scenario.stages.forEach((st) =>
      st.compromisedNodeIds.forEach((id) => compromisedNodeIds.add(id))
    );
  } else if (currentStage) {
    currentStage.activeNodeIds.forEach((id) => activeNodeIds.add(id));
    currentStage.compromisedNodeIds.forEach((id) => compromisedNodeIds.add(id));
  }

  const activeEdges = stageFilteredTelemetry.map((ev) => ({
    from: ev.sourceNodeId,
    to: ev.targetNodeId,
    event: ev,
    isCurrentStepEdge: clampedStageIndex === 0 || ev.stageIndex === clampedStageIndex }));

  return {
    scenario,
    currentStage,
    activeMitrePhase,
    activeEnvironment,
    environmentProfile,
    visibleTelemetry,
    activeNodeIds,
    compromisedNodeIds,
    activeEdges };
}

export interface LogAnalysisFinding {
  title: string;
  mitreId: string;
  severity: 'HIGH' | 'CRITICAL' | 'MEDIUM';
  matchedPattern: string;
  explanation: string;
  recommendedScenarioId: string;
}

export function analyzeCustomLogInput(rawText: string): LogAnalysisFinding[] {
  const text = rawText.trim();
  if (!text) return [];

  const findings: LogAnalysisFinding[] = [];

  if (
    /NtUnmapViewOfSection|WriteProcessMemory|CREATE_SUSPENDED|EventID>25|Image is replaced|0x1fffff/i.test(
      text
    )
  ) {
    findings.push({
      title: 'Process Hollowing & Cross-Process Memory Tampering Detected',
      mitreId: 'T1055.012',
      severity: 'CRITICAL',
      matchedPattern: 'NtUnmapViewOfSection / WriteProcessMemory / Sysmon EID 25',
      explanation: 'Presence of memory unmapping APIs or Sysmon Event ID 10/25 indicates a legitimate process container is being hollowed out and injected with malicious code.',
      recommendedScenarioId: 'process-hollowing' });
  }

  if (/\$\{.*jndi:|ldap:\/\/|Exploit\.class|CAFEBABE/i.test(text)) {
    findings.push({
      title: 'Log4Shell JNDI Injection Exploit Signature (CVE-2021-44228)',
      mitreId: 'T1190',
      severity: 'CRITICAL',
      matchedPattern: '${jndi:ldap://...} / Remote Java Class Loading',
      explanation: 'JNDI lookup tokens in HTTP headers or outbound LDAP connections from a Java process indicate active CVE-2021-44228 exploitation.',
      recommendedScenarioId: 'log4shell-dfir' });
  }

  if (/AmsiScanBuffer|amsi\.dll|0xB8,\s*0x57,\s*0x00,\s*0x07,\s*0x80|ReflectiveLoader|EventID>4104/i.test(text)) {
    findings.push({
      title: 'In-Memory AMSI Patching & Fileless PowerShell Execution',
      mitreId: 'T1685',
      severity: 'CRITICAL',
      matchedPattern: 'AmsiScanBuffer / VirtualProtect / 0x80070057 Patch',
      explanation: 'The script modifies memory permissions on amsi.dll!AmsiScanBuffer to return E_INVALIDARG and blind Windows Defender before reflective loading.',
      recommendedScenarioId: 'amsi-reflective-dll' });
  }

  if (/4769|0x17|RC4|kerberoast|PSEXESVC|7045|NtLmSsp/i.test(text)) {
    findings.push({
      title: 'Active Directory Kerberoasting (0x17) / Lateral Movement Detected',
      mitreId: 'T1558.003',
      severity: 'HIGH',
      matchedPattern: 'Event ID 4769 (0x17 RC4) / Event ID 4624 / 7045',
      explanation: 'Kerberos TGS requests downgraded to RC4-HMAC (0x17) or remote service installation via SCM indicate Active Directory credential harvesting and lateral movement.',
      recommendedScenarioId: 'ad-kerberoasting' });
  }

  if (/vssadmin.*delete\s+shadows|shadowcopy\s+delete|Restore-My-Files|\.lockbit|recoveryenabled\s+No/i.test(text)) {
    findings.push({
      title: 'Ransomware Pre-Encryption Behavior: Volume Shadow Copy Deletion',
      mitreId: 'T1490',
      severity: 'CRITICAL',
      matchedPattern: 'vssadmin delete shadows /all /quiet',
      explanation: 'Deleting Volume Shadow Copies via vssadmin or WMI is a high-confidence ransomware precursor prior to mass file encryption.',
      recommendedScenarioId: 'ransomware-shadow-wipe' });
  }

  if (/EventID>22|badactor-dns|[a-f0-9]{24 }\./i.test(text)) {
    findings.push({
      title: 'High-Entropy Subdomain DNS Tunneling & Exfiltration',
      mitreId: 'T1071.004',
      severity: 'HIGH',
      matchedPattern: 'Hex/Base64 Subdomain > 24 Chars in DNS Query',
      explanation: 'Long hexadecimal subdomain labels in DNS TXT/A queries indicate covert data exfiltration or C2 tunneling over port 53.',
      recommendedScenarioId: 'dns-tunneling-exfil' });
  }

  if (/apds\.dll|apds:\/\/|GrimResource|\.msc.*mmc\.exe/i.test(text)) {
    findings.push({
      title: 'Elastic Security Labs: GrimResource MMC (.msc) Execution',
      mitreId: 'T1218.014',
      severity: 'CRITICAL',
      matchedPattern: 'mmc.exe loading apds.dll / DotNetToJScript',
      explanation: 'Abuse of apds.dll XSS redirection inside a Microsoft Management Console (.msc) snap-in to execute JScript/CLR code and inject into dllhost.exe.',
      recommendedScenarioId: 'elastic-grimresource-msc' });
  }

  if (/ARTX-AGENT|X-ARTX-KEY|ArtExVerify|zzartx\d+\.php|ProgramData\\artx5v|xcai\.pro|MMD-072-2026/i.test(text)) {
    findings.push({
      title: 'MalwareMustDie MMD-072-2026: ARTEX Autonomous Multi-Agent Intrusion',
      mitreId: 'T1595.003',
      severity: 'CRITICAL',
      matchedPattern: 'ARTEX B1-B10 Markers / zzartx / artx5v / xcai.pro',
      explanation: 'Autonomous LLM multi-agent offensive harness indicators spanning source-map/SSO recon, ~1s password spray, B4/B6 cloud SP escalation, and prefixed webshell/staging artifacts.',
      recommendedScenarioId: 'mmd-072-2026-artex-multi-agent-detection' });
  }

  if (/GUP\.exe|libcurl\.dll|CHRYSALIS|Lotus\s*Blossom/i.test(text)) {
    findings.push({
      title: 'Elastic Security Labs: Lotus Blossom WinGUp Side-Loading & CHRYSALIS',
      mitreId: 'T1574.001',
      severity: 'CRITICAL',
      matchedPattern: 'GUP.exe side-loading libcurl.dll / CHRYSALIS',
      explanation: 'Signed Notepad++ updater GUP.exe side-loading malicious libcurl.dll to decrypt the CHRYSALIS backdoor in memory.',
      recommendedScenarioId: 'elastic-lotus-blossom-chrysalis' });
  }

  if (/DUSTPAN|STEALTHVECTOR|DodgeBox|Call-Stack\s*Spoofing/i.test(text)) {
    findings.push({
      title: 'Elastic & Mandiant: APT41 DodgeBox & DUSTPAN Call-Stack Spoofing',
      mitreId: 'T1620',
      severity: 'CRITICAL',
      matchedPattern: 'DodgeBox / DUSTPAN / RtlUserThreadStart Call-Stack Spoofing',
      explanation: 'Reflective loader forging synthetic thread call-stack frames and decrypting STEALTHVECTOR in memory.',
      recommendedScenarioId: 'elastic-apt41-dustpan-stealthvector' });
  }

  if (/CVE-2024-3400|device_telemetry\/minute|UPSTYLE|MidnightEclipse/i.test(text)) {
    findings.push({
      title: 'Palo Alto Unit 42: Operation MidnightEclipse (CVE-2024-3400 & UPSTYLE)',
      mitreId: 'T1190',
      severity: 'CRITICAL',
      matchedPattern: 'SESSID=/../../../opt/panlogs/tmp/device_telemetry/minute/ / UPSTYLE',
      explanation: 'PAN-OS GlobalProtect arbitrary file creation and cron command injection deploying the in-memory UPSTYLE Python backdoor.',
      recommendedScenarioId: 'unit42-panos-midnight-eclipse' });
  }

  if (/ArcaneDoor|Line\s*Dancer|Line\s*Runner|lina_monitor|CVE-2024-20353/i.test(text)) {
    findings.push({
      title: 'Cisco Talos: ArcaneDoor ASA/FTD Espionage (Line Dancer & Line Runner)',
      mitreId: 'T1542.004',
      severity: 'CRITICAL',
      matchedPattern: 'CVE-2024-20353 / lina_monitor / Line Dancer Shellcode',
      explanation: 'Perimeter firewall intrusion disabling syslog/crashdumps in memory and persisting across reboots via Line Runner.',
      recommendedScenarioId: 'talos-arcanedoor-asa' });
  }

  if (/ntdsutil.*create\s+full|portproxy\s+add\s+v4tov4|Volt\s*Typhoon/i.test(text)) {
    findings.push({
      title: 'Microsoft Threat Intel: Volt Typhoon LOTL (ntdsutil & netsh portproxy)',
      mitreId: 'T1003.003',
      severity: 'CRITICAL',
      matchedPattern: 'ntdsutil "ac i ntds" ifm / netsh interface portproxy',
      explanation: 'Living-off-the-land Active Directory NTDS.dit extraction and internal TCP port forwarding via netsh portproxy.',
      recommendedScenarioId: 'ms-volt-typhoon-lotl' });
  }

  if (/user-backup-code\/\.\.\/|ZIPLINE|libsecure\.so|OpenSSH_0\.3xx|WARPWIRE/i.test(text)) {
    findings.push({
      title: 'Mandiant & Splunk SURGe: UNC5221 Ivanti Zero-Day Chain & ZIPLINE Backdoor',
      mitreId: 'T1574.006',
      severity: 'CRITICAL',
      matchedPattern: 'CVE-2024-21887 / LD_PRELOAD libsecure.so (ZIPLINE)',
      explanation: 'Ivanti Connect Secure auth bypass and command injection implanting the ZIPLINE LD_PRELOAD passive backdoor.',
      recommendedScenarioId: 'splunk-ivanti-connect-secure' });
  }

  if (/NSC_AAAC|openid-configuration|Citrix\s*Bleed|CVE-2023-4966/i.test(text)) {
    findings.push({
      title: 'Splunk SURGe: Citrix Bleed (CVE-2023-4966) Session Token Leak',
      mitreId: 'T1550.004',
      severity: 'CRITICAL',
      matchedPattern: '/oauth/idp/.well-known/openid-configuration / NSC_AAAC',
      explanation: 'NetScaler memory overread leaking valid 64-byte NSC_AAAC session cookies to hijack MFA-authenticated sessions.',
      recommendedScenarioId: 'splunk-citrix-bleed-session-hijack' });
  }

  if (/SetupWizard\.aspx\/|ScreenConnect\.ClientService|CVE-2024-1709/i.test(text)) {
    findings.push({
      title: 'Splunk SURGe: ConnectWise ScreenConnect Auth Bypass (CVE-2024-1709)',
      mitreId: 'T1190',
      severity: 'CRITICAL',
      matchedPattern: '/SetupWizard.aspx/ / ScreenConnect.ClientService.exe',
      explanation: 'ScreenConnect authentication bypass overwriting User.xml and executing SYSTEM commands across managed endpoints.',
      recommendedScenarioId: 'splunk-screenconnect-slashandgrab' });
  }

  if (
    /cwpsrv|cwp-phpfpm|phpini_editor|protected_directory|127\.0\.0\.1:2302|restoredatabase|CVE-2026-73695|CVE-2026-73696|CVE-2026-73697|CVE-2026-77876|CVE-2026-104080|CWP2Shell/i.test(
      text
    )
  ) {
    findings.push({
      title: 'VulnCheck: Control Web Panel Pre-Auth Module Dispatch to Root RCE (10-CVE Chain)',
      mitreId: 'T1190',
      severity: 'CRITICAL',
      matchedPattern: 'services/users/index.php?module=phpini_editor / 127.0.0.1:2302 /v1/restoredatabase/ (CVE-2026-73695..77876)',
      explanation: 'Missing exit() after header(Location: /login/) in CWPUserIndex::__construct() allows unauthenticated module dispatch in cwp-phpfpm, chaining phpini_editor command injection and loopback API :2302 to root RCE.',
      recommendedScenarioId: 'vulncheck-cwp-preauth-module-dispatch-rce' });
  }

  if (/esentutl.*ntds\.dit|HarddiskVolumeShadowCopy.*ntds\.dit|EventID>325|EventID>326/i.test(text)) {
    findings.push({
      title: 'CISA & Microsoft DFIR: Active Directory NTDS.dit VSS Shadow Extraction',
      mitreId: 'T1003.003',
      severity: 'CRITICAL',
      matchedPattern: 'vssadmin create shadow / esentutl.exe /y ntds.dit (ESENT EID 325/326)',
      explanation: 'Volume Shadow Copy creation followed by esentutl.exe copying ntds.dit and the SYSTEM registry hive indicates offline domain credential harvesting.',
      recommendedScenarioId: 'dfir-ntds-dit-vssadmin-esentutl-extraction' });
  }

  if (/comsvcs\.dll.*MiniDump|GrantedAccess>0x1fffff|GrantedAccess>0x1410|Dbgcore\.dll/i.test(text)) {
    findings.push({
      title: 'Microsoft Sysinternals DFIR: LSASS Process Memory Dump via comsvcs.dll MiniDump',
      mitreId: 'T1003.001',
      severity: 'CRITICAL',
      matchedPattern: 'rundll32.exe comsvcs.dll, MiniDump / Sysmon EID 10 (0x1FFFFF)',
      explanation: 'ProcessAccess against lsass.exe with CallTrace referencing comsvcs.dll and dbgcore.dll indicates LSASS credential memory dumping.',
      recommendedScenarioId: 'dfir-lsass-minidump-comsvcs-sysmon-eid10' });
  }

  if (/1131f6ad-9c07-11d1-f79f-00c04fc2dcd2|1131f6aa-9c07-11d1-f79f-00c04fc2dcd2|DRSGetNCChanges/i.test(text)) {
    findings.push({
      title: 'Microsoft & CISA DFIR: Active Directory DCSync Replication Abuse (Event ID 4662)',
      mitreId: 'T1003.006',
      severity: 'CRITICAL',
      matchedPattern: 'Event ID 4662 DS-Replication-Get-Changes-All (1131f6ad-9c07-11d1-f79f-00c04fc2dcd2)',
      explanation: 'Directory Service Access for replication extended rights from a non-Domain Controller principal indicates active DCSync credential synchronization.',
      recommendedScenarioId: 'dfir-dcsync-drsuapi-replication-eid4662' });
  }

  if (/COR_ENABLE_PROFILING|COR_PROFILER_PATH|ICorProfilerCallback|PerformanceTrace\.dll/i.test(text)) {
    findings.push({
      title: 'PikeRed Research: .NET CLR Profiler Trusted-Binary Loader Chain (T1574.012)',
      mitreId: 'T1574.012',
      severity: 'CRITICAL',
      matchedPattern: 'COR_ENABLE_PROFILING=1 / COR_PROFILER_PATH / Signed .NET Host (KeePass.exe)',
      explanation: 'Volatile process environment variables (COR_ENABLE_PROFILING=1 and COR_PROFILER_PATH) force clr.dll inside a signed .NET binary to load an arbitrary unmanaged DLL without registry writes.',
      recommendedScenarioId: 'pikered-clr-profiler-trusted-binary-loader-chain' });
  }

  if (/--access-token|ExMatter|SymlinkEvaluation\s+R2L:1\s+R2R:1|RECOVER-.*-FILES\.txt/i.test(text)) {
    findings.push({
      title: 'CISA AA23-353A: ALPHV / BlackCat (Sphynx Rust) Ransomware & ExMatter',
      mitreId: 'T1486',
      severity: 'CRITICAL',
      matchedPattern: '--access-token / fsutil SymlinkEvaluation R2R:1 / ExMatter',
      explanation: 'ALPHV/BlackCat Sphynx Rust encryptor using SHA-256 access token validation, ExMatter exfiltration, and remote-to-remote SMB symlink encryption.',
      recommendedScenarioId: 'alphv-blackcat-sphynx-rust-impacket-exmatter' });
  }

  if (/addToQueue|sol-rpc\.xyz|@solana\/web3\.js|@rspack\/core/i.test(text)) {
    findings.push({
      title: 'Supply Chain Compromise: @solana/web3.js & @rspack/core npm Backdoor',
      mitreId: 'T1195.002',
      severity: 'CRITICAL',
      matchedPattern: 'addToQueue() / sol-rpc.xyz / npm postinstall token theft',
      explanation: 'Compromised npm package versions exfiltrating Ed25519 private keys via CloudFlare headers or harvesting NPM_TOKEN and GITHUB_TOKEN in CI/CD runners.',
      recommendedScenarioId: 'rspack-solana-web3js-npm-supply-chain-2024' });
  }

  if (findings.length === 0) {
    findings.push({
      title: 'General Security Telemetry Inspection',
      mitreId: 'T1059',
      severity: 'MEDIUM',
      matchedPattern: `Custom Input (${text.length} chars)`,
      explanation: 'No known critical exploit signature matched directly; select any scenario in the explorer to compare expected Sysmon and network telemetry.',
      recommendedScenarioId: 'process-hollowing' });
  }

  return findings;
}

export const DEFAULT_PLAYBACK_SPEED = 0.5;
export const PLAYBACK_SPEED_OPTIONS = [0.5, 1, 2] as const;

export function cyclePlaybackSpeed(currentSpeed: number): number {
  const idx = PLAYBACK_SPEED_OPTIONS.findIndex((s) => s === currentSpeed);
  if (idx === -1) return DEFAULT_PLAYBACK_SPEED;
  return PLAYBACK_SPEED_OPTIONS[(idx + 1) % PLAYBACK_SPEED_OPTIONS.length];
}

