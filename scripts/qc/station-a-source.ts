import '@/modules/scenarios/all-media.generated';
import { getScenarioAttribution } from '@/lib/attack-sources-and-legal';
import { ATTACK_SCENARIOS } from '@/lib/attack-scenarios';
import { CANONICAL_ATTACK_SCENARIOS } from '@/modules/scenarios/all-scenarios';
import { buildWhiteboardSchematic } from '@/lib/sketch-zones-and-drilldown';
import { validateScenarioAgainstModularStandards } from '@/lib/documentation-standards';
import { scenarioMedia } from '@/lib/scenario-media';
import { getRawScenarioStepGuide } from '@/lib/scenario-step-guides';
import { getCuratedThreatIntel } from '@/lib/threat-intel-service';

/** Everything station A and the fact packet need about one scenario, as plain data. */
export function describe(id: string) {
  const scenario = ATTACK_SCENARIOS.find((s) => s.id === id);
  if (!scenario) return null;
  const media = scenarioMedia(id)!;
  const attribution = getScenarioAttribution(scenario);
  const intel = getCuratedThreatIntel(scenario);
  // Both services fall back to another scenario's text, which must never be shown as this one's source.
  const reference = getScenarioAttribution({ ...scenario, id: 'no-such-scenario' });
  const authored = CANONICAL_ATTACK_SCENARIOS.find((s) => s.id === id)!;
  const tree = (s: typeof scenario) => s.processTree.map((p) => `${p.ppid}>${p.pid} ${p.name}`);
  const board = buildWhiteboardSchematic(scenario, 0);
  const drawn = new Map(board.nodes.map((n) => [n.id, n.label]));
  const names = new Map(scenario.nodes.map((n) => [n.id, n.label]));
  return {
    scenario,
    authoredTree: tree(authored),
    shownTree: tree(scenario),
    // What the main diagram draws for each step, next to the pairs of nodes that the events of that step name.
    arrows: board.flows.map((flow) => ({
      step: flow.stageIndex,
      from: drawn.get(flow.fromNodeId),
      to: drawn.get(flow.toNodeId),
      named: scenario.telemetry.filter((t) => t.stageIndex === flow.stageIndex).map((t) => [names.get(t.sourceNodeId), names.get(t.targetNodeId)]),
    })),
    guide: getRawScenarioStepGuide(id),
    media,
    attribution,
    intel: { ...intel, fetchedAt: '' },
    borrowedSources: id !== 'process-hollowing' && JSON.stringify(attribution.mitreTechniques) === JSON.stringify(reference.mitreTechniques),
    violations: validateScenarioAgainstModularStandards(scenario).violations,
  };
}
