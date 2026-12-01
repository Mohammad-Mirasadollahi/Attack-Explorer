import type { TelemetryEvent } from '../types';

export const GRIMRESOURCE_TELEMETRY: TelemetryEvent[] = [
  {
    id: 'grim-log-1',
    no: 1,
    stageIndex: 1,
    timestamp: '00:00.185',
    sourceNodeId: 'msc-lure',
    targetNodeId: 'mmc-host',
    sourceLabel: 'sccm-update.msc (Downloads Folder)',
    targetLabel: 'WKS-OPS-22 · mmc.exe (PID 6148)',
    sourceType: 'SYSMON',
    protocolOrEventId: 'Sysmon EID 1 (ProcessCreate) & EID 15 (Zone.Identifier)',
    shortAction: 'WEAPONIZED .MSC LAUNCHES MMC.EXE',
    info: 'User double-clicks crafted sccm-update.msc archive attachment; Windows opens signed C:\\Windows\\System32\\mmc.exe parsing embedded StringTable reference to res://apds.dll/redirect.html',
    sizeOrCode: 'CVE-2024-43572',
    severity: 'HIGH',
    mitreId: 'T1218.014',
    explanation:
      'Microsoft Management Console (.msc) files are XML console definitions parsed by trusted signed binary mmc.exe. GrimResource embeds a crafted StringTable entry pointing the legacy MSHTML engine toward the built-in Windows library apds.dll.',
    rawLog: `Sysmon EventID=1 (ProcessCreate) | Host=WKS-OPS-22.corp.local
Image=C:\\Windows\\System32\\mmc.exe | ProcessId=6148
CommandLine="C:\\Windows\\System32\\mmc.exe" "C:\\Users\\m.patel\\Downloads\\sccm-update.msc"
ParentImage=C:\\Windows\\explorer.exe | ParentProcessId=4412
User=CORP\\m.patel | IntegrityLevel=Medium
StringTable_Ref=res://C:\\Windows\\System32\\apds.dll/redirect.html?target=javascript:eval(atob(...))`,
    detectionRule: {
      type: 'SIGMA',
      title: 'Suspicious MMC Execution Loading Untrusted .msc From Downloads or Temp',
      ruleCode: `title: GrimResource Untrusted MSC Console Launch (T1218.014)
status: stable
logsource:
  product: windows
  category: process_creation
detection:
  selection_mmc:
    Image|endswith: '\\mmc.exe'
    CommandLine|contains: '.msc'
  selection_path:
    CommandLine|contains:
      - '\\Downloads\\'
      - '\\AppData\\Local\\Temp\\'
      - '\\Users\\Public\\'
  condition: selection_mmc and selection_path
level: high`,
      mitigation:
        'Apply Microsoft CVE-2024-43572 security update, block .msc attachments at the email gateway, and restrict non-administrative users from executing custom .msc consoles via AppLocker/WDAC.',
    },
  },
  {
    id: 'grim-log-2',
    no: 2,
    stageIndex: 2,
    timestamp: '00:00.840',
    sourceNodeId: 'mmc-host',
    targetNodeId: 'apds-xss',
    sourceLabel: 'mmc.exe (PID 6148 · MSHTML Frame)',
    targetLabel: 'C:\\Windows\\System32\\apds.dll & jscript.dll',
    sourceType: 'SYSMON',
    protocolOrEventId: 'Sysmon EID 7 (ImageLoad: apds.dll + jscript.dll)',
    shortAction: 'APDS.DLL XSS DOM REDIRECT',
    info: 'mmc.exe loads built-in apds.dll (AppHelp) and mshtml.dll; redirect.html reflects the attacker target=javascript: URI directly into the privileged Local Computer Zone DOM, spawning jscript.dll and vbscript.dll',
    sizeOrCode: 'APDS.DLL XSS',
    severity: 'CRITICAL',
    mitreId: 'T1059.005',
    explanation:
      'An older DOM-based Cross-Site Scripting flaw inside C:\\Windows\\System32\\apds.dll (redirect.html) evaluates attacker-controlled javascript: URIs inside the trusted mmc.exe process without invoking external script hosts like wscript.exe or powershell.exe.',
    rawLog: `Sysmon EventID=7 (ImageLoad) | Host=WKS-OPS-22.corp.local
Image=C:\\Windows\\System32\\mmc.exe | ProcessId=6148
ImageLoaded=C:\\Windows\\System32\\apds.dll | Signed=true (Microsoft Windows)
ImageLoaded=C:\\Windows\\System32\\mshtml.dll | ImageLoaded=C:\\Windows\\System32\\jscript.dll
ImageLoaded=C:\\Windows\\System32\\vbscript.dll
DOM_Redirect=res://apds.dll/redirect.html#target=javascript:eval(window.external.Document.ActiveView.ExecuteShellCommand)`,
    detectionRule: {
      type: 'SIGMA',
      title: 'MMC.exe Loading apds.dll Alongside JScript/VBScript Engines (GrimResource)',
      ruleCode: `title: GrimResource apds.dll & Script Engine Load in MMC.exe
status: stable
logsource:
  product: windows
  category: image_load
detection:
  selection_img:
    Image|endswith: '\\mmc.exe'
  selection_dlls:
    ImageLoaded|endswith:
      - '\\apds.dll'
      - '\\jscript.dll'
      - '\\jscript9.dll'
      - '\\vbscript.dll'
  condition: selection_img and selection_dlls
level: critical`,
      mitigation:
        'Install the October 2024 Microsoft security update for CVE-2024-43572 blocking untrusted .msc snap-in script redirection and enable Attack Surface Reduction (ASR) rules blocking obfuscated scripts.',
    },
  },
  {
    id: 'grim-log-3',
    no: 3,
    stageIndex: 3,
    timestamp: '00:01.920',
    sourceNodeId: 'apds-xss',
    targetNodeId: 'dotnet-loader',
    sourceLabel: 'jscript.dll / vbscript.dll (Inside mmc.exe)',
    targetLabel: 'In-Memory CLR · DotNetToJScript (mscorlib)',
    sourceType: 'MEMORY_SCAN',
    protocolOrEventId: 'Sysmon EID 7 (clr.dll) & .NET ETW EID 152 (AssemblyLoad)',
    shortAction: 'DOTNETTOJSCRIPT IN-MEMORY CLR LOAD',
    info: 'Obfuscated JScript uses BinaryFormatter.Deserialize_2 via ActiveXObject to hydrate the PASTELOADER .NET assembly directly in mmc.exe RAM with zero payload bytes touching disk',
    sizeOrCode: 'CLR IN-RAM',
    severity: 'CRITICAL',
    mitreId: 'T1620',
    explanation:
      'Using MDSec DotNetToJScript, the script creates a MemoryStream from a Base64 serialized gadget, calls BinaryFormatter.Deserialize_2, and loads the unmanaged PASTELOADER .NET stage straight into mmc.exe CLR memory.',
    rawLog: `Microsoft-Windows-DotNETRuntime EventID=152 (AssemblyLoad) | Host=WKS-OPS-22.corp.local
Process=C:\\Windows\\System32\\mmc.exe (PID 6148)
ImageLoaded=C:\\Windows\\Microsoft.NET\\Framework64\\v4.0.30319\\clr.dll
AssemblyName=PasteLoader, Version=1.0.0.0, Culture=neutral, PublicKeyToken=null
AssemblyFlags=Dynamic (In-Memory Load — No Backing File Path on Disk)
Gadget=System.Runtime.Serialization.Formatters.Binary.BinaryFormatter::Deserialize_2`,
    detectionRule: {
      type: 'YARA',
      title: 'GrimResource MSC StringTable apds.dll Redirect & DotNetToJScript Deserialization',
      ruleCode: `rule GrimResource_MSC_APDS_DotNetToJScript {
  meta:
    author = "Attack Explorer DFIR"
    reference = "Elastic Security Labs GrimResource / CVE-2024-43572"
  strings:
    $xml = "<MMC_ConsoleFile" ascii wide nocase
    $apds = "apds.dll/redirect.html" ascii wide nocase
    $bf = "BinaryFormatter" ascii wide
    $deser = "Deserialize_2" ascii wide
  condition:
    $xml and $apds and ($bf or $deser)
}`,
      mitigation:
        'Enable AMSI inspection for JScript/VBScript and .NET 4.8+ Assembly.Load telemetry, and alert on unexpected clr.dll / mscorlib loads inside mmc.exe.',
    },
  },
  {
    id: 'grim-log-4',
    no: 4,
    stageIndex: 4,
    timestamp: '00:03.480',
    sourceNodeId: 'dotnet-loader',
    targetNodeId: 'dllhost-beacon',
    sourceLabel: 'mmc.exe (PID 6148 · PASTELOADER)',
    targetLabel: 'dllhost.exe (PID 7320) & SOC KQL Hunt',
    sourceType: 'SYSMON',
    protocolOrEventId: 'Sysmon EID 10 (ProcessAccess) + Dirty Vanity / RwSection Inject',
    shortAction: 'RWSECTION INJECT INTO DLLHOST.EXE',
    info: 'PASTELOADER spawns sacrificial dllhost.exe (PID 7320), maps a shared RwSection + AddAtomW / DirtyCLR payload housing Cobalt Strike Beacon, and triggers Sysmon EID 7/10 + MSRC CVE-2024-43572 hunt',
    sizeOrCode: 'PID 7320 · RWX',
    severity: 'CRITICAL',
    mitreId: 'T1055.002',
    explanation:
      'Rather than running Cobalt Strike directly inside mmc.exe, PASTELOADER spawns legitimate COM surrogate dllhost.exe, maps a shared section view carrying the Beacon shellcode, and transfers execution while defenders correlate mmc.exe -> apds.dll -> dllhost.exe.',
    rawLog: `Sysmon EventID=10 (ProcessAccess) | Host=WKS-OPS-22.corp.local
SourceImage=C:\\Windows\\System32\\mmc.exe (PID 6148)
TargetImage=C:\\Windows\\System32\\dllhost.exe (PID 7320)
GrantedAccess=0x1FFFFF (PROCESS_ALL_ACCESS) | SectionMap=NtMapViewOfSection (RW->RX)
CallTrace=ntdll.dll+9d5a4|KERNELBASE.dll+2a811|clr.dll+184c90|UNKNOWN(000001E422010000)
OutboundC2=198.51.100.84:443 (TLS 1.3 · Cobalt Strike Malleable Profile)`,
    detectionRule: {
      type: 'KQL',
      title: 'GrimResource Full Kill-Chain Correlation (mmc.exe + apds.dll + dllhost.exe Injection)',
      ruleCode: `DeviceImageLoadEvents
| where InitiatingProcessFileName =~ "mmc.exe"
| where FileName in~ ("apds.dll", "jscript.dll", "vbscript.dll", "clr.dll")
| summarize LoadedDlls = make_set(FileName) by DeviceName, InitiatingProcessId, InitiatingProcessCommandLine
| where LoadedDlls has "apds.dll" and (LoadedDlls has "jscript.dll" or LoadedDlls has "clr.dll")`,
      mitigation:
        'Deploy Microsoft patch for CVE-2024-43572, block .msc files from untrusted sources via ASR/WDAC, and alert immediately whenever mmc.exe loads apds.dll + clr.dll or spawns dllhost.exe.',
    },
  },
];
