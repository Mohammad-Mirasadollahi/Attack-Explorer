import type { Section3DDescriptor, Section3DKey } from './section-3d-registry';

/**
 * Bespoke 3D stage descriptors for #006 Elastic GrimResource
 * (`elastic-grimresource-msc`).
 * All Story copy (`storyCue`, `callout.title`, `storyMapping.storyTerm`, `phase.storyExcerpt`)
 * uses strictly plain physical nouns with zero technical jargon.
 */
export const GRIMRESOURCE_SECTION_SCENES: Partial<
  Record<Section3DKey, Section3DDescriptor>
> = {
  briefing: {
    scenarioId: 'elastic-grimresource-msc',
    sectionKey: 'briefing',
    sceneKind: 'grim-switchboard-briefing',
    stageBadge: '3D STORY · FULL 5-ACT FILM',
    mitreId: 'T1218.014 / T1059.005 / T1620 / T1055.002',
    title: 'Management Switchboard Hall — Cracked Prism, Folding Press & Courier Booth',
    storyCue:
      'Inside an executive operations hall, a gilded administrative ledger opens on the official brass management switchboard desk, bounces an amber light beam through a cracked help-glass prism into a hidden brass script chute, spins a clockwork folding press that assembles a glowing crimson engine in thin air, slips a twin storage locker into a sealed courier booth next door, and triggers the brass watchtower lens.',
    technicalCue:
      'Crafted sccm-update.msc launches signed mmc.exe (PID 6148), abuses the apds.dll redirect.html XSS flaw (CVE-2024-43572) to run jscript.dll in-process, deserializes PASTELOADER via DotNetToJScript BinaryFormatter in RAM, and injects Cobalt Strike into dllhost.exe (PID 7320) via RwSection.',
    storyMappings: [
      {
        storyTerm: 'Gilded Administrative Filing Ledger',
        technicalTerm: 'Weaponized .msc XML Console File (sccm-update.msc)',
        tone: 'amber',
      },
      {
        storyTerm: 'Official Brass Management Switchboard Desk',
        technicalTerm: 'Microsoft-Signed C:\\Windows\\System32\\mmc.exe (PID 6148)',
        tone: 'sky',
      },
      {
        storyTerm: 'Cracked Help-Glass Prism & Brass Script Chute',
        technicalTerm: 'apds.dll redirect.html DOM XSS -> jscript.dll / vbscript.dll',
        tone: 'rose',
      },
      {
        storyTerm: 'Clockwork Folding Press & Airborne Crimson Engine',
        technicalTerm: 'DotNetToJScript BinaryFormatter -> PASTELOADER (.NET CLR in RAM)',
        tone: 'rose',
      },
      {
        storyTerm: 'Sealed Courier Booth & Twin Storage Locker',
        technicalTerm: 'Sacrificial dllhost.exe (PID 7320) via NtMapViewOfSection (RwSection)',
        tone: 'sky',
      },
      {
        storyTerm: 'Brass Watchtower Inspection Lens',
        technicalTerm: 'Sysmon EID 7 Triad (apds + jscript + clr) & MSRC CVE-2024-43572 Patch',
        tone: 'emerald',
      },
    ],
    accentHex: '#f59e0b',
    secondaryHex: '#f43f5e',
    durationSec: 45,
    callouts: [
      {
        id: 'help-prism',
        tag: 'REFLECTED SCRIPT PIVOT',
        title: 'Cracked Help-Glass Prism',
        subtitle: 'apds.dll redirect.html -> jscript.dll',
        tone: 'rose',
      },
      {
        id: 'courier-booth',
        tag: 'INJECTED SURROGATE',
        title: 'Sealed Courier Booth',
        subtitle: 'dllhost.exe (PID 7320) · RwSection Beacon',
        tone: 'sky',
      },
    ],
    phases: [
      {
        id: 1,
        shortLabel: '1. Gilded Ledger',
        stageTag: 'ACT 1 · LAUNCH',
        title: 'Gilded Filing Ledger Opens on the Official Switchboard Desk',
        storyExcerpt:
          'A polished administrative folder opens smoothly on the official brass desk because guards trust the building’s own ledger seal.',
        technicalParallel:
          'Explorer opens Downloads\\sccm-update.msc inside Microsoft-signed System32\\mmc.exe (PID 6148) with a crafted StringTable URL.',
        accentHex: '#f59e0b',
        startSec: 0,
        endSec: 9,
      },
      {
        id: 2,
        shortLabel: '2. Cracked Prism',
        stageTag: 'ACT 2 · REDIRECT',
        title: 'Cracked Help-Glass Prism Bends Amber Light Down the Brass Script Chute',
        storyExcerpt:
          'An amber beam from the index card hits a flawed glass prism on the frame and deflects straight into a hidden brass script chute.',
        technicalParallel:
          'res://apds.dll/redirect.html#target=javascript:... fires DOM XSS inside MSHTML Local Zone, loading jscript.dll and vbscript.dll.',
        accentHex: '#f43f5e',
        startSec: 9,
        endSec: 18,
      },
      {
        id: 3,
        shortLabel: '3. Folding Press',
        stageTag: 'ACT 3 · DESERIALIZE',
        title: 'Clockwork Folding Press Builds a Crimson Engine in Thin Air',
        storyExcerpt:
          'Encoded paper strips race through spinning brass rollers, unfolding a complete glowing crimson engine hovering midair with zero scraps on the table.',
        technicalParallel:
          'DotNetToJScript invokes BinaryFormatter.Deserialize_2, loading clr.dll and hydrating PASTELOADER directly in unbacked mmc.exe memory.',
        accentHex: '#a855f7',
        startSec: 18,
        endSec: 27,
      },
      {
        id: 4,
        shortLabel: '4. Courier Booth',
        stageTag: 'ACT 4 · INJECT',
        title: 'Covert Twin Locker Slides Into the Sealed Courier Booth Next Door',
        storyExcerpt:
          'Before the desk ledger closes, the airborne engine slides a glowing crimson twin locker into the trusted courier booth and lights its roof radio mast.',
        technicalParallel:
          'PASTELOADER spawns sacrificial dllhost.exe (PID 7320), maps Cobalt Strike Beacon via RwSection, and opens TLS 1.3 C2 to 198.51.100.84:443.',
        accentHex: '#38bdf8',
        startSec: 27,
        endSec: 36,
      },
      {
        id: 5,
        shortLabel: '5. Watchtower Lock',
        stageTag: 'ACT 5 · HUNT & PATCH',
        title: 'Brass Watchtower Lens Catches the Impossible Switchboard Triad',
        storyExcerpt:
          'The watchtower optical turret sweeps across the hall and locks onto the unmistakable combination of prism light, script chute, and airborne gears.',
        technicalParallel:
          'KQL correlates Sysmon EID 7 (apds.dll + jscript.dll + clr.dll in mmc.exe) and EID 10 into dllhost.exe while MSRC CVE-2024-43572 seals the flaw.',
        accentHex: '#10b981',
        startSec: 36,
        endSec: 45,
      },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.45, 5.25, 16.0], target: [0.35, 2.15, 0.2] },
      { id: 'VIEW_A', label: 'Desk & Prism', position: [-3.8, 4.4, 9.6], target: [-3.9, 2.0, 0.6] },
      { id: 'VIEW_B', label: 'Folding Press', position: [0.9, 4.2, 8.6], target: [0.85, 2.4, 0.3] },
      { id: 'VIEW_C', label: 'Courier Booth', position: [5.4, 4.4, 9.4], target: [4.45, 2.2, 0.45] },
    ],
  },

  'step-1': {
    scenarioId: 'elastic-grimresource-msc',
    sectionKey: 'step-1',
    sceneKind: 'grim-step1-msc',
    stageBadge: 'STEP #1 · GILDED LEDGER ON TRUSTED DESK',
    mitreId: 'T1218.014',
    title: 'Weaponized Filing Ledger Opens Inside the Official Switchboard Desk',
    storyCue:
      'A gilded administrative folder slides from the mailroom tray straight onto the official brass switchboard desk. Because security guards wave through the building’s own folder crest, the hinged cover flips open and raises a glowing amber index card wired to an old prism mirror.',
    technicalCue:
      'User opens Downloads\\sccm-update.msc; explorer.exe spawns Microsoft-signed System32\\mmc.exe (PID 6148) which parses the crafted XML StringTable pointing MSHTML to res://apds.dll/redirect.html.',
    storyMappings: [
      {
        storyTerm: 'Mailroom Inbox Tray',
        technicalTerm: 'User Downloads Folder With Zone.Identifier = 3 (Sysmon EID 15)',
        tone: 'amber',
      },
      {
        storyTerm: 'Gilded Administrative Filing Folder',
        technicalTerm: 'Weaponized XML Console File (sccm-update.msc)',
        tone: 'amber',
      },
      {
        storyTerm: 'Official Brass Management Desk',
        technicalTerm: 'Signed System32\\mmc.exe (PID 6148 · MITRE T1218.014)',
        tone: 'sky',
      },
      {
        storyTerm: 'Glowing Amber Index Card',
        technicalTerm: 'Crafted StringTable Entry Pointing to res://apds.dll/redirect.html',
        tone: 'rose',
      },
    ],
    accentHex: '#f59e0b',
    secondaryHex: '#38bdf8',
    durationSec: 24,
    callouts: [
      {
        id: 'trusted-desk',
        tag: 'TRUSTED SIGNED HOST',
        title: 'Official Management Desk',
        subtitle: 'System32\\mmc.exe · PID 6148',
        tone: 'sky',
      },
      {
        id: 'mailroom-folder',
        tag: 'INITIAL ACCESS LURE',
        title: 'Gilded Filing Folder',
        subtitle: 'Downloads\\sccm-update.msc (StringTable)',
        tone: 'amber',
      },
    ],
    phases: [
      {
        id: 1,
        shortLabel: '1. Folder Arrives',
        stageTag: 'STEP 01 · DELIVERY',
        title: 'Gilded Filing Folder Glides From Mailroom Tray to Brass Desk',
        storyExcerpt:
          'Delivered inside an ordinary mailroom bundle, the gilded administrative ledger slides cleanly onto the official switchboard desk.',
        technicalParallel:
          'ShellExecuteExW launches C:\\Windows\\System32\\mmc.exe with Downloads\\sccm-update.msc (Sysmon Event ID 1).',
        accentHex: '#f59e0b',
        startSec: 0,
        endSec: 8,
      },
      {
        id: 2,
        shortLabel: '2. Cover Opens',
        stageTag: 'STEP 01 · PARSE',
        title: 'Ledger Cover Flips Open Without Tripping Office Guards',
        storyExcerpt:
          'Because the folder carries the building’s legitimate console crest, the cover flips wide open without waking front-door document alarms.',
        technicalParallel:
          'Signed mmc.exe bypasses Office macro controls and begins parsing the embedded XML console definition.',
        accentHex: '#38bdf8',
        startSec: 8,
        endSec: 16,
      },
      {
        id: 3,
        shortLabel: '3. Rigged Index',
        stageTag: 'STEP 01 · STRINGTABLE',
        title: 'Glowing Amber Index Card Targets the Help-Glass Prism',
        storyExcerpt:
          'Inside the open folder, a rigged amber index card rises upward and prepares to shine its beam toward the desk’s built-in glass prism.',
        technicalParallel:
          'StringTable entry directs the embedded MSHTML browser frame to res://C:\\Windows\\System32\\apds.dll/redirect.html#target=javascript:...',
        accentHex: '#f43f5e',
        startSec: 16,
        endSec: 24,
      },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.1, 4.75, 15.2], target: [-0.2, 2.0, 0.25] },
      { id: 'VIEW_A', label: 'Mailroom Tray', position: [-5.6, 3.8, 8.2], target: [-3.9, 1.5, 0.55] },
      { id: 'VIEW_B', label: 'Brass Desk', position: [2.4, 3.9, 8.2], target: [1.65, 2.1, 0.35] },
      { id: 'VIEW_C', label: 'Telemetry Wall', position: [0.5, 4.5, 8.8], target: [0.45, 3.6, -2.8] },
    ],
  },

  'step-2': {
    scenarioId: 'elastic-grimresource-msc',
    sectionKey: 'step-2',
    sceneKind: 'grim-step2-prism',
    stageBadge: 'STEP #2 · CRACKED PRISM SCRIPT PIVOT',
    mitreId: 'T1059.005',
    title: 'Cracked Help-Glass Prism Reflects Amber Light Into the Brass Script Chute',
    storyCue:
      'An amber beam fired from the management desk hits a flawed triangular help-glass prism mounted at center stage. Instead of stopping at a static manual page, the cracked glass bends the beam crimson straight down a hidden brass script chute inside the same room.',
    technicalCue:
      'MSHTML inside mmc.exe loads C:\\Windows\\System32\\apds.dll; redirect.html reflects #target=javascript:... in Local Computer Zone, loading jscript.dll and vbscript.dll (Sysmon EID 7) with zero child script host.',
    storyMappings: [
      {
        storyTerm: 'Amber Index Beam From Desk',
        technicalTerm: 'res://apds.dll/redirect.html#target=javascript: URI Fragment',
        tone: 'amber',
      },
      {
        storyTerm: 'Cracked Triangular Help-Glass Prism',
        technicalTerm: 'Built-In System32\\apds.dll Unsanitized DOM Redirect (CVE-2024-43572)',
        tone: 'rose',
      },
      {
        storyTerm: 'Hidden Brass Script Chute & Reel',
        technicalTerm: 'In-Process jscript.dll & vbscript.dll Execution Inside mmc.exe',
        tone: 'rose',
      },
      {
        storyTerm: 'No Outside Courier Spawned',
        technicalTerm: 'Avoids powershell.exe, cmd.exe, and wscript.exe ProcessCreate Alerts',
        tone: 'emerald',
      },
    ],
    accentHex: '#f43f5e',
    secondaryHex: '#f59e0b',
    durationSec: 24,
    callouts: [
      {
        id: 'cracked-prism',
        tag: 'BUILTIN FLAW · CVE-2024-43572',
        title: 'Cracked Help-Glass Prism',
        subtitle: 'System32\\apds.dll · redirect.html XSS',
        tone: 'rose',
      },
      {
        id: 'script-chute',
        tag: 'IN-PROCESS SCRIPT',
        title: 'Brass Script Chute',
        subtitle: 'jscript.dll + vbscript.dll Inside mmc.exe',
        tone: 'amber',
      },
    ],
    phases: [
      {
        id: 1,
        shortLabel: '1. Amber Beam',
        stageTag: 'STEP 02 · RESOURCE URI',
        title: 'Amber Beam Strikes the Built-In Help-Glass Prism',
        storyExcerpt:
          'The open desk shoots a focused amber index beam straight into the rotating glass prism mounted at the center of the hall.',
        technicalParallel:
          'mmc.exe MSHTML frame resolves res://C:\\Windows\\System32\\apds.dll/redirect.html and passes the attacker #target= fragment.',
        accentHex: '#f59e0b',
        startSec: 0,
        endSec: 8,
      },
      {
        id: 2,
        shortLabel: '2. Prism Deflect',
        stageTag: 'STEP 02 · DOM XSS',
        title: 'Cracked Glass Bends the Beam Into a Crimson Trigger Ray',
        storyExcerpt:
          'A flaw in the old glass prism fails to block the hidden signal, bending the beam into a hot crimson laser aimed at the brass chute.',
        technicalParallel:
          'apds.dll redirect.html writes the unsanitized javascript: URI into the Local Computer Zone DOM without user prompts.',
        accentHex: '#f43f5e',
        startSec: 8,
        endSec: 16,
      },
      {
        id: 3,
        shortLabel: '3. Script Spins',
        stageTag: 'STEP 02 · EID 7 TRIAD',
        title: 'Brass Script Reel Spins Inside the Trusted Hall',
        storyExcerpt:
          'The hidden brass script reel spins rapidly inside the management room itself, executing instructions without calling any outside runner.',
        technicalParallel:
          'Sysmon EID 7 records apds.dll + mshtml.dll + jscript.dll + vbscript.dll loading directly inside signed mmc.exe (PID 6148).',
        accentHex: '#a855f7',
        startSec: 16,
        endSec: 24,
      },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.0, 4.85, 15.4], target: [0.0, 2.1, 0.35] },
      { id: 'VIEW_A', label: 'Glass Prism', position: [0.1, 3.4, 7.6], target: [0.05, 2.35, 0.35] },
      { id: 'VIEW_B', label: 'Script Chute', position: [5.4, 3.6, 7.8], target: [4.0, 1.85, 0.45] },
      { id: 'VIEW_C', label: 'Telemetry Wall', position: [0.45, 4.5, 8.6], target: [0.45, 3.8, -2.8] },
    ],
  },

  'step-3': {
    scenarioId: 'elastic-grimresource-msc',
    sectionKey: 'step-3',
    sceneKind: 'grim-step3-press',
    stageBadge: 'STEP #3 · CLOCKWORK FOLDING PRESS IN MIDAIR',
    mitreId: 'T1620',
    title: 'Clockwork Folding Press Unfolds an Airborne Engine With Zero Disk Scraps',
    storyCue:
      'Encoded paper strips unwind from the left spool and race between twin spinning rollers on the brass folding press. High above the rollers, a complete faceted crimson engine assembles in midair while the glass-domed inspection bench on the right stays spotless and empty.',
    technicalCue:
      'Reflected JScript feeds a Base64 MemoryStream into DotNetToJScript BinaryFormatter.Deserialize_2, loading clr.dll and hydrating PASTELOADER (.NET assembly) straight into unbacked mmc.exe RAM (ETW EID 152).',
    storyMappings: [
      {
        storyTerm: 'Encoded Paper Strip Spool',
        technicalTerm: 'Base64 Serialized Gadget Buffer in System.IO.MemoryStream',
        tone: 'amber',
      },
      {
        storyTerm: 'Spinning Brass Folding Press Rollers',
        technicalTerm: 'DotNetToJScript BinaryFormatter.Deserialize_2 Engine',
        tone: 'rose',
      },
      {
        storyTerm: 'Airborne Faceted Crimson Engine',
        technicalTerm: 'PASTELOADER .NET Assembly in Unbacked MEM_PRIVATE RAM (256 KB)',
        tone: 'rose',
      },
      {
        storyTerm: 'Empty Glass-Domed Workbench',
        technicalTerm: 'Zero Executable Written to Disk (.NET ETW EID 152 Empty File Path)',
        tone: 'emerald',
      },
    ],
    accentHex: '#a855f7',
    secondaryHex: '#f43f5e',
    durationSec: 24,
    callouts: [
      {
        id: 'airborne-engine',
        tag: 'ZERO-DISK EXECUTION',
        title: 'Airborne Crimson Engine',
        subtitle: 'PASTELOADER CLR · 0x1E422010000',
        tone: 'rose',
      },
      {
        id: 'empty-bench',
        tag: 'NO FILE ON DISK',
        title: 'Empty Glass Bench',
        subtitle: 'ETW EID 152 · Dynamic Assembly Load',
        tone: 'emerald',
      },
    ],
    phases: [
      {
        id: 1,
        shortLabel: '1. Feed Strips',
        stageTag: 'STEP 03 · STREAM',
        title: 'Encoded Paper Ribbon Feeds Into the Brass Press Rollers',
        storyExcerpt:
          'A glowing amber strip unwinds from the left spool and feeds rapidly between the press’s synchronized steel and bronze rollers.',
        technicalParallel:
          'JScript decodes the Base64 DotNetToJScript payload into a System.IO.MemoryStream inside the mmc.exe heap.',
        accentHex: '#f59e0b',
        startSec: 0,
        endSec: 8,
      },
      {
        id: 2,
        shortLabel: '2. Build Core',
        stageTag: 'STEP 03 · DESERIALIZE',
        title: 'Crimson Engine Assembles Midair Inside Spinning Halo Rings',
        storyExcerpt:
          'Out of the rollers rises a spinning crimson mechanical core surrounded by golden and blue rings—fully built without touching the floor.',
        technicalParallel:
          'BinaryFormatter.Deserialize_2 loads clr.dll and mscorlib, hydrating PASTELOADER directly into private mmc.exe RAM.',
        accentHex: '#f43f5e',
        startSec: 8,
        endSec: 16,
      },
      {
        id: 3,
        shortLabel: '3. Zero Scraps',
        stageTag: 'STEP 03 · ETW 152',
        title: 'Inspection Bench Stays Empty While Memory Telemetry Fires',
        storyExcerpt:
          'Even though the glass-domed workbench on the right holds zero stray metal parts, overhead telemetry logs the sudden airborne machine.',
        technicalParallel:
          'Microsoft-Windows-DotNETRuntime EID 152 + Sysmon EID 7 (clr.dll in mmc.exe) catch the dynamic fileless assembly load.',
        accentHex: '#a855f7',
        startSec: 16,
        endSec: 24,
      },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.0, 4.85, 15.6], target: [0.0, 2.15, 0.4] },
      { id: 'VIEW_A', label: 'Paper Spool', position: [-5.4, 3.6, 7.8], target: [-4.05, 1.65, 0.45] },
      { id: 'VIEW_B', label: 'Airborne Core', position: [0.2, 4.1, 7.2], target: [0.05, 2.95, 0.45] },
      { id: 'VIEW_C', label: 'Empty Bench', position: [5.4, 3.5, 7.8], target: [4.05, 1.6, 0.45] },
    ],
  },

  'step-4': {
    scenarioId: 'elastic-grimresource-msc',
    sectionKey: 'step-4',
    sceneKind: 'grim-step4-booth',
    stageBadge: 'STEP #4 · COURIER BOOTH INJECTION & WATCHTOWER HUNT',
    mitreId: 'T1055.002',
    title: 'Sliding a Twin Locker Into the Sealed Courier Booth Under Watchtower Eyes',
    storyCue:
      'A glowing crimson crate glides across an overhead bridge from the folding press straight into a sealed courier booth, turning its internal twin locker hot crimson and lighting the roof radio mast—until the brass watchtower lens locks an emerald beam directly onto the booth.',
    technicalCue:
      'PASTELOADER spawns sacrificial dllhost.exe (PID 7320), maps Cobalt Strike Beacon via NtMapViewOfSection (RwSection), and opens TLS 1.3 C2 while KQL (apds+jscript+clr in mmc.exe) and MSRC CVE-2024-43572 neutralize the chain.',
    storyMappings: [
      {
        storyTerm: 'Overhead Transfer Rail & Crimson Crate',
        technicalTerm: 'NtCreateSection / NtMapViewOfSection (Shared RwSection 312 KB)',
        tone: 'rose',
      },
      {
        storyTerm: 'Sealed Courier Booth & Twin Locker',
        technicalTerm: 'Sacrificial COM Surrogate dllhost.exe (PID 7320 · Sysmon EID 10)',
        tone: 'sky',
      },
      {
        storyTerm: 'Pulsing Roof Radio Antenna Mast',
        technicalTerm: 'Cobalt Strike Beacon TLS 1.3 HTTPS C2 (198.51.100.84:443)',
        tone: 'rose',
      },
      {
        storyTerm: 'Brass Watchtower Optical Lens',
        technicalTerm: 'KQL Library Triad Hunt + Microsoft CVE-2024-43572 Patch & WDAC',
        tone: 'emerald',
      },
    ],
    accentHex: '#10b981',
    secondaryHex: '#f43f5e',
    durationSec: 24,
    callouts: [
      {
        id: 'injected-booth',
        tag: 'RWSECTION SURROGATE',
        title: 'Sealed Courier Booth',
        subtitle: 'dllhost.exe (PID 7320) · Beacon Active',
        tone: 'rose',
      },
      {
        id: 'watchtower-lens',
        tag: 'KQL & MSRC FIX',
        title: 'Brass Watchtower Lens',
        subtitle: 'Sysmon EID 7/10 + CVE-2024-43572 Patch',
        tone: 'emerald',
      },
    ],
    phases: [
      {
        id: 1,
        shortLabel: '1. Slide Crate',
        stageTag: 'STEP 04 · MAP VIEW',
        title: 'Crimson Payload Crate Glides Across the Bridge Into the Courier Booth',
        storyExcerpt:
          'Before the management ledger closes, a crimson crate glides smoothly across the overhead transfer rail into the courier booth next door.',
        technicalParallel:
          'mmc.exe spawns dllhost.exe (PID 7320) and maps Cobalt Strike shellcode via shared RwSection (Sysmon Event ID 10 0x1FFFFF).',
        accentHex: '#f43f5e',
        startSec: 0,
        endSec: 8,
      },
      {
        id: 2,
        shortLabel: '2. Radio Beacon',
        stageTag: 'STEP 04 · EGRESS C2',
        title: 'Courier Booth Locker Ignites & Roof Radio Mast Begins Beaconing',
        storyExcerpt:
          'Inside the frosted-glass booth, the twin locker flashes crimson and the rooftop radio mast starts pulsing secret signals outward.',
        technicalParallel:
          'Injected dllhost.exe runs Cobalt Strike Beacon with indirect syscalls and opens TLS 1.3 HTTPS C2 to 198.51.100.84:443.',
        accentHex: '#f59e0b',
        startSec: 8,
        endSec: 16,
      },
      {
        id: 3,
        shortLabel: '3. Watchtower Hit',
        stageTag: 'STEP 04 · CONTAIN',
        title: 'Watchtower Lens Locks Emerald Inspection Beam Onto the Chain',
        storyExcerpt:
          'The brass watchtower turret sweeps across the hall and locks a bright emerald beam onto the booth, sealing the cracked prism for good.',
        technicalParallel:
          'KQL flags mmc.exe loading apds.dll + jscript.dll + clr.dll + dllhost access; MSRC CVE-2024-43572 patch closes the vector.',
        accentHex: '#10b981',
        startSec: 16,
        endSec: 24,
      },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.0, 4.95, 15.8], target: [0.05, 2.2, 0.35] },
      { id: 'VIEW_A', label: 'Transfer Rail', position: [-2.4, 3.8, 8.0], target: [-1.95, 2.2, 0.38] },
      { id: 'VIEW_B', label: 'Courier Booth', position: [0.2, 3.8, 7.6], target: [0.15, 2.35, 0.35] },
      { id: 'VIEW_C', label: 'Watchtower', position: [5.5, 3.8, 7.6], target: [3.8, 2.35, 0.6] },
    ],
  },

  'memory-forensics': {
    scenarioId: 'elastic-grimresource-msc',
    sectionKey: 'memory-forensics',
    sceneKind: 'grim-memory-clrdiff',
    stageBadge: 'MEMORY FORENSICS · THREE-CHAMBER COMPARISON',
    mitreId: 'T1620 / T1055.002',
    title: 'Clean Sealed Desk Chamber vs. Airborne Crimson Core & Twin Courier Locker',
    storyCue:
      'Place three glass display chambers side by side beneath an overhead brass scanner carriage. On the left sits the spotless sealed factory desk block; in the center hovers the unlisted crimson engine built inside thin air; and on the right glows the shared twin locker hidden inside the courier booth.',
    technicalCue:
      'PE-Sieve, Moneta, and .NET ETW EID 152 compare clean signed mmc.exe SEC_IMAGE (R-X) against unbacked MEM_PRIVATE PASTELOADER (0x1E422010000) and shared RwSection Cobalt Strike in dllhost.exe (0x21908400000).',
    storyMappings: [
      {
        storyTerm: 'Spotless Emerald Factory Block (Left)',
        technicalTerm: 'Clean Signed mmc.exe SEC_IMAGE Only (No apds / jscript / clr)',
        tone: 'emerald',
      },
      {
        storyTerm: 'Hovering Unlisted Crimson Core (Center)',
        technicalTerm: 'Unbacked Dynamic CLR Assembly PASTELOADER @ 0x1E422010000 (256 KB)',
        tone: 'rose',
      },
      {
        storyTerm: 'Glowing Amber Twin Locker (Right)',
        technicalTerm: 'Shared RwSection Cobalt Strike Shellcode in dllhost.exe @ 0x21908400000',
        tone: 'amber',
      },
      {
        storyTerm: 'Sweeping Overhead Brass Laser Carriage',
        technicalTerm: 'PE-Sieve / Moneta Memory Walk + .NET ETW EID 152 & Sysmon EID 7',
        tone: 'sky',
      },
    ],
    accentHex: '#a855f7',
    secondaryHex: '#f43f5e',
    durationSec: 24,
    callouts: [
      {
        id: 'unbacked-core',
        tag: 'DYNAMIC CLR IN MMC',
        title: 'Hovering Crimson Core',
        subtitle: 'PASTELOADER · 0x1E422010000 (256 KB)',
        tone: 'rose',
      },
      {
        id: 'twin-locker',
        tag: 'SHARED SECTION VIEW',
        title: 'Glowing Twin Locker',
        subtitle: 'dllhost.exe RwSection · 0x21908400000',
        tone: 'amber',
      },
    ],
    phases: [
      {
        id: 1,
        shortLabel: '1. Clean Block',
        stageTag: 'DIFF · BASELINE',
        title: 'Inspect the Clean Signed Switchboard Chamber on the Left',
        storyExcerpt:
          'Inside the left glass case sits a steady emerald factory slab with no hidden prisms, no script chutes, and no floating gears.',
        technicalParallel:
          'Baseline mmc.exe maps signed SEC_IMAGE pages only (0x7FF7A4100000 R-X) with zero apds.dll or dynamic CLR assemblies.',
        accentHex: '#10b981',
        startSec: 0,
        endSec: 8,
      },
      {
        id: 2,
        shortLabel: '2. Airborne Core',
        stageTag: 'DIFF · UNBACKED CLR',
        title: 'Overhead Scanner Flags the Unlisted Crimson Engine in Center Chamber',
        storyExcerpt:
          'As the brass scanner carriage glides across the center glass chamber, its crimson laser exposes the spinning engine assembled in midair.',
        technicalParallel:
          'Moneta & .NET ETW EID 152 expose unbacked MEM_PRIVATE RWX assembly PASTELOADER (256 KB) hydrated by BinaryFormatter.',
        accentHex: '#f43f5e',
        startSec: 8,
        endSec: 16,
      },
      {
        id: 3,
        shortLabel: '3. Twin Locker',
        stageTag: 'DIFF · RWSECTION',
        title: 'Right Chamber Exposes the Shared Courier Locker Carrying the Beacon',
        storyExcerpt:
          'Sweeping across the right glass case reveals the glowing amber twin locker transferred into the courier booth to survive folder closure.',
        technicalParallel:
          'PE-Sieve flags 312 KB shared RwSection shellcode (FC 48 83 E4...) at 0x21908400000 inside sacrificial dllhost.exe (PID 7320).',
        accentHex: '#f59e0b',
        startSec: 16,
        endSec: 24,
      },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.0, 4.65, 16.0], target: [0.0, 2.05, 0.35] },
      { id: 'VIEW_A', label: 'Clean MMC', position: [-5.6, 3.6, 8.2], target: [-4.0, 1.85, 0.45] },
      { id: 'VIEW_B', label: 'Unbacked CLR', position: [0.0, 3.7, 7.6], target: [0.0, 2.0, 0.45] },
      { id: 'VIEW_C', label: 'RwSection', position: [5.6, 3.6, 8.2], target: [4.0, 1.85, 0.45] },
    ],
  },
};
