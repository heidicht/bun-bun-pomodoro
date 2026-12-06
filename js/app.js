import { BISCUIT_SETS, VOCAB_LEVELS, VOCAB_BANK, POKE_QUIPS, drawBiscuitReward } from './data.js';
import { loadState, saveState, resetState, getAccessPermissions, feedBiscuitFromJar } from './store.js';
import {
  CYCLES_FOR_BIG_REST,
  SMALL_REST_MINUTES,
  BIG_REST_MINUTES,
  computeFocusClock,
  computeRestClock,
  completeFocusSession,
  abandonFocusSession,
  formatClock
} from './timer.js';
import { playGentleFlowChime, playCrunchSound, playPokeSound, speakWord } from './audio.js';

let state = loadState();
let phase = 'LOBBY'; // LOBBY | FOCUS | OVERTIME_FLOW | SMALL_REST | BIG_REST
let focusSession = null;
let restSession = null;
let tickInterval = null;
let chimePlayed = false;

let activeDexSet = state.settings.biscuitSet;
let recentPokes = [];
let relaxTimer = null;
let animTimer = null;
const lastQuipIdx = {};

const RING_CIRCUMFERENCE = 2 * Math.PI * 88;

// DOM refs
const el = {
  topbar: document.getElementById('topbar'),
  btnOpenDex: document.getElementById('btn-open-dex'),
  btnOpenSettings: document.getElementById('btn-open-settings'),
  viewLobby: document.getElementById('view-lobby'),
  viewFocus: document.getElementById('view-focus'),
  viewRest: document.getElementById('view-rest'),

  lobbySetBadge: document.getElementById('lobby-set-badge'),
  lobbyLevelBadge: document.getElementById('lobby-level-badge'),
  lobbyJarBadge: document.getElementById('lobby-jar-badge'),
  cycleDots: document.getElementById('cycle-dots'),
  cycleLabel: document.getElementById('cycle-label'),
  lobbyNotice: document.getElementById('lobby-notice'),
  lobbyMonkHint: document.getElementById('lobby-monk-hint'),
  presetRow: document.getElementById('preset-row'),
  btnStartFocus: document.getElementById('btn-start-focus'),

  focusStatus: document.getElementById('focus-status'),
  ringProgress: document.getElementById('ring-progress'),
  focusDigits: document.getElementById('focus-digits'),
  focusSub: document.getElementById('focus-sub'),
  focusRunningControls: document.getElementById('focus-running-controls'),
  focusOvertimeControls: document.getElementById('focus-overtime-controls'),
  btnPauseFocus: document.getElementById('btn-pause-focus'),
  btnAbandonFocus: document.getElementById('btn-abandon-focus'),
  btnClaimRest: document.getElementById('btn-claim-rest'),

  restBadge: document.getElementById('rest-badge'),
  btnZones: document.getElementById('btn-zones'),
  btnEndRest: document.getElementById('btn-end-rest'),
  restSpeech: document.getElementById('rest-speech'),
  stage: document.getElementById('stage'),
  bunWrapper: document.getElementById('bun-wrapper'),
  fedVocabCard: document.getElementById('fed-vocab-card'),
  jarGrid: document.getElementById('jar-grid'),
  jarCountLabel: document.getElementById('jar-count-label'),

  modalSetup: document.getElementById('modal-setup'),
  setupSets: document.getElementById('setup-sets'),
  setupLevels: document.getElementById('setup-levels'),
  btnFinishSetup: document.getElementById('btn-finish-setup'),

  modalSettings: document.getElementById('modal-settings'),
  btnCloseSettings: document.getElementById('btn-close-settings'),
  settingsSets: document.getElementById('settings-sets'),
  settingsSetLockNote: document.getElementById('settings-set-lock-note'),
  settingsLevels: document.getElementById('settings-levels'),
  toggleZh: document.getElementById('toggle-zh'),
  toggleMonk: document.getElementById('toggle-monk'),
  toggleSound: document.getElementById('toggle-sound'),

  modalDex: document.getElementById('modal-dex'),
  btnCloseDex: document.getElementById('btn-close-dex'),
  tabDex: document.getElementById('tab-dex'),
  tabVocab: document.getElementById('tab-vocab'),
  dexPanel: document.getElementById('dex-panel'),
  vocabPanel: document.getElementById('vocab-panel'),
  dexSetTabs: document.getElementById('dex-set-tabs'),
  dexProgress: document.getElementById('dex-progress'),
  dexGrid: document.getElementById('dex-grid'),
  vocabList: document.getElementById('vocab-list')
};

el.ringProgress.style.strokeDasharray = String(RING_CIRCUMFERENCE);
el.ringProgress.style.strokeDashoffset = String(RING_CIRCUMFERENCE);

function persist() {
  saveState(state);
}

function showNotice(text) {
  if (!text) {
    el.lobbyNotice.classList.add('hidden');
    return;
  }
  el.lobbyNotice.textContent = text;
  el.lobbyNotice.classList.remove('hidden');
}

function setExpression(name) {
  for (const key of ['idle', 'twitch', 'giggle', 'blush', 'grumpy', 'munch']) {
    const img = document.getElementById('spr-' + key);
    if (img) img.style.opacity = key === name ? '1' : '0';
  }
}

function renderSetTiles(container, selectedId, onPick, disabled = false) {
  container.innerHTML = '';
  for (const set of Object.values(BISCUIT_SETS)) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'select-tile' + (set.id === selectedId ? ' selected' : '');
    btn.disabled = disabled;
    if (disabled) btn.style.opacity = '0.55';
    btn.innerHTML = `
      <span class="t-icon">${set.icon}</span>
      <strong>${set.name}</strong>
      <small>${set.zhName}</small>
    `;
    btn.addEventListener('click', () => {
      if (disabled) return;
      onPick(set.id);
    });
    container.appendChild(btn);
  }
}

function renderLevelTiles(container, selectedId, onPick) {
  container.innerHTML = '';
  for (const lv of VOCAB_LEVELS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'select-tile' + (lv.id === selectedId ? ' selected' : '');
    btn.innerHTML = `
      <strong>${lv.label}</strong>
      <small>${lv.desc}</small>
    `;
    btn.addEventListener('click', () => onPick(lv.id));
    container.appendChild(btn);
  }
}

function renderAll() {
  const perms = getAccessPermissions(phase, state.settings);
  const inFocus = phase === 'FOCUS' || phase === 'OVERTIME_FLOW';
  const inRest = phase === 'SMALL_REST' || phase === 'BIG_REST';

  document.body.classList.toggle('mode-focus', inFocus);
  el.topbar.classList.toggle('hidden', inFocus);
  el.btnOpenDex.classList.toggle('hidden', !perms.canOpenDex);
  el.btnOpenSettings.classList.toggle('hidden', !perms.canOpenSettings);

  el.viewLobby.classList.toggle('hidden', phase !== 'LOBBY');
  el.viewFocus.classList.toggle('hidden', !inFocus);
  el.viewRest.classList.toggle('hidden', !inRest);

  if (phase === 'LOBBY') renderLobby();
  if (inRest) renderJar();
}

function renderLobby() {
  const set = BISCUIT_SETS[state.settings.biscuitSet] || BISCUIT_SETS.pretzel;
  el.lobbySetBadge.textContent = `${set.icon} ${set.name}`;
  el.lobbyLevelBadge.textContent = `📖 ${state.settings.vocabLevel}`;
  el.lobbyJarBadge.textContent = `🫙 Jar: ${state.jar.length}`;

  el.cycleDots.innerHTML = '';
  for (let i = 0; i < CYCLES_FOR_BIG_REST; i++) {
    const dot = document.createElement('span');
    dot.className = 'cycle-dot' + (i < state.cycleCount ? ' filled' : '');
    el.cycleDots.appendChild(dot);
  }
  el.cycleLabel.textContent = `${state.cycleCount}/${CYCLES_FOR_BIG_REST}`;

  el.presetRow.querySelectorAll('.preset-card').forEach(card => {
    const mins = Number(card.dataset.mins);
    card.classList.toggle('selected', mins === state.settings.focusMinutes);
  });

  el.lobbyMonkHint.classList.toggle('hidden', !state.settings.focusMonkMode);
}

function renderJar() {
  el.jarCountLabel.textContent = `${state.jar.length} left`;
  el.jarGrid.innerHTML = '';

  if (state.jar.length === 0) {
    el.jarGrid.innerHTML = `<span style="font-size: 12px; color: var(--muted);">Jar is empty! Complete another sprint to bake fresh biscuits 🥨</span>`;
    return;
  }

  for (const item of state.jar) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'biscuit-chip' + (item.rarity === 'golden' ? ' golden' : '');
    btn.innerHTML = `<span>${item.icon}</span><span>${item.name}</span><span style="opacity:0.7;">· ${item.vocab.word}</span>`;
    btn.addEventListener('click', () => handleFeedBiscuit(item.uid));
    el.jarGrid.appendChild(btn);
  }
}

function renderVocabCard(targetEl, biscuit, isNewBiscuit = false) {
  const v = biscuit.vocab;
  targetEl.classList.remove('hidden');
  targetEl.innerHTML = `
    <div class="vocab-top">
      <div>
        <span class="vocab-word">${v.word}</span>
        <span class="vocab-pos">${v.pos} · ${biscuit.vocabLevel}</span>
      </div>
      <button type="button" class="chip-btn btn-speak">🔊 Pronounce</button>
    </div>
    <div class="vocab-en">${v.en}</div>
    ${state.settings.showZh ? `<div class="vocab-zh">繁中：${v.zh}</div>` : ''}
    <div class="vocab-hook">🐰 "${v.hook}"</div>
    <div style="font-size: 11px; color: var(--muted); display: flex; justify-content: space-between;">
      <span>${biscuit.icon} ${biscuit.name}${biscuit.rarity === 'golden' ? ' (RARE GOLDEN!)' : ''}</span>
      ${isNewBiscuit ? '<strong style="color: var(--pink-strong);">✨ NEW IN DEX!</strong>' : ''}
    </div>
  `;
  targetEl.querySelector('.btn-speak').addEventListener('click', () => speakWord(v.word));
}

function handleFeedBiscuit(uid) {
  const perms = getAccessPermissions(phase, state.settings);
  if (!perms.canFeed) return;

  const res = feedBiscuitFromJar(state, uid);
  if (!res.fed) return;

  state = res.state;
  persist();

  playCrunchSound(state.settings.soundEnabled);
  setExpression('munch');
  el.bunWrapper.className = 'bun-wrapper';
  void el.bunWrapper.offsetWidth;
  el.bunWrapper.classList.add('anim-munch');

  clearTimeout(animTimer);
  animTimer = setTimeout(() => {
    el.bunWrapper.className = 'bun-wrapper bun-idle';
  }, 680);

  clearTimeout(relaxTimer);
  relaxTimer = setTimeout(() => setExpression('idle'), 2600);

  el.restSpeech.textContent = `*crunch crunch!* Mmm~ ${res.fed.name}! Let's lock "${res.fed.vocab.word}" into your brain! 🥨✨`;
  spawnParticles(el.stage.clientWidth / 2, el.stage.clientHeight * 0.45, ['🥨', '✨', '🍪', '💛']);
  renderVocabCard(el.fedVocabCard, res.fed, res.isNewBiscuit);
  renderJar();
}

function spawnParticles(x, y, icons) {
  const ripple = document.createElement('div');
  ripple.className = 'ripple';
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  el.stage.appendChild(ripple);
  setTimeout(() => ripple.remove(), 450);

  for (let i = 0; i < 3; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.textContent = icons[Math.floor(Math.random() * icons.length)];
    p.style.left = `${x + (Math.random() - 0.5) * 40}px`;
    p.style.top = `${y + (Math.random() - 0.5) * 20}px`;
    el.stage.appendChild(p);
    setTimeout(() => p.remove(), 880);
  }
}

function handlePoke(zone, clientX, clientY) {
  const perms = getAccessPermissions(phase, state.settings);
  if (!perms.canPoke) return;

  state.totalPokes = (state.totalPokes || 0) + 1;
  persist();

  const now = Date.now();
  recentPokes = recentPokes.filter(t => now - t < 3200);
  recentPokes.push(now);

  const isGrumpy = recentPokes.length >= 5;
  const eff = isGrumpy ? 'grumpy' : zone;

  const exprMap = { nose: 'twitch', 'ear-l': 'twitch', 'ear-r': 'twitch', cheek: 'blush', belly: 'giggle', grumpy: 'grumpy' };
  const animMap = { nose: 'anim-nose', 'ear-l': 'anim-ear-l', 'ear-r': 'anim-ear-r', cheek: 'anim-cheek', belly: 'anim-belly', grumpy: 'anim-grumpy' };
  const iconMap = { nose: ['🧐', '🔍', '✨'], 'ear-l': ['🎀', '✨'], 'ear-r': ['🌸', '🐰'], cheek: ['💖', '✨'], belly: ['🍭', '💕'], grumpy: ['⚖️', '🧐', '💢'] };

  setExpression(exprMap[eff] || 'giggle');
  playPokeSound(eff, state.settings.soundEnabled);

  el.bunWrapper.className = 'bun-wrapper';
  void el.bunWrapper.offsetWidth;
  el.bunWrapper.classList.add(animMap[eff] || 'anim-belly');
  clearTimeout(animTimer);
  animTimer = setTimeout(() => {
    el.bunWrapper.className = 'bun-wrapper bun-idle';
  }, 540);

  const list = POKE_QUIPS[eff] || POKE_QUIPS.belly;
  let idx = Math.floor(Math.random() * list.length);
  if (list.length > 1 && idx === lastQuipIdx[eff]) idx = (idx + 1) % list.length;
  lastQuipIdx[eff] = idx;
  el.restSpeech.textContent = list[idx];

  const rect = el.stage.getBoundingClientRect();
  const x = clientX ? clientX - rect.left : rect.width / 2;
  const y = clientY ? clientY - rect.top : rect.height / 2;
  spawnParticles(x, y, iconMap[eff] || ['✨']);

  clearTimeout(relaxTimer);
  relaxTimer = setTimeout(() => setExpression('idle'), isGrumpy ? 3200 : 2400);
}

// Timer control
function startFocus() {
  showNotice('');
  chimePlayed = false;
  focusSession = {
    startedAt: Date.now(),
    targetSeconds: state.settings.focusMinutes * 60,
    pausedAt: null,
    pausedTotalMs: 0
  };
  phase = 'FOCUS';
  el.btnPauseFocus.textContent = 'Pause';
  renderAll();
  updateFocusUI();
  startTickLoop();
}

function updateFocusUI() {
  if (!focusSession) return;
  const clock = computeFocusClock(focusSession, Date.now());

  if (clock.phase === 'OVERTIME_FLOW') {
    if (phase !== 'OVERTIME_FLOW') {
      phase = 'OVERTIME_FLOW';
      if (!chimePlayed) {
        chimePlayed = true;
        playGentleFlowChime(state.settings.soundEnabled);
      }
      renderAll();
    }
    el.focusStatus.textContent = '✨ FLOW OVERTIME · KEEP GOING OR REST';
    el.focusStatus.classList.add('overtime');
    el.ringProgress.classList.add('overtime');
    el.ringProgress.style.strokeDashoffset = '0';
    el.focusDigits.textContent = `+${formatClock(clock.overtimeSec)}`;
    el.focusSub.textContent = clock.overtimeSec >= 600 ? 'Bonus Flow Biscuit unlocked! 🥨' : 'Uninterrupted flow';
    el.focusRunningControls.classList.add('hidden');
    el.focusOvertimeControls.classList.remove('hidden');
  } else {
    el.focusStatus.textContent = focusSession.pausedAt ? 'PAUSED' : 'FOCUSING · DISTRACTION-FREE';
    el.focusStatus.classList.remove('overtime');
    el.ringProgress.classList.remove('overtime');
    el.ringProgress.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - clock.progress));
    el.focusDigits.textContent = formatClock(clock.remainingSec);
    el.focusSub.textContent = `${state.settings.focusMinutes}m sprint`;
    el.focusRunningControls.classList.remove('hidden');
    el.focusOvertimeControls.classList.add('hidden');
  }
}

function startRest(restType, restMinutes, introMessage) {
  focusSession = null;
  phase = restType;
  restSession = {
    type: restType,
    startedAt: Date.now(),
    targetSeconds: restMinutes * 60
  };
  el.fedVocabCard.classList.add('hidden');
  el.restSpeech.textContent = introMessage;
  setExpression('giggle');
  clearTimeout(relaxTimer);
  relaxTimer = setTimeout(() => setExpression('idle'), 2200);
  renderAll();
  updateRestUI();
  startTickLoop();
}

function updateRestUI() {
  if (!restSession) return;
  const clock = computeRestClock(restSession, Date.now());
  const prefix = restSession.type === 'BIG_REST' ? '👑 Big Rest' : '☕ Small Rest';
  el.restBadge.textContent = clock.done ? `${prefix} · Ready!` : `${prefix} · ${formatClock(clock.remainingSec)}`;
}

function startTickLoop() {
  clearInterval(tickInterval);
  tickInterval = setInterval(() => {
    if (phase === 'FOCUS' || phase === 'OVERTIME_FLOW') updateFocusUI();
    else if (phase === 'SMALL_REST' || phase === 'BIG_REST') updateRestUI();
  }, 500);
}

function stopTickLoop() {
  clearInterval(tickInterval);
  tickInterval = null;
}

// Modals: Setup, Settings, Dex
function openSetupModal() {
  let draftSet = state.settings.biscuitSet;
  let draftLevel = state.settings.vocabLevel;

  const paint = () => {
    renderSetTiles(el.setupSets, draftSet, (id) => { draftSet = id; paint(); });
    renderLevelTiles(el.setupLevels, draftLevel, (id) => { draftLevel = id; paint(); });
  };
  paint();
  el.modalSetup.classList.remove('hidden');

  el.btnFinishSetup.onclick = () => {
    state.settings.biscuitSet = draftSet;
    state.settings.vocabLevel = draftLevel;
    state.setupDone = true;
    activeDexSet = draftSet;
    persist();
    el.modalSetup.classList.add('hidden');
    renderAll();
  };
}

function openSettingsModal() {
  const perms = getAccessPermissions(phase, state.settings);
  const paint = () => {
    renderSetTiles(el.settingsSets, state.settings.biscuitSet, (id) => {
      state.settings.biscuitSet = id;
      activeDexSet = id;
      persist();
      paint();
      renderAll();
    }, !perms.canSwitchSet);

    el.settingsSetLockNote.classList.toggle('hidden', perms.canSwitchSet);

    renderLevelTiles(el.settingsLevels, state.settings.vocabLevel, (id) => {
      state.settings.vocabLevel = id;
      persist();
      paint();
      renderAll();
    });

    el.toggleZh.checked = Boolean(state.settings.showZh);
    el.toggleMonk.checked = Boolean(state.settings.focusMonkMode);
    el.toggleSound.checked = Boolean(state.settings.soundEnabled);
  };
  paint();
  el.modalSettings.classList.remove('hidden');
}

function openDexModal() {
  const perms = getAccessPermissions(phase, state.settings);
  if (!perms.canOpenDex) return;
  renderDexContent();
  renderVocabLogContent();
  el.modalDex.classList.remove('hidden');
}

function renderDexContent() {
  el.dexSetTabs.innerHTML = '';
  for (const set of Object.values(BISCUIT_SETS)) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip-btn' + (set.id === activeDexSet ? ' active' : '');
    b.textContent = `${set.icon} ${set.name}`;
    b.addEventListener('click', () => {
      activeDexSet = set.id;
      renderDexContent();
    });
    el.dexSetTabs.appendChild(b);
  }

  const set = BISCUIT_SETS[activeDexSet] || BISCUIT_SETS.pretzel;
  let unlockedCount = 0;
  el.dexGrid.innerHTML = '';
  for (const item of set.items) {
    const entry = state.dex[item.id];
    const unlocked = Boolean(entry);
    if (unlocked) unlockedCount += 1;

    const cell = document.createElement('div');
    cell.className = 'dex-cell' + (unlocked ? '' : ' locked');
    cell.innerHTML = `
      <span class="d-icon">${unlocked ? item.icon : '❓'}</span>
      <strong>${unlocked ? item.name : '???'}</strong>
      <div style="color: var(--muted); margin-top: 2px;">${unlocked ? `Eaten ×${entry.count}` : (item.rarity === 'golden' ? 'Rare Golden' : 'Locked')}</div>
    `;
    el.dexGrid.appendChild(cell);
  }
  el.dexProgress.textContent = `Collected ${unlockedCount} / ${set.items.length} in ${set.name} · Total Focus: ${state.totalFocusMinutes}m`;
}

function renderVocabLogContent() {
  const allWords = [];
  for (const [level, list] of Object.entries(VOCAB_BANK)) {
    for (const w of list) {
      if (state.vocabLog[w.id]) {
        allWords.push({ ...w, level, log: state.vocabLog[w.id] });
      }
    }
  }
  allWords.sort((a, b) => (b.log.lastSeenAt || 0) - (a.log.lastSeenAt || 0));

  el.vocabList.innerHTML = '';
  if (allWords.length === 0) {
    el.vocabList.innerHTML = `<p style="font-size: 13px; color: var(--muted); text-align: center;">No vocabulary biscuits eaten yet! Complete a sprint and feed Bun Bun to start your word log. 🥨</p>`;
    return;
  }

  for (const w of allWords) {
    const card = document.createElement('div');
    card.className = 'vocab-card';
    card.innerHTML = `
      <div class="vocab-top">
        <div>
          <span class="vocab-word" style="font-size: 15px;">${w.word}</span>
          <span class="vocab-pos">${w.pos} · ${w.level}</span>
        </div>
        <button type="button" class="chip-btn btn-speak">🔊</button>
      </div>
      <div class="vocab-en">${w.en}</div>
      ${state.settings.showZh ? `<div class="vocab-zh">繁中：${w.zh}</div>` : ''}
      <div class="vocab-hook">🐰 "${w.hook}"</div>
    `;
    card.querySelector('.btn-speak').addEventListener('click', () => speakWord(w.word));
    el.vocabList.appendChild(card);
  }
}

// Event Wiring
el.presetRow.querySelectorAll('.preset-card').forEach(card => {
  card.addEventListener('click', () => {
    state.settings.focusMinutes = Number(card.dataset.mins);
    persist();
    renderLobby();
  });
});

el.btnStartFocus.addEventListener('click', startFocus);

el.btnPauseFocus.addEventListener('click', () => {
  if (!focusSession) return;
  if (focusSession.pausedAt) {
    focusSession.pausedTotalMs += Date.now() - focusSession.pausedAt;
    focusSession.pausedAt = null;
    el.btnPauseFocus.textContent = 'Pause';
  } else {
    focusSession.pausedAt = Date.now();
    el.btnPauseFocus.textContent = 'Resume';
  }
  updateFocusUI();
});

el.btnAbandonFocus.addEventListener('click', () => {
  if (!focusSession) return;
  const clock = computeFocusClock(focusSession, Date.now());
  const res = abandonFocusSession(state, clock.elapsedSec);
  state = res.state;
  persist();
  focusSession = null;
  stopTickLoop();
  phase = 'LOBBY';
  showNotice(res.message);
  renderAll();
});

el.btnClaimRest.addEventListener('click', () => {
  if (!focusSession) return;
  const clock = computeFocusClock(focusSession, Date.now());
  const res = completeFocusSession(state, {
    focusMinutes: state.settings.focusMinutes,
    overtimeSec: clock.overtimeSec
  });
  state = res.state;
  persist();

  const bonusText = res.flowBonus ? ' (+1 Flow Bonus!)' : '';
  const intro = res.restType === 'BIG_REST'
    ? `👑 BIG REST UNLOCKED! You earned ${res.earned.length} biscuits${bonusText} including a RARE GOLDEN treat! Full Dex is open! 🥨✨`
    : `Woohoo! You earned ${res.earned.length} fresh biscuit${res.earned.length > 1 ? 's' : ''}${bonusText}! Poke me or tap a biscuit below to feed me! 🥨🎀`;
  startRest(res.restType, res.restMinutes, intro);
});

el.btnEndRest.addEventListener('click', () => {
  restSession = null;
  stopTickLoop();
  phase = 'LOBBY';
  showNotice('');
  renderAll();
});

el.btnZones.addEventListener('click', () => {
  el.stage.classList.toggle('show-zones');
  el.btnZones.classList.toggle('active');
});

document.querySelectorAll('.zone-btn').forEach(btn => {
  btn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    handlePoke(btn.dataset.zone, e.clientX, e.clientY);
  });
});

el.stage.addEventListener('pointerdown', (e) => {
  if (e.target.classList.contains('zone-btn')) return;
  handlePoke('belly', e.clientX, e.clientY);
});

el.btnOpenSettings.addEventListener('click', openSettingsModal);
el.btnCloseSettings.addEventListener('click', () => el.modalSettings.classList.add('hidden'));
el.toggleZh.addEventListener('change', () => { state.settings.showZh = el.toggleZh.checked; persist(); });
el.toggleMonk.addEventListener('change', () => { state.settings.focusMonkMode = el.toggleMonk.checked; persist(); renderAll(); });
el.toggleSound.addEventListener('change', () => { state.settings.soundEnabled = el.toggleSound.checked; persist(); });

el.btnOpenDex.addEventListener('click', openDexModal);
el.btnCloseDex.addEventListener('click', () => el.modalDex.classList.add('hidden'));
el.tabDex.addEventListener('click', () => {
  el.tabDex.classList.add('active');
  el.tabVocab.classList.remove('active');
  el.dexPanel.classList.remove('hidden');
  el.vocabPanel.classList.add('hidden');
});
el.tabVocab.addEventListener('click', () => {
  el.tabVocab.classList.add('active');
  el.tabDex.classList.remove('active');
  el.vocabPanel.classList.remove('hidden');
  el.dexPanel.classList.add('hidden');
  renderVocabLogContent();
});

// Boot
renderAll();
if (!state.setupDone) {
  openSetupModal();
}

// Isolated Dev/Testing Module — ONLY loaded when ?dev=... or an unlocked dev session exists.
// Safe to delete ./dev-tools.js completely for public production rollout.
const devParam = new URLSearchParams(window.location.search).get('dev');
let hasDevSession = false;
try { hasDevSession = sessionStorage.getItem('bun_dev_unlocked') === '1'; } catch {}

if (devParam || hasDevSession) {
  import('./dev-tools.js')
    .then(mod => {
      if (mod && typeof mod.initDevMode === 'function') {
        mod.initDevMode(devParam, {
          fastForwardFocus: () => {
            if (!focusSession) startFocus();
            focusSession.startedAt = Date.now() - (focusSession.targetSeconds - 3) * 1000;
            focusSession.pausedAt = null;
            focusSession.pausedTotalMs = 0;
            updateFocusUI();
          },
          simulateOvertimeBonus: () => {
            if (!focusSession) startFocus();
            focusSession.startedAt = Date.now() - (focusSession.targetSeconds + 605) * 1000;
            focusSession.pausedAt = null;
            focusSession.pausedTotalMs = 0;
            updateFocusUI();
          },
          jumpSmallRest: () => {
            const b = drawBiscuitReward({ setId: state.settings.biscuitSet, vocabLevel: state.settings.vocabLevel, vocabLog: state.vocabLog });
            state.jar.push(b);
            persist();
            startRest('SMALL_REST', SMALL_REST_MINUTES, '🧪 [DEV] Jumped to Small Rest with 1 test biscuit!');
          },
          jumpBigRest: () => {
            const b = drawBiscuitReward({ setId: state.settings.biscuitSet, vocabLevel: state.settings.vocabLevel, forceGolden: true, vocabLog: state.vocabLog });
            state.jar.push(b);
            persist();
            startRest('BIG_REST', BIG_REST_MINUTES, '🧪 [DEV] Jumped to Big Rest with a Golden Biscuit!');
          },
          resetAll: () => {
            stopTickLoop();
            focusSession = null;
            restSession = null;
            state = resetState();
            phase = 'LOBBY';
            renderAll();
            openSetupModal();
          }
        });
      }
    })
    .catch(() => {
      // Silently ignored if dev-tools.js is omitted in public builds
    });
}
