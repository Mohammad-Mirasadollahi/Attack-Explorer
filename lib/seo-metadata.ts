import type { AttackScenario } from '@/modules/scenarios/types';
import { SCENARIO_CATALOG, type ScenarioCatalogEntry } from './scenario-catalog';
import { formatAttackCategoryLabel } from './attack-category-labels';
import {
  getScenarioAttribution,
  GLOBAL_FRAMEWORK_SOURCES,
  LEGAL_COMPLIANCE_STATEMENT,
} from './attack-sources-and-legal';
import { getCuratedThreatIntel } from './threat-intel-service';

import {
  AUTHOR_PROFILE,
  buildGlobalSiteJsonLd,
  buildRootJsonLd,
  CANONICAL_CONTENT_LAST_MODIFIED,
  DEFAULT_SITE_URL,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  PLATFORM_FAQ_ITEMS,
  resolveSiteUrl,
} from './seo-root-metadata';

export {
  AUTHOR_PROFILE,
  buildGlobalSiteJsonLd,
  buildRootJsonLd,
  CANONICAL_CONTENT_LAST_MODIFIED,
  DEFAULT_SITE_URL,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  PLATFORM_FAQ_ITEMS,
  resolveSiteUrl,
};

const DANGLING_TRAILING_WORDS =
  /\s+(?:to|of|in|for|via|by|with|on|at|from|the|a|an|and|or)$/i;

function trimAtWordBoundary(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const slice = clean.slice(0, maxLen + 1);
  const lastSpace = slice.lastIndexOf(' ');
  let cut =
    lastSpace >= Math.floor(maxLen * 0.5)
      ? slice.slice(0, lastSpace)
      : clean.slice(0, maxLen);
  let prev = '';
  while (cut !== prev) {
    prev = cut;
    cut = cut
      .replace(/[\s,;:–—&/-]+$/g, '')
      .replace(DANGLING_TRAILING_WORDS, '')
      .trim();
  }
  return cut;
}

/**
 * Entity-first SERP title overrides for multi-clause scenario names so every
 * rendered `<title>` (`%s | Attack Explorer`, 18-char suffix) stays strictly
 * within 30–60 characters without mid-phrase cuts or double parentheticals.
 */
const SCENARIO_SEO_TITLE_OVERRIDES: Record<string, string> = {
  'ransomware-shadow-wipe': 'LockBit 3.0 Ransomware Analysis (T1486)',
  '3cx-desktopapp-supply-chain-lazarus': '3CX Supply-Chain Attack (CVE-2023-29059)',
  'ai-rag-indirect-prompt-injection-mcp-tool-audit':
    'RAG Prompt Injection & MCP Audit (T1190)',
  'solarwinds-sunburst-orion-supply-chain':
    'SolarWinds SUNBURST & SUNSPOT (T1195.002)',
  'xz-utils-cve-2024-3094-backdoor': 'XZ Utils liblzma Backdoor (CVE-2024-3094)',
  'zerologon-netlogon-cve-2020-1472': 'Zerologon Netlogon Bypass (CVE-2020-1472)',
  'react2shell-rsc-flight-rce-cve-2025-55182':
    'React2Shell RSC RCE (CVE-2025-55182)',
};

/**
 * Strips leading vendor-citation prefixes (e.g. "Elastic Security Labs & MSRC — ")
 * while keeping attack-first names intact, then formats a concise SERP title
 * so `<title>` with the ` | Attack Explorer` template fits cleanly within 30–60 chars
 * without mid-phrase cuts, dangling prepositions, or double parentheticals.
 */
export function buildScenarioSeoTitle(scenario: AttackScenario): string {
  const override = SCENARIO_SEO_TITLE_OVERRIDES[scenario.id];
  if (override) {
    return override;
  }

  let coreName = scenario.name.replace(/\s+/g, ' ').trim();
  const dashIdx = coreName.indexOf(' — ');
  if (dashIdx > 0) {
    const prefix = coreName.slice(0, dashIdx);
    const remainder = coreName.slice(dashIdx + 3).trim();
    if (remainder && (prefix.includes('&') || prefix.includes(','))) {
      coreName = remainder;
    }
  }

  const primaryCode = scenario.code.split('/')[0].trim();
  const hasCodeOrCveAlready =
    coreName.toLowerCase().includes(primaryCode.toLowerCase()) ||
    /\(CVE-\d{4}-\d+\)/i.test(coreName);
  const suffix = hasCodeOrCveAlready ? '' : ` (${primaryCode})`;
  // Rendered title appends " | Attack Explorer" (18 chars); cap at 42 so total <= 60 chars.
  const maxCoreLen = Math.max(16, 42 - suffix.length);

  let shortCore = coreName;
  if (shortCore.length > maxCoreLen) {
    const candidates = [
      shortCore.indexOf(':'),
      shortCore.indexOf(' — '),
      shortCore.indexOf(' & '),
      shortCore.indexOf(','),
    ].filter((idx) => idx >= 10 && idx <= maxCoreLen);

    if (candidates.length > 0) {
      const bestSplit = Math.max(...candidates);
      shortCore = shortCore.slice(0, bestSplit).trim();
    } else {
      shortCore = trimAtWordBoundary(shortCore, maxCoreLen);
    }
  }

  // Prevent double parentheticals like "Name (Alias) (T1055)"
  if (suffix && shortCore.endsWith(')')) {
    const withoutTrailingParen = shortCore
      .replace(/\s*\([^)]*\)\s*$/, '')
      .trim();
    if (withoutTrailingParen.length >= 10) {
      shortCore = withoutTrailingParen;
    }
  }

  return `${shortCore}${suffix}`;
}

/**
 * Crafts a unique, SERP-safe 120–160 character meta description for a scenario page
 * without mid-word truncation.
 */
export function buildScenarioSeoDescription(scenario: AttackScenario): string {
  const subtitle = scenario.shortSubtitle.replace(/\s+/g, ' ').replace(/\.+$/, '').trim();
  const suffixLong = `. Interactive ${scenario.stages.length}-stage MITRE ATT&CK, Sysmon/SIEM telemetry & DFIR simulation.`;
  const suffixMed = `. Interactive ${scenario.stages.length}-stage MITRE ATT&CK & DFIR simulation.`;
  const suffixShort = ` (${scenario.stages.length}-stage MITRE ATT&CK DFIR lab).`;

  if (subtitle.length + suffixLong.length <= 160) {
    return `${subtitle}${suffixLong}`;
  }
  if (subtitle.length + suffixMed.length <= 160) {
    return `${subtitle}${suffixMed}`;
  }
  if (subtitle.length + suffixShort.length <= 160 && subtitle.length + suffixShort.length >= 120) {
    return `${subtitle}${suffixShort}`;
  }

  const targetBudget = 160 - suffixShort.length;
  const trimmed = trimAtWordBoundary(subtitle, targetBudget);
  return `${trimmed}${suffixShort}`;
}

/**
 * Builds Schema.org ProfilePage + BreadcrumbList JSON-LD for /about.
 */
export function buildAboutJsonLd(siteUrlInput?: string) {
  const siteUrl = resolveSiteUrl(siteUrlInput);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${siteUrl}/about#profile`,
        url: `${siteUrl}/about`,
        name: `About ${AUTHOR_PROFILE.name} — Creator of Attack Explorer`,
        description:
          'Creator profile, verified social links, and defensive cybersecurity engineering methodology behind Attack Explorer.',
        dateModified: CANONICAL_CONTENT_LAST_MODIFIED,
        inLanguage: 'en',
        isPartOf: {
          '@id': `${siteUrl}/#website`,
        },
        mainEntity: {
          '@type': 'Person',
          '@id': `${siteUrl}/#author`,
          name: AUTHOR_PROFILE.name,
          jobTitle: AUTHOR_PROFILE.role,
          url: `${siteUrl}/about`,
          sameAs: [...AUTHOR_PROFILE.sameAs],
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${siteUrl}/about#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Attack Explorer',
            item: siteUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'About the Creator',
            item: `${siteUrl}/about`,
          },
        ],
      },
    ],
  };
}

/**
 * Builds Schema.org CollectionPage + BreadcrumbList JSON-LD for /sources.
 */
export function buildSourcesJsonLd(siteUrlInput?: string) {
  const siteUrl = resolveSiteUrl(siteUrlInput);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${siteUrl}/sources#collection`,
        url: `${siteUrl}/sources`,
        name: 'Analytical Sources, Citations, Legal Compliance & Scenario Directory | Attack Explorer',
        description:
          'Authoritative cybersecurity threat intelligence sources, MITRE ATT&CK citations, synthetic telemetry compliance, and scenario directory for Attack Explorer.',
        dateModified: CANONICAL_CONTENT_LAST_MODIFIED,
        inLanguage: 'en',
        isPartOf: {
          '@id': `${siteUrl}/#website`,
        },
        mainEntity: {
          '@type': 'ItemList',
          name: 'Attack Explorer Live MITRE ATT&CK & DFIR Scenario Directory',
          numberOfItems: SCENARIO_CATALOG.length,
          itemListElement: SCENARIO_CATALOG.map((sc, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: `${sc.code}: ${sc.name}`,
            url: `${siteUrl}/scenarios/${encodeURIComponent(sc.id)}`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${siteUrl}/sources#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Attack Explorer',
            item: siteUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Sources, Citations & Scenario Directory',
            item: `${siteUrl}/sources`,
          },
        ],
      },
    ],
  };
}

/**
 * Returns up to `limit` related scenarios in the same attack category or MITRE tactic phase
 * to enforce Cybersecurity Topic Cluster lateral internal linking.
 */
export function getRelatedClusterScenarios(
  scenario: Pick<AttackScenario, 'id' | 'category' | 'primaryMitrePhase'>,
  limit = 6
): ScenarioCatalogEntry[] {
  const sameCategory = SCENARIO_CATALOG.filter(
    (s) => s.id !== scenario.id && s.category === scenario.category
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const samePhase = SCENARIO_CATALOG.filter(
    (s) =>
      s.id !== scenario.id &&
      s.category !== scenario.category &&
      s.primaryMitrePhase === scenario.primaryMitrePhase
  );
  const picked = [...sameCategory, ...samePhase];
  if (picked.length >= limit) {
    return picked.slice(0, limit);
  }
  const pickedIds = new Set<string>([scenario.id, ...picked.map((s) => s.id)]);
  const crossClusterFallback = SCENARIO_CATALOG.filter(
    (s) => !pickedIds.has(s.id)
  ).sort(
    (a, b) =>
      Math.abs(a.primaryMitrePhase - scenario.primaryMitrePhase) -
      Math.abs(b.primaryMitrePhase - scenario.primaryMitrePhase)
  );
  return [...picked, ...crossClusterFallback].slice(0, limit);
}

export interface ScenarioBreadcrumbItem {
  position: number;
  name: string;
  /** Relative path/hash for Next.js <Link> navigation in the UI */
  href: string;
  /** Absolute canonical URL for Schema.org ListItem.item */
  item: string;
  isCurrent?: boolean;
}

/**
 * Converts an AttackCategory code (e.g. "RANSOMWARE_EXTORTION") into a deterministic
 * HTML anchor slug (e.g. "category-ransomware-extortion") used in /sources and breadcrumbs.
 */
export function formatCategoryAnchorId(category: string): string {
  const clean = category
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `category-${clean || 'general'}`;
}

/**
 * Dynamically builds the 4-level navigation hierarchy for a scenario page:
 * 1. Attack Explorer (/)
 * 2. Scenarios (/sources#scenario-directory)
 * 3. <Category Label> (/sources#category-<slug>)
 * 4. <Scenario Code>: <Scenario Name> (/scenarios/<id>)
 */
export function buildScenarioBreadcrumbs(
  scenario: AttackScenario,
  siteUrlInput?: string
): ScenarioBreadcrumbItem[] {
  const siteUrl = resolveSiteUrl(siteUrlInput);
  const categoryLabel = formatAttackCategoryLabel(scenario.category);
  const categoryAnchor = formatCategoryAnchorId(scenario.category);
  const encodedId = encodeURIComponent(scenario.id);
  const scenarioPath = `/scenarios/${encodedId}`;

  return [
    {
      position: 1,
      name: 'Attack Explorer',
      href: '/',
      item: siteUrl,
    },
    {
      position: 2,
      name: 'Scenarios',
      href: '/sources#scenario-directory',
      item: `${siteUrl}/sources#scenario-directory`,
    },
    {
      position: 3,
      name: categoryLabel,
      href: `/sources#${categoryAnchor}`,
      item: `${siteUrl}/sources#${categoryAnchor}`,
    },
    {
      position: 4,
      name: `${scenario.code}: ${scenario.name}`,
      href: scenarioPath,
      item: `${siteUrl}${scenarioPath}`,
      isCurrent: true,
    },
  ];
}

/**
 * Builds the Schema.org BreadcrumbList JSON-LD object dynamically from the
 * scenario's navigation hierarchy (Root -> Scenarios -> Category -> Scenario).
 */
export function buildScenarioBreadcrumbJsonLd(
  scenario: AttackScenario,
  siteUrlInput?: string
) {
  const siteUrl = resolveSiteUrl(siteUrlInput);
  const scenarioUrl = `${siteUrl}/scenarios/${encodeURIComponent(scenario.id)}`;
  const breadcrumbs = buildScenarioBreadcrumbs(scenario, siteUrl);

  return {
    '@type': 'BreadcrumbList' as const,
    '@id': `${scenarioUrl}#breadcrumb`,
    name: `${scenario.code} Navigation Hierarchy`,
    numberOfItems: breadcrumbs.length,
    itemListElement: breadcrumbs.map((crumb) => ({
      '@type': 'ListItem' as const,
      position: crumb.position,
      name: crumb.name,
      item: crumb.item,
    })),
  };
}

/**
 * Builds per-scenario Schema.org JSON-LD (TechArticle + HowTo + BreadcrumbList)
 * for path-based scenario landing pages (/scenarios/[id]).
 * Includes Google Search Central & CTI SEO recommended properties:
 * image, datePublished, dateModified, proficiencyLevel, articleSection, keywords, about, mentions, and citation.
 */
export function buildScenarioJsonLd(
  scenario: AttackScenario,
  siteUrlInput?: string
) {
  const siteUrl = resolveSiteUrl(siteUrlInput);
  const scenarioUrl = `${siteUrl}/scenarios/${encodeURIComponent(scenario.id)}`;
  const attribution = getScenarioAttribution(scenario);
  const intel = getCuratedThreatIntel(scenario);
  const categoryLabel = formatAttackCategoryLabel(scenario.category);
  const breadcrumbNode = buildScenarioBreadcrumbJsonLd(scenario, siteUrl);

  const keywords = Array.from(
    new Set([
      scenario.code,
      scenario.category,
      categoryLabel,
      ...scenario.stages.map((st) => st.mitreTechniqueId),
      ...intel.cves.map((c) => c.id),
      'MITRE ATT&CK',
      'DFIR',
      'SIEM',
      'Sysmon',
    ])
  );

  const mentions = [
    ...intel.cves.map((cve) => ({
      '@type': 'Thing',
      name: `${cve.id} (${cve.cvss})`,
      description: cve.description,
    })),
    ...intel.actorGroups.map((actor) => ({
      '@type': 'Organization',
      name: actor.name,
      alternateName: actor.aliases,
      description: actor.notableCampaign,
    })),
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${scenarioUrl}#article`,
        headline: `${scenario.code}: ${scenario.name} — MITRE ATT&CK & DFIR Forensic Analysis`,
        description: scenario.overview,
        image: `${siteUrl}/og-image.png`,
        datePublished: CANONICAL_CONTENT_LAST_MODIFIED,
        dateModified: CANONICAL_CONTENT_LAST_MODIFIED,
        url: scenarioUrl,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': scenarioUrl,
        },
        inLanguage: 'en',
        proficiencyLevel: 'Expert',
        articleSection: categoryLabel,
        keywords,
        breadcrumb: {
          '@id': `${scenarioUrl}#breadcrumb`,
        },
        author: {
          '@type': 'Person',
          '@id': `${siteUrl}/#author`,
          name: AUTHOR_PROFILE.name,
          url: `${siteUrl}/about`,
          sameAs: [...AUTHOR_PROFILE.sameAs],
        },
        publisher: {
          '@type': 'Organization',
          '@id': `${siteUrl}/#organization`,
          name: 'Attack Explorer',
          url: siteUrl,
          logo: {
            '@type': 'ImageObject',
            url: `${siteUrl}/icon-512.png`,
            width: 512,
            height: 512,
          },
        },
        isPartOf: {
          '@id': `${siteUrl}/#website`,
        },
        about: attribution.mitreTechniques.map((tech) => ({
          '@type': 'Thing',
          name: `${tech.id} — ${tech.name} (${tech.tactic})`,
          url: tech.url,
        })),
        mentions,
        citation: attribution.primarySources.map((src) => ({
          '@type': 'CreativeWork',
          name: `${src.organization}: ${src.title}`,
          url: src.url,
        })),
      },
      {
        '@type': 'HowTo',
        '@id': `${scenarioUrl}#walkthrough`,
        name: `How to Analyze and Detect ${scenario.name} (${scenario.code})`,
        description: scenario.shortSubtitle,
        image: `${siteUrl}/og-image.png`,
        totalTime: 'PT10M',
        step: scenario.stages.map((st) => {
          const stageEvents = scenario.telemetry.filter(
            (ev) => ev.stageIndex === st.index
          );
          const mitigationSummary =
            stageEvents[0]?.detectionRule?.mitigation ||
            st.keySpecs.map((ks) => `${ks.term}: ${ks.value}`).join('; ');
          return {
            '@type': 'HowToStep',
            position: st.index,
            name: `Stage ${st.index}: ${st.title} (${st.mitreTechniqueId})`,
            text: `${st.description} Detection & Key Specs: ${mitigationSummary}`,
            url: `${scenarioUrl}#stage-${st.index}`,
          };
        }),
      },
      breadcrumbNode,
    ],
  };
}

export interface AgentMarkdownResult {
  markdown: string;
  status: 200 | 404;
}

/**
 * Resolves clean Markdown and HTTP status (200 or 404) for AI agents and GEO crawlers
 * negotiating `Accept: text/markdown` (Module 06 Rule `ax/markdown-response`).
 */
/** Scenario asked for via /scenarios/[id] or ?scenario=<id>. */
export function requestedScenarioId(pathname: string, searchParams?: URLSearchParams): string | null {
  const match = pathname.match(/^\/scenarios\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : (searchParams?.get('scenario') || null);
}

export function resolveAgentMarkdownResponse(
  pathname: string,
  searchParams?: URLSearchParams,
  siteUrlInput?: string,
  /** The scenario named by requestedScenarioId, which the caller has loaded. */
  scenario?: AttackScenario
): AgentMarkdownResult {
  const siteUrl = resolveSiteUrl(siteUrlInput);

  if (pathname === '/about' || pathname === '/about/') {
    return {
      status: 200,
      markdown: [
        `# About ${AUTHOR_PROFILE.name} — Creator of Attack Explorer`,
        '',
        `- **Role:** ${AUTHOR_PROFILE.role}`,
        `- **Canonical URL:** ${siteUrl}/about`,
        `- **GitHub:** https://github.com/Mohammad-Mirasadollahi`,
        `- **X (Twitter):** https://x.com/M_Mirasadollahi`,
        `- **LinkedIn:** https://www.linkedin.com/in/mohammad-mirasadollahi/`,
        `- **Security Contact:** mailto:security@attackexplorer.org`,
        '',
        '## Platform Mission',
        `Attack Explorer bridges high-level network architecture diagrams with low-level SIEM/Sysmon log and process memory forensics across ${SCENARIO_CATALOG.length} documented adversary scenarios mapped to MITRE ATT&CK.`,
        '',
        '## Legal & Synthetic Telemetry Notice',
        LEGAL_COMPLIANCE_STATEMENT.syntheticDataGuarantee,
        '',
      ].join('\n'),
    };
  }

  if (pathname === '/sources' || pathname === '/sources/') {
    const fwList = GLOBAL_FRAMEWORK_SOURCES.map(
      (fw) =>
        `- **${fw.organization} (${fw.referenceCode}):** [${fw.title}](${fw.url}) — ${fw.usageSummary}`
    ).join('\n');
    const allScenariosList = SCENARIO_CATALOG.map(
      (sc) =>
        `- [${sc.code}: ${sc.name}](${siteUrl}/scenarios/${sc.id}) — ${sc.shortSubtitle}`
    ).join('\n');

    return {
      status: 200,
      markdown: [
        '# Analytical Sources, Citations, Legal Compliance & Scenario Directory',
        '',
        `- **Canonical URL:** ${siteUrl}/sources`,
        '',
        '## Global Analytical Frameworks',
        fwList,
        '',
        '## Legal & Synthetic Telemetry Notice',
        LEGAL_COMPLIANCE_STATEMENT.syntheticDataGuarantee,
        '',
        `## Complete Scenario Directory (${SCENARIO_CATALOG.length} Scenarios)`,
        allScenariosList,
        '',
      ].join('\n'),
    };
  }

  const targetScenarioId = requestedScenarioId(pathname, searchParams);
  if (targetScenarioId) {
    if (!scenario) {
      return {
        status: 404,
        markdown: [
          '# 404 — Attack Scenario Not Found',
          '',
          `No live Attack Explorer scenario matches \`${targetScenarioId}\`.`,
          '',
          '## Canonical Navigation',
          `- [Interactive Workbench](${siteUrl}/)`,
          `- [Complete Scenario Directory (${SCENARIO_CATALOG.length} Scenarios)](${siteUrl}/sources)`,
          `- [Concise LLM Guide](${siteUrl}/llms.txt)`,
          `- [Full Scenario Encyclopedia for AI Agents](${siteUrl}/llms-full.txt)`,
          '',
        ].join('\n'),
      };
    }

    const attribution = getScenarioAttribution(scenario);
    const intel = getCuratedThreatIntel(scenario);
    const relatedCluster = getRelatedClusterScenarios(scenario, 5);
    const mitreList = attribution.mitreTechniques
      .map((t) => `- **${t.id}** (${t.name} — *${t.tactic}*): ${t.url}`)
      .join('\n');
    const cveList = intel.cves
      .map((c) => `- **${c.id}** (CVSS: ${c.cvss} · ${c.status}): ${c.description}`)
      .join('\n') || '- None. The attack does not depend on a software vulnerability.';
    const actorList = intel.actorGroups
      .map(
        (a) =>
          `- **${a.name}** (*Aliases: ${a.aliases}* · Sectors: ${a.targetSectors}): ${a.notableCampaign}`
      )
      .join('\n');
    const stagesList = scenario.stages
      .map((st) => {
        const specsText = st.keySpecs
          .map((ks) => `${ks.term}: ${ks.value}`)
          .join(' | ');
        const stageEvents = scenario.telemetry.filter(
          (ev) => ev.stageIndex === st.index
        );
        const mitigationText =
          stageEvents[0]?.detectionRule?.mitigation ||
          'Correlate Sysmon process creation, memory permissions, and SIEM detection rules.';
        return `### Stage ${st.index}: ${st.title} (${st.mitreTechniqueId} · ${st.mitreTechniqueName})\n- **Summary:** ${st.description}\n- **Forensic Specs:** ${specsText}\n- **Defense & Mitigation:** ${mitigationText}`;
      })
      .join('\n\n');
    const sourcesList = attribution.primarySources
      .map(
        (src) =>
          `- **${src.organization} (${src.referenceCode}):** [${src.title}](${src.url}) — ${src.usageSummary}`
      )
      .join('\n');
    const relatedLinks = relatedCluster
      .map(
        (rel) =>
          `- [${rel.code}: ${rel.name}](${siteUrl}/scenarios/${rel.id}) — ${rel.shortSubtitle}`
      )
      .join('\n');

    return {
      status: 200,
      markdown: [
        `# ${scenario.code}: ${scenario.name}`,
        '',
        `> ${scenario.shortSubtitle}`,
        '',
        '## Answer-First Forensic Fact Sheet',
        `- **Canonical URL:** ${siteUrl}/scenarios/${scenario.id}`,
        `- **Interactive Simulator:** ${siteUrl}/?scenario=${scenario.id}`,
        `- **Category:** ${scenario.category} | **Severity:** ${scenario.severity} | **Stages:** ${scenario.stages.length}`,
        `- **MITRE ATT&CK IDs:** ${scenario.stages.map((s) => s.mitreTechniqueId).join(', ')}`,
        `- **CVEs / Advisories:** ${intel.cves.map((c) => `${c.id} (${c.cvss})`).join(', ') || 'none; the attack needs no software vulnerability'}`,
        `- **Attributed Threat Actors:** ${intel.actorGroups.map((a) => a.name).join(', ')}`,
        '',
        '## Scenario Overview',
        scenario.overview,
        '',
        '## Multi-Source Cross-Vendor Synthesis',
        attribution.multiSourceSynthesis,
        '',
        '## CVEs, Vulnerability Advisories & Attributed Threat Actors',
        cveList,
        '',
        actorList,
        '',
        '## MITRE ATT&CK® Techniques Mapped',
        mitreList,
        '',
        `## Kill-Chain Execution Stages (${scenario.stages.length} Stages)`,
        stagesList,
        '',
        '## Authoritative Analytical Sources & Citations',
        sourcesList,
        '',
        '## Related Scenarios in This Topic Cluster',
        relatedLinks,
        '',
        '## Legal & Synthetic Telemetry Notice',
        LEGAL_COMPLIANCE_STATEMENT.syntheticDataGuarantee,
        '',
      ].join('\n'),
    };
  }

  if (pathname !== '/' && pathname !== '') {
    return {
      status: 404,
      markdown: [
        '# 404 — Page Not Found',
        '',
        `The requested route \`${pathname}\` does not exist on Attack Explorer.`,
        '',
        '## Canonical Navigation',
        `- [Interactive Workbench](${siteUrl}/)`,
        `- [About the Creator](${siteUrl}/about)`,
        `- [Sources & Scenario Directory](${siteUrl}/sources)`,
        `- [Concise LLM Guide](${siteUrl}/llms.txt)`,
        '',
      ].join('\n'),
    };
  }

  // Default homepage / application summary markdown covering all live scenarios
  const featuredScenarios = SCENARIO_CATALOG.map(
    (sc) =>
      `- [${sc.code}: ${sc.name}](${siteUrl}/scenarios/${sc.id}) — ${sc.shortSubtitle} (${sc.mitreIds.join(', ')})`
  ).join('\n');

  const frameworkLinks = GLOBAL_FRAMEWORK_SOURCES.map(
    (fw) => `- **${fw.organization} (${fw.referenceCode}):** [${fw.title}](${fw.url})`
  ).join('\n');

  return {
    status: 200,
    markdown: [
      '# Attack Explorer',
      '',
      '> Visual Cyber Attack, Log & Malware Analyzer mapped to MITRE ATT&CK.',
      '',
      'Attack Explorer is an interactive step-by-step visual simulator and analyzer for cyber attacks, SIEM/Sysmon log analysis, and malware behavioral execution mapped to the MITRE ATT&CK Enterprise Matrix.',
      '',
      '## Core Capabilities',
      '- **Attack Simulation:** Step-by-step visual execution of real-world adversary scenarios across Workstation, Domain Controller, and Cloud environments.',
      '- **Log Forensics:** Live Sysmon, Windows Event Log, and SIEM packet breakdown with correlated Sigma detection rules.',
      '- **Behavioral Mapping:** Direct mapping to MITRE ATT&CK tactics, techniques, and sub-techniques (TTPs).',
      '- **Process Memory Inspection:** Process hollowing, VAD memory forensics, and AMSI bypass flowcharts.',
      '',
      '## Key Scenarios Included',
      featuredScenarios,
      '',
      '## Canonical Documentation & E-E-A-T Links',
      `- **Interactive Simulator:** ${siteUrl}/`,
      `- **About the Creator (${AUTHOR_PROFILE.name}):** ${siteUrl}/about`,
      `- **Analytical Sources, Citations & Legal Compliance:** ${siteUrl}/sources`,
      `- **Concise LLM Guide:** ${siteUrl}/llms.txt`,
      `- **Full Scenario Encyclopedia for LLMs (${SCENARIO_CATALOG.length} Scenarios):** ${siteUrl}/llms-full.txt`,
      `- **Security Disclosure Policy:** ${siteUrl}/.well-known/security.txt`,
      '',
      '## Global Analytical Frameworks',
      frameworkLinks,
      '',
    ].join('\n'),
  };
}

/**
 * Generates clean Markdown for AI agents and GEO crawlers negotiating `Accept: text/markdown`
 * (Module 06 Rule `ax/markdown-response`).
 */
export function buildAgentMarkdownResponse(
  pathname: string,
  searchParams?: URLSearchParams,
  siteUrlInput?: string,
  scenario?: AttackScenario
): string {
  return resolveAgentMarkdownResponse(pathname, searchParams, siteUrlInput, scenario)
    .markdown;
}
