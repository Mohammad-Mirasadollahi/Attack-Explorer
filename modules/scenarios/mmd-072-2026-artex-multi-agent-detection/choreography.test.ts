import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ARTEX_BRIEFING_DURATION_SEC,
  evaluateArtexBriefingState,
  evaluateArtexMemoryDiffState,
  evaluateArtexStep1State,
  evaluateArtexStep2State,
  evaluateArtexStep3State,
  evaluateArtexStep4State,
} from './choreography';

test('evaluateArtexBriefingState advances monotonically across 5 acts and wraps cleanly', () => {
  const s0 = evaluateArtexBriefingState(2, 'AUTO');
  const s1 = evaluateArtexBriefingState(12, 'AUTO');
  const s2 = evaluateArtexBriefingState(22, 'AUTO');
  const s3 = evaluateArtexBriefingState(31, 'AUTO');
  const s4 = evaluateArtexBriefingState(41, 'AUTO');
  const wrapped = evaluateArtexBriefingState(ARTEX_BRIEFING_DURATION_SEC + 2, 'AUTO');

  assert.equal(s0.actIndex, 0);
  assert.equal(s1.actIndex, 1);
  assert.equal(s2.actIndex, 2);
  assert.equal(s3.actIndex, 3);
  assert.equal(s4.actIndex, 4);
  assert.equal(wrapped.actIndex, s0.actIndex);
  assert.ok(s4.towerLockProgress > 0.5);
  assert.equal(evaluateArtexBriefingState(1, 'OPEN').cutawayOpen, 1);
  assert.equal(evaluateArtexBriefingState(30, 'SEALED').cutawayOpen, 0);
});

test('evaluateArtexStep1State..Step4State progress cleanly across 3 phases', () => {
  const st1Early = evaluateArtexStep1State(0.1);
  const st1Late = evaluateArtexStep1State(0.92);
  assert.equal(st1Early.phaseIndex, 0);
  assert.equal(st1Late.phaseIndex, 2);
  assert.ok(st1Late.dialerSpinRate > st1Early.dialerSpinRate);
  assert.ok(st1Late.doorAlarmGlow > 0.8);

  const st2Mid = evaluateArtexStep2State(0.55);
  const st2Late = evaluateArtexStep2State(0.95);
  assert.equal(st2Mid.phaseIndex, 1);
  assert.ok(st2Mid.badgePromoteProgress > 0.4);
  assert.ok(st2Late.secretKeyMintProgress > 0.9);

  const st3Late = evaluateArtexStep3State(0.9);
  assert.equal(st3Late.phaseIndex, 2);
  assert.equal(st3Late.hatchOpenProgress, 1);
  assert.ok(st3Late.crawlspacePivotProgress > 0.7);

  const st4Late = evaluateArtexStep4State(0.94);
  assert.equal(st4Late.phaseIndex, 2);
  assert.ok(st4Late.t1GateLockProgress > 0.85);
});

test('evaluateArtexMemoryDiffState sweeps scanner across chambers and highlights T4 vs T1', () => {
  const early = evaluateArtexMemoryDiffState(0.15);
  const mid = evaluateArtexMemoryDiffState(0.5);
  const late = evaluateArtexMemoryDiffState(0.92);

  assert.equal(early.phaseIndex, 0);
  assert.equal(mid.phaseIndex, 1);
  assert.equal(late.phaseIndex, 2);
  assert.ok(mid.scannerX < -3.5);
  assert.ok(late.scannerX > 3.5);
  assert.ok(mid.t4HoldGlow > 0.4);
  assert.ok(late.t1ChainLockGlow > 0.85);
});
