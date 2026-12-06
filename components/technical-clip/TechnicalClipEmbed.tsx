'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { Play } from 'lucide-react';
import {
  ANIME_3D_STAGE_STANDARD,
  type Section3DKey,
} from '@/lib/section-3d-registry';
import { hasTechnicalClip } from '@/lib/section-technical-clip-registry';
import { useHeavyMediaSlot } from '@/components/media/useHeavyMediaSlot';
import { ChunkSafeErrorBoundary } from '@/components/ChunkSafeErrorBoundary';

function ClipLoading() {
  return (
    <div
      className="flex aspect-[16/10] w-full items-center justify-center rounded-xl border-2 border-indigo-900/80 bg-[#0f172a]"
      data-testid="technical-clip-loading"
    >
      <div className="font-mono text-sm text-indigo-200">Loading technical clip…</div>
    </div>
  );
}

const PROCESS_HOLLOWING_CLIP_BY_SECTION: Partial<Record<Section3DKey, React.ComponentType>> = {
  'step-1': dynamic(() => import('./clips/Step1SuspendClip'), { ssr: false, loading: () => <ClipLoading /> }),
  'step-2': dynamic(() => import('./clips/Step2UnmapClip'), { ssr: false, loading: () => <ClipLoading /> }),
  'step-3': dynamic(() => import('./clips/Step3AllocInjectClip'), { ssr: false, loading: () => <ClipLoading /> }),
  'step-4': dynamic(() => import('./clips/Step4ContextClip'), { ssr: false, loading: () => <ClipLoading /> }),
  'step-5': dynamic(() => import('./clips/Step5BeaconClip'), { ssr: false, loading: () => <ClipLoading /> }),
  'memory-forensics': dynamic(() => import('./clips/MemoryDiffClip'), { ssr: false, loading: () => <ClipLoading /> }),
};

const AMSI_CLIP_BY_SECTION: Partial<Record<Section3DKey, React.ComponentType>> = {
  'step-1': dynamic(
    () =>
      import('./clips/amsi-reflective-dll/AmsiStep1LookupClip').then(
        (m) => m.AmsiStep1LookupClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-2': dynamic(
    () =>
      import('./clips/amsi-reflective-dll/AmsiStep2VirtualProtectClip').then(
        (m) => m.AmsiStep2VirtualProtectClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-3': dynamic(
    () =>
      import('./clips/amsi-reflective-dll/AmsiStep3PatchPrologueClip').then(
        (m) => m.AmsiStep3PatchPrologueClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-4': dynamic(
    () =>
      import('./clips/amsi-reflective-dll/AmsiStep4ReflectiveLoadClip').then(
        (m) => m.AmsiStep4ReflectiveLoadClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'memory-forensics': dynamic(
    () =>
      import('./clips/amsi-reflective-dll/AmsiMemoryDiffClip').then(
        (m) => m.AmsiMemoryDiffClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
};

const LOCKBIT_CLIP_BY_SECTION: Partial<Record<Section3DKey, React.ComponentType>> = {
  'step-1': dynamic(
    () =>
      import('./clips/ransomware-shadow-wipe/LockbitStep1PsexecClip').then(
        (m) => m.LockbitStep1PsexecClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-2': dynamic(
    () =>
      import('./clips/ransomware-shadow-wipe/LockbitStep2VssWipeClip').then(
        (m) => m.LockbitStep2VssWipeClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-3': dynamic(
    () =>
      import('./clips/ransomware-shadow-wipe/LockbitStep3IocpEncryptClip').then(
        (m) => m.LockbitStep3IocpEncryptClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-4': dynamic(
    () =>
      import('./clips/ransomware-shadow-wipe/LockbitStep4RansomNoteClip').then(
        (m) => m.LockbitStep4RansomNoteClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
};

const THREECX_CLIP_BY_SECTION: Partial<Record<Section3DKey, React.ComponentType>> = {
  'step-1': dynamic(
    () =>
      import('./clips/3cx-desktopapp-supply-chain-lazarus/ThreeCxStep1BuildSignClip').then(
        (m) => m.ThreeCxStep1BuildSignClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-2': dynamic(
    () =>
      import('./clips/3cx-desktopapp-supply-chain-lazarus/ThreeCxStep2FeedfaceRc4Clip').then(
        (m) => m.ThreeCxStep2FeedfaceRc4Clip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-3': dynamic(
    () =>
      import('./clips/3cx-desktopapp-supply-chain-lazarus/ThreeCxStep3IconDeadDropClip').then(
        (m) => m.ThreeCxStep3IconDeadDropClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-4': dynamic(
    () =>
      import('./clips/3cx-desktopapp-supply-chain-lazarus/ThreeCxStep4StealerGopuramClip').then(
        (m) => m.ThreeCxStep4StealerGopuramClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'memory-forensics': dynamic(
    () =>
      import('./clips/3cx-desktopapp-supply-chain-lazarus/ThreeCxMemoryDiffClip').then(
        (m) => m.ThreeCxMemoryDiffClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
};

const XZ_CLIP_BY_SECTION: Partial<Record<Section3DKey, React.ComponentType>> = {
  'step-1': dynamic(
    () =>
      import('./clips/xz-utils-cve-2024-3094-backdoor/XzStep1TestFixtureInjectClip').then(
        (m) => m.XzStep1TestFixtureInjectClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-2': dynamic(
    () =>
      import('./clips/xz-utils-cve-2024-3094-backdoor/XzStep2IfuncGotHijackClip').then(
        (m) => m.XzStep2IfuncGotHijackClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-3': dynamic(
    () =>
      import('./clips/xz-utils-cve-2024-3094-backdoor/XzStep3Ed448AuthBypassClip').then(
        (m) => m.XzStep3Ed448AuthBypassClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-4': dynamic(
    () =>
      import('./clips/xz-utils-cve-2024-3094-backdoor/XzStep4LatencyForensicsClip').then(
        (m) => m.XzStep4LatencyForensicsClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'memory-forensics': dynamic(
    () =>
      import('./clips/xz-utils-cve-2024-3094-backdoor/XzMemoryGotPltDiffClip').then(
        (m) => m.XzMemoryGotPltDiffClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
};

const LSASS_CLIP_BY_SECTION: Partial<Record<Section3DKey, React.ComponentType>> = {
  'step-1': dynamic(
    () =>
      import('./clips/dfir-lsass-minidump-comsvcs-sysmon-eid10/LsassStep1SeDebugClip').then(
        (m) => m.LsassStep1SeDebugClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-2': dynamic(
    () =>
      import('./clips/dfir-lsass-minidump-comsvcs-sysmon-eid10/LsassStep2ComsvcsOpenProcessClip').then(
        (m) => m.LsassStep2ComsvcsOpenProcessClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-3': dynamic(
    () =>
      import('./clips/dfir-lsass-minidump-comsvcs-sysmon-eid10/LsassStep3MiniDumpFileClip').then(
        (m) => m.LsassStep3MiniDumpFileClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-4': dynamic(
    () =>
      import('./clips/dfir-lsass-minidump-comsvcs-sysmon-eid10/LsassStep4SysmonCallTraceClip').then(
        (m) => m.LsassStep4SysmonCallTraceClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'memory-forensics': dynamic(
    () =>
      import('./clips/dfir-lsass-minidump-comsvcs-sysmon-eid10/LsassMemoryPplDiffClip').then(
        (m) => m.LsassMemoryPplDiffClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
};

const KERB_CLIP_BY_SECTION: Partial<Record<Section3DKey, React.ComponentType>> = {
  'step-1': dynamic(
    () =>
      import('./clips/ad-kerberoasting/KerbStep1SpnEnumClip').then(
        (m) => m.KerbStep1SpnEnumClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-2': dynamic(
    () =>
      import('./clips/ad-kerberoasting/KerbStep2Rc4TgsClip').then(
        (m) => m.KerbStep2Rc4TgsClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-3': dynamic(
    () =>
      import('./clips/ad-kerberoasting/KerbStep3HashcatCrackClip').then(
        (m) => m.KerbStep3HashcatCrackClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-4': dynamic(
    () =>
      import('./clips/ad-kerberoasting/KerbStep4PthLateralClip').then(
        (m) => m.KerbStep4PthLateralClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'memory-forensics': dynamic(
    () =>
      import('./clips/ad-kerberoasting/KerbMemoryRc4AesDiffClip').then(
        (m) => m.KerbMemoryRc4AesDiffClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
};

const ZLOG_CLIP_BY_SECTION: Partial<Record<Section3DKey, React.ComponentType>> = {
  'step-1': dynamic(
    () =>
      import('./clips/zerologon-netlogon-cve-2020-1472/ZlogStep1ZeroIvClip').then(
        (m) => m.ZlogStep1ZeroIvClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-2': dynamic(
    () =>
      import('./clips/zerologon-netlogon-cve-2020-1472/ZlogStep2Eid5805Clip').then(
        (m) => m.ZlogStep2Eid5805Clip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-3': dynamic(
    () =>
      import('./clips/zerologon-netlogon-cve-2020-1472/ZlogStep3Eid4742Clip').then(
        (m) => m.ZlogStep3Eid4742Clip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-4': dynamic(
    () =>
      import('./clips/zerologon-netlogon-cve-2020-1472/ZlogStep4SecureRpcClip').then(
        (m) => m.ZlogStep4SecureRpcClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'memory-forensics': dynamic(
    () =>
      import('./clips/zerologon-netlogon-cve-2020-1472/ZlogMemoryIvDiffClip').then(
        (m) => m.ZlogMemoryIvDiffClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
};

const DCSYNC_CLIP_BY_SECTION: Partial<Record<Section3DKey, React.ComponentType>> = {
  'step-1': dynamic(
    () =>
      import('./clips/dfir-dcsync-drsuapi-replication-eid4662/DcsyncStep1AclClip').then(
        (m) => m.DcsyncStep1AclClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-2': dynamic(
    () =>
      import('./clips/dfir-dcsync-drsuapi-replication-eid4662/DcsyncStep2DrsrClip').then(
        (m) => m.DcsyncStep2DrsrClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-3': dynamic(
    () =>
      import('./clips/dfir-dcsync-drsuapi-replication-eid4662/DcsyncStep3Eid4662Clip').then(
        (m) => m.DcsyncStep3Eid4662Clip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-4': dynamic(
    () =>
      import('./clips/dfir-dcsync-drsuapi-replication-eid4662/DcsyncStep4KrbtgtClip').then(
        (m) => m.DcsyncStep4KrbtgtClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'memory-forensics': dynamic(
    () =>
      import('./clips/dfir-dcsync-drsuapi-replication-eid4662/DcsyncMemoryAclDiffClip').then(
        (m) => m.DcsyncMemoryAclDiffClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
};

const LOG4J_CLIP_BY_SECTION: Partial<Record<Section3DKey, React.ComponentType>> = {
  'step-1': dynamic(
    () =>
      import('./clips/log4shell-dfir/Log4jStep1IngressClip').then(
        (m) => m.Log4jStep1IngressClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-2': dynamic(
    () =>
      import('./clips/log4shell-dfir/Log4jStep2LookupClip').then(
        (m) => m.Log4jStep2LookupClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-3': dynamic(
    () =>
      import('./clips/log4shell-dfir/Log4jStep3EgressClip').then(
        (m) => m.Log4jStep3EgressClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-4': dynamic(
    () =>
      import('./clips/log4shell-dfir/Log4jStep4AirlockClip').then(
        (m) => m.Log4jStep4AirlockClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'memory-forensics': dynamic(
    () =>
      import('./clips/log4shell-dfir/Log4jMemoryClassDiffClip').then(
        (m) => m.Log4jMemoryClassDiffClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
};

const DNSTUN_CLIP_BY_SECTION: Partial<Record<Section3DKey, React.ComponentType>> = {
  'step-1': dynamic(
    () =>
      import('./clips/dns-tunneling-exfil/DnstunStep1ChunkClip').then(
        (m) => m.DnstunStep1ChunkClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-2': dynamic(
    () =>
      import('./clips/dns-tunneling-exfil/DnstunStep2Sysmon22Clip').then(
        (m) => m.DnstunStep2Sysmon22Clip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-3': dynamic(
    () =>
      import('./clips/dns-tunneling-exfil/DnstunStep3TxtBeaconClip').then(
        (m) => m.DnstunStep3TxtBeaconClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-4': dynamic(
    () =>
      import('./clips/dns-tunneling-exfil/DnstunStep4RpzClip').then(
        (m) => m.DnstunStep4RpzClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'memory-forensics': dynamic(
    () =>
      import('./clips/dns-tunneling-exfil/DnstunMemoryEntropyDiffClip').then(
        (m) => m.DnstunMemoryEntropyDiffClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
};

const IMDS_CLIP_BY_SECTION: Partial<Record<Section3DKey, React.ComponentType>> = {
  'step-1': dynamic(
    () =>
      import('./clips/aws-imdsv1-ssrf-capitalone-style/ImdsStep1SsrfClip').then(
        (m) => m.ImdsStep1SsrfClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-2': dynamic(
    () =>
      import('./clips/aws-imdsv1-ssrf-capitalone-style/ImdsStep2CredsClip').then(
        (m) => m.ImdsStep2CredsClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-3': dynamic(
    () =>
      import('./clips/aws-imdsv1-ssrf-capitalone-style/ImdsStep3S3SyncClip').then(
        (m) => m.ImdsStep3S3SyncClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-4': dynamic(
    () =>
      import('./clips/aws-imdsv1-ssrf-capitalone-style/ImdsStep4Imdsv2Clip').then(
        (m) => m.ImdsStep4Imdsv2Clip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'memory-forensics': dynamic(
    () =>
      import('./clips/aws-imdsv1-ssrf-capitalone-style/ImdsMemoryTokenDiffClip').then(
        (m) => m.ImdsMemoryTokenDiffClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
};

const SUNBURST_CLIP_BY_SECTION: Partial<Record<Section3DKey, React.ComponentType>> = {
  'step-1': dynamic(
    () =>
      import('./clips/solarwinds-sunburst-orion-supply-chain/SunburstStep1SunspotClip').then(
        (m) => m.SunburstStep1SunspotClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-2': dynamic(
    () =>
      import('./clips/solarwinds-sunburst-orion-supply-chain/SunburstStep2SignClip').then(
        (m) => m.SunburstStep2SignClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-3': dynamic(
    () =>
      import('./clips/solarwinds-sunburst-orion-supply-chain/SunburstStep3DgaClip').then(
        (m) => m.SunburstStep3DgaClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-4': dynamic(
    () =>
      import('./clips/solarwinds-sunburst-orion-supply-chain/SunburstStep4GoldenSamlClip').then(
        (m) => m.SunburstStep4GoldenSamlClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'memory-forensics': dynamic(
    () =>
      import('./clips/solarwinds-sunburst-orion-supply-chain/SunburstMemoryIlDiffClip').then(
        (m) => m.SunburstMemoryIlDiffClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
};

const AUKILL_CLIP_BY_SECTION: Partial<Record<Section3DKey, React.ComponentType>> = {
  'step-1': dynamic(
    () =>
      import('./clips/aukill-edr-killer-procxp152-byovd/AukillStep1DropClip').then(
        (m) => m.AukillStep1DropClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-2': dynamic(
    () =>
      import('./clips/aukill-edr-killer-procxp152-byovd/AukillStep2IoctlClip').then(
        (m) => m.AukillStep2IoctlClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-3': dynamic(
    () =>
      import('./clips/aukill-edr-killer-procxp152-byovd/AukillStep3KillLoopClip').then(
        (m) => m.AukillStep3KillLoopClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-4': dynamic(
    () =>
      import('./clips/aukill-edr-killer-procxp152-byovd/AukillStep4HvciClip').then(
        (m) => m.AukillStep4HvciClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'memory-forensics': dynamic(
    () =>
      import('./clips/aukill-edr-killer-procxp152-byovd/AukillMemoryRingDiffClip').then(
        (m) => m.AukillMemoryRingDiffClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
};

const RUNC_CLIP_BY_SECTION: Partial<Record<Section3DKey, React.ComponentType>> = {
  'step-1': dynamic(
    () =>
      import('./clips/runc-leaky-vessels-cwd-fd-escape-cve-2024-21626/RuncStep1FdLeakClip').then(
        (m) => m.RuncStep1FdLeakClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-2': dynamic(
    () =>
      import('./clips/runc-leaky-vessels-cwd-fd-escape-cve-2024-21626/RuncStep2WorkdirClip').then(
        (m) => m.RuncStep2WorkdirClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-3': dynamic(
    () =>
      import('./clips/runc-leaky-vessels-cwd-fd-escape-cve-2024-21626/RuncStep3HostRootClip').then(
        (m) => m.RuncStep3HostRootClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-4': dynamic(
    () =>
      import('./clips/runc-leaky-vessels-cwd-fd-escape-cve-2024-21626/RuncStep4PatchClip').then(
        (m) => m.RuncStep4PatchClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'memory-forensics': dynamic(
    () =>
      import('./clips/runc-leaky-vessels-cwd-fd-escape-cve-2024-21626/RuncMemoryFdDiffClip').then(
        (m) => m.RuncMemoryFdDiffClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
};

const RAGMCP_CLIP_BY_SECTION: Partial<Record<Section3DKey, React.ComponentType>> = {
  'step-1': dynamic(
    () =>
      import('./clips/ai-rag-indirect-prompt-injection-mcp-tool-audit/RagMcpStep1PoisonClip').then(
        (m) => m.RagMcpStep1PoisonClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-2': dynamic(
    () =>
      import('./clips/ai-rag-indirect-prompt-injection-mcp-tool-audit/RagMcpStep2RetrieveClip').then(
        (m) => m.RagMcpStep2RetrieveClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-3': dynamic(
    () =>
      import('./clips/ai-rag-indirect-prompt-injection-mcp-tool-audit/RagMcpStep3ToolExfilClip').then(
        (m) => m.RagMcpStep3ToolExfilClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-4': dynamic(
    () =>
      import('./clips/ai-rag-indirect-prompt-injection-mcp-tool-audit/RagMcpStep4GuardrailClip').then(
        (m) => m.RagMcpStep4GuardrailClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'memory-forensics': dynamic(
    () =>
      import('./clips/ai-rag-indirect-prompt-injection-mcp-tool-audit/RagMcpMemoryCtxDiffClip').then(
        (m) => m.RagMcpMemoryCtxDiffClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
};

const WCRY_CLIP_BY_SECTION: Partial<Record<Section3DKey, React.ComponentType>> = {
  'step-1': dynamic(
    () =>
      import('./clips/wannacry-eternalblue-smb-worm-cve-2017-0144/WcryStep1EternalBlueClip').then(
        (m) => m.WcryStep1EternalBlueClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-2': dynamic(
    () =>
      import('./clips/wannacry-eternalblue-smb-worm-cve-2017-0144/WcryStep2KillSwitchClip').then(
        (m) => m.WcryStep2KillSwitchClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-3': dynamic(
    () =>
      import('./clips/wannacry-eternalblue-smb-worm-cve-2017-0144/WcryStep3EncryptClip').then(
        (m) => m.WcryStep3EncryptClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-4': dynamic(
    () =>
      import('./clips/wannacry-eternalblue-smb-worm-cve-2017-0144/WcryStep4SinkholeClip').then(
        (m) => m.WcryStep4SinkholeClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'memory-forensics': dynamic(
    () =>
      import('./clips/wannacry-eternalblue-smb-worm-cve-2017-0144/WcryMemoryPoolDiffClip').then(
        (m) => m.WcryMemoryPoolDiffClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
};

const STUXNET_CLIP_BY_SECTION: Partial<Record<Section3DKey, React.ComponentType>> = {
  'step-1': dynamic(
    () =>
      import(
        './clips/ics-stuxnet-step7-s7comm-plc-ob1-ob35-block-injection-audit/StuxnetStep1UsbLnkClip'
      ).then((m) => m.StuxnetStep1UsbLnkClip),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-2': dynamic(
    () =>
      import(
        './clips/ics-stuxnet-step7-s7comm-plc-ob1-ob35-block-injection-audit/StuxnetStep2DllProxyClip'
      ).then((m) => m.StuxnetStep2DllProxyClip),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-3': dynamic(
    () =>
      import(
        './clips/ics-stuxnet-step7-s7comm-plc-ob1-ob35-block-injection-audit/StuxnetStep3S7InjectClip'
      ).then((m) => m.StuxnetStep3S7InjectClip),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-4': dynamic(
    () =>
      import(
        './clips/ics-stuxnet-step7-s7comm-plc-ob1-ob35-block-injection-audit/StuxnetStep4ReplayAuditClip'
      ).then((m) => m.StuxnetStep4ReplayAuditClip),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'memory-forensics': dynamic(
    () =>
      import(
        './clips/ics-stuxnet-step7-s7comm-plc-ob1-ob35-block-injection-audit/StuxnetMemorySramDiffClip'
      ).then((m) => m.StuxnetMemorySramDiffClip),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
};

const GRIM_CLIP_BY_SECTION: Partial<Record<Section3DKey, React.ComponentType>> = {
  'step-1': dynamic(
    () =>
      import('./clips/elastic-grimresource-msc/GrimStep1MscApdsClip').then(
        (m) => m.GrimStep1MscApdsClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-2': dynamic(
    () =>
      import('./clips/elastic-grimresource-msc/GrimStep2XssScriptClip').then(
        (m) => m.GrimStep2XssScriptClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-3': dynamic(
    () =>
      import('./clips/elastic-grimresource-msc/GrimStep3DotNetLoaderClip').then(
        (m) => m.GrimStep3DotNetLoaderClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-4': dynamic(
    () =>
      import('./clips/elastic-grimresource-msc/GrimStep4InjectHuntClip').then(
        (m) => m.GrimStep4InjectHuntClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'memory-forensics': dynamic(
    () =>
      import('./clips/elastic-grimresource-msc/GrimMemoryClrDiffClip').then(
        (m) => m.GrimMemoryClrDiffClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
};

const ARTEX_CLIP_BY_SECTION: Partial<Record<Section3DKey, React.ComponentType>> = {
  'step-1': dynamic(
    () =>
      import('./clips/mmd-072-2026-artex-multi-agent-detection/ArtexStep1ReconSprayClip').then(
        (m) => m.ArtexStep1ReconSprayClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-2': dynamic(
    () =>
      import('./clips/mmd-072-2026-artex-multi-agent-detection/ArtexStep2CloudRetrySpClip').then(
        (m) => m.ArtexStep2CloudRetrySpClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-3': dynamic(
    () =>
      import('./clips/mmd-072-2026-artex-multi-agent-detection/ArtexStep3WebshellPivotClip').then(
        (m) => m.ArtexStep3WebshellPivotClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-4': dynamic(
    () =>
      import('./clips/mmd-072-2026-artex-multi-agent-detection/ArtexStep4PlaybookTierClip').then(
        (m) => m.ArtexStep4PlaybookTierClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'memory-forensics': dynamic(
    () =>
      import('./clips/mmd-072-2026-artex-multi-agent-detection/ArtexMemorySignalDiffClip').then(
        (m) => m.ArtexMemorySignalDiffClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
};

const REACT2SHELL_CLIP_BY_SECTION: Partial<Record<Section3DKey, React.ComponentType>> = {
  'step-1': dynamic(
    () =>
      import('./clips/react2shell-rsc-flight-rce-cve-2025-55182/R2sStep1FlightIngressClip').then(
        (m) => m.R2sStep1FlightIngressClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-2': dynamic(
    () =>
      import('./clips/react2shell-rsc-flight-rce-cve-2025-55182/R2sStep2ProtoGadgetClip').then(
        (m) => m.R2sStep2ProtoGadgetClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-3': dynamic(
    () =>
      import('./clips/react2shell-rsc-flight-rce-cve-2025-55182/R2sStep3NodeExecShellClip').then(
        (m) => m.R2sStep3NodeExecShellClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'step-4': dynamic(
    () =>
      import('./clips/react2shell-rsc-flight-rce-cve-2025-55182/R2sStep4PatchDetectClip').then(
        (m) => m.R2sStep4PatchDetectClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
  'memory-forensics': dynamic(
    () =>
      import('./clips/react2shell-rsc-flight-rce-cve-2025-55182/R2sMemoryV8DiffClip').then(
        (m) => m.R2sMemoryV8DiffClip
      ),
    { ssr: false, loading: () => <ClipLoading /> }
  ),
};

const SCENARIO_TECHNICAL_CLIPS_BY_ID: Record<
  string,
  Partial<Record<Section3DKey, React.ComponentType>>
> = {
  'process-hollowing': PROCESS_HOLLOWING_CLIP_BY_SECTION,
  'amsi-reflective-dll': AMSI_CLIP_BY_SECTION,
  'ransomware-shadow-wipe': LOCKBIT_CLIP_BY_SECTION,
  '3cx-desktopapp-supply-chain-lazarus': THREECX_CLIP_BY_SECTION,
  'xz-utils-cve-2024-3094-backdoor': XZ_CLIP_BY_SECTION,
  'dfir-lsass-minidump-comsvcs-sysmon-eid10': LSASS_CLIP_BY_SECTION,
  'ad-kerberoasting': KERB_CLIP_BY_SECTION,
  'zerologon-netlogon-cve-2020-1472': ZLOG_CLIP_BY_SECTION,
  'dfir-dcsync-drsuapi-replication-eid4662': DCSYNC_CLIP_BY_SECTION,
  'log4shell-dfir': LOG4J_CLIP_BY_SECTION,
  'dns-tunneling-exfil': DNSTUN_CLIP_BY_SECTION,
  'aws-imdsv1-ssrf-capitalone-style': IMDS_CLIP_BY_SECTION,
  'solarwinds-sunburst-orion-supply-chain': SUNBURST_CLIP_BY_SECTION,
  'aukill-edr-killer-procxp152-byovd': AUKILL_CLIP_BY_SECTION,
  'runc-leaky-vessels-cwd-fd-escape-cve-2024-21626': RUNC_CLIP_BY_SECTION,
  'ai-rag-indirect-prompt-injection-mcp-tool-audit': RAGMCP_CLIP_BY_SECTION,
  'wannacry-eternalblue-smb-worm-cve-2017-0144': WCRY_CLIP_BY_SECTION,
  'ics-stuxnet-step7-s7comm-plc-ob1-ob35-block-injection-audit': STUXNET_CLIP_BY_SECTION,
  'elastic-grimresource-msc': GRIM_CLIP_BY_SECTION,
  'mmd-072-2026-artex-multi-agent-detection': ARTEX_CLIP_BY_SECTION,
  'react2shell-rsc-flight-rce-cve-2025-55182': REACT2SHELL_CLIP_BY_SECTION,
};

export interface TechnicalClipEmbedProps {
  scenarioId: string;
  sectionKey: Section3DKey;
  className?: string;
}

/**
 * Cinematic SVG+GSAP teaching clip surface.
 * Not the Excalidraw whiteboard — keep these products separate.
 */
export function TechnicalClipEmbed({
  scenarioId,
  sectionKey,
  className = '',
}: TechnicalClipEmbedProps) {
  const { ref, active, activate } = useHeavyMediaSlot('clip');
  if (!hasTechnicalClip(scenarioId, sectionKey)) return null;

  const ClipComponent = SCENARIO_TECHNICAL_CLIPS_BY_ID[scenarioId]?.[sectionKey];
  if (!ClipComponent) return null;

  return (
    <div
      ref={ref}
      className={className}
      data-testid={`technical-clip-embed-${sectionKey}`}
      data-clip-active={active ? 'true' : 'false'}
    >
      {active ? (
        <ChunkSafeErrorBoundary
          label="Technical Clip"
          minHeightClass={ANIME_3D_STAGE_STANDARD.viewportHeightClasses}
        >
          <ClipComponent />
        </ChunkSafeErrorBoundary>
      ) : (
        <button
          type="button"
          onClick={activate}
          className={`anime-3d-stage-frame flex w-full cursor-pointer items-center justify-center bg-[#0B0F17] ${ANIME_3D_STAGE_STANDARD.viewportHeightClasses}`}
        >
          <span className="inline-flex items-center gap-2 rounded-lg border-2 border-slate-700 bg-amber-400 px-4 py-2 font-mono text-xs font-extrabold text-slate-950">
            <Play className="h-3.5 w-3.5 fill-current" />
            Play technical clip
          </span>
        </button>
      )}
    </div>
  );
}
