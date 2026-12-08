/**
 * Isolated Development / Testing Module (Passphrase-Gated via SHA-256).
 * Loaded ONLY when ?dev=... is provided or already unlocked in sessionStorage.
 * Plaintext key is NEVER stored in this repository.
 */
const DEV_KEY_SHA256 = '26ebdc1ff7a864e4066cd17d7e8bf2d7529bf834415062a881b8d3b2db378eb0';
const SESSION_FLAG = 'bun_dev_unlocked';

export async function sha256Hex(text) {
  const bytes = new TextEncoder().encode(String(text || '').trim());
  const hashBuffer = await globalThis.crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hashBuffer))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function verifyDevKey(candidate) {
  if (!candidate) return false;
  const digest = await sha256Hex(candidate);
  return digest === DEV_KEY_SHA256;
}

function stripDevParamFromUrl() {
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has('dev')) {
      url.searchParams.delete('dev');
      const clean = url.pathname + (url.search ? url.search : '') + url.hash;
      window.history.replaceState({}, '', clean);
    }
  } catch {
    // ignore
  }
}

export function mountDevTools(hooks) {
  if (document.getElementById('bun-dev-bar')) return;

  const bar = document.createElement('div');
  bar.id = 'bun-dev-bar';
  Object.assign(bar.style, {
    position: 'fixed',
    bottom: '10px',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: '9999',
    background: '#2b1f27',
    color: '#fff',
    padding: '8px 10px',
    borderRadius: '14px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.28)',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    fontSize: '11px',
    maxWidth: '94vw'
  });

  const label = document.createElement('strong');
  label.textContent = '🧪 DEV';
  label.style.color = '#f9a8d4';
  bar.appendChild(label);

  const actions = [
    ['⏩ 00:03', hooks.fastForwardFocus],
    ['✨ +10m Flow', hooks.simulateOvertimeBonus],
    ['☕ Small Rest', hooks.jumpSmallRest],
    ['👑 Big Rest', hooks.jumpBigRest],
    ['🗑️ Reset Save', hooks.resetAll],
    ['🔒 Lock', () => {
      try { sessionStorage.removeItem(SESSION_FLAG); } catch {}
      bar.remove();
    }]
  ];

  for (const [text, fn] of actions) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = text;
    Object.assign(btn.style, {
      border: '1px solid rgba(255,255,255,0.2)',
      background: 'rgba(255,255,255,0.1)',
      color: '#fff',
      borderRadius: '8px',
      padding: '4px 8px',
      fontSize: '11px',
      cursor: 'pointer'
    });
    btn.addEventListener('click', fn);
    bar.appendChild(btn);
  }

  document.body.appendChild(bar);
}

function showPassphraseModal(hooks) {
  if (document.getElementById('bun-dev-modal')) return;

  const backdrop = document.createElement('div');
  backdrop.id = 'bun-dev-modal';
  Object.assign(backdrop.style, {
    position: 'fixed',
    inset: '0',
    background: 'rgba(43, 31, 39, 0.45)',
    backdropFilter: 'blur(4px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '16px',
    zIndex: '10000'
  });

  const card = document.createElement('div');
  Object.assign(card.style, {
    width: '100%',
    maxWidth: '320px',
    background: '#fff',
    borderRadius: '20px',
    padding: '18px',
    boxShadow: '0 16px 40px rgba(0,0,0,0.2)',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    color: '#47313d',
    fontFamily: 'inherit'
  });

  card.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <strong style="font-size:15px;">🔐 Developer Access</strong>
      <button type="button" id="dev-modal-close" aria-label="Close" style="border:none;background:transparent;cursor:pointer;color:#8b6e7d;display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M2.5 2.5l9 9M11.5 2.5l-9 9"/></svg></button>
    </div>
    <p style="margin:0;font-size:12px;color:#8b6e7d;">Enter your 16-digit dev key to unlock testing tools for this session.</p>
    <input id="dev-key-input" type="password" inputmode="numeric" autocomplete="off" placeholder="16-digit key"
      style="padding:10px 12px;border:1.5px solid #f1dae4;border-radius:12px;font-size:14px;outline:none;" />
    <div id="dev-key-err" style="font-size:12px;color:#c93b6b;min-height:16px;"></div>
    <button type="button" id="dev-key-submit"
      style="border:none;border-radius:12px;padding:10px;background:#e879a9;color:#fff;font-weight:700;font-size:13px;cursor:pointer;">
      Unlock Dev Bar
    </button>
  `;

  backdrop.appendChild(card);
  document.body.appendChild(backdrop);

  const input = card.querySelector('#dev-key-input');
  const err = card.querySelector('#dev-key-err');
  const submit = card.querySelector('#dev-key-submit');
  const close = card.querySelector('#dev-modal-close');

  const tryUnlock = async () => {
    const ok = await verifyDevKey(input.value);
    if (ok) {
      try { sessionStorage.setItem(SESSION_FLAG, '1'); } catch {}
      backdrop.remove();
      mountDevTools(hooks);
    } else {
      err.textContent = 'Incorrect key.';
      input.value = '';
      input.focus();
    }
  };

  submit.addEventListener('click', tryUnlock);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') tryUnlock();
  });
  close.addEventListener('click', () => backdrop.remove());
  input.focus();
}

export async function initDevMode(devParam, hooks) {
  let alreadyUnlocked = false;
  try {
    alreadyUnlocked = sessionStorage.getItem(SESSION_FLAG) === '1';
  } catch {
    alreadyUnlocked = false;
  }

  if (alreadyUnlocked) {
    stripDevParamFromUrl();
    mountDevTools(hooks);
    return;
  }

  if (!devParam) return;

  if (devParam === '1') {
    stripDevParamFromUrl();
    showPassphraseModal(hooks);
    return;
  }

  // Bookmarkable ?dev=<16-digit-key>
  stripDevParamFromUrl();
  const ok = await verifyDevKey(devParam);
  if (ok) {
    try { sessionStorage.setItem(SESSION_FLAG, '1'); } catch {}
    mountDevTools(hooks);
  }
}
