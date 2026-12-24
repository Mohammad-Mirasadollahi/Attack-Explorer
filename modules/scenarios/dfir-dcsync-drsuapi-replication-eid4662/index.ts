import { DCSYNC_TELEMETRY } from './telemetry';
import type { AttackScenario } from '../types';
import type { RawScenarioStepGuideData } from '@/modules/scenarios/contracts';

export const scenario: AttackScenario = {
  id: 'dfir-dcsync-drsuapi-replication-eid4662',
  ownEventTexts: true,
  affectedHost: { name: 'CORP-DC01', address: '10.20.10.10', os: 'Windows Server 2022, Active Directory', kind: 'Domain Controller' },
  code: 'T1003.006',
  name: 'DCSync (T1003.006): A Workstation Asks a Domain Controller for Its Secrets',
  shortSubtitle: 'Replication rights, DRSGetNCChanges over RPC, krbtgt key · events 4662 and 4624, Zeek evidence, double reset',
  category: 'ACTIVE_DIRECTORY',
  severity: 'CRITICAL',
  primaryMitrePhase: 5,
  overview:
    'Domain controllers keep each other up to date. One asks the other for changes, and the answer can contain password data. The server does not check whether the caller is a domain controller. It checks whether the account holds two rights. In this scenario the service account of a retired sync tool still holds them. An attacker who stole this account asks CORP-DC01 from an ordinary workstation and receives the key of krbtgt, the account that protects all Kerberos tickets. No program runs on the domain controller, and nobody opens its database file. The evidence is event 4662 with the rights, event 4624 with the address, and the network record. The repair removes the right and resets krbtgt twice.',
  specs: [
    { term: 'CAUSE', value: 'Two replication rights on the domain object. No software flaw, no CVE, no patch' },
    { term: 'RIGHTS', value: 'Replicating Directory Changes (1131f6aa-…) and Replicating Directory Changes All (1131f6ad-…)' },
    { term: 'CALL', value: 'DRSGetNCChanges, operation 3 of the RPC interface drsuapi, always encrypted' },
    { term: 'HOST EVIDENCE', value: 'Event 4662 names the account and the right. Event 4624 with the same Logon ID names the address' },
    { term: 'NETWORK EVIDENCE', value: 'Zeek dce_rpc.log: the call comes from an address that is not a domain controller' },
    { term: 'REPAIR', value: 'Remove the rights, then reset krbtgt twice with at least ten hours between' },
  ],
  nodes: [
    {
      id: 'attacker_ws', label: 'WKS-ADMIN-07', sublabel: '10.20.14.88 · workstation', role: 'attacker', x: 8, y: 30,
      details: {
        osOrType: 'Windows 11 workstation, controlled by the attacker',
        pidOrPort: 'Source port 50412',
        privilege: 'Signed in with the stolen account svc_dirsync',
        artifacts: ['Console window with the text of the answer', 'Sysmon event 1 for mimikatz.exe', 'Not a member of the group Domain Controllers'],
        description: 'An ordinary computer in the domain. Replication requests never have a reason to start here.',
      },
    },
    {
      id: 'tool', label: 'mimikatz.exe, PID 7312', sublabel: 'lsadump::dcsync', role: 'process', x: 28, y: 30,
      details: {
        osOrType: 'Program on WKS-ADMIN-07',
        pidOrPort: 'PID 7312, parent cmd.exe PID 6904',
        privilege: 'CORP\\svc_dirsync, medium integrity',
        artifacts: ['Command line with /user:krbtgt', 'Interface UUID of drsuapi inside the program', 'Received krbtgt key in the console text'],
        description: 'Behaves like a domain controller that asks a partner for changes. It needs no administrator rights on the workstation.',
      },
    },
    {
      id: 'domain_acl', label: 'Domain permission list', sublabel: 'DC=corp,DC=example', role: 'memory', x: 50, y: 12,
      details: {
        osOrType: 'Security descriptor (ntSecurityDescriptor) of the domain object',
        pidOrPort: 'Stored in the directory, the same on every domain controller',
        privilege: 'Decides who may replicate',
        artifacts: ['ENTERPRISE DOMAIN CONTROLLERS and Domain Controllers: expected', 'Administrators: expected by default', 'svc_dirsync: left over from a retired sync tool'],
        description: 'The list of rights on the domain. CORP-DC01 checks it at every replication request.',
      },
    },
    {
      id: 'dc01', label: 'CORP-DC01', sublabel: '10.20.10.10 · domain controller', role: 'domain_controller', x: 50, y: 40,
      details: {
        osOrType: 'Windows Server 2022, Active Directory',
        pidOrPort: 'lsass.exe PID 712 · RPC port 49668',
        privilege: 'Holds the password data of all accounts',
        artifacts: ['Security log with 4624 and 4662', 'ntds.dit is not copied by the attacker', 'No new process or service'],
        description: 'Answers the request because the account holds the rights. For the server this is normal work.',
      },
    },
    {
      id: 'dc02', label: 'CORP-DC02', sublabel: '10.20.10.11 · replication partner', role: 'domain_controller', x: 80, y: 30,
      details: {
        osOrType: 'Windows Server 2022, Active Directory',
        pidOrPort: 'Asks CORP-DC01 for changes',
        privilege: 'Computer account CORP-DC02$, member of Domain Controllers',
        artifacts: ['Regular DRSGetNCChanges calls', 'Named in the list of expected partners', 'Receives each new krbtgt key'],
        description: 'The honest partner. It shows what normal replication looks like: a domain controller account from a domain controller address.',
      },
    },
    {
      id: 'evidence', label: 'SIEM and Zeek', sublabel: 'Security log and network sensor', role: 'firewall_siem', x: 50, y: 76,
      details: {
        osOrType: 'Central log storage and a Zeek sensor in front of the domain controllers',
        pidOrPort: 'Events 4662, 4624, 4724, 4769 · dce_rpc.log',
        privilege: 'Read only',
        artifacts: ['4662: account and right, no address', '4624: same Logon ID, with address and port', 'dce_rpc.log: DRSGetNCChanges from 10.20.14.88'],
        description: 'No single record tells the whole story. Joined by Logon ID, address and port, they do.',
      },
    },
  ],
  processTree: [
    {
      pid: 604, ppid: 0, name: 'wininit.exe (CORP-DC01)', commandLine: 'wininit.exe', user: 'NT AUTHORITY\\SYSTEM', integrity: 'SYSTEM', status: 'normal', activeFromStage: 1,
      apiCalls: ['Starts lsass.exe when the domain controller boots'],
    },
    {
      pid: 712, ppid: 604, name: 'lsass.exe (CORP-DC01)', commandLine: 'C:\\Windows\\system32\\lsass.exe', user: 'NT AUTHORITY\\SYSTEM', integrity: 'SYSTEM', status: 'normal', activeFromStage: 1,
      apiCalls: ['Checks the two replication rights of the caller', 'Answers DRSGetNCChanges, operation 3 of drsuapi', 'Writes event 4662 for each right that was used'],
      memoryBlocks: [
        {
          address: '0x00007FFB3C2A6E40', section: 'ntdsai.dll · description of the drsuapi interface', permissions: 'R--', size: '16 bytes', status: 'clean',
          description:
            'The 16 bytes are the UUID e3514235-4b06-11d1-ab04-00c04fc2dcd2, as Windows stores it. On a domain controller they belong here (why they are normal: lsass.exe offers this interface to its partners).',
          hexPreview: '35 42 51 E3 06 4B D1 11 AB 04 00 C0 4F C2 DC D2  5BQ..K......O...',
        },
      ],
    },
    {
      pid: 5240, ppid: 0, name: 'explorer.exe (WKS-ADMIN-07)', commandLine: 'C:\\Windows\\explorer.exe', user: 'CORP\\svc_dirsync', integrity: 'Medium', status: 'normal', activeFromStage: 2,
      apiCalls: ['Desktop of the stolen account. A service account has no reason to use a desktop'],
    },
    {
      pid: 6904, ppid: 5240, name: 'cmd.exe (WKS-ADMIN-07)', commandLine: '"C:\\Windows\\System32\\cmd.exe"', user: 'CORP\\svc_dirsync', integrity: 'Medium', status: 'suspicious', activeFromStage: 2,
      apiCalls: ['Command window in which the attacker works'],
    },
    {
      pid: 7312, ppid: 6904, name: 'mimikatz.exe (WKS-ADMIN-07)', commandLine: 'mimikatz.exe "lsadump::dcsync /domain:corp.example /user:krbtgt"', user: 'CORP\\svc_dirsync', integrity: 'Medium', status: 'malicious', activeFromStage: 2,
      apiCalls: ['DRSBind opens the connection to drsuapi on CORP-DC01', 'DRSGetNCChanges asks for the data of krbtgt', 'Decrypts the answer and prints the key'],
      memoryBlocks: [
        {
          address: '0x00007FF6A1D84C10', section: 'mimikatz.exe · description of the drsuapi interface', permissions: 'R--', size: '16 bytes', status: 'injected',
          description:
            'The same 16 bytes as on the domain controller, but inside a program on a workstation. Normal Windows tools can also contain them, so the place and the program matter (why it is a clue and not a proof).',
          hexPreview: '35 42 51 E3 06 4B D1 11 AB 04 00 C0 4F C2 DC D2  5BQ..K......O...',
        },
      ],
    },
    {
      pid: 6920, ppid: 6904, name: 'conhost.exe (WKS-ADMIN-07)', commandLine: '\\??\\C:\\Windows\\system32\\conhost.exe 0x4', user: 'CORP\\svc_dirsync', integrity: 'Medium', status: 'suspicious', activeFromStage: 2,
      apiCalls: ['Keeps the text of the console window in memory'],
      memoryBlocks: [
        {
          address: '0x000001E4B7C31A80', section: 'Heap · screen text of the console', permissions: 'RW-', size: '4 KB', status: 'injected',
          description:
            'Beginning of the line that shows the received key, two bytes per letter. While the window is open, this text tells which account was copied (why it matters: the encrypted network traffic does not show it).',
          hexPreview: '48 00 61 00 73 00 68 00 20 00 4E 00 54 00 4C 00  H.a.s.h. .N.T.L.',
        },
      ],
    },
  ],
  stages: [
    {
      index: 1,
      title: 'An Old Replication Right Is Still Valid',
      subtitle: 'The sync tool is gone, its account still may replicate',
      description:
        'A sync tool once needed the two replication rights on the domain. The tool was retired, the account svc_dirsync and its rights stayed. The attacker has stolen the password of this account and now holds the rights too.',
      mitreTacticPhase: 3,
      mitreTechniqueId: 'T1078.002',
      mitreTechniqueName: 'Valid Accounts: Domain Accounts',
      activeNodeIds: ['attacker_ws', 'domain_acl', 'dc01'],
      compromisedNodeIds: ['attacker_ws'],
      keySpecs: [
        { term: 'ACCOUNT', value: 'CORP\\svc_dirsync, not a member of Domain Admins' },
        { term: 'RIGHTS', value: 'Replicating Directory Changes, and Replicating Directory Changes All' },
        { term: 'WHERE', value: 'Permission list of DC=corp,DC=example, not a group membership' },
      ],
    },
    {
      index: 2,
      title: 'A Workstation Sends a Replication Request',
      subtitle: 'The server checks the rights, not the kind of computer',
      description:
        'mimikatz on WKS-ADMIN-07 calls DRSGetNCChanges on CORP-DC01 and asks for the account krbtgt. The rights are there, so the server answers with the password data. No code runs on the server, and ntds.dit is not copied.',
      mitreTacticPhase: 5,
      mitreTechniqueId: 'T1003.006',
      mitreTechniqueName: 'OS Credential Dumping: DCSync',
      activeNodeIds: ['attacker_ws', 'tool', 'domain_acl', 'dc01', 'evidence'],
      compromisedNodeIds: ['attacker_ws', 'tool'],
      keySpecs: [
        { term: 'REQUEST', value: 'drsuapi, operation 3, from 10.20.14.88 port 50412 to 10.20.10.10 port 49668' },
        { term: 'ANSWER', value: 'Password data of krbtgt, RID 502' },
        { term: 'EVIDENCE', value: 'Zeek dce_rpc.log with endpoint drsuapi and operation DRSGetNCChanges' },
      ],
    },
    {
      index: 3,
      title: 'Two Events Together Show Who and Where',
      subtitle: 'Event 4662 has the account, event 4624 has the address',
      description:
        'Event 4662 on CORP-DC01 shows that svc_dirsync used both rights, but it has no address. Event 4624 with the same Logon ID 0x5d2a91 shows 10.20.14.88. This is not a domain controller, so the request was an attack.',
      mitreTacticPhase: 5,
      mitreTechniqueId: 'T1003.006',
      mitreTechniqueName: 'OS Credential Dumping: DCSync',
      activeNodeIds: ['dc01', 'dc02', 'evidence', 'attacker_ws'],
      compromisedNodeIds: ['attacker_ws', 'tool'],
      keySpecs: [
        { term: 'WHO', value: '4662: svc_dirsync, access mask 0x100, both GUIDs' },
        { term: 'WHERE', value: '4624: Logon ID 0x5d2a91, address 10.20.14.88, port 50412' },
        { term: 'CONDITION', value: 'Auditing of Directory Service Access and a SACL on the domain object' },
      ],
    },
    {
      index: 4,
      title: 'The Stolen Key Stops Working After Two Resets',
      subtitle: 'krbtgt remembers two passwords',
      description:
        'With the krbtgt key an attacker can make own Kerberos tickets for any account. The rights of svc_dirsync are removed. Then krbtgt is reset twice, more than ten hours apart. Only after the second reset does CORP-DC01 refuse the forged ticket.',
      mitreTacticPhase: 5,
      mitreTechniqueId: 'T1558.001',
      mitreTechniqueName: 'Steal or Forge Kerberos Tickets: Golden Ticket',
      activeNodeIds: ['attacker_ws', 'domain_acl', 'dc01', 'dc02', 'evidence'],
      compromisedNodeIds: ['attacker_ws'],
      keySpecs: [
        { term: 'FIRST', value: 'Remove the rights and disable svc_dirsync, otherwise the new key can be copied too' },
        { term: 'RESETS', value: 'Event 4724 at 06:55:20 and 17:29:58 UTC' },
        { term: 'PROOF', value: 'Event 4769 with failure code 0x1F for the forged ticket' },
      ],
    },
  ],
  telemetry: DCSYNC_TELEMETRY,
};

export const stepGuide: RawScenarioStepGuideData = {
  scenarioId: 'dfir-dcsync-drsuapi-replication-eid4662',
  briefing: {
    headline: 'DCSync (T1003.006): One Forgotten Right, One Normal Request, the Most Important Key of the Domain',
    storyAnalogy:
      'A company has a key office. Its branch houses may order copies of all keys, so that every house has the same set. The clerk at the counter looks only at the order pass: a pass with the right marks gets a copy. A stranger comes with an old pass that nobody took back. The clerk checks the marks, presses a copy of the master key and hands it over. Nothing is broken, and the original still lies in its place. That is why nobody misses anything.',
    plainSummary:
      'In this scenario (technique T1003.006, called DCSync) an attacker uses the normal way in which domain controllers copy data from each other. First we see a forgotten right on the domain (step #1), then the request that a workstation sends with it (step #2). Step #3 joins two events of the domain controller (4662 for the account, 4624 for the address). Step #4 explains what the stolen key of krbtgt makes possible and why this account must be reset twice. The memory section compares the domain controller with the workstation and shows where the copied key can still be found.',
    diagramTopologySummary:
      'Six nodes: the workstation WKS-ADMIN-07 (10.20.14.88), the program mimikatz on it, the permission list of the domain, the domain controllers CORP-DC01 and CORP-DC02, and the evidence in the SIEM and in Zeek.',
    documentedAdvisory:
      'Based on the Microsoft specification MS-DRSR, the Microsoft pages about event 4662, the replication rights and the krbtgt reset, CISA countermeasure CM0050, MITRE ATT&CK T1003.006, and the research of Sean Metcalf and NVISO.',
  },
  steps: [
    {
      stepNumber: 1,
      mitreId: 'T1078.002',
      plainTitle: 'An Old Replication Right Is Still Valid',
      storyAnalogy:
        'On the wall board of the key office every branch house has two gold marks. They mean: may order copies, also of secret keys. Long ago a helper got the same two marks for one job. The job is over, and the helper’s box is carried away, but nobody takes the marks off the board. Now a stranger comes with the helper’s pass. The board still says yes.',
      simpleExplanation:
        'In a Windows domain (a network with central accounts) the domain controllers hold all password data. There are several of them, and they copy changes from each other. This is called replication. Who may ask for such a copy is written in a permission list on the domain itself. Domain controllers are on this list through their groups. Some tools need the right as well (for example a tool that copies password hashes to a cloud service). When such a tool is switched off, the right does not disappear by itself.',
      howItWorksInPractice:
        'Two extended rights are needed for secret data: Replicating Directory Changes (GUID 1131f6aa-9c07-11d1-f79f-00c04fc2dcd2) and Replicating Directory Changes All (GUID 1131f6ad-9c07-11d1-f79f-00c04fc2dcd2). By default a domain controller gets the first right through the group ENTERPRISE DOMAIN CONTROLLERS and the second through the group Domain Controllers. Members of Administrators, Domain Admins and Enterprise Admins can use both rights too. Here svc_dirsync also has them (the account of a retired sync tool). It is in no admin group, so a check of group members does not find it. Microsoft Entra Connect needs the same two rights when password hash synchronization is on. Such an account is legitimate, but it must be protected like a domain controller.',
      diagramAlignment:
        'Step #1: arrow 1 leads from the permission list of the domain to CORP-DC01. The server takes its decision from this list.',
      detectionAndEvidence:
        'The command dsacls "DC=corp,DC=example" prints the list. Every entry with a replication right needs an owner who can explain it. A new grant can be seen in event 5136 (a directory object was modified) for the attribute ntSecurityDescriptor, but only if two conditions are met: the audit subcategory Directory Service Changes is on, and the domain object has an audit entry (SACL) for changes of its permissions. An old grant like this one makes no event any more.',
    },
    {
      stepNumber: 2,
      mitreId: 'T1003.006',
      plainTitle: 'A Workstation Sends a Replication Request',
      storyAnalogy:
        'The stranger does not go into the key office. He lays an order card on the belt in the mail room. The belt brings it to the clerk. She checks the two marks on the card, presses the master stamp into a red tile and puts the stamp back in its place. Then the belt brings the tile with the print to the stranger. She did her normal work.',
      simpleExplanation:
        'The attacker needs no access to the domain controller itself. A program on any computer in the network sends the same question that another domain controller would send. The server looks at the account and its two replication rights (the permissions to ask for copies of changes and of secret data). It does not ask whether the caller is a domain controller. The answer contains the password data of the wanted account. For this reason the usual protection of the server sees nothing: no foreign program, no new service, no copied database file.',
      howItWorksInPractice:
        'mimikatz runs on WKS-ADMIN-07 with the order lsadump::dcsync /domain:corp.example /user:krbtgt (the option /user limits the copy to one account). It connects to the RPC interface drsuapi of CORP-DC01 (RPC is a way to call a function on another computer) and calls DRSGetNCChanges, operation 3. The server checks the first right, and for secret data also the second one. If a right is missing, it answers with an access error. Other programs such as Impacket and DSInternals can send the same request. With the option /all the attacker receives every account, so after an attack all passwords of the domain must be questioned.',
      diagramAlignment:
        'Step #2: arrow 2 leads from the workstation to its program mimikatz. The request itself goes from there to CORP-DC01, and the answer comes back on the same connection.',
      detectionAndEvidence:
        'The Zeek log dce_rpc.log shows endpoint drsuapi and operation DRSGetNCChanges with the source 10.20.14.88. The specification demands encryption, so the wanted account is not visible in the traffic. The honest baseline is simple: this call comes only from the addresses of domain controllers and of approved sync servers. The sensor must stand between the workstations and the domain controllers, otherwise it sees nothing.',
    },
    {
      stepNumber: 3,
      mitreId: 'T1003.006',
      plainTitle: 'Two Events Together Show Who and Where',
      storyAnalogy:
        'In the control room an investigator has two halves of a card. One half shows who got a copy, but not from where the order came. The other half shows a place, but not what happened. The half rings on their edges make one ring. Now the investigator can put a marker on the floor plan. It does not land on a branch house. It lands on an ordinary desk.',
      simpleExplanation:
        'The domain controller can write an event whenever somebody uses a replication right. This event names the account and the right. It does not name the computer. Another event is written at the logon and names the address. Both contain the same Logon ID (a number that the server gives to each session, so that its events can be joined). With this number the two events become one statement: this account, from this computer, used the right to copy secrets.',
      howItWorksInPractice:
        'Event 4662 shows svc_dirsync, the access mask 0x100 (use of an extended right) and one GUID per event. Here there are two events, one for each right. Event 4624 with logon type 3 (a logon over the network) shows the address 10.20.14.88 and the port 50412. Both carry the Logon ID 0x5d2a91 on the same computer. The network log of Zeek (a program that records connections, not on the server) shows the same address and port. CORP-DC02 also makes such events every day, but with its own computer account CORP-DC02$ and its own address.',
      diagramAlignment:
        'Step #3: arrow 3 leads from CORP-DC01 to the SIEM. Both events come from the same domain controller, the one that got the request.',
      detectionAndEvidence:
        'Event 4662 is not free. The audit subcategory Directory Service Access must be on, and the domain object needs an audit entry (SACL) for both rights. Check this before you trust an empty search. A common filter ignores every account that ends with $. It is better to list the domain controllers by name, because other computers have such accounts too. Directory sync accounts, for example MSOL_ accounts of Entra Connect, are expected only from their own server.',
    },
    {
      stepNumber: 4,
      mitreId: 'T1558.001',
      plainTitle: 'The Stolen Key Stops Working After Two Resets',
      storyAnalogy:
        'A guard tests every pass with two pattern plates: the current one and the one before. The stranger has made a pass with the stolen key. The guard gets a new plate. The old one moves to the second place, and the false pass still fits. A second new plate comes, and the stolen pattern falls out into the box. Now the lamp turns red, and the door stays shut.',
      simpleExplanation:
        'In a domain every user receives tickets (short proofs of identity). The account krbtgt has the key that protects the most important ones. Whoever knows this key can write a ticket for any account, also for an administrator, and no password is needed. This is called a Golden Ticket (a forged ticket that the domain controller accepts, because it is protected with the right key). A new password for krbtgt ends this, but the domain remembers the last two passwords of this account. After one reset the stolen key is only the older one of two and still works. After the second reset it is gone.',
      howItWorksInPractice:
        'First remove the cause: dsacls "DC=corp,DC=example" /R CORP\\svc_dirsync (it deletes all entries of this account from the list), and disable the account. Otherwise the attacker simply asks for the new key. Then reset krbtgt and wait until all domain controllers have the change and at least ten hours have passed (the default maximum lifetime of a ticket). Then reset it again. CISA countermeasure CM0050 describes these two resets with the wait in between. If both resets follow each other at once, regular tickets fail too and users and services must sign in again. In an active attack this can be the better choice. The resets do not repair other stolen passwords.',
      diagramAlignment:
        'Step #4: arrow 4 leads from CORP-DC01 to CORP-DC02, because each new key must reach the partner. The forged ticket from WKS-ADMIN-07 then ends at CORP-DC01.',
      detectionAndEvidence:
        'Event 4724 shows the two resets of krbtgt at 06:55:20 and 17:29:58 UTC. After that, event 4769 (a service ticket was requested) with failure code 0x1F shows a ticket that fits no stored key. The address in it leads to the attacker’s computer. Regular old tickets can cause the same code for a short time. A search for new DRSGetNCChanges calls from unknown addresses must stay empty.',
    },
  ],
};
