import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AMSI_STEP_DURATION_SEC,
  AMSI_TIMELINE_DURATION_SEC,
  evaluateAmsiChoreography,
  evaluateAmsiMemoryDiffState,
  evaluateAmsiStep1State,
  evaluateAmsiStep2State,
  evaluateAmsiStep3State,
  evaluateAmsiStep4State,
} from './choreography';

test('AMSI briefing uses MOD-19 45s/24s durations and enforces zero-disk scale invariant', () => {
  assert.equal(AMSI_TIMELINE_DURATION_SEC, 45);
  assert.equal(AMSI_STEP_DURATION_SEC, 24);

  for (const t of [0, 0.1, 0.3, 0.5, 0.75, 0.95, 1]) {
    const state = evaluateAmsiChoreography(t);
    assert.equal(state.warehouseScaleKg, 0);
  }

  assert.equal(evaluateAmsiChoreography(0.05).actIndex, 0);
  assert.equal(evaluateAmsiChoreography(0.28).actIndex, 1);
  assert.equal(evaluateAmsiChoreography(0.5).actIndex, 2);
  assert.equal(evaluateAmsiChoreography(0.75).actIndex, 3);
  assert.equal(evaluateAmsiChoreography(0.92).actIndex, 4);
  assert.equal(evaluateAmsiChoreography(0.6).watchtowerWireLive, 0);
});

test('AMSI step and memory evaluators honor cutaway modes and centered scanner start', () => {
  assert.equal(evaluateAmsiStep1State(0.5, 'OPEN').cutawayLift, 1);
  assert.equal(evaluateAmsiStep1State(0.5, 'SEALED').cutawayLift, 0);
  assert.ok(evaluateAmsiStep2State(0.85, 'AUTO').ring0Beacon > 0.5);
  assert.equal(evaluateAmsiStep3State(0.85, 'AUTO').wirePower, 0);
  assert.equal(evaluateAmsiStep4State(0.85, 'AUTO').floorScaleKg, 0);

  const memStart = evaluateAmsiMemoryDiffState(0, 'AUTO');
  const memEnd = evaluateAmsiMemoryDiffState(0.92, 'AUTO');
  assert.equal(memStart.scannerX, 0);
  assert.ok(memEnd.unbackedHighlight > 0.8);
});
