let inMemory = [];

const STORE_PREFIX = '__gerald_joint_jar_v1__';

function getWindowStore() {
  if (typeof window !== 'undefined') return window;
  if (typeof globalThis !== 'undefined' && globalThis.window) return globalThis.window;
  return null;
}

function parseStoreName(name) {
  if (typeof name !== 'string') return [];
  if (name.startsWith(STORE_PREFIX)) {
    const json = name.slice(STORE_PREFIX.length);
    if (json.trim() === '') return [];
    try {
      const parsed = JSON.parse(json);
      if (Array.isArray(parsed)) return parsed;
      return [String(parsed)];
    } catch {
      return [];
    }
  }
  if (name.trim() === '') return [];
  return [name];
}

function serializeStore(entries) {
  return STORE_PREFIX + JSON.stringify(entries);
}

function loadEntries() {
  const store = getWindowStore();
  if (store && store.name !== undefined && store.name !== null) {
    if (Array.isArray(store.name)) return [...store.name];
    if (typeof store.name === 'string') return parseStoreName(store.name);
  }
  return inMemory;
}

function persistEntries(entries) {
  const store = getWindowStore();
  if (store) {
    store.name = serializeStore(entries);
  } else {
    inMemory = entries;
  }
}

export function getJarEntries() {
  return loadEntries();
}

export function addJarEntry(message) {
  const entries = loadEntries();
  entries.unshift(message);
  persistEntries(entries);
  return entries;
}

const bellNames = ['left bell', 'middle bell', 'right bell'];
const ropeNames = ['left rope', 'middle rope', 'right rope'];

export function logWrongBellClonk(bellIndex) {
  const name = bellNames[bellIndex] || `bell ${bellIndex + 1}`;
  addJarEntry(`${name} sleepy clonk — Gerald wobbles.`);
}

export function logRopeBump(bellIndex) {
  const name = ropeNames[bellIndex] || `rope ${bellIndex + 1}`;
  addJarEntry(`${name} sway gently — wobble wobble.`);
}

export function logSunriseRestart() {
  addJarEntry('Sunrise restart — fresh breath for the bells.');
}
