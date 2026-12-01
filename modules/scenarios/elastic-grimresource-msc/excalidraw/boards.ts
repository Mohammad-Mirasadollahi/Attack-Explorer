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

const SCENARIO_ID = 'elastic-grimresource-msc';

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

export const GRIMRESOURCE_TECHNICAL_BOARDS: Partial<Record<Section3DKey, TechnicalBoardDescriptor>> = {
  briefing: makeOrthogonalBoard({
    sectionKey: 'briefing',
    boardBadge: 'TECH BOARD · FULL GRIMRESOURCE CHAIN',
    title: 'GrimResource End-to-End: .msc Lure -> apds.dll XSS -> DotNetToJScript CLR -> dllhost.exe Injection',
    subtitle: 'Four execution handoffs abusing signed mmc.exe to load Cobalt Strike without touching disk.',
    chalkHint: 'Hover any chalk node for CVE-2024-43572 StringTable redirect, BinaryFormatter CLR load, and Sysmon EID 7.',
    header: 'GRIMRESOURCE (MITRE T1218.014 / CVE-2024-43572) · FULL EXECUTION ARCHITECTURE',
    footer: 'Primary Sources: Elastic Security Labs GrimResource, Microsoft MSRC CVE-2024-43572 & MITRE T1218.014',
    p: 'grimb',
    r1: [
      { id: 'grimb-msc', label: 'sccm-update.msc\nCrafted StringTable\nSigned mmc.exe Launch', stroke: PAL.amber, fill: PAL.amberFill, tip: { kind: 'process', title: 'Weaponized .msc File', module: 'mmc.exe PID 6148', fields: [{ key: 'CVE', value: 'CVE-2024-43572' }], explain: 'XML console file invokes signed mmc.exe and points MSHTML at apds.dll.' } },
      { id: 'grimb-apds', label: 'apds.dll XSS Bug\nredirect.html#target=\njscript + vbscript.dll', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'api', title: 'Local Zone DOM XSS', module: 'System32\\apds.dll', fields: [{ key: 'Engines', value: 'mshtml + jscript.dll' }], explain: 'Reflects javascript: URI into Local Computer Zone inside mmc.exe.' } },
      { id: 'grimb-clr', label: 'DotNetToJScript\nBinaryFormatter\nPASTELOADER in RAM', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'memory', title: 'In-Memory CLR Load', module: 'clr.dll / ETW 152', fields: [{ key: 'Method', value: 'Deserialize_2' }], explain: 'Hydrates .NET assembly in unbacked MEM_PRIVATE memory with zero EXE on disk.' } },
    ],
    a12: { cap: 'res://apds', stroke: PAL.amber },
    a23: { cap: 'Deserialize', stroke: PAL.crimson },
    a34: { cap: 'RwSection', stroke: PAL.sky },
    a45: { cap: 'KQL + Patch', stroke: PAL.emerald },
    r2Right: { id: 'grimb-dll', label: 'dllhost.exe (7320)\nNtMapViewOfSection\nCobalt Strike TLS C2', stroke: PAL.sky, fill: PAL.skyFill, tip: { kind: 'network', title: 'COM Surrogate Injection', module: '198.51.100.84:443', fields: [{ key: 'Method', value: 'RwSection + Syscalls' }], explain: 'Migrates Beacon into sacrificial dllhost.exe so closing mmc.exe keeps C2 alive.' } },
    r2Mid: { id: 'grimb-det', label: 'Sysmon EID 7 & Patch\nmmc + apds + clr.dll\nMSRC CVE-2024-43572', stroke: PAL.emerald, fill: PAL.emeraldFill, tip: { kind: 'detect', title: 'High-Fidelity Hunt', module: 'Sigma + KQL', fields: [{ key: 'Triad', value: 'apds + jscript + clr' }], explain: 'Correlating apds.dll, jscript.dll, and clr.dll inside mmc.exe exposes GrimResource.' } },
    stickyBox: { id: 'grimb-note', label: 'WHY GRIMRESOURCE EVADED MACROS:\nNo Office macro, no powershell.exe,\nno wscript.exe — everything runs\ninside Microsoft-signed mmc.exe\nuntil RwSection migrates to dllhost.', tip: { kind: 'note', title: 'LOLBin Proxy Evasion', module: 'Elastic Labs 2024', fields: [{ key: 'Proxy', value: 'System32\\mmc.exe' }], explain: 'Signed system binaries hosting legacy MSHTML create high-value evasion surfaces.' } },
  }),

  'step-1': makeOrthogonalBoard({
    sectionKey: 'step-1',
    boardBadge: 'TECH BOARD · STEP #1',
    title: 'Step #1 · Weaponized .msc StringTable Opens Signed mmc.exe (T1218.014)',
    subtitle: 'Double-clicking an archive-delivered .msc file launches signed System32\\mmc.exe.',
    chalkHint: 'Hover any box for .msc XML StringTable abuse, Zone.Identifier, and Sysmon EID 1.',
    header: 'STEP #1 · CRAFTED .MSC CONSOLE LAUNCH IN SIGNED MMC.EXE (T1218.014)',
    footer: 'Detection: Sysmon EID 1 (mmc.exe opening .msc from Downloads/Temp) + Email .msc Attachment Block',
    p: 'grim1',
    r1: [
      { id: 'grim1-zip', label: 'Phishing Archive\nsccm-update.msc\nZone.Identifier = 3', stroke: PAL.amber, fill: PAL.amberFill, tip: { kind: 'process', title: 'Initial Lure', module: 'Downloads Folder', fields: [{ key: 'Format', value: 'MMC XML Console' }], explain: 'Bypasses Office macro restrictions by using the native Windows .msc file association.' } },
      { id: 'grim1-exp', label: 'explorer.exe (4412)\nShellExecuteExW\nLaunches mmc.exe', stroke: PAL.sky, fill: PAL.skyFill, tip: { kind: 'api', title: 'Shell Association', module: 'explorer.exe', fields: [{ key: 'Target', value: 'System32\\mmc.exe' }], explain: 'Windows automatically invokes trusted signed mmc.exe for any .msc file.' } },
      { id: 'grim1-xml', label: 'mmc.exe (PID 6148)\nParses StringTable\nres://apds.dll Link', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'api', title: 'StringTable Injection', module: 'MMC XML DOM', fields: [{ key: 'Link', value: 'res://apds.dll/redirect.html' }], explain: 'Points the embedded snap-in help view at the vulnerable built-in AppHelp DLL.' } },
    ],
    a12: { cap: 'Double-Click', stroke: PAL.amber },
    a23: { cap: 'Parse XML', stroke: PAL.crimson },
    a34: { cap: 'MSHTML View', stroke: PAL.sky },
    a45: { cap: 'Sigma EID 1', stroke: PAL.emerald },
    r2Right: { id: 'grim1-ms', label: 'Embedded MSHTML\nLegacy Browser Pane\nInside Signed Host', stroke: PAL.sky, fill: PAL.skyFill, tip: { kind: 'process', title: 'Trusted Container', module: 'mshtml.dll', fields: [{ key: 'Zone', value: 'Local Computer' }], explain: 'Prepares the privileged DOM context where apds.dll XSS fires in Step #2.' } },
    r2Mid: { id: 'grim1-det', label: 'Sysmon EID 1 + WDAC\nFlag User-Path .msc\nBlock Untrusted .msc', stroke: PAL.emerald, fill: PAL.emeraldFill, tip: { kind: 'detect', title: 'Early Prevention', module: 'Sigma + Email GW', fields: [{ key: 'Rule', value: 'mmc.exe + Downloads' }], explain: 'Non-admin endpoints rarely launch .msc files from Downloads or Temp directories.' } },
    stickyBox: { id: 'grim1-note', label: 'INITIAL ACCESS PIVOT:\nAttackers moved from Office macros\nand OneNote to .msc console files\nbecause mmc.exe is signed, trusted,\nand ships on every Windows host.', tip: { kind: 'note', title: 'T1218.014 Proxy', module: 'MITRE ATT&CK', fields: [{ key: 'Host', value: 'mmc.exe' }], explain: 'Blocking .msc attachments at the mail gateway breaks the chain at Step #1.' } },
  }),

  'step-2': makeOrthogonalBoard({
    sectionKey: 'step-2',
    boardBadge: 'TECH BOARD · STEP #2',
    title: 'Step #2 · apds.dll XSS DOM Redirect Fires JScript Inside mmc.exe (CVE-2024-43572)',
    subtitle: 'Built-in redirect.html reflects #target=javascript:... directly into Local Computer Zone.',
    chalkHint: 'Hover any box for apds.dll redirect.html flaw, jscript.dll load, and Sysmon EID 7.',
    header: 'STEP #2 · APDS.DLL XSS REDIRECT & IN-PROCESS SCRIPT EXECUTION (T1059.005)',
    footer: 'Detection: Sysmon EID 7 (mmc.exe loading apds.dll + jscript.dll / vbscript.dll) + CVE-2024-43572 Patch',
    p: 'grim2',
    r1: [
      { id: 'grim2-uri', label: 'res:// Protocol URI\napds.dll/redirect.html\n#target=javascript:...', stroke: PAL.amber, fill: PAL.amberFill, tip: { kind: 'api', title: 'Crafted Resource URI', module: 'StringTable Ref', fields: [{ key: 'Fragment', value: '#target=javascript:eval(...)' }], explain: 'Embeds Base64-obfuscated script right inside the resource URL fragment.' } },
      { id: 'grim2-dom', label: 'apds.dll (AppHelp)\nUnescaped DOM Sink\nLocal Zone XSS Fire', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'api', title: 'DOM XSS Pivot', module: 'System32\\apds.dll', fields: [{ key: 'Context', value: 'Local Computer Zone' }], explain: 'Legacy HTML resource evaluates the javascript: URI without sanitization.' } },
      { id: 'grim2-js', label: 'jscript.dll + vbscript\nRuns Inside mmc.exe\nNo wscript.exe Child', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'process', title: 'Stealth Script Host', module: 'PID 6148 In-Process', fields: [{ key: 'Benefit', value: 'Zero Child Process' }], explain: 'Avoids process-creation alerts for wscript.exe, cscript.exe, or powershell.exe.' } },
    ],
    a12: { cap: 'Load Resource', stroke: PAL.amber },
    a23: { cap: 'DOM Eval', stroke: PAL.crimson },
    a34: { cap: 'ActiveX', stroke: PAL.sky },
    a45: { cap: 'Sysmon 7', stroke: PAL.emerald },
    r2Right: { id: 'grim2-ax', label: 'ActiveX Bridge\nMemoryStream Created\nPrepares CLR Stage', stroke: PAL.sky, fill: PAL.skyFill, tip: { kind: 'api', title: 'Script-to-.NET Bridge', module: 'jscript.dll', fields: [{ key: 'Next', value: 'DotNetToJScript' }], explain: 'Unlocks .NET deserialization classes straight from the reflected JScript.' } },
    r2Mid: { id: 'grim2-det', label: 'Sysmon EID 7 Triad\nmmc.exe -> apds.dll\n+ jscript/vbscript.dll', stroke: PAL.emerald, fill: PAL.emeraldFill, tip: { kind: 'detect', title: 'ImageLoad Detection', module: 'Sigma Critical', fields: [{ key: 'Signal', value: 'apds.dll + jscript.dll' }], explain: 'Legitimate MMC snap-ins do not load apds.dll alongside JScript/VBScript.' } },
    stickyBox: { id: 'grim2-note', label: 'WHY APDS.DLL MATTERS:\nA signed Microsoft DLL already on\nevery Windows disk supplies the XSS\nprimitive — zero exploit binary needs\nto be dropped before script runs.', tip: { kind: 'note', title: 'Built-In Gadget', module: 'CVE-2024-43572', fields: [{ key: 'Library', value: 'System32\\apds.dll' }], explain: 'Microsoft patched MMC snap-in script handling in October 2024 (CVE-2024-43572).' } },
  }),

  'step-3': makeOrthogonalBoard({
    sectionKey: 'step-3',
    boardBadge: 'TECH BOARD · STEP #3',
    title: 'Step #3 · DotNetToJScript BinaryFormatter Hydrates PASTELOADER in RAM (T1620)',
    subtitle: 'Zero-disk .NET deserialization loading clr.dll and dynamic PASTELOADER inside mmc.exe.',
    chalkHint: 'Hover any box for BinaryFormatter.Deserialize_2, dynamic CLR load, and .NET ETW EID 152.',
    header: 'STEP #3 · DOTNETTOJSCRIPT BINARYFORMATTER & IN-MEMORY CLR LOAD (T1620)',
    footer: 'Detection: Sysmon EID 7 (clr.dll in mmc.exe) + Microsoft-Windows-DotNETRuntime EID 152 Dynamic Load',
    p: 'grim3',
    r1: [
      { id: 'grim3-b64', label: 'Base64 Gadget Stream\nSystem.IO.MemoryStream\nInside JScript Heap', stroke: PAL.amber, fill: PAL.amberFill, tip: { kind: 'memory', title: 'Serialized Gadget', module: 'jscript.dll', fields: [{ key: 'Encoding', value: 'Base64 BinaryFormatter' }], explain: 'Decodes serialized .NET loader bytes directly into an in-memory buffer.' } },
      { id: 'grim3-bf', label: 'BinaryFormatter\nDeserialize_2() Call\nLoads clr.dll + mscorlib', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'api', title: 'DotNetToJScript Engine', module: 'clr.dll', fields: [{ key: 'API', value: 'Deserialize_2' }], explain: 'Instantiates arbitrary .NET assembly types inside an unmanaged native host.' } },
      { id: 'grim3-pl', label: 'PASTELOADER .NET\nUnbacked MEM_PRIVATE\nZero Bytes on Disk', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'memory', title: 'Reflective .NET Stage', module: '0x1E422010000', fields: [{ key: 'Path', value: 'Empty (Dynamic)' }], explain: 'Full C# loader executing in RAM with access to P/Invoke and syscalls.' } },
    ],
    a12: { cap: 'Feed Stream', stroke: PAL.amber },
    a23: { cap: 'Hydrate CLR', stroke: PAL.crimson },
    a34: { cap: 'ETW 152', stroke: PAL.sky },
    a45: { cap: 'YARA + AMSI', stroke: PAL.emerald },
    r2Right: { id: 'grim3-etw', label: '.NET Runtime ETW\nEvent ID 152 Fired\nDynamic Assembly Flag', stroke: PAL.sky, fill: PAL.skyFill, tip: { kind: 'detect', title: 'CLR Telemetry', module: 'DotNETRuntime', fields: [{ key: 'Event', value: 'EID 152 AssemblyLoad' }], explain: 'Exposes in-memory .NET assemblies loaded without a backing disk file.' } },
    r2Mid: { id: 'grim3-det', label: 'AMSI .NET + YARA\nInspect Deserialize_2\nFlag clr.dll in mmc', stroke: PAL.emerald, fill: PAL.emeraldFill, tip: { kind: 'detect', title: 'Fileless Inspection', module: 'AMSI + YARA', fields: [{ key: 'Rule', value: 'apds + BinaryFormatter' }], explain: 'AMSI in .NET 4.8+ inspects Assembly.Load buffers even when zero files hit disk.' } },
    stickyBox: { id: 'grim3-note', label: 'FILELESS BRIDGE:\nDotNetToJScript turns restricted\nMSHTML script into full .NET P/Invoke\ncapability inside mmc.exe without\never writing PASTELOADER to disk.', tip: { kind: 'note', title: 'MDSec Technique', module: 'MITRE T1620', fields: [{ key: 'Bridge', value: 'JScript -> CLR' }], explain: 'Monitor .NET ETW EID 152 and unexpected clr.dll loads in native LOLBins.' } },
  }),

  'step-4': makeOrthogonalBoard({
    sectionKey: 'step-4',
    boardBadge: 'TECH BOARD · STEP #4',
    title: 'Step #4 · RwSection Cobalt Strike Injection Into dllhost.exe & KQL / MSRC Defense',
    subtitle: 'Migrating Beacon to COM surrogate dllhost.exe while KQL & CVE-2024-43572 neutralize the chain.',
    chalkHint: 'Hover any box for NtMapViewOfSection RwSection mapping, Sysmon EID 10, and KQL hunt.',
    header: 'STEP #4 · RWSECTION INJECTION INTO DLLHOST.EXE & BEHAVIORAL CONTAINMENT (T1055.002)',
    footer: 'Defense: KQL (mmc.exe + apds.dll + clr.dll) + Sysmon EID 10 (mmc -> dllhost) + MSRC CVE-2024-43572 Patch',
    p: 'grim4',
    r1: [
      { id: 'grim4-sp', label: 'PASTELOADER (mmc)\nSpawns dllhost.exe\nPID 7320 Surrogate', stroke: PAL.amber, fill: PAL.amberFill, tip: { kind: 'process', title: 'Sacrificial Host', module: 'dllhost.exe PID 7320', fields: [{ key: 'Parent', value: 'mmc.exe (6148)' }], explain: 'Migrates implant out of mmc.exe so closing the console window preserves C2.' } },
      { id: 'grim4-rw', label: 'Shared RwSection\nNtCreateSection +\nNtMapViewOfSection', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'memory', title: 'Section Injection', module: '0x21908400000', fields: [{ key: 'Access', value: '0x1FFFFF (EID 10)' }], explain: 'Maps Cobalt Strike shellcode across processes without classic WriteProcessMemory.' } },
      { id: 'grim4-c2', label: 'Cobalt Strike Beacon\nTLS 1.3 HTTPS Egress\n198.51.100.84:443', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'network', title: 'Post-Exploitation C2', module: 'dllhost.exe', fields: [{ key: 'C2', value: '198.51.100.84:443' }], explain: 'Establishes encrypted command channel from trusted COM surrogate process.' } },
    ],
    a12: { cap: 'Map View', stroke: PAL.crimson },
    a23: { cap: 'Wake Beacon', stroke: PAL.crimson },
    a34: { cap: 'EID 7 + 10', stroke: PAL.sky },
    a45: { cap: 'Patch + WDAC', stroke: PAL.emerald },
    r2Right: { id: 'grim4-kql', label: 'SOC KQL Correlation\nmmc + apds + clr.dll\n+ EID 10 -> dllhost', stroke: PAL.sky, fill: PAL.skyFill, tip: { kind: 'detect', title: 'Multi-Signal Hunt', module: 'Microsoft Defender / SIEM', fields: [{ key: 'Signals', value: 'EID 1 + 7 + 10 + 152' }], explain: 'Joining the library triad with cross-process dllhost access yields near-zero FP.' } },
    r2Mid: { id: 'grim4-fix', label: 'MSRC CVE-2024-43572\nPatch MMC + Block .msc\nEnforce ASR / WDAC', stroke: PAL.emerald, fill: PAL.emeraldFill, tip: { kind: 'detect', title: 'Permanent Remediation', module: 'MSRC Oct 2024', fields: [{ key: 'Fix', value: 'CVE-2024-43572' }], explain: 'Closes untrusted .msc snap-in script redirection and blocks non-admin .msc files.' } },
    stickyBox: { id: 'grim4-note', label: 'DEFENDER TAKEAWAY:\nEven when Cobalt Strike hides in\ndllhost.exe via RwSection, the\nmmc.exe -> apds.dll + jscript + clr\nload triad is a 100% deterministic\nhigh-fidelity hunting anchor.', tip: { kind: 'note', title: 'Deterministic Hunt', module: 'Elastic Security Labs', fields: [{ key: 'Anchor', value: 'Sysmon EID 7 Triad' }], explain: 'Detecting the loader triad stops GrimResource regardless of final C2 implant.' } },
  }),

  'memory-forensics': makeOrthogonalBoard({
    sectionKey: 'memory-forensics',
    boardBadge: 'TECH BOARD · CLR & RWSECTION MEMORY DIFF',
    title: 'Memory Forensics · Clean mmc.exe vs. Dynamic CLR (PASTELOADER) & RwSection dllhost.exe',
    subtitle: 'Three-way RAM comparison exposing unbacked .NET assembly and cross-process Cobalt Strike section.',
    chalkHint: 'Hover any box for clean SEC_IMAGE baseline, unbacked PASTELOADER CLR RAM, and dllhost RwSection.',
    header: 'MEMORY FORENSICS · CLEAN MMC BASELINE VS. FILELESS CLR & DLLHOST RWSECTION',
    footer: 'Forensic Proof: Dynamic .NET ETW 152 (0x1E422010000) + Unbacked RwSection in dllhost.exe (0x21908400000)',
    p: 'grimm',
    r1: [
      { id: 'grimm-cln', label: '1 · Clean mmc.exe\nSigned SEC_IMAGE Only\nNo apds / jscript / clr', stroke: PAL.emerald, fill: PAL.emeraldFill, tip: { kind: 'memory', title: 'Clean Signed Baseline', module: '0x7FF7A4100000', fields: [{ key: 'Backing', value: 'Disk SEC_IMAGE R-X' }], explain: 'Standard administrative console loads signed snap-ins with zero dynamic CLR.' } },
      { id: 'grimm-clr', label: '2 · Compromised mmc\nUnbacked MEM_PRIVATE\nPASTELOADER (256 KB)', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'memory', title: 'Fileless .NET Assembly', module: '0x1E422010000 RWX', fields: [{ key: 'ETW', value: 'EID 152 Empty Path' }], explain: 'Hydrated in RAM via BinaryFormatter.Deserialize_2 with no executable file on disk.' } },
      { id: 'grimm-sec', label: '3 · dllhost.exe (7320)\nShared RwSection Map\nCobalt Strike (312 KB)', stroke: PAL.amber, fill: PAL.amberFill, tip: { kind: 'memory', title: 'Injected Section View', module: '0x21908400000 RWX', fields: [{ key: 'CallTrace', value: 'clr.dll -> UNKNOWN' }], explain: 'Mapped from mmc.exe into COM surrogate carrying shellcode entry FC 48 83 E4.' } },
    ],
    a12: { cap: 'CLR Diff', stroke: PAL.crimson },
    a23: { cap: 'Map Section', stroke: PAL.amber },
    a34: { cap: 'PE-Sieve', stroke: PAL.sky },
    a45: { cap: '3 Proofs Hit', stroke: PAL.emerald },
    r2Right: { id: 'grimm-sc', label: 'PE-Sieve & Moneta\nScans PID 6148 + 7320\nFlags Unbacked RX/RWX', stroke: PAL.sky, fill: PAL.skyFill, tip: { kind: 'detect', title: 'Memory Scanner', module: 'Moneta / PE-Sieve', fields: [{ key: 'Hit', value: '2 Unbacked Implants' }], explain: 'Immediately isolates unbacked CLR assembly in mmc.exe and RwSection in dllhost.' } },
    r2Mid: { id: 'grimm-vr', label: 'Forensic Verdict\nDump & Isolate Host\nPatch CVE-2024-43572', stroke: PAL.emerald, fill: PAL.emeraldFill, tip: { kind: 'detect', title: 'Containment Playbook', module: 'DFIR Response', fields: [{ key: 'Action', value: 'Kill 6148/7320 + Patch' }], explain: 'Acquire memory dumps for Beacon config extraction, terminate both PIDs, and patch.' } },
    stickyBox: { id: 'grimm-note', label: 'TRIPLE MEMORY SMOKING GUN:\n1) apds.dll + jscript.dll + clr.dll\n   inside signed mmc.exe (PID 6148)\n2) Unbacked dynamic PASTELOADER\n3) Mapped RwSection Cobalt Strike\n   inside dllhost.exe (PID 7320).', tip: { kind: 'note', title: 'Irrefutable Memory Proof', module: 'GrimResource DFIR', fields: [{ key: 'Artifacts', value: 'ETW 152 + EID 7 + RwSection' }], explain: 'Combining module-load triage with memory scanning exposes fileless chains fast.' } },
  }),
};
