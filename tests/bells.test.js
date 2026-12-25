import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createBellState, nextBell, ringBell, recordRopeBump, restartSunrise, RING_RESULT } from '../src/bells.js';

test('nextBell follows sequence and is null when done', () => {
  const state = createBellState([0, 2, 1]);
  assert.equal(nextBell(state), 0);
  const next = ringBell(state, 0).state;
  assert.equal(nextBell(next), 2);
  const done = ringBell(next, 2).state;
  assert.equal(nextBell(done), 1);
  const finished = ringBell(done, 1);
  assert.equal(finished.state.done, true);
  assert.equal(nextBell(finished.state), null);
});

test('correct ring advances and rung log records bell', () => {
  const state = createBellState([0, 2, 1]);
  const result = ringBell(state, 0);
  assert.equal(result.result, RING_RESULT.CORRECT);
  assert.equal(result.finished, false);
  assert.deepEqual(result.state.rung, [0]);
  assert.equal(result.state.current, 1);
  assert.equal(result.state.done, false);
});

test('wrong-bell clonk increments wrongClonks and keeps current', () => {
  const state = createBellState([0, 2, 1]);
  const result = ringBell(state, 1);
  assert.equal(result.result, RING_RESULT.CLONK);
  assert.equal(result.finished, false);
  assert.equal(result.state.wrongClonks, 1);
  assert.equal(result.state.current, 0);
  assert.deepEqual(result.state.rung, []);
});

test('rope bump increments ropeBumps without changing progress', () => {
  const state = createBellState([0, 2, 1]);
  const bumped = recordRopeBump(state);
  assert.equal(bumped.ropeBumps, 1);
  assert.equal(bumped.current, 0);
  assert.deepEqual(bumped.rung, []);
});

test('restartSunrise resets progress and counts restart', () => {
  let state = createBellState([0, 2, 1]);
  state = ringBell(state, 0).state;
  state = recordRopeBump(state);
  const restarted = restartSunrise(state);
  assert.equal(restarted.current, 0);
  assert.deepEqual(restarted.rung, []);
  assert.equal(restarted.done, false);
  assert.equal(restarted.sunriseRestarts, 1);
  assert.equal(restarted.wrongClonks, 0);
  assert.equal(restarted.ropeBumps, 1);
});
