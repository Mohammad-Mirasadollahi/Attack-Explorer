import '@/lib/scenario-step-guide-index';
import { getScenarioAttribution } from '@/lib/attack-sources-and-legal';
import { getCuratedThreatIntel } from '@/lib/threat-intel-service';
import { scenarioMedia } from '@/lib/scenario-media';
import { mapScenarioToLibraryItem, queryAttackLibraryItems } from '@/lib/attack-library-service';
import { ATTACK_SCENARIOS } from '@/lib/attack-scenarios';
import { getRawScenarioStepGuide } from '@/lib/scenario-step-guides';
import {
  VULNCHECK_CWP_AND_DFIR_ATTRIBUTIONS,
  VULNCHECK_CWP_AND_DFIR_CURATED_INTEL,
} from '@/lib/vulncheck-cwp-and-dfir-attributions-intel';
import type { AttackScenario } from '@/modules/scenarios/types';

function buildSearchText(scenario: AttackScenario): string {
  return [
    scenario.id,
    scenario.code,
    scenario.name,
    scenario.shortSubtitle,
    scenario.overview,
    ...scenario.specs.map((spec) => spec.value),
    ...scenario.stages.map(
      (stage) =>
        `${stage.mitreTechniqueId} ${stage.mitreTechniqueName} ${stage.title}`
    ),
    ...scenario.telemetry.map(
      (event) => `${event.protocolOrEventId} ${event.info} ${event.mitreId}`
    ),
  ]
    .join(' ')
    .toLowerCase();
}

export function collectDfirRecords() {
  return {
    attributions: VULNCHECK_CWP_AND_DFIR_ATTRIBUTIONS,
    intel: VULNCHECK_CWP_AND_DFIR_CURATED_INTEL,
  };
}

/** Files every visitor may need once, but that must not be part of the first page load. */
export function collectIndexFiles() {
  return {
    // Exactly the answer of GET /api/attacks without filters, so that route can pass the file through.
    '_library.json': queryAttackLibraryItems({}, ATTACK_SCENARIOS.map(mapScenarioToLibraryItem)),
    '_search.json': Object.fromEntries(ATTACK_SCENARIOS.map((s) => [s.id, buildSearchText(s)])),
  };
}

function collectSources(scenario: AttackScenario) {
  const attribution = getScenarioAttribution(scenario);
  return {
    techniques: attribution.mitreTechniques.map((t) => `${t.id} (${t.name})`),
    cves: getCuratedThreatIntel(scenario).cves.map((c) => `${c.id} (CVSS ${c.cvss})`),
    primary: attribution.primarySources.map((x) => `${x.organization} — *${x.title}*: ${x.url}`),
  };
}

export function collectScenarioData() {
  return ATTACK_SCENARIOS.map((scenario) => ({
    scenario,
    sources: collectSources(scenario),
    guide: getRawScenarioStepGuide(scenario.id),
    media: scenarioMedia(scenario.id),
    catalog: {
      id: scenario.id,
      code: scenario.code,
      name: scenario.name,
      shortSubtitle: scenario.shortSubtitle,
      category: scenario.category,
      severity: scenario.severity,
      primaryMitrePhase: scenario.primaryMitrePhase,
      stageCount: scenario.stages.length,
      mitreIds: Array.from(
        new Set(scenario.stages.map((stage) => stage.mitreTechniqueId))
      ),
    },
  }));
}
