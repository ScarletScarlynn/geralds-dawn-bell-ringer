const JAR_MAX_ENTRIES = 12;
const JAR_STORAGE_PREFIX = '__gerald_joint_jar_v1__';

function loadEntries() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.name || '';
    if (!raw.startsWith(JAR_STORAGE_PREFIX)) return [];
    const json = raw.slice(JAR_STORAGE_PREFIX.length);
    const parsed = JSON.parse(json);
    if (Array.isArray(parsed) && parsed.every(item => typeof item === 'string')) {
      return parsed.slice(0, JAR_MAX_ENTRIES);
    }
  } catch (e) {
    // ignore and start fresh
  }
  return [];
}

function saveEntries() {
  if (typeof window === 'undefined') return;
  try {
    window.name = JAR_STORAGE_PREFIX + JSON.stringify(entries.slice(0, JAR_MAX_ENTRIES));
  } catch (e) {
    // ignore
  }
}

const entries = loadEntries();

export function getJarEntries() {
  return [...entries];
}

export function addJarEntry(message) {
  entries.unshift(message);
  if (entries.length > JAR_MAX_ENTRIES) {
    entries.length = JAR_MAX_ENTRIES;
  }
  saveEntries();
}

function bellName(bellIndex) {
  const names = ['the left bell', 'the middle bell', 'the right bell'];
  return names[bellIndex] || 'a bell';
}

function ropeName(bellIndex) {
  const names = ['left rope', 'middle rope', 'right rope'];
  return names[bellIndex] || 'a rope';
}

export function logWrongBellClonk(bellIndex) {
  addJarEntry(`Wrong bell — ${bellName(bellIndex)} gives a sleepy clonk. Gerald wobbles apologetically.`);
}

export function logRopeBump(bellIndex) {
  addJarEntry(`Rope bump — Gerald's shoulder brushes the ${ropeName(bellIndex)}. The bells sway gently.`);
}

export function logSunriseRestart() {
  addJarEntry('Sunrise restart — the museum wakes, and Gerald takes a fresh breath for the bells.');
}
