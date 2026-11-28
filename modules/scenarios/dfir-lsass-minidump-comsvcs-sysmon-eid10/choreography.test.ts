import assert from 'node:assert/strict';
import test from 'node:test';
import {
  LSASS_STEP_DURATION_SEC,
  LSASS_STORY_ACTS,
  LSASS_TIMELINE_DURATION_SEC,
  evaluateLsassChoreography,
  evaluateLsassMemoryPplDiffState,
  evaluateLsassStep1State,
  evaluateLsassStep2State,
  evaluateLsassStep3State,
  evaluateLsassStep4State,
} from './choreography';

test('LSASS choreography obeys MOD-19 45s/24s timing and 5-act progression', () => {
  assert.equal(LSASS_TIMELINE_DURATION_SEC, 45.0);
  assert.equal(LSASS_STEP_DURATION_SEC, 24.0);
  assert.equal(LSASS_STORY_ACTS.length, 5);

  const act1 = evaluateLsassChoreography(0.1);
  assert.equal(act1.actIndex, 0);
  assert.ok(act1.badgeGlow > 0.4);

  const act3 = evaluateLsassChoreography(0.55);
  assert.equal(act3.actIndex, 2);
  assert.ok(act3.cutawayOpen > 0.9);
  assert.ok(act3.xrayFlashBeam > 0.8);

  const act5 = evaluateLsassChoreography(0.95);
  assert.equal(act5.actIndex, 4);
  assert.ok(act5.boothAlarmActive > 0.9);
  assert.ok(act5.callTraceBeam > 0.8);

  assert.equal(evaluateLsassChoreography(0.1, 'OPEN').cutawayOpen, 1);
  assert.equal(evaluateLsassChoreography(0.55, 'SEALED').cutawayOpen, 0);
});

test('LSASS step and memory diff engines obey 24s cycle and centered sweep start', () => {
  const s1End = evaluateLsassStep1State(20);
  assert.equal(s1End.pidLocked, true);

  const s2End = evaluateLsassStep2State(22);
  assert.ok(s2End.xrayConeActive > 0.8);

  const s3End = evaluateLsassStep3State(22);
  assert.equal(s3End.mdmpStamped, true);

  const s4End = evaluateLsassStep4State(22);
  assert.equal(s4End.isolated, true);

  const memStart = evaluateLsassMemoryPplDiffState(0);
  assert.equal(memStart.auditSweepX, 0);
});
