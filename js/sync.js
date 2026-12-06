import { createDefaultState } from './store.js';

export const SYNC_CONFIG_KEY = 'bun_bun_sync_config_v1';
const GIST_FILENAME = 'bun-bun-pomodoro-save.json';

export function loadSyncConfig(storage = globalThis.localStorage) {
  if (!storage) return { token: '', gistId: '', lastSyncedAt: null };
  try {
    const raw = storage.getItem(SYNC_CONFIG_KEY);
    if (!raw) return { token: '', gistId: '', lastSyncedAt: null };
    const parsed = JSON.parse(raw);
    return {
      token: typeof parsed.token === 'string' ? parsed.token.trim() : '',
      gistId: typeof parsed.gistId === 'string' ? parsed.gistId.trim() : '',
      lastSyncedAt: parsed.lastSyncedAt || null
    };
  } catch {
    return { token: '', gistId: '', lastSyncedAt: null };
  }
}

export function saveSyncConfig(config, storage = globalThis.localStorage) {
  if (!storage) return false;
  try {
    storage.setItem(SYNC_CONFIG_KEY, JSON.stringify({
      token: (config.token || '').trim(),
      gistId: (config.gistId || '').trim(),
      lastSyncedAt: config.lastSyncedAt || null
    }));
    return true;
  } catch {
    return false;
  }
}

export function clearSyncConfig(storage = globalThis.localStorage) {
  if (!storage) return;
  try {
    storage.removeItem(SYNC_CONFIG_KEY);
  } catch {
    // ignore
  }
}

/**
 * Conflict-free merge between two Bun Bun save states (e.g. phone & computer).
 * Preserves all Dex unlocks, vocab logs, highest totals, and unions uneaten jar biscuits.
 */
export function mergeStates(localState, remoteState) {
  const base = createDefaultState();
  const a = localState || base;
  const b = remoteState || base;

  const aUpdated = a.updatedAt || 0;
  const bUpdated = b.updatedAt || 0;
  const newer = bUpdated > aUpdated ? b : a;

  // Merge Dex: keep max count & earliest discovery timestamp
  const dex = { ...(a.dex || {}) };
  for (const [id, entry] of Object.entries(b.dex || {})) {
    if (!dex[id]) {
      dex[id] = { ...entry };
    } else {
      dex[id] = {
        count: Math.max(dex[id].count || 0, entry.count || 0),
        firstEarnedAt: Math.min(dex[id].firstEarnedAt || Infinity, entry.firstEarnedAt || Infinity),
        setId: dex[id].setId || entry.setId
      };
    }
  }

  // Merge VocabLog: keep max seenCount & latest lastSeenAt
  const vocabLog = { ...(a.vocabLog || {}) };
  for (const [id, entry] of Object.entries(b.vocabLog || {})) {
    if (!vocabLog[id]) {
      vocabLog[id] = { ...entry };
    } else {
      vocabLog[id] = {
        seenCount: Math.max(vocabLog[id].seenCount || 0, entry.seenCount || 0),
        level: vocabLog[id].level || entry.level,
        lastSeenAt: Math.max(vocabLog[id].lastSeenAt || 0, entry.lastSeenAt || 0)
      };
    }
  }

  // Merge Jar: prefer newer device's jar if timestamps differ significantly,
  // while keeping any unique uids earned more recently than the other device's last update.
  const jarMap = new Map();
  const newerJar = Array.isArray(newer.jar) ? newer.jar : [];
  const older = newer === a ? b : a;
  const olderJar = Array.isArray(older.jar) ? older.jar : [];
  const olderTime = newer === a ? bUpdated : aUpdated;

  for (const item of newerJar) {
    if (item && item.uid) jarMap.set(item.uid, item);
  }
  for (const item of olderJar) {
    if (item && item.uid && !jarMap.has(item.uid) && (item.earnedAt || 0) > olderTime) {
      jarMap.set(item.uid, item);
    }
  }

  return {
    ...base,
    version: 1,
    setupDone: Boolean(a.setupDone || b.setupDone),
    updatedAt: Math.max(aUpdated, bUpdated, Date.now()),
    settings: {
      ...base.settings,
      ...(newer.settings || {})
    },
    cycleCount: newer.cycleCount ?? 0,
    totalFocusMinutes: Math.max(a.totalFocusMinutes || 0, b.totalFocusMinutes || 0),
    totalSessions: Math.max(a.totalSessions || 0, b.totalSessions || 0),
    totalPokes: Math.max(a.totalPokes || 0, b.totalPokes || 0),
    jar: Array.from(jarMap.values()),
    dex,
    vocabLog
  };
}

/**
 * Validate and parse an imported JSON backup string.
 */
export function parseBackupJson(rawText) {
  const parsed = JSON.parse(rawText);
  if (!parsed || typeof parsed !== 'object' || !parsed.settings || typeof parsed.dex !== 'object') {
    throw new Error('Invalid Bun Bun backup file.');
  }
  return parsed;
}

/**
 * Pull remote save from a private GitHub Gist.
 */
export async function pullFromGist({ token, gistId }, fetchImpl = globalThis.fetch) {
  if (!token || !gistId) throw new Error('Missing GitHub token or Gist ID.');
  const res = await fetchImpl(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json'
    }
  });
  if (!res.ok) {
    throw new Error(`GitHub Gist pull failed (HTTP ${res.status}).`);
  }
  const data = await res.json();
  const file = data.files && data.files[GIST_FILENAME];
  if (!file || !file.content) return null;
  return parseBackupJson(file.content);
}

/**
 * Push save state to an existing private Gist, or create a brand-new secret Gist if gistId is empty.
 */
export async function pushToGist({ token, gistId }, state, fetchImpl = globalThis.fetch) {
  if (!token) throw new Error('Missing GitHub token.');
  const payload = {
    description: 'Bun Bun Pomodoro & Biscuit Jar — Private Sync Save',
    public: false,
    files: {
      [GIST_FILENAME]: {
        content: JSON.stringify(state, null, 2)
      }
    }
  };

  const isCreate = !gistId;
  const url = isCreate
    ? 'https://api.github.com/gists'
    : `https://api.github.com/gists/${encodeURIComponent(gistId)}`;

  const res = await fetchImpl(url, {
    method: isCreate ? 'POST' : 'PATCH',
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    throw new Error(`GitHub Gist push failed (HTTP ${res.status}).`);
  }
  const data = await res.json();
  return { gistId: data.id, updatedAt: Date.now() };
}
