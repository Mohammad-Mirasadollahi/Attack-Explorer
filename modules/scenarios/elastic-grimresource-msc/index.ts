import type { AttackScenario } from '../types';
import type { RawScenarioStepGuideData } from '@/modules/scenarios/contracts';
import { GRIMRESOURCE_TELEMETRY } from './telemetry';

export const scenario: AttackScenario = {
  id: 'elastic-grimresource-msc',
  affectedHost: { name: 'WKS-OPS-22', address: '10.24.18.42', os: 'Windows workstation', kind: 'Target Workstation' },
  code: 'T1218.014',
  name: 'Elastic Security Labs & MSRC — GrimResource: MMC .msc apds.dll XSS, DotNetToJScript & dllhost.exe Injection',
  shortSubtitle:
    'Malware & Process Execution · Weaponized .msc, apds.dll DOM XSS (CVE-2024-43572), DotNetToJScript CLR & RwSection Injection',
  category: 'MALWARE',
  severity: 'HIGH',
  primaryMitrePhase: 4,
  overview:
    'Discovered in the wild by Elastic Security Labs and patched by Microsoft under CVE-2024-43572, GrimResource weaponizes Microsoft Management Console (.msc) files to execute arbitrary code inside signed C:\\Windows\\System32\\mmc.exe. By planting a crafted StringTable entry pointing MSHTML to an older Cross-Site Scripting (XSS) flaw in built-in C:\\Windows\\System32\\apds.dll (res://apds.dll/redirect.html#target=javascript:...), attackers execute obfuscated JScript/VBScript inside mmc.exe, deserialize the PASTELOADER .NET assembly directly in RAM via DotNetToJScript BinaryFormatter, and inject Cobalt Strike Beacon into sacrificial dllhost.exe via RwSection without writing payloads to disk.',
  specs: [
    {
      term: 'MITRE TECHNIQUES',
      value: 'T1218.014 (MMC Proxy) · T1059.005 (Script) · T1620 (In-Memory CLR) · T1055.002 (Injection)',
    },
    {
      term: 'ADVISORY & CVE',
      value: 'CVE-2024-43572 (CVSS 7.8 HIGH · CISA KEV) · Elastic Security Labs GrimResource',
    },
    {
      term: 'XSS REDIRECT FLAW',
      value: 'res://C:\\Windows\\System32\\apds.dll/redirect.html#target=javascript:...',
    },
    {
      term: 'IN-MEMORY STAGE',
      value: 'DotNetToJScript BinaryFormatter.Deserialize_2 -> PASTELOADER (.NET CLR)',
    },
    {
      term: 'TARGET INJECTION',
      value: 'mmc.exe (PID 6148) -> NtMapViewOfSection (RwSection) -> dllhost.exe (PID 7320)',
    },
    {
      term: 'PRIMARY DETECTION',
      value: 'Sysmon EID 7 (mmc.exe loading apds.dll + jscript.dll + clr.dll) & .NET ETW EID 152',
    },
  ],
  nodes: [
    {
      id: 'msc-lure',
      label: 'Weaponized .msc Lure',
      sublabel: 'sccm-update.msc · StringTable',
      role: 'attacker',
      x: 8,
      y: 26,
      details: {
        osOrType: 'Crafted Microsoft Management Console XML File (.msc)',
        pidOrPort: 'CVE-2024-43572 · Downloads Archive',
        privilege: 'Initial Access Delivery Lure',
        artifacts: [
          'Delivered inside an archive attachment to evade legacy Office macro blocks',
          'Embeds crafted StringTable XML pointing MSHTML to res://apds.dll/redirect.html',
          'Carries obfuscated Base64 DotNetToJScript bootstrap inside the URI fragment',
        ],
        description:
          'Malicious XML console definition masquerading as an IT utility that forces Windows Explorer to hand execution directly to signed mmc.exe.',
      },
    },
    {
      id: 'mmc-host',
      label: 'Signed mmc.exe Host',
      sublabel: 'WKS-OPS-22 · PID 6148',
      role: 'victim_host',
      x: 29,
      y: 26,
      details: {
        osOrType: 'Microsoft-Signed System32 Management Console Binary',
        pidOrPort: 'PID 6148 · 10.24.18.42',
        privilege: 'Trusted Signed Binary Proxy (T1218.014)',
        artifacts: [
          'Launched from explorer.exe with sccm-update.msc in user Downloads folder',
          'Hosts legacy MSHTML rendering frame inside the trusted mmc.exe process',
          'Bypasses naive allow-lists that trust C:\\Windows\\System32\\mmc.exe',
        ],
        description:
          'Legitimate Windows administrative console binary abused as a living-off-the-land proxy host to run attacker scripts in memory.',
      },
    },
    {
      id: 'apds-xss',
      label: 'apds.dll XSS Prism',
      sublabel: 'redirect.html -> jscript.dll',
      role: 'process',
      x: 52,
      y: 24,
      details: {
        osOrType: 'Built-In AppHelp Resource DLL (C:\\Windows\\System32\\apds.dll)',
        pidOrPort: 'res://apds.dll/redirect.html · Local Zone',
        privilege: 'DOM-Based Cross-Site Scripting Pivot',
        artifacts: [
          'redirect.html reflects #target=javascript:... directly into MSHTML DOM',
          'Executes inside privileged Local Computer Zone without wscript.exe',
          'Loads jscript.dll and vbscript.dll into mmc.exe (Sysmon Event ID 7)',
        ],
        description:
          'Legacy Windows help library containing an unescaped DOM redirect flaw that turns a static .msc resource link into live script execution.',
      },
    },
    {
      id: 'dotnet-loader',
      label: 'DotNetToJScript CLR',
      sublabel: 'BinaryFormatter -> PASTELOADER',
      role: 'process',
      x: 76,
      y: 24,
      details: {
        osOrType: 'In-Memory .NET Common Language Runtime Deserializer',
        pidOrPort: 'clr.dll + mscorlib · Dynamic Assembly',
        privilege: 'Zero-Disk Reflective .NET Execution',
        artifacts: [
          'Deserializes Base64 gadget via BinaryFormatter.Deserialize_2 in RAM',
          'Hydrates PASTELOADER .NET assembly directly inside mmc.exe memory',
          'Emits .NET ETW Event ID 152 (AssemblyLoad) with empty backing file path',
        ],
        description:
          'In-memory deserialization bridge converting JScript execution into full unmanaged .NET loader capabilities without writing an executable to disk.',
      },
    },
    {
      id: 'dllhost-beacon',
      label: 'Injected dllhost.exe',
      sublabel: 'PID 7320 · RwSection Beacon',
      role: 'server',
      x: 52,
      y: 66,
      details: {
        osOrType: 'Sacrificial COM Surrogate Process Hosting Cobalt Strike',
        pidOrPort: 'PID 7320 -> 198.51.100.84:443',
        privilege: 'Injected Post-Exploitation Beacon',
        artifacts: [
          'Spawned by mmc.exe and mapped with shared RwSection shellcode view',
          'Executes Cobalt Strike Beacon with indirect syscalls & sleep masking',
          'Opens TLS 1.3 HTTPS C2 channel to synthetic 198.51.100.84:443',
        ],
        description:
          'Legitimate Windows COM surrogate binary hollowed via section mapping to host the final Cobalt Strike implant outside mmc.exe.',
      },
    },
    {
      id: 'soc-detection',
      label: 'Sysmon EID 7 & MSRC Fix',
      sublabel: 'apds+clr Hunt · CVE-2024-43572',
      role: 'firewall_siem',
      x: 76,
      y: 66,
      details: {
        osOrType: 'EDR Image-Load Correlator & Microsoft Security Patch',
        pidOrPort: 'Sysmon EID 7 / 10 + .NET ETW 152',
        privilege: 'High-Fidelity Behavioral Detection & Containment',
        artifacts: [
          'Correlates mmc.exe loading apds.dll alongside jscript.dll and clr.dll',
          'Flags Sysmon EID 10 cross-process handle from mmc.exe into dllhost.exe',
          'Neutralized permanently by Microsoft CVE-2024-43572 patch & .msc blocks',
        ],
        description:
          'Behavioral detection rule and patch boundary exposing the abnormal library-load triad inside mmc.exe and blocking untrusted .msc execution.',
      },
    },
  ],
  processTree: [
    {
      pid: 4412,
      ppid: 1120,
      name: 'explorer.exe (User Desktop Shell)',
      commandLine: 'C:\\Windows\\explorer.exe',
      user: 'CORP\\m.patel',
      integrity: 'Medium',
      status: 'normal',
      activeFromStage: 1,
      apiCalls: [
        'ShellExecuteExW("C:\\Users\\m.patel\\Downloads\\sccm-update.msc")',
      ],
    },
    {
      pid: 6148,
      ppid: 4412,
      name: 'mmc.exe (GrimResource Proxy Host -> apds.dll + CLR)',
      commandLine:
        '"C:\\Windows\\System32\\mmc.exe" "C:\\Users\\m.patel\\Downloads\\sccm-update.msc"',
      user: 'CORP\\m.patel',
      integrity: 'Medium',
      status: 'malicious',
      activeFromStage: 1,
      apiCalls: [
        'LoadLibraryW("C:\\Windows\\System32\\apds.dll") + mshtml.dll + jscript.dll',
        'BinaryFormatter::Deserialize_2 -> In-Memory CLR Load (PASTELOADER)',
        'NtCreateSection / NtMapViewOfSection -> dllhost.exe (PID 7320)',
      ],
      memoryBlocks: [
        {
          address: '0x00007FF7A4100000',
          section: 'Clean mmc.exe Baseline · Signed SEC_IMAGE Only (No Script/CLR)',
          permissions: 'R-X',
          size: '1,920 KB',
          status: 'clean',
          description:
            'Authentic Microsoft Management Console running a standard signed snap-in (e.g., services.msc): loads only signed system snap-in DLLs with zero apds.dll redirect, zero jscript.dll, and zero dynamic CLR assemblies.',
          hexPreview: '4D 5A 90 00 03 00 00 00 04 00 00 00 FF FF 00 00  MZ..............',
        },
        {
          address: '0x000001E422010000',
          section: 'Compromised mmc.exe RAM · Unbacked Dynamic CLR (PASTELOADER)',
          permissions: 'RWX',
          size: '256 KB',
          status: 'injected',
          description:
            'Unbacked MEM_PRIVATE dynamic .NET assembly hydrated inside mmc.exe via DotNetToJScript BinaryFormatter after apds.dll DOM redirect; no corresponding PE file exists on disk (.NET ETW EID 152).',
          hexPreview: '4D 5A 50 41 53 54 45 4C 4F 41 44 45 52 00 01 00  MZPASTELOADER...',
        },
        {
          address: '0x0000021908400000',
          section: 'Target dllhost.exe (PID 7320) · Shared RwSection Cobalt Strike',
          permissions: 'RWX',
          size: '312 KB',
          status: 'patched',
          description:
            'Mapped cross-process section view injected by mmc.exe into sacrificial COM surrogate dllhost.exe carrying position-independent Cobalt Strike Beacon shellcode.',
          hexPreview: 'FC 48 83 E4 F0 E8 C8 00 00 00 41 51 41 50 52 51  .H........AQAPRQ',
        },
      ],
    },
    {
      pid: 7320,
      ppid: 6148,
      name: 'dllhost.exe (Injected COM Surrogate -> Cobalt Strike Beacon)',
      commandLine: 'C:\\Windows\\System32\\dllhost.exe /Processid:{3E5FC7F9-9A51-4367-9063-A120244FBEC7}',
      user: 'CORP\\m.patel',
      integrity: 'Medium',
      status: 'injected',
      activeFromStage: 4,
      apiCalls: [
        'NtMapViewOfSection (Shared RwSection) -> Beacon Entry Point',
        'WinHttpConnect("198.51.100.84", 443) -> TLS 1.3 C2 Beacon',
      ],
    },
  ],
  stages: [
    {
      index: 1,
      title: 'Weaponized .msc Lure Launches Signed mmc.exe With Crafted StringTable',
      subtitle: 'Archive Attachment Bypasses Macro Controls & Points MSHTML to res://apds.dll',
      description:
        'A user on WKS-OPS-22 double-clicks sccm-update.msc extracted from a phishing archive; Windows Explorer launches trusted C:\\Windows\\System32\\mmc.exe (PID 6148), whose XML StringTable points the embedded browser pane to res://apds.dll/redirect.html.',
      mitreTacticPhase: 1,
      mitreTechniqueId: 'T1218.014',
      mitreTechniqueName: 'System Binary Proxy Execution: MMC (.msc StringTable Lure)',
      activeNodeIds: ['msc-lure', 'mmc-host'],
      compromisedNodeIds: ['msc-lure', 'mmc-host'],
      keySpecs: [
        { term: 'INITIAL VECTOR', value: 'sccm-update.msc (Crafted XML StringTable)' },
        { term: 'SIGNED HOST', value: 'C:\\Windows\\System32\\mmc.exe (PID 6148)' },
        { term: 'ADVISORY ID', value: 'CVE-2024-43572 · Sysmon Event ID 1 & 15' },
      ],
    },
    {
      index: 2,
      title: 'apds.dll DOM Cross-Site Scripting Redirect Fires JScript Inside mmc.exe',
      subtitle: 'Legacy redirect.html Reflects #target=javascript: URI in Local Computer Zone',
      description:
        'Inside mmc.exe, the embedded MSHTML control loads built-in Windows library apds.dll; an older XSS bug in redirect.html evaluates the attacker-controlled #target=javascript: payload directly inside the trusted process, loading jscript.dll and vbscript.dll.',
      mitreTacticPhase: 2,
      mitreTechniqueId: 'T1059.005',
      mitreTechniqueName: 'Command and Scripting Interpreter: Visual Basic / JScript via apds.dll XSS',
      activeNodeIds: ['mmc-host', 'apds-xss'],
      compromisedNodeIds: ['msc-lure', 'mmc-host', 'apds-xss'],
      keySpecs: [
        { term: 'VULNERABLE DLL', value: 'C:\\Windows\\System32\\apds.dll (redirect.html)' },
        { term: 'SCRIPT ENGINES', value: 'mshtml.dll + jscript.dll + vbscript.dll in mmc.exe' },
        { term: 'DETECTION', value: 'Sysmon Event ID 7 (apds.dll + jscript.dll in mmc.exe)' },
      ],
    },
    {
      index: 3,
      title: 'DotNetToJScript BinaryFormatter Hydrates PASTELOADER .NET Assembly in RAM',
      subtitle: 'Zero-Disk In-Memory CLR Loading Inside Trusted Management Console',
      description:
        'The reflected script invokes DotNetToJScript, passing a Base64 serialized gadget to BinaryFormatter.Deserialize_2 so the Windows CLR loads the PASTELOADER .NET assembly directly into unbacked mmc.exe memory without dropping an EXE to disk.',
      mitreTacticPhase: 4,
      mitreTechniqueId: 'T1620',
      mitreTechniqueName: 'Reflective Code Loading (DotNetToJScript In-Memory CLR)',
      activeNodeIds: ['apds-xss', 'dotnet-loader'],
      compromisedNodeIds: ['msc-lure', 'mmc-host', 'apds-xss', 'dotnet-loader'],
      keySpecs: [
        { term: 'DESERIALIZER', value: 'BinaryFormatter.Deserialize_2 (DotNetToJScript)' },
        { term: 'IN-RAM STAGE', value: 'PASTELOADER .NET Assembly (Zero Backing Disk File)' },
        { term: 'TELEMETRY', value: 'Sysmon EID 7 (clr.dll) & .NET ETW Event ID 152' },
      ],
    },
    {
      index: 4,
      title: 'RwSection Cobalt Strike Injection Into dllhost.exe & Sysmon EID 7 / MSRC Hunt',
      subtitle: 'Cross-Process Section Mapping Evades mmc.exe Exit While KQL & CVE-2024-43572 Catch It',
      description:
        'PASTELOADER spawns sacrificial COM surrogate dllhost.exe (PID 7320) and maps Cobalt Strike Beacon via a shared RwSection view to open TLS C2 to 198.51.100.84:443, while defenders catch the apds.dll + clr.dll load triad and close the flaw with Microsoft CVE-2024-43572.',
      mitreTacticPhase: 4,
      mitreTechniqueId: 'T1055.002',
      mitreTechniqueName: 'Process Injection: Portable Executable / RwSection Injection & MSRC Patch',
      activeNodeIds: ['dotnet-loader', 'dllhost-beacon', 'soc-detection'],
      compromisedNodeIds: ['msc-lure'],
      keySpecs: [
        { term: 'TARGET PROCESS', value: 'dllhost.exe (PID 7320) via NtMapViewOfSection' },
        { term: 'HUNT RULE', value: 'KQL: mmc.exe loading apds.dll + jscript.dll + clr.dll' },
        { term: 'REMEDIATION', value: 'MSRC CVE-2024-43572 Patch + Block Untrusted .msc' },
      ],
    },
  ],
  telemetry: GRIMRESOURCE_TELEMETRY,
};

export const stepGuide: RawScenarioStepGuideData = {
  scenarioId: 'elastic-grimresource-msc',
  briefing: {
    headline: 'How a Rigged Filing Ledger Turned an Official Switchboard Desk Into an Invisible Blueprint Press',
    storyAnalogy:
      'Picture an ornate corporate operations hall built around an official brass management switchboard desk that security guards trust on sight because it carries the building crest. A courier slides a gilded administrative filing folder straight onto the desk, and the moment an employee opens the ledger tab, an embedded index card bounces a beam of amber light off a cracked help-glass prism mounted inside the desk frame. That reflected beam triggers a hidden brass script chute feeding a clockwork folding press that assembles a complete rogue machine right inside thin air without ever laying a single metal part on the workbench. Before anyone shuts the ledger, the newly built engine reaches across the aisle into a sealed courier booth, unlocks a twin storage locker inside, and slips a covert radio transmitter out through the front gate until watchtower inspectors catch the impossible combination of prism glass, script chute, and airborne gears lighting up inside the management desk.',
    plainSummary:
      'In this scenario (T1218.014, GrimResource MMC Execution) targeting workstation WKS-OPS-22, an adversary abuses signed Microsoft Management Console files to run in-memory code without triggering legacy macro policies or dropping executables to disk. The attack unfolds in one continuous arc: first opening a crafted console file inside signed mmc.exe, then bouncing a resource link through an older apds.dll redirect flaw to fire embedded script engines, then deserializing a hidden .NET loader directly inside process memory, and finally injecting Cobalt Strike into a sacrificial dllhost.exe process. Steps #1 through #4 trace each handoff end-to-end so defenders can detect abnormal library loads in mmc.exe, flag cross-process injection, and block untrusted console files.',
    diagramTopologySummary:
      'Six-node malware execution chain linking Weaponized .msc Lure (sccm-update.msc), Signed mmc.exe Host (PID 6148), apds.dll XSS Prism (redirect.html -> jscript.dll), DotNetToJScript CLR (PASTELOADER in RAM), Injected dllhost.exe (PID 7320 RwSection Beacon), and Sysmon EID 7 & MSRC CVE-2024-43572 Hunt.',
    documentedAdvisory:
      'Grounded in Elastic Security Labs GrimResource Analysis (June 2024), Microsoft MSRC CVE-2024-43572 Advisory, MDSec DotNetToJScript, and MITRE ATT&CK T1218.014.',
  },
  steps: [
    {
      stepNumber: 1,
      mitreId: 'T1218.014',
      plainTitle: 'Weaponized .msc File Opens Trusted mmc.exe With Crafted StringTable',
      storyAnalogy:
        'A polished gilded filing folder arrives through the mailroom and lands on the official brass management switchboard desk. Because security guards automatically wave through anything bound in the building’s own administrative folder format, the desk opens the rigged index card inside without ringing a single front-door bell.',
      simpleExplanation:
        'Microsoft Management Console files (.msc) are structured XML documents normally used by administrators for snap-ins like Event Viewer or Disk Management. When an employee on WKS-OPS-22 (10.24.18.42) double-clicks sccm-update.msc from the Downloads folder, Windows Explorer automatically launches the legitimate Microsoft-signed C:\\Windows\\System32\\mmc.exe binary (the trusted Windows program that opens every console file, here PID 6148) to render the file.',
      howItWorksInPractice:
        'Inside the crafted .msc XML, the adversary edits the StringTable section (which stores UI strings and help links for snap-ins) to reference an embedded Windows resource URL pointing at res://C:\\Windows\\System32\\apds.dll/redirect.html followed by a fragment containing obfuscated script code. Because mmc.exe is digitally signed by Microsoft and lives in System32, basic executable allow-lists and Office macro policies allow the launch cleanly.',
      diagramAlignment:
        'Follow Step #1 from Node 1 (Weaponized .msc Lure) into Node 2 (Signed mmc.exe Host) via Sysmon Event ID 1 and Zone.Identifier.',
      detectionAndEvidence:
        'Alert via Sigma on Sysmon Event ID 1 (ProcessCreate) whenever mmc.exe opens a .msc file located inside Downloads, Temp, or Users\\Public, and block untrusted .msc attachments at email gateways.',
    },
    {
      stepNumber: 2,
      mitreId: 'T1059.005',
      plainTitle: 'apds.dll XSS DOM Redirect Evaluates Attacker Script Inside mmc.exe',
      storyAnalogy:
        'Opening the index tab shines a concentrated amber beam straight into an old cracked help-glass prism bolted to the switchboard frame. Instead of displaying a harmless manual page, the prism bends the beam right down a hidden brass script chute inside the desk, waking up automated switches that should never run during ordinary filing.',
      simpleExplanation:
        'When mmc.exe renders the crafted StringTable link inside its legacy embedded MSHTML browser frame, it loads the built-in Windows resource library C:\\Windows\\System32\\apds.dll (a signed system file that carries web pages of its own). That DLL ships a legacy HTML helper page named redirect.html that fails to sanitize its #target= fragment before assigning it to the DOM.',
      howItWorksInPractice:
        'Because redirect.html reflects #target=javascript:... directly inside the Local Computer security zone (the zone where Windows trusts a page like a local file), MSHTML executes the attacker’s obfuscated JScript/VBScript inline inside mmc.exe without ever spawning suspicious child binaries like powershell.exe, cmd.exe, or wscript.exe. Crucially, this forces mmc.exe to load apds.dll alongside mshtml.dll, jscript.dll, and vbscript.dll — an unmistakable library-load signature.',
      diagramAlignment:
        'Follow Step #2 from Node 2 (Signed mmc.exe Host) into Node 3 (apds.dll XSS Prism) where redirect.html triggers jscript.dll.',
      detectionAndEvidence:
        'Trigger critical Sigma alerts on Sysmon Event ID 7 (ImageLoad) whenever mmc.exe loads apds.dll together with jscript.dll, jscript9.dll, or vbscript.dll, and deploy Microsoft patch CVE-2024-43572.',
    },
    {
      stepNumber: 3,
      mitreId: 'T1620',
      plainTitle: 'DotNetToJScript Deserializes PASTELOADER .NET Assembly in RAM',
      storyAnalogy:
        'Encoded paper strips pouring out of the brass script chute feed a compact clockwork folding press perched inside the desk drawer. With a brisk spin of its brass rollers, the press unfolds the flat strips into a complete running crimson engine suspended inside thin air—leaving zero stray metal shavings on the desktop for janitors to find.',
      simpleExplanation:
        'Plain JScript inside MSHTML cannot easily invoke low-level Windows memory APIs on its own. To bridge into full native capabilities without writing an executable file to disk, GrimResource embeds a DotNetToJScript payload (a technique that lets a script load a .NET program straight into memory) that instantiates .NET ActiveX objects directly from the reflected script.',
      howItWorksInPractice:
        'The script decodes a Base64-encoded serialized .NET object stream into a System.IO.MemoryStream and passes it to System.Runtime.Serialization.Formatters.Binary.BinaryFormatter.Deserialize_2. That single call forces mmc.exe to load clr.dll and mscorlib and hydrate the PASTELOADER .NET assembly straight into unbacked private memory (logged as a dynamic zero-path assembly by .NET ETW Event ID 152).',
      diagramAlignment:
        'Follow Step #3 from Node 3 (apds.dll XSS Prism) into Node 4 (DotNetToJScript CLR) hydrating PASTELOADER in RAM.',
      detectionAndEvidence:
        'Correlate Sysmon Event ID 7 (clr.dll loaded into mmc.exe) with Microsoft-Windows-DotNETRuntime Event ID 152 (AssemblyLoad with empty file path) and scan .msc files with YARA for apds.dll + BinaryFormatter.',
    },
    {
      stepNumber: 4,
      mitreId: 'T1055.002',
      plainTitle: 'RwSection Cobalt Strike Injection Into dllhost.exe & Behavioral KQL Hunt',
      storyAnalogy:
        'Knowing the employee will soon close the filing folder, the airborne crimson engine opens a side hatch into a quiet sealed courier booth next door, slides a duplicate twin locker packed with a covert radio beacon inside, and walks out under the courier’s clean uniform—until watchtower inspectors lock onto the impossible prism-and-gears trail left on the switchboard desk.',
      simpleExplanation:
        'If the user closes the empty MMC window, any code living solely inside mmc.exe would terminate. Therefore, PASTELOADER launches a clean sacrificial Windows COM surrogate process — C:\\Windows\\System32\\dllhost.exe (PID 7320, a normal Windows helper that hosts components for other programs) — and migrates the final Cobalt Strike Beacon payload into it.',
      howItWorksInPractice:
        'Using section-mapping techniques (such as NtCreateSection / NtMapViewOfSection RwSection mapping alongside DirtyCLR/indirect syscalls), PASTELOADER writes the Beacon shellcode into shared memory mapped inside dllhost.exe and resumes execution so Beacon dials synthetic C2 198.51.100.84:443 over TLS 1.3. Defenders defeat GrimResource end-to-end by patching CVE-2024-43572, blocking untrusted .msc execution via WDAC/ASR, and hunting via KQL for mmc.exe loading apds.dll + jscript.dll + clr.dll and opening PROCESS_ALL_ACCESS handles to dllhost.exe.',
      diagramAlignment:
        'Follow Step #4 across Node 4 (DotNetToJScript CLR), Node 5 (Injected dllhost.exe), and Node 6 (Sysmon EID 7 & MSRC Fix).',
      detectionAndEvidence:
        'Run KQL hunting on DeviceImageLoadEvents (mmc.exe loading apds.dll + jscript.dll + clr.dll), alert on Sysmon Event ID 10 (mmc.exe -> dllhost.exe 0x1FFFFF), and enforce the Microsoft CVE-2024-43572 patch.',
    },
  ],
};
