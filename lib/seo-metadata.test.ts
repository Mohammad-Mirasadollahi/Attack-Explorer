import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  resolveSiteUrl,
  buildGlobalSiteJsonLd,
  buildRootJsonLd,
  buildAboutJsonLd,
  buildSourcesJsonLd,
  buildScenarioBreadcrumbs,
  buildScenarioBreadcrumbJsonLd,
  buildScenarioJsonLd,
  buildScenarioSeoTitle,
  buildScenarioSeoDescription,
  buildAgentMarkdownResponse,
  resolveAgentMarkdownResponse,
  CANONICAL_CONTENT_LAST_MODIFIED,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  formatCategoryAnchorId,
  getRelatedClusterScenarios,
  AUTHOR_PROFILE,
} from './seo-metadata';
import { formatAttackCategoryLabel } from './attack-category-labels';
import { ATTACK_SCENARIOS } from './attack-scenarios';
import { readInspectorSources } from './read-inspector-sources';
import robots from '../app/robots';
import sitemap from '../app/sitemap';
import manifest from '../app/manifest';

describe('SEO Audit Compliance Suite (Modules 01–09)', () => {
  it('resolves canonical site URL without trailing slashes', () => {
    assert.equal(resolveSiteUrl('https://www.attackexplorer.com/'), 'https://www.attackexplorer.com');
    assert.equal(resolveSiteUrl('https://www.attackexplorer.com///'), 'https://www.attackexplorer.com');
    assert.equal(resolveSiteUrl(''), 'https://www.attackexplorer.com');
    assert.equal(resolveSiteUrl('MY_APP_URL'), 'https://www.attackexplorer.com');
    assert.equal(resolveSiteUrl('not-a-url'), 'https://www.attackexplorer.com');
  });

  it('generates valid robots.txt rules with AI crawler policies and sitemap pointer (Module 02)', () => {
    const config = robots();
    assert.ok(config.sitemap?.toString().endsWith('/sitemap.xml'));
    const rules = Array.isArray(config.rules) ? config.rules : [config.rules];
    assert.ok(rules.length >= 2);
    const wildcardRule = rules.find((r) => r.userAgent === '*');
    assert.ok(wildcardRule, 'Expected wildcard userAgent rule');
    assert.equal(wildcardRule.allow, '/');
    assert.deepEqual(wildcardRule.disallow, ['/api/']);
  });

  it('generates comprehensive XML sitemap covering /, /about, /sources, and all live bespoke scenarios (Module 02)', () => {
    const entries = sitemap();
    const baseUrl = resolveSiteUrl();
    assert.ok(
      entries.length >= ATTACK_SCENARIOS.length + 3,
      `Expected at least ${ATTACK_SCENARIOS.length + 3} sitemap entries, got ${entries.length}`
    );
    const urls = entries.map((e) => e.url);
    assert.ok(urls.includes(baseUrl));
    assert.ok(urls.some((u) => u.endsWith('/about')));
    assert.ok(urls.some((u) => u.endsWith('/sources')));
    assert.ok(urls.some((u) => u.endsWith('/scenarios/process-hollowing')));
    for (const scenario of ATTACK_SCENARIOS) {
      assert.ok(
        urls.some((u) => u.endsWith(`/scenarios/${scenario.id}`)),
        `Expected /scenarios/${scenario.id} in XML sitemap`
      );
    }
  });

  it('generates valid Web App Manifest (Module 05)', () => {
    const webManifest = manifest();
    assert.equal(webManifest.name, 'Attack Explorer');
    assert.equal(webManifest.short_name, 'AttackExplorer');
    assert.equal(webManifest.display, 'standalone');
    assert.ok(Array.isArray(webManifest.icons) && webManifest.icons.length >= 3);
  });

  it('builds root Schema.org JSON-LD @graph with WebApplication, TechArticle, Person, and FAQPage (Module 04)', () => {
    const graphObj = buildRootJsonLd('https://attackexplorer.org');
    assert.equal(graphObj['@context'], 'https://schema.org');
    assert.equal(graphObj['@graph'].length, 4);

    const [webApp, techArticle, person, faqPage] = graphObj['@graph'];
    assert.equal(webApp['@type'], 'WebApplication');
    assert.equal(webApp.applicationCategory, 'SecurityApplication');
    assert.equal(techArticle['@type'], 'TechArticle');
    assert.equal(person['@type'], 'Person');
    assert.equal(person.name, AUTHOR_PROFILE.name);
    assert.ok(Array.isArray(person.sameAs) && person.sameAs.length >= 3);
    assert.equal(faqPage['@type'], 'FAQPage');
    assert.ok(Array.isArray(faqPage.mainEntity) && faqPage.mainEntity.length >= 3);

    const aboutGraph = buildAboutJsonLd('https://attackexplorer.org');
    assert.equal(aboutGraph['@graph'][0]['@type'], 'ProfilePage');

    const sourcesGraph = buildSourcesJsonLd('https://attackexplorer.org');
    assert.equal(sourcesGraph['@graph'][0]['@type'], 'CollectionPage');
  });

  it('builds per-scenario Schema.org JSON-LD with TechArticle (including image, dateModified, keywords, mentions), HowTo, and dynamic 4-level BreadcrumbList (Module 04)', () => {
    const scenario = ATTACK_SCENARIOS[0];
    const jsonLd = buildScenarioJsonLd(scenario, 'https://attackexplorer.org');
    assert.equal(jsonLd['@context'], 'https://schema.org');
    assert.equal(jsonLd['@graph'].length, 3);

    const [article, howTo, breadcrumb] = jsonLd['@graph'];
    assert.equal(article['@type'], 'TechArticle');
    assert.ok(article.headline.includes(scenario.name));
    assert.equal(article.image, 'https://attackexplorer.org/og-image.png');
    assert.ok(article.datePublished);
    assert.ok(article.dateModified);
    assert.equal(article.articleSection, formatAttackCategoryLabel(scenario.category));
    assert.equal(article.breadcrumb['@id'], breadcrumb['@id']);
    assert.ok(Array.isArray(article.keywords) && article.keywords.includes(scenario.code));
    assert.ok(Array.isArray(article.mentions) && article.mentions.length >= 1);
    assert.equal(howTo['@type'], 'HowTo');
    assert.equal(howTo.step.length, scenario.stages.length);
    assert.equal(breadcrumb['@type'], 'BreadcrumbList');
    assert.equal(breadcrumb.numberOfItems, 4);
    assert.equal(breadcrumb.itemListElement.length, 4);
    assert.deepEqual(
      breadcrumb.itemListElement.map((el) => el.position),
      [1, 2, 3, 4]
    );
    assert.equal(breadcrumb.itemListElement[0].name, 'Attack Explorer');
    assert.equal(breadcrumb.itemListElement[0].item, 'https://attackexplorer.org');
    assert.equal(breadcrumb.itemListElement[1].name, 'Scenarios');
    assert.equal(
      breadcrumb.itemListElement[1].item,
      'https://attackexplorer.org/sources#scenario-directory'
    );
    assert.equal(
      breadcrumb.itemListElement[2].name,
      formatAttackCategoryLabel(scenario.category)
    );
    assert.equal(
      breadcrumb.itemListElement[2].item,
      `https://attackexplorer.org/sources#${formatCategoryAnchorId(scenario.category)}`
    );
    assert.equal(
      breadcrumb.itemListElement[3].name,
      `${scenario.code}: ${scenario.name}`
    );
    assert.equal(
      breadcrumb.itemListElement[3].item,
      `https://attackexplorer.org/scenarios/${scenario.id}`
    );
  });

  it('builds clean Markdown responses for AI agents negotiating Accept: text/markdown across /, /about, /sources, and /scenarios/[id] (Module 06)', () => {
    const rootMd = buildAgentMarkdownResponse('/', undefined, 'https://attackexplorer.org');
    assert.ok(rootMd.startsWith('# Attack Explorer'));
    assert.ok(rootMd.includes('## Core Capabilities'));
    assert.ok(rootMd.includes('/llms-full.txt'));

    const aboutMd = buildAgentMarkdownResponse('/about', undefined, 'https://attackexplorer.org');
    assert.ok(aboutMd.includes('Mohammad Mirasadollahi'));

    const sourcesMd = buildAgentMarkdownResponse('/sources', undefined, 'https://attackexplorer.org');
    assert.ok(sourcesMd.includes('Global Analytical Frameworks'));

    const scenarioMd = buildAgentMarkdownResponse(
      '/scenarios/process-hollowing',
      undefined,
      'https://attackexplorer.org',
      ATTACK_SCENARIOS.find((s) => s.id === 'process-hollowing')
    );
    assert.ok(scenarioMd.includes('Process Hollowing'));
    assert.ok(scenarioMd.includes('## Answer-First Forensic Fact Sheet'));
    assert.ok(scenarioMd.includes('## MITRE ATT&CK® Techniques Mapped'));
    assert.ok(scenarioMd.includes('## Kill-Chain Execution Stages'));
    assert.ok(scenarioMd.includes('## Related Scenarios in This Topic Cluster'));
  });

  it('verifies static SEO, GEO, and security files exist in /public (Modules 05, 06, 07)', () => {
    const rootDir = process.cwd();
    const requiredPublicFiles = [
      'public/og-image.png',
      'public/favicon.ico',
      'public/favicon.svg',
      'public/apple-touch-icon.png',
      'public/llms.txt',
      'public/llms-full.txt',
      'public/.well-known/security.txt',
    ];

    for (const relPath of requiredPublicFiles) {
      const fullPath = path.join(rootDir, relPath);
      assert.ok(fs.existsSync(fullPath), `Expected static file to exist: ${relPath}`);
      const stat = fs.statSync(fullPath);
      assert.ok(stat.size > 0, `Expected non-empty file: ${relPath}`);
    }

    const securityTxt = fs.readFileSync(
      path.join(rootDir, 'public/.well-known/security.txt'),
      'utf8'
    );
    assert.ok(securityTxt.includes('Contact:'));
    assert.ok(securityTxt.includes('Expires:'));
    assert.ok(securityTxt.includes('Canonical:'));
  });

  it('enforces single H1 hierarchy across workbench header and inspector panel (Module 03)', () => {
    const rootDir = process.cwd();
    const headerSource = fs.readFileSync(
      path.join(rootDir, 'components/AttackHeader.tsx'),
      'utf8'
    );
    const inspectorSource = readInspectorSources(rootDir);

    assert.ok(
      headerSource.includes('<h1 className="sr-only">'),
      'Expected server-rendered <h1 className="sr-only"> in AttackHeader.tsx'
    );
    assert.ok(
      !inspectorSource.includes('<h1'),
      'Expected secondary <h1> in InspectorPanel.tsx to be demoted to <h2>'
    );
    assert.ok(
      inspectorSource.includes('<h2') &&
        inspectorSource.includes('data-testid="inspector-scope-title"'),
      'Expected InspectorPanel.tsx scope title to use <h2> while preserving data-testid'
    );
  });

  it('indexes every live bespoke scenario across sitemap, JSON-LD, and agent Markdown while excluding unbuilt backlog slugs (MOD-17 §2.3)', () => {
    const sitemapUrls = sitemap().map((e) => e.url);
    const llmsFullTxt = fs.readFileSync(
      path.join(process.cwd(), 'public/llms-full.txt'),
      'utf8'
    );
    const llmsTxt = fs.readFileSync(
      path.join(process.cwd(), 'public/llms.txt'),
      'utf8'
    );

    assert.ok(ATTACK_SCENARIOS.length >= 1);
    for (const scenario of ATTACK_SCENARIOS) {
      assert.ok(
        sitemapUrls.some((u) => u.endsWith(`/scenarios/${scenario.id}`)),
        `Expected /scenarios/${scenario.id} in XML sitemap`
      );
      const jsonLd = buildScenarioJsonLd(scenario, 'https://attackexplorer.org');
      assert.equal(jsonLd['@graph'][0]['@type'], 'TechArticle');
      assert.equal(jsonLd['@graph'][1]['@type'], 'HowTo');
      assert.equal(jsonLd['@graph'][1].step.length, scenario.stages.length);

      const md = buildAgentMarkdownResponse(
        `/scenarios/${scenario.id}`,
        undefined,
        'https://attackexplorer.org',
        scenario
      );
      assert.ok(md.includes(scenario.name));
      assert.ok(llmsFullTxt.includes(`/scenarios/${scenario.id}`));
      assert.ok(llmsTxt.includes(`/scenarios/${scenario.id}`));
    }

    // Ensure purged factory scenarios are NOT advertised as live URLs until rebuilt bespoke
    const liveIds = new Set(ATTACK_SCENARIOS.map((s) => s.id));
    for (const retiredId of [
      'log4shell-dfir',
      'ad-kerberoasting',
      'pikered-clr-profiler-trusted-binary-loader-chain',
    ]) {
      if (liveIds.has(retiredId)) continue;
      assert.equal(
        sitemapUrls.some((u) => u.endsWith(`/scenarios/${retiredId}`)),
        false,
        `Unbuilt scenario /scenarios/${retiredId} must not appear in XML sitemap`
      );
      assert.equal(
        llmsFullTxt.includes(`/scenarios/${retiredId}`),
        false,
        `Unbuilt scenario /scenarios/${retiredId} must not appear in public/llms-full.txt`
      );
    }
  });

  it('enforces the Mandatory New Scenario & Article Ingestion + SEO/GEO Synchronization Standard across every scenario in ATTACK_SCENARIOS', () => {
    const rootDir = process.cwd();
    const ingestionDocPath = path.join(
      rootDir,
      'docs/scenario-ingestion-and-seo-standard.md'
    );
    const auditChecklistPath = path.join(
      rootDir,
      'seo-audit/09-new-scenario-seo-checklist.md'
    );
    assert.ok(
      fs.existsSync(ingestionDocPath),
      'Expected docs/scenario-ingestion-and-seo-standard.md to exist'
    );
    assert.ok(
      fs.existsSync(auditChecklistPath),
      'Expected seo-audit/09-new-scenario-seo-checklist.md to exist'
    );

    const llmsFullTxt = fs.readFileSync(
      path.join(rootDir, 'public/llms-full.txt'),
      'utf8'
    );
    const sitemapUrls = new Set(sitemap().map((e) => e.url));

    for (const scenario of ATTACK_SCENARIOS) {
      // 1. Valid URL-safe hyphenated slug
      assert.ok(
        /^[a-zA-Z0-9-]+$/.test(scenario.id),
        `Scenario ID "${scenario.id}" must be URL-safe kebab-case for SEO URL /scenarios/${scenario.id}`
      );

      // 2. Present in XML Sitemap
      assert.ok(
        sitemapUrls.has(`https://attackexplorer.org/scenarios/${scenario.id}`) ||
          Array.from(sitemapUrls).some((u) =>
            u.endsWith(`/scenarios/${scenario.id}`)
          ),
        `Scenario "${scenario.id}" is missing from app/sitemap.ts output`
      );

      // 3. Valid Schema.org TechArticle + HowTo + BreadcrumbList JSON-LD with >= 3 citations, mentions, keywords, dateModified, and image
      const jsonLd = buildScenarioJsonLd(scenario, 'https://attackexplorer.org');
      const [article, howTo, breadcrumb] = jsonLd['@graph'];
      assert.equal(article['@type'], 'TechArticle');
      assert.ok(
        Array.isArray(article.citation) && article.citation.length >= 3,
        `Scenario "${scenario.id}" must have >= 3 citations in Schema.org TechArticle JSON-LD`
      );
      assert.ok(
        Array.isArray(article.mentions) && article.mentions.length >= 1,
        `Scenario "${scenario.id}" must include Threat Actor / CVE mentions in Schema.org TechArticle JSON-LD`
      );
      assert.ok(
        Array.isArray(article.keywords) && article.keywords.length > 0,
        `Scenario "${scenario.id}" must include keywords in Schema.org TechArticle JSON-LD`
      );
      assert.equal(howTo['@type'], 'HowTo');
      assert.equal(howTo.step.length, scenario.stages.length);
      assert.equal(breadcrumb['@type'], 'BreadcrumbList');
      assert.equal(breadcrumb.itemListElement.length, 4);

      const uiCrumbs = buildScenarioBreadcrumbs(scenario, 'https://attackexplorer.org');
      const standaloneBreadcrumbLd = buildScenarioBreadcrumbJsonLd(
        scenario,
        'https://attackexplorer.org'
      );
      assert.deepEqual(breadcrumb, standaloneBreadcrumbLd);
      assert.equal(uiCrumbs.length, 4);
      assert.equal(
        uiCrumbs[2].name,
        formatAttackCategoryLabel(scenario.category)
      );
      assert.ok(
        !uiCrumbs[2].name.includes('_'),
        `Breadcrumb category label "${uiCrumbs[2].name}" must be human-readable without raw underscores`
      );
      assert.equal(uiCrumbs[3].isCurrent, true);

      // 4. Topic Cluster Lateral Links (getRelatedClusterScenarios never self-links and scales with live catalog size)
      const related = getRelatedClusterScenarios(scenario, 6);
      const expectedMinRelated = Math.min(3, Math.max(0, ATTACK_SCENARIOS.length - 1));
      assert.ok(
        related.length >= expectedMinRelated && !related.some((r) => r.id === scenario.id),
        `Scenario "${scenario.id}" must resolve related Topic Cluster lateral scenarios without self-linking`
      );

      // 5. Present in /public/llms-full.txt for AI crawlers (fails if llms-full.txt is not regenerated after adding a scenario)
      assert.ok(
        llmsFullTxt.includes(`/scenarios/${scenario.id}`),
        `Scenario "${scenario.id}" is missing from /public/llms-full.txt — regenerate public/llms-full.txt per docs/scenario-ingestion-and-seo-standard.md`
      );
    }
  });

  it('enforces SERP-optimal scenario titles/descriptions, scoped JSON-LD graphs, full homepage crawl links, canonical security.txt, and deterministic sitemap dates', () => {
    const rootDir = process.cwd();

    // 1. Every scenario page has unique SERP-optimal <title> (30–60 chars rendered, no double parens) and <meta description> (120–160 chars)
    const seenTitles = new Set<string>();
    const seenDescriptions = new Set<string>();
    for (const scenario of ATTACK_SCENARIOS) {
      const seoTitle = buildScenarioSeoTitle(scenario);
      const renderedTitle = `${seoTitle} | Attack Explorer`;
      const seoDescription = buildScenarioSeoDescription(scenario);

      assert.ok(
        renderedTitle.length >= 30 && renderedTitle.length <= 60,
        `Scenario "${scenario.id}" rendered <title> length ${renderedTitle.length} out of SERP bounds (30–60): "${renderedTitle}"`
      );
      assert.equal(
        /\)\s*\(/.test(seoTitle),
        false,
        `Scenario "${scenario.id}" SEO title must not have double parentheticals: "${seoTitle}"`
      );
      assert.ok(
        seoDescription.length >= 120 && seoDescription.length <= 160,
        `Scenario "${scenario.id}" <meta description> length ${seoDescription.length} out of SERP bounds (120–160): "${seoDescription}"`
      );
      assert.equal(
        seenTitles.has(seoTitle),
        false,
        `Duplicate scenario SEO title detected: "${seoTitle}"`
      );
      assert.equal(
        seenDescriptions.has(seoDescription),
        false,
        `Duplicate scenario SEO description detected: "${seoDescription}"`
      );
      seenTitles.add(seoTitle);
      seenDescriptions.add(seoDescription);

      // Enriched Schema.org properties
      const jsonLd = buildScenarioJsonLd(scenario, 'https://www.attackexplorer.com');
      const [article, howTo] = jsonLd['@graph'];
      assert.ok(article.mainEntityOfPage?.['@id']?.endsWith(`/scenarios/${scenario.id}`));
      assert.ok(article.publisher?.logo?.url?.endsWith('/icon-512.png'));
      assert.equal(article.isPartOf?.['@id'], 'https://www.attackexplorer.com/#website');
      assert.ok(howTo.image?.endsWith('/og-image.png'));
    }

    // 2. Global WebSite + Organization schema in RootLayout; homepage FAQPage/TechArticle & canonical '/' scoped to app/page.tsx
    const globalLd = buildGlobalSiteJsonLd('https://www.attackexplorer.com');
    assert.equal(globalLd['@graph'].length, 2);
    assert.equal(globalLd['@graph'][0]['@type'], 'WebSite');
    assert.ok(globalLd['@graph'][0].description);
    assert.equal(globalLd['@graph'][1]['@type'], 'Organization');
    assert.ok(globalLd['@graph'][1].logo.url.endsWith('/icon-512.png'));
    assert.equal(globalLd['@graph'][1].founder.name, AUTHOR_PROFILE.name);

    const layoutSrc = fs.readFileSync(path.join(rootDir, 'app/layout.tsx'), 'utf8');
    const homePageSrc = fs.readFileSync(path.join(rootDir, 'app/page.tsx'), 'utf8');
    assert.ok(layoutSrc.includes('buildGlobalSiteJsonLd'));
    assert.equal(layoutSrc.includes('buildRootJsonLd'), false);
    assert.equal(
      layoutSrc.includes("canonical: '/'"),
      false,
      'RootLayout must not set global canonical "/" so 404 pages never inherit homepage canonical'
    );
    assert.ok(homePageSrc.includes('buildRootJsonLd'));
    assert.ok(
      homePageSrc.includes("canonical: '/'"),
      'HomePage (app/page.tsx) must explicitly declare canonical "/"'
    );

    // 3. public/og-image.png pixel dimensions match declared OG_IMAGE_WIDTH x OG_IMAGE_HEIGHT
    const ogPngBuf = fs.readFileSync(path.join(rootDir, 'public/og-image.png'));
    assert.equal(ogPngBuf.subarray(1, 4).toString('ascii'), 'PNG');
    const actualOgWidth = ogPngBuf.readUInt32BE(16);
    const actualOgHeight = ogPngBuf.readUInt32BE(20);
    assert.equal(
      actualOgWidth,
      OG_IMAGE_WIDTH,
      `public/og-image.png width (${actualOgWidth}) must match declared OG_IMAGE_WIDTH (${OG_IMAGE_WIDTH})`
    );
    assert.equal(
      actualOgHeight,
      OG_IMAGE_HEIGHT,
      `public/og-image.png height (${actualOgHeight}) must match declared OG_IMAGE_HEIGHT (${OG_IMAGE_HEIGHT})`
    );

    // 4. CollectionPage on /sources includes structured ItemList of all live scenarios
    const sourcesLd = buildSourcesJsonLd('https://www.attackexplorer.com');
    const collectionPage = sourcesLd['@graph'][0];
    assert.equal(collectionPage.mainEntity?.['@type'], 'ItemList');
    assert.equal(collectionPage.mainEntity?.numberOfItems, ATTACK_SCENARIOS.length);

    // 5. Homepage agent Markdown lists every live scenario & unknown scenarios return HTTP 404 (no soft 404)
    const rootMd = resolveAgentMarkdownResponse('/', undefined, 'https://www.attackexplorer.com');
    assert.equal(rootMd.status, 200);
    for (const scenario of ATTACK_SCENARIOS) {
      assert.ok(
        rootMd.markdown.includes(`/scenarios/${scenario.id}`),
        `Homepage agent Markdown missing /scenarios/${scenario.id}`
      );
    }
    const missingScenarioMd = resolveAgentMarkdownResponse(
      '/scenarios/does-not-exist-xyz',
      undefined,
      'https://www.attackexplorer.com'
    );
    assert.equal(missingScenarioMd.status, 404);
    assert.ok(missingScenarioMd.markdown.includes('404'));

    // 6. Homepage SSR documentation links directly to live SCENARIO_CATALOG without stale hardcoded IDs
    const seoDocSrc = fs.readFileSync(
      path.join(rootDir, 'components/SeoSemanticDocumentation.tsx'),
      'utf8'
    );
    assert.equal(seoDocSrc.includes('FEATURED_SCENARIO_IDS'), false);

    // 7. Canonical domain alignment in security.txt and live scenario count in llms.txt & llms-full.txt
    const securityTxt = fs.readFileSync(
      path.join(rootDir, 'public/.well-known/security.txt'),
      'utf8'
    );
    assert.ok(securityTxt.includes('Canonical: https://www.attackexplorer.com/.well-known/security.txt'));
    assert.ok(securityTxt.includes('Policy: https://www.attackexplorer.com/sources'));

    const llmsTxt = fs.readFileSync(path.join(rootDir, 'public/llms.txt'), 'utf8');
    assert.ok(
      llmsTxt.includes(`(${ATTACK_SCENARIOS.length} Published)`),
      `public/llms.txt heading must include "(${ATTACK_SCENARIOS.length} Published)"`
    );

    const llmsFullTxt = fs.readFileSync(
      path.join(rootDir, 'public/llms-full.txt'),
      'utf8'
    );
    assert.ok(
      llmsFullTxt.includes(`all ${ATTACK_SCENARIOS.length} live bespoke`),
      `public/llms-full.txt header count must match ${ATTACK_SCENARIOS.length} live scenarios`
    );

    // 8. Deterministic sitemap lastModified derived from CANONICAL_CONTENT_LAST_MODIFIED
    const entries = sitemap();
    for (const entry of entries) {
      assert.ok(
        String(entry.lastModified).startsWith(CANONICAL_CONTENT_LAST_MODIFIED),
        `Sitemap entry ${entry.url} must use deterministic lastModified (${CANONICAL_CONTENT_LAST_MODIFIED})`
      );
    }
  });
});
