BQ.registerLevel({
  slot: 5,
  id: 'l6',
  num: '06',
  title: 'BOSS: Streamer PC',
  subtitle: '$1,000 Budget & Bottleneck Boss',
  mapDesc: 'Build a balanced 1080p60 streaming rig under $1,000 without bottlenecks or PSU overload.',
  type: 'custom',
  introToast: 'Boss Challenge! Pick all 5 parts under $1,000 with safe PSU headroom and zero bottlenecks.',

  mount(container, api) {
    // Inject Level 6 scoped styles once (inherits active Cyan/Synth/Matrix theme)
    if (!document.getElementById('bq-l6-style')) {
      const style = document.createElement('style');
      style.id = 'bq-l6-style';
      style.textContent = `
        .l6-shell {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .l6-boss-card {
          background: linear-gradient(180deg, #0b1120 0%, #050912 100%);
          border: 2px solid #1e293b;
          border-radius: 20px;
          padding: 13px;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          gap: 10px;
          box-shadow: inset 0 0 28px rgba(0, 0, 0, 0.8), 0 10px 30px rgba(0, 0, 0, 0.45);
          transition: border-color 0.35s, box-shadow 0.35s;
        }
        .l6-boss-card.over-budget {
          border-color: var(--danger);
          box-shadow: inset 0 0 24px rgba(244, 63, 94, 0.2), 0 0 20px rgba(244, 63, 94, 0.28);
        }
        .l6-boss-card.ready-glow {
          border-color: var(--accent);
          box-shadow: inset 0 0 24px var(--accent-glow), 0 0 24px var(--accent-glow);
        }
        .l6-boss-card.live-win {
          border-color: var(--success);
          box-shadow: inset 0 0 28px rgba(16, 185, 129, 0.28), 0 0 28px rgba(16, 185, 129, 0.38);
        }
        .l6-strip {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--gold), #ff2a85, var(--accent), var(--gold));
          background-size: 200% 100%;
          animation: rgbSlide 3s linear infinite;
        }
        .l6-budget-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 8px;
          margin-top: 2px;
        }
        .l6-budget-lbl {
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: var(--gold);
          text-transform: uppercase;
        }
        .l6-budget-val {
          font-size: 1.05rem;
          font-weight: 900;
          font-variant-numeric: tabular-nums;
          color: var(--text-main);
        }
        .l6-budget-val.over { color: var(--danger); }
        .l6-budget-val.sweet { color: var(--success); }
        .l6-bar-track {
          width: 100%;
          height: 8px;
          background: #020617;
          border: 1px solid var(--border-subtle);
          border-radius: 999px;
          overflow: hidden;
        }
        .l6-bar-fill {
          height: 100%;
          width: 0%;
          background: linear-gradient(90deg, var(--accent), var(--gold));
          transition: width 0.25s ease, background 0.25s;
        }
        .l6-bar-fill.over { background: var(--danger); }
        .l6-bar-fill.good { background: linear-gradient(90deg, var(--accent), var(--success)); }
        .l6-gauges {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 7px;
        }
        .l6-gauge {
          background: rgba(2, 6, 23, 0.84);
          border: 1px solid var(--border-subtle);
          border-radius: 11px;
          padding: 7px 6px;
          text-align: center;
        }
        .l6-g-lbl {
          font-size: 0.58rem;
          font-weight: 800;
          letter-spacing: 0.07em;
          color: var(--text-dim);
          text-transform: uppercase;
        }
        .l6-g-val {
          font-size: 0.86rem;
          font-weight: 900;
          margin-top: 2px;
          font-variant-numeric: tabular-nums;
          color: #f8fafc;
        }
        .l6-g-val.ok { color: var(--success); }
        .l6-g-val.warn { color: var(--gold); }
        .l6-g-val.bad { color: var(--danger); }
        .l6-g-val.cyan { color: var(--accent); }
        .l6-alert-box {
          display: none;
          background: rgba(244, 63, 94, 0.12);
          border: 1px solid rgba(244, 63, 94, 0.45);
          border-radius: 12px;
          padding: 8px 10px;
          font-family: 'Courier New', monospace;
          font-size: 0.68rem;
          line-height: 1.45;
          color: #fecdd3;
        }
        .l6-alert-box.show { display: block; animation: shake 0.3s ease; }

        /* 5 Category Selector Tabs */
        .l6-tabs {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 6px;
        }
        .l6-tab {
          background: rgba(15, 23, 42, 0.9);
          border: 1.5px solid var(--border-subtle);
          border-radius: 12px;
          padding: 8px 4px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          cursor: pointer;
          touch-action: manipulation;
          transition: 0.16s ease;
        }
        .l6-tab:active { transform: scale(0.94); }
        .l6-tab.active {
          border-color: var(--accent);
          background: rgba(0, 240, 255, 0.1);
          box-shadow: 0 0 12px var(--accent-glow);
        }
        .l6-tab.picked { border-color: rgba(16, 185, 129, 0.55); }
        .l6-tab.active.picked { border-color: var(--accent); }
        .l6-tab.issue {
          border-color: var(--danger);
          background: rgba(244, 63, 94, 0.14);
        }
        .l6-tab-name {
          font-size: 0.72rem;
          font-weight: 900;
          letter-spacing: 0.04em;
          color: var(--text-main);
        }
        .l6-tab-sub {
          font-size: 0.6rem;
          font-weight: 700;
          color: var(--text-dim);
          font-variant-numeric: tabular-nums;
        }
        .l6-tab.picked .l6-tab-sub { color: var(--success); }
        .l6-tab.issue .l6-tab-sub { color: #fb7185; }

        /* 3-Option Picker Panel */
        .l6-picker {
          background: var(--panel-bg);
          border: 1px solid var(--border-subtle);
          border-radius: 20px;
          padding: 13px;
          display: flex;
          flex-direction: column;
          gap: 9px;
        }
        .l6-picker-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
        }
        .l6-picker-head h2 {
          font-size: 0.82rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #e2e8f0;
        }
        .l6-picker-head span {
          font-size: 0.68rem;
          color: var(--text-dim);
          font-weight: 700;
        }
        .l6-options {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
        }
        @media (max-width: 720px) {
          .l6-options { grid-template-columns: 1fr; }
        }
        .l6-opt {
          background: var(--card-bg);
          border: 1.5px solid var(--border-subtle);
          border-radius: 14px;
          padding: 10px;
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          touch-action: manipulation;
          transition: transform 0.14s, border-color 0.2s, box-shadow 0.2s;
        }
        @media (min-width: 721px) {
          .l6-opt {
            flex-direction: column;
            text-align: center;
            padding: 12px 10px;
          }
        }
        .l6-opt:active { transform: scale(0.97); }
        .l6-opt.selected {
          border-color: var(--accent);
          background: rgba(0, 240, 255, 0.09);
          box-shadow: 0 0 0 2px var(--accent-glow);
        }
        .l6-opt-icon {
          width: 44px;
          height: 44px;
          flex-shrink: 0;
          background: rgba(2, 6, 23, 0.78);
          border-radius: 11px;
          padding: 4px;
          display: grid;
          place-items: center;
        }
        .l6-opt-body { flex: 1; min-width: 0; }
        .l6-tier-pill {
          display: inline-block;
          font-size: 0.56rem;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          padding: 2px 6px;
          border-radius: 999px;
          margin-bottom: 3px;
        }
        .l6-tier-1 { background: rgba(148, 163, 184, 0.2); color: #cbd5e1; }
        .l6-tier-2 { background: rgba(0, 240, 255, 0.18); color: var(--accent); }
        .l6-tier-3 { background: rgba(251, 191, 36, 0.2); color: var(--gold); }
        .l6-opt-name { font-size: 0.82rem; font-weight: 800; color: var(--text-main); }
        .l6-opt-desc { font-size: 0.65rem; color: var(--text-dim); margin-top: 2px; line-height: 1.3; }
        .l6-opt-specs {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 2px;
          flex-shrink: 0;
          font-variant-numeric: tabular-nums;
        }
        @media (min-width: 721px) {
          .l6-opt-specs {
            flex-direction: row;
            align-items: center;
            justify-content: center;
            gap: 8px;
            margin-top: 4px;
          }
        }
        .l6-price { font-size: 0.9rem; font-weight: 900; color: var(--gold); }
        .l6-watt { font-size: 0.64rem; font-weight: 700; color: #38bdf8; }

        /* Action Button & Live Stress Bar */
        .l6-prog-track {
          width: 100%;
          height: 7px;
          background: #020617;
          border-radius: 999px;
          overflow: hidden;
          border: 1px solid var(--border-subtle);
          display: none;
        }
        .l6-prog-track.show { display: block; }
        .l6-prog-fill {
          width: 0%;
          height: 100%;
          background: linear-gradient(90deg, var(--accent), var(--success));
          transition: width 0.12s linear;
        }
        .l6-go-btn {
          width: 100%;
          padding: 13px;
          border-radius: 13px;
          border: 1px solid #334155;
          background: #1e293b;
          color: #64748b;
          font-size: 0.86rem;
          font-weight: 900;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          cursor: not-allowed;
          transition: 0.25s;
          touch-action: manipulation;
        }
        .l6-go-btn.ready {
          background: linear-gradient(90deg, var(--gold), #ff2a85, var(--accent));
          background-size: 200% 100%;
          animation: rgbSlide 3s linear infinite, pulseGlow 1.6s infinite;
          color: #020617;
          border-color: transparent;
          cursor: pointer;
          box-shadow: 0 0 22px var(--accent-glow);
        }
        .l6-spin { animation: l6Spin 1.1s linear infinite; }
        @keyframes l6Spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `;
      document.head.appendChild(style);
    }

    const BUDGET_CAP = 1000;
    const BASE_LOAD_W = 50; // Motherboard + Case Fans + Cooler baseline draw
    const CATS = [
      { id: 'cpu', label: 'CPU', title: 'Processor (Encoding + Game Logic)' },
      { id: 'gpu', label: 'GPU', title: 'Graphics Card (1080p60 + HW Encoder)' },
      { id: 'ram', label: 'RAM', title: 'Memory (Game + Stream App + Chat)' },
      { id: 'ssd', label: 'SSD', title: 'Storage (Load Speed + VOD Capture)' },
      { id: 'psu', label: 'PSU', title: 'Power Supply (Wattage Safety)' }
    ];

    // Game-balanced build options (tier 1 = trap/entry, tier 2 = balanced sweet spot, tier 3 = overkill/pro)
    const OPTIONS = {
      cpu: [
        { id: 'cpu1', tier: 1, tag: 'Entry', name: '4-Core Budget CPU', cost: 110, watts: 65, score: 10, desc: 'Chokes when running Game + Stream App together.' },
        { id: 'cpu2', tier: 2, tag: 'Balanced', name: '6-Core Stream CPU', cost: 220, watts: 95, score: 22, desc: 'Smooth multitasking & steady 60fps stream.' },
        { id: 'cpu3', tier: 3, tag: 'Pro', name: '12-Core Creator CPU', cost: 390, watts: 145, score: 26, desc: 'Huge muscle, eats almost 40% of budget.' }
      ],
      gpu: [
        { id: 'gpu1', tier: 1, tag: 'Entry', name: 'Basic 2GB Video Card', cost: 140, watts: 75, score: 8, desc: 'Struggles past 30fps — severe visual lag.' },
        { id: 'gpu2', tier: 2, tag: 'Balanced', name: 'Pro 1080p60 GPU', cost: 410, watts: 210, score: 30, desc: 'Dedicated stream encoder + crisp 1080p60.' },
        { id: 'gpu3', tier: 3, tag: 'Pro', name: 'Ultra 4K Beast GPU', cost: 690, watts: 320, score: 36, desc: 'Massive power draw — instant budget breaker!' }
      ],
      ram: [
        { id: 'ram1', tier: 1, tag: 'Entry', name: '8 GB Single-Channel', cost: 40, watts: 8, score: 6, desc: 'Stutters hard with Game + Stream App + browser.' },
        { id: 'ram2', tier: 2, tag: 'Balanced', name: '16 GB Dual-Channel', cost: 90, watts: 12, score: 16, desc: 'Zero stutter for live streaming + chat.' },
        { id: 'ram3', tier: 3, tag: 'Pro', name: '32 GB RGB DDR5 Kit', cost: 150, watts: 16, score: 22, desc: 'Extra headroom for edits & heavy overlays.' }
      ],
      ssd: [
        { id: 'ssd1', tier: 1, tag: 'Entry', name: '500 GB Slow HDD', cost: 45, watts: 12, score: 5, desc: 'Slow loading & drops frames on recordings.' },
        { id: 'ssd2', tier: 2, tag: 'Balanced', name: '1 TB NVMe SSD', cost: 110, watts: 8, score: 14, desc: 'Instant loads + silky local VOD capture.' },
        { id: 'ssd3', tier: 3, tag: 'Pro', name: '2 TB Gen4 Pro NVMe', cost: 210, watts: 10, score: 18, desc: 'Giant archive space, pricey for $1,000 cap.' }
      ],
      psu: [
        { id: 'psu1', tier: 1, tag: 'Risky', name: '350W Basic PSU', cost: 45, watts: 0, cap: 350, score: 0, desc: 'Cheap — shuts down under gaming load!' },
        { id: 'psu2', tier: 2, tag: 'Balanced', name: '650W High-Efficiency PSU', cost: 100, watts: 0, cap: 650, score: 8, desc: 'Clean voltage & strong safety headroom.' },
        { id: 'psu3', tier: 3, tag: 'Overkill', name: '1000W Ultra Modular PSU', cost: 210, watts: 0, cap: 1000, score: 8, desc: 'Rock solid, but overkill for this rig.' }
      ]
    };

    // Tier-tinted crisp inline SVG art
    function getArt(cat, tier) {
      const stroke = tier === 3 ? '#fbbf24' : tier === 2 ? '#00f0ff' : '#94a3b8';
      const glow = tier === 3 ? '#a855f7' : tier === 2 ? '#38bdf8' : '#475569';
      const spin = tier >= 2 ? 'l6-spin' : '';

      if (cat === 'cpu') {
        return `<svg viewBox="0 0 64 64" width="100%" height="100%">
          <g stroke="${tier === 1 ? '#64748b' : '#fbbf24'}" stroke-width="2.2" stroke-linecap="round">
            <line x1="22" y1="8" x2="22" y2="14"/><line x1="32" y1="8" x2="32" y2="14"/><line x1="42" y1="8" x2="42" y2="14"/>
            <line x1="22" y1="50" x2="22" y2="56"/><line x1="32" y1="50" x2="32" y2="56"/><line x1="42" y1="50" x2="42" y2="56"/>
            <line x1="8" y1="22" x2="14" y2="22"/><line x1="8" y1="32" x2="14" y2="32"/><line x1="8" y1="42" x2="14" y2="42"/>
            <line x1="50" y1="22" x2="56" y2="22"/><line x1="50" y1="32" x2="56" y2="32"/><line x1="50" y1="42" x2="56" y2="42"/>
          </g>
          <rect x="14" y="14" width="36" height="36" rx="5" fill="#1e293b" stroke="${stroke}" stroke-width="2.2"/>
          <rect x="22" y="22" width="20" height="20" rx="3" fill="#0f172a" stroke="${glow}" stroke-width="1.8"/>
          <circle cx="32" cy="32" r="4" fill="${stroke}"/></svg>`;
      }
      if (cat === 'gpu') {
        return `<svg viewBox="0 0 64 64" width="100%" height="100%">
          <rect x="5" y="18" width="54" height="27" rx="4" fill="#0f172a" stroke="${stroke}" stroke-width="2"/>
          <line x1="10" y1="21" x2="54" y2="21" stroke="${glow}" stroke-width="2.2" stroke-linecap="round"/>
          <rect x="14" y="45" width="32" height="4" rx="1" fill="#fbbf24"/>
          <circle cx="21" cy="32" r="9" fill="#020617" stroke="#334155" stroke-width="1.4"/>
          <g transform="translate(21,32)"><g class="${spin}">
            <path d="M0 0 C0 -6 5 -7 5 -2 C5 0 2 0 0 0 Z" fill="${stroke}"/>
            <path d="M0 0 C6 0 7 5 2 5 C0 5 0 2 0 0 Z" fill="${glow}"/>
            <path d="M0 0 C0 6 -5 7 -5 2 C-5 0 -2 0 0 0 Z" fill="${stroke}"/>
            <path d="M0 0 C-6 0 -7 -5 -2 -5 C0 -5 0 -2 0 0 Z" fill="${glow}"/>
          </g><circle cx="0" cy="0" r="2" fill="#f8fafc"/></g>
          <circle cx="43" cy="32" r="9" fill="#020617" stroke="#334155" stroke-width="1.4"/>
          <g transform="translate(43,32)"><g class="${spin}">
            <path d="M0 0 C0 -6 5 -7 5 -2 C5 0 2 0 0 0 Z" fill="${stroke}"/>
            <path d="M0 0 C6 0 7 5 2 5 C0 5 0 2 0 0 Z" fill="${glow}"/>
            <path d="M0 0 C0 6 -5 7 -5 2 C-5 0 -2 0 0 0 Z" fill="${stroke}"/>
            <path d="M0 0 C-6 0 -7 -5 -2 -5 C0 -5 0 -2 0 0 Z" fill="${glow}"/>
          </g><circle cx="0" cy="0" r="2" fill="#f8fafc"/></g></svg>`;
      }
      if (cat === 'ram') {
        return `<svg viewBox="0 0 64 64" width="100%" height="100%">
          <rect x="8" y="15" width="48" height="6" rx="3" fill="${tier === 1 ? '#475569' : stroke}"/>
          <rect x="8" y="21" width="48" height="23" rx="3" fill="#1e293b" stroke="${glow}" stroke-width="1.8"/>
          <rect x="14" y="26" width="8" height="12" rx="1.5" fill="#0f172a"/>
          <rect x="28" y="26" width="8" height="12" rx="1.5" fill="#0f172a"/>
          <rect x="42" y="26" width="8" height="12" rx="1.5" fill="#0f172a"/>
          <path d="M12 44 V49 M20 44 V49 M28 44 V49 M36 44 V49 M44 44 V49 M52 44 V49" stroke="#fbbf24" stroke-width="2.4"/></svg>`;
      }
      if (cat === 'ssd') {
        return `<svg viewBox="0 0 64 64" width="100%" height="100%">
          <rect x="8" y="18" width="48" height="28" rx="4" fill="#111827" stroke="${stroke}" stroke-width="2"/>
          <rect x="14" y="24" width="14" height="16" rx="2" fill="#1e293b" stroke="#64748b" stroke-width="1.4"/>
          <rect x="32" y="24" width="12" height="16" rx="2" fill="#1e293b" stroke="#64748b" stroke-width="1.4"/>
          <circle cx="50" cy="26" r="2.5" fill="${tier === 1 ? '#f59e0b' : '#10b981'}"/>
          <path d="M56 24 H60 M56 30 H60 M56 36 H60" stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round"/></svg>`;
      }
      // PSU
      return `<svg viewBox="0 0 64 64" width="100%" height="100%">
        <rect x="8" y="10" width="48" height="44" rx="6" fill="#0f172a" stroke="${stroke}" stroke-width="2.2"/>
        <circle cx="32" cy="32" r="15" fill="#020617" stroke="#334155" stroke-width="1.8"/>
        <g transform="translate(32,32)"><g class="${spin}">
          <path d="M0 0 C0 -10 8 -12 9 -5 C10 -1 4 0 0 0 Z" fill="${stroke}"/>
          <path d="M0 0 C10 0 12 8 5 9 C1 10 0 4 0 0 Z" fill="${glow}"/>
          <path d="M0 0 C0 10 -8 12 -9 5 C-10 1 -4 0 0 0 Z" fill="${stroke}"/>
          <path d="M0 0 C-10 0 -12 -8 -5 -9 C-1 -10 0 -4 0 0 Z" fill="${glow}"/>
        </g><circle cx="0" cy="0" r="3.2" fill="#f8fafc"/></g></svg>`;
    }

    const picked = { cpu: null, gpu: null, ram: null, ssd: null, psu: null };
    const slotAwarded = {};
    let issueCats = new Set();
    let activeCat = 'cpu';
    let launching = false;
    let destroyed = false;
    let testInterval = null;
    let finishTimer = null;

    container.innerHTML = `
      <div class="l6-shell">
        <section class="l6-boss-card" id="l6-boss-card">
          <div class="l6-strip"></div>

          <div>
            <div class="l6-budget-row">
              <span class="l6-budget-lbl">Boss Budget Cap • 1080p60 Rig</span>
              <span class="l6-budget-val" id="l6-budget-val">$0 / $1,000</span>
            </div>
            <div class="l6-bar-track" style="margin-top: 5px;">
              <div class="l6-bar-fill" id="l6-bar-fill"></div>
            </div>
          </div>

          <div class="l6-gauges">
            <div class="l6-gauge">
              <div class="l6-g-lbl">Load / PSU</div>
              <div class="l6-g-val" id="l6-watt-val">50W / --</div>
            </div>
            <div class="l6-gauge">
              <div class="l6-g-lbl">Stream Score</div>
              <div class="l6-g-val" id="l6-score-val">0 / 100</div>
            </div>
            <div class="l6-gauge">
              <div class="l6-g-lbl">Selected</div>
              <div class="l6-g-val" id="l6-count-val">0 / 5</div>
            </div>
          </div>

          <div class="l6-alert-box" id="l6-alert-box"></div>

          <div class="l6-tabs" id="l6-tabs"></div>

          <div class="l6-prog-track" id="l6-prog-track">
            <div class="l6-prog-fill" id="l6-prog-fill"></div>
          </div>

          <button class="l6-go-btn" id="l6-go-btn">Pick All 5 Components (0 / 5)</button>
        </section>

        <section class="l6-picker">
          <div class="l6-picker-head">
            <h2 id="l6-picker-title">CPU</h2>
            <span id="l6-picker-sub">Tap one option</span>
          </div>
          <div class="l6-options" id="l6-options"></div>
        </section>
      </div>
    `;

    const bossCard = container.querySelector('#l6-boss-card');
    const budgetVal = container.querySelector('#l6-budget-val');
    const barFill = container.querySelector('#l6-bar-fill');
    const wattVal = container.querySelector('#l6-watt-val');
    const streamVal = container.querySelector('#l6-score-val');
    const countVal = container.querySelector('#l6-count-val');
    const alertBox = container.querySelector('#l6-alert-box');
    const tabsEl = container.querySelector('#l6-tabs');
    const pickerTitle = container.querySelector('#l6-picker-title');
    const pickerSub = container.querySelector('#l6-picker-sub');
    const optionsEl = container.querySelector('#l6-options');
    const goBtn = container.querySelector('#l6-go-btn');
    const progTrack = container.querySelector('#l6-prog-track');
    const progFill = container.querySelector('#l6-prog-fill');

    function getTotals() {
      let cost = 0;
      let load = BASE_LOAD_W;
      let score = 0;
      let count = 0;
      let psuCap = 0;

      CATS.forEach(c => {
        const opt = picked[c.id];
        if (!opt) return;
        count += 1;
        cost += opt.cost;
        score += opt.score;
        if (c.id === 'psu') psuCap = opt.cap;
        else load += opt.watts;
      });
      return { cost, load, score, count, psuCap };
    }

    function updateSummary() {
      const { cost, load, score, count, psuCap } = getTotals();

      budgetVal.textContent = `$${cost.toLocaleString('en-US')} / $1,000`;
      budgetVal.className = 'l6-budget-val';
      barFill.className = 'l6-bar-fill';
      barFill.style.width = `${Math.min(100, (cost / BUDGET_CAP) * 100)}%`;

      bossCard.classList.remove('over-budget', 'ready-glow');
      if (cost > BUDGET_CAP) {
        budgetVal.classList.add('over');
        barFill.classList.add('over');
        bossCard.classList.add('over-budget');
      } else if (count === 5) {
        budgetVal.classList.add('sweet');
        barFill.classList.add('good');
        bossCard.classList.add('ready-glow');
      }

      wattVal.textContent = `${load}W / ${psuCap ? psuCap + 'W' : '--'}`;
      wattVal.className = 'l6-g-val';
      if (psuCap) {
        if (psuCap < load) wattVal.classList.add('bad');
        else if (psuCap < load + 80) wattVal.classList.add('warn');
        else wattVal.classList.add('ok');
      }

      streamVal.textContent = `${score} / 100`;
      streamVal.className = 'l6-g-val';
      if (score >= 90) streamVal.classList.add('cyan');
      else if (score >= 70) streamVal.classList.add('warn');

      countVal.textContent = `${count} / 5`;
      countVal.className = `l6-g-val ${count === 5 ? 'ok' : ''}`;

      if (!launching) {
        if (count === 5) {
          goBtn.classList.add('ready');
          goBtn.textContent = '🚀 GO LIVE & STRESS TEST RIG';
        } else {
          goBtn.classList.remove('ready');
          goBtn.textContent = `Pick All 5 Components (${count} / 5)`;
        }
      }
    }

    function renderTabs() {
      tabsEl.innerHTML = '';
      CATS.forEach(c => {
        const opt = picked[c.id];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'l6-tab';
        if (activeCat === c.id) btn.classList.add('active');
        if (opt) btn.classList.add('picked');
        if (issueCats.has(c.id)) btn.classList.add('issue');
        btn.innerHTML = `
          <span class="l6-tab-name">${c.label}</span>
          <span class="l6-tab-sub">${opt ? '$' + opt.cost : 'Empty'}</span>
        `;
        btn.addEventListener('click', () => {
          if (launching) return;
          activeCat = c.id;
          api.sfx('select');
          api.vibrate([10]);
          renderTabs();
          renderOptions();
        });
        tabsEl.appendChild(btn);
      });
    }

    function renderOptions() {
      const catMeta = CATS.find(c => c.id === activeCat);
      pickerTitle.textContent = catMeta.title;
      pickerSub.textContent = picked[activeCat] ? `Picked: ${picked[activeCat].name}` : 'Tap one option';
      optionsEl.innerHTML = '';

      OPTIONS[activeCat].forEach(opt => {
        const isSel = picked[activeCat] && picked[activeCat].id === opt.id;
        const card = document.createElement('div');
        card.className = `l6-opt ${isSel ? 'selected' : ''}`;
        card.innerHTML = `
          <div class="l6-opt-icon">${getArt(activeCat, opt.tier)}</div>
          <div class="l6-opt-body">
            <span class="l6-tier-pill l6-tier-${opt.tier}">${opt.tag}</span>
            <div class="l6-opt-name">${opt.name}</div>
            <div class="l6-opt-desc">${opt.desc}</div>
          </div>
          <div class="l6-opt-specs">
            <span class="l6-price">$${opt.cost}</span>
            <span class="l6-watt">${activeCat === 'psu' ? opt.cap + 'W Max' : opt.watts + 'W'}</span>
          </div>
        `;
        card.addEventListener('click', () => selectOption(activeCat, opt));
        optionsEl.appendChild(card);
      });
    }

    function selectOption(catId, opt) {
      if (destroyed || launching) return;
      picked[catId] = opt;
      issueCats.delete(catId);
      alertBox.classList.remove('show');

      if (!slotAwarded[catId]) {
        slotAwarded[catId] = true;
        api.addScore(40);
      }
      api.sfx('snap');
      api.vibrate([16]);

      const { cost, load, psuCap, count } = getTotals();
      if (cost > BUDGET_CAP) {
        api.toast(`Over budget by $${cost - BUDGET_CAP}! Swap a Pro part for a Balanced pick.`, 'error');
      } else if (catId === 'psu' && opt.cap < load) {
        api.toast(`Warning: ${opt.cap}W PSU is below current ${load}W rig load!`, 'error');
      } else if (count === 5) {
        api.toast('All 5 parts picked! Hit GO LIVE & STRESS TEST to check balance.', 'success');
      } else {
        api.toast(`${opt.name} selected ($${opt.cost}). Pick the remaining tabs!`);
      }

      updateSummary();
      renderTabs();
      renderOptions();
    }

    function runStressTest() {
      if (destroyed || launching) return;
      const { cost, load, score, count, psuCap } = getTotals();
      if (count < 5) {
        api.toast('Select a part for all 5 tabs before going live!');
        return;
      }

      const issues = [];
      issueCats = new Set();

      if (cost > BUDGET_CAP) {
        issues.push(`✕ Over budget by $${cost - BUDGET_CAP} (Cap: $1,000)`);
        CATS.forEach(c => {
          if (picked[c.id] && picked[c.id].tier === 3) issueCats.add(c.id);
        });
      }
      if (psuCap < load) {
        issues.push(`✕ PSU Overload! Rig draws ${load}W, PSU max is ${psuCap}W`);
        issueCats.add('psu');
      } else if (psuCap < load + 80) {
        issues.push(`✕ Low PSU headroom! Leave 80W+ buffer above ${load}W`);
        issueCats.add('psu');
      }
      if (picked.cpu.tier < 2) {
        issues.push('✕ CPU Bottleneck! 4-Core chokes on Game + Stream App encoding');
        issueCats.add('cpu');
      }
      if (picked.gpu.tier < 2) {
        issues.push('✕ GPU Bottleneck! Entry card drops below 1080p 60fps');
        issueCats.add('gpu');
      }
      if (picked.ram.tier < 2) {
        issues.push('✕ RAM Limit! 8 GB stalls with Game + Stream + Browser');
        issueCats.add('ram');
      }
      if (picked.ssd.tier < 2) {
        issues.push('✕ Slow Storage! HDD drops frames during VOD recording');
        issueCats.add('ssd');
      }

      if (issues.length > 0) {
        api.addMistake(30);
        api.sfx('error');
        api.vibrate([60, 35, 60]);
        alertBox.innerHTML = issues.join('<br>');
        alertBox.classList.remove('show');
        void alertBox.offsetWidth;
        alertBox.classList.add('show');
        renderTabs();
        api.toast(`${issues.length} issue${issues.length > 1 ? 's' : ''} blocked launch — fix the red tab(s) and retry!`, 'error');
        return;
      }

      // Launch Passing Live Stream Benchmark!
      launching = true;
      alertBox.classList.remove('show');
      goBtn.classList.remove('ready');
      goBtn.textContent = 'LIVE ENCODING TEST...';
      progTrack.classList.add('show');
      api.sfx('select');
      api.vibrate([25]);

      let pct = 0;
      testInterval = setInterval(() => {
        if (destroyed) return;
        pct = Math.min(100, pct + 10);
        progFill.style.width = `${pct}%`;
        goBtn.textContent = pct < 100 ? `STREAM TEST ${pct}% • 0% DROPS` : 'WORLD 1 CLEARED!';

        if (pct >= 100) {
          clearInterval(testInterval);
          testInterval = null;
          bossCard.classList.remove('ready-glow');
          bossCard.classList.add('live-win');

          const isProCombo = score >= 96;
          api.addScore(isProCombo ? 450 : 350);
          api.sfx('boot');
          api.vibrate([45, 30, 90]);

          const left = BUDGET_CAP - cost;
          finishTimer = setTimeout(() => {
            if (destroyed) return;
            api.finish(5, isProCombo ? 'PRO RIG LEGEND!' : 'WORLD 1 COMPLETE!', [
              `> TOTAL COST... $${cost} / $1,000 ($${left} SAVED)`,
              `> POWER HEADROOM... ${load}W / ${psuCap}W [SAFE]`,
              `> STREAM RATING... ${score} / 100 • 1080p 60fps`,
              isProCombo
                ? '> BONUS: 32GB PRO CREATOR COMBO UNLOCKED!'
                : '> WORLD 1 HARDWARE LAB... 6/6 CLEARED!'
            ]);
          }, 380);
        }
      }, 115);
    }

    goBtn.addEventListener('click', runStressTest);
    updateSummary();
    renderTabs();
    renderOptions();

    return () => {
      destroyed = true;
      clearInterval(testInterval);
      clearTimeout(finishTimer);
    };
  }
});
