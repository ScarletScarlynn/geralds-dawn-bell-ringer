import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGerald, nudgeGerald, updateGerald } from '../src/wobble.js';

test('createGerald places Gerald on floor and within margins', () => {
  const width = 800;
  const height = 600;
  const g = createGerald(width, height);
  assert.equal(g.x, width / 2);
  assert.equal(g.radius, 26);
  assert.equal(g.floorY, height - 60);
  assert.equal(g.left, 28);
  assert.equal(g.right, width - 28);
  assert.equal(g.vx, 0);
  assert.equal(g.wobble, 0);
  assert.equal(g.wobbleVel, 0);
});

test('nudgeGerald adds direction-scaled velocity and wobble', () => {
  const g = createGerald(800, 600);
  nudgeGerald(g, 1, 1);
  assert.ok(g.vx > 0);
  assert.ok(g.wobbleVel > 0);
  const vx = g.vx;
  const wob = g.wobbleVel;
  nudgeGerald(g, -1, 0.5);
  assert.ok(g.vx < vx);
  assert.ok(g.wobbleVel < wob);
});

test('updateGerald moves and bounces off right wall', () => {
  const g = createGerald(800, 600);
  g.x = g.right - 1;
  g.vx = 200;
  updateGerald(g, 1 / 30);
  assert.equal(g.x, g.right);
  assert.ok(g.vx < 0);
});

test('updateGerald damps velocity and wobble over time', () => {
  const g = createGerald(800, 600);
  nudgeGerald(g, 1, 1);
  const vx0 = g.vx;
  const wobble0 = g.wobbleVel;
  updateGerald(g, 1 / 30);
  assert.ok(Math.abs(g.vx) < Math.abs(vx0));
  assert.ok(Math.abs(g.wobbleVel) < Math.abs(wobble0));
});

test('updateGerald clamps wobble to prevent spin-out', () => {
  const g = createGerald(800, 600);
  g.wobble = 0.9;
  g.wobbleVel = 0;
  updateGerald(g, 1 / 30);
  assert.ok(Math.abs(g.wobble) <= 0.75);
});
