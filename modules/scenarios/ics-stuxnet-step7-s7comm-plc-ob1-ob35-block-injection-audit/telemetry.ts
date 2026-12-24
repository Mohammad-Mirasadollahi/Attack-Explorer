import type { TelemetryEvent } from '../types';

export const STUXNET_ICS_TELEMETRY: TelemetryEvent[] = [
  {
    id: 'stux-log-1',
    no: 1,
    stageIndex: 1,
    timestamp: '00:00.140',
    sourceNodeId: 'usb-airgap',
    targetNodeId: 'step7-ews',
    sourceLabel: 'Removable USB Drive (E:\\)',
    targetLabel: 'ENG-STEP7-04 (10.42.8.15)',
    sourceType: 'SYSMON',
    protocolOrEventId: 'Sysmon EID 6 & 11 (LNK CVE-2010-2568 + mrxnet.sys)',
    shortAction: 'USB LNK DROP & SIGNED ROOTKIT',
    info: 'Air-gapped STEP 7 workstation renders crafted .LNK shortcut (CVE-2010-2568), loads Realtek-signed mrxnet.sys and mrxcls.sys kernel drivers, and conceals dropped files on removable media',
    sizeOrCode: 'CVE-2010-2568',
    severity: 'CRITICAL',
    mitreId: 'T1091',
    explanation:
      'Stuxnet bridges the physical OT air gap via infected contractor USB media using the Windows Shell .LNK icon-loading zero-day (CVE-2010-2568), then establishes stealth persistence with stolen Realtek Semiconductor code-signing certificates.',
    rawLog: `Sysmon EventID=6 (DriverLoad) | Host=ENG-STEP7-04.ot.local
ImageLoaded=C:\\Windows\\System32\\drivers\\mrxnet.sys
Signed=true | Signature=Realtek Semiconductor Corp. (Revoked Stolen Cert)
Hashes=SHA256=D9C0A639757D2C6E76F49A8E34848B1A9B3E95F1C8B40F34A2D0C55D821923C1
Trigger=Explorer.exe parsed E:\\~WTR4141.tmp via crafted .LNK Control Panel shortcut (CVE-2010-2568)`,
    detectionRule: {
      type: 'SIGMA',
      title: 'Stuxnet Stolen Realtek/JMicron Signed Driver Load or USB .LNK Shell Exploit',
      ruleCode: `title: Stuxnet Kernel Driver Load (mrxnet.sys / mrxcls.sys)
status: stable
logsource:
  product: windows
  category: driver_load
detection:
  selection_driver:
    ImageLoaded|endswith:
      - '\\mrxnet.sys'
      - '\\mrxcls.sys'
  selection_cert:
    Signature|contains:
      - 'Realtek Semiconductor'
      - 'JMicron Technology'
    ImageLoaded|contains: '\\drivers\\mrx'
  condition: selection_driver or selection_cert
level: critical`,
      mitigation:
        'Enforce USB port physical locks and media sanitization kiosks on OT engineering workstations, block revoked certificates via WDAC, and patch MS10-046 (CVE-2010-2568).',
    },
  },
  {
    id: 'stux-log-2',
    no: 2,
    stageIndex: 2,
    timestamp: '00:01.320',
    sourceNodeId: 'step7-ews',
    targetNodeId: 's7otbxdx-shim',
    sourceLabel: 'S7tgtopx.exe (SIMATIC STEP 7)',
    targetLabel: 'C:\\Windows\\System32\\s7otbxdx.dll (Proxy)',
    sourceType: 'SYSMON',
    protocolOrEventId: 'Sysmon EID 7 & 11 (DLL Proxy Rename)',
    shortAction: 'S7OTBXDX.DLL PROXY HIJACK',
    info: 'Stuxnet renames legitimate Siemens library s7otbxdx.dll to s7otbxsx.dll and installs a 109-export proxy DLL intercepting s7blk_read, s7blk_write, and s7ag_write_szl calls',
    sizeOrCode: '109 EXPORTS',
    severity: 'CRITICAL',
    mitreId: 'T1574.001',
    explanation:
      'SIMATIC STEP 7 relies on s7otbxdx.dll for every communication session with Siemens S7-300/400 PLCs. By renaming the authentic DLL to s7otbxsx.dll and proxying 16 critical exports, Stuxnet mediates all PLC block reads and writes while forwarding benign calls seamlessly.',
    rawLog: `Sysmon EventID=11 (FileCreate) | Host=ENG-STEP7-04.ot.local
TargetFilename=C:\\Windows\\System32\\s7otbxsx.dll (Renamed Legitimate Siemens Binary)
Sysmon EventID=7 (ImageLoad) | Image=C:\\Program Files\\Siemens\\Step7\\S7BIN\\S7tgtopx.exe (PID 2644)
ImageLoaded=C:\\Windows\\System32\\s7otbxdx.dll | Signed=false (Unsigned Proxy Shim)
HookedExports=s7blk_read, s7blk_write, s7blk_delete, s7blk_findfirst, s7ag_read_szl`,
    detectionRule: {
      type: 'SIGMA',
      title: 'SIMATIC STEP 7 s7otbxdx.dll Unsigned Proxy Replacement & s7otbxsx.dll Rename',
      ruleCode: `title: Siemens STEP 7 s7otbxdx.dll Proxy Interception (Stuxnet T1574.001)
status: stable
logsource:
  product: windows
  category: image_load
detection:
  selection_proxy:
    ImageLoaded|endswith: '\\s7otbxdx.dll'
    Signed: 'false'
  selection_rename:
    ImageLoaded|endswith: '\\s7otbxsx.dll'
  condition: selection_proxy or selection_rename
level: critical`,
      mitigation:
        'Enable file-integrity monitoring and Authenticode allowlisting on C:\\Windows\\System32\\s7otbxdx.dll and all SIMATIC STEP 7 binaries.',
    },
  },
  {
    id: 'stux-log-3',
    no: 3,
    stageIndex: 3,
    timestamp: '00:03.410',
    sourceNodeId: 's7otbxdx-shim',
    targetNodeId: 's7-315-plc',
    sourceLabel: 'ENG-STEP7-04 (10.42.8.15)',
    targetLabel: 'PLC-CASCADE-01 (10.42.12.20:102)',
    sourceType: 'IDS_ALERT',
    protocolOrEventId: 'S7comm / ISO-TSAP TCP/102 (Block Download)',
    shortAction: 'OB1 / OB35 BLOCK INJECTION',
    info: 'Rogue S7comm RequestDownload telegrams inject FC1874, DB890, and 100 ms cyclic interrupt OB35 into Siemens S7-315-2DP, stepping VFD rotor frequency 1,064 Hz -> 1,410 Hz -> 2 Hz',
    sizeOrCode: 'TCP/102 · OB35',
    severity: 'CRITICAL',
    mitreId: 'T0831',
    explanation:
      'After verifying target CPU 6ES7 315-2 and Profibus slave Vacon/Fararo Paya frequency converters operating between 807 Hz and 1,210 Hz, Stuxnet injects OB35 and hooks OB1 via UC FC1874 to drive centrifuges through destructive resonant speeds.',
    rawLog: `Suricata OT Alert | SID:2011892 | ET SCADA S7comm Unauthorized OB1/OB35 Block Write
SRC=10.42.8.15:51408 -> DST=10.42.12.20:102 PROTO=TCP (COTP / S7comm Job=0x01)
Function=0x1A RequestDownload | BlockType=OB35 (0x08) + FC1874 (0x0C) + DB890 (0x0A)
ProfibusDP_Target=Vacon/FararoPaya_VFD | FreqProfile=1064Hz -> 1410Hz (15m) -> 2Hz (50m) -> 1064Hz`,
    detectionRule: {
      type: 'SURICATA',
      title: 'Unauthorized S7comm TCP/102 PLC Block Download (OB1 / OB35 / FC1874)',
      ruleCode: `alert tcp $EWS_NET any -> $PLC_NET 102 (msg:"OT S7comm PLC Block Download (OB1/OB35 Injection)"; flow:established,to_server; content:"|03 00|"; depth:2; content:"|32 01|"; distance:4; content:"|1a|"; within:12; sid:2011892; rev:3; classtype:attempted-admin;)`,
      mitigation:
        'Keep physical S7-315 PLC keyswitches in RUN (not RUN-P) during production, enforce change-window ACLs on TCP/102, and alert on all S7comm 0x1A RequestDownload frames.',
    },
  },
  {
    id: 'stux-log-4',
    no: 4,
    stageIndex: 4,
    timestamp: '00:05.890',
    sourceNodeId: 's7-315-plc',
    targetNodeId: 'ot-dfir-audit',
    sourceLabel: 'PLC-CASCADE-01 (DB890 Replay) & WinCC HMI',
    targetLabel: 'OT Passive Tap & Offline Golden STEP 7 Audit',
    sourceType: 'IDS_ALERT',
    protocolOrEventId: 'S7comm Block Hash Diff + HMI Replay Audit',
    shortAction: '21S REPLAY CAUGHT & GOLDEN DIFF',
    info: 'DB890 replays 21 seconds of pre-recorded 1,064 Hz telemetry to hide physical rotor fracture until offline STEP 7 golden backup comparison exposes forged OB1/OB35 blocks and s7otbxdx.dll proxy',
    sizeOrCode: 'HASH MISMATCH',
    severity: 'INFO',
    mitreId: 'T1692.002',
    explanation:
      'Because s7otbxdx.dll strips rogue blocks whenever an infected workstation reads from the PLC, only a clean offline engineering laptop comparing live PLC SRAM block checksums against the golden offline STEP 7 archive exposes the rootkit.',
    rawLog: `OT DFIR Audit | Host=CLEAN-AUDIT-PG01 -> Target=PLC-CASCADE-01 (10.42.12.20:102)
Comparison=Live_PLC_SRAM vs Offline_Golden_STEP7_Backup.s7p
MISMATCH_1: OB1 Size Golden=412B != Live=548B (Prepended UC FC1874 Hook)
MISMATCH_2: OB35 Golden=ABSENT != Live=PRESENT (100ms Sabotage + DB890 21s Replay Loop)
MISMATCH_3: ENG-STEP7-04 s7otbxdx.dll Unsigned Proxy -> Forwarding to s7otbxsx.dll`,
    detectionRule: {
      type: 'KQL',
      title: 'OT Passive Sensor S7comm Block Modification & Telemetry Flatline Replay Audit',
      ruleCode: `OTNetworkEvents
| where Protocol == "S7comm" and DestinationPort == 102
| where FunctionCode in ("0x1A", "0x1B", "0x1C") or BlockName in ("OB1", "OB35", "DB890", "FC1874")
| project Timestamp, SourceIP, DestinationIP, FunctionCode, BlockName, ChangeTicketId
| where isempty(ChangeTicketId)`,
      mitigation:
        'Perform periodic PLC block-hash audits from an isolated, read-verified clean programming device and correlate passive OT tap telemetry against physical vibration sensors outside the PLC bus.',
    },
  },
];
