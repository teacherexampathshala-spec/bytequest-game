window.BQ = (() => {
  // World 1 Roadmap (Levels auto-unlock on the map as you plug in level3.js, level4.js, etc.)
  const levels = [
    { id: 'l1', num: '01', title: 'Core Hardware', mapDesc: 'Install Motherboard, CPU, RGB RAM, NVMe SSD & PSU inside the rig.', playable: false },
    { id: 'l2', num: '02', title: 'Rear I/O Ports', mapDesc: 'Wire the 4K Monitor, Keyboard, LAN Ethernet, Headset & AC Power.', playable: false },
    { id: 'l3', num: '03', title: 'I/O Speed Sorter', mapDesc: 'Arcade mode: Sort falling Input vs. Output devices before time runs out.', playable: false },
    { id: 'l4', num: '04', title: 'Gaming Upgrade', mapDesc: 'Install a Dual-Fan RTX GPU, Liquid Cooler & Thermal Paste.', playable: false },
    { id: 'l5', num: '05', title: 'PC Doctor', mapDesc: 'Diagnose BIOS beep codes and swap out 2 faulty components.', playable: false },
    { id: 'l6', num: '06', title: 'BOSS: Streamer PC', mapDesc: 'Build a balanced streaming rig under a strict budget cap.', playable: false }
  ];

  let levelStars = {};
  let currentLevelIdx = 0;
  let score = 0;
  let streak = 0;
  let mistakes = 0;
  let installedCount = 0;
  let selectedPartId = null;
  let soundOn = true;
  let activeCleanup = null;

  function registerLevel(config) {
    const idx = config.slot;
    levels[idx] = { ...levels[idx], ...config, playable: true };
  }

  function getTotalStars() {
    return Object.values(levelStars).reduce((a, b) => a + b, 0);
  }

  function getMaxStars() {
    return levels.filter(l => l.playable).length * 3;
  }

  function loadSave() {
    try {
      const raw = localStorage.getItem('bytequest_w1_stars');
      if (raw) levelStars = JSON.parse(raw) || {};
      const savedTheme = localStorage.getItem('bytequest_theme') || 'cyber';
      applyThemeButtons();
      if (canUseTheme(savedTheme)) setTheme(savedTheme);
    } catch (e) {}
  }

  function persistStars(levelId, stars) {
    if (stars > (levelStars[levelId] || 0)) {
      levelStars[levelId] = stars;
    }
    try {
      localStorage.setItem('bytequest_w1_stars', JSON.stringify(levelStars));
    } catch (e) {}
    applyThemeButtons();
  }

  function canUseTheme(id) {
    const total = getTotalStars();
    if (id === 'cyber') return true;
    if (id === 'synth') return total >= 1;
    if (id === 'matrix') return total >= 3;
    return false;
  }

  function applyThemeButtons() {
    document.querySelectorAll('.theme-btn').forEach(btn => {
      const id = btn.dataset.themeId;
      const unlocked = canUseTheme(id);
      btn.classList.toggle('locked', !unlocked);
      if (id === 'synth') btn.textContent = unlocked ? 'Synth' : '🔒 Synth (1★)';
      if (id === 'matrix') btn.textContent = unlocked ? 'Matrix' : '🔒 Matrix (3★)';
    });
  }

  function selectTheme(id) {
    if (!canUseTheme(id)) {
      playSfx('error');
      vibrate([30]);
      alert(id === 'synth' ? 'Earn 1 Total Star to unlock Synth Pink!' : 'Earn 3 Total Stars to unlock Matrix Lime!');
      return;
    }
    setTheme(id);
    playSfx('select');
    try { localStorage.setItem('bytequest_theme', id); } catch (e) {}
  }

  function setTheme(id) {
    document.body.setAttribute('data-theme', id);
    document.querySelectorAll('.theme-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.themeId === id);
    });
  }

  function toggleSound() {
    soundOn = !soundOn;
    document.querySelectorAll('.sound-toggle-btn').forEach(btn => {
      btn.textContent = soundOn ? '🔊' : '🔇';
    });
  }

  function vibrate(pattern) {
    if (navigator.vibrate) {
      try { navigator.vibrate(pattern); } catch (e) {}
    }
  }

  function playSfx(type) {
    if (!soundOn) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      const t = ctx.currentTime;

      if (type === 'select') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(660, t);
        gain.gain.setValueAtTime(0.08, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
        osc.start(t); osc.stop(t + 0.08);
      } else if (type === 'snap') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(480, t);
        osc.frequency.exponentialRampToValueAtTime(960, t + 0.14);
        gain.gain.setValueAtTime(0.14, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
        osc.start(t); osc.stop(t + 0.16);
      } else if (type === 'error') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(160, t);
        osc.frequency.linearRampToValueAtTime(110, t + 0.18);
        gain.gain.setValueAtTime(0.1, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
        osc.start(t); osc.stop(t + 0.2);
      } else if (type === 'boot') {
        osc.type = 'triangle';
        [392, 523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          osc.frequency.setValueAtTime(freq, t + i * 0.09);
        });
        gain.gain.setValueAtTime(0.16, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.65);
        osc.start(t); osc.stop(t + 0.65);
      }
    } catch (e) {}
  }

  function showToast(msg, mode = 'normal') {
    const box = document.getElementById('ai-toast');
    box.className = 'ai-toast';
    void box.offsetWidth;
    if (mode === 'error') box.classList.add('error');
    if (mode === 'success') box.classList.add('success');
    document.getElementById('ai-text').textContent = msg;
  }

  function shuffle(arr) {
    return [...arr].sort(() => Math.random() - 0.5);
  }

  function cleanupActive() {
    if (typeof activeCleanup === 'function') {
      activeCleanup();
      activeCleanup = null;
    }
  }

  function openMenu() {
    cleanupActive();
    document.getElementById('win-modal').classList.remove('open');
    document.getElementById('view-game').classList.add('hidden');
    document.getElementById('view-menu').classList.remove('hidden');
    renderMap();
  }

  function renderMap() {
    document.getElementById('total-stars-val').textContent = getTotalStars();
    document.getElementById('max-stars-val').textContent = getMaxStars();
    applyThemeButtons();

    const grid = document.getElementById('map-grid');
    grid.innerHTML = '';

    levels.forEach((lvl, idx) => {
      const card = document.createElement('div');
      card.className = `level-card ${lvl.playable ? 'playable' : 'coming-soon'}`;

      const earned = levelStars[lvl.id] || 0;
      let starsHtml = '';
      if (lvl.playable) {
        for (let i = 1; i <= 3; i++) {
          starsHtml += `<span class="${i <= earned ? 'lit' : ''}">★</span>`;
        }
      } else {
        starsHtml = '<span>🔒</span>';
      }

      card.innerHTML = `
        <div>
          <div class="lc-top" style="margin-bottom: 8px;">
            <span class="lc-num">LVL ${lvl.num}</span>
            <div class="lc-stars">${starsHtml}</div>
          </div>
          <div class="lc-body">
            <h3>${lvl.title}</h3>
            <p>${lvl.mapDesc}</p>
          </div>
        </div>
        <div class="lc-cta">${lvl.playable ? (earned > 0 ? 'PLAY AGAIN' : 'PLAY NOW') : 'NEXT UPDATE'}</div>
      `;

      if (lvl.playable) {
        card.addEventListener('click', () => {
          playSfx('select');
          startLevel(idx);
        });
      }
      grid.appendChild(card);
    });
  }

  function restartLevel() {
    startLevel(currentLevelIdx);
  }

  function startLevel(idx) {
    cleanupActive();
    currentLevelIdx = idx;
    const lvl = levels[idx];

    score = 0;
    streak = 0;
    mistakes = 0;
    installedCount = 0;
    selectedPartId = null;

    document.getElementById('view-menu').classList.add('hidden');
    document.getElementById('view-game').classList.remove('hidden');
    document.getElementById('win-modal').classList.remove('open');

    document.getElementById('hud-lvl-pill').textContent = `LVL ${lvl.num}`;
    document.getElementById('hud-lvl-title').textContent = lvl.title;
    document.getElementById('hud-lvl-sub').textContent = lvl.subtitle || '';
    document.getElementById('score-val').textContent = '0';
    document.getElementById('streak-val').textContent = '0';

    const assemblyStage = document.getElementById('assembly-stage');
    const customStage = document.getElementById('custom-stage');

    // Support custom mini-game levels (like Level 3 Arcade Sorter)
    if (lvl.type === 'custom' && typeof lvl.mount === 'function') {
      assemblyStage.classList.add('hidden');
      customStage.classList.remove('hidden');
      customStage.innerHTML = '';
      showToast(lvl.introToast || 'Ready!');

      activeCleanup = lvl.mount(customStage, {
        addScore(pts) {
          streak += 1;
          score += pts + (streak - 1) * 15;
          document.getElementById('score-val').textContent = score;
          document.getElementById('streak-val').textContent = streak;
        },
        addMistake(penalty = 25) {
          mistakes += 1;
          streak = 0;
          score = Math.max(0, score - penalty);
          document.getElementById('score-val').textContent = score;
          document.getElementById('streak-val').textContent = streak;
        },
        toast: showToast,
        sfx: playSfx,
        vibrate,
        finish(totalItems, headline, biosLines) {
          finishLevel({ score, mistakes, totalItems, headline, biosLines, delayMs: 400 });
        }
      });
      return;
    }

    // Standard Hardware Assembly Engine
    customStage.classList.add('hidden');
    assemblyStage.classList.remove('hidden');

    document.getElementById('cabinet-label').textContent = lvl.cabinetLabel;
    document.getElementById('dock-title').textContent = lvl.dockTitle;
    document.getElementById('dock-count').textContent = `0 / ${lvl.parts.length} Installed`;

    const cabinet = document.getElementById('cabinet-panel');
    cabinet.classList.remove('powered-on');
    cabinet.classList.toggle('mode-rear-io', !!lvl.rearMode);
    document.getElementById('power-label').textContent = 'STANDBY';

    const bootBtn = document.getElementById('btn-boot');
    bootBtn.classList.remove('ready');
    bootBtn.textContent = `Connect All ${lvl.parts.length} Items to Test`;

    showToast(lvl.introToast);

    const slotsGrid = document.getElementById('slots-grid');
    slotsGrid.innerHTML = '';
    lvl.parts.forEach(part => {
      const slot = document.createElement('div');
      slot.className = `slot ${part.wide ? 'wide' : ''}`;
      slot.id = `slot-${part.id}`;
      slot.innerHTML = `
        <div>
          <div class="slot-placeholder">+ ${part.slotTitle}</div>
          <div class="slot-sub">${part.slotHint}</div>
        </div>
      `;

      slot.addEventListener('dragover', e => e.preventDefault());
      slot.addEventListener('drop', e => {
        e.preventDefault();
        const dragged = e.dataTransfer.getData('text/plain') || selectedPartId;
        attemptInstall(dragged, part.id);
      });
      slot.addEventListener('click', () => {
        if (slot.classList.contains('filled')) return;
        if (!selectedPartId) {
          showToast('First tap an item from the tray below!');
          return;
        }
        attemptInstall(selectedPartId, part.id);
      });

      slotsGrid.appendChild(slot);
    });

    const partsGrid = document.getElementById('parts-grid');
    partsGrid.innerHTML = '';
    shuffle(lvl.parts).forEach(part => {
      const card = document.createElement('div');
      card.className = 'part-card';
      card.id = `part-${part.id}`;
      card.draggable = true;
      card.innerHTML = `
        <div class="part-svg-wrap">${BQ_ART[part.artKey || part.id]}</div>
        <div class="part-meta">
          <h3>${part.name}</h3>
          <span>${part.tag}</span>
        </div>
      `;

      card.addEventListener('dragstart', e => {
        e.dataTransfer.setData('text/plain', part.id);
        selectPart(part.id);
      });
      card.addEventListener('click', () => selectPart(part.id));

      partsGrid.appendChild(card);
    });
  }

  function selectPart(partId) {
    const card = document.getElementById(`part-${partId}`);
    if (!card || card.classList.contains('installed')) return;

    document.querySelectorAll('.part-card').forEach(el => el.classList.remove('selected'));
    card.classList.add('selected');
    selectedPartId = partId;

    document.querySelectorAll('.slot:not(.filled)').forEach(s => s.classList.add('highlight-target'));

    const part = levels[currentLevelIdx].parts.find(p => p.id === partId);
    playSfx('select');
    vibrate([15]);
    showToast(`${part.name} selected — tap its matching port/bay above!`);
  }

  function attemptInstall(partId, slotId) {
    const slot = document.getElementById(`slot-${slotId}`);
    if (!partId || !slot || slot.classList.contains('filled')) return;

    const lvl = levels[currentLevelIdx];
    const part = lvl.parts.find(p => p.id === partId);

    if (partId === slotId) {
      streak += 1;
      score += 100 + (streak - 1) * 25;
      installedCount += 1;
      selectedPartId = null;

      playSfx('snap');
      vibrate([20, 30, 20]);

      document.getElementById('score-val').textContent = score;
      document.getElementById('streak-val').textContent = streak;
      document.getElementById('dock-count').textContent = `${installedCount} / ${lvl.parts.length} Installed`;

      const card = document.getElementById(`part-${partId}`);
      card.classList.remove('selected');
      card.classList.add('installed');

      document.querySelectorAll('.slot').forEach(s => s.classList.remove('highlight-target'));

      slot.classList.add('filled');
      slot.innerHTML = `
        <div class="slot-svg">${BQ_ART[part.artKey || part.id]}</div>
        <div>
          <div class="slot-installed-title">${part.name}</div>
          <div class="slot-ok">● LINKED</div>
        </div>
      `;

      showToast(part.winLine, 'success');

      if (installedCount === lvl.parts.length) {
        const bootBtn = document.getElementById('btn-boot');
        bootBtn.classList.add('ready');
        bootBtn.textContent = lvl.bootBtnReady;
        showToast('All connections locked! Tap the glowing button to power on!', 'success');
      }
    } else {
      mistakes += 1;
      streak = 0;
      score = Math.max(0, score - 25);

      playSfx('error');
      vibrate([60, 40, 60]);

      document.getElementById('score-val').textContent = score;
      document.getElementById('streak-val').textContent = streak;
      showToast(part.errLine, 'error');
    }
  }

  function powerOnRig() {
    const lvl = levels[currentLevelIdx];
    if (installedCount < lvl.parts.length) return;

    const cabinet = document.getElementById('cabinet-panel');
    cabinet.classList.add('powered-on');
    document.getElementById('power-label').textContent = 'ONLINE';
    playSfx('boot');
    vibrate([40, 30, 80]);

    finishLevel({
      score,
      mistakes,
      totalItems: lvl.parts.length,
      headline: lvl.winHeadline,
      biosLines: lvl.biosLines,
      delayMs: 950
    });
  }

  function finishLevel({ score: finalScore, mistakes: errs, totalItems, headline, biosLines, delayMs = 700 }) {
    const lvl = levels[currentLevelIdx];
    const stars = errs === 0 ? 3 : errs <= 2 ? 2 : 1;
    const accuracy = Math.max(0, Math.round((totalItems / (totalItems + errs)) * 100));
    const rank = stars === 3 ? 'SILICON ARCHITECT' : stars === 2 ? 'RIG TECHNICIAN' : 'JUNIOR BUILDER';

    const prevTotal = getTotalStars();
    persistStars(lvl.id, stars);
    const newTotal = getTotalStars();

    setTimeout(() => {
      ['s1', 's2', 's3'].forEach((id, idx) => {
        document.getElementById(id).classList.toggle('earned', idx < stars);
      });
      document.getElementById('rank-tag').textContent = rank;
      document.getElementById('modal-headline').textContent = headline || 'STAGE COMPLETE!';
      document.getElementById('bios-terminal').innerHTML = (biosLines || []).join('<br>');
      document.getElementById('m-score').textContent = finalScore;
      document.getElementById('m-acc').textContent = `${accuracy}%`;
      document.getElementById('m-mistakes').textContent = errs;

      const unlockBox = document.getElementById('unlock-notice');
      if (prevTotal < 3 && newTotal >= 3) {
        unlockBox.style.display = 'block';
        unlockBox.textContent = '🎨 UNLOCKED: Matrix Lime RGB Theme on the World Map!';
      } else if (prevTotal < 1 && newTotal >= 1) {
        unlockBox.style.display = 'block';
        unlockBox.textContent = '🎨 UNLOCKED: Synth Pink RGB Theme on the World Map!';
      } else {
        unlockBox.style.display = 'none';
      }

      const hasNext = levels[currentLevelIdx + 1] && levels[currentLevelIdx + 1].playable;
      document.getElementById('btn-modal-primary').textContent = hasNext ? 'NEXT LEVEL →' : 'WORLD 1 MAP';

      document.getElementById('win-modal').classList.add('open');
    }, delayMs);
  }

  function handleModalNext() {
    const nextIdx = currentLevelIdx + 1;
    if (levels[nextIdx] && levels[nextIdx].playable) {
      startLevel(nextIdx);
    } else {
      openMenu();
    }
  }

  function boot() {
    loadSave();
    renderMap();
  }

  return {
    registerLevel,
    boot,
    openMenu,
    restartLevel,
    toggleSound,
    selectTheme,
    powerOnRig,
    handleModalNext
  };
})();
