import { test, before } from 'node:test';
import assert from 'node:assert/strict';

const STORAGE_PREFIX = '__gerald_joint_jar_v1__';

let jar;

before(async () => {
  globalThis.window = {
    name: STORAGE_PREFIX + JSON.stringify(['an earlier midnight clonk']),
  };
  jar = await import('../src/jar.js');
});

test('getJarEntries loads entries from window.name', () => {
  assert.deepEqual(jar.getJarEntries(), ['an earlier midnight clonk']);
});

test('addJarEntry prepends and persists to window.name', () => {
  jar.addJarEntry('a fresh wrong bell clonk');
  assert.equal(jar.getJarEntries().length, 2);
  assert.equal(jar.getJarEntries()[0], 'a fresh wrong bell clonk');
  assert.equal(
    globalThis.window.name,
    STORAGE_PREFIX + JSON.stringify(['a fresh wrong bell clonk', 'an earlier midnight clonk'])
  );
});

test('logWrongBellClonk keeps the middle bell mishap cozy', () => {
  jar.logWrongBellClonk(1);
  const latest = jar.getJarEntries()[0];
  assert.ok(latest.includes('middle bell'));
  assert.ok(latest.includes('sleepy clonk'));
});

test('logRopeBump keeps the right rope gentle', () => {
  jar.logRopeBump(2);
  const latest = jar.getJarEntries()[0];
  assert.ok(latest.includes('right rope'));
  assert.ok(latest.includes('sway gently'));
});

test('logSunriseRestart records a fresh breath for the bells', () => {
  jar.logSunriseRestart();
  const latest = jar.getJarEntries()[0];
  assert.ok(latest.includes('Sunrise restart'));
  assert.ok(latest.includes('fresh breath'));
});
