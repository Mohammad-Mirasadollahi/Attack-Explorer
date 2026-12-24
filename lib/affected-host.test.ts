import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { ATTACK_SCENARIOS } from './attack-scenarios';
import { buildCorrelatedStepLogs } from './log-inspector-utils';
import { computeStageView, getActiveEnvironmentProfile } from './simulation-engine';
import { buildWhiteboardSchematic, getStageLocationContext } from './sketch-zones-and-drilldown';

/** Names that belong to `process-hollowing` alone. */
const FOREIGN = /WKS-04|10\.10\.4\.15|Invoice_Q4|VLAN 20 ENDPOINT/;

describe('affected host', () => {
  for (const scenario of ATTACK_SCENARIOS) {
    if (scenario.id === 'process-hollowing') continue;

    it(`${scenario.id} names its own host and never the one of process-hollowing`, () => {
      const host = scenario.affectedHost;
      assert.ok(host, 'affectedHost is missing');
      const { affectedHost: _own, ...rest } = scenario;
      assert.ok(JSON.stringify(rest).includes(host.name), `${host.name} appears nowhere else in the scenario`);
      assert.ok(JSON.stringify(rest).includes(host.address), `${host.address} appears nowhere else in the scenario`);

      const shown: unknown[] = [getActiveEnvironmentProfile('WORKSTATION', scenario)];
      for (let stage = 0; stage <= scenario.stages.length; stage++) {
        const board = buildWhiteboardSchematic(scenario, stage);
        shown.push(board, computeStageView(scenario, stage), buildCorrelatedStepLogs(scenario, stage), getStageLocationContext(scenario, board.nodes, board.flows, stage));
      }
      const hit = JSON.stringify(shown).match(FOREIGN);
      assert.equal(hit, null, `shows "${hit?.[0]}"`);
    });
  }
});
