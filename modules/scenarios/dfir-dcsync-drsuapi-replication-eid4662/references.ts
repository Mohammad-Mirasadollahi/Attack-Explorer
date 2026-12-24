import type { ScenarioAttributionProfile } from '@/lib/attack-sources-and-legal';
import type { ThreatIntelContextData } from '@/lib/threat-intel-service';

const ID = 'dfir-dcsync-drsuapi-replication-eid4662';

export const attribution: ScenarioAttributionProfile = {
  scenarioId: ID,
  scenarioCode: 'T1003.006',
  mitreTechniques: [
    { id: 'T1078.002', name: 'Valid Accounts: Domain Accounts', tactic: 'Privilege Escalation', url: 'https://attack.mitre.org/techniques/T1078/002/' },
    { id: 'T1003.006', name: 'OS Credential Dumping: DCSync', tactic: 'Credential Access', url: 'https://attack.mitre.org/techniques/T1003/006/' },
    { id: 'T1558.001', name: 'Steal or Forge Kerberos Tickets: Golden Ticket', tactic: 'Credential Access', url: 'https://attack.mitre.org/techniques/T1558/001/' },
  ],
  multiSourceSynthesis:
    'The Microsoft specification MS-DRSR defines the replication call and the permission check on the server. The schema pages give the names and GUIDs of the rights, and the event pages give the fields of 4662 and 4624. Sean Metcalf described how the attack uses this call, and the mimikatz source shows the tool itself. Microsoft and CISA explain why krbtgt is reset twice. The names, addresses and the order of events in this scenario are invented; the layout of the log lines was compared with a recorded sample.',
  primarySources: [
    {
      id: 'ms-drsr-getncchanges', organization: 'Microsoft', title: 'MS-DRSR: IDL_DRSGetNCChanges (Opnum 3)', referenceCode: 'MS-DRSR',
      licenseOrTerms: 'Microsoft Open Specifications, linked and not copied',
      url: 'https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-drsr/b63730ac-614c-431c-9501-28d6aca91894',
      usageSummary: 'Definition of the call. The pages below it describe the permission check of the server and the required encryption.',
    },
    {
      id: 'ms-right-get-changes', organization: 'Microsoft', title: 'DS-Replication-Get-Changes extended right', referenceCode: '1131f6aa-9c07-11d1-f79f-00c04fc2dcd2',
      licenseOrTerms: 'Microsoft Learn, linked and not copied',
      url: 'https://learn.microsoft.com/en-us/windows/win32/adschema/r-ds-replication-get-changes',
      usageSummary: 'Name and GUID of the first right.',
    },
    {
      id: 'ms-right-get-changes-all', organization: 'Microsoft', title: 'DS-Replication-Get-Changes-All extended right', referenceCode: '1131f6ad-9c07-11d1-f79f-00c04fc2dcd2',
      licenseOrTerms: 'Microsoft Learn, linked and not copied',
      url: 'https://learn.microsoft.com/en-us/windows/win32/adschema/r-ds-replication-get-changes-all',
      usageSummary: 'Name and GUID of the second right, which allows the replication of secret domain data.',
    },
    {
      id: 'ms-replication-8453', organization: 'Microsoft', title: 'Active Directory replication error 8453: Replication access was denied', referenceCode: 'ERROR-8453',
      licenseOrTerms: 'Microsoft Learn, linked and not copied',
      url: 'https://learn.microsoft.com/en-us/troubleshoot/windows-server/active-directory/replication-error-8453',
      usageSummary: 'Which group of the domain controllers is expected to have which of the two rights.',
    },
    {
      id: 'ms-event-4662', organization: 'Microsoft', title: '4662(S, F): An operation was performed on an object', referenceCode: 'Event 4662',
      licenseOrTerms: 'Microsoft Learn, linked and not copied',
      url: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4662',
      usageSummary: 'Fields of the event, the need for a SACL, and the Logon ID as the link to event 4624.',
    },
    {
      id: 'ms-krbtgt-reset', organization: 'Microsoft', title: 'AD Forest Recovery: Reset the krbtgt password', referenceCode: 'AD-FOREST-RECOVERY-KRBTGT',
      licenseOrTerms: 'Microsoft Learn, linked and not copied',
      url: 'https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/forest-recovery-guide/ad-forest-recovery-reset-the-krbtgt-password',
      usageSummary: 'Password history of two, two resets, and ten hours between them.',
    },
    {
      id: 'cisa-cm0050', organization: 'CISA', title: 'Reset Kerberos Ticket Granting Ticket (KRBTGT) Password Twice', referenceCode: 'CM0050',
      licenseOrTerms: 'U.S. Government Public Domain',
      url: 'https://www.cisa.gov/eviction-strategies-tool/info-countermeasures/CM0050',
      usageSummary: 'The same procedure as part of the removal of an attacker.',
    },
    {
      id: 'mitre-t1003-006', organization: 'MITRE ATT&CK', title: 'OS Credential Dumping: DCSync', referenceCode: 'T1003.006',
      licenseOrTerms: 'MITRE ATT&CK Terms of Use',
      url: 'https://attack.mitre.org/techniques/T1003/006/',
      usageSummary: 'Definition, known users of the technique, and the advice to control the replication rights.',
    },
    {
      id: 'adsecurity-dcsync', organization: 'Sean Metcalf, ADSecurity.org', title: 'Mimikatz DCSync Usage, Exploitation, and Detection', referenceCode: 'ADSECURITY-1729',
      licenseOrTerms: 'Public research article, cited',
      url: 'https://adsecurity.org/?p=1729',
      usageSummary: 'How the attack works, that a regular account with the rights is enough, and detection by a list of domain controller addresses.',
    },
    {
      id: 'mimikatz-dcsync-source', organization: 'Benjamin Delpy (gentilkiwi)', title: 'mimikatz source: kuhl_m_lsadump_dc.c', referenceCode: 'lsadump::dcsync',
      licenseOrTerms: 'CC BY 4.0, linked and not copied',
      url: 'https://github.com/gentilkiwi/mimikatz/blob/master/mimikatz/modules/lsadump/kuhl_m_lsadump_dc.c',
      usageSummary: 'The options of the command, the calls that it makes and the text that it prints.',
    },
    {
      id: 'nviso-dcsync-network', organization: 'NVISO Labs', title: 'Detecting DCSync and DCShadow Network Traffic', referenceCode: 'NVISO-2021-11-15',
      licenseOrTerms: 'Public research article, cited',
      url: 'https://blog.nviso.eu/2021/11/15/detecting-dcsync-and-dcshadow-network-traffic/',
      usageSummary: 'The interface UUID as bytes in the traffic, and the place of the sensor.',
    },
    {
      id: 'sigma-4662', organization: 'SigmaHQ', title: 'Active Directory Replication from Non Machine Account', referenceCode: '17d619c1-e020-4347-957e-1d1207455c93',
      licenseOrTerms: 'Detection Rule License 1.1',
      url: 'https://github.com/SigmaHQ/sigma/blob/master/rules/windows/builtin/security/win_security_ad_replication_non_machine_account.yml',
      usageSummary: 'Model for the rule on event 4662, with the audit settings that it needs.',
    },
    {
      id: 'splunk-attack-data', organization: 'Splunk Threat Research', title: 'attack_data: recorded DCSync sample', referenceCode: 'T1003.006/mimikatz',
      licenseOrTerms: 'Apache License 2.0',
      url: 'https://github.com/splunk/attack_data/tree/master/datasets/attack_techniques/T1003.006',
      usageSummary: 'Recorded events 4624 and 4662 and a Zeek line of the same request. Logon ID and port match between them.',
    },
  ],
  syntheticDataNotice:
    'All log lines, host names, account names, SIDs, process numbers and memory contents are invented for training. The domain corp.example uses a name that is reserved for examples (RFC 2606).',
};

export const intel: ThreatIntelContextData = {
  scenarioId: ID,
  scenarioCode: 'T1003.006',
  scenarioName: 'DCSync: A Workstation Asks a Domain Controller for Its Secrets',
  summary:
    'DCSync uses a regular function of Active Directory. There is no CVE and no patch. Whoever holds two replication rights can ask a domain controller for the password data of any account.',
  multiSourceSynthesis:
    'MITRE ATT&CK lists the technique for espionage groups and for criminal groups. The entries below repeat what its pages state about each of them.',
  cves: [],
  actorGroups: [
    { name: 'APT29', aliases: 'Midnight Blizzard, NOBELIUM', targetSectors: 'Campaign C0024: government, consulting, technology, telecom and other organizations', notableCampaign: 'SolarWinds Compromise: used privileged accounts to replicate directory data with domain controllers.' },
    { name: 'LAPSUS$', aliases: 'DEV-0537, Strawberry Tempest', targetSectors: 'Government, manufacturing, higher education, energy, healthcare, technology, telecommunications and media', notableCampaign: 'Used DCSync to gather credentials for further rights.' },
    { name: 'Storm-0501', aliases: 'No other name listed by MITRE', targetSectors: 'No sectors listed by MITRE', notableCampaign: 'Used DCSync to extract credentials from victims.' },
  ],
  realWorldAdvisories: [
    'CISA CM0050: Reset Kerberos Ticket Granting Ticket (KRBTGT) Password Twice',
    'MITRE ATT&CK C0024: SolarWinds Compromise',
    'MITRE ATT&CK C0027: domain replication by Scattered Spider',
  ],
  groundedSources: [
    { title: 'MITRE ATT&CK: DCSync', uri: 'https://attack.mitre.org/techniques/T1003/006/' },
    { title: 'MITRE ATT&CK: SolarWinds Compromise (C0024)', uri: 'https://attack.mitre.org/campaigns/C0024/' },
    { title: 'MITRE ATT&CK: LAPSUS$ (G1004)', uri: 'https://attack.mitre.org/groups/G1004/' },
    { title: 'MITRE ATT&CK: Storm-0501 (G1053)', uri: 'https://attack.mitre.org/groups/G1053/' },
  ],
  sourceMode: 'CURATED_INTELLIGENCE_CACHE',
  fetchedAt: '2026-12-23T00:00:00.000Z',
};
