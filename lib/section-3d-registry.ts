import type { StoryTechnicalMapping } from '@/modules/scenarios/contracts';
import { scenarioMedia } from './scenario-media';

export type { StoryTechnicalMapping };

export type Section3DKey =
  | 'briefing'
  | 'step-1'
  | 'step-2'
  | 'step-3'
  | 'step-4'
  | 'step-5'
  | 'memory-forensics';

export type Anime3DSceneKind =
  | 'bank-truck-briefing'
  | 'frozen-stage-guard'
  | 'hollow-cargo-unmap'
  | 'rwx-vault-inject'
  | 'cockpit-gps-hijack'
  | 'firewall-c2-bridge'
  | 'memory-vad-diff'
  | 'amsi-xray-briefing'
  | 'amsi-step1-lookup'
  | 'amsi-step2-protect'
  | 'amsi-step3-patch'
  | 'amsi-step4-reflective'
  | 'amsi-memory-diff'
  | 'lockbit-archive-briefing'
  | 'lockbit-step1-psexec'
  | 'lockbit-step2-vsswipe'
  | 'lockbit-step3-iocp'
  | 'lockbit-step4-ransomnote'
  | 'threecx-cleanroom-briefing'
  | 'threecx-step1-buildsign'
  | 'threecx-step2-feedface'
  | 'threecx-step3-icondrop'
  | 'threecx-step4-gopuram'
  | 'threecx-memory-diff'
  | 'xz-watchmaker-briefing'
  | 'xz-step1-fixture'
  | 'xz-step2-ifunc'
  | 'xz-step3-ed448'
  | 'xz-step4-chronometer'
  | 'xz-memory-gotdiff'
  | 'lsass-vault-briefing'
  | 'lsass-step1-sedebug'
  | 'lsass-step2-comsvcs'
  | 'lsass-step3-minidump'
  | 'lsass-step4-sysmon10'
  | 'lsass-memory-ppldiff'
  | 'kerb-lobby-briefing'
  | 'kerb-step1-spn'
  | 'kerb-step2-tgs'
  | 'kerb-step3-crack'
  | 'kerb-step4-pth'
  | 'kerb-memory-rc4diff'
  | 'zlog-vault-briefing'
  | 'zlog-step1-zeroiv'
  | 'zlog-step2-eid5805'
  | 'zlog-step3-eid4742'
  | 'zlog-step4-securerpc'
  | 'zlog-memory-ivdiff'
  | 'dcsync-mint-briefing'
  | 'dcsync-step1-acl'
  | 'dcsync-step2-drsr'
  | 'dcsync-step3-eid4662'
  | 'dcsync-step4-krbtgt'
  | 'dcsync-memory-acldiff'
  | 'log4j-mailroom-briefing'
  | 'log4j-step1-ingress'
  | 'log4j-step2-lookup'
  | 'log4j-step3-egress'
  | 'log4j-step4-airlock'
  | 'log4j-memory-classdiff'
  | 'dnstun-lighthouse-briefing'
  | 'dnstun-step1-chunk'
  | 'dnstun-step2-sysmon22'
  | 'dnstun-step3-txtbeacon'
  | 'dnstun-step4-rpz'
  | 'dnstun-memory-entropydiff'
  | (string & {});

export type StandardCameraPresetId = 'DIRECTOR' | 'VIEW_A' | 'VIEW_B' | 'VIEW_C';
export type StandardCutawayMode = 'AUTO' | 'OPEN' | 'SEALED';

export interface Section3DCalloutSpec {
  id: string;
  tag: string;
  /** Plain-language, non-technical story object name (e.g. "Bank Truck") */
  title: string;
  /** Direct technical equivalent rendered underneath (e.g. "Trusted Host · svchost.exe") */
  subtitle: string;
  tone: 'sky' | 'rose' | 'amber' | 'emerald';
}

export interface Section3DPhaseSpec {
  id: number;
  shortLabel: string;
  stageTag: string;
  title: string;
  /** 100% plain-language, jargon-free story beat matching what the 3D animation plays */
  storyExcerpt: string;
  /** Direct technical translation of that exact story beat */
  technicalParallel: string;
  accentHex: string;
  startSec: number;
  endSec: number;
  /** The view the DIRECTOR camera leans towards in this phase. Default: A, B and C for the first three phases. */
  view?: StandardCameraPresetId;
  /** How far it leans, 0 to 1. Default 0.42. */
  pull?: number;
}

export interface Section3DCameraPresetSpec {
  id: StandardCameraPresetId;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}

export interface Section3DDescriptor {
  scenarioId: string;
  sectionKey: Section3DKey;
  sceneKind: Anime3DSceneKind;
  stageBadge: string;
  mitreId: string;
  title: string;
  /** 100% plain-language, jargon-free story summary (Armored Bank Truck universe) */
  storyCue: string;
  /** Technical summary paired directly underneath the story */
  technicalCue: string;
  /** Explicit Story Element -> Technical Equivalent dictionary for this section */
  storyMappings: StoryTechnicalMapping[];
  accentHex: string;
  secondaryHex: string;
  durationSec: number;
  callouts: [Section3DCalloutSpec, Section3DCalloutSpec];
  phases: Section3DPhaseSpec[];
  cameraPresets: [
    Section3DCameraPresetSpec,
    Section3DCameraPresetSpec,
    Section3DCameraPresetSpec,
    Section3DCameraPresetSpec,
  ];
}

/**
 * Canonical UI & 3D Stage Standard modeled directly on the Process Hollowing
 * Overview section so every scenario section uses identical layout order
 * (Story → 3D film → Technical), jargon-free story-then-technical mapping,
 * HUD chrome, button placement, and display modes.
 */
export const ANIME_3D_STAGE_STANDARD = {
  sectionOrder: [
    'STORY_ANALOGY',
    'INTERACTIVE_3D_STAGE',
    'TECHNICAL_EXPLANATION',
  ] as const,
  speedMultipliers: [0.5, 1, 1.5] as const,
  cutawayModes: ['AUTO', 'OPEN', 'SEALED'] as const,
  viewportHeightClasses:
    'h-[calc(100vh-110px)] min-h-[600px] max-h-[860px]' as const,
  topRightActions: ['CUTAWAY', 'FULL_PAGE'] as const,
  bottomDockFeatures: [
    'HIDE_SHOW_TOGGLE',
    'PLAY_PAUSE',
    'RESTART',
    'PHASE_TABS',
    'SPEED_MULTIPLIERS',
    'TIMELINE_SCRUBBER',
    'CAMERA_PRESETS',
    'LABELS_TOGGLE',
    'BLOOM_TOGGLE',
  ] as const,
} as const;

/**
 * Technical tokens that must NEVER pollute plain-language Story blocks
 * (`storyCue`, `phase.storyExcerpt`, `callout.title`, or `storyAnalogy`).
 */
const STORY_FORBIDDEN_TECHNICAL_PATTERNS: readonly RegExp[] = [
  /\bsvchost(?:\.exe)?\b/i,
  /\binvoice_q4(?:\.exe)?\b/i,
  /\b0x[0-9a-f]+\b/i,
  /\b(?:\d{1,3}\.){3}\d{1,3}(?::\d+)?\b/,
  /\bCVE-\d{4}-\d+\b/i,
  /\bT\d{4}(?:\.\d{3})?\b/,
  /\b(?:PID|TID|PPID)\s*\d+\b/i,
  /\b(?:Sysmon|EventID|Event\s*ID|EID\s*\d+)\b/i,
  /\b[A-Za-z0-9_-]+\.(?:exe|dll|sys|ps1|sh|py|class|jar|vhdx|lnk|bat|php|jsp|aspx|so|ko|elf|dit|dmp|evtx|msi|vbs|yml|yaml|json|xml|conf|cfg|log|bin|db)\b/i,
  /(?:\/(?:etc|var|usr|tmp|proc|bin|dev|opt|root)\/|C:\\|[A-Z]:\\|HKLM\\|HKCU\\|\\\\\*\\)/i,
  /\b(?:TCP|UDP)\/\d+\b|\bport\s+\d+\b/i,
  /\$\{[^}]+\}|https?:\/\/|ldap:\/\/|smb:\/\//i,
  /\bPEB\+?/i,
  /\bRWX\b/,
  /\bRCX\b/,
  /\bMZ\b/,
  /\.(?:text|rdata|data)\b/i,
  /\b(?:CreateProcessW?|NtUnmapViewOfSection|VirtualAllocEx|WriteProcessMemory|SetThreadContext|ResumeThread|DeviceIoControl|OpenProcess|CreateRemoteThread|AmsiScanBuffer|NtCreateUserProcess|shell_exec|file_put_contents|include_once|xp_cmdshell|sp_OACreate|javaCodeBase|URLClassLoader|InitialContext|AdjustTokenPrivileges|SetNotifyCmdLine|LoadLibrary|GetProcAddress|MiniDump|UNION\s+SELECT)\b/i,
  /\b(?:SEC_IMAGE|MEM_PRIVATE|PE-Sieve|JA3|JA4|EPROCESS|KTRAP_FRAME|IOCTL|eBPF|BYOVD|CAP_SYS_ADMIN|CAP_SYS_MODULE|DRSUAPI|LSASS|NTDS|AMSI|ETW|JNDI|LDAP|Kerberos|NTLM|SMB|RDP|SSH|DNS|HTTP|HTTPS|TLS|SSL|WAF|EDR|SIEM|XDR|OAuth2?|SAML|JWT|RBAC|IAM|Kubelet|Kubernetes|Docker|JVM|CLR|WMI|WinRM|SQLi?|XSS|CSRF|SSRF|RCE|C2|API|DLL|ELF|Base64|RC4|AES|RSA|SHA256|PowerShell|Modbus|SCADA|PLC|SS7|GTP|5G|Splunk|Sysinternals|Auditd|Volatility|Suricata|Zeek|Falco|Tetragon|ModSecurity|Nginx|Apache|IIS|ESXi|vCenter|FortiGate|Ivanti|Citrix|Active\s+Directory|Domain\s+Controller|Windows\s+Registry|Mark-of-the-Web|SmartScreen|Volume\s+Shadow\s+Copy)\b/,
];

/**
 * Returns any forbidden technical jargon matches found in a plain-language story text.
 * An empty array means the story is 100% accessible and jargon-free.
 */
export function findTechnicalJargonInStory(text: string): string[] {
  const hits: string[] = [];
  for (const rx of STORY_FORBIDDEN_TECHNICAL_PATTERNS) {
    const m = text.match(rx);
    if (m) hits.push(m[0]);
  }
  return hits;
}

export function getSection3DDescriptor(
  scenarioId: string,
  sectionKey: Section3DKey
): Section3DDescriptor | null {
  return scenarioMedia(scenarioId)?.sections[sectionKey] ?? null;
}

export function hasSection3DScene(
  scenarioId: string,
  sectionKey: Section3DKey
): boolean {
  return getSection3DDescriptor(scenarioId, sectionKey) !== null;
}

export function listScenario3DSections(
  scenarioId: string
): Section3DDescriptor[] {
  const orderedKeys: Section3DKey[] = [
    'briefing',
    'step-1',
    'step-2',
    'step-3',
    'step-4',
    'step-5',
    'memory-forensics',
  ];
  return orderedKeys
    .map((k) => getSection3DDescriptor(scenarioId, k))
    .filter((d): d is Section3DDescriptor => Boolean(d));
}

export function stepNumberToSectionKey(
  stepNumber: number
): Section3DKey | null {
  if (stepNumber === 0) return 'briefing';
  if (stepNumber >= 1 && stepNumber <= 5) {
    return `step-${stepNumber}` as Section3DKey;
  }
  return null;
}

export function computeActivePhaseIndex(
  descriptor: Section3DDescriptor,
  timeSec: number
): number {
  const wrapped =
    ((timeSec % descriptor.durationSec) + descriptor.durationSec) %
    descriptor.durationSec;
  for (let i = 0; i < descriptor.phases.length; i += 1) {
    const p = descriptor.phases[i];
    if (wrapped >= p.startSec && wrapped < p.endSec) {
      return i;
    }
  }
  return descriptor.phases.length - 1;
}

export function getPhaseMidpointNormalized(
  descriptor: Section3DDescriptor,
  phaseIndex: number
): number {
  const clamped = Math.max(
    0,
    Math.min(descriptor.phases.length - 1, phaseIndex)
  );
  const ph = descriptor.phases[clamped];
  const mid = (ph.startSec + ph.endSec) * 0.5;
  return Math.max(0, Math.min(0.999, mid / descriptor.durationSec));
}

function normalizeSentenceForDedupe(text: string): string {
  return text
    .toLowerCase()
    .replace(/[“”"'`’‘—–-]/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Strips any technical clause whose text is already verbatim contained inside
 * the section's Story Analogy block, and cleanly renumbers remaining clauses.
 */
export function deduplicateTechnicalClausesAgainstStory<
  T extends { clauseCode: string; fullText: string },
>(clauses: T[], storyAnalogy: string, clausePrefix: string): T[] {
  if (!clauses.length || !storyAnalogy) return clauses;
  const normStory = normalizeSentenceForDedupe(storyAnalogy);
  if (normStory.length < 24) return clauses;

  const filtered = clauses.filter((clause) => {
    const normClause = normalizeSentenceForDedupe(clause.fullText);
    if (normClause.length < 18) return true;
    return !normStory.includes(normClause);
  });

  const result = filtered.length > 0 ? filtered : clauses;
  return result.map((clause, idx) => ({
    ...clause,
    clauseCode: `${clausePrefix}.${idx + 1}`,
  }));
}
