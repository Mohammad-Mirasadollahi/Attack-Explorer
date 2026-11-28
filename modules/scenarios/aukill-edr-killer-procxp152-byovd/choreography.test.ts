import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AUKILL_BRIEFING_DURATION_SEC,
  AUKILL_STEP_DURATION_SEC,
  evaluateAukillChoreography,
  evaluateAukillMemoryDiffState,
  evaluateAukillStep1State,
  evaluateAukillStep2State,
  evaluateAukillStep3State,
  evaluateAukillStep4State,
} from './choreography';

test('AuKill briefing uses MOD-19 45s/24s durations and progresses cleanly across all 5 acts', () => {
  assert.equal(AUKILL_BRIEFING_DURATION_SEC, 45.0);
  assert.equal(AUKILL_STEP_DURATION_SEC, 24.0);

  assert.equal(evaluateAukillChoreography(2.0).actIndex, 1);
  assert.equal(evaluateAukillChoreography(13.0).actIndex, 2);
  assert.equal(evaluateAukillChoreography(24.0).actIndex, 3);
  assert.equal(evaluateAukillChoreography(33.0).actIndex, 4);

  const act5 = evaluateAukillChoreography(42.0);
  assert.equal(act5.actIndex, 5);
  assert.equal(act5.cutawayMode, 'RECALL_SHUTTER');
  assert.equal(act5.hvciBlocked, true);
  assert.ok(act5.recallShutterDrop > 0.7);
});

test('AuKill step & memory evaluators honor cutaway inputs and monotonic curves', () => {
  assert.equal(evaluateAukillStep1State(0.5, 'OPEN').cutawayOpen, 1);
  assert.equal(evaluateAukillStep1State(0.5, 'SEALED').cutawayOpen, 0);
  assert.ok(evaluateAukillStep2State(0.85, 'AUTO').handleGrantGlow > 0.5);
  assert.ok(evaluateAukillStep3State(0.85, 'AUTO').breakerFlip3 > 0.5);
  assert.ok(evaluateAukillStep4State(0.85, 'AUTO').watchtowerSafeGlow > 0.5);

  const memStart = evaluateAukillMemoryDiffState(0.05, 'AUTO');
  const memEnd = evaluateAukillMemoryDiffState(0.92, 'AUTO');
  assert.equal(memStart.forensicSweepProgress, 0);
  assert.ok(memEnd.rightBlockGlow > 0.7);
});
