import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GRIM_BRIEFING_DURATION_SEC,
  GRIM_STEP_DURATION_SEC,
  evaluateGrimBriefingState,
  evaluateGrimMemoryDiffState,
  evaluateGrimStep1State,
  evaluateGrimStep2State,
  evaluateGrimStep3State,
  evaluateGrimStep4State,
} from './choreography';

test('GrimResource briefing uses 45s/24s durations and advances through all 5 acts cleanly', () => {
  assert.equal(GRIM_BRIEFING_DURATION_SEC, 45);
  assert.equal(GRIM_STEP_DURATION_SEC, 24);

  const act1 = evaluateGrimBriefingState(3, 'AUTO');
  const act2 = evaluateGrimBriefingState(14, 'AUTO');
  const act3 = evaluateGrimBriefingState(24, 'AUTO');
  const act4 = evaluateGrimBriefingState(33, 'AUTO');
  const act5 = evaluateGrimBriefingState(42, 'AUTO');

  assert.equal(act1.actIndex, 0);
  assert.ok(act1.folderOpenProgress > 0.15);
  assert.equal(act2.actIndex, 1);
  assert.ok(act2.prismBeamProgress > 0.4);
  assert.equal(act3.actIndex, 2);
  assert.ok(act3.pressAssembleProgress > 0.5);
  assert.equal(act4.actIndex, 3);
  assert.ok(act4.boothInjectProgress > 0.5);
  assert.equal(act5.actIndex, 4);
  assert.ok(act5.watchtowerLock > 0.7);
});

test('GrimResource step and memory evaluators honor cutaway modes and centered scanner start', () => {
  assert.equal(evaluateGrimStep1State(0.5, 'OPEN').cutawayOpen, 1);
  assert.equal(evaluateGrimStep1State(0.5, 'SEALED').cutawayOpen, 0);
  assert.ok(evaluateGrimStep2State(0.85, 'AUTO').prismDeflectProgress === 1);
  assert.ok(evaluateGrimStep3State(0.85, 'AUTO').engineAssembleProgress > 0.8);
  assert.ok(evaluateGrimStep4State(0.92, 'AUTO').watchtowerSweep > 0.8);

  const memStart = evaluateGrimMemoryDiffState(0, 'AUTO');
  assert.equal(memStart.scannerX, 0);
  const memEnd = evaluateGrimMemoryDiffState(0.95, 'AUTO');
  assert.ok(memEnd.clrMismatchGlow > 0.9);
  assert.ok(memEnd.sectionMismatchGlow > 0.9);
});
