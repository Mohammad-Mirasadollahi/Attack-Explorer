import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SUNBURST_BRIEFING_DURATION_SEC,
  SUNBURST_STEP_DURATION_SEC,
  evaluateSunburstChoreography,
  evaluateSunburstMemoryDiffState,
  evaluateSunburstStep1State,
  evaluateSunburstStep2State,
  evaluateSunburstStep3State,
  evaluateSunburstStep4State,
} from './choreography';

test('Sunburst briefing uses MOD-19 45s/24s durations and advances through all 5 acts', () => {
  assert.equal(SUNBURST_BRIEFING_DURATION_SEC, 45.0);
  assert.equal(SUNBURST_STEP_DURATION_SEC, 24.0);

  assert.equal(evaluateSunburstChoreography(2.0).actIndex, 1);
  assert.equal(evaluateSunburstChoreography(2.0).cutawayMode, 'SUNSPOT_SWAP');

  assert.equal(evaluateSunburstChoreography(13.0).actIndex, 2);
  assert.equal(evaluateSunburstChoreography(13.0).cutawayMode, 'WAX_SEAL_SIGN');

  assert.equal(evaluateSunburstChoreography(24.0).actIndex, 3);
  assert.equal(evaluateSunburstChoreography(24.0).cutawayMode, 'DORMANT_BEACON');

  assert.equal(evaluateSunburstChoreography(33.0).actIndex, 4);
  assert.equal(evaluateSunburstChoreography(33.0).cutawayMode, 'GOLDEN_SAML');

  const act5 = evaluateSunburstChoreography(42.0);
  assert.equal(act5.actIndex, 5);
  assert.equal(act5.cutawayMode, 'BUILD_CALIPER');
  assert.equal(act5.pipelineHardened, true);
  assert.ok(act5.caliperLockProgress > 0.7);
});

test('Sunburst step & memory evaluators respect cutaway modes and monotonic progress', () => {
  const s1Open = evaluateSunburstStep1State(0.5, 'OPEN');
  const s1Sealed = evaluateSunburstStep1State(0.5, 'SEALED');
  assert.equal(s1Open.cutawayOpen, 1);
  assert.equal(s1Sealed.cutawayOpen, 0);
  assert.equal(evaluateSunburstStep1State(0.1, 'AUTO').phaseIndex, 0);
  assert.equal(evaluateSunburstStep1State(0.5, 'AUTO').phaseIndex, 1);
  assert.equal(evaluateSunburstStep1State(0.9, 'AUTO').phaseIndex, 2);

  assert.ok(evaluateSunburstStep2State(0.85, 'AUTO').crateRollOut > 0.5);
  assert.ok(evaluateSunburstStep3State(0.85, 'AUTO').cnameReplyBeam > 0.5);
  assert.ok(evaluateSunburstStep4State(0.85, 'AUTO').auditGapAlarm > 0.5);

  const memStart = evaluateSunburstMemoryDiffState(0.05, 'AUTO');
  const memEnd = evaluateSunburstMemoryDiffState(0.92, 'AUTO');
  assert.equal(memStart.caliperSweepProgress, 0);
  assert.ok(memEnd.injectedHookAlarm > 0.7);
});
