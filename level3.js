BQ.registerLevel({
  slot: 2,
  id: 'l3',
  num: '03',
  title: 'I/O Speed Sorter',
  subtitle: 'Input vs. Output Arcade',
  mapDesc: 'Sort 12 falling PC devices into Input or Output before they hit the laser line.',
  type: 'custom',
  introToast: 'Data TO the PC = INPUT. Data FROM the PC = OUTPUT. Tap Start when ready!',

  mount(container, api) {
    // Inject Level 3 scoped styles once (inherits active RGB theme variables)
    if (!document.getElementById('bq-l3-style')) {
      const style = document.createElement('style');
      style.id = 'bq-l3-style';
      style.textContent = `
        .l3-shell {
          background: var(--panel-bg);
          border: 1.5px solid var(--border-subtle);
          border-radius: 20px;
          padding: 12px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
        }
        .l3-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.74rem;
          font-weight: 800;
          color: var(--text-dim);
          letter-spacing: 0.04em;
        }
        .l3-meta strong { color: var(--accent); }
        .l3-timer-bar {
          width: 100%;
          height: 7px;
          background: #0f172a;
          border-radius: 999px;
          overflow: hidden;
          border: 1px solid var(--border-subtle);
        }
        .l3-timer-fill {
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, var(--accent), var(--accent-2));
          transition: background 0.2s;
        }
        .l3-timer-fill.urgent {
          background: var(--danger);
        }
        .l3-track {
          position: relative;
          height: 270px;
          background:
            radial-gradient(circle at 50% 0%, var(--accent-glow), transparent 55%),
            linear-gradient(180deg, #050811 0%, #0b1120 100%);
          border: 1.5px solid #1e293b;
          border-radius: 16px;
          overflow: hidden;
        }
        .l3-lane-labels {
          position: absolute;
          inset: 10px 10px auto 10px;
          display: flex;
          justify-content: space-between;
          font-size: 0.65rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          opacity: 0.42;
          pointer-events: none;
        }
        .l3-laser {
          position: absolute;
          left: 0; right: 0; bottom: 0;
          height: 4px;
          background: linear-gradient(90deg, transparent, var(--danger), transparent);
          box-shadow: 0 0 12px var(--danger);
        }
        .l3-card {
          position: absolute;
          top: 10px;
          left: 50%;
          width: 170px;
          transform: translate(-50%, 0);
          background: #111827;
          border: 2px solid var(--accent);
          border-radius: 16px;
          padding: 10px 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 5px;
          text-align: center;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.55), 0 0 16px var(--accent-glow);
          will-change: transform, opacity;
        }
        .l3-card.ok {
          border-color: var(--success);
          box-shadow: 0 0 24px rgba(16, 185, 129, 0.65);
        }
        .l3-card.bad {
          border-color: var(--danger);
          box-shadow: 0 0 24px rgba(244, 63, 94, 0.7);
        }
        .l3-card-svg {
          width: 48px;
          height: 48px;
          display: grid;
          place-items: center;
        }
        .l3-card-name {
          font-size: 0.88rem;
          font-weight: 900;
          color: #f8fafc;
        }
        .l3-card-tag {
          font-size: 0.64rem;
          color: var(--text-dim);
          font-weight: 600;
        }
        .l3-overlay {
          position: absolute;
          inset: 0;
          background: rgba(2, 6, 23, 0.84);
          backdrop-filter: blur(5px);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 18px;
          gap: 10px;
          z-index: 5;
        }
        .l3-overlay h3 {
          font-size: 1.15rem;
          font-weight: 900;
          color: #f8fafc;
        }
        .l3-overlay p {
          font-size: 0.78rem;
          color: var(--text-dim);
          max-width: 280px;
          line-height: 1.4;
        }
        .l3-start-btn {
          background: linear-gradient(90deg, var(--accent), var(--accent-2));
          color: #020617;
          border: none;
          border-radius: 12px;
          padding: 12px 26px;
          font-size: 0.88rem;
          font-weight: 900;
          letter-spacing: 0.05em;
          cursor: pointer;
          box-shadow: 0 0 20px var(--accent-glow);
          touch-action: manipulation;
        }
        .l3-start-btn:active { transform: scale(0.95); }
        .l3-controls {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }
        .l3-btn {
          min-height: 62px;
          border-radius: 15px;
          border: 2px solid var(--border-subtle);
          background: #0f172a;
          color: #f8fafc;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 2px;
          touch-action: manipulation;
          transition: transform 0.1s, border-color 0.15s, background 0.15s;
        }
        .l3-btn strong { font-size: 0.96rem; font-weight: 900; letter-spacing: 0.05em; }
        .l3-btn span { font-size: 0.66rem; color: var(--text-dim); font-weight: 700; }
        .l3-btn.in { border-color: rgba(0, 240, 255, 0.55); }
        .l3-btn.in strong { color: #38bdf8; }
        .l3-btn.out { border-color: rgba(168, 85, 247, 0.55); }
        .l3-btn.out strong { color: #c084fc; }
        .l3-btn:active { transform: scale(0.94); background: rgba(30, 41, 59, 0.95); }
        .l3-hint {
          text-align: center;
          font-size: 0.66rem;
          color: var(--text-dim);
        }
      `;
      document.head.appendChild(style);
    }

    // Inline SVG Icons for I/O Devices
    const ICONS = {
      keyboard: (window.BQ_ART && BQ_ART.keyboard) || '',
      monitor: (window.BQ_ART && BQ_ART.monitor) || '',
      mouse: `<svg viewBox="0 0 64 64" width="100%" height="100%"><rect x="18" y="8" width="28" height="48" rx="14" fill="#1e293b" stroke="#00f0ff" stroke-width="2.4"/><line x1="32" y1="8" x2="32" y2="26" stroke="#38bdf8" stroke-width="2"/><rect x="29" y="16" width="6" height="10" rx="3" fill="#7c3aed"/></svg>`,
      webcam: `<svg viewBox="0 0 64 64" width="100%" height="100%"><circle cx="32" cy="26" r="16" fill="#0f172a" stroke="#38bdf8" stroke-width="2.4"/><circle cx="32" cy="26" r="9" fill="#1e293b" stroke="#00f0ff" stroke-width="2"/><circle cx="32" cy="26" r="3.5" fill="#00f0ff"/><circle cx="42" cy="18" r="2" fill="#22c55e"/><path d="M22 44 H42 L48 54 H16 Z" fill="#334155"/></svg>`,
      mic: `<svg viewBox="0 0 64 64" width="100%" height="100%"><rect x="23" y="8" width="18" height="28" rx="9" fill="#1e293b" stroke="#00f0ff" stroke-width="2.2"/><line x1="26" y1="17" x2="38" y2="17" stroke="#7c3aed" stroke-width="2"/><line x1="26" y1="23" x2="38" y2="23" stroke="#7c3aed" stroke-width="2"/><path d="M16 28 C16 42, 48 42, 48 28" stroke="#94a3b8" stroke-width="3" fill="none"/><line x1="32" y1="40" x2="32" y2="52" stroke="#94a3b8" stroke-width="3"/><line x1="22" y1="52" x2="42" y2="52" stroke="#00f0ff" stroke-width="3" stroke-linecap="round"/></svg>`,
      scanner: `<svg viewBox="0 0 64 64" width="100%" height="100%"><rect x="8" y="24" width="48" height="24" rx="5" fill="#1e293b" stroke="#38bdf8" stroke-width="2.2"/><rect x="14" y="30" width="36" height="5" rx="2" fill="#0f172a"/><line x1="16" y1="32.5" x2="48" y2="32.5" stroke="#00f0ff" stroke-width="2"/><path d="M14 24 L24 12 H48 L44 24" fill="#0f172a" stroke="#64748b" stroke-width="2"/></svg>`,
      gamepad: `<svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M14 22 H50 C56 22, 58 42, 52 46 C48 49, 43 44, 40 39 H24 C21 44, 16 49, 12 46 C6 42, 8 22, 14 22 Z" fill="#1e293b" stroke="#00f0ff" stroke-width="2.2"/><path d="M19 29 V37 M15 33 H23" stroke="#f8fafc" stroke-width="2.5" stroke-linecap="round"/><circle cx="43" cy="30" r="2.5" fill="#ff2a85"/><circle cx="48" cy="34" r="2.5" fill="#22c55e"/></svg>`,
      printer: `<svg viewBox="0 0 64 64" width="100%" height="100%"><rect x="18" y="8" width="28" height="14" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.8"/><rect x="8" y="22" width="48" height="22" rx="5" fill="#1e293b" stroke="#a855f7" stroke-width="2.2"/><rect x="18" y="36" width="28" height="18" rx="2" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.8"/><line x1="23" y1="42" x2="41" y2="42" stroke="#334155" stroke-width="2"/><line x1="23" y1="48" x2="36" y2="48" stroke="#334155" stroke-width="2"/><circle cx="48" cy="28" r="2.2" fill="#22c55e"/></svg>`,
      speaker: `<svg viewBox="0 0 64 64" width="100%" height="100%"><rect x="14" y="8" width="36" height="48" rx="6" fill="#1e293b" stroke="#a855f7" stroke-width="2.2"/><circle cx="32" cy="22" r="5" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/><circle cx="32" cy="41" r="10" fill="#0f172a" stroke="#c084fc" stroke-width="2.2"/><circle cx="32" cy="41" r="3.5" fill="#ff2a85"/></svg>`,
      projector: `<svg viewBox="0 0 64 64" width="100%" height="100%"><rect x="8" y="22" width="42" height="22" rx="5" fill="#1e293b" stroke="#a855f7" stroke-width="2.2"/><circle cx="38" cy="33" r="7" fill="#0f172a" stroke="#00f0ff" stroke-width="2"/><polygon points="46,27 60,18 60,48 46,39" fill="rgba(0,240,255,0.28)"/><rect x="14" y="30" width="10" height="6" rx="1" fill="#334155"/></svg>`,
      plotter: `<svg viewBox="0 0 64 64" width="100%" height="100%"><rect x="8" y="14" width="48" height="20" rx="4" fill="#1e293b" stroke="#c084fc" stroke-width="2.2"/><rect x="14" y="28" width="36" height="24" rx="2" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/><path d="M20 44 L28 36 L34 42 L44 33" stroke="#7c3aed" stroke-width="2.2" fill="none"/><rect x="26" y="18" width="8" height="10" rx="1.5" fill="#ff2a85"/></svg>`,
      headphones: `<svg viewBox="0 0 64 64" width="100%" height="100%"><path d="M14 36 C14 14, 50 14, 50 36" stroke="#c084fc" stroke-width="4.5" fill="none" stroke-linecap="round"/><rect x="9" y="32" width="11" height="20" rx="5" fill="#1e293b" stroke="#a855f7" stroke-width="2"/><rect x="44" y="32" width="11" height="20" rx="5" fill="#1e293b" stroke="#a855f7" stroke-width="2"/></svg>`
    };

    // Balanced 12-device deck (6 Input + 6 Output — zero ambiguity)
    const DEVICES = [
      { id: 'keyboard', name: 'RGB Keyboard', type: 'input', tag: 'Sends keystrokes', short: 'sends typing into the PC.', fact: 'Keypresses travel into the CPU!' },
      { id: 'mouse', name: 'Gaming Mouse', type: 'input', tag: 'Clicks & motion', short: 'sends cursor clicks into the PC.', fact: 'Tracks motion straight to the OS!' },
      { id: 'webcam', name: 'HD Webcam', type: 'input', tag: 'Video capture', short: 'sends live video into the PC.', fact: 'Streams video frames inward!' },
      { id: 'mic', name: 'Studio Mic', type: 'input', tag: 'Voice capture', short: 'records your voice into the PC.', fact: 'Turns sound waves into PC data!' },
      { id: 'scanner', name: 'Flatbed Scanner', type: 'input', tag: 'Digitizes paper', short: 'turns paper pages into PC files.', fact: 'Converts physical sheets to pixels!' },
      { id: 'gamepad', name: 'Game Controller', type: 'input', tag: 'Stick & buttons', short: 'sends player commands to the PC.', fact: 'Feeds game controls into memory!' },

      { id: 'monitor', name: '4K Monitor', type: 'output', tag: 'Visual screen', short: 'shows video from the PC.', fact: 'Displays rendered GPU frames!' },
      { id: 'printer', name: 'Laser Printer', type: 'output', tag: 'Prints on paper', short: 'puts PC files onto paper.', fact: 'Turns digital docs into hard copies!' },
      { id: 'speaker', name: 'RGB Speakers', type: 'output', tag: 'Sound projection', short: 'plays audio out from the PC.', fact: 'Converts digital sound to waves!' },
      { id: 'projector', name: 'Projector', type: 'output', tag: 'Big-screen beam', short: 'beams display out from the PC.', fact: 'Throws visuals onto a wall!' },
      { id: 'plotter', name: 'Vector Plotter', type: 'output', tag: 'Draws blueprints', short: 'draws precision plans from the PC.', fact: 'Prints sharp engineering charts!' },
      { id: 'headphones', name: 'Headphones', type: 'output', tag: 'Audio only (no mic)', short: 'delivers sound out from the PC.', fact: 'Pure audio output to your ears!' }
    ];

    const deck = [...DEVICES].sort(() => Math.random() - 0.5);

    container.innerHTML = `
      <div class="l3-shell">
        <div class="l3-meta">
          <span>Sorted: <strong id="l3-prog">0 / ${deck.length}</strong></span>
          <span>Speed: <strong id="l3-speed">1.0x</strong></span>
        </div>
        <div class="l3-timer-bar">
          <div class="l3-timer-fill" id="l3-timer-fill"></div>
        </div>
        <div class="l3-track" id="l3-track">
          <div class="l3-lane-labels">
            <span>← INPUT</span>
            <span>OUTPUT →</span>
          </div>
          <div class="l3-laser"></div>
          <div class="l3-overlay" id="l3-overlay">
            <h3>I/O Speed Sorter</h3>
            <p>Sort 12 devices before they hit the red laser. Speed ramps up every drop!</p>
            <button class="l3-start-btn" id="l3-start-btn">▶ START SORTING</button>
          </div>
        </div>
        <div class="l3-controls">
          <button class="l3-btn in" id="l3-btn-in">
            <strong>← INPUT</strong>
            <span>DATA TO PC</span>
          </button>
          <button class="l3-btn out" id="l3-btn-out">
            <strong>OUTPUT →</strong>
            <span>DATA FROM PC</span>
          </button>
        </div>
        <div class="l3-hint">Tap buttons on phone • Use ← / → arrow keys on desktop</div>
      </div>
    `;

    const track = container.querySelector('#l3-track');
    const progEl = container.querySelector('#l3-prog');
    const speedEl = container.querySelector('#l3-speed');
    const timerFill = container.querySelector('#l3-timer-fill');
    const overlay = container.querySelector('#l3-overlay');
    const startBtn = container.querySelector('#l3-start-btn');
    const btnIn = container.querySelector('#l3-btn-in');
    const btnOut = container.querySelector('#l3-btn-out');

    let destroyed = false;
    let started = false;
    let locked = true;
    let idx = 0;
    let rightCount = 0;
    let currentCard = null;
    let currentItem = null;
    let currentY = 0;
    let fallDuration = 4800;
    let cardStart = 0;
    let rafId = null;
    let nextTimer = null;

    function spawnNext() {
      if (destroyed) return;

      if (idx >= deck.length) {
        api.sfx('boot');
        api.vibrate([40, 30, 80]);
        api.finish(deck.length, 'SORTER CLEARED!', [
          `> DEVICES SCANNED... ${deck.length} / ${deck.length}`,
          `> CORRECTLY SORTED... ${rightCount} / ${deck.length}`,
          '> I/O BUS TRAFFIC... BALANCED [OK]',
          '> NEXT UP: LEVEL 4 GAMING RIG UPGRADE'
        ]);
        return;
      }

      currentItem = deck[idx];
      fallDuration = Math.max(2500, 4800 - idx * 200);
      const speedMult = (4800 / fallDuration).toFixed(1);
      speedEl.textContent = `${speedMult}x`;

      const card = document.createElement('div');
      card.className = 'l3-card';
      card.innerHTML = `
        <div class="l3-card-svg">${ICONS[currentItem.id]}</div>
        <div class="l3-card-name">${currentItem.name}</div>
        <div class="l3-card-tag">${currentItem.tag}</div>
      `;
      track.appendChild(card);
      currentCard = card;
      currentY = 0;
      locked = false;
      timerFill.classList.remove('urgent');
      timerFill.style.width = '100%';
      cardStart = performance.now();

      const tick = (now) => {
        if (destroyed || locked || !currentCard) return;
        const progress = Math.min(1, (now - cardStart) / fallDuration);
        const maxY = Math.max(120, track.clientHeight - currentCard.offsetHeight - 16);
        currentY = Math.round(progress * maxY);
        currentCard.style.transform = `translate(-50%, ${currentY}px)`;

        timerFill.style.width = `${Math.max(0, (1 - progress) * 100)}%`;
        timerFill.classList.toggle('urgent', progress > 0.7);

        if (progress >= 1) {
          resolveChoice(null);
        } else {
          rafId = requestAnimationFrame(tick);
        }
      };

      rafId = requestAnimationFrame(tick);
    }

    function resolveChoice(choice) {
      if (destroyed || !started || locked || !currentItem || !currentCard) return;
      locked = true;
      cancelAnimationFrame(rafId);

      const cardToRemove = currentCard;
      const item = currentItem;
      const correct = choice === item.type;

      if (correct) {
        rightCount += 1;
        api.addScore(80);
        api.sfx('snap');
        api.vibrate([18]);
        cardToRemove.classList.add('ok');
        api.toast(`✓ ${item.name} — ${item.fact}`, 'success');
      } else {
        api.addMistake(25);
        api.sfx('error');
        api.vibrate([55, 35, 55]);
        cardToRemove.classList.add('bad');
        const label = item.type.toUpperCase();
        const prefix = choice === null ? 'Too slow!' : 'Wrong lane!';
        api.toast(`${prefix} ${item.name} is ${label} — ${item.short}`, 'error');
      }

      const dir = choice === 'input' ? -160 : choice === 'output' ? 160 : 0;
      const rot = choice === 'input' ? -14 : choice === 'output' ? 14 : 0;
      cardToRemove.style.transition = 'transform 0.28s ease, opacity 0.28s ease';
      cardToRemove.style.transform = `translate(calc(-50% + ${dir}px), ${currentY}px) rotate(${rot}deg)`;
      cardToRemove.style.opacity = '0';

      idx += 1;
      progEl.textContent = `${idx} / ${deck.length}`;
      currentCard = null;
      currentItem = null;

      nextTimer = setTimeout(() => {
        if (cardToRemove.parentNode) cardToRemove.parentNode.removeChild(cardToRemove);
        spawnNext();
      }, 420);
    }

    function onKeyDown(e) {
      if (!started || locked) return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        resolveChoice('input');
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        resolveChoice('output');
      }
    }

    startBtn.addEventListener('click', () => {
      if (started) return;
      started = true;
      api.sfx('select');
      overlay.remove();
      spawnNext();
    });

    btnIn.addEventListener('click', () => resolveChoice('input'));
    btnOut.addEventListener('click', () => resolveChoice('output'));
    window.addEventListener('keydown', onKeyDown);

    // Cleanup hook called automatically by engine.js on Map / Restart
    return () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      clearTimeout(nextTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }
});
