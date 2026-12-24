import type { AttackScenario } from '../types';
import type { RawScenarioStepGuideData } from '@/modules/scenarios/contracts';
import { STUXNET_ICS_TELEMETRY } from './telemetry';

export const scenario: AttackScenario = {
  id: 'ics-stuxnet-step7-s7comm-plc-ob1-ob35-block-injection-audit',
  affectedHost: { name: 'ENG-STEP7-04', address: '10.42.8.15', os: 'Windows with Siemens STEP 7', kind: 'Target Workstation' },
  code: 'T1574.001',
  name: 'CISA ICS-ALERT-10-196-01, Symantec Dossier & MITRE ICS — Stuxnet: SIMATIC STEP 7 s7otbxdx.dll Interception & S7comm PLC Logic Audit',
  shortSubtitle:
    'ICS / OT SCADA · Air-Gap USB LNK, s7otbxdx.dll Proxy Hijack, S7comm OB1/OB35 Injection & 21s HMI Replay',
  category: 'ICS_OT_SCADA',
  severity: 'CRITICAL',
  primaryMitrePhase: 7,
  overview:
    'First uncovered in 2010 and documented by CISA ICS-ALERT-10-196-01, Symantec W32.Stuxnet Dossier, and MITRE ATT&CK S0603, Stuxnet bridged air-gapped industrial control networks via crafted USB .LNK files and stolen Realtek-signed drivers, hijacked Siemens SIMATIC STEP 7 communications by replacing s7otbxdx.dll with a 109-export proxy shim, injected rogue OB1/OB35/FC1874/DB890 logic blocks over S7comm TCP/102 into S7-315-2DP PLCs to push centrifuge frequency converters from 1,064 Hz to destructive 1,410 Hz and 2 Hz resonance speeds, and replayed 21 seconds of normal sensor data to WinCC HMIs to mask physical rotor damage.',
  specs: [
    {
      term: 'MITRE TECHNIQUES',
      value: 'T1091 (USB Air-Gap) · T1574.001 (s7otbxdx.dll) · T0831 (PLC Manipulation) · T1692.002 (21s Replay)',
    },
    {
      term: 'ADVISORY & ID',
      value: 'CISA ICS-ALERT-10-196-01 · ICSA-10-272-01 · CVE-2010-2568 · MITRE S0603',
    },
    {
      term: 'DLL INTERCEPTION',
      value: 's7otbxdx.dll Proxy Shim -> Renamed s7otbxsx.dll (16 Hooked S7 Exports)',
    },
    {
      term: 'PLC BLOCK INJECT',
      value: 'S7-315-2DP TCP/102 · OB1 (UC FC1874) + OB35 (100 ms) + DB890 Replay',
    },
    {
      term: 'PHYSICAL SABOTAGE',
      value: 'Vacon/Fararo Paya VFD: 1,064 Hz -> 1,410 Hz (15m) -> 2 Hz (50m) -> 1,064 Hz',
    },
    {
      term: 'FORENSIC PROOF',
      value: 'Clean Offline STEP 7 Backup Hash Diff + Passive S7comm TCP/102 Tap',
    },
  ],
  nodes: [
    {
      id: 'usb-airgap',
      label: 'Contractor USB Drive',
      sublabel: 'E:\\ .LNK CVE-2010-2568',
      role: 'attacker',
      x: 8,
      y: 26,
      details: {
        osOrType: 'Removable USB Flash Media Bridging Air-Gapped OT Zone',
        pidOrPort: 'CVE-2010-2568 + mrxnet.sys / mrxcls.sys',
        privilege: 'Air-Gap Delivery Vector',
        artifacts: [
          'Crafted Windows .LNK shortcut triggers automatic DLL execution upon Explorer folder view',
          'Drops Realtek-signed mrxnet.sys and mrxcls.sys rootkit drivers to hide USB files',
          'Propagates across isolated OT contractor laptops until reaching a STEP 7 engineering host',
        ],
        description:
          'Infected contractor removable drive carrying the Stuxnet .LNK exploit and stolen Realtek-signed kernel rootkit across the physical OT air gap.',
      },
    },
    {
      id: 'step7-ews',
      label: 'STEP 7 Engineering PC',
      sublabel: 'ENG-STEP7-04 · S7tgtopx.exe',
      role: 'victim_host',
      x: 29,
      y: 26,
      details: {
        osOrType: 'Windows Engineering Workstation Running Siemens SIMATIC STEP 7',
        pidOrPort: 'PID 2644 · 10.42.8.15',
        privilege: 'OT Engineering & PLC Programming Host',
        artifacts: [
          'Executes legitimate SIMATIC Manager (S7tgtopx.exe) used to program S7-315 controllers',
          'Loads stolen Realtek-signed driver C:\\Windows\\System32\\drivers\\mrxnet.sys',
          'Target staging ground for replacing the core Siemens S7 communication library',
        ],
        description:
          'Air-gapped industrial engineering workstation hosting Siemens SIMATIC STEP 7 project files and direct network connectivity to S7-300 PLCs.',
      },
    },
    {
      id: 's7otbxdx-shim',
      label: 's7otbxdx.dll Proxy Shim',
      sublabel: 'Renamed -> s7otbxsx.dll',
      role: 'process',
      x: 52,
      y: 24,
      details: {
        osOrType: 'Trojanized 109-Export Siemens S7 Communication Library',
        pidOrPort: '16 Hooked S7comm Exports · TCP/102',
        privilege: 'In-Process PLC Read/Write Interception',
        artifacts: [
          'Renames authentic signed Siemens s7otbxdx.dll to s7otbxsx.dll on disk',
          'Hooks s7blk_read, s7blk_write, s7blk_delete, and s7blk_findfirst exports',
          'Hides injected OB1/OB35/FC1874/DB890 blocks whenever an engineer inspects the PLC',
        ],
        description:
          'Counterfeit proxy library inserted between SIMATIC STEP 7 and the PLC bus to inject sabotage code while concealing modified blocks from engineers.',
      },
    },
    {
      id: 's7-315-plc',
      label: 'Siemens S7-315-2DP PLC',
      sublabel: '10.42.12.20:102 · OB1/OB35',
      role: 'server',
      x: 76,
      y: 24,
      details: {
        osOrType: 'Siemens SIMATIC S7-315-2DP Programmable Logic Controller',
        pidOrPort: 'ISO-TSAP TCP/102 · Profibus DP',
        privilege: 'Real-Time Centrifuge Cascade Control',
        artifacts: [
          'Main OB1 prepended with unconditional call UC FC1874 triggering sabotage state machine',
          'Cyclic 100 ms interrupt OB35 drives VFD converters: 1,064 Hz -> 1,410 Hz -> 2 Hz',
          'Data block DB890 records and replays 21 seconds of nominal telemetry to hide rotor stress',
        ],
        description:
          'Industrial PLC controlling Profibus DP Vacon and Fararo Paya frequency converters connected to high-speed centrifuge cascades.',
      },
    },
    {
      id: 'centrifuge-hmi',
      label: 'Centrifuge Rotor & WinCC',
      sublabel: '1,410 Hz Real / 1,064 Hz Fake',
      role: 'victim_host',
      x: 52,
      y: 66,
      details: {
        osOrType: 'High-Speed Centrifuge Cascade & WinCC SCADA Operator Console',
        pidOrPort: 'Profibus DP VFD + WinCC Tag Bus',
        privilege: 'Cyber-Physical Process Impact',
        artifacts: [
          'Physical rotor pushed to 1,410 Hz resonant overspeed (15 min) then slammed to 2 Hz (50 min)',
          'WinCC operator gauges display smooth replayed 1,064 Hz baseline from DB890 buffer',
          'Safety interlocks suppressed during sabotage intervals so operators see all green',
        ],
        description:
          'Physical centrifuge array undergoing destructive mechanical resonance while the SCADA gauge wall displays spoofed calm telemetry.',
      },
    },
    {
      id: 'ot-dfir-audit',
      label: 'OT Passive Tap & Clean Audit',
      sublabel: 'Golden STEP 7 Diff · SID 2011892',
      role: 'firewall_siem',
      x: 76,
      y: 66,
      details: {
        osOrType: 'Passive OT IDS Sensor & Clean Offline STEP 7 Verification Laptop',
        pidOrPort: 'Suricata TCP/102 + Block Hash Audit',
        privilege: 'Out-of-Band OT Integrity Verification',
        artifacts: [
          'Passive network tap flags unauthorized S7comm 0x1A RequestDownload frames on TCP/102',
          'Clean offline STEP 7 laptop diffs live PLC SRAM against sealed golden project backup',
          'Exposes OB1 UC FC1874 hook, OB35 sabotage block, DB890 replay loop, and s7otbxsx.dll',
        ],
        description:
          'Out-of-band OT forensic inspection comparing live controller SRAM and passive TCP/102 captures against an untrusted-host-free golden backup.',
      },
    },
  ],
  processTree: [
    {
      pid: 4,
      ppid: 0,
      name: 'System (mrxnet.sys / mrxcls.sys Signed Rootkit)',
      commandLine: '\\SystemRoot\\System32\\drivers\\mrxnet.sys (Stolen Realtek Cert)',
      user: 'NT AUTHORITY\\SYSTEM',
      integrity: 'SYSTEM',
      status: 'injected',
      activeFromStage: 1,
      apiCalls: [
        'IoCreateDevice + IRP_MJ_DIRECTORY_CONTROL hook hiding ~WTR*.tmp on USB',
        'Realtek Semiconductor Corp. stolen signature bypassing driver verification',
      ],
      memoryBlocks: [
        {
          address: '0x00001000',
          section: 'Golden Offline STEP 7 Backup · Clean OB1 (412 B) & Empty OB35',
          permissions: 'R-X',
          size: '4 KB',
          status: 'clean',
          description:
            'Signed factory SIMATIC STEP 7 project archive stored offline: OB1 executes standard cascade regulation at 1,064 Hz with no OB35 sabotage interrupt or DB890 replay table.',
          hexPreview: '70 70 01 01 00 00 01 9C 65 00 04 28 00 00 00 00  pp......e..(....',
        },
        {
          address: '0x00002800',
          section: 'Live S7-315 PLC SRAM · Hooked OB1 (UC FC1874) + OB35 + DB890',
          permissions: 'RWX',
          size: '16 KB',
          status: 'injected',
          description:
            'Compromised live PLC memory prepending UC FC1874 in OB1 and installing 100 ms cyclic interrupt OB35 + DB890 21-second replay buffer over TCP/102.',
          hexPreview: '65 00 07 52 05 82 00 02 04 28 44 42 38 39 30 00  e..R.....(DB890.',
        },
        {
          address: '0x10000000',
          section: 'ENG-STEP7-04 · Unsigned s7otbxdx.dll Proxy -> s7otbxsx.dll',
          permissions: 'R-X',
          size: '96 KB',
          status: 'patched',
          description:
            'Counterfeit 109-export Siemens DLL shim filtering s7blk_read responses so infected engineering workstations display clean golden code instead of injected OB35/FC1874.',
          hexPreview: '4D 5A 90 00 73 37 6F 74 62 78 73 78 2E 64 6C 6C  MZ..s7otbxsx.dll',
        },
      ],
    },
    {
      pid: 2644,
      ppid: 1420,
      name: 'S7tgtopx.exe (SIMATIC STEP 7 Manager)',
      commandLine: 'C:\\Program Files\\Siemens\\Step7\\S7BIN\\S7tgtopx.exe',
      user: 'OTCORP\\eng_operator',
      integrity: 'High',
      status: 'malicious',
      activeFromStage: 2,
      apiCalls: [
        'LoadLibraryW("s7otbxdx.dll") -> Loads Unsigned Stuxnet Proxy Shim',
        's7blk_write(OB1, OB35, FC1874, DB890) -> ISO-TSAP TCP/102 -> 10.42.12.20',
      ],
    },
    {
      pid: 3150,
      ppid: 2644,
      name: 'S7-315-2DP Runtime (OB1 -> UC FC1874 / OB35 Loop)',
      commandLine: 'PLC-CASCADE-01 CPU 6ES7 315-2 :: Profibus DP VFD Control',
      user: 'PLC_RUN_P',
      integrity: 'SYSTEM',
      status: 'injected',
      activeFromStage: 3,
      apiCalls: [
        'OB35 (100 ms): Set Vacon/Fararo Paya VFD 1,064 Hz -> 1,410 Hz (15m) -> 2 Hz (50m)',
        'DB890 Replay: Feed 21-second recorded 1,064 Hz sensor snapshot to WinCC HMI',
      ],
    },
  ],
  stages: [
    {
      index: 1,
      title: 'Air-Gap USB .LNK Exploit (CVE-2010-2568) & Stolen-Cert Kernel Rootkit',
      subtitle: 'Crafted Removable Media Bridges Isolated OT Floor & Loads Realtek-Signed mrxnet.sys',
      description:
        'A contractor plugs an infected USB drive into air-gapped workstation ENG-STEP7-04; Windows Explorer parses a crafted .LNK shortcut (CVE-2010-2568) and loads stolen Realtek-signed drivers mrxnet.sys and mrxcls.sys to hide payload files.',
      mitreTacticPhase: 1,
      mitreTechniqueId: 'T1091',
      mitreTechniqueName: 'Replication Through Removable Media (Air-Gap USB .LNK)',
      activeNodeIds: ['usb-airgap', 'step7-ews'],
      compromisedNodeIds: ['usb-airgap', 'step7-ews'],
      keySpecs: [
        { term: 'AIR-GAP VECTOR', value: 'USB .LNK Zero-Day (CVE-2010-2568 / MS10-046)' },
        { term: 'SIGNED ROOTKIT', value: 'mrxnet.sys + mrxcls.sys (Stolen Realtek Cert)' },
        { term: 'TELEMETRY', value: 'Sysmon Event ID 6 (DriverLoad) & EID 11' },
      ],
    },
    {
      index: 2,
      title: 'SIMATIC STEP 7 s7otbxdx.dll Proxy Hijack & 16-Export Interception',
      subtitle: 'Legitimate Siemens DLL Renamed to s7otbxsx.dll While Counterfeit Shim Mediates PLC Bus',
      description:
        'Stuxnet renames the authentic Siemens communication library s7otbxdx.dll to s7otbxsx.dll and places an unsigned 109-export proxy shim in System32, hooking s7blk_read and s7blk_write inside S7tgtopx.exe.',
      mitreTacticPhase: 4,
      mitreTechniqueId: 'T1574.001',
      mitreTechniqueName: 'Hijack Execution Flow: DLL Search Order / Proxy Hijacking',
      activeNodeIds: ['step7-ews', 's7otbxdx-shim'],
      compromisedNodeIds: ['usb-airgap', 'step7-ews', 's7otbxdx-shim'],
      keySpecs: [
        { term: 'HIJACKED LIBRARY', value: 's7otbxdx.dll (Unsigned Proxy) -> s7otbxsx.dll' },
        { term: 'HOOKED EXPORTS', value: 's7blk_read, s7blk_write, s7blk_delete, s7ag_read_szl' },
        { term: 'STEALTH EFFECT', value: 'Filters Rogue Blocks From STEP 7 Operator View' },
      ],
    },
    {
      index: 3,
      title: 'S7comm TCP/102 OB1/OB35 Block Injection & Centrifuge Resonance Sabotage',
      subtitle: 'Injected FC1874 & 100 ms OB35 Drive VFD Converters 1,064 Hz -> 1,410 Hz -> 2 Hz',
      description:
        'Over ISO-TSAP TCP/102, the proxy injects FC1874, DB890, and cyclic interrupt OB35 into Siemens S7-315-2DP and hooks OB1 via UC FC1874, pushing centrifuge frequency converters through destructive 1,410 Hz overspeed and 2 Hz stall cycles.',
      mitreTacticPhase: 7,
      mitreTechniqueId: 'T0831',
      mitreTechniqueName: 'Manipulation of Control (S7comm OB1/OB35 VFD Frequency Sabotage)',
      activeNodeIds: ['s7otbxdx-shim', 's7-315-plc', 'centrifuge-hmi'],
      compromisedNodeIds: ['usb-airgap', 'step7-ews', 's7otbxdx-shim', 's7-315-plc', 'centrifuge-hmi'],
      keySpecs: [
        { term: 'PROTOCOL & PORT', value: 'ISO-TSAP / S7comm TCP/102 (Func 0x1A Download)' },
        { term: 'INJECTED BLOCKS', value: 'OB1 Hook (UC FC1874) + OB35 (100 ms) + DB890' },
        { term: 'ROTOR STRESS', value: '1,064 Hz Normal -> 1,410 Hz (15m) -> 2 Hz (50m)' },
      ],
    },
    {
      index: 4,
      title: '21-Second DB890 HMI Telemetry Replay & Clean Offline Golden Backup Audit',
      subtitle: 'Spoofed Green 1,064 Hz Gauges Exposed by Passive S7comm Tap & Offline SRAM Block Diff',
      description:
        'While rotors fracture, DB890 loops 21 seconds of pre-recorded 1,064 Hz sensor data onto the WinCC HMI; only a clean offline engineering laptop and passive TCP/102 tap comparing live PLC SRAM against the golden STEP 7 backup expose the sabotage.',
      mitreTacticPhase: 7,
      mitreTechniqueId: 'T1692.002',
      mitreTechniqueName: 'Spoof Reporting Message & Out-of-Band OT Integrity Audit',
      activeNodeIds: ['s7-315-plc', 'centrifuge-hmi', 'ot-dfir-audit'],
      compromisedNodeIds: ['usb-airgap'],
      keySpecs: [
        { term: 'SPOOF BUFFER', value: 'DB890 Replays 21s Pre-Recorded 1,064 Hz Telemetry' },
        { term: 'OUT-OF-BAND DIFF', value: 'Clean Offline Laptop: Golden OB1 (412B) != Live (548B)' },
        { term: 'OT HARDENING', value: 'PLC Keyswitch RUN + Passive TCP/102 Suricata Tap' },
      ],
    },
  ],
  telemetry: STUXNET_ICS_TELEMETRY,
};

export const stepGuide: RawScenarioStepGuideData = {
  scenarioId: 'ics-stuxnet-step7-s7comm-plc-ob1-ob35-block-injection-audit',
  briefing: {
    headline: 'How a Hollow Brass Splitter Shim Wrecked High-Speed Rotors While Playing a Calm Recording to the Control Room',
    storyAnalogy:
      'Picture an air-gapped industrial centrifuge hall sealed behind thick steel walls, where an engineering desk connects by a heavy copper trunk line to a steel controller cabinet driving tall silver spinning rotors, while operators watch green speed needles on an overhead glass balcony. A contractor carries a glowing amber thumb drive across the threshold and plugs it into the desk, planting hidden cloaking plates that silence file warnings. Next, an invisible intruder slides a hollow brass splitter shim directly across the copper trunk cable, secretly feeding wild speedup and sudden stall instructions into the steel controller cabinet so the tall silver rotors shriek and shudder near destruction. All the while, a small recording tape inside the cabinet loops twenty-one seconds of calm green needle footage back up to the glass balcony until independent auditors walk in with a sealed offline golden blueprint binder and a passive copper line tap that exposes the counterfeit splitter and tampered wiring.',
    plainSummary:
      'In this scenario (T1574.001, Stuxnet SIMATIC STEP 7 Interception and PLC Audit) targeting air-gapped workstation ENG-STEP7-04 and cascade controller PLC-CASCADE-01, a cyber-physical worm bridges isolation to sabotage spinning centrifuges without alerting operators. The attack unfolds in one continuous arc: first crossing the air gap via a contractor USB shortcut exploit and stolen Realtek-signed drivers, then sliding an unsigned library proxy shim between the engineering software and the controller bus, then injecting rogue control logic over port 102 to drive rotors into destructive overspeed and stall cycles, and finally replaying twenty-one seconds of normal readings until an offline golden backup audit exposes the mismatch. Steps #1 through #4 walk every handoff end-to-end so defenders can detect host shim tampering, wire writes, and live controller drift.',
    diagramTopologySummary:
      'Six-node cyber-physical OT chain linking Contractor USB Drive (CVE-2010-2568), STEP 7 Engineering PC (ENG-STEP7-04), s7otbxdx.dll Proxy Shim (s7otbxsx.dll), Siemens S7-315-2DP PLC (TCP/102 OB1/OB35), Centrifuge Rotor & WinCC HMI (1,410 Hz vs 1,064 Hz Replay), and OT Passive Tap & Clean Audit.',
    documentedAdvisory:
      'Grounded in CISA ICS-ALERT-10-196-01 & ICSA-10-272-01, Symantec W32.Stuxnet Dossier, and MITRE ATT&CK Software S0603 / T1574.001 / ICS T0831.',
  },
  steps: [
    {
      stepNumber: 1,
      mitreId: 'T1091',
      plainTitle: 'Air-Gap USB .LNK Exploit & Stolen-Certificate Kernel Driver Load',
      storyAnalogy:
        'A contractor carries an amber thumb drive past the sealed steel air-gap door and slides it into the engineering desk slot. Merely opening the folder springs a rigged icon latch that bolts two forged-stamp steel cloaking plates onto the desk chassis, erasing every visible trace of the hidden courier files.',
      simpleExplanation:
        'Because high-security centrifuge networks are physically disconnected from the internet (an air-gapped OT perimeter), Stuxnet relies on removable USB flash media carried by maintenance contractors. When a user merely views the USB drive folder in Windows Explorer on ENG-STEP7-04 (10.42.8.15), a crafted .LNK shortcut exploits CVE-2010-2568 (a Windows Shell icon-parsing zero-day patched in MS10-046) to execute an embedded loader automatically without clicking any program.',
      howItWorksInPractice:
        'To remain undetected on the engineering workstation, the loader drops two kernel-mode rootkit drivers — mrxnet.sys and mrxcls.sys — digitally signed with stolen private keys belonging to Realtek Semiconductor Corp. (and JMicron in later variants). Once loaded into Ring 0, mrxnet.sys hooks file-system directory queries so the temporary ~WTR*.tmp payload files disappear completely from Explorer and standard command prompts.',
      diagramAlignment:
        'Follow Step #1 from Node 1 (Contractor USB Drive) into Node 2 (STEP 7 Engineering PC) via CVE-2010-2568 and Sysmon EID 6.',
      detectionAndEvidence:
        'Trigger critical Sigma alerts on Sysmon Event ID 6 (DriverLoad) for mrxnet.sys or mrxcls.sys, audit driver certificate revocation lists via WDAC, and require sanitized transfer kiosks for all OT USB media.',
    },
    {
      stepNumber: 2,
      mitreId: 'T1574.001',
      plainTitle: 'SIMATIC STEP 7 s7otbxdx.dll Proxy Hijack & Export Interception',
      storyAnalogy:
        'Once inside the engineering desk, the unseen mechanic unfastens the thick copper trunk cable heading toward the controller cabinet, shifts the factory brass connector aside under a fake label, and clamps a hollow counterfeit brass splitter shim right in the middle so every blueprint sent or inspected passes through hidden gears.',
      simpleExplanation:
        'Siemens SIMATIC STEP 7 (S7tgtopx.exe, PID 2644) communicates with S7-300 and S7-400 industrial controllers through a single core library: C:\\Windows\\System32\\s7otbxdx.dll. Stuxnet renames the genuine Siemens-signed library to s7otbxsx.dll and installs its own unsigned 109-export proxy DLL in place of s7otbxdx.dll (a classic DLL hijacking and API-forwarding interception technique).',
      howItWorksInPractice:
        'The counterfeit s7otbxdx.dll forwards 93 ordinary exports directly to s7otbxsx.dll so engineering software keeps working normally, while hooking 16 critical block-management routines including s7blk_read, s7blk_write, s7blk_delete, and s7blk_findfirst (the functions that read, write, delete and list program blocks). Whenever an engineer tries to inspect live code on the controller from an infected workstation, the shim filters out Stuxnet blocks and returns fake clean code.',
      diagramAlignment:
        'Follow Step #2 from Node 2 (STEP 7 Engineering PC) into Node 3 (s7otbxdx.dll Proxy Shim) where 16 S7 exports are intercepted.',
      detectionAndEvidence:
        'Alert via Sigma on Sysmon Event ID 7 (ImageLoad) whenever s7otbxdx.dll loads unsigned into S7tgtopx.exe or whenever s7otbxsx.dll appears in System32, backed by strict file-integrity hashing.',
    },
    {
      stepNumber: 3,
      mitreId: 'T0831',
      plainTitle: 'S7comm TCP/102 OB1/OB35 Injection & 1,410 Hz / 2 Hz Rotor Sabotage',
      storyAnalogy:
        'Through the rigged brass splitter, rogue punched timing cards drop straight down the copper cable into the steel controller cabinet. Every few weeks, the hidden timing card hijacks the main motor dial—spinning the tall silver centrifuge rotor wildly above its redline ceiling until steel rings shriek, then slamming the brake down to a crawl before returning to normal speed so metal fatigue fractures the shaft.',
      simpleExplanation:
        'Once the s7otbxdx.dll shim confirms a target Siemens S7-315-2DP controller (10.42.12.20:102) attached over Profibus DP to Vacon or Fararo Paya frequency converters running between 807 Hz and 1,210 Hz, it issues S7comm Function 0x1A telegrams (RequestDownload, the command that asks the controller to accept a new program block) over ISO-TSAP TCP port 102. It injects rogue function FC1874, data block DB890, and cyclic 100 ms interrupt OB35, then prepends an unconditional call (UC FC1874) to main organization block OB1.',
      howItWorksInPractice:
        'After waiting in silent observation mode to record baseline process data, OB35 periodically overrides the frequency converters (the drives that set how fast the rotors turn): pushing rotor speed from safe 1,064 Hz up to destructive resonant 1,410 Hz for 15 minutes, returning to 1,064 Hz for 27 days, and then plunging to 2 Hz for 50 minutes. These severe harmonic stresses crack delicate centrifuge rotors and degrade cascade pressure without leaving an obvious single explosion.',
      diagramAlignment:
        'Follow Step #3 from Node 3 (s7otbxdx.dll Proxy Shim) into Node 4 (Siemens S7-315-2DP PLC) and Node 5 (Centrifuge Rotor & WinCC).',
      detectionAndEvidence:
        'Monitor OT switches with Suricata SID 2011892 for unscheduled S7comm TCP/102 Function 0x1A RequestDownload telegrams targeting OB1/OB35, and keep physical PLC keyswitches locked in RUN rather than RUN-P.',
    },
    {
      stepNumber: 4,
      mitreId: 'T1692.002',
      plainTitle: '21-Second DB890 HMI Replay Spoofing & Clean Offline Golden Backup Audit',
      storyAnalogy:
        'Even while crimson heat ripples across the trembling silver rotor, a tiny brass tape loop inside the controller cabinet replays twenty-one seconds of calm green needle footage up to the operator balcony. The illusion shatters only when independent inspectors carry in a sealed offline golden blueprint binder and clamp a passive reading tap onto the copper line, proving the live cabinet wiring does not match the factory blueprint.',
      simpleExplanation:
        'To prevent control-room operators or automated safety shutoffs from noticing the 1,410 Hz overspeed, Stuxnet uses data block DB890 inside the S7-315 controller to record 21 seconds of healthy 1,064 Hz telemetry prior to each attack cycle. During sabotage, OB35 feeds that looped 21-second recording back to the WinCC operator screens (MITRE ICS T1692.002 — Spoof Reporting Message), keeping every gauge needle calm and green.',
      howItWorksInPractice:
        'Because any infected STEP 7 workstation running the s7otbxdx.dll shim lies when reading blocks back from the controller, incident responders must never trust the local engineering PC. Connecting a verified clean offline programming laptop directly to PLC-CASCADE-01 and hashing live SRAM blocks against the sealed golden STEP 7 project archive immediately exposes OB1 size growth (412 B golden vs. 548 B hooked with UC FC1874), unauthorized OB35/FC1874/DB890 blocks, and passive TCP/102 download records.',
      diagramAlignment:
        'Follow Step #4 across Node 4 (Siemens S7-315-2DP PLC), Node 5 (Centrifuge Rotor & WinCC), and Node 6 (OT Passive Tap & Clean Audit).',
      detectionAndEvidence:
        'Correlate Suricata SID 2011892, Zeek s7comm.log TCP/102 block-download telemetry, and Sysmon Event ID 7 unsigned s7otbxdx.dll alerts via KQL, verify live PLC block hashes from clean offline laptops, and deploy independent out-of-band vibration sensors.',
    },
  ],
};
