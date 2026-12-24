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

const SCENARIO_ID = 'ics-stuxnet-step7-s7comm-plc-ob1-ob35-block-injection-audit';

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

export const STUXNET_TECHNICAL_BOARDS: Partial<Record<Section3DKey, TechnicalBoardDescriptor>> = {
  briefing: makeOrthogonalBoard({
    sectionKey: 'briefing',
    boardBadge: 'TECH BOARD · FULL OT KILL CHAIN',
    title: 'Stuxnet End-to-End: USB Air-Gap -> s7otbxdx.dll Proxy -> S7comm OB1/OB35 -> 21s Replay & Audit',
    subtitle: 'Four cyber-physical OT handoffs from contractor USB media to S7-315-2DP centrifuge sabotage.',
    chalkHint: 'Hover any chalk node for CVE-2010-2568, s7otbxdx.dll proxy hooks, VFD 1,410 Hz sabotage, and golden backup diff.',
    header: 'STUXNET (MITRE S0603 / CISA ICSA-10-272-01) · CYBER-PHYSICAL OT ARCHITECTURE',
    footer: 'Primary Sources: CISA ICS-ALERT-10-196-01, Symantec W32.Stuxnet Dossier & MITRE ATT&CK S0603',
    p: 'stxb',
    r1: [
      { id: 'stxb-usb', label: 'Air-Gap USB Drive\nCVE-2010-2568 .LNK\nmrxnet.sys (Realtek)', stroke: PAL.amber, fill: PAL.amberFill, tip: { kind: 'process', title: 'Air-Gap Delivery', module: 'ENG-STEP7-04', fields: [{ key: 'Exploit', value: 'CVE-2010-2568 .LNK' }], explain: 'Bridges isolated OT network and drops stolen Realtek-signed rootkit drivers.' } },
      { id: 'stxb-dll', label: 's7otbxdx.dll Proxy\nRenamed -> s7otbxsx.dll\n16 Hooked S7 Exports', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'api', title: 'STEP 7 DLL Proxy', module: 'S7tgtopx.exe PID 2644', fields: [{ key: 'Hooks', value: 's7blk_read / s7blk_write' }], explain: 'Mediates all STEP 7 to PLC telegrams and conceals injected blocks from engineers.' } },
      { id: 'stxb-plc', label: 'S7-315-2DP PLC\nTCP/102 Func 0x1A\nOB1 Hook + OB35', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'network', title: 'S7comm Block Injection', module: '10.42.12.20:102', fields: [{ key: 'Blocks', value: 'OB1, OB35, FC1874, DB890' }], explain: 'Drives Vacon/Fararo Paya VFDs 1,064 Hz -> 1,410 Hz -> 2 Hz to stress rotors.' } },
    ],
    a12: { cap: 'Hijack DLL', stroke: PAL.amber },
    a23: { cap: 'S7comm 0x1A', stroke: PAL.crimson },
    a34: { cap: '21s Replay', stroke: PAL.sky },
    a45: { cap: 'Clean Diff', stroke: PAL.emerald },
    r2Right: { id: 'stxb-hmi', label: 'WinCC HMI & Rotor\n1,410 Hz Physical Stress\n1,064 Hz Spoofed DB890', stroke: PAL.sky, fill: PAL.skyFill, tip: { kind: 'network', title: '21s Replay Illusion', module: 'DB890 -> WinCC', fields: [{ key: 'Spoof', value: '21s Nominal Loop' }], explain: 'Replays calm green 1,064 Hz sensor data while centrifuges fracture physically.' } },
    r2Mid: { id: 'stxb-aud', label: 'Clean Offline Audit\nGolden STEP 7 Hash Diff\nPassive TCP/102 Tap', stroke: PAL.emerald, fill: PAL.emeraldFill, tip: { kind: 'detect', title: 'Out-of-Band OT DFIR', module: 'CLEAN-AUDIT-PG01', fields: [{ key: 'Proof', value: 'OB1 412B != 548B' }], explain: 'Bypasses infected s7otbxdx.dll to verify raw PLC SRAM against golden offline backup.' } },
    stickyBox: { id: 'stxb-note', label: 'OT TRUST BOUNDARY LESSON:\nNever verify a PLC from the same\nSTEP 7 workstation that programs\nit — s7otbxdx.dll hides injected\nOB1/OB35 blocks on readback!', tip: { kind: 'note', title: 'Out-of-Band Verification', module: 'CISA ICSA-10-272-01', fields: [{ key: 'Rule', value: 'Clean Offline Laptop' }], explain: 'Always audit PLC logic checksums from an isolated read-verified device plus passive tap.' } },
  }),

  'step-1': makeOrthogonalBoard({
    sectionKey: 'step-1',
    boardBadge: 'TECH BOARD · STEP #1',
    title: 'Step #1 · Air-Gap USB .LNK Exploit (CVE-2010-2568) & Stolen Realtek Rootkit',
    subtitle: 'Zero-click Windows Shell .LNK execution crossing physical air gap onto ENG-STEP7-04.',
    chalkHint: 'Hover any box for CVE-2010-2568 .LNK loading, Realtek certificate abuse, and Sysmon EID 6.',
    header: 'STEP #1 · USB AIR-GAP BRIDGE & SIGNED KERNEL ROOTKIT (T1091)',
    footer: 'Detection: Sysmon EID 6 DriverLoad (mrxnet.sys / mrxcls.sys) + MS10-046 + USB Kiosk Sanitization',
    p: 'stx1',
    r1: [
      { id: 'stx1-usb', label: 'Contractor USB (E:\\)\nCrafted .LNK Shortcut\n~WTR4141.tmp Payload', stroke: PAL.amber, fill: PAL.amberFill, tip: { kind: 'process', title: 'Removable Media Vector', module: 'E:\\ Folder', fields: [{ key: 'CVE', value: 'CVE-2010-2568' }], explain: 'Crafted Control Panel .LNK forces Explorer.exe to load an attacker DLL on folder view.' } },
      { id: 'stx1-exp', label: 'Windows Explorer\nShell Icon Parser\nZero-Click DLL Load', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'api', title: 'MS10-046 LNK Flaw', module: 'shell32.dll', fields: [{ key: 'Trigger', value: 'Icon Render' }], explain: 'Executes unsigned stage-1 loader automatically without double-clicking an EXE.' } },
      { id: 'stx1-drv', label: 'Ring 0 Rootkit Drivers\nmrxnet.sys / mrxcls.sys\nStolen Realtek Cert', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'api', title: 'Signed Rootkit Persistence', module: 'System32\\drivers', fields: [{ key: 'Signer', value: 'Realtek (Stolen)' }], explain: 'Valid stolen Authenticode signature bypasses kernel driver signing enforcement.' } },
    ],
    a12: { cap: 'View Folder', stroke: PAL.amber },
    a23: { cap: 'Load Ring 0', stroke: PAL.crimson },
    a34: { cap: 'Hide Files', stroke: PAL.sky },
    a45: { cap: 'Sysmon 6 Hit', stroke: PAL.emerald },
    r2Right: { id: 'stx1-hid', label: 'IRP Directory Hook\nHides ~WTR*.tmp Files\nSilent USB Propagation', stroke: PAL.sky, fill: PAL.skyFill, tip: { kind: 'process', title: 'USB Stealth Cloaking', module: 'mrxnet.sys', fields: [{ key: 'Hook', value: 'IRP_MJ_DIRECTORY_CONTROL' }], explain: 'Filters Stuxnet files from directory listings so contractors see a clean drive.' } },
    r2Mid: { id: 'stx1-det', label: 'OT USB Kiosk & WDAC\nSysmon EID 6 Alert\nRevoke Stolen Certs', stroke: PAL.emerald, fill: PAL.emeraldFill, tip: { kind: 'detect', title: 'Air-Gap Defense', module: 'Sigma + WDAC', fields: [{ key: 'Rule', value: 'mrxnet.sys / mrxcls.sys' }], explain: 'Block untrusted removable media and alert immediately on unexpected driver loads.' } },
    stickyBox: { id: 'stx1-note', label: 'AIR-GAP MYTH:\nDisconnected OT networks are still\nreachable through maintenance USB\ndrives, vendor laptops, and\ncontractor firmware updates.', tip: { kind: 'note', title: 'Removable Media Policy', module: 'MITRE T1091', fields: [{ key: 'Control', value: 'Sanitization Kiosk' }], explain: 'Enforce physical USB port locks and dedicated scanning kiosks before OT floor entry.' } },
  }),

  'step-2': makeOrthogonalBoard({
    sectionKey: 'step-2',
    boardBadge: 'TECH BOARD · STEP #2',
    title: 'Step #2 · SIMATIC STEP 7 s7otbxdx.dll Proxy Interception (T1574.001)',
    subtitle: 'Renaming legitimate s7otbxdx.dll to s7otbxsx.dll to hook 16 PLC communication exports.',
    chalkHint: 'Hover any box for the 109-export proxy shim, hooked s7blk_read/write routines, and Sysmon EID 7.',
    header: 'STEP #2 · STEP 7 DLL PROXY SHIM & S7COMM INTERCEPTION (T1574.001)',
    footer: 'Detection: Sysmon EID 7 Unsigned s7otbxdx.dll Load + File Integrity Alert on s7otbxsx.dll',
    p: 'stx2',
    r1: [
      { id: 'stx2-s7', label: 'SIMATIC STEP 7\nS7tgtopx.exe (PID 2644)\nCalls s7otbxdx.dll', stroke: PAL.sky, fill: PAL.skyFill, tip: { kind: 'process', title: 'Engineering Software', module: 'S7tgtopx.exe', fields: [{ key: 'Target', value: 'System32\\s7otbxdx.dll' }], explain: 'Loads s7otbxdx.dll to read, compile, and download PLC blocks over S7comm.' } },
      { id: 'stx2-sh', label: 'Unsigned Proxy Shim\ns7otbxdx.dll (109 Exp)\n16 Hooked Functions', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'api', title: 'Counterfeit Splitter Shim', module: 'System32\\s7otbxdx.dll', fields: [{ key: 'Hooks', value: 's7blk_read / s7blk_write' }], explain: 'Intercepts block writes to inject payload and strips rogue blocks on readback.' } },
      { id: 'stx2-og', label: 'Renamed Genuine DLL\ns7otbxsx.dll (Signed)\n93 Forwarded Calls', stroke: PAL.amber, fill: PAL.amberFill, tip: { kind: 'api', title: 'Forwarded Legitimate DLL', module: 'System32\\s7otbxsx.dll', fields: [{ key: 'Status', value: 'Renamed Original' }], explain: 'Preserves normal STEP 7 stability so engineers never suspect broken tooling.' } },
    ],
    a12: { cap: 'LoadLibraryW', stroke: PAL.sky },
    a23: { cap: 'Forward 93', stroke: PAL.amber },
    a34: { cap: 'Filter Read', stroke: PAL.crimson },
    a45: { cap: 'Sysmon 7 Catch', stroke: PAL.emerald },
    r2Right: { id: 'stx2-fl', label: 'Readback Cloaking\ns7blk_findfirst Filter\nHides OB35 / FC1874', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'api', title: 'Engineering Blindness', module: 's7blk_read hook', fields: [{ key: 'Mask', value: 'Returns Fake Clean OB1' }], explain: 'Hides injected PLC blocks whenever an engineer inspects the controller via STEP 7.' } },
    r2Mid: { id: 'stx2-dt', label: 'Sysmon EID 7 & FIM\nUnsigned s7otbxdx.dll\ns7otbxsx.dll Alert', stroke: PAL.emerald, fill: PAL.emeraldFill, tip: { kind: 'detect', title: 'DLL Integrity Audit', module: 'Sigma + FIM', fields: [{ key: 'Check', value: 'Signed == false' }], explain: 'Verify Authenticode signatures and SHA-256 hashes of Siemens system DLLs.' } },
    stickyBox: { id: 'stx2-note', label: 'WHY PROXYING BEATS PATCHING:\nBy forwarding 93 untouched exports\nto s7otbxsx.dll, Stuxnet never\ncrashes STEP 7 while silently\ncontrolling all 16 PLC block APIs.', tip: { kind: 'note', title: 'Proxy DLL Craft', module: 'Symantec Dossier', fields: [{ key: 'Exports', value: '16 Hooked / 93 Forwarded' }], explain: 'Full export-table forwarding keeps industrial engineering suites running smoothly.' } },
  }),

  'step-3': makeOrthogonalBoard({
    sectionKey: 'step-3',
    boardBadge: 'TECH BOARD · STEP #3',
    title: 'Step #3 · S7comm TCP/102 OB1/OB35 Injection & 1,410 Hz / 2 Hz Rotor Sabotage',
    subtitle: 'Target-verified S7-315-2DP logic modification driving Vacon/Fararo Paya VFDs into resonance.',
    chalkHint: 'Hover any box for S7comm 0x1A download, OB1 UC FC1874 hook, OB35 100 ms interrupt, and Suricata SID 2011892.',
    header: 'STEP #3 · S7COMM TCP/102 BLOCK INJECTION & VFD FREQUENCY SABOTAGE (T0831)',
    footer: 'Detection: Suricata SID 2011892 S7comm 0x1A Download + Physical PLC RUN Keyswitch Enforcement',
    p: 'stx3',
    r1: [
      { id: 'stx3-chk', label: 'Target Fingerprint\nCPU 6ES7 315-2\nVFD 807..1,210 Hz', stroke: PAL.sky, fill: PAL.skyFill, tip: { kind: 'network', title: 'Strict Target Gating', module: 's7ag_read_szl', fields: [{ key: 'Drives', value: 'Vacon / Fararo Paya' }], explain: 'Only injects sabotage logic if exact PLC model and VFD frequency range match.' } },
      { id: 'stx3-inj', label: 'S7comm TCP/102\nFunc 0x1A Download\nOB1 + OB35 + FC1874', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'network', title: 'PLC Logic Injection', module: '10.42.12.20:102', fields: [{ key: 'Hook', value: 'OB1 -> UC FC1874' }], explain: 'Downloads malicious blocks over ISO-TSAP TCP/102 into S7-315-2DP SRAM.' } },
      { id: 'stx3-vfd', label: 'Profibus DP Sabotage\n1,064 -> 1,410 Hz (15m)\n-> 2 Hz (50m) Cycle', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'process', title: 'Physical Rotor Stress', module: 'OB35 (100 ms)', fields: [{ key: 'Resonance', value: '1,410 Hz Overspeed' }], explain: 'Pushes centrifuge rotors through resonant frequencies to induce mechanical fatigue.' } },
    ],
    a12: { cap: 'Match -> Inject', stroke: PAL.crimson },
    a23: { cap: 'Profibus DP', stroke: PAL.crimson },
    a34: { cap: 'TCP/102 Tap', stroke: PAL.amber },
    a45: { cap: 'Keyswitch RUN', stroke: PAL.emerald },
    r2Right: { id: 'stx3-ids', label: 'Passive OT Sensor\nSuricata SID 2011892\nS7comm 0x1A Alert', stroke: PAL.amber, fill: PAL.amberFill, tip: { kind: 'detect', title: 'S7comm IDS Alert', module: 'Suricata OT', fields: [{ key: 'Signature', value: 'SID 2011892 (0x1A)' }], explain: 'Flags unscheduled PLC block downloads on TCP/102 outside change windows.' } },
    r2Mid: { id: 'stx3-key', label: 'Physical PLC Defense\nKeyswitch = RUN Mode\nTCP/102 ACL Whitelist', stroke: PAL.emerald, fill: PAL.emeraldFill, tip: { kind: 'detect', title: 'Hardware Write Lock', module: 'S7-315 Front Key', fields: [{ key: 'Mode', value: 'RUN (Not RUN-P)' }], explain: 'Physical RUN mode blocks remote S7comm logic downloads at the controller hardware.' } },
    stickyBox: { id: 'stx3-note', label: 'RESONANCE ENGINEERING:\nRather than one instant crash,\nStuxnet alternated 1,410 Hz (15m)\nand 2 Hz (50m) weeks apart to look\nlike ordinary mechanical wear.', tip: { kind: 'note', title: 'Stealth Physical Wear', module: 'MITRE ICS T0831', fields: [{ key: 'Normal', value: '1,064 Hz Baseline' }], explain: 'Intermittent resonant speed spikes disguise cyber sabotage as hardware defects.' } },
  }),

  'step-4': makeOrthogonalBoard({
    sectionKey: 'step-4',
    boardBadge: 'TECH BOARD · STEP #4',
    title: 'Step #4 · 21-Second DB890 HMI Replay & Clean Offline Golden Backup Audit',
    subtitle: 'Exposing spoofed green 1,064 Hz SCADA gauges with out-of-band SRAM block hashing.',
    chalkHint: 'Hover any box for DB890 21-second replay, WinCC spoofing, and clean offline golden backup verification.',
    header: 'STEP #4 · 21S TELEMETRY REPLAY SPOOFING & OUT-OF-BAND OT AUDIT (T1692.002)',
    footer: 'Defense: Clean Offline STEP 7 Hash Audit + Independent Out-of-Band Vibration Sensors + KQL TCP/102 Hunt',
    p: 'stx4',
    r1: [
      { id: 'stx4-rec', label: 'DB890 Replay Buffer\n21s Pre-Recorded Loop\n1,064 Hz Healthy Data', stroke: PAL.amber, fill: PAL.amberFill, tip: { kind: 'process', title: 'Pre-Attack Recording', module: 'S7-315 DB890', fields: [{ key: 'Window', value: '21 Seconds Looped' }], explain: 'Captures real baseline process readings before triggering overspeed sabotage.' } },
      { id: 'stx4-hmi', label: 'WinCC SCADA Wall\nDisplays Calm 1,064 Hz\nAlarms Suppressed', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'network', title: 'Spoofed Reporting', module: 'MITRE ICS T1692.002', fields: [{ key: 'Effect', value: 'Operators Blinded' }], explain: 'Loops recorded green sensor tags so control-room staff see zero anomalies.' } },
      { id: 'stx4-lap', label: 'Clean Offline Laptop\nBypasses s7otbxdx.dll\nRaw PLC SRAM Read', stroke: PAL.sky, fill: PAL.skyFill, tip: { kind: 'detect', title: 'Trusted Audit Host', module: 'CLEAN-AUDIT-PG01', fields: [{ key: 'Method', value: 'Direct Clean Read' }], explain: 'Uses a verified non-infected engineering device so the proxy shim cannot lie.' } },
    ],
    a12: { cap: 'Loop 21s', stroke: PAL.amber },
    a23: { cap: 'Out-of-Band', stroke: PAL.sky },
    a34: { cap: 'Hash Diff', stroke: PAL.emerald },
    a45: { cap: 'Restore PLC', stroke: PAL.emerald },
    r2Right: { id: 'stx4-dif', label: 'Golden Backup Diff\nOB1 412B != 548B\nOB35 + DB890 Caught', stroke: PAL.emerald, fill: PAL.emeraldFill, tip: { kind: 'detect', title: 'Forensic Proof', module: 'Golden .s7p Diff', fields: [{ key: 'Result', value: '3 Tampered Blocks' }], explain: 'Exposes prepended UC FC1874 hook, unauthorized OB35 interrupt, and DB890.' } },
    r2Mid: { id: 'stx4-rem', label: 'OT Containment\nReflash Clean Backup\nIndependent Vibration', stroke: PAL.emerald, fill: PAL.emeraldFill, tip: { kind: 'detect', title: 'Resilient OT Architecture', module: 'Safety Independence', fields: [{ key: 'Control', value: 'Out-of-Band Sensors' }], explain: 'Separate physical vibration monitors outside the PLC bus defeat telemetry replay.' } },
    stickyBox: { id: 'stx4-note', label: 'HOW TO DEFEAT REPLAY SPOOFING:\nPair periodic offline golden PLC\nblock-hash audits with physical\nsafety sensors wired independently\nof the S7-315 Profibus loop.', tip: { kind: 'note', title: 'Independent Safety Layer', module: 'CISA ICS Guidance', fields: [{ key: 'Audit', value: 'Golden Hash + Passive Tap' }], explain: 'Out-of-band sensors and passive TCP/102 monitoring break cyber-physical deception.' } },
  }),

  'memory-forensics': makeOrthogonalBoard({
    sectionKey: 'memory-forensics',
    boardBadge: 'TECH BOARD · PLC SRAM & DLL FORENSICS',
    title: 'Memory Forensics · Clean Offline STEP 7 Backup vs. Live Tampered S7-315 SRAM & Proxy DLL',
    subtitle: 'Three-way forensic proof exposing OB1 UC FC1874 hook, OB35/DB890 injection, and s7otbxdx.dll proxy.',
    chalkHint: 'Hover any box for clean golden OB1 bytes, live SRAM OB35/DB890 mismatch, and s7otbxsx.dll forwarding.',
    header: 'PLC SRAM & DLL FORENSICS · GOLDEN ARCHIVE VS. LIVE TAMPERED CONTROLLER',
    footer: 'Forensic Proof: Golden OB1 (412B) != Live OB1 (548B UC FC1874) + Unsigned s7otbxdx.dll -> s7otbxsx.dll',
    p: 'stxm',
    r1: [
      { id: 'stxm-gld', label: '1 · Golden STEP 7 Backup\nOB1 Clean (412 Bytes)\nOB35 Absent · 1,064 Hz', stroke: PAL.emerald, fill: PAL.emeraldFill, tip: { kind: 'memory', title: 'Clean Baseline Archive', module: 'Offline Golden .s7p', fields: [{ key: 'OB1 Size', value: '412 Bytes (Clean)' }], explain: 'Factory-verified offline project containing standard cascade control only.' } },
      { id: 'stxm-ram', label: '2 · Live S7-315 SRAM\nOB1 548B (UC FC1874)\nOB35 + DB890 Replay', stroke: PAL.crimson, fill: PAL.crimsonFill, tip: { kind: 'memory', title: 'Injected PLC Memory', module: '0x00002800 SRAM', fields: [{ key: 'Injected', value: 'OB35, FC1874, DB890' }], explain: 'Live controller memory containing resonant VFD sabotage and 21s HMI loop.' } },
      { id: 'stxm-dll', label: '3 · Host s7otbxdx.dll\nUnsigned Proxy (96 KB)\nForwards -> s7otbxsx.dll', stroke: PAL.amber, fill: PAL.amberFill, tip: { kind: 'memory', title: 'Tampered Host Library', module: '0x10000000 System32', fields: [{ key: 'Forward', value: 's7otbxsx.dll' }], explain: 'Unsigned proxy DLL concealing live PLC modifications from infected STEP 7 hosts.' } },
    ],
    a12: { cap: 'Byte Diff', stroke: PAL.crimson },
    a23: { cap: 'Hides Diff', stroke: PAL.amber },
    a34: { cap: 'Clean PG01', stroke: PAL.sky },
    a45: { cap: '3 Proofs Hit', stroke: PAL.emerald },
    r2Right: { id: 'stxm-pg', label: 'Clean Offline PG01\nDirect S7comm Read\nBypasses Proxy Shim', stroke: PAL.sky, fill: PAL.skyFill, tip: { kind: 'detect', title: 'Unfiltered Readback', module: 'CLEAN-AUDIT-PG01', fields: [{ key: 'Trust', value: 'Air-Gapped Clean OS' }], explain: 'Reads raw S7-315 block directory without loading trojanized s7otbxdx.dll.' } },
    r2Mid: { id: 'stxm-vr', label: 'Forensic Verdict\nReflash Golden OB1\nPurge mrxnet + Proxy', stroke: PAL.emerald, fill: PAL.emeraldFill, tip: { kind: 'detect', title: 'Full Recovery Plan', module: 'OT IR Playbook', fields: [{ key: 'Action', value: 'Reflash + Rebuild EWS' }], explain: 'Rebuild engineering hosts from golden media and restore verified PLC blocks.' } },
    stickyBox: { id: 'stxm-note', label: 'TRIPLE FORENSIC SMOKING GUN:\n1) OB1 prepended with UC FC1874\n2) Rogue OB35 + DB890 in PLC SRAM\n3) Unsigned s7otbxdx.dll forwarding\nto renamed s7otbxsx.dll on disk.', tip: { kind: 'note', title: 'Irrefutable OT Evidence', module: 'Stuxnet DFIR', fields: [{ key: 'Artifacts', value: 'OB1 + OB35 + s7otbxsx.dll' }], explain: 'Comparing offline golden archives against live PLC SRAM proves logic tampering.' } },
  }),
};
