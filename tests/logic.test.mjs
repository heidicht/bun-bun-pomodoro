import test from 'node:test';
import assert from 'node:assert/strict';

import { BISCUIT_SETS, VOCAB_BANK, drawBiscuitReward } from '../js/data.js';
import {
  createDefaultState,
  loadState,
  saveState,
  getAccessPermissions,
  feedBiscuitFromJar
} from '../js/store.js';
import {
  getBaseBiscuitCount,
  computeFocusClock,
  completeFocusSession,
  abandonFocusSession,
  formatClock
} from '../js/timer.js';

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k)
  };
}

test('all 4 biscuit sets (including pretzel) and 6 vocab levels exist and are populated', () => {
  for (const setId of ['pretzel', 'animal', 'alphabet', 'plain']) {
    assert.ok(BISCUIT_SETS[setId], `Missing set ${setId}`);
    assert.ok(BISCUIT_SETS[setId].items.length >= 7);
    assert.ok(BISCUIT_SETS[setId].items.some(i => i.rarity === 'golden'));
  }
  for (const level of ['A2', 'B1', 'B2', 'C1', 'C2', 'Business']) {
    assert.ok(VOCAB_BANK[level], `Missing level ${level}`);
    assert.ok(VOCAB_BANK[level].length >= 8);
  }
});

test('wall-clock focus timer transitions cleanly to Overtime Flow without drift', () => {
  const start = 1_000_000;
  const session = { startedAt: start, targetSeconds: 15 * 60, pausedAt: null, pausedTotalMs: 0 };

  const mid = computeFocusClock(session, start + 5 * 60 * 1000);
  assert.equal(mid.phase, 'FOCUS');
  assert.equal(mid.remainingSec, 10 * 60);
  assert.equal(formatClock(mid.remainingSec), '10:00');

  // Paused for 2 minutes should freeze remaining time
  const pausedSession = { ...session, pausedAt: start + 5 * 60 * 1000 };
  const stillPaused = computeFocusClock(pausedSession, start + 7 * 60 * 1000);
  assert.equal(stillPaused.remainingSec, 10 * 60);

  // Overtime flow 2m 15s past target
  const overtime = computeFocusClock(session, start + (17 * 60 + 15) * 1000);
  assert.equal(overtime.phase, 'OVERTIME_FLOW');
  assert.equal(overtime.remainingSec, 0);
  assert.equal(overtime.overtimeSec, 135);
  assert.equal(formatClock(overtime.overtimeSec), '02:15');
});

test('reward scaling (15m=1, 25m=2, 45m=3), +10m Flow Bonus, and 4th-cycle Big Rest Golden Biscuit', () => {
  assert.equal(getBaseBiscuitCount(15), 1);
  assert.equal(getBaseBiscuitCount(25), 2);
  assert.equal(getBaseBiscuitCount(45), 3);

  let state = createDefaultState();
  state.settings.biscuitSet = 'pretzel';
  state.settings.vocabLevel = 'C1';

  // Sprint 1 (25m, no overtime) -> 2 biscuits, Small Rest, cycleCount 1
  const r1 = completeFocusSession(state, { focusMinutes: 25, overtimeSec: 30, rng: () => 0.5 });
  assert.equal(r1.earned.length, 2);
  assert.equal(r1.flowBonus, false);
  assert.equal(r1.restType, 'SMALL_REST');
  assert.equal(r1.state.cycleCount, 1);

  // Sprint 2 (15m + 10m overtime flow) -> 1 + 1 flow bonus = 2 biscuits
  const r2 = completeFocusSession(r1.state, { focusMinutes: 15, overtimeSec: 600, rng: () => 0.5 });
  assert.equal(r2.earned.length, 2);
  assert.equal(r2.flowBonus, true);
  assert.equal(r2.state.cycleCount, 2);

  // Sprint 3 -> cycleCount 3
  const r3 = completeFocusSession(r2.state, { focusMinutes: 15, overtimeSec: 0, rng: () => 0.5 });
  assert.equal(r3.state.cycleCount, 3);

  // Sprint 4 (45m) -> 3 regular + 1 Rare Golden = 4 biscuits, BIG_REST, cycleCount resets to 0
  const r4 = completeFocusSession(r3.state, { focusMinutes: 45, overtimeSec: 0, rng: () => 0.5 });
  assert.equal(r4.restType, 'BIG_REST');
  assert.equal(r4.state.cycleCount, 0);
  assert.equal(r4.earned.length, 4);
  assert.equal(r4.earned[r4.earned.length - 1].rarity, 'golden');
});

test('early abandon awards 0 biscuits and preserves cycleCount', () => {
  const state = { ...createDefaultState(), cycleCount: 2 };
  const res = abandonFocusSession(state, 420);
  assert.equal(res.earnedCount, 0);
  assert.equal(res.state.cycleCount, 2);
  assert.match(res.message, /07:00/);
  assert.match(res.message, /2\/4/);
});

test('access control enforces minimalism in Focus, tiered Rest unlocks, and Focus Monk Mode', () => {
  const normal = { focusMonkMode: false };
  const monk = { focusMonkMode: true };

  // Focus & Overtime lock everything
  for (const p of ['FOCUS', 'OVERTIME_FLOW']) {
    const perms = getAccessPermissions(p, normal);
    assert.deepEqual(perms, { canPoke: false, canFeed: false, canOpenDex: false, canSwitchSet: false, canOpenSettings: false });
  }

  // Small Rest: poke & feed only (no full Dex or set switch)
  const small = getAccessPermissions('SMALL_REST', normal);
  assert.equal(small.canPoke, true);
  assert.equal(small.canFeed, true);
  assert.equal(small.canOpenDex, false);

  // Big Rest: everything unlocked
  const big = getAccessPermissions('BIG_REST', normal);
  assert.equal(big.canPoke, true);
  assert.equal(big.canFeed, true);
  assert.equal(big.canOpenDex, true);
  assert.equal(big.canSwitchSet, true);

  // Lobby default vs Focus Monk Mode
  assert.equal(getAccessPermissions('LOBBY', normal).canOpenDex, true);
  assert.equal(getAccessPermissions('LOBBY', normal).canPoke, false);
  assert.equal(getAccessPermissions('LOBBY', monk).canOpenDex, false);
});

test('feeding a biscuit updates Dex, VocabLog, and auto-saves via localStorage', () => {
  const storage = createMemoryStorage();
  let state = createDefaultState();
  const reward = drawBiscuitReward({ setId: 'pretzel', vocabLevel: 'B2', rng: () => 0.2 });
  state.jar.push(reward);

  const fedRes = feedBiscuitFromJar(state, reward.uid, 123456);
  assert.equal(fedRes.isNewBiscuit, true);
  assert.equal(fedRes.isNewWord, true);
  assert.equal(fedRes.state.jar.length, 0);
  assert.equal(fedRes.state.dex[reward.biscuitId].count, 1);
  assert.equal(fedRes.state.vocabLog[reward.vocab.id].seenCount, 1);

  assert.equal(saveState(fedRes.state, storage), true);
  const reloaded = loadState(storage);
  assert.equal(reloaded.dex[reward.biscuitId].count, 1);
  assert.equal(reloaded.vocabLog[reward.vocab.id].seenCount, 1);
});

test('dev-tools SHA-256 gate hashes accurately and rejects wrong keys', async () => {
  const { sha256Hex, verifyDevKey } = await import('../js/dev-tools.js');
  assert.equal(
    await sha256Hex('test'),
    '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08'
  );
  assert.equal(await verifyDevKey('0000000000000000'), false);
  assert.equal(await verifyDevKey(''), false);
});

test('cross-device mergeStates preserves Dex unlocks, vocab logs, and highest totals without loss', async () => {
  const { mergeStates, parseBackupJson } = await import('../js/sync.js');

  const phone = {
    ...createDefaultState(),
    setupDone: true,
    updatedAt: 2000,
    totalFocusMinutes: 50,
    dex: { pretzel_salted: { count: 2, firstEarnedAt: 100, setId: 'pretzel' } },
    vocabLog: { b2_diligent: { seenCount: 1, level: 'B2', lastSeenAt: 1500 } }
  };

  const laptop = {
    ...createDefaultState(),
    setupDone: true,
    updatedAt: 3000,
    totalFocusMinutes: 75,
    dex: {
      pretzel_salted: { count: 1, firstEarnedAt: 500, setId: 'pretzel' },
      pretzel_matcha: { count: 1, firstEarnedAt: 2500, setId: 'pretzel' }
    },
    vocabLog: { c1_audacious: { seenCount: 2, level: 'C1', lastSeenAt: 2800 } }
  };

  const merged = mergeStates(phone, laptop);
  assert.equal(merged.totalFocusMinutes, 75);
  assert.equal(merged.dex.pretzel_salted.count, 2);
  assert.equal(merged.dex.pretzel_salted.firstEarnedAt, 100);
  assert.equal(merged.dex.pretzel_matcha.count, 1);
  assert.equal(merged.vocabLog.b2_diligent.seenCount, 1);
  assert.equal(merged.vocabLog.c1_audacious.seenCount, 2);

  // Backup parser rejects invalid JSON payloads
  assert.throws(() => parseBackupJson('{"foo": 1}'));
  assert.equal(parseBackupJson(JSON.stringify(merged)).totalFocusMinutes, 75);
});

test('each biscuit set draws from its dedicated theme and Alphabet strictly matches A-Z', async () => {
  const { THEMED_VOCAB } = await import('../js/data.js');

  // Pretzel -> Bakery, Café & Sensory
  const pretzelDraw = drawBiscuitReward({ setId: 'pretzel', vocabLevel: 'B2', rng: () => 0.3 });
  assert.equal(pretzelDraw.theme, 'Bakery, Café & Sensory');
  assert.ok(THEMED_VOCAB.pretzel.B2.some(w => w.id === pretzelDraw.vocab.id));

  // Plain -> Relaxing & Cozy Moods
  const plainDraw = drawBiscuitReward({ setId: 'plain', vocabLevel: 'C1', rng: () => 0.3 });
  assert.equal(plainDraw.theme, 'Relaxing & Cozy Moods');
  assert.ok(THEMED_VOCAB.plain.C1.some(w => w.id === plainDraw.vocab.id));

  // Animal -> Animals & Nature
  const animalDraw = drawBiscuitReward({ setId: 'animal', vocabLevel: 'B1', rng: () => 0.3 });
  assert.equal(animalDraw.theme, 'Animals & Nature');
  assert.ok(THEMED_VOCAB.animal.B1.some(w => w.id === animalDraw.vocab.id));

  // Alphabet -> Verify EVERY letter A..Z matches its exact starting letter!
  for (let i = 0; i < 26; i++) {
    const letter = String.fromCharCode(65 + i);
    // First rng() >= 0.1 avoids random golden; second picks index i out of 26 normals; third picks word 0
    let call = 0;
    const rng = () => {
      call += 1;
      if (call === 1) return 0.5;
      if (call === 2) return (i + 0.01) / 26;
      return 0;
    };
    const alphaDraw = drawBiscuitReward({ setId: 'alphabet', vocabLevel: 'B2', rng });
    assert.equal(alphaDraw.letter, letter);
    assert.equal(
      alphaDraw.vocab.word[0].toUpperCase(),
      letter,
      `Expected ${letter} biscuit to match ${letter} word, got "${alphaDraw.vocab.word}"`
    );
  }
});

test('sync config storage saves, trims, loads, and clears cleanly', async () => {
  const { loadSyncConfig, saveSyncConfig, clearSyncConfig } = await import('../js/sync.js');
  const storage = createMemoryStorage();

  assert.deepEqual(loadSyncConfig(storage), { token: '', gistId: '', lastSyncedAt: null });

  assert.equal(saveSyncConfig({ token: '  tok_123  ', gistId: '  gist_abc  ', lastSyncedAt: 999 }, storage), true);
  assert.deepEqual(loadSyncConfig(storage), { token: 'tok_123', gistId: 'gist_abc', lastSyncedAt: 999 });

  clearSyncConfig(storage);
  assert.deepEqual(loadSyncConfig(storage), { token: '', gistId: '', lastSyncedAt: null });
});

test('pushToGist creates new private Gist (POST) and updates existing Gist (PATCH) with mocked fetch', async () => {
  const { pushToGist } = await import('../js/sync.js');
  const state = createDefaultState();
  const calls = [];

  const mockFetch = async (url, opts) => {
    calls.push({ url, opts });
    return {
      ok: true,
      status: 200,
      json: async () => ({ id: 'new_gist_42' })
    };
  };

  // 1. Create new secret Gist
  const created = await pushToGist({ token: 'fake_tok', gistId: '' }, state, mockFetch);
  assert.equal(created.gistId, 'new_gist_42');
  assert.equal(calls[0].url, 'https://api.github.com/gists');
  assert.equal(calls[0].opts.method, 'POST');
  const postBody = JSON.parse(calls[0].opts.body);
  assert.equal(postBody.public, false);
  assert.ok(postBody.files['bun-bun-pomodoro-save.json']);

  // 2. Update existing Gist
  const updated = await pushToGist({ token: 'fake_tok', gistId: 'new_gist_42' }, state, mockFetch);
  assert.equal(updated.gistId, 'new_gist_42');
  assert.equal(calls[1].url, 'https://api.github.com/gists/new_gist_42');
  assert.equal(calls[1].opts.method, 'PATCH');

  // 3. Reject missing token or HTTP 401
  await assert.rejects(() => pushToGist({ token: '', gistId: '' }, state, mockFetch), /Missing GitHub token/);
  await assert.rejects(
    () => pushToGist({ token: 'bad_tok', gistId: '' }, state, async () => ({ ok: false, status: 401 })),
    /HTTP 401/
  );
});

test('pullFromGist parses valid backup, returns null if file missing, and throws on HTTP error', async () => {
  const { pullFromGist } = await import('../js/sync.js');
  const sample = { ...createDefaultState(), totalFocusMinutes: 120 };

  const okFetch = async () => ({
    ok: true,
    status: 200,
    json: async () => ({
      files: {
        'bun-bun-pomodoro-save.json': { content: JSON.stringify(sample) }
      }
    })
  });
  const pulled = await pullFromGist({ token: 'fake_tok', gistId: 'g1' }, okFetch);
  assert.equal(pulled.totalFocusMinutes, 120);

  const emptyFetch = async () => ({
    ok: true,
    status: 200,
    json: async () => ({ files: {} })
  });
  assert.equal(await pullFromGist({ token: 'fake_tok', gistId: 'g1' }, emptyFetch), null);

  await assert.rejects(() => pullFromGist({ token: '', gistId: 'g1' }, okFetch), /Missing GitHub token/);
  await assert.rejects(
    () => pullFromGist({ token: 'fake_tok', gistId: 'g1' }, async () => ({ ok: false, status: 404 })),
    /HTTP 404/
  );
});
