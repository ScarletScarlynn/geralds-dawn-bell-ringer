import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  BELL_COUNT,
  DEFAULT_ORDER,
  RING_RESULT,
  createBellState,
  getNextBell,
  isCorrectRing,
  ringBell,
  recordRopeBump,
} from '../src/bells.js';

test('createBellState defaults to three bells in order and clean counts', () => {
  const state = createBellState();
  assert.equal(state.order.length, BELL_COUNT);
  assert.deepEqual(state.order, DEFAULT_ORDER);
  assert.equal(state.step, 0);
  assert.equal(state.finished, false);
  assert.equal(state.clonks, 0);
  assert.equal(state.bumps, 0);
  assert.equal(state.rings, 0);
});

test('getNextBell returns the expected bell and null after finish', () => {
  const state = createBellState();
  assert.equal(getNextBell(state), DEFAULT_ORDER[0]);
  state.step = DEFAULT_ORDER.length - 1;
  assert.equal(getNextBell(state), DEFAULT_ORDER[DEFAULT_ORDER.length - 1]);
  state.finished = true;
  assert.equal(getNextBell(state), null);
});

test('isCorrectRing compares against next bell', () => {
  const state = createBellState();
  assert.equal(isCorrectRing(state, DEFAULT_ORDER[0]), true);
  assert.equal(isCorrectRing(state, (DEFAULT_ORDER[0] + 1) % BELL_COUNT), false);
  state.finished = true;
  assert.equal(isCorrectRing(state, DEFAULT_ORDER[0]), false);
});

test('ringBell recognizes a correct ring and advances the sequence', () => {
  const state = createBellState();
  const { state: next, result, finished } = ringBell(state, DEFAULT_ORDER[0]);
  assert.equal(result, RING_RESULT.CORRECT);
  assert.equal(finished, false);
  assert.equal(next.step, 1);
  assert.equal(next.rings, 1);
  assert.equal(next.clonks, 0);
  assert.equal(getNextBell(next), DEFAULT_ORDER[1]);
});

test('ringBell records a wrong-bell clonk without advancing', () => {
  const state = createBellState();
  const wrongBell = (DEFAULT_ORDER[0] + 1) % BELL_COUNT;
  const { state: next, result, finished } = ringBell(state, wrongBell);
  assert.equal(result, RING_RESULT.CLONK);
  assert.equal(finished, false);
  assert.equal(next.step, 0);
  assert.equal(next.clonks, 1);
  assert.equal(getNextBell(next), DEFAULT_ORDER[0]);
});

test('ringBell finishes after the last correct bell', () => {
  const state = createBellState([0, 1]);
  const first = ringBell(state, 0);
  assert.equal(first.result, RING_RESULT.CORRECT);
  assert.equal(first.finished, false);
  const second = ringBell(first.state, 1);
  assert.equal(second.result, RING_RESULT.CORRECT);
  assert.equal(second.finished, true);
  assert.equal(getNextBell(second.state), null);
  const after = ringBell(second.state, 2);
  assert.equal(after.result, RING_RESULT.FINISHED);
  assert.equal(after.state, second.state);
});

test('recordRopeBump increments bumps and leaves the sequence alone', () => {
  const state = createBellState();
  const bumped = recordRopeBump(state, 2);
  assert.equal(bumped.bumps, 1);
  assert.equal(bumped.clonks, 0);
  assert.equal(bumped.step, 0);
  assert.equal(getNextBell(bumped), DEFAULT_ORDER[0]);
});

test('pure functions return new states and do not mutate originals', () => {
  const state = createBellState();
  const original = { ...state, order: [...state.order] };
  const wrongBell = (DEFAULT_ORDER[0] + 1) % BELL_COUNT;
  ringBell(state, wrongBell);
  recordRopeBump(state, 2);
  assert.deepEqual(state, original);
});
