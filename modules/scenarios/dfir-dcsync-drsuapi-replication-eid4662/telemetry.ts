import type { TelemetryEvent } from '../types';

const GET_CHANGES = '1131f6aa-9c07-11d1-f79f-00c04fc2dcd2';
const GET_CHANGES_ALL = '1131f6ad-9c07-11d1-f79f-00c04fc2dcd2';
const SID = 'S-1-5-21-1840267153-2961504872-703916245-1634';

/** One event 4662. Its layout follows a recorded DCSync sample: one event per right. */
const right = (guid: string, at: string) => `<Event xmlns="http://schemas.microsoft.com/win/2004/08/events/event"><!-- shortened -->
 <System><Provider Name="Microsoft-Windows-Security-Auditing"/><EventID>4662</EventID><Task>14080</Task>
  <TimeCreated SystemTime="${at}"/><Channel>Security</Channel><Computer>CORP-DC01.corp.example</Computer></System>
 <EventData>
  <Data Name="SubjectUserSid">${SID}</Data>
  <Data Name="SubjectUserName">svc_dirsync</Data>
  <Data Name="SubjectDomainName">CORP</Data>
  <Data Name="SubjectLogonId">0x5d2a91</Data>
  <Data Name="ObjectServer">DS</Data>
  <Data Name="ObjectType">%{19195a5b-6da0-11d0-afd3-00c04fd930c9}</Data>
  <Data Name="OperationType">Object Access</Data>
  <Data Name="AccessMask">0x100</Data>
  <Data Name="Properties">%%7688 {${guid}} {19195a5b-6da0-11d0-afd3-00c04fd930c9}</Data>
 </EventData></Event>`;

export const DCSYNC_TELEMETRY: TelemetryEvent[] = [
  {
    id: 'dcsync-evt-1',
    no: 1,
    stageIndex: 1,
    timestamp: '00:00.000',
    sourceNodeId: 'domain_acl',
    targetNodeId: 'dc01',
    sourceLabel: 'Permission list of DC=corp,DC=example',
    targetLabel: 'CORP-DC01',
    sourceType: 'SERVER_LOG',
    protocolOrEventId: 'dsacls listing',
    shortAction: 'OLD RIGHT STILL THERE',
    info: 'The permission list of the domain still gives svc_dirsync both replication rights, although the sync tool was retired',
    sizeOrCode: '2 rights',
    severity: 'HIGH',
    mitreId: 'T1078.002',
    explanation:
      'This is not a log line. It is the state of the directory, printed with the Windows tool dsacls. CORP-DC01 decides from this list. Domain controllers have the first right through one group and the second through another. No log reports that a right has become unnecessary, so somebody has to look.',
    rawLog: `C:\\> dsacls "DC=corp,DC=example"     (shortened to the two replication rights)
Allow NT AUTHORITY\\ENTERPRISE DOMAIN CONTROLLERS  Replicating Directory Changes
Allow CORP\\Domain Controllers                       Replicating Directory Changes All
Allow BUILTIN\\Administrators                        Replicating Directory Changes
Allow BUILTIN\\Administrators                        Replicating Directory Changes All
Allow CORP\\svc_dirsync                              Replicating Directory Changes
Allow CORP\\svc_dirsync                              Replicating Directory Changes All`,
    detectionRule: {
      type: 'SIGMA',
      title: 'Somebody receives a replication right on the domain',
      ruleCode: `title: Replication Right Added to the Domain Object
status: experimental
# Same idea as SigmaHQ rule 2c99737c-585d-4431-b61a-c911d86ff32f
logsource:
  product: windows
  service: security
  definition: Needs "Directory Service Changes" auditing and a SACL on the domain object
detection:
  selection:
    EventID: 5136
    AttributeLDAPDisplayName: ntSecurityDescriptor
    AttributeValue|contains:
      - '${GET_CHANGES}'
      - '${GET_CHANGES_ALL}'
  condition: selection
level: high`,
      mitigation:
        'The rule reports a new grant, not an old one, and only if the domain object has an audit entry (SACL) for changes of its permissions. It also reports any later change of a list that already contains these rights, so compare the old and the new value. Compare the list itself with the expected owners at fixed intervals.',
    },
  },
  {
    id: 'dcsync-evt-2',
    no: 2,
    stageIndex: 2,
    timestamp: '00:41.200',
    sourceNodeId: 'attacker_ws',
    targetNodeId: 'tool',
    sourceLabel: 'WKS-ADMIN-07 (10.20.14.88)',
    targetLabel: 'mimikatz.exe, PID 7312',
    sourceType: 'SYSMON',
    protocolOrEventId: 'Sysmon Event ID 1',
    shortAction: 'TOOL STARTED',
    info: 'The attacker starts mimikatz on WKS-ADMIN-07 under the stolen account svc_dirsync and asks for the account krbtgt',
    sizeOrCode: 'PID 7312',
    severity: 'HIGH',
    mitreId: 'T1003.006',
    explanation:
      'The program runs on a workstation. Nothing is started on the domain controller. A renamed program or another tool, for example Impacket on Linux, does not leave this command line, so this event is helpful but not required.',
    rawLog: `<Event xmlns="http://schemas.microsoft.com/win/2004/08/events/event"><!-- shortened -->
 <System><Provider Name="Microsoft-Windows-Sysmon"/><EventID>1</EventID>
  <TimeCreated SystemTime="2026-03-11T02:41:06.1120000Z"/><Computer>WKS-ADMIN-07.corp.example</Computer></System>
 <EventData>
  <Data Name="UtcTime">2026-03-11 02:41:06.112</Data>
  <Data Name="ProcessId">7312</Data>
  <Data Name="Image">C:\\Users\\Public\\mimikatz.exe</Data>
  <Data Name="CommandLine">mimikatz.exe "lsadump::dcsync /domain:corp.example /user:krbtgt"</Data>
  <Data Name="User">CORP\\svc_dirsync</Data>
  <Data Name="IntegrityLevel">Medium</Data>
  <Data Name="ParentProcessId">6904</Data>
  <Data Name="ParentImage">C:\\Windows\\System32\\cmd.exe</Data>
 </EventData></Event>`,
    detectionRule: {
      type: 'SIGMA',
      title: 'Command line of the DCSync module',
      ruleCode: `title: DCSync Module on the Command Line
status: experimental
logsource:
  category: process_creation
  product: windows
detection:
  selection:
    CommandLine|contains: 'lsadump::dcsync'
  condition: selection
level: high`,
      mitigation:
        'It finds only an unchanged tool that gets its order on the command line. The request to the domain controller is the reliable place to look.',
    },
  },
  {
    id: 'dcsync-evt-3',
    no: 3,
    stageIndex: 2,
    timestamp: '00:42.930',
    sourceNodeId: 'tool',
    targetNodeId: 'dc01',
    sourceLabel: 'mimikatz.exe on 10.20.14.88',
    targetLabel: 'CORP-DC01, port 49668',
    sourceType: 'NETWORK',
    protocolOrEventId: 'Zeek dce_rpc.log',
    shortAction: 'REPLICATION REQUEST',
    info: 'The workstation 10.20.14.88 calls DRSGetNCChanges on CORP-DC01, a call that normally only domain controllers send to each other',
    sizeOrCode: 'opnum 3',
    severity: 'CRITICAL',
    mitreId: 'T1003.006',
    explanation:
      'Zeek reads the name of the interface and the number of the operation. The content itself is encrypted, as the protocol demands, so the requested account is not visible here. The source address is the important field.',
    rawLog: `# dce_rpc.log (shortened)
{"ts":"2026-03-11T02:41:07.842000Z","uid":"CvT4kE2xQmP9rLb1z","id.orig_h":"10.20.14.88","id.orig_p":50412,"id.resp_h":"10.20.10.10","id.resp_p":49668,"rtt":0.0009,"named_pipe":"49668","endpoint":"drsuapi","operation":"DRSGetNCChanges"}`,
    detectionRule: {
      type: 'SIGMA',
      title: 'Replication request from a host that is not a domain controller',
      ruleCode: `title: DRSGetNCChanges From a Host That Is Not a Domain Controller
status: experimental
logsource:
  product: zeek
  service: dce_rpc
detection:
  selection:
    endpoint: drsuapi
    operation: DRSGetNCChanges
  known_partners:
    id.orig_h:
      - '10.20.10.10'   # CORP-DC01
      - '10.20.10.11'   # CORP-DC02
  condition: selection and not known_partners
level: critical`,
      mitigation:
        'Add the servers of approved directory sync tools to the list, one address each. The sensor must see the traffic between the workstations and the domain controllers.',
    },
  },
  {
    id: 'dcsync-evt-4',
    no: 4,
    stageIndex: 3,
    timestamp: '00:42.936',
    sourceNodeId: 'dc01',
    targetNodeId: 'evidence',
    sourceLabel: 'CORP-DC01, Security log',
    targetLabel: 'SIEM',
    sourceType: 'WIN_EVENT',
    protocolOrEventId: 'Event ID 4662',
    shortAction: 'RIGHT WAS USED',
    info: 'CORP-DC01 records that svc_dirsync used both replication rights on the domain. The event has no address field',
    sizeOrCode: '0x100',
    severity: 'CRITICAL',
    mitreId: 'T1003.006',
    explanation:
      `Access mask 0x100 means Control Access, the use of an extended right. The first GUID, ${GET_CHANGES}, is Replicating Directory Changes. The second, ${GET_CHANGES_ALL}, is Replicating Directory Changes All and covers secret data. The event exists only if the audit subcategory Directory Service Access is on and an audit entry (SACL) is set on the domain object.`,
    rawLog: `${right(GET_CHANGES, '2026-03-11T02:41:07.8460000Z')}
${right(GET_CHANGES_ALL, '2026-03-11T02:41:07.8480000Z')}`,
    detectionRule: {
      type: 'SIGMA',
      title: 'Replication right used by an account that is not a domain controller',
      ruleCode: `title: Replication Right Used by an Unexpected Account
status: experimental
# Same idea as SigmaHQ rule 17d619c1-e020-4347-957e-1d1207455c93
logsource:
  product: windows
  service: security
  definition: Needs "Directory Service Access" auditing and a SACL on the domain object
detection:
  selection:
    EventID: 4662
    AccessMask: '0x100'
    Properties|contains:
      - '${GET_CHANGES}'
      - '${GET_CHANGES_ALL}'
  known_partners:
    SubjectUserName:
      - 'CORP-DC01$'
      - 'CORP-DC02$'
  condition: selection and not known_partners
level: critical`,
      mitigation:
        'List the domain controllers by name. A filter for every name that ends with $ is shorter, but it also hides any other computer account. Add approved sync accounts only after a check.',
    },
  },
  {
    id: 'dcsync-evt-5',
    no: 5,
    stageIndex: 3,
    timestamp: '00:42.810',
    sourceNodeId: 'dc01',
    targetNodeId: 'evidence',
    sourceLabel: 'CORP-DC01, Security log',
    targetLabel: 'SIEM',
    sourceType: 'WIN_EVENT',
    protocolOrEventId: 'Event ID 4624',
    shortAction: 'ADDRESS OF THE LOGON',
    info: 'The logon with the same Logon ID, 0x5d2a91, came from 10.20.14.88, port 50412. This is a workstation',
    sizeOrCode: 'Type 3',
    severity: 'HIGH',
    mitreId: 'T1003.006',
    explanation:
      'Event 4624 records the network logon a moment earlier on the same domain controller. It has the two fields that 4662 lacks: IpAddress and IpPort. The Logon ID joins both events. The same address and port stand in the Zeek line.',
    rawLog: `<Event xmlns="http://schemas.microsoft.com/win/2004/08/events/event"><!-- shortened -->
 <System><Provider Name="Microsoft-Windows-Security-Auditing"/><EventID>4624</EventID><Task>12544</Task>
  <TimeCreated SystemTime="2026-03-11T02:41:07.7220000Z"/><Channel>Security</Channel><Computer>CORP-DC01.corp.example</Computer></System>
 <EventData>
  <Data Name="TargetUserSid">${SID}</Data>
  <Data Name="TargetUserName">svc_dirsync</Data>
  <Data Name="TargetDomainName">CORP.EXAMPLE</Data>
  <Data Name="TargetLogonId">0x5d2a91</Data>
  <Data Name="LogonType">3</Data>
  <Data Name="LogonProcessName">Kerberos</Data>
  <Data Name="AuthenticationPackageName">Kerberos</Data>
  <Data Name="WorkstationName">-</Data>
  <Data Name="IpAddress">10.20.14.88</Data>
  <Data Name="IpPort">50412</Data>
 </EventData></Event>`,
    detectionRule: {
      type: 'KQL',
      title: 'Join 4662 with 4624 to get the source address',
      ruleCode: `// Microsoft Sentinel, table SecurityEvent
let partners = dynamic(["CORP-DC01$", "CORP-DC02$"]);
SecurityEvent
| where EventID == 4662 and AccessMask == "0x100"
| where Properties has_any ("${GET_CHANGES}", "${GET_CHANGES_ALL}")
| where SubjectUserName !in (partners)
| project Used = TimeGenerated, Computer, SubjectUserName, LogonId = SubjectLogonId
| join kind=leftouter (
    SecurityEvent
    | where EventID == 4624 and LogonType == 3
    | project Computer, LogonId = TargetLogonId, IpAddress, IpPort
  ) on Computer, LogonId
| project Used, Computer, SubjectUserName, IpAddress, IpPort`,
      mitigation:
        'Join on the computer and the Logon ID together, because a Logon ID is valid only on one computer. Collect 4624 from every domain controller, otherwise the address is missing.',
    },
  },
  {
    id: 'dcsync-evt-6',
    no: 6,
    stageIndex: 4,
    timestamp: '14:49:33',
    sourceNodeId: 'dc01',
    targetNodeId: 'dc02',
    sourceLabel: 'CORP-DC01',
    targetLabel: 'CORP-DC02',
    sourceType: 'WIN_EVENT',
    protocolOrEventId: 'Event ID 4724',
    shortAction: 'KRBTGT RESET TWICE',
    info: 'The password of krbtgt is reset for the second time, more than ten hours after the first. Each new key replicates to CORP-DC02',
    sizeOrCode: '2 of 2',
    severity: 'INFO',
    mitreId: 'T1558.001',
    explanation:
      'The account krbtgt remembers two passwords. The first reset makes the stolen key the older one, which still works. The second reset pushes it out. Microsoft names a wait of ten hours, the default maximum lifetime of a ticket, so that regular tickets can run out first.',
    rawLog: `# CORP-DC01, Security log (two events, shortened)
2026-03-11T06:55:20.4180000Z  EventID=4724  TargetUserName=krbtgt  TargetDomainName=CORP  SubjectUserName=adm_recovery  SubjectDomainName=CORP
2026-03-11T17:29:58.0730000Z  EventID=4724  TargetUserName=krbtgt  TargetDomainName=CORP  SubjectUserName=adm_recovery  SubjectDomainName=CORP`,
    detectionRule: {
      type: 'SIGMA',
      title: 'Password reset of krbtgt',
      ruleCode: `title: Password Reset of the krbtgt Account
status: experimental
logsource:
  product: windows
  service: security
  definition: Needs the audit subcategory "User Account Management"
detection:
  selection:
    EventID: 4724
    TargetUserName: krbtgt
  condition: selection
level: medium`,
      mitigation:
        'During a repair there must be exactly two such events, and the first one must have reached all domain controllers before the second. Outside a planned change every hit deserves a question.',
    },
  },
  {
    id: 'dcsync-evt-7',
    no: 7,
    stageIndex: 4,
    timestamp: '14:57:54',
    sourceNodeId: 'attacker_ws',
    targetNodeId: 'dc01',
    sourceLabel: 'WKS-ADMIN-07 (10.20.14.88)',
    targetLabel: 'CORP-DC01',
    sourceType: 'WIN_EVENT',
    protocolOrEventId: 'Event ID 4769',
    shortAction: 'FORGED TICKET REFUSED',
    info: 'A ticket that was made with the stolen key arrives after the second reset. CORP-DC01 cannot decrypt it and refuses it',
    sizeOrCode: '0x1F',
    severity: 'HIGH',
    mitreId: 'T1558.001',
    explanation:
      'Failure code 0x1F means that the integrity check on a decrypted field failed. After the second reset neither of the two stored keys fits the ticket. A regular ticket that is older than the reset gives the same error, therefore the time between the two resets matters.',
    rawLog: `# CORP-DC01, Security log (shortened to four fields)
2026-03-11T17:38:19.3510000Z  EventID=4769  IpAddress=::ffff:10.20.14.88  IpPort=50977  Status=0x1f`,
    detectionRule: {
      type: 'SIGMA',
      title: 'Ticket that no stored krbtgt key can decrypt',
      ruleCode: `title: Kerberos Service Ticket Request With Failure 0x1F
status: experimental
logsource:
  product: windows
  service: security
  definition: Needs "Kerberos Service Ticket Operations" with failure auditing
detection:
  selection:
    EventID: 4769
    Status: '0x1f'
  condition: selection
level: medium`,
      mitigation:
        'Useful after the second reset. If both resets follow each other quickly, regular tickets fail in the same way and the rule reports many harmless computers.',
    },
  },
];
