
export type AttackCategory =
  | 'ALL'
  | 'MALWARE'
  | 'NETWORK_WEB'
  | 'ACTIVE_DIRECTORY'
  | 'CLOUD_SAAS'
  | 'SUPPLY_CHAIN_CICD'
  | 'ZERO_DAY_APPLIANCES'
  | 'KERNEL_FIRMWARE_BYOVD'
  | 'RANSOMWARE_EXTORTION'
  | 'CONTAINERS_KUBERNETES'
  | 'ICS_OT_SCADA'
  | 'MOBILE_TELECOM_SPYWARE'
  | 'DATABASE_DATA_PLATFORMS'
  | 'AI_LLM_MLOPS_SECURITY'
  | 'ICS_OT_MOBILE';

export type TelemetrySourceType =
  | 'SYSMON'
  | 'WIN_EVENT'
  | 'WIN32_API'
  | 'NETWORK'
  | 'IDS_ALERT'
  | 'LINUX_AUDIT'
  | 'SERVER_LOG'
  | 'MEMORY_SCAN';

export type NodeRole =
  | 'attacker'
  | 'victim_host'
  | 'process'
  | 'memory'
  | 'server'
  | 'domain_controller'
  | 'firewall_siem'
  | 'dns_resolver';


export interface DiagramNode {
  id: string;
  label: string;
  sublabel: string;
  role: NodeRole;
  x: number;
  y: number;
  details: {
    osOrType: string;
    pidOrPort?: string;
    privilege?: string;
    artifacts: string[];
    description: string;
  };
}

export interface ProcessMemoryBlock {
  address: string;
  section: string;
  permissions: 'R--' | 'RW-' | 'R-X' | 'RWX';
  size: string;
  status: 'clean' | 'vulnerable' | 'unmapped' | 'injected' | 'patched' | 'shellcode';
  description: string;
  hexPreview: string;
}

export interface ProcessTreeNode {
  pid: number;
  ppid: number;
  name: string;
  commandLine: string;
  user: string;
  integrity: 'Low' | 'Medium' | 'High' | 'SYSTEM';
  status: 'normal' | 'suspicious' | 'hollowed' | 'injected' | 'malicious';
  activeFromStage: number;
  apiCalls: string[];
  memoryBlocks?: ProcessMemoryBlock[];
}

export interface TelemetryEvent {
  id: string;
  no: number;
  stageIndex: number;
  timestamp: string;
  sourceNodeId: string;
  targetNodeId: string;
  sourceLabel: string;
  targetLabel: string;
  sourceType: TelemetrySourceType;
  protocolOrEventId: string;
  shortAction: string;
  info: string;
  sizeOrCode: string;
  severity: 'INFO' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  mitreId: string;
  explanation: string;
  rawLog: string;
  detectionRule: {
    type: 'SIGMA' | 'YARA' | 'SURICATA' | 'KQL';
    title: string;
    ruleCode: string;
    mitigation: string;
  };
}

export interface AttackStage {
  index: number;
  title: string;
  subtitle: string;
  description: string;
  mitreTacticPhase: number;
  mitreTechniqueId: string;
  mitreTechniqueName: string;
  activeNodeIds: string[];
  compromisedNodeIds: string[];
  keySpecs: Array<{
    term: string;
    value: string;
  }>;
}

/** The system on which the evidence of a scenario is found. */
export interface AffectedHost {
  /** Host name as it stands in the telemetry, such as `APP-JVM-01`. */
  name: string;
  address: string;
  os: string;
  kind: 'Target Workstation' | 'Target Server' | 'Domain Controller' | 'Cloud Environment';
}

export interface AttackScenario {
  id: string;
  /** Shown as the active system of the scenario. Without it the page would name the host of `process-hollowing`. */
  affectedHost?: AffectedHost;
  /** Every event shows its own `explanation`. Without it, all events of a step show the text of that step. */
  ownEventTexts?: boolean;
  code: string;
  name: string;
  shortSubtitle: string;
  category: Exclude<AttackCategory, 'ALL'>;
  severity: 'HIGH' | 'CRITICAL';
  primaryMitrePhase: number;
  overview: string;
  specs: Array<{
    term: string;
    value: string;
  }>;
  nodes: DiagramNode[];
  processTree: ProcessTreeNode[];
  stages: AttackStage[];
  telemetry: TelemetryEvent[];
}

export const MITRE_PHASES: Array<{
  phase: number;
  shortName: string;
  fullName: string;
}> = [
  {
    phase: 1,
    shortName: 'INITIAL ACCESS',
    fullName: '1. Reconnaissance & Initial Access' },
  {
    phase: 2,
    shortName: 'EXECUTION',
    fullName: '2. Execution' },
  {
    phase: 3,
    shortName: 'PERSISTENCE',
    fullName: '3. Persistence & Privilege Escalation' },
  {
    phase: 4,
    shortName: 'DEFENSE EVASION',
    fullName: '4. Defense Evasion & Process Injection' },
  {
    phase: 5,
    shortName: 'CREDENTIAL ACCESS',
    fullName: '5. Credential Access & Discovery' },
  {
    phase: 6,
    shortName: 'LATERAL & C2',
    fullName: '6. Lateral Movement & Command/Control' },
  {
    phase: 7,
    shortName: 'EXFIL & IMPACT',
    fullName: '7. Exfiltration & Impact' },
];
