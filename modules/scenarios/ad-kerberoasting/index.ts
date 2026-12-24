import { AD_KERBEROASTING_TELEMETRY } from './telemetry';
import type { AttackScenario } from '../types';
import type { RawScenarioStepGuideData } from '@/modules/scenarios/contracts';

export const scenario: AttackScenario = {
  id: 'ad-kerberoasting',
  ownEventTexts: true,
  affectedHost: { name: 'WKS-OPS-12', address: '10.20.14.44', os: 'Windows 11', kind: 'Target Workstation' },
  code: 'T1558.003',
  name: 'Kerberoasting (T1558.003): From Any Domain User to the Password of a Service Account',
  shortSubtitle: 'Active Directory · service names, RC4 service ticket, offline password guessing, SMB logon · events 4769, 4624 and 7045',
  category: 'ACTIVE_DIRECTORY',
  severity: 'HIGH',
  primaryMitrePhase: 5,
  overview:
    'In Active Directory every signed-in user may ask for a service ticket, also for services that the user never opens. A part of this ticket is encrypted with a key made from the password of the service account. Kerberoasting (T1558.003) uses exactly this: the attacker collects tickets, takes them away and guesses the password on an own computer. This scenario follows the account svc_sql_prod. An ordinary user asks CORP-DC01 for its ticket, the ticket comes back with RC4 (type 0x17), and the guessing causes not one failed logon. The found password then opens FIN-SQL01 like a normal logon. Event 4769, a decoy account and event 7045 show the attack. At the end the database gets a managed account whose password nobody can guess.',
  specs: [
    { term: 'REQUIREMENT', value: 'One valid domain account without special rights, and a service account with a weak password' },
    { term: 'WEAK POINT', value: 'A part of the service ticket is encrypted with a key made from the service password' },
    { term: 'RC4 AND AES', value: 'RC4 (0x17) uses the password hash without salt. AES (0x12) uses a salt and 4,096 rounds' },
    { term: 'WINDOWS TODAY', value: 'Since the updates of April 2026 domain controllers use AES for accounts without an own setting' },
    { term: 'EVIDENCE', value: 'Event 4769 on the domain controller, best with a decoy account. The guessing leaves no log' },
    { term: 'REPAIR', value: 'Managed service account (gMSA) or a random password of 25 or more characters, and AES only' },
  ],
  nodes: [
    {
      id: 'rig',
      label: 'Attacker Computer',
      sublabel: 'Outside the company',
      role: 'attacker',
      x: 8,
      y: 30,
      details: {
        osOrType: 'Own computer with a graphics card',
        pidOrPort: 'hashcat, mode 13100',
        privilege: 'Not part of the domain',
        artifacts: [
          'Copy of the file roast.txt',
          'List of words and rules for variants',
          'Found password of svc_sql_prod',
        ],
        description:
          'Here the password is guessed. This computer needs no connection to the company while it works, so no company log shows the guessing.',
      },
    },
    {
      id: 'dc01',
      label: 'CORP-DC01',
      sublabel: '10.20.10.10 · domain controller',
      role: 'domain_controller',
      x: 28,
      y: 30,
      details: {
        osOrType: 'Windows Server 2022, updates of November 2025',
        pidOrPort: 'LDAP port 389, Kerberos port 88',
        privilege: 'Knows the keys of all accounts',
        artifacts: [
          'Event 4769 for every service ticket',
          'Event 4768 for every sign-in ticket',
          'Accounts svc_sql_prod and svc_backup_adm with service names',
        ],
        description:
          'Issues the tickets. It checks who is asking, but not whether this user needs the service. That decision belongs to the service.',
      },
    },
    {
      id: 'wks_ops',
      label: 'WKS-OPS-12',
      sublabel: '10.20.14.44 · office workstation',
      role: 'victim_host',
      x: 50,
      y: 30,
      details: {
        osOrType: 'Windows 11, member of the domain corp.local',
        pidOrPort: 'Workstation network 10.20.14.0/24',
        privilege: 'Session of j.miller, an ordinary user',
        artifacts: [
          'Event 4688 with the command line of Rubeus.exe',
          'File C:\\Users\\j.miller\\Downloads\\roast.txt',
          'Later the source of a logon as svc_sql_prod',
        ],
        description:
          'The attacker already controls the session of j.miller. How that happened is not part of this scenario.',
      },
    },
    {
      id: 'rubeus',
      label: 'Rubeus.exe, PID 4188',
      sublabel: 'Started by powershell.exe',
      role: 'process',
      x: 70,
      y: 30,
      details: {
        osOrType: 'Public tool for Kerberos requests',
        pidOrPort: 'PID 4188, parent PID 3120',
        privilege: 'CORP\\j.miller, medium integrity',
        artifacts: [
          'Service tickets in its memory',
          'Output line that begins with $krb5tgs$23$',
          'LDAP connection to CORP-DC01',
        ],
        description:
          'Searches for accounts with a service name, asks Windows for a ticket to each of them and writes the encrypted parts to a file.',
      },
    },
    {
      id: 'fin_sql',
      label: 'FIN-SQL01',
      sublabel: '10.20.30.15 · finance database',
      role: 'server',
      x: 88,
      y: 30,
      details: {
        osOrType: 'Windows Server with Microsoft SQL Server',
        pidOrPort: 'SQL port 1433, SMB port 445',
        privilege: 'svc_sql_prod is a local administrator here',
        artifacts: [
          'Event 4624, logon type 3, from 10.20.14.44',
          'Event 7045 for the service SqlHealthDiag',
          'Program C:\\Windows\\Temp\\SqlHealthDiag.exe',
        ],
        description:
          'The server whose service account is attacked. The account has more rights than the database needs, and so its password opens the whole server.',
      },
    },
    {
      id: 'siem',
      label: 'SIEM',
      sublabel: 'Collected Windows logs',
      role: 'firewall_siem',
      x: 60,
      y: 72,
      details: {
        osOrType: 'Central log system of the company',
        pidOrPort: 'Receives Security, System and Sysmon logs',
        privilege: 'Read only',
        artifacts: [
          'Rule for event 4769 with type 0x17',
          'Rule for every ticket to the decoy account',
          'Rule for new services in the temporary folder',
        ],
        description:
          'Compares the events. The request for a ticket is visible here, the guessing is not.',
      },
    },
  ],
  processTree: [
    {
      pid: 2960,
      ppid: 2904,
      name: 'explorer.exe (WKS-OPS-12)',
      commandLine: 'C:\\Windows\\explorer.exe',
      user: 'CORP\\j.miller',
      integrity: 'Medium',
      status: 'normal',
      activeFromStage: 1,
      apiCalls: ['Desktop of the user j.miller'],
    },
    {
      pid: 3120,
      ppid: 2960,
      name: 'powershell.exe (WKS-OPS-12)',
      commandLine: 'C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe',
      user: 'CORP\\j.miller',
      integrity: 'Medium',
      status: 'suspicious',
      activeFromStage: 1,
      apiCalls: ['Starts Rubeus.exe with the word kerberoast'],
    },
    {
      pid: 4188,
      ppid: 3120,
      name: 'Rubeus.exe (WKS-OPS-12)',
      commandLine: 'Rubeus.exe kerberoast /outfile:roast.txt',
      user: 'CORP\\j.miller',
      integrity: 'Medium',
      status: 'malicious',
      activeFromStage: 1,
      apiCalls: [
        'DirectorySearcher: finds user accounts with a servicePrincipalName',
        'KerberosRequestorSecurityToken.GetRequest(): returns a message that contains the service ticket',
        'Writes the encrypted part as $krb5tgs$23$… to roast.txt',
      ],
      memoryBlocks: [
        {
          address: '0x0000021A4C0E3B18',
          section: 'Managed heap · service ticket for svc_sql_prod',
          permissions: 'RW-',
          size: '4 KB',
          status: 'vulnerable',
          description:
            'Beginning of the encrypted part of the ticket (EncryptedData in RFC 4120). The bytes A0 03 02 01 17 say: encryption type 0x17, RC4. The bytes A1 03 02 01 05 say: key version 5. The secret bytes follow after 04 82 (why it is marked vulnerable: the key for them comes directly from the service password).',
          hexPreview: 'A0 03 02 01 17 A1 03 02 01 05 A2 82 04 12 04 82  ................',
        },
        {
          address: '0x0000021A4C11A7D0',
          section: 'Managed heap · output line for password guessing',
          permissions: 'RW-',
          size: '4 KB',
          status: 'injected',
          description:
            'Text $krb5tgs$23$…, two bytes per letter as .NET stores it. The tool has turned the ticket into the format that guessing programs read (why it matters: an ordinary program that uses a service never writes this text).',
          hexPreview: '24 00 6B 00 72 00 62 00 35 00 74 00 67 00 73 00  $.k.r.b.5.t.g.s.',
        },
      ],
    },
    {
      pid: 4416,
      ppid: 4380,
      name: 'explorer.exe (WKS-SEC-03)',
      commandLine: 'C:\\Windows\\explorer.exe',
      user: 'CORP\\k.lang',
      integrity: 'Medium',
      status: 'normal',
      activeFromStage: 4,
      apiCalls: ['Desktop of the user k.lang on a clean computer of the defenders'],
    },
    {
      pid: 5324,
      ppid: 4416,
      name: 'powershell.exe (WKS-SEC-03, test after the repair)',
      commandLine: 'C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe',
      user: 'CORP\\k.lang',
      integrity: 'Medium',
      status: 'normal',
      activeFromStage: 4,
      apiCalls: ['KerberosRequestorSecurityToken.GetRequest(): the defenders ask for a ticket to the managed account gmsa_sql01$'],
      memoryBlocks: [
        {
          address: '0x000001C75D2F4E60',
          section: 'Managed heap · service ticket for gmsa_sql01$',
          permissions: 'RW-',
          size: '4 KB',
          status: 'clean',
          description:
            'The same place in a ticket for the managed account. The bytes A0 03 02 01 12 say: encryption type 0x12, AES-256. The user still gets a ticket. But its key comes from a long random password, so guessing leads nowhere.',
          hexPreview: 'A0 03 02 01 12 A1 03 02 01 01 A2 82 04 2A 04 82  .............*..',
        },
      ],
    },
    {
      pid: 712,
      ppid: 604,
      name: 'services.exe (FIN-SQL01)',
      commandLine: 'C:\\Windows\\System32\\services.exe',
      user: 'NT AUTHORITY\\SYSTEM',
      integrity: 'SYSTEM',
      status: 'normal',
      activeFromStage: 4,
      apiCalls: ['Service manager of the server, installs and starts SqlHealthDiag on request'],
    },
    {
      pid: 6604,
      ppid: 712,
      name: 'SqlHealthDiag.exe (FIN-SQL01)',
      commandLine: 'C:\\Windows\\Temp\\SqlHealthDiag.exe',
      user: 'NT AUTHORITY\\SYSTEM',
      integrity: 'SYSTEM',
      status: 'malicious',
      activeFromStage: 4,
      apiCalls: ['Program of the attacker, started as a service with the rights of LocalSystem'],
    },
  ],
  stages: [
    {
      index: 1,
      title: 'The Directory Shows Which Accounts Run a Service',
      subtitle: 'A question that every domain user may ask',
      description:
        'Rubeus.exe runs in the session of j.miller. It asks the directory on CORP-DC01 for user accounts that have a servicePrincipalName. Two accounts match: svc_sql_prod of the finance database and svc_backup_adm.',
      mitreTacticPhase: 5,
      mitreTechniqueId: 'T1558.003',
      mitreTechniqueName: 'Steal or Forge Kerberos Tickets: Kerberoasting',
      activeNodeIds: ['wks_ops', 'rubeus', 'dc01'],
      compromisedNodeIds: ['wks_ops', 'rubeus'],
      keySpecs: [
        { term: 'SERVICE NAME', value: 'MSSQLSvc/FIN-SQL01.corp.local:1433, stored at the account svc_sql_prod' },
        { term: 'SEARCH FILTER', value: '(&(samAccountType=805306368)(servicePrincipalName=*)…)' },
        { term: 'EVIDENCE', value: 'Event 4688 with the command line, Sysmon event 3 to port 389' },
      ],
    },
    {
      index: 2,
      title: 'The Domain Controller Hands Out the Service Ticket',
      subtitle: 'A correct request with a correct answer',
      description:
        'CORP-DC01 checks that j.miller is a valid user and issues a ticket for svc_sql_prod. The protected part of the ticket is encrypted with the RC4 key of this account. The tool also asks for svc_backup_adm. This account is a decoy, and the request raises an alarm.',
      mitreTacticPhase: 5,
      mitreTechniqueId: 'T1558.003',
      mitreTechniqueName: 'Steal or Forge Kerberos Tickets: Kerberoasting',
      activeNodeIds: ['wks_ops', 'rubeus', 'dc01', 'siem'],
      compromisedNodeIds: ['wks_ops', 'rubeus'],
      keySpecs: [
        { term: 'TICKET', value: 'Encryption type 0x17 (RC4), session key type 0x12 (AES)' },
        { term: 'REASON FOR RC4', value: 'The account has no own setting, so the default 0x27 applies on this server' },
        { term: 'EVIDENCE', value: 'Event 4769 for svc_sql_prod and for the decoy svc_backup_adm' },
      ],
    },
    {
      index: 3,
      title: 'The Password Is Guessed on Another Computer',
      subtitle: 'No failed logon and no locked account',
      description:
        'The attacker takes the file roast.txt to an own computer. hashcat turns each guess into a key and tests it against the saved ticket. After less than seven minutes the guess Winter2024!SQL fits.',
      mitreTacticPhase: 5,
      mitreTechniqueId: 'T1110.002',
      mitreTechniqueName: 'Brute Force: Password Cracking',
      activeNodeIds: ['wks_ops', 'rig'],
      compromisedNodeIds: ['wks_ops', 'rig'],
      keySpecs: [
        { term: 'SPEED', value: 'One RTX 4090: 3,478 million guesses per second for RC4, 2.56 million for AES-256' },
        { term: 'COMPANY LOGS', value: 'Nothing. No event 4625, because nobody tries to sign in' },
        { term: 'PROTECTION', value: 'Only the length and the randomness of the password' },
      ],
    },
    {
      index: 4,
      title: 'The Found Password Opens the Finance Server',
      subtitle: 'A normal logon by the wrong person',
      description:
        'The attacker signs in as svc_sql_prod. FIN-SQL01 accepts the account over SMB, because it is a local administrator there. A foreign service starts a program as LocalSystem. Afterwards the defenders isolate the server and move the database to a managed account.',
      mitreTacticPhase: 6,
      mitreTechniqueId: 'T1021.002',
      mitreTechniqueName: 'Remote Services: SMB/Windows Admin Shares',
      activeNodeIds: ['wks_ops', 'dc01', 'fin_sql', 'siem'],
      compromisedNodeIds: ['wks_ops', 'fin_sql'],
      keySpecs: [
        { term: 'NOT PASS THE HASH', value: 'The attacker knows the password itself, so Windows signs in with Kerberos and AES' },
        { term: 'EVIDENCE', value: 'Events 4768 and 4624 from 10.20.14.44, event 7045 for SqlHealthDiag' },
        { term: 'REPAIR', value: 'Managed account gmsa_sql01$, AES only, no local administrator rights' },
      ],
    },
  ],
  telemetry: AD_KERBEROASTING_TELEMETRY,
};

export const stepGuide: RawScenarioStepGuideData = {
  scenarioId: 'ad-kerberoasting',
  briefing: {
    headline: 'Kerberoasting (T1558.003): An Ordinary User, One Ticket, One Weak Password',
    storyAnalogy:
      'A big office house has a service desk. Every member may ask there for a small locked box that belongs to one of the service rooms. The desk checks the membership card and nothing else. The padlock on each box fits the same key as the door of its room. A visitor with an ordinary card asks for the box with the orange sign, carries it to a private workshop and tries one key after another in peace. Nobody hears it, and no alarm rings. At last one key opens the padlock. The same key then opens the door with the orange sign.',
    plainSummary:
      'In this scenario (T1558.003, called Kerberoasting) an attacker with an ordinary domain account asks a domain controller for a service ticket, then guesses the password of the service account on another computer, and signs in to the finance server. Step #1 shows how service accounts are found, Step #2 how the ticket is issued and how a decoy account raises an alarm. Step #3 explains why the guessing leaves no trace in the company, and Step #4 follows the logon with the found password and the repair. The memory section compares two tickets, one with RC4 and one with AES, and shows what really makes a ticket safe.',
    diagramTopologySummary:
      'Six nodes: the computer of the attacker, the domain controller CORP-DC01, the workstation WKS-OPS-12, the tool Rubeus.exe with PID 4188, the finance server FIN-SQL01, and the SIEM.',
    documentedAdvisory:
      'Based on MITRE ATT&CK T1558.003, the Microsoft guidance on Kerberoasting of October 2024, KB5021131 and KB5073381, the source code of Rubeus and hashcat, and RFC 4120, 4757 and 3962.',
  },
  steps: [
    {
      stepNumber: 1,
      mitreId: 'T1558.003',
      plainTitle: 'The Directory Shows Which Accounts Run a Service',
      storyAnalogy:
        'In the public records room stands a drawer with one card for each member of the house. Everybody may read it. A visitor carries the drawer to the table and looks through the cards. Most cards show only a person. Two cards also show the sign of a service room, and these two are laid out on the table.',
      simpleExplanation:
        'A company network has a directory (a database of all users and computers). Some services, such as a database, do not run under a person but under an own user account. The directory stores the name of the service at this account (the servicePrincipalName, short SPN), so that Windows knows whose key belongs to which service. Every signed-in user may read these names. For an attacker this is a list of accounts that are worth attacking.',
      howItWorksInPractice:
        'The attacker starts Rubeus.exe kerberoast (a public tool for Kerberos, the sign-in system of the domain). Without further options it searches the whole domain. The filter is (&(samAccountType=805306368)(servicePrincipalName=*)…) (user accounts that have at least one service name), and it leaves out disabled accounts and the account krbtgt (the account of the ticket service itself). Computer accounts also have service names, but they are not wanted here, because Windows gives them long random passwords. The answer contains svc_sql_prod with the name MSSQLSvc/FIN-SQL01.corp.local:1433 (the database service on port 1433) and svc_backup_adm.',
      diagramAlignment:
        'Step #1: arrow 1 leads from WKS-OPS-12 to Rubeus.exe, the tool that starts there. From the tool the question goes on to CORP-DC01.',
      detectionAndEvidence:
        'Event 4688 on WKS-OPS-12 shows the command line, if this setting is switched on. Sysmon event 3 shows the connection to port 389 of the domain controller, but not the question itself. Both are weak evidence, because the tool can be renamed or replaced. The strong evidence comes in step 2.',
    },
    {
      stepNumber: 2,
      mitreId: 'T1558.003',
      plainTitle: 'The Domain Controller Hands Out the Service Ticket',
      storyAnalogy:
        'At the service desk the visitor shows an ordinary membership card. The clerk looks at the card, and it is valid. The clerk does not ask what the visitor wants in that room. The clerk closes a small box, hangs the padlock with the orange sign on it, and the visitor carries it away.',
      simpleExplanation:
        'In Kerberos nobody sends a password to a service. The user asks the domain controller for a ticket and shows it to the service (a ticket is a small protected message). So that only the right service can read it, a part of the ticket is encrypted with the key of the service account. This key is made from the password of the account. The domain controller does not check whether the user is allowed to use the service, because the service itself decides that. So everybody can get a message that was locked with somebody else’s password.',
      howItWorksInPractice:
        'The account svc_sql_prod has no own list of encryption types (the attribute msDS-SupportedEncryptionTypes, in which an administrator can name the allowed types, is empty). Since the update KB5021131 of November 2022 a domain controller then assumes 0x27 (RC4 for the ticket and AES only for the session key). The attacker therefore gets RC4 without any trick. Windows keeps the setting of this story until the updates of April 2026 (KB5073381). They change the assumed value to 0x18 (AES only). Accounts for which RC4 was entered explicitly still get RC4 tickets after that. Rubeus asks for all accounts found, one after the other, and so it also touches svc_backup_adm (a decoy that no service uses).',
      diagramAlignment:
        'Step #2: arrow 2 leads from CORP-DC01 to WKS-OPS-12, because the ticket travels in this direction.',
      detectionAndEvidence:
        'Every ticket creates event 4769 on the domain controller. Look for TicketEncryptionType 0x17 together with a ServiceName that does not end with a dollar sign (computers and managed accounts end with it). Domain controllers with Windows Server 2016 or later also show the supported types since the update of January 2025. The best signal is the decoy account: any ticket for it is an alarm, also with AES.',
    },
    {
      stepNumber: 3,
      mitreId: 'T1110.002',
      plainTitle: 'The Password Is Guessed on Another Computer',
      storyAnalogy:
        'In a private workshop the box stands on the bench. The visitor puts one key after another into the padlock and turns it. The first keys do not move it. Nobody is there to hear it, and the hands of the clock go on. Then one key turns, and the padlock springs open.',
      simpleExplanation:
        'The attacker does not need the company any more. The saved ticket works as a test: make a key from a guess (a guess is one possible password, taken from a list), try to open the protected part, and compare the checksum (a short control value that is only right when the key was right). If not, take the next guess. On the real sign-in page an account would be locked after some wrong passwords. Here nobody counts. The only limits are the speed of the computer and the quality of the password.',
      howItWorksInPractice:
        'hashcat -m 13100 (the mode for service tickets with RC4) takes a list of words and changes them by rules, for example Winter plus a year and a sign. RC4 tickets are easy to test, because the key is the NT hash (MD4 of the password, without salt and without repetition). A published test shows 3,478 million guesses per second on one RTX 4090. For AES-256 (mode 19700) it shows 2.56 million, because each guess needs 4,096 rounds of PBKDF2 (a function that is slow on purpose). That is about 1,357 times slower. The run of less than seven minutes in this example would take about six days with AES. So AES gives time, but it does not save the weak password Winter2024!SQL.',
      diagramAlignment:
        'Step #3: arrow 3 leads from WKS-OPS-12 to the computer of the attacker. It stands for the copied file. No arrow leads back to the company while the guessing runs.',
      detectionAndEvidence:
        'There is no event for this step. No domain controller sees a failed logon (event 4625 stays away), and no account is locked. This step itself leaves at most the file roast.txt inside the company, if the attacker saved it on the workstation. Therefore the response must start at step 2: after an alarm the password of the account has to be changed at once.',
    },
    {
      stepNumber: 4,
      mitreId: 'T1021.002',
      plainTitle: 'The Found Password Opens the Finance Server',
      storyAnalogy:
        'At the gate a guard watches who comes in. The visitor walks to the door with the orange sign, puts in the found key, and the door slides open like every day. The guard sees a fitting key and looks away. Inside, the visitor puts a small red device on the table, and its lamp starts to shine.',
      simpleExplanation:
        'The attacker now knows the password itself and simply signs in as the service account. The server cannot see a difference between the real service and the stranger. In this company the account may do too much: it is a local administrator of the server. So the attacker can copy a program there and start it. This is not Pass the Hash (that name means a logon with a stolen hash while the password stays unknown).',
      howItWorksInPractice:
        'From WKS-OPS-12 the attacker connects to \\\\FIN-SQL01\\ADMIN$ (a hidden share for administrators, reached over SMB, the file protocol of Windows). CORP-DC01 issues a sign-in ticket for svc_sql_prod, and FIN-SQL01 records a network logon. The attacker copies SqlHealthDiag.exe to C:\\Windows\\Temp and asks the service manager to start it (it runs as LocalSystem, the highest account of the server). After the alarm the defenders isolate both computers, remove the program and rebuild FIN-SQL01. The database moves to gmsa_sql01$ (a group managed service account, whose password Windows creates and changes every 30 days). It is set to AES only and gets no administrator rights. The service name is removed from svc_sql_prod, and that account is disabled.',
      diagramAlignment:
        'Step #4: arrow 4 leads from WKS-OPS-12 to FIN-SQL01. It is the logon with the found password over SMB.',
      detectionAndEvidence:
        'Event 4768 shows svc_sql_prod with the address 10.20.14.44. Event 4624 on FIN-SQL01 shows logon type 3 from the same address. A service account that signs in from an office workstation is suspicious, although the password is correct. Event 7045 names the new service and its program in C:\\Windows\\Temp. The last event 4769 is the test after the repair, made by k.lang on the clean computer WKS-SEC-03 (10.20.40.21). It shows type 0x12 for gmsa_sql01$. The field ServiceSupportedEncryptionTypes still names DES and RC4 there (domain controllers up to Windows Server 2022 always do that, whatever is set).',
    },
  ],
};
