/**
 * Isolated Development / Testing Module.
 * Loaded ONLY when ?dev=1 is present in the URL.
 * To remove completely for a public release, simply delete this file.
 */
export function mountDevTools(hooks) {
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
    ['🗑️ Reset Save', hooks.resetAll]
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
