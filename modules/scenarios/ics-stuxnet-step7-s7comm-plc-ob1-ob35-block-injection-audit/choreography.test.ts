import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STUXNET_BRIEFING_DURATION_SEC,
  STUXNET_STEP_DURATION_SEC,
  evaluateStuxnetBriefingState,
  evaluateStuxnetMemoryDiffState,
  evaluateStuxnetStep1State,
  evaluateStuxnetStep2State,
  evaluateStuxnetStep3State,
  evaluateStuxnetStep4State,
} from './choreography';

test('Stuxnet briefing uses MOD-19 45s/24s durations and models 1064 -> 1410 -> 2 -> 1064 Hz rotor cycle', () => {
  assert.equal(STUXNET_BRIEFING_DURATION_SEC, 45);
  assert.equal(STUXNET_STEP_DURATION_SEC, 24);

  const act1 = evaluateStuxnetBriefingState(2, 'AUTO');
  const act3Peak = evaluateStuxnetBriefingState(25.2, 'AUTO');
  const act4Stall = evaluateStuxnetBriefingState(32.5, 'AUTO');
  const act5Audit = evaluateStuxnetBriefingState(42, 'AUTO');

  assert.equal(act1.actIndex, 0);
  assert.equal(act1.rotorHz, 1064);
  assert.ok(act3Peak.rotorHz >= 1400, `expected overspeed peak near 1410 Hz, got ${act3Peak.rotorHz}`);
  assert.ok(act4Stall.rotorHz <= 50, `expected stall near 2 Hz, got ${act4Stall.rotorHz}`);
  assert.equal(act4Stall.replayLoopActive, true);
  assert.equal(act5Audit.actIndex, 4);
  assert.ok(act5Audit.auditLaserSweep > 0.7);
});

test('Stuxnet step and memory evaluators honor cutaway modes and centered scanner start', () => {
  assert.equal(evaluateStuxnetStep1State(0.5, 'OPEN').cutawayOpen, 1);
  assert.equal(evaluateStuxnetStep1State(0.5, 'SEALED').cutawayOpen, 0);
  assert.ok(evaluateStuxnetStep2State(0.85, 'AUTO').shimClampProgress === 1);
  assert.ok(evaluateStuxnetStep3State(0.64, 'AUTO').rotorHz >= 1400);
  assert.ok(evaluateStuxnetStep4State(0.9, 'AUTO').cleanAuditLock > 0.8);

  const memStart = evaluateStuxnetMemoryDiffState(0, 'AUTO');
  assert.equal(memStart.scannerX, 0);
  const memEnd = evaluateStuxnetMemoryDiffState(0.95, 'AUTO');
  assert.ok(memEnd.plcMismatchGlow > 0.9);
  assert.ok(memEnd.shimMismatchGlow > 0.9);
});
