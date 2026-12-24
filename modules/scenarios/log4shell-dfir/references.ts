import type { ScenarioAttributionProfile } from '@/lib/attack-sources-and-legal';
import type { ThreatIntelContextData } from '@/lib/threat-intel-service';

export const attribution: ScenarioAttributionProfile = {
  scenarioId: 'log4shell-dfir',
  scenarioCode: 'CVE-2021-44228',
  mitreTechniques: [
    { id: 'T1190', name: 'Exploit Public-Facing Application', tactic: 'Initial Access', url: 'https://attack.mitre.org/techniques/T1190/' },
    { id: 'T1059.004', name: 'Command and Scripting Interpreter: Unix Shell', tactic: 'Execution', url: 'https://attack.mitre.org/techniques/T1059/004/' },
  ],
  multiSourceSynthesis:
    'The Log4j source code at tag rel/2.14.1 shows how a logged message is evaluated, and the code at rel/2.17.1 shows what changed. The Apache security page and NVD give the affected versions. CISA advisory AA21-356A describes the disguised texts and the block of outbound LDAP. The research note of Moritz Bechler explains why Java before 8u191 loads the foreign class. The combination of Nginx, Zeek and auditd evidence is the work of this scenario and is not taken from one of these pages.',
  primarySources: [
    {
      id: 'apache-log4j-security',
      organization: 'Apache Software Foundation',
      title: 'Apache Logging Services: Security',
      referenceCode: 'CVE-2021-44228',
      licenseOrTerms: 'Apache License 2.0',
      url: 'https://logging.apache.org/security.html',
      usageSummary: 'Affected and fixed versions, severity, and the later flaws CVE-2021-45046, CVE-2021-45105 and CVE-2021-44832.',
    },
    {
      id: 'apache-log4j-source',
      organization: 'Apache Software Foundation',
      title: 'Log4j 2.14.1 source code: Interpolator.java',
      referenceCode: 'rel/2.14.1',
      licenseOrTerms: 'Apache License 2.0',
      url: 'https://github.com/apache/logging-log4j2/blob/rel/2.14.1/log4j-core/src/main/java/org/apache/logging/log4j/core/lookup/Interpolator.java',
      usageSummary: 'The table strLookupMap and the entry jndi, which the memory section compares.',
    },
    {
      id: 'nvd-cve-2021-44228',
      organization: 'NIST National Vulnerability Database',
      title: 'CVE-2021-44228 Detail',
      referenceCode: 'CVE-2021-44228',
      licenseOrTerms: 'Public Domain',
      url: 'https://nvd.nist.gov/vuln/detail/CVE-2021-44228',
      usageSummary: 'Official description and score, and the versions in which the function was switched off and removed.',
    },
    {
      id: 'cisa-aa21-356a',
      organization: 'CISA and partner agencies',
      title: 'Mitigating Log4Shell and Other Log4j-Related Vulnerabilities',
      referenceCode: 'AA21-356A',
      licenseOrTerms: 'U.S. Government Public Domain',
      url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa21-356a',
      usageSummary: 'Warns that the text can be disguised in many ways and recommends to block outbound LDAP or to use an allowlist.',
    },
    {
      id: 'cisa-log4j-guidance',
      organization: 'CISA',
      title: 'Apache Log4j Vulnerability Guidance',
      referenceCode: 'CISA-LOG4J-GUIDANCE',
      licenseOrTerms: 'U.S. Government Public Domain',
      url: 'https://www.cisa.gov/news-events/news/apache-log4j-vulnerability-guidance',
      usageSummary: 'Names the versions to install: 2.17.1 for Java 8, 2.12.4 for Java 7 and 2.3.2 for Java 6.',
    },
    {
      id: 'zeek-ldap-baseline',
      organization: 'Zeek Project',
      title: 'Zeek 7.0 test baseline: conn.log of an LDAP connection on another port',
      referenceCode: 'zeek v7.0.0',
      licenseOrTerms: 'BSD 3-Clause',
      url: 'https://github.com/zeek/zeek/blob/v7.0.0/testing/btest/Baseline/scripts.base.protocols.ldap.diff_port/conn.log',
      usageSummary: 'Shows that Zeek recognises LDAP on any port and writes the service as ldap_tcp.',
    },
    {
      id: 'bechler-jndi',
      organization: 'Moritz Bechler',
      title: 'PSA: Log4Shell and the current state of JNDI injection',
      referenceCode: 'MBECHLER-2021-12-10',
      licenseOrTerms: 'Public research note, cited',
      url: 'https://mbechler.github.io/2021/12/10/PSA_Log4Shell_JNDI_Injection',
      usageSummary: 'Which Java versions load a class from a remote directory answer, and what remains possible on newer ones.',
    },
    {
      id: 'crs-log4j-blog',
      organization: 'OWASP Core Rule Set',
      title: 'CRS and Log4j / Log4Shell / CVE-2021-44228',
      referenceCode: 'CRS rule 1005 (December 2021)',
      licenseOrTerms: 'Published guidance, linked and not copied',
      url: 'https://coreruleset.org/20211213/crs-and-log4j-log4shell-cve-2021-44228/',
      usageSummary: 'Why a fixed text is not enough, and the rule that looks for a lookup inside a lookup.',
    },
    {
      id: 'sigma-java-children',
      organization: 'SigmaHQ',
      title: 'Suspicious Java Children Processes',
      referenceCode: 'd292e0af-9a18-420c-9525-ec0ac3936892',
      licenseOrTerms: 'Detection Rule License 1.1',
      url: 'https://github.com/SigmaHQ/sigma/blob/master/rules/linux/process_creation/proc_creation_lnx_susp_java_children.yml',
      usageSummary: 'Model for the rule that reports a shell started by java.',
    },
  ],
  syntheticDataNotice:
    'All log lines, host names, process numbers and memory contents are invented for training. The external address belongs to the documentation range 198.51.100.0/24 (RFC 5737).',
};

export const intel: ThreatIntelContextData = {
  scenarioId: 'log4shell-dfir',
  scenarioCode: 'CVE-2021-44228',
  scenarioName: 'Log4Shell: A Logged Header Makes a Java Server Run Foreign Code',
  summary:
    'CVE-2021-44228 was published on 10 December 2021. Within days it was used for mass scans, crypto miners and targeted attacks. VMware Horizon servers were hit especially often.',
  multiSourceSynthesis:
    'MITRE ATT&CK campaign C0017 documents the use by APT41 against US state governments. CISA advisory AA22-320A documents an Iranian government-sponsored group in a federal network. CrowdStrike describes an attempt by AQUATIC PANDA against a VMware Horizon server.',
  cves: [
    { id: 'CVE-2021-44228', cvss: '10.0 CRITICAL', status: 'CISA KEV since 10 December 2021', description: 'Log4j 2.0-beta9 to 2.14.1 evaluates lookup expressions in logged messages. The repair releases for older Java versions (2.3.1 and later 2.3.x, 2.12.2 and later 2.12.x) are not affected.' },
    { id: 'CVE-2021-45046', cvss: '9.0 CRITICAL', status: 'CISA KEV since 1 May 2023', description: 'The first repair in 2.15.0 was incomplete for a non-default pattern layout with a context lookup.' },
  ],
  actorGroups: [
    { name: 'APT41', aliases: 'Wicked Panda, Brass Typhoon, BARIUM', targetSectors: 'US state governments (campaign C0017)', notableCampaign: 'C0017, May 2021 to February 2022: used CVE-2021-44228 and CVE-2021-44207 in USAHerds.' },
    { name: 'Iranian government-sponsored group (AA22-320A)', aliases: 'Not named in the advisory', targetSectors: 'US federal civilian agency', notableCampaign: 'Used Log4Shell on an unpatched VMware Horizon server and installed a crypto miner and a credential harvester.' },
    { name: 'AQUATIC PANDA', aliases: 'China-based group tracked by CrowdStrike', targetSectors: 'Large academic institution', notableCampaign: 'Tried to use Log4Shell on a VMware Horizon server. CrowdStrike noticed it through child processes of Tomcat.' },
  ],
  realWorldAdvisories: [
    'CISA AA21-356A: Mitigating Log4Shell and Other Log4j-Related Vulnerabilities',
    'CISA AA22-174A: Malicious Cyber Actors Continue to Exploit Log4Shell in VMware Horizon Systems',
    'CISA AA22-320A: Iranian Government-Sponsored APT Actors Compromise Federal Network, Deploy Crypto Miner, Credential Harvester',
    'CISA Emergency Directive 22-02 (closed, its actions moved to BOD 22-01)',
  ],
  groundedSources: [
    { title: 'MITRE ATT&CK: C0017', uri: 'https://attack.mitre.org/campaigns/C0017/' },
    { title: 'CISA AA22-320A', uri: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-320a' },
    { title: 'CrowdStrike: AQUATIC PANDA and Log4Shell', uri: 'https://www.crowdstrike.com/en-us/blog/overwatch-exposes-aquatic-panda-in-possession-of-log-4-shell-exploit-tools/' },
  ],
  sourceMode: 'CURATED_INTELLIGENCE_CACHE',
  fetchedAt: '2026-12-22T00:00:00.000Z',
};
