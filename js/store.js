export const STORAGE_KEY = 'bun_bun_pomodoro_v1';

export function createDefaultState() {
  return {
    version: 1,
    setupDone: false,
    settings: {
      biscuitSet: 'pretzel',
      vocabLevel: 'B2',
      focusMinutes: 25,
      showZh: false,
      focusMonkMode: false,
      soundEnabled: true
    },
    cycleCount: 0, // 0..3; completing the 4th triggers Big Rest and resets to 0
    totalFocusMinutes: 0,
    totalSessions: 0,
    totalPokes: 0,
    jar: [],      // Uneaten biscuit reward objects
    dex: {},      // { [biscuitId]: { count, firstEarnedAt, setId } }
    vocabLog: {}  // { [wordId]: { seenCount, level, lastSeenAt } }
  };
}

export function loadState(storage = globalThis.localStorage) {
  const fallback = createDefaultState();
  if (!storage) return fallback;
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return fallback;
    return {
      ...fallback,
      ...parsed,
      settings: {
        ...fallback.settings,
        ...(parsed.settings || {})
      },
      jar: Array.isArray(parsed.jar) ? parsed.jar : [],
      dex: parsed.dex && typeof parsed.dex === 'object' ? parsed.dex : {},
      vocabLog: parsed.vocabLog && typeof parsed.vocabLog === 'object' ? parsed.vocabLog : {}
    };
  } catch {
    return fallback;
  }
}

export function saveState(state, storage = globalThis.localStorage) {
  if (!storage) return false;
  try {
    state.updatedAt = Date.now();
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function resetState(storage = globalThis.localStorage) {
  if (storage) {
    try {
      storage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }
  return createDefaultState();
}

/**
 * Access-control rules for each UI state.
 */
export function getAccessPermissions(phase, settings) {
  const monk = Boolean(settings && settings.focusMonkMode);
  if (phase === 'FOCUS' || phase === 'OVERTIME_FLOW') {
    return { canPoke: false, canFeed: false, canOpenDex: false, canSwitchSet: false, canOpenSettings: false };
  }
  if (phase === 'SMALL_REST') {
    return { canPoke: true, canFeed: true, canOpenDex: false, canSwitchSet: false, canOpenSettings: true };
  }
  if (phase === 'BIG_REST') {
    return { canPoke: true, canFeed: true, canOpenDex: true, canSwitchSet: true, canOpenSettings: true };
  }
  // LOBBY
  return {
    canPoke: false,
    canFeed: false,
    canOpenDex: !monk,
    canSwitchSet: !monk,
    canOpenSettings: true
  };
}

/**
 * Record an eaten biscuit into Dex & VocabLog and remove it from the jar.
 */
export function feedBiscuitFromJar(state, uid, now = Date.now()) {
  const idx = state.jar.findIndex(b => b.uid === uid);
  if (idx === -1) return { state, fed: null };

  const fed = state.jar[idx];
  const nextJar = [...state.jar.slice(0, idx), ...state.jar.slice(idx + 1)];

  const prevDex = state.dex[fed.biscuitId];
  const nextDex = {
    ...state.dex,
    [fed.biscuitId]: {
      count: (prevDex ? prevDex.count : 0) + 1,
      firstEarnedAt: prevDex ? prevDex.firstEarnedAt : now,
      setId: fed.setId
    }
  };

  const wordId = fed.vocab.id;
  const prevVocab = state.vocabLog[wordId];
  const nextVocabLog = {
    ...state.vocabLog,
    [wordId]: {
      seenCount: (prevVocab ? prevVocab.seenCount : 0) + 1,
      level: fed.vocabLevel,
      lastSeenAt: now
    }
  };

  return {
    fed,
    isNewBiscuit: !prevDex,
    isNewWord: !prevVocab,
    state: {
      ...state,
      jar: nextJar,
      dex: nextDex,
      vocabLog: nextVocabLog
    }
  };
}
