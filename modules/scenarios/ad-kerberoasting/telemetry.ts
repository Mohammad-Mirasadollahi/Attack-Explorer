import type { TelemetryEvent } from '../types';

const DOMAIN_SID = 'S-1-5-21-2914377105-1186420337-3307718864';

/** EventData of event 4769 in the form that domain controllers write since the update of January 2025. */
const ticket4769 = (time: string, account: string, rid: number, types: string, ticket: string, port: number, user = 'j.miller', address = '10.20.14.44') =>
  `<System><Provider Name="Microsoft-Windows-Security-Auditing" /><EventID>4769</EventID><Version>2</Version><TimeCreated SystemTime="${time}" /><Computer>CORP-DC01.corp.local</Computer></System>
<EventData>
<Data Name="TargetUserName">${user}@CORP.LOCAL</Data>
<Data Name="TargetDomainName">CORP.LOCAL</Data>
<Data Name="ServiceName">${account}</Data>
<Data Name="ServiceSid">${DOMAIN_SID}-${rid}</Data>
<Data Name="TicketOptions">0x40810000</Data>
<Data Name="TicketEncryptionType">${ticket}</Data>
<Data Name="IpAddress">::ffff:${address}</Data>
<Data Name="IpPort">${port}</Data>
<Data Name="Status">0x0</Data>
<Data Name="ServiceSupportedEncryptionTypes">${types}</Data>
<Data Name="ServiceAvailableKeys">AES-SHA1, RC4</Data>
<Data Name="SessionKeyEncryptionType">0x12</Data>
</EventData>
(shortened: the other fields are left out)`;

export const AD_KERBEROASTING_TELEMETRY: TelemetryEvent[] = [
  {
    id: 'kerb-evt-1',
    no: 1,
    stageIndex: 1,
    timestamp: '00:00.000',
    sourceNodeId: 'wks_ops',
    targetNodeId: 'rubeus',
    sourceLabel: 'WKS-OPS-12 (user j.miller)',
    targetLabel: 'Rubeus.exe, PID 4188',
    sourceType: 'WIN_EVENT',
    protocolOrEventId: 'Security 4688 (process creation)',
    shortAction: 'TOOL STARTED',
    info: 'An ordinary user account starts Rubeus.exe with the word kerberoast. No administrator rights are needed',
    sizeOrCode: 'PID 0x105C = 4188',
    severity: 'HIGH',
    mitreId: 'T1558.003',
    explanation:
      'Windows writes this event only when the audit of process creation is switched on. The command line is a second setting, and it is off by default. MandatoryLabel S-1-16-8192 means medium integrity (the normal level of a user without administrator rights). TokenElevationType %%1936 means that there is no second token with more rights, as is normal for an ordinary user. An attacker can rename the file or load the tool into memory, so this event is helpful but not reliable.',
    rawLog: `<System><Provider Name="Microsoft-Windows-Security-Auditing" /><EventID>4688</EventID><Version>2</Version><TimeCreated SystemTime="2025-11-18T09:12:31.408112300Z" /><Computer>WKS-OPS-12.corp.local</Computer></System>
<EventData>
<Data Name="SubjectUserSid">${DOMAIN_SID}-1617</Data>
<Data Name="SubjectUserName">j.miller</Data>
<Data Name="SubjectDomainName">CORP</Data>
<Data Name="SubjectLogonId">0x4c91a7</Data>
<Data Name="NewProcessId">0x105c</Data>
<Data Name="NewProcessName">C:\\Users\\j.miller\\Downloads\\Rubeus.exe</Data>
<Data Name="TokenElevationType">%%1936</Data>
<Data Name="ProcessId">0xc30</Data>
<Data Name="CommandLine">Rubeus.exe kerberoast /outfile:roast.txt</Data>
<Data Name="ParentProcessName">C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe</Data>
<Data Name="MandatoryLabel">S-1-16-8192</Data>
</EventData>
(shortened: the Target fields are left out)`,
    detectionRule: {
      type: 'SIGMA',
      title: 'Kerberoasting command in a command line',
      ruleCode: `title: Kerberoasting Word in a Command Line
status: experimental
logsource:
  product: windows
  service: security
detection:
  selection:
    EventID: 4688
    CommandLine|contains: 'kerberoast'
  condition: selection
level: high`,
      mitigation:
        'Switch on the audit of process creation together with the command line. Application control (a list of programs that may run) stops the simple form of this step. A renamed tool with other words is not found by this rule, therefore the events of the domain controller matter more.',
    },
  },
  {
    id: 'kerb-evt-2',
    no: 2,
    stageIndex: 1,
    timestamp: '00:00.702',
    sourceNodeId: 'rubeus',
    targetNodeId: 'dc01',
    sourceLabel: 'Rubeus.exe, PID 4188 (10.20.14.44)',
    targetLabel: 'CORP-DC01, LDAP port 389',
    sourceType: 'SYSMON',
    protocolOrEventId: 'Sysmon Event ID 3 (network connection)',
    shortAction: 'SPN SEARCH OVER LDAP',
    info: 'The tool connects to the directory on CORP-DC01 and searches for user accounts with a servicePrincipalName',
    sizeOrCode: 'TCP 389',
    severity: 'MEDIUM',
    mitreId: 'T1558.003',
    explanation:
      'The event shows the connection, not the question. The search filter comes from the source code of Rubeus: (&(samAccountType=805306368)(servicePrincipalName=*)…), which means “user accounts that have a service name”. Every account of the domain may ask this. Two accounts match here: svc_sql_prod and svc_backup_adm. Sysmon records network connections only when its configuration asks for them.',
    rawLog: `Network connection detected:
RuleName: -
UtcTime: 2025-11-18 09:12:32.110
ProcessGuid: {7c3d1a52-387f-691c-2f04-000000001a00}
ProcessId: 4188
Image: C:\\Users\\j.miller\\Downloads\\Rubeus.exe
User: CORP\\j.miller
Protocol: tcp
Initiated: true
SourceIsIpv6: false
SourceIp: 10.20.14.44
SourceHostname: WKS-OPS-12.corp.local
SourcePort: 50211
SourcePortName: -
DestinationIsIpv6: false
DestinationIp: 10.20.10.10
DestinationHostname: CORP-DC01.corp.local
DestinationPort: 389
DestinationPortName: ldap`,
    detectionRule: {
      type: 'SIGMA',
      title: 'Program in a user folder speaks LDAP with a domain controller',
      ruleCode: `title: LDAP Connection From a Program in a User Folder
status: experimental
logsource:
  product: windows
  category: network_connection
detection:
  selection:
    Initiated: 'true'
    DestinationPort: 389
    Image|startswith: 'C:\\Users\\'
  condition: selection
level: medium`,
      mitigation:
        'Some legitimate programs also run from user folders, so test the rule first. On the server side a domain controller can write event 1644 for LDAP searches, but only after diagnostic logging was raised.',
    },
  },
  {
    id: 'kerb-evt-3',
    no: 3,
    stageIndex: 2,
    timestamp: '00:01.236',
    sourceNodeId: 'dc01',
    targetNodeId: 'wks_ops',
    sourceLabel: 'CORP-DC01 (10.20.10.10)',
    targetLabel: 'WKS-OPS-12 (user j.miller)',
    sourceType: 'WIN_EVENT',
    protocolOrEventId: 'Security 4769 (service ticket requested)',
    shortAction: 'RC4 TICKET FOR SVC_SQL_PROD',
    info: 'CORP-DC01 gives j.miller a service ticket for svc_sql_prod. Its protected part uses RC4 (type 0x17)',
    sizeOrCode: 'Type 0x17',
    severity: 'HIGH',
    mitreId: 'T1558.003',
    explanation:
      'The field ServiceName contains the account, not the service name. The value 0x27 (DES, RC4, AES-Sk) is the assumed setting for an account whose own setting is empty: RC4 for the ticket, AES only for the session key. That is why TicketEncryptionType is 0x17 and SessionKeyEncryptionType is 0x12. The domain controller works as designed, and the request itself is legitimate.',
    rawLog: ticket4769('2025-11-18T09:12:32.644380100Z', 'svc_sql_prod', 1842, '0x27 (DES, RC4, AES-Sk)', '0x17', 50214),
    detectionRule: {
      type: 'SIGMA',
      title: 'RC4 service ticket for an account that is not a computer',
      ruleCode: `title: RC4 Service Ticket for a User Account
status: test
references:
  - https://github.com/SigmaHQ/sigma/blob/master/rules/windows/builtin/security/win_security_susp_rc4_kerberos.yml
logsource:
  product: windows
  service: security
detection:
  selection:
    EventID: 4769
    TicketOptions: '0x40810000'
    TicketEncryptionType: '0x17'
  reduction:
    ServiceName|endswith: '$'
  condition: selection and not reduction
level: medium`,
      mitigation:
        'The rule follows the public SigmaHQ rule. Old systems that still need RC4 cause false alarms, so list them first. An attacker who asks for AES tickets only is not found by this rule.',
    },
  },
  {
    id: 'kerb-evt-4',
    no: 4,
    stageIndex: 2,
    timestamp: '00:01.291',
    sourceNodeId: 'dc01',
    targetNodeId: 'siem',
    sourceLabel: 'CORP-DC01 (10.20.10.10)',
    targetLabel: 'SIEM (rule for the decoy account)',
    sourceType: 'WIN_EVENT',
    protocolOrEventId: 'Security 4769 (service ticket requested)',
    shortAction: 'DECOY ACCOUNT TOUCHED',
    info: 'The tool also requests a ticket for svc_backup_adm. This account is a decoy, and no service uses it',
    sizeOrCode: 'Type 0x17',
    severity: 'CRITICAL',
    mitreId: 'T1558.003',
    explanation:
      'The defenders created a user account with an invented service name and a long random password. Nobody has a reason to ask for a ticket to it. Rubeus asks for every account with a service name when no single account is chosen, so it steps into this trap. The alarm names the user and the address of the workstation.',
    rawLog: ticket4769('2025-11-18T09:12:32.699014800Z', 'svc_backup_adm', 1907, '0x27 (DES, RC4, AES-Sk)', '0x17', 50215),
    detectionRule: {
      type: 'SIGMA',
      title: 'Any service ticket for the decoy account',
      ruleCode: `title: Service Ticket Requested for a Decoy Account
status: experimental
logsource:
  product: windows
  service: security
detection:
  selection:
    EventID: 4769
    ServiceName: 'svc_backup_adm'
  condition: selection
level: critical`,
      mitigation:
        'Every match is an alarm, whatever the encryption type is. Keep the decoy believable, for example with an old creation date, and give it a long random password. An attacker who picks single accounts can avoid it.',
    },
  },
  {
    id: 'kerb-evt-5',
    no: 5,
    stageIndex: 3,
    timestamp: '54:52.592',
    sourceNodeId: 'wks_ops',
    targetNodeId: 'rig',
    sourceLabel: 'WKS-OPS-12, file roast.txt',
    targetLabel: 'Attacker computer with a graphics card',
    sourceType: 'SERVER_LOG',
    protocolOrEventId: 'File roast.txt and hashcat output',
    shortAction: 'PASSWORD FOUND OFFLINE',
    info: 'The attacker guesses the password of svc_sql_prod on an own computer. No server of the company takes part',
    sizeOrCode: 'hashcat 13100',
    severity: 'CRITICAL',
    mitreId: 'T1110.002',
    explanation:
      'The second half of this log is on the attacker’s computer, and the company never sees it. Each guess is turned into a key and tested against the saved ticket. A wrong guess costs nothing: there is no failed logon (event 4625) and no locked account. The speed is the published benchmark of one RTX 4090 for this mode. The run time is an example: it starts at 10:00:43 and ends with the found password at 10:07:24.',
    rawLog: `# WKS-OPS-12, C:\\Users\\j.miller\\Downloads\\roast.txt (one line, shortened)
$krb5tgs$23$*svc_sql_prod$corp.local$MSSQLSvc/FIN-SQL01.corp.local:1433*$7E1C09B4D2A85F3360C1B7EE94A20D58$A91F3C5E08D7...

# Attacker computer: hashcat -m 13100 roast.txt words.txt -r variants.rule (shortened)
$krb5tgs$23$*svc_sql_prod$corp.local$MSSQLSvc/FIN-SQL01.corp.local:1433*$7e1c09b4d2a85f3360c1b7ee94a20d58$a91f3c5e08d7...:Winter2024!SQL
Status...........: Cracked
Hash.Mode........: 13100 (Kerberos 5, etype 23, TGS-REP)
Time.Started.....: Tue Nov 18 10:00:43 2025 (6 mins, 41 secs)
Speed.#1.........:  3478.0 MH/s`,
    detectionRule: {
      type: 'YARA',
      title: 'Saved service tickets in a file',
      ruleCode: `rule Kerberoast_Ticket_File
{
  meta:
    description = "Service tickets in the format for password guessing"
  strings:
    $rc4 = "$krb5tgs$23$*" ascii wide
    $aes = "$krb5tgs$18$" ascii wide
  condition:
    any of them
}`,
      mitigation:
        'The guessing itself cannot be detected. The rule finds the file on the workstation if it is saved there. Hacking tools and training files contain the same text. Only the password protects now: a password of 25 or more random characters, or a managed account, makes guessing hopeless.',
    },
  },
  {
    id: 'kerb-evt-6',
    no: 6,
    stageIndex: 4,
    timestamp: '88:35.984',
    sourceNodeId: 'wks_ops',
    targetNodeId: 'dc01',
    sourceLabel: 'WKS-OPS-12 (10.20.14.44)',
    targetLabel: 'CORP-DC01 (10.20.10.10)',
    sourceType: 'WIN_EVENT',
    protocolOrEventId: 'Security 4768 (sign-in ticket requested)',
    shortAction: 'SERVICE ACCOUNT SIGNS IN',
    info: 'svc_sql_prod signs in from a workstation. The password is correct at the first try',
    sizeOrCode: 'Status 0x0',
    severity: 'HIGH',
    mitreId: 'T1078.002',
    explanation:
      'The attacker types the found password, and Windows makes the keys from it. PreAuthEncryptionType 0x12 shows that an AES key was used. A stolen NT hash alone gives no AES key, so this fits a sign-in with the real password and not Pass the Hash. Nothing in the event is forged. Only the place is wrong: this account normally signs in from FIN-SQL01.',
    rawLog: `<System><Provider Name="Microsoft-Windows-Security-Auditing" /><EventID>4768</EventID><Version>2</Version><TimeCreated SystemTime="2025-11-18T10:41:07.392201700Z" /><Computer>CORP-DC01.corp.local</Computer></System>
<EventData>
<Data Name="TargetUserName">svc_sql_prod</Data>
<Data Name="TargetDomainName">CORP.LOCAL</Data>
<Data Name="TargetSid">${DOMAIN_SID}-1842</Data>
<Data Name="ServiceName">krbtgt</Data>
<Data Name="ServiceSid">${DOMAIN_SID}-502</Data>
<Data Name="TicketOptions">0x40810010</Data>
<Data Name="Status">0x0</Data>
<Data Name="TicketEncryptionType">0x12</Data>
<Data Name="PreAuthType">2</Data>
<Data Name="IpAddress">::ffff:10.20.14.44</Data>
<Data Name="IpPort">50377</Data>
<Data Name="AccountSupportedEncryptionTypes">0x27 (DES, RC4, AES-Sk)</Data>
<Data Name="PreAuthEncryptionType">0x12</Data>
</EventData>
(shortened: the other fields are left out)`,
    detectionRule: {
      type: 'SIGMA',
      title: 'Service account signs in from outside the server network',
      ruleCode: `title: Service Account Sign-In From Outside the Server Network
status: experimental
logsource:
  product: windows
  service: security
detection:
  selection:
    EventID: 4768
    TargetUserName|startswith: 'svc_'
    Status: '0x0'
  servers:
    IpAddress|startswith: '::ffff:10.20.30.'
  condition: selection and not servers
level: high`,
      mitigation:
        'A service account works from few known servers. Limit where it may sign in, and report every other address.',
    },
  },
  {
    id: 'kerb-evt-7',
    no: 7,
    stageIndex: 4,
    timestamp: '88:36.224',
    sourceNodeId: 'wks_ops',
    targetNodeId: 'fin_sql',
    sourceLabel: 'WKS-OPS-12 (10.20.14.44)',
    targetLabel: 'FIN-SQL01 (10.20.30.15), SMB port 445',
    sourceType: 'WIN_EVENT',
    protocolOrEventId: 'Security 4624 (successful logon)',
    shortAction: 'NETWORK LOGON ON FIN-SQL01',
    info: 'FIN-SQL01 accepts svc_sql_prod over the network (logon type 3) with Kerberos. The account is a local administrator there',
    sizeOrCode: 'Logon type 3',
    severity: 'CRITICAL',
    mitreId: 'T1021.002',
    explanation:
      'The server sees a correct ticket and opens the administrative share ADMIN$. AuthenticationPackageName is Kerberos and KeyLength is 0. With the password this is a normal logon, so no trick is visible. The combination is what matters: a service account, a network logon, and the address of an office workstation.',
    rawLog: `<System><Provider Name="Microsoft-Windows-Security-Auditing" /><EventID>4624</EventID><Version>2</Version><TimeCreated SystemTime="2025-11-18T10:41:07.631944500Z" /><Computer>FIN-SQL01.corp.local</Computer></System>
<EventData>
<Data Name="SubjectUserSid">S-1-0-0</Data>
<Data Name="SubjectUserName">-</Data>
<Data Name="TargetUserSid">${DOMAIN_SID}-1842</Data>
<Data Name="TargetUserName">svc_sql_prod</Data>
<Data Name="TargetDomainName">CORP.LOCAL</Data>
<Data Name="TargetLogonId">0x9f20c4</Data>
<Data Name="LogonType">3</Data>
<Data Name="LogonProcessName">Kerberos</Data>
<Data Name="AuthenticationPackageName">Kerberos</Data>
<Data Name="WorkstationName">-</Data>
<Data Name="KeyLength">0</Data>
<Data Name="IpAddress">10.20.14.44</Data>
<Data Name="IpPort">50381</Data>
<Data Name="ElevatedToken">%%1842</Data>
</EventData>
(shortened: the other fields are left out)`,
    detectionRule: {
      type: 'SIGMA',
      title: 'Service account logs on to a server from the workstation network',
      ruleCode: `title: Service Account Network Logon From a Workstation
status: experimental
logsource:
  product: windows
  service: security
detection:
  selection:
    EventID: 4624
    LogonType: 3
    TargetUserName|startswith: 'svc_'
    IpAddress|startswith: '10.20.14.'
  condition: selection
level: high`,
      mitigation:
        'Remove service accounts from the group of local administrators. Block SMB from workstations to servers where nobody needs it.',
    },
  },
  {
    id: 'kerb-evt-8',
    no: 8,
    stageIndex: 4,
    timestamp: '88:48.462',
    sourceNodeId: 'fin_sql',
    targetNodeId: 'siem',
    sourceLabel: 'FIN-SQL01 (10.20.30.15)',
    targetLabel: 'SIEM (System log)',
    sourceType: 'WIN_EVENT',
    protocolOrEventId: 'System 7045 (service installed)',
    shortAction: 'FOREIGN SERVICE INSTALLED',
    info: 'A new service SqlHealthDiag starts a program from C:\\Windows\\Temp with the rights of LocalSystem',
    sizeOrCode: 'Event 7045',
    severity: 'CRITICAL',
    mitreId: 'T1569.002',
    explanation:
      'The attacker copied the program over ADMIN$ and then asked the service manager of the server to install and start it. This is the usual way from a file share to a running program. The name imitates a tool of the database. The path gives it away: real services do not run from the folder for temporary files.',
    rawLog: `<System><Provider Name="Service Control Manager" Guid="{555908d1-a6d7-4695-8e1e-26931d2012f4}" /><EventID>7045</EventID><Version>0</Version><TimeCreated SystemTime="2025-11-18T10:41:19.870255100Z" /><Channel>System</Channel><Computer>FIN-SQL01.corp.local</Computer><Security UserID="${DOMAIN_SID}-1842" /></System>
<EventData>
<Data Name="ServiceName">SqlHealthDiag</Data>
<Data Name="ImagePath">C:\\Windows\\Temp\\SqlHealthDiag.exe</Data>
<Data Name="ServiceType">user mode service</Data>
<Data Name="StartType">demand start</Data>
<Data Name="AccountName">LocalSystem</Data>
</EventData>
(shortened)`,
    detectionRule: {
      type: 'SIGMA',
      title: 'New service with a program in the temporary folder',
      ruleCode: `title: Service Installed From the Temporary Folder
status: experimental
references:
  - https://github.com/SigmaHQ/sigma/blob/master/rules/windows/builtin/system/service_control_manager/win_system_service_install_uncommon.yml
logsource:
  product: windows
  service: system
detection:
  selection:
    Provider_Name: 'Service Control Manager'
    EventID: 7045
    ImagePath|contains: '\\Windows\\Temp\\'
  condition: selection
level: high`,
      mitigation:
        'The rule uses one condition of a public SigmaHQ rule. Isolate the server, save the program as evidence, and check what the service did. A program that already ran with LocalSystem had full control of FIN-SQL01.',
    },
  },
  {
    id: 'kerb-evt-9',
    no: 9,
    stageIndex: 4,
    timestamp: '1 day later',
    sourceNodeId: 'dc01',
    targetNodeId: 'siem',
    sourceLabel: 'CORP-DC01 (10.20.10.10)',
    targetLabel: 'SIEM (check after the repair)',
    sourceType: 'WIN_EVENT',
    protocolOrEventId: 'Security 4769 (service ticket requested)',
    shortAction: 'AES TICKET AFTER THE REPAIR',
    info: 'The database now runs with the managed account gmsa_sql01$. Its ticket uses AES (type 0x12)',
    sizeOrCode: 'Type 0x12',
    severity: 'INFO',
    mitreId: 'T1558.003',
    explanation:
      'This is a test by the defenders. The user k.lang asks from WKS-SEC-03 (10.20.40.21), a clean computer that had no part in the attack. ServiceSupportedEncryptionTypes shows 0x1F, although the account is set to AES only. This is no failed repair: domain controllers up to Windows Server 2022 always show DES and RC4 in this field too. TicketEncryptionType 0x12 shows what the ticket really uses. Any user still gets a ticket, and that is normal. But the key now comes from a long random password that Windows itself makes and changes every 30 days. AES also slows every guess down. The password is what makes the ticket useless for guessing; AES alone would only cost the attacker more time.',
    rawLog: ticket4769('2025-11-19T14:20:05.118430600Z', 'gmsa_sql01$', 1964, '0x1F (DES, RC4, AES128-SHA96, AES256-SHA96)', '0x12', 51090, 'k.lang', '10.20.40.21'),
    detectionRule: {
      type: 'KQL',
      title: 'Which accounts still get RC4 tickets?',
      ruleCode: `SecurityEvent
| where EventID == 4769
| parse EventData with * '"ServiceName">' Service '<' *
| parse EventData with * '"TicketEncryptionType">' TicketType '<' *
| where TicketType == "0x17"
| summarize Requests = count() by Service`,
      mitigation:
        'This is a list for the clean-up and no alarm. The event above does not appear in it, because its ticket uses AES. Every account that remains in the list needs a new password, a managed account, or a written reason.',
    },
  },
];
