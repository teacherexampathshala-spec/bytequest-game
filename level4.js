BQ.registerLevel({
  slot: 3,
  id: 'l4',
  num: '04',
  title: 'Gaming Upgrade',
  subtitle: 'Cooling, Airflow & Pro GPU',
  mapDesc: 'Stop thermal throttling! Build in the right order to hit 165 FPS.',
  type: 'custom',
  introToast: 'CPU is overheating at 94°C! Upgrade cooling & GPU in the right order.',

  mount(container, api) {
    // Inject Level 4 scoped styles once (inherits active Cyan/Synth/Matrix theme)
    if (!document.getElementById('bq-l4-style')) {
      const style = document.createElement('style');
      style.id = 'bq-l4-style';
      style.textContent = `
        .l4-shell {
          display: grid;
          grid-template-columns: 1.25fr 1fr;
          gap: 12px;
          align-items: stretch;
        }
        @media (max-width: 760px) {
          .l4-shell { grid-template-columns: 1fr; }
        }
        .l4-rig {
          background: linear-gradient(180deg, #0b1120 0%, #050912 100%);
          border: 2px solid #1e293b;
          border-radius: 20px;
          padding: 13px;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 10px;
          box-shadow: inset 0 0 28px rgba(0, 0, 0, 0.8), 0 10px 30px rgba(0, 0, 0, 0.45);
          transition: border-color 0.35s, box-shadow 0.35s;
        }
        .l4-rig.ready-glow, .l4-rig.benching {
          border-color: var(--accent);
          box-shadow: inset 0 0 26px var(--accent-glow), 0 0 26px var(--accent-glow);
        }
        .l4-rgb-bar {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: #1e293b;
        }
        .l4-rig.ready-glow .l4-rgb-bar, .l4-rig.benching .l4-rgb-bar {
          background: linear-gradient(90deg, #00f0ff, #7c3aed, #ff2a85, #22c55e, #00f0ff);
          background-size: 200% 100%;
          animation: rgbSlide 1.8s linear infinite;
        }
        .l4-gauges {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 7px;
          margin-top: 2px;
        }
        .l4-gauge {
          background: rgba(2, 6, 23, 0.82);
          border: 1px solid var(--border-subtle);
          border-radius: 12px;
          padding: 7px 6px;
          text-align: center;
        }
        .l4-gauge-lbl {
          font-size: 0.6rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: var(--text-dim);
          text-transform: uppercase;
        }
        .l4-gauge-val {
          font-size: 1rem;
          font-weight: 900;
          margin-top: 2px;
          font-variant-numeric: tabular-nums;
          transition: color 0.3s;
        }
        .l4-hot { color: var(--danger); }
        .l4-warm { color: var(--gold); }
        .l4-cool { color: var(--success); }
        .l4-accent { color: var(--accent); }
        .l4-slots {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 9px;
        }
        .l4-slot {
          background: rgba(15, 23, 42, 0.68);
          border: 1.5px dashed rgba(148, 163, 184, 0.34);
          border-radius: 14px;
          min-height: 78px;
          padding: 9px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          cursor: pointer;
          position: relative;
          transition: 0.2s ease;
        }
        .l4-slot.wide {
          grid-column: span 2;
          flex-direction: row;
          gap: 12px;
          min-height: 72px;
        }
        .l4-slot.target-on {
          border-color: var(--accent);
          background: rgba(0, 240, 255, 0.08);
        }
        .l4-slot.step-mid {
          border: 1.5px solid var(--gold);
          background: rgba(251, 191, 36, 0.08);
          animation: snapPop 0.28s ease;
        }
        .l4-slot.filled {
          border: 1.5px solid rgba(16, 185, 129, 0.7);
          background: linear-gradient(145deg, rgba(16, 185, 129, 0.12), rgba(15, 23, 42, 0.92));
          cursor: default;
          animation: snapPop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .l4-slot-svg { width: 46px; height: 46px; flex-shrink: 0; }
        .l4-slot-title { font-size: 0.75rem; font-weight: 800; color: #e2e8f0; }
        .l4-slot-sub { font-size: 0.63rem; color: var(--text-dim); margin-top: 2px; }
        .l4-slot.wide .l4-slot-text { text-align: left; }
        .l4-step-pill {
          display: inline-block;
          margin-top: 3px;
          font-size: 0.59rem;
          font-weight: 800;
          padding: 2px 7px;
          border-radius: 999px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          background: rgba(148, 163, 184, 0.16);
          color: #cbd5e1;
        }
        .l4-slot.step-mid .l4-step-pill { background: rgba(251, 191, 36, 0.2); color: var(--gold); }
        .l4-slot.filled .l4-step-pill { background: rgba(16, 185, 129, 0.2); color: var(--success); }
        .l4-bench-wrap {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .l4-prog-track {
          width: 100%;
          height: 6px;
          background: #0f172a;
          border-radius: 999px;
          overflow: hidden;
          border: 1px solid var(--border-subtle);
          display: none;
        }
        .l4-prog-track.show { display: block; }
        .l4-prog-fill {
          width: 0%;
          height: 100%;
          background: linear-gradient(90deg, var(--accent), var(--success));
          transition: width 0.12s linear;
        }
        .l4-bench-btn {
          width: 100%;
          padding: 13px;
          border-radius: 13px;
          border: 1px solid #334155;
          background: #1e293b;
          color: #64748b;
          font-size: 0.85rem;
          font-weight: 900;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          cursor: not-allowed;
          transition: 0.25s;
          touch-action: manipulation;
        }
        .l4-bench-btn.ready {
          background: linear-gradient(90deg, var(--accent), var(--accent-2));
          color: #020617;
          border-color: transparent;
          cursor: pointer;
          box-shadow: 0 0 22px var(--accent-glow);
          animation: pulseGlow 1.5s infinite;
        }
        .l4-dock {
          background: var(--panel-bg);
          border: 1px solid var(--border-subtle);
          border-radius: 20px;
          padding: 13px;
          display: flex;
          flex-direction: column;
          gap: 9px;
        }
        .l4-dock-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .l4-dock-head h2 {
          font-size: 0.8rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #cbd5e1;
        }
        .l4-dock-head span { font-size: 0.72rem; font-weight: 800; color: var(--accent); }
        .l4-tray {
          display: grid;
          grid-template-columns: 1fr;
          gap: 8px;
        }
        @media (max-width: 760px) {
          .l4-tray { grid-template-columns: repeat(2, 1fr); }
          .l4-card:last-child:nth-child(odd) { grid-column: span 2; }
        }
        .l4-card {
          background: var(--card-bg);
          border: 1.5px solid var(--border-subtle);
          border-radius: 13px;
          padding: 9px 10px;
          display: flex;
          align-items: center;
          gap: 9px;
          cursor: pointer;
          touch-action: manipulation;
          transition: transform 0.14s, border-color 0.2s, box-shadow 0.2s;
        }
        .l4-card.selected {
          border-color: var(--accent);
          background: rgba(0, 240, 255, 0.09);
          box-shadow: 0 0 0 2px var(--accent-glow);
          transform: translateY(-2px);
        }
        .l4-card.installed {
          opacity: 0.3;
          pointer-events: none;
          filter: grayscale(0.85);
        }
        .l4-card-icon {
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          background: rgba(2, 6, 23, 0.78);
          border-radius: 10px;
          padding: 4px;
          display: grid;
          place-items: center;
        }
        .l4-card-meta h3 { font-size: 0.79rem; font-weight: 800; color: var(--text-main); }
        .l4-card-meta span { font-size: 0.65rem; color: var(--text-dim); display: block; margin-top: 1px; }

        /* Upgrade SVG Animations */
        .l4-spin { animation: l4Spin 1.1s linear infinite; }
        .l4-rig.benching .l4-spin { animation: l4Spin 0.28s linear infinite; }
        .l4-flow {
          stroke-dasharray: 5 4;
          animation: l4Dash 0.8s linear infinite;
        }
        .l4-air {
          animation: l4Drift 1.1s ease-in-out infinite;
        }
        @keyframes l4Spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes l4Dash { to { stroke-dashoffset: -18; } }
        @keyframes l4Drift {
          0%, 100% { transform: translateX(-2px); opacity: 0.45; }
          50% { transform: translateX(3px); opacity: 1; }
        }
      `;
      document.head.appendChild(style);
    }

    // Custom Inline SVG Hardware Art (nested translate groups guarantee cross-browser spin)
    const ART = {
      paste: `
        <svg viewBox="0 0 64 64" width="100%" height="100%">
          <rect x="8" y="25" width="32" height="14" rx="4" transform="rotate(-35 24 32)" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
          <line x1="11" y1="45" x2="18" y2="38" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
          <polygon points="37,20 45,14 48,18 40,24" fill="#38bdf8"/>
          <circle cx="51" cy="14" r="3.2" fill="#cbd5e1"/>
          <circle cx="50" cy="44" r="7" fill="rgba(148,163,184,0.22)" stroke="#38bdf8" stroke-width="1.6"/>
          <circle cx="50" cy="44" r="3.5" fill="#e2e8f0"/>
        </svg>`,
      cpuPasted: `
        <svg viewBox="0 0 64 64" width="100%" height="100%">
          <rect x="12" y="12" width="40" height="40" rx="6" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
          <rect x="19" y="19" width="26" height="26" rx="4" fill="#334155" stroke="#94a3b8" stroke-width="1.5"/>
          <ellipse cx="32" cy="32" rx="8" ry="6.5" fill="#e2e8f0"/>
          <circle cx="30" cy="30" r="2.2" fill="#ffffff"/>
        </svg>`,
      cooler: `
        <svg viewBox="0 0 64 64" width="100%" height="100%">
          <rect x="6" y="10" width="26" height="16" rx="3" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
          <line x1="10" y1="14" x2="28" y2="14" stroke="#334155" stroke-width="2"/>
          <line x1="10" y1="18" x2="28" y2="18" stroke="#334155" stroke-width="2"/>
          <line x1="10" y1="22" x2="28" y2="22" stroke="#334155" stroke-width="2"/>
          <path class="l4-flow" d="M32 15 H46 Q52 15 52 22 V32" stroke="#00f0ff" stroke-width="2.6" fill="none"/>
          <path class="l4-flow" d="M26 26 V39 Q26 44 33 44 H37" stroke="#7c3aed" stroke-width="2.6" fill="none"/>
          <circle cx="43" cy="41" r="14" fill="#0f172a" stroke="#00f0ff" stroke-width="2.2"/>
          <circle cx="43" cy="41" r="8" fill="none" stroke="#a855f7" stroke-width="2"/>
          <circle cx="43" cy="41" r="3" fill="#00f0ff"/>
        </svg>`,
      gpu: `
        <svg viewBox="0 0 64 64" width="100%" height="100%">
          <rect x="5" y="18" width="54" height="27" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
          <line x1="10" y1="21" x2="54" y2="21" stroke="#a855f7" stroke-width="2.4" stroke-linecap="round"/>
          <rect x="14" y="45" width="32" height="5" rx="1" fill="#fbbf24"/>
          <circle cx="21" cy="33" r="9.5" fill="#020617" stroke="#334155" stroke-width="1.5"/>
          <g transform="translate(21,33)">
            <g class="l4-spin">
              <path d="M0 0 C0 -7 6 -8 6 -3 C6 0 2 0 0 0 Z" fill="#00f0ff"/>
              <path d="M0 0 C7 0 8 6 3 6 C0 6 0 2 0 0 Z" fill="#7c3aed"/>
              <path d="M0 0 C0 7 -6 8 -6 3 C-6 0 -2 0 0 0 Z" fill="#00f0ff"/>
              <path d="M0 0 C-7 0 -8 -6 -3 -6 C0 -6 0 -2 0 0 Z" fill="#7c3aed"/>
            </g>
            <circle cx="0" cy="0" r="2.2" fill="#f8fafc"/>
          </g>
          <circle cx="43" cy="33" r="9.5" fill="#020617" stroke="#334155" stroke-width="1.5"/>
          <g transform="translate(43,33)">
            <g class="l4-spin">
              <path d="M0 0 C0 -7 6 -8 6 -3 C6 0 2 0 0 0 Z" fill="#00f0ff"/>
              <path d="M0 0 C7 0 8 6 3 6 C0 6 0 2 0 0 Z" fill="#7c3aed"/>
              <path d="M0 0 C0 7 -6 8 -6 3 C-6 0 -2 0 0 0 Z" fill="#00f0ff"/>
              <path d="M0 0 C-7 0 -8 -6 -3 -6 C0 -6 0 -2 0 0 Z" fill="#7c3aed"/>
            </g>
            <circle cx="0" cy="0" r="2.2" fill="#f8fafc"/>
          </g>
        </svg>`,
      cable: `
        <svg viewBox="0 0 64 64" width="100%" height="100%">
          <rect x="14" y="10" width="36" height="22" rx="4" fill="#1e293b" stroke="#fbbf24" stroke-width="2.2"/>
          <g fill="#0f172a" stroke="#fbbf24" stroke-width="1">
            <rect x="19" y="14" width="5" height="6" rx="1"/><rect x="26" y="14" width="5" height="6" rx="1"/>
            <rect x="33" y="14" width="5" height="6" rx="1"/><rect x="40" y="14" width="5" height="6" rx="1"/>
            <rect x="19" y="22" width="5" height="6" rx="1"/><rect x="26" y="22" width="5" height="6" rx="1"/>
            <rect x="33" y="22" width="5" height="6" rx="1"/><rect x="40" y="22" width="5" height="6" rx="1"/>
          </g>
          <path d="M23 32 V55 M29 32 V55 M35 32 V55 M41 32 V55" stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M23 32 V55" stroke="#38bdf8" stroke-width="1" stroke-dasharray="3 3"/>
        </svg>`,
      fans: `
        <svg viewBox="0 0 64 64" width="100%" height="100%">
          <rect x="10" y="10" width="44" height="44" rx="9" fill="#0f172a" stroke="#22c55e" stroke-width="2"/>
          <circle cx="32" cy="32" r="16" fill="#020617" stroke="#334155" stroke-width="1.8"/>
          <g transform="translate(32,32)">
            <g class="l4-spin">
              <path d="M0 0 C0 -11 9 -13 10 -6 C11 -1 4 0 0 0 Z" fill="#22c55e"/>
              <path d="M0 0 C11 0 13 9 6 10 C1 11 0 4 0 0 Z" fill="#00f0ff"/>
              <path d="M0 0 C0 11 -9 13 -10 6 C-11 1 -4 0 0 0 Z" fill="#22c55e"/>
              <path d="M0 0 C-11 0 -13 -9 -6 -10 C-1 -11 0 -4 0 0 Z" fill="#00f0ff"/>
            </g>
            <circle cx="0" cy="0" r="3.5" fill="#f8fafc"/>
          </g>
          <path class="l4-air" d="M3 25 L8 25 M3 32 L9 32 M3 39 L8 39" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
        </svg>`
    };

    const PARTS = [
      {
        id: 'paste',
        name: 'Thermal Paste',
        tag: 'Step 1 • Heat Bridge',
        target: 'cpu-zone',
        requires: null,
        winMsg: 'Smooth spread! Paste fills microscopic gaps between CPU & cooler.',
        wrongMsg: 'Wrong bay! Thermal Paste goes straight onto the CPU Thermal Zone.'
      },
      {
        id: 'cooler',
        name: 'AIO Liquid Cooler',
        tag: 'Step 2 • 240mm Pump',
        target: 'cpu-zone',
        requires: 'paste',
        reqMsg: 'Air gap alert! Apply Thermal Paste on the CPU before mounting the AIO Cooler.',
        winMsg: 'Temp plunged -20°C! Coolant tubes pull heat straight out to the radiator.',
        wrongMsg: 'Not there! Mount the AIO Liquid Cooler on the CPU Thermal Zone.'
      },
      {
        id: 'gpu',
        name: 'Dual-Fan Pro GPU',
        tag: 'High-Speed Graphics',
        target: 'pcie-slot',
        requires: null,
        winMsg: 'Locked into PCIe x16! FPS spiked—now feed it steady 8-Pin PCIe power.',
        wrongMsg: 'Wrong slot! Graphics cards plug into the wide PCIe x16 Slot.'
      },
      {
        id: 'cable',
        name: '8-Pin PCIe Cable',
        tag: 'GPU Direct Power',
        target: 'power-slot',
        requires: 'gpu',
        reqMsg: 'No GPU detected! Install the Pro GPU into PCIe x16 before plugging power.',
        winMsg: 'Full boost unlocked! Dedicated PCIe power feeds the GPU safely at 165 FPS.',
        wrongMsg: 'Wrong port! Plug the 8-Pin Cable into the GPU Power Header.'
      },
      {
        id: 'fans',
        name: 'Airflow Fan Kit',
        tag: 'Cool Intake Push',
        target: 'fan-slot',
        requires: null,
        winMsg: 'Fresh air active! Intake fans flush hot air out to stop GPU heat buildup.',
        wrongMsg: 'Mount the Intake Fan Kit inside the Case Airflow Mount.'
      }
    ];

    const shuffledParts = [...PARTS].sort(() => Math.random() - 0.5);
    const installed = { paste: false, cooler: false, gpu: false, cable: false, fans: false };
    let selectedPartId = null;
    let doneCount = 0;
    let runningBench = false;
    let destroyed = false;
    let benchInterval = null;
    let finishTimer = null;

    container.innerHTML = `
      <div class="l4-shell">
        <section class="l4-rig" id="l4-rig">
          <div class="l4-rgb-bar"></div>

          <div class="l4-gauges">
            <div class="l4-gauge">
              <div class="l4-gauge-lbl">CPU Temp</div>
              <div class="l4-gauge-val l4-hot" id="l4-temp">94°C</div>
            </div>
            <div class="l4-gauge">
              <div class="l4-gauge-lbl">1440p FPS</div>
              <div class="l4-gauge-val l4-warm" id="l4-fps">42</div>
            </div>
            <div class="l4-gauge">
              <div class="l4-gauge-lbl">Thermal</div>
              <div class="l4-gauge-val l4-hot" id="l4-status">HOT!</div>
            </div>
          </div>

          <div class="l4-slots">
            <div class="l4-slot wide" id="l4-slot-cpu-zone">
              <div class="l4-slot-text">
                <div class="l4-slot-title">+ CPU Thermal Zone</div>
                <div class="l4-slot-sub">2-Step: Paste → Liquid Cooler</div>
                <span class="l4-step-pill">0 / 2 Done</span>
              </div>
            </div>

            <div class="l4-slot" id="l4-slot-fan-slot">
              <div class="l4-slot-title">+ Case Airflow</div>
              <div class="l4-slot-sub">Front cool intake</div>
            </div>

            <div class="l4-slot" id="l4-slot-power-slot">
              <div class="l4-slot-title">+ GPU Power</div>
              <div class="l4-slot-sub">Install GPU first</div>
            </div>

            <div class="l4-slot wide" id="l4-slot-pcie-slot">
              <div class="l4-slot-text">
                <div class="l4-slot-title">+ PCIe x16 Slot</div>
                <div class="l4-slot-sub">High-speed Dual-Fan Pro GPU lane</div>
              </div>
            </div>
          </div>

          <div class="l4-bench-wrap">
            <div class="l4-prog-track" id="l4-prog-track">
              <div class="l4-prog-fill" id="l4-prog-fill"></div>
            </div>
            <button class="l4-bench-btn" id="l4-bench-btn">Install All 5 Upgrades to Benchmark</button>
          </div>
        </section>

        <section class="l4-dock">
          <div class="l4-dock-head">
            <h2>Upgrade Kit</h2>
            <span id="l4-count">0 / 5 Installed</span>
          </div>
          <div class="l4-tray" id="l4-tray"></div>
        </section>
      </div>
    `;

    const rigEl = container.querySelector('#l4-rig');
    const tempEl = container.querySelector('#l4-temp');
    const fpsEl = container.querySelector('#l4-fps');
    const statusEl = container.querySelector('#l4-status');
    const countEl = container.querySelector('#l4-count');
    const trayEl = container.querySelector('#l4-tray');
    const benchBtn = container.querySelector('#l4-bench-btn');
    const progTrack = container.querySelector('#l4-prog-track');
    const progFill = container.querySelector('#l4-prog-fill');

    const slotEls = {
      'cpu-zone': container.querySelector('#l4-slot-cpu-zone'),
      'fan-slot': container.querySelector('#l4-slot-fan-slot'),
      'power-slot': container.querySelector('#l4-slot-power-slot'),
      'pcie-slot': container.querySelector('#l4-slot-pcie-slot')
    };

    function updateGauges() {
      let temp = 94;
      if (installed.paste) temp -= 10;
      if (installed.cooler) temp -= 20;
      if (installed.fans) temp -= 8;
      if (installed.gpu && !installed.cooler) temp += 2;

      let fps = 42;
      if (installed.paste) fps += 8;
      if (installed.cooler) fps += 14;
      if (installed.fans) fps += 6;
      if (installed.gpu) fps += 45;
      if (installed.cable) fps += 50;

      tempEl.textContent = `${temp}°C`;
      tempEl.className = `l4-gauge-val ${temp >= 80 ? 'l4-hot' : temp >= 65 ? 'l4-warm' : 'l4-cool'}`;

      fpsEl.textContent = `${fps}`;
      fpsEl.className = `l4-gauge-val ${fps >= 140 ? 'l4-accent' : fps >= 70 ? 'l4-warm' : 'l4-hot'}`;

      if (doneCount === PARTS.length) {
        statusEl.textContent = 'OPTIMAL';
        statusEl.className = 'l4-gauge-val l4-cool';
      } else if (temp >= 80) {
        statusEl.textContent = 'HOT!';
        statusEl.className = 'l4-gauge-val l4-hot';
      } else {
        statusEl.textContent = 'STABLE';
        statusEl.className = 'l4-gauge-val l4-warm';
      }
      return { temp, fps };
    }

    function isSlotFull(slotId) {
      if (slotId === 'cpu-zone') return installed.paste && installed.cooler;
      if (slotId === 'fan-slot') return installed.fans;
      if (slotId === 'power-slot') return installed.cable;
      if (slotId === 'pcie-slot') return installed.gpu;
      return false;
    }

    function refreshSlotHighlights(active) {
      Object.entries(slotEls).forEach(([id, el]) => {
        el.classList.toggle('target-on', active && !isSlotFull(id));
      });
    }

    function selectPart(partId) {
      if (runningBench || installed[partId]) return;
      container.querySelectorAll('.l4-card').forEach(c => c.classList.remove('selected'));
      const card = container.querySelector(`#l4-card-${partId}`);
      if (card) card.classList.add('selected');
      selectedPartId = partId;
      refreshSlotHighlights(true);

      const part = PARTS.find(p => p.id === partId);
      api.sfx('select');
      api.vibrate([14]);
      api.toast(`${part.name} ready — tap its target bay in the rig!`);
    }

    function renderSlotVisual(slotId) {
      const el = slotEls[slotId];
      if (slotId === 'cpu-zone') {
        if (installed.paste && installed.cooler) {
          el.classList.remove('step-mid');
          el.classList.add('filled');
          el.innerHTML = `
            <div class="l4-slot-svg">${ART.cooler}</div>
            <div class="l4-slot-text">
              <div class="l4-slot-title">AIO Liquid Cooler + Paste</div>
              <span class="l4-step-pill">● 2 / 2 COOLED</span>
            </div>`;
        } else if (installed.paste) {
          el.classList.add('step-mid');
          el.innerHTML = `
            <div class="l4-slot-svg">${ART.cpuPasted}</div>
            <div class="l4-slot-text">
              <div class="l4-slot-title">Thermal Paste Applied</div>
              <div class="l4-slot-sub">Now mount the AIO Liquid Cooler</div>
              <span class="l4-step-pill">1 / 2 Done</span>
            </div>`;
        }
      } else if (slotId === 'fan-slot' && installed.fans) {
        el.classList.add('filled');
        el.innerHTML = `
          <div class="l4-slot-svg">${ART.fans}</div>
          <div class="l4-slot-title">Intake Airflow</div>
          <span class="l4-step-pill">● ACTIVE</span>`;
      } else if (slotId === 'pcie-slot' && installed.gpu) {
        el.classList.add('filled');
        el.innerHTML = `
          <div class="l4-slot-svg">${ART.gpu}</div>
          <div class="l4-slot-text">
            <div class="l4-slot-title">Dual-Fan Pro GPU</div>
            <span class="l4-step-pill">● PCIe x16</span>
          </div>`;
        if (!installed.cable) {
          slotEls['power-slot'].innerHTML = `
            <div class="l4-slot-title">+ GPU Power Header</div>
            <div class="l4-slot-sub">Ready for 8-Pin Cable</div>`;
        }
      } else if (slotId === 'power-slot' && installed.cable) {
        el.classList.add('filled');
        el.innerHTML = `
          <div class="l4-slot-svg">${ART.cable}</div>
          <div class="l4-slot-title">8-Pin PCIe</div>
          <span class="l4-step-pill">● POWERED</span>`;
      }
    }

    function attemptInstall(partId, slotId) {
      if (destroyed || runningBench || !partId || isSlotFull(slotId)) return;
      const part = PARTS.find(p => p.id === partId);
      if (!part || installed[partId]) return;

      if (part.target !== slotId) {
        api.addMistake(25);
        api.sfx('error');
        api.vibrate([55, 35, 55]);
        api.toast(part.wrongMsg, 'error');
        return;
      }

      if (part.requires && !installed[part.requires]) {
        api.addMistake(25);
        api.sfx('error');
        api.vibrate([60, 40, 60]);
        api.toast(part.reqMsg, 'error');
        return;
      }

      installed[partId] = true;
      doneCount += 1;
      selectedPartId = null;

      api.addScore(100);
      api.sfx('snap');
      api.vibrate([20, 28, 20]);

      const card = container.querySelector(`#l4-card-${partId}`);
      if (card) {
        card.classList.remove('selected');
        card.classList.add('installed');
      }

      refreshSlotHighlights(false);
      renderSlotVisual(slotId);
      countEl.textContent = `${doneCount} / ${PARTS.length} Installed`;
      updateGauges();
      api.toast(part.winMsg, 'success');

      if (doneCount === PARTS.length) {
        rigEl.classList.add('ready-glow');
        benchBtn.classList.add('ready');
        benchBtn.textContent = '🔥 RUN 3D BENCHMARK';
        api.toast('All 5 upgrades locked! Hit RUN 3D BENCHMARK to test at 165 FPS.', 'success');
      }
    }

    function runBenchmark() {
      if (destroyed || runningBench || doneCount < PARTS.length) return;
      runningBench = true;
      benchBtn.classList.remove('ready');
      benchBtn.textContent = 'STRESS TESTING...';
      progTrack.classList.add('show');
      rigEl.classList.add('benching');
      api.sfx('select');
      api.vibrate([25]);

      let pct = 0;
      const startFps = 120;
      const { temp } = updateGauges();

      benchInterval = setInterval(() => {
        if (destroyed) return;
        pct = Math.min(100, pct + 10);
        progFill.style.width = `${pct}%`;
        const liveFps = Math.round(startFps + (45 * (pct / 100)));
        fpsEl.textContent = `${liveFps}`;
        statusEl.textContent = pct < 100 ? `${pct}%` : 'PASSED';

        if (pct >= 100) {
          clearInterval(benchInterval);
          benchInterval = null;
          api.sfx('boot');
          api.vibrate([40, 30, 80]);
          finishTimer = setTimeout(() => {
            if (destroyed) return;
            api.finish(PARTS.length, 'BENCHMARK CRUSHED!', [
              `> PEAK CPU TEMP... ${temp}°C (DOWN FROM 94°C)`,
              '> PRO GPU 8-PIN... FULL BOOST [OK]',
              '> 1440p RAY TRACING... 165 FPS LOCKED',
              '> NEXT UP: LEVEL 5 PC DOCTOR DIAGNOSTICS'
            ]);
          }, 350);
        }
      }, 120);
    }

    // Build Shuffled Parts Tray
    shuffledParts.forEach(part => {
      const card = document.createElement('div');
      card.className = 'l4-card';
      card.id = `l4-card-${part.id}`;
      card.draggable = true;
      card.innerHTML = `
        <div class="l4-card-icon">${ART[part.id]}</div>
        <div class="l4-card-meta">
          <h3>${part.name}</h3>
          <span>${part.tag}</span>
        </div>
      `;
      card.addEventListener('dragstart', e => {
        e.dataTransfer.setData('text/plain', part.id);
        selectPart(part.id);
      });
      card.addEventListener('click', () => selectPart(part.id));
      trayEl.appendChild(card);
    });

    // Attach Slot Tap & Drop Events
    Object.entries(slotEls).forEach(([slotId, el]) => {
      el.addEventListener('dragover', e => e.preventDefault());
      el.addEventListener('drop', e => {
        e.preventDefault();
        const dragged = e.dataTransfer.getData('text/plain') || selectedPartId;
        attemptInstall(dragged, slotId);
      });
      el.addEventListener('click', () => {
        if (isSlotFull(slotId)) return;
        if (!selectedPartId) {
          api.toast('Tap an upgrade part from the kit below first!');
          return;
        }
        attemptInstall(selectedPartId, slotId);
      });
    });

    benchBtn.addEventListener('click', runBenchmark);

    return () => {
      destroyed = true;
      clearInterval(benchInterval);
      clearTimeout(finishTimer);
    };
  }
});
