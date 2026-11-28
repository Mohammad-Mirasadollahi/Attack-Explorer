import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DNSTUN_BRIEFING_DURATION_SEC,
  DNSTUN_STEP_DURATION_SEC,
  evaluateDnsTunnelChoreography,
  evaluateDnstunMemoryDiffState,
  evaluateDnstunStep1State,
  evaluateDnstunStep2State,
  evaluateDnstunStep3State,
  evaluateDnstunStep4State,
} from './choreography';

test('dns-tunneling-exfil uses MOD-19 45s briefing and 24s step durations', () => {
  assert.equal(DNSTUN_BRIEFING_DURATION_SEC, 45);
  assert.equal(DNSTUN_STEP_DURATION_SEC, 24);
});

test('evaluateDnsTunnelChoreography traverses all 5 coastal harbor acts deterministically', () => {
  const a1 = evaluateDnsTunnelChoreography(4.0);
  const a2 = evaluateDnsTunnelChoreography(14.0);
  const a3 = evaluateDnsTunnelChoreography(25.0);
  const a4 = evaluateDnsTunnelChoreography(35.0);
  const a5 = evaluateDnsTunnelChoreography(43.5);

  assert.equal(a1.actIndex, 1);
  assert.equal(a1.cutawayMode, 'LEDGER_SLICING');
  assert.equal(a2.actIndex, 2);
  assert.ok(a2.deskCutawayOpen > 0.5);
  assert.equal(a3.actIndex, 3);
  assert.ok(a3.pigeonFlightProgress > 0.5);
  assert.equal(a4.actIndex, 4);
  assert.ok(a4.entropyAlarmIntensity > 0.7);
  assert.equal(a5.actIndex, 5);
  assert.equal(a5.egressLocked, true);
  assert.ok(a5.sinkholeNetDrop > 0.7);
});

test('dns-tunneling-exfil step and memory evaluators honor cutaway overrides and 3-phase progression', () => {
  const s1Start = evaluateDnstunStep1State(0.1, 'AUTO');
  const s1End = evaluateDnstunStep1State(0.9, 'OPEN');
  assert.equal(s1Start.phaseIndex, 0);
  assert.equal(s1End.phaseIndex, 2);
  assert.equal(s1End.cutawayOpen, 1);
  assert.ok(s1End.skylightLockBeam > 0.7);

  const s2 = evaluateDnstunStep2State(0.55, 'SEALED');
  assert.equal(s2.phaseIndex, 1);
  assert.equal(s2.cutawayOpen, 0);
  assert.ok(s2.pigeonArcProgress > 0.9);

  const s3 = evaluateDnstunStep3State(0.85, 'AUTO');
  assert.equal(s3.phaseIndex, 2);
  assert.ok(s3.nodAlarmFlare > 0.5);

  const s4 = evaluateDnstunStep4State(0.9, 'AUTO');
  assert.equal(s4.phaseIndex, 2);
  assert.ok(s4.rpzNetDrop === 1 && s4.workstationQuarantine > 0.7);

  const memStart = evaluateDnstunMemoryDiffState(0.0, 'AUTO');
  const memEnd = evaluateDnstunMemoryDiffState(0.92, 'AUTO');
  assert.equal(memStart.forensicBeamSweep, 0);
  assert.equal(memEnd.phaseIndex, 2);
  assert.ok(memEnd.rpzSinkholeGlow > 0.8);
});
