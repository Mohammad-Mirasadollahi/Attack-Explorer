import test from 'node:test';
import assert from 'node:assert/strict';
import {
  IMDS_BRIEFING_DURATION_SEC,
  IMDS_STEP_DURATION_SEC,
  evaluateImdsChoreography,
  evaluateImdsMemoryDiffState,
  evaluateImdsStep1State,
  evaluateImdsStep2State,
  evaluateImdsStep3State,
  evaluateImdsStep4State,
} from './choreography';

test('IMDSv1 SSRF briefing choreography progresses through all 5 acts across 45s MOD-19 timeline', () => {
  assert.equal(IMDS_BRIEFING_DURATION_SEC, 45);
  assert.equal(IMDS_STEP_DURATION_SEC, 24);

  const a1 = evaluateImdsChoreography(4.2);
  const a2 = evaluateImdsChoreography(14.0);
  const a3 = evaluateImdsChoreography(24.0);
  const a4 = evaluateImdsChoreography(33.0);
  const a5 = evaluateImdsChoreography(42.0);

  assert.equal(a1.actIndex, 1);
  assert.equal(a2.actIndex, 2);
  assert.equal(a3.actIndex, 3);
  assert.equal(a4.actIndex, 4);
  assert.equal(a5.actIndex, 5);

  assert.ok(a1.slipSlideProgress > 0.25);
  assert.ok(a2.keycardDispenseProgress > 0.35);
  assert.ok(a3.vaultDrainProgress > 0.35);
  assert.ok(a4.outsideAlarmIntensity > 0.4);
  assert.equal(a5.imdsLocked, true);
  assert.ok(a5.turnstileLockDrop > 0.6);

  assert.equal(evaluateImdsChoreography(2.0, 'OPEN').kioskCutawayOpen, 1);
  assert.equal(evaluateImdsChoreography(15.0, 'SEALED').kioskCutawayOpen, 0);
});

test('IMDSv1 SSRF briefing wraps cleanly at 45s and negative timestamps', () => {
  const base = evaluateImdsChoreography(12.5);
  const next = evaluateImdsChoreography(12.5 + IMDS_BRIEFING_DURATION_SEC);
  const prev = evaluateImdsChoreography(12.5 - IMDS_BRIEFING_DURATION_SEC);
  assert.equal(base.actIndex, next.actIndex);
  assert.equal(base.actIndex, prev.actIndex);
  assert.ok(Math.abs(base.keycardDispenseProgress - next.keycardDispenseProgress) < 1e-6);
});

test('IMDSv1 SSRF standalone step and memory evaluators honor phases, cutaway modes, and HUD-safe gantry start', () => {
  assert.equal(evaluateImdsStep1State(0.5, 'OPEN').cutawayOpen, 1);
  assert.equal(evaluateImdsStep1State(0.5, 'SEALED').cutawayOpen, 0);

  const s1 = evaluateImdsStep1State(0.88, 'AUTO');
  assert.equal(s1.phaseIndex, 2);
  assert.ok(s1.roleNameEchoGlow > 0.6);

  const s2 = evaluateImdsStep2State(0.88, 'AUTO');
  assert.equal(s2.phaseIndex, 2);
  assert.ok(s2.tokenEnvelopeGlow > 0.6);

  const s3 = evaluateImdsStep3State(0.88, 'AUTO');
  assert.equal(s3.phaseIndex, 2);
  assert.ok(s3.exfilCrateLift > 0.6);

  const s4 = evaluateImdsStep4State(0.88, 'AUTO');
  assert.equal(s4.phaseIndex, 2);
  assert.ok(s4.hopLimitShieldGlow > 0.6);

  const memStart = evaluateImdsMemoryDiffState(0.05, 'AUTO');
  assert.equal(memStart.gantrySweepX, 0);
  const memEnd = evaluateImdsMemoryDiffState(0.88, 'AUTO');
  assert.equal(memEnd.phaseIndex, 2);
  assert.ok(memEnd.rightTurnstileLockGlow > 0.6);
});
