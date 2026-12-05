import { drawBiscuitReward } from './data.js';

export const SMALL_REST_MINUTES = 5;
export const BIG_REST_MINUTES = 15;
export const CYCLES_FOR_BIG_REST = 4;
export const FLOW_BONUS_THRESHOLD_SECONDS = 10 * 60; // +10m overtime flow -> +1 bonus biscuit

/**
 * Reward scaling by focus preset:
 * 15m -> 1 biscuit, 25m -> 2 biscuits, 45m -> 3 biscuits.
 */
export function getBaseBiscuitCount(focusMinutes) {
  if (focusMinutes >= 45) return 3;
  if (focusMinutes >= 25) return 2;
  return 1;
}

/**
 * Compute wall-clock remaining or overtime seconds for a running session.
 * Never drifts in background browser tabs.
 */
export function computeFocusClock(session, now = Date.now()) {
  if (!session) {
    return { phase: 'LOBBY', remainingSec: 0, overtimeSec: 0, progress: 0 };
  }
  const refNow = session.pausedAt || now;
  const elapsedMs = Math.max(0, refNow - session.startedAt - session.pausedTotalMs);
  const targetMs = session.targetSeconds * 1000;

  if (elapsedMs < targetMs) {
    const remainingSec = Math.ceil((targetMs - elapsedMs) / 1000);
    return {
      phase: 'FOCUS',
      remainingSec,
      overtimeSec: 0,
      elapsedSec: Math.floor(elapsedMs / 1000),
      progress: Math.min(1, elapsedMs / targetMs)
    };
  }

  const overtimeSec = Math.floor((elapsedMs - targetMs) / 1000);
  return {
    phase: 'OVERTIME_FLOW',
    remainingSec: 0,
    overtimeSec,
    elapsedSec: Math.floor(elapsedMs / 1000),
    progress: 1
  };
}

/**
 * Compute wall-clock remaining seconds for a rest session.
 */
export function computeRestClock(restSession, now = Date.now()) {
  if (!restSession) return { remainingSec: 0, done: true, progress: 1 };
  const elapsedMs = Math.max(0, now - restSession.startedAt);
  const targetMs = restSession.targetSeconds * 1000;
  const remainingSec = Math.max(0, Math.ceil((targetMs - elapsedMs) / 1000));
  return {
    remainingSec,
    done: remainingSec <= 0,
    progress: Math.min(1, elapsedMs / targetMs)
  };
}

/**
 * Complete a focus session (called when claiming biscuits from Overtime Flow),
 * returning earned biscuits, next rest type, and updated persistent state.
 */
export function completeFocusSession(state, { focusMinutes, overtimeSec = 0, rng = Math.random } = {}) {
  const baseCount = getBaseBiscuitCount(focusMinutes);
  const flowBonus = overtimeSec >= FLOW_BONUS_THRESHOLD_SECONDS ? 1 : 0;

  const nextCycleRaw = (state.cycleCount || 0) + 1;
  const isBigRest = nextCycleRaw >= CYCLES_FOR_BIG_REST;
  const nextCycleCount = isBigRest ? 0 : nextCycleRaw;

  const earned = [];
  const totalRegular = baseCount + flowBonus;
  const tempVocabLog = { ...state.vocabLog };

  for (let i = 0; i < totalRegular; i++) {
    const b = drawBiscuitReward({
      setId: state.settings.biscuitSet,
      vocabLevel: state.settings.vocabLevel,
      forceGolden: false,
      vocabLog: tempVocabLog,
      rng
    });
    tempVocabLog[b.vocab.id] = { seenCount: 1 };
    earned.push(b);
  }

  if (isBigRest) {
    const golden = drawBiscuitReward({
      setId: state.settings.biscuitSet,
      vocabLevel: state.settings.vocabLevel,
      forceGolden: true,
      vocabLog: tempVocabLog,
      rng
    });
    earned.push(golden);
  }

  const totalMinutesAdded = focusMinutes + Math.floor(overtimeSec / 60);

  return {
    earned,
    flowBonus: flowBonus > 0,
    restType: isBigRest ? 'BIG_REST' : 'SMALL_REST',
    restMinutes: isBigRest ? BIG_REST_MINUTES : SMALL_REST_MINUTES,
    state: {
      ...state,
      cycleCount: nextCycleCount,
      totalFocusMinutes: (state.totalFocusMinutes || 0) + totalMinutesAdded,
      totalSessions: (state.totalSessions || 0) + 1,
      jar: [...state.jar, ...earned]
    }
  };
}

/**
 * Abandon an active focus session early:
 * Awards 0 biscuits, preserves cycleCount, returns a gentle Red Team message.
 */
export function abandonFocusSession(state, elapsedSec = 0) {
  const mins = Math.floor(elapsedSec / 60);
  const secs = elapsedSec % 60;
  const timeStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  return {
    state, // cycleCount intentionally preserved!
    earnedCount: 0,
    message: `Stopped at ${timeStr} — zero biscuits this round, but your Big Rest progress (${state.cycleCount}/${CYCLES_FOR_BIG_REST}) stays safe! Shake it off and try a 15m sprint. 🧐🐰`
  };
}

export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
