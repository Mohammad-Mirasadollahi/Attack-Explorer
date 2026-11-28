import assert from 'node:assert/strict';
import test from 'node:test';
import {
  LOG4SHELL_STEP_DURATION_SEC,
  LOG4SHELL_TIMELINE_DURATION_SEC,
  evaluateLog4shellChoreography,
  evaluateLog4shellMemoryDiffState,
  evaluateLog4shellStep1State,
  evaluateLog4shellStep2State,
  evaluateLog4shellStep3State,
  evaluateLog4shellStep4State,
} from './choreography';

test('log4shell-dfir uses MOD-19 45s briefing and 24s step durations', () => {
  assert.equal(LOG4SHELL_TIMELINE_DURATION_SEC, 45);
  assert.equal(LOG4SHELL_STEP_DURATION_SEC, 24);
});

test('evaluateLog4shellChoreography advances across all 5 mailroom acts', () => {
  const a1 = evaluateLog4shellChoreography(0.1, 'AUTO');
  const a2 = evaluateLog4shellChoreography(0.35, 'AUTO');
  const a3 = evaluateLog4shellChoreography(0.6, 'AUTO');
  const a4 = evaluateLog4shellChoreography(0.8, 'AUTO');
  const a5 = evaluateLog4shellChoreography(0.95, 'AUTO');

  assert.equal(a1.actIndex, 0);
  assert.equal(a2.actIndex, 1);
  assert.equal(a2.cutawayOpen, 1);
  assert.equal(a3.actIndex, 2);
  assert.ok(a3.outboundTubeProgress > 0.5);
  assert.equal(a4.actIndex, 3);
  assert.ok(a4.auditAlarmLevel > 0.5);
  assert.equal(a5.actIndex, 4);
  assert.ok(a5.egressValveClosed > 0.8);
});

test('log4shell-dfir step and memory evaluators honor cutaway overrides and centered sweep start', () => {
  const s1 = evaluateLog4shellStep1State(0.5, 'SEALED');
  assert.equal(s1.phaseIndex, 1);
  assert.equal(s1.cutawayOpen, 0);

  const s2 = evaluateLog4shellStep2State(0.85, 'OPEN');
  assert.equal(s2.phaseIndex, 2);
  assert.equal(s2.cutawayOpen, 1);
  assert.ok(s2.sbomScanPulse > 0.5);

  const s3 = evaluateLog4shellStep3State(0.85, 'AUTO');
  assert.equal(s3.phaseIndex, 2);
  assert.ok(s3.dualProofAlarm > 0.5);

  const s4 = evaluateLog4shellStep4State(0.9, 'AUTO');
  assert.equal(s4.phaseIndex, 2);
  assert.ok(s4.airlockDropProgress === 1 && s4.literalPatchProgress === 1);

  const memStart = evaluateLog4shellMemoryDiffState(0.0, 'AUTO');
  const memEnd = evaluateLog4shellMemoryDiffState(0.92, 'AUTO');
  assert.equal(memStart.sbomBeamSweep, 0);
  assert.equal(memEnd.phaseIndex, 2);
  assert.ok(memEnd.patchedShieldPulse > 0.8);
});
