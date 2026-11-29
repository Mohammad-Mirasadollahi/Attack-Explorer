import type { Section3DDescriptor, Section3DKey } from './section-3d-registry';

/**
 * Bespoke 3D stage descriptors for #171 Stuxnet SIMATIC STEP 7 s7otbxdx.dll Interception
 * & S7comm PLC Logic Audit (`ics-stuxnet-step7-s7comm-plc-ob1-ob35-block-injection-audit`).
 * All Story copy (`storyCue`, `callout.title`, `storyMapping.storyTerm`, `phase.storyExcerpt`)
 * uses strictly plain physical nouns with zero technical jargon.
 */
export const STUXNET_SECTION_SCENES: Partial<
  Record<Section3DKey, Section3DDescriptor>
> = {
  briefing: {
    scenarioId: 'ics-stuxnet-step7-s7comm-plc-ob1-ob35-block-injection-audit',
    sectionKey: 'briefing',
    sceneKind: 'stuxnet-centrifuge-briefing',
    stageBadge: '3D STORY · FULL 5-ACT FILM',
    mitreId: 'T1091 / T1574.001 / T0831 / T0856',
    title: 'Industrial Centrifuge Hall — Splitter Shim, Rotor Resonance & Gauge Replay',
    storyCue:
      'Inside an air-gapped centrifuge hall, a contractor thumb drive crosses the steel air-gap door into the engineering console, clamps a hollow brass splitter shim onto the main copper trunk cable, slips counterfeit punched rule cards into the industrial controller to violently overspeed and stall the spinning silver rotor, and loops a twenty-one-second magnetic tape to keep the upstairs gauge balcony calmly green until an offline golden blueprint binder exposes the lie.',
    technicalCue:
      'CVE-2010-2568 .LNK auto-execution installs Realtek-signed mrxnet.sys/mrxcls.sys, renames s7otbxdx.dll -> s7otbxsx.dll, injects OB1 (UC FC1874) + OB35 + DB890 over S7comm TCP/102 to sweep VFD speeds from 1,064 Hz to 1,410 Hz and 2 Hz while replaying 21s normal telemetry to WinCC.',
    storyMappings: [
      {
        storyTerm: 'Contractor Thumb Drive & Air-Gap Door',
        technicalTerm: 'USB Removable Media + CVE-2010-2568 .LNK Auto-Execution',
        tone: 'amber',
      },
      {
        storyTerm: 'Forged Brass Security Badges',
        technicalTerm: 'Stolen Realtek-Signed Kernel Drivers (mrxnet.sys / mrxcls.sys)',
        tone: 'sky',
      },
      {
        storyTerm: 'Hollow Brass Splitter Shim on Copper Trunk',
        technicalTerm: 'Unsigned s7otbxdx.dll Proxy Redirecting to s7otbxsx.dll',
        tone: 'amber',
      },
      {
        storyTerm: 'Industrial Controller & Punched Rule Cards',
        technicalTerm: 'Siemens S7-315 SRAM Blocks OB1 (+136B UC FC1874) & OB35',
        tone: 'rose',
      },
      {
        storyTerm: 'Spinning Silver Rotor & Drive Box',
        technicalTerm: 'Centrifuge Cascade Frequency Converter (1,064 -> 1,410 -> 2 Hz)',
        tone: 'rose',
      },
      {
        storyTerm: 'Gauge Balcony & 21-Second Magnetic Tape Reel',
        technicalTerm: 'WinCC HMI Display Fed Spoofed DB890 Telemetry Loop',
        tone: 'emerald',
      },
      {
        storyTerm: 'Offline Golden Blueprint Binder',
        technicalTerm: 'Clean Offline STEP 7 Project Compare & Passive Network TAP',
        tone: 'emerald',
      },
    ],
    accentHex: '#0f766e',
    secondaryHex: '#f59e0b',
    durationSec: 45,
    callouts: [
      {
        id: 's7-controller',
        tag: 'CUTAWAY CONTROLLER RACK',
        title: 'Industrial Controller Rack',
        subtitle: 'S7-315 SRAM · OB1 (+136B) / OB35 / DB890',
        tone: 'rose',
      },
      {
        id: 'silver-rotor',
        tag: 'RESONANCE STRESS',
        title: 'Spinning Silver Rotor',
        subtitle: 'VFD Sweep · 1,064 Hz -> 1,410 Hz -> 2 Hz',
        tone: 'amber',
      },
    ],
    phases: [
      {
        id: 1,
        shortLabel: '1. Air-Gap Entry',
        stageTag: 'ACT 1 · BRIDGE',
        title: 'Contractor Thumb Drive Crosses Into the Engineering Console',
        storyExcerpt:
          'Even with no outside wiring through the steel wall, an amber thumb drive slides into the engineering console and quietly unlocks the room from within.',
        technicalParallel:
          'Explorer parses a crafted .LNK shortcut (CVE-2010-2568) on removable media and loads Realtek-signed mrxnet.sys / mrxcls.sys to cloak dropped files.',
        accentHex: '#f59e0b',
        startSec: 0,
        endSec: 9,
      },
      {
        id: 2,
        shortLabel: '2. Brass Shim',
        stageTag: 'ACT 2 · INTERCEPT',
        title: 'Hollow Brass Splitter Shim Clamps Onto the Copper Trunk',
        storyExcerpt:
          'A machined brass splitter drops onto the copper trunk cable between the engineering desk and controller so every blueprint sent or inspected passes through hidden gears.',
        technicalParallel:
          'Stuxnet renames original s7otbxdx.dll to s7otbxsx.dll and installs an unsigned 109-export proxy DLL intercepting s7blk_read and s7blk_write.',
        accentHex: '#f59e0b',
        startSec: 9,
        endSec: 18,
      },
      {
        id: 3,
        shortLabel: '3. Rotor Surge',
        stageTag: 'ACT 3 · SABOTAGE',
        title: 'Counterfeit Rule Cards Force the Silver Rotor Into Violent Resonance',
        storyExcerpt:
          'Glowing red rule cards slot inside the controller cabinet and whip the tall silver rotor past its safe ceiling before slamming it down to a near-halt.',
        technicalParallel:
          'S7comm TCP/102 Download Block injects UC FC1874 into OB1 and plants OB35 to command Profibus VFDs from 1,064 Hz up to 1,410 Hz, then down to 2 Hz.',
        accentHex: '#e11d48',
        startSec: 18,
        endSec: 27,
      },
      {
        id: 4,
        shortLabel: '4. Tape Replay',
        stageTag: 'ACT 4 · DECEPTION',
        title: 'Twenty-One-Second Tape Loop Holds the Gauge Balcony Calmly Green',
        storyExcerpt:
          'While the silver rotor shudders on the floor below, spinning amber reels upstairs replay twenty-one seconds of yesterday’s calm green dial readings.',
        technicalParallel:
          'Data block DB890 records 21 seconds of nominal cascade telemetry and replays it to WinCC HMI screens to suppress alarms and emergency shutdowns.',
        accentHex: '#10b981',
        startSec: 27,
        endSec: 36,
      },
      {
        id: 5,
        shortLabel: '5. Golden Audit',
        stageTag: 'ACT 5 · VERIFY',
        title: 'Offline Golden Blueprint Binder Exposes the Tampered Logic Rack',
        storyExcerpt:
          'An auditor wheels in a clean offline golden binder and sweeps a violet inspection beam across the open controller rack, proving the rule cards were forged.',
        technicalParallel:
          'Passive copper TAP capture plus offline STEP 7 project diff from a clean programming host reveals +136B OB1 growth, OB35, DB890, and unsigned s7otbxdx.dll.',
        accentHex: '#a855f7',
        startSec: 36,
        endSec: 45,
      },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.4, 5.2, 15.8], target: [0.35, 2.2, 0.1] },
      { id: 'VIEW_A', label: 'Brass Shim', position: [-3.2, 3.3, 6.8], target: [-2.95, 2.0, 0.3] },
      { id: 'VIEW_B', label: 'Rotor & Rack', position: [1.6, 3.6, 7.6], target: [1.5, 2.2, 0.2] },
      { id: 'VIEW_C', label: 'Balcony Replay', position: [5.6, 4.8, 8.8], target: [5.4, 2.9, -0.5] },
    ],
  },

  'step-1': {
    scenarioId: 'ics-stuxnet-step7-s7comm-plc-ob1-ob35-block-injection-audit',
    sectionKey: 'step-1',
    sceneKind: 'stuxnet-step1-usb',
    stageBadge: '3D STEP #1 · AIR-GAP ENTRY',
    mitreId: 'T1091',
    title: 'Air-Gap Steel Door, Contractor Thumb Drive & Forged Brass Badges',
    storyCue:
      'Blocked by a heavy steel air-gap door, an amber contractor thumb drive enters by hand, pops open a hidden shortcut trigger the moment its folder is viewed, and bolts two forged brass security badges onto the guard arch to cloak its footprint.',
    technicalCue:
      'CVE-2010-2568 Windows Shell .LNK vulnerability triggers explorer.exe -> LoadLibraryW on E:\\~WTR4141.tmp and loads stolen Realtek-signed mrxnet.sys / mrxcls.sys (Sysmon EID 6 & 11).',
    storyMappings: [
      {
        storyTerm: 'Heavy Steel Air-Gap Door',
        technicalTerm: 'Physically Isolated Operational Technology Network Boundary',
        tone: 'amber',
      },
      {
        storyTerm: 'Amber Contractor Thumb Drive',
        technicalTerm: 'Infected Removable USB Drive Containing Crafted .LNK + ~WTR*.tmp',
        tone: 'amber',
      },
      {
        storyTerm: 'Spinning Shortcut Trigger Gem',
        technicalTerm: 'CVE-2010-2568 Shell Icon Parse Auto-Execution in explorer.exe',
        tone: 'rose',
      },
      {
        storyTerm: 'Forged Brass Security Badges',
        technicalTerm: 'Stolen Realtek Digital Certificate Signing mrxnet.sys & mrxcls.sys',
        tone: 'emerald',
      },
    ],
    accentHex: '#f59e0b',
    secondaryHex: '#10b981',
    durationSec: 24,
    callouts: [
      {
        id: 'usb-slot',
        tag: 'AUTO-TRIGGER ENTRY',
        title: 'Engineering Console Slot',
        subtitle: 'CVE-2010-2568 · explorer.exe .LNK Parse',
        tone: 'amber',
      },
      {
        id: 'badge-gate',
        tag: 'STOLEN TRUST SEAL',
        title: 'Cloaked Guard Arch',
        subtitle: 'mrxnet.sys + mrxcls.sys (Realtek Signed)',
        tone: 'emerald',
      },
    ],
    phases: [
      {
        id: 1,
        shortLabel: '1. Drive Mount',
        stageTag: 'PHASE 1 · ENTRY',
        title: 'Contractor Thumb Drive Slides Into the Isolated Console',
        storyExcerpt:
          'Carried past the steel air-gap door, the amber thumb drive seats smoothly into the rugged engineering workstation.',
        technicalParallel:
          'Removable USB volume mounts on air-gapped SIMATIC Field PG workstation ENG-WS01.',
        accentHex: '#f59e0b',
        startSec: 0,
        endSec: 8,
      },
      {
        id: 2,
        shortLabel: '2. Icon Trigger',
        stageTag: 'PHASE 2 · EXEC',
        title: 'Viewing the Folder Fires the Hidden Shortcut Trigger',
        storyExcerpt:
          'Simply opening the drive window springs a spinning amber trigger gem above the console with zero clicks required.',
        technicalParallel:
          'Windows Explorer parses crafted .LNK Control Panel icon reference (CVE-2010-2568) and loads ~WTR4141.tmp.',
        accentHex: '#e11d48',
        startSec: 8,
        endSec: 16,
      },
      {
        id: 3,
        shortLabel: '3. Badge Cloak',
        stageTag: 'PHASE 3 · STEALTH',
        title: 'Forged Brass Security Badges Lock Into the Guard Arch',
        storyExcerpt:
          'Two gleaming brass plates stamped with a trusted manufacturer mark clamp onto the security arch to hide the stowaway files.',
        technicalParallel:
          'Realtek-signed kernel drivers mrxnet.sys and mrxcls.sys load via Sysmon EID 6 and filter directory queries to hide ~WTR*.tmp.',
        accentHex: '#10b981',
        startSec: 16,
        endSec: 24,
      },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.0, 4.35, 13.4], target: [-0.15, 1.95, 0.1] },
      { id: 'VIEW_A', label: 'Air-Gap Door', position: [-5.8, 3.2, 6.2], target: [-4.6, 2.0, -0.2] },
      { id: 'VIEW_B', label: 'Console Slot', position: [-0.9, 2.9, 5.4], target: [-0.8, 1.9, 0.6] },
      { id: 'VIEW_C', label: 'Driver Arch', position: [4.2, 3.1, 6.2], target: [4.1, 2.0, 0.2] },
    ],
  },

  'step-2': {
    scenarioId: 'ics-stuxnet-step7-s7comm-plc-ob1-ob35-block-injection-audit',
    sectionKey: 'step-2',
    sceneKind: 'stuxnet-step2-shim',
    stageBadge: '3D STEP #2 · INLINE SPLITTER SHIM',
    mitreId: 'T1574.001',
    title: 'Copper Trunk Splice & Hollow Brass Splitter Shim Interception',
    storyCue:
      'On the central junction bench, the original factory sleeve unbolts and slides aside while a hollow brass splitter shim drops straight into the copper trunk line, forwarding routine blueprints while silently rewriting outgoing and incoming controller traffic.',
    technicalCue:
      's7otbxdx.dll is renamed to s7otbxsx.dll and replaced by an unsigned proxy DLL exporting all 109 functions (16 hooked, including s7blk_read / s7blk_write) loaded by S7tgtopx.exe (Sysmon EID 7).',
    storyMappings: [
      {
        storyTerm: 'Factory Teal Connector Sleeve',
        technicalTerm: 'Original Siemens-Signed s7otbxdx.dll Renamed to s7otbxsx.dll',
        tone: 'sky',
      },
      {
        storyTerm: 'Hollow Brass Splitter Shim',
        technicalTerm: 'Unsigned Malicious s7otbxdx.dll Proxy (109 Exports / 16 Hooked)',
        tone: 'amber',
      },
      {
        storyTerm: 'Crimson Splice Pulse Orb',
        technicalTerm: 'Intercepted s7blk_read / s7blk_write Calls Masking Malicious Blocks',
        tone: 'rose',
      },
      {
        storyTerm: 'Signature Audit Monitor',
        technicalTerm: 'Sysmon EID 7 ImageLoad Alerting Signed=false on s7otbxdx.dll',
        tone: 'emerald',
      },
    ],
    accentHex: '#f59e0b',
    secondaryHex: '#0f766e',
    durationSec: 24,
    callouts: [
      {
        id: 'brass-shim',
        tag: 'INLINE INTERCEPTOR',
        title: 'Hollow Brass Splitter Shim',
        subtitle: 's7otbxdx.dll [Unsigned] -> s7otbxsx.dll',
        tone: 'amber',
      },
      {
        id: 'eid7-screen',
        tag: 'ENDPOINT DETECTION',
        title: 'Unsigned Load Witness',
        subtitle: 'Sysmon EID 7 · S7tgtopx.exe ImageLoad',
        tone: 'sky',
      },
    ],
    phases: [
      {
        id: 1,
        shortLabel: '1. Unbolt Sleeve',
        stageTag: 'PHASE 1 · SHIFT',
        title: 'Original Factory Sleeve Unbolts and Slides Rightward',
        storyExcerpt:
          'Under the lifted glass inspection hood, the teal factory coupler unbolts from the copper trunk and slides down the line to clear an inline gap.',
        technicalParallel:
          'Stuxnet renames legitimate Siemens s7otbxdx.dll in System32 to s7otbxsx.dll while preserving all original library exports.',
        accentHex: '#0f766e',
        startSec: 0,
        endSec: 8,
      },
      {
        id: 2,
        shortLabel: '2. Clamp Shim',
        stageTag: 'PHASE 2 · SPLICE',
        title: 'Hollow Brass Splitter Shim Drops Into the Copper Line',
        storyExcerpt:
          'A machined brass splitter descends smoothly into the gap and clamps tight with a glowing crimson status ring.',
        technicalParallel:
          'Unsigned proxy s7otbxdx.dll takes the canonical path so STEP 7 (S7tgtopx.exe) loads it automatically at launch.',
        accentHex: '#f59e0b',
        startSec: 8,
        endSec: 16,
      },
      {
        id: 3,
        shortLabel: '3. Spoof Reads',
        stageTag: 'PHASE 3 · MASK',
        title: 'Inspection Pulses Pass Through the Rigged Splitter',
        storyExcerpt:
          'Whenever an engineer checks the downstream controller, the hollow brass splitter strips out hidden additions so the console displays a spotless blueprint.',
        technicalParallel:
          'Hooked s7blk_read / s7blk_findfirst hide injected OB1/OB35/DB890 blocks from engineers while Sysmon EID 7 flags Signed=false.',
        accentHex: '#e11d48',
        startSec: 16,
        endSec: 24,
      },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.2, 4.35, 13.4], target: [0.45, 1.95, 0.2] },
      { id: 'VIEW_A', label: 'Splice Bench', position: [0.35, 3.2, 5.8], target: [0.35, 1.9, 0.4] },
      { id: 'VIEW_B', label: 'Console Feed', position: [-4.6, 3.2, 6.2], target: [-4.6, 1.9, 0.5] },
      { id: 'VIEW_C', label: 'Audit Screen', position: [4.8, 3.4, 5.8], target: [4.9, 2.8, -1.4] },
    ],
  },

  'step-3': {
    scenarioId: 'ics-stuxnet-step7-s7comm-plc-ob1-ob35-block-injection-audit',
    sectionKey: 'step-3',
    sceneKind: 'stuxnet-step3-inject',
    stageBadge: '3D STEP #3 · CONTROLLER LOGIC INJECTION',
    mitreId: 'T0831',
    title: 'Counterfeit Rule Cards & Silver Rotor Overspeed Resonance',
    storyCue:
      'Crimson punched rule cards ride the copper conduit straight into the open industrial controller rack, whipping the tall spinning silver rotor past its safe ceiling before slamming it down toward a near-halt to fracture its precision bearings.',
    technicalCue:
      'S7comm TCP/102 Download Block (0x1A/0x1B/0x1C) prepends UC FC1874 into OB1 (+136B) and installs OB35 watchdog to drive Profibus VFDs through 1,410 Hz overspeed and 2 Hz stall cycles (Suricata SID 2011892).',
    storyMappings: [
      {
        storyTerm: 'Crimson Punched Rule Card',
        technicalTerm: 'S7comm TCP/102 Download Block Payload (OB1 UC FC1874 + OB35)',
        tone: 'rose',
      },
      {
        storyTerm: 'Open Industrial Controller Rack',
        technicalTerm: 'Siemens S7-315 CPU 315-2DP SRAM Block Slots',
        tone: 'sky',
      },
      {
        storyTerm: 'Spinning Silver Rotor & Glowing Stress Rings',
        technicalTerm: 'Centrifuge Cascade Frequency Sweep (1,064 -> 1,410 -> 2 Hz)',
        tone: 'rose',
      },
      {
        storyTerm: 'Copper Wire Watch Monitor',
        technicalTerm: 'Suricata SID 2011892 Alerting Unauthorized S7comm Block Writes',
        tone: 'amber',
      },
    ],
    accentHex: '#e11d48',
    secondaryHex: '#0f766e',
    durationSec: 24,
    callouts: [
      {
        id: 'controller-rack',
        tag: 'MODIFIED SRAM SLOTS',
        title: 'Industrial Controller Rack',
        subtitle: 'OB1 (+136B UC FC1874) & OB35 Watchdog',
        tone: 'rose',
      },
      {
        id: 'rotor-column',
        tag: 'MECHANICAL FATIGUE',
        title: 'Spinning Silver Rotor',
        subtitle: '1,410 Hz Overspeed -> 2 Hz Crash-Stop',
        tone: 'amber',
      },
    ],
    phases: [
      {
        id: 1,
        shortLabel: '1. Card Inject',
        stageTag: 'PHASE 1 · WRITE',
        title: 'Counterfeit Rule Cards Slot Into the Industrial Controller',
        storyExcerpt:
          'A glowing crimson punched card glides down the copper conduit and locks into the open controller rack.',
        technicalParallel:
          'S7comm TCP/102 Request Download (0x1A) writes modified OB1 (with UC FC1874) and OB35 into CPU 315-2DP SRAM.',
        accentHex: '#e11d48',
        startSec: 0,
        endSec: 8,
      },
      {
        id: 2,
        shortLabel: '2. Overspeed',
        stageTag: 'PHASE 2 · SURGE',
        title: 'Silver Rotor Accelerates Past Its Safe Resonance Ceiling',
        storyExcerpt:
          'The controller signals the drive box to push the tall silver rotor into a violent red-glowing overspeed shudder.',
        technicalParallel:
          'Profibus Telegrams push VFD frequency from nominal 1,064 Hz up to 1,410 Hz for 15 minutes to stress rotor bearings.',
        accentHex: '#f59e0b',
        startSec: 8,
        endSec: 16,
      },
      {
        id: 3,
        shortLabel: '3. Crash Stall',
        stageTag: 'PHASE 3 · DROP',
        title: 'Sudden Drop to Near-Halt Cycles Rotor Fatigue',
        storyExcerpt:
          'Minutes later the forged watchdog card slams the spinning rotor down to a crawl before ramping it back up, multiplying stress fractures.',
        technicalParallel:
          'OB35 drops VFD speed to 2 Hz for 50 minutes then returns to 1,064 Hz while Suricata SID 2011892 logs unauthorized S7comm block writes.',
        accentHex: '#e11d48',
        startSec: 16,
        endSec: 24,
      },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.15, 4.45, 13.8], target: [0.35, 2.15, 0.25] },
      { id: 'VIEW_A', label: 'Controller Rack', position: [-1.4, 3.1, 5.8], target: [-1.35, 2.2, 0.35] },
      { id: 'VIEW_B', label: 'Silver Rotor', position: [3.6, 3.4, 6.2], target: [3.45, 2.5, 0.35] },
      { id: 'VIEW_C', label: 'Conduit Feed', position: [-5.1, 3.1, 5.9], target: [-4.4, 1.9, 0.35] },
    ],
  },

  'step-4': {
    scenarioId: 'ics-stuxnet-step7-s7comm-plc-ob1-ob35-block-injection-audit',
    sectionKey: 'step-4',
    sceneKind: 'stuxnet-step4-replay',
    stageBadge: '3D STEP #4 · GAUGE REPLAY & GOLDEN AUDIT',
    mitreId: 'T0856',
    title: 'Split-Reality Tape Replay vs Offline Golden Blueprint Audit',
    storyCue:
      'While the silver rotor shudders in crimson distress on the left, spinning amber reels on the right replay twenty-one seconds of calm green dial readings until an offline golden blueprint binder sweeps a violet beam across both sides to expose the deception.',
    technicalCue:
      'DB890 replays 21 seconds of recorded 1,064 Hz telemetry to WinCC HMI screens while offline STEP 7 project diff from a clean engineering host and passive network TAP capture expose the +136B OB1 hijack.',
    storyMappings: [
      {
        storyTerm: 'Shuddering Crimson Silver Rotor',
        technicalTerm: 'Physical Centrifuge Undergoing 1,410 Hz / 2 Hz Resonance Cycling',
        tone: 'rose',
      },
      {
        storyTerm: 'Twenty-One-Second Amber Tape Reels',
        technicalTerm: 'DB890 Telemetry Replay Buffer Feeding Spoofed Readings to WinCC',
        tone: 'amber',
      },
      {
        storyTerm: 'Calm Green Balcony Dial',
        technicalTerm: 'WinCC HMI Showing Steady 1,064 Hz With Suppressed Alarms',
        tone: 'emerald',
      },
      {
        storyTerm: 'Offline Golden Blueprint Binder & Violet Beam',
        technicalTerm: 'Clean Offline STEP 7 Compare + Passive Copper Network TAP Verification',
        tone: 'emerald',
      },
    ],
    accentHex: '#10b981',
    secondaryHex: '#a855f7',
    durationSec: 24,
    callouts: [
      {
        id: 'balcony-replay',
        tag: 'FALSE NORMALITY',
        title: 'Gauge Balcony & Tape Reel',
        subtitle: 'WinCC HMI · 1,064 Hz (21s DB890 Loop)',
        tone: 'emerald',
      },
      {
        id: 'golden-binder',
        tag: 'GROUND TRUTH AUDIT',
        title: 'Offline Golden Binder',
        subtitle: 'Clean STEP 7 Compare & Passive TAP',
        tone: 'sky',
      },
    ],
    phases: [
      {
        id: 1,
        shortLabel: '1. Tape Loop',
        stageTag: 'PHASE 1 · SPOOF',
        title: 'Magnetic Reels Loop Twenty-One Seconds of Calm Green Readings',
        storyExcerpt:
          'Up on the operator balcony, twin amber reels spin continuously so the green dial needle never twitches.',
        technicalParallel:
          'DB890 captures 21 seconds of nominal sensor values prior to attack and injects them back toward WinCC SCADA screens.',
        accentHex: '#f59e0b',
        startSec: 0,
        endSec: 8,
      },
      {
        id: 2,
        shortLabel: '2. Split Reality',
        stageTag: 'PHASE 2 · CONTRAST',
        title: 'Physical Rotor Shudders While Safety Alarms Stay Silent',
        storyExcerpt:
          'Across the hall floor the silver rotor vibrates violently in red light while the balcony lamps stay peacefully emerald.',
        technicalParallel:
          'Operators see nominal 1,064 Hz telemetry and fail to trigger safety interlocks during destructive speed swings.',
        accentHex: '#e11d48',
        startSec: 8,
        endSec: 16,
      },
      {
        id: 3,
        shortLabel: '3. Clean Verify',
        stageTag: 'PHASE 3 · AUDIT',
        title: 'Offline Golden Binder Locks Onto the Forged Replay',
        storyExcerpt:
          'A clean offline blueprint binder fires violet verification beams across the rotor and balcony, breaking the illusion and restoring safe control.',
        technicalParallel:
          'Out-of-band passive TAP telemetry + offline STEP 7 comparison from a clean workstation prove OB1/OB35/DB890 injection and guide safe re-flash.',
        accentHex: '#10b981',
        startSec: 16,
        endSec: 24,
      },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.0, 4.55, 14.2], target: [-0.1, 2.25, 0.15] },
      { id: 'VIEW_A', label: 'Rotor Stress', position: [-4.5, 3.3, 6.4], target: [-4.35, 2.4, 0.35] },
      { id: 'VIEW_B', label: 'Golden Binder', position: [-0.35, 2.9, 5.8], target: [-0.35, 1.8, 1.35] },
      { id: 'VIEW_C', label: 'Gauge Balcony', position: [4.2, 4.2, 6.2], target: [4.15, 2.9, -0.35] },
    ],
  },

  'memory-forensics': {
    scenarioId: 'ics-stuxnet-step7-s7comm-plc-ob1-ob35-block-injection-audit',
    sectionKey: 'memory-forensics',
    sceneKind: 'stuxnet-memory-sramdiff',
    stageBadge: '3D MEMORY FORENSICS · SRAM & SHIM DIFF',
    mitreId: 'T0831 / T1574.001',
    title: 'Three-Pedestal Forensic Diff — Golden Binder vs Live Controller & Splitter',
    storyCue:
      'An overhead violet scanner sweeps across three concrete pedestals, contrasting the pristine offline golden blueprint binder on the left against the swollen red rule blocks inside the live industrial controller in the center and the hollow brass splitter shim on the right.',
    technicalCue:
      'Byte-level forensic diff between Offline Golden STEP 7 Backup (OB1 412B, OB35 empty), Live S7-315 SRAM (OB1 548B with UC FC1874, OB35 100ms interrupt, DB890 21s replay), and Engineering Host unsigned s7otbxdx.dll proxy.',
    storyMappings: [
      {
        storyTerm: 'Left Pedestal — Offline Golden Binder',
        technicalTerm: 'Clean Offline STEP 7 Project Backup (OB1 412B · OB35 Empty)',
        tone: 'emerald',
      },
      {
        storyTerm: 'Center Pedestal — Swollen Red Rule Blocks',
        technicalTerm: 'Live Tampered S7-315 SRAM (OB1 548B + UC FC1874, OB35, DB890)',
        tone: 'rose',
      },
      {
        storyTerm: 'Right Pedestal — Hollow Brass Splitter Shim',
        technicalTerm: 'Unsigned s7otbxdx.dll Proxy Redirecting to s7otbxsx.dll',
        tone: 'amber',
      },
      {
        storyTerm: 'Overhead Sweeping Comparison Laser',
        technicalTerm: 'Clean-Host Byte-Level Block Compare & Authenticode Audit',
        tone: 'sky',
      },
    ],
    accentHex: '#a855f7',
    secondaryHex: '#e11d48',
    durationSec: 24,
    callouts: [
      {
        id: 'sram-pedestal',
        tag: 'CENTER PEDESTAL · +136B DRIFT',
        title: 'Tampered Controller Blocks',
        subtitle: 'OB1 548B (UC FC1874) · OB35 · DB890',
        tone: 'rose',
      },
      {
        id: 'shim-pedestal',
        tag: 'RIGHT PEDESTAL · UNSIGNED',
        title: 'Engineering Host Splitter',
        subtitle: 's7otbxdx.dll [Unsigned] -> s7otbxsx.dll',
        tone: 'amber',
      },
    ],
    phases: [
      {
        id: 1,
        shortLabel: '1. Golden Baseline',
        stageTag: 'PHASE 1 · BASELINE',
        title: 'Scanner Locks Onto the Offline Golden Blueprint Baseline',
        storyExcerpt:
          'Starting from the left pedestal, the overhead scanner records the exact thickness and markings of the sealed golden blueprint binder.',
        technicalParallel:
          'Clean offline STEP 7 reference archive establishes known-good OB1 (412 bytes), empty OB35, and no DB890 replay block.',
        accentHex: '#10b981',
        startSec: 0,
        endSec: 8,
      },
      {
        id: 2,
        shortLabel: '2. SRAM Drift',
        stageTag: 'PHASE 2 · DIFF',
        title: 'Center Pedestal Exposes Swollen & Injected Controller Blocks',
        storyExcerpt:
          'Sweeping across the middle pedestal, the laser flares red over three enlarged rule blocks that never existed in the golden binder.',
        technicalParallel:
          'Live S7-315 SRAM read from an untampered clean host reveals OB1 grown to 548B (UC FC1874 prologue), injected OB35, and DB890.',
        accentHex: '#e11d48',
        startSec: 8,
        endSec: 16,
      },
      {
        id: 3,
        shortLabel: '3. Shim Proof',
        stageTag: 'PHASE 3 · HOST',
        title: 'Right Pedestal Confirms Why the Infected Desk Never Saw the Drift',
        storyExcerpt:
          'Reaching the right pedestal, the scanner illuminates the hollow brass splitter that hid those extra red blocks from the facility’s own console.',
        technicalParallel:
          'Authenticode & export table inspection on ENG-WS01 confirms unsigned s7otbxdx.dll proxying to renamed Siemens s7otbxsx.dll.',
        accentHex: '#f59e0b',
        startSec: 16,
        endSec: 24,
      },
    ],
    cameraPresets: [
      { id: 'DIRECTOR', label: 'Director', position: [0.0, 4.5, 14.2], target: [0.0, 2.05, 0.35] },
      { id: 'VIEW_A', label: 'Golden Baseline', position: [-4.4, 3.1, 5.8], target: [-4.35, 1.9, 0.45] },
      { id: 'VIEW_B', label: 'Tampered SRAM', position: [0.0, 3.2, 5.6], target: [0.0, 2.0, 0.45] },
      { id: 'VIEW_C', label: 'Host Shim', position: [4.4, 3.1, 5.8], target: [4.35, 1.9, 0.45] },
    ],
  },
};
