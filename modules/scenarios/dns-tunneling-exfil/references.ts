import type { ScenarioAttributionProfile } from '@/lib/attack-sources-and-legal';
import type { ThreatIntelContextData } from '@/lib/threat-intel-service';

export const attribution: ScenarioAttributionProfile = {
  scenarioId: 'dns-tunneling-exfil',
  scenarioCode: 'T1071.004',
  mitreTechniques: [
    { id: 'T1132.001', name: 'Data Encoding: Standard Encoding', tactic: 'Command and Control', url: 'https://attack.mitre.org/techniques/T1132/001/' },
    { id: 'T1071.004', name: 'Application Layer Protocol: DNS', tactic: 'Command and Control', url: 'https://attack.mitre.org/techniques/T1071/004/' },
    { id: 'T1041', name: 'Exfiltration Over C2 Channel', tactic: 'Exfiltration', url: 'https://attack.mitre.org/techniques/T1041/' },
  ],
  multiSourceSynthesis:
    'RFC 1035 gives the size limits of a DNS name. The source code of dnscat2 shows how the client packs, encrypts and sends its data, and which structures stay in its memory. The Sysmon page of Microsoft and the Sysmon guide of TrustedSec show what event 22 records and what it misses. The Zeek source code gives the fields of dns.log, and the BIND manual describes response policy zones. CISA advises to let only the own resolvers use port 53. The combination of these parts in one company network is the work of this scenario and is not taken from one of these pages.',
  primarySources: [
    { id: 'rfc1035', organization: 'IETF', title: 'Domain Names: Implementation and Specification', referenceCode: 'RFC 1035, sections 2.3.4 and 3.3.14', licenseOrTerms: 'IETF Trust Legal Provisions', url: 'https://www.rfc-editor.org/rfc/rfc1035', usageSummary: 'A label has at most 63 octets, a name at most 255. A TXT record holds one or more character strings.' },
    { id: 'dnscat2-source', organization: 'Ron Bowes (iagox86)', title: 'dnscat2 source code: client/tunnel_drivers/driver_dns.c', referenceCode: 'dnscat2 v0.07', licenseOrTerms: 'BSD 3-Clause', url: 'https://github.com/iagox86/dnscat2/blob/master/client/tunnel_drivers/driver_dns.c', usageSummary: 'Hexadecimal labels, packet size, record types and the own UDP socket. Other files of the same project show the encryption, the command DOWNLOAD and the memory structures.' },
    { id: 'ms-sysmon', organization: 'Microsoft Sysinternals', title: 'Sysmon', referenceCode: 'Events 1, 3 and 22', licenseOrTerms: 'Microsoft Learn terms of use', url: 'https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon', usageSummary: 'Meaning of the events. Event 3 is disabled by default.' },
    { id: 'trustedsec-sysmon-dns', organization: 'TrustedSec', title: 'Sysmon Community Guide: DNS Query', referenceCode: 'chapters/dns-query.md', licenseOrTerms: 'Linked and summarised, not copied', url: 'https://github.com/trustedsec/SysmonCommunityGuide/blob/master/chapters/dns-query.md', usageSummary: 'Event 22 sees only questions through the DnsQuery functions of dnsapi.dll. Programs with their own DNS code are missed.' },
    { id: 'zeek-dns', organization: 'Zeek Project', title: 'Zeek 7.0 source: DNS analysis script', referenceCode: 'zeek v7.0.0, base/protocols/dns/main.zeek', licenseOrTerms: 'BSD 3-Clause', url: 'https://github.com/zeek/zeek/blob/v7.0.0/scripts/base/protocols/dns/main.zeek', usageSummary: 'Names of the fields in dns.log.' },
    { id: 'bind-rpz', organization: 'Internet Systems Consortium', title: 'BIND 9.18 Administrator Reference Manual: response-policy', referenceCode: 'BIND 9.18', licenseOrTerms: 'Mozilla Public License 2.0', url: 'https://bind9.readthedocs.io/en/v9.18.24/reference.html', usageSummary: 'Policy actions of a response policy zone, and the option qname-wait-recurse, which decides whether the question still goes out.' },
    { id: 'cisa-dns-memo', organization: 'CISA', title: 'Addressing Domain Name System Resolution on Federal Networks', referenceCode: 'Memorandum of 21 April 2020', licenseOrTerms: 'U.S. Government Public Domain', url: 'https://www.cisa.gov/sites/default/files/publications/Addressing_DNS_Resolution_on_Federal_Networks_Memo.pdf', usageSummary: 'Drop port 53 except for authorised DNS servers, drop port 853, and disable DNS over HTTPS in browsers by policy.' },
    { id: 'elastic-plight', organization: 'Elastic', title: 'Plight at the End of the Tunnel', referenceCode: 'Elastic blog', licenseOrTerms: 'Linked and summarised, not copied', url: 'https://www.elastic.co/blog/plight-end-tunnel', usageSummary: 'Why content delivery networks and reputation lookups over DNS look like tunnels.' },
    { id: 'sigma-dns-tools', organization: 'SigmaHQ', title: 'DNS Exfiltration and Tunneling Tools Execution', referenceCode: '98a96a5a-64a0-4c42-92c5-489da3866cb0', licenseOrTerms: 'Detection Rule License 1.1', url: 'https://github.com/SigmaHQ/sigma', usageSummary: 'Model for the rule that reports the program name dnscat2.' },
  ],
  syntheticDataNotice:
    'All log lines, host names, process numbers, DNS names and memory contents are invented for training. The external address belongs to the documentation range 198.51.100.0/24 (RFC 5737), and the domain ends in .example, which is reserved (RFC 2606).',
};

export const intel: ThreatIntelContextData = {
  scenarioId: 'dns-tunneling-exfil',
  scenarioCode: 'T1071.004',
  scenarioName: 'DNS Tunneling: Data Leaves in the Names of Questions',
  summary:
    'DNS tunneling needs no flaw in a program. It uses the fact that a company resolver carries questions from inside to any name server on the internet. Public tools such as dnscat2 and Iodine do it, and state-sponsored groups have used them.',
  multiSourceSynthesis:
    'CISA advisory AA24-249A of September 2024 describes how GRU Unit 29155 used dnscat/2 and Iodine. Unit 42 describes the malware BONDUPDATER of the group OilRig, which received commands in DNS TXT records in August 2018.',
  cves: [],
  actorGroups: [
    { name: 'GRU Unit 29155', aliases: 'Cadet Blizzard, Ember Bear, UNC2589', targetSectors: 'Government, transport, energy, finance and health care, mainly in Ukraine and NATO members', notableCampaign: 'AA24-249A: tunneled IPv4 traffic with dnscat/2 and Iodine.' },
    { name: 'OilRig', aliases: 'APT34, Evasive Serpens', targetSectors: 'Government in the Middle East', notableCampaign: 'August 2018: the BONDUPDATER malware used DNS TXT records for its commands.' },
  ],
  realWorldAdvisories: [
    'CISA AA24-249A: Russian Military Cyber Actors Target U.S. and Global Critical Infrastructure',
    'CISA memorandum of 21 April 2020: Addressing Domain Name System Resolution on Federal Networks',
    'Unit 42, September 2018: OilRig uses updated BONDUPDATER, which tunnels its commands through DNS TXT records',
  ],
  groundedSources: [
    { title: 'CISA AA24-249A', uri: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-249a' },
    { title: 'MITRE ATT&CK: Ember Bear (G1003)', uri: 'https://attack.mitre.org/groups/G1003/' },
    { title: 'Unit 42: OilRig uses updated BONDUPDATER', uri: 'https://unit42.paloaltonetworks.com/unit42-oilrig-uses-updated-bondupdater-target-middle-eastern-government/' },
  ],
  sourceMode: 'CURATED_INTELLIGENCE_CACHE',
  fetchedAt: '2026-12-23T00:00:00.000Z',
};
