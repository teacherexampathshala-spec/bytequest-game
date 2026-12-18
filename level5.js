BQ.registerLevel({
  slot: 4,
  id: 'l5',
  num: '05',
  title: 'PC Doctor',
  subtitle: 'BIOS Diagnostics & Repair',
  mapDesc: 'Diagnose BIOS beep codes & debug LEDs, pull 2 faulty parts, and swap fresh spares.',
  type: 'custom',
  introToast: 'PC failed POST! Check the LEDs & clues above, then tap the 2 faulty parts to unplug them.',

  mount(container, api) {
    // Inject Level 5 scoped styles once (inherits active Cyan/Synth/Matrix theme)
    if (!document.getElementById('bq-l5-style')) {
      const style = document.createElement('style');
      style.id = 'bq-l5-style';
      style.textContent = `
        .l5-shell {
          display: grid;
          grid-template-columns: 1.28fr 1fr;
          gap: 12px;
          align-items: stretch;
        }
        @media (max-width: 760px) {
          .l5-shell { grid-template-columns: 1fr; }
        }
        .l5-main {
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
        .l5-main.repaired {
          border-color: var(--success);
          box-shadow: inset 0 0 26px rgba(16, 185, 129, 0.25), 0 0 26px rgba(16, 185, 129, 0.35);
        }
        .l5-main.ready-glow {
          border-color: var(--accent);
          box-shadow: inset 0 0 26px var(--accent-glow), 0 0 26px var(--accent-glow);
        }
        .l5-top-strip {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--danger), var(--gold), var(--danger));
        }
        .l5-main.ready-glow .l5-top-strip,
        .l5-main.repaired .l5-top-strip {
          background: linear-gradient(90deg, #00f0ff, #7c3aed, #22c55e, #00f0ff);
          background-size: 200% 100%;
          animation: rgbSlide 1.8s linear infinite;
        }
        .l5-diag-box {
          background: #020617;
          border: 1px solid rgba(148, 163, 184, 0.24);
          border-radius: 14px;
          padding: 10px 11px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 2px;
        }
        .l5-diag-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }
        .l5-case-tag {
          font-family: 'Courier New', monospace;
          font-size: 0.7rem;
          font-weight: 800;
          color: var(--accent);
          letter-spacing: 0.05em;
        }
        .l5-beep-btn {
          background: rgba(244, 63, 94, 0.14);
          border: 1px solid rgba(244, 63, 94, 0.55);
          color: #fecdd3;
          padding: 5px 10px;
          border-radius: 999px;
          font-size: 0.68rem;
          font-weight: 800;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          touch-action: manipulation;
          transition: 0.2s;
        }
        .l5-beep-btn:active { transform: scale(0.94); }
        .l5-beep-btn.playing {
          background: rgba(244, 63, 94, 0.3);
          box-shadow: 0 0 12px rgba(244, 63, 94, 0.55);
        }
        .l5-beep-bars {
          display: inline-flex;
          align-items: flex-end;
          gap: 2px;
          height: 10px;
        }
        .l5-beep-bars i {
          display: block;
          width: 2px;
          height: 4px;
          background: #fb7185;
          border-radius: 1px;
        }
        .l5-beep-btn.playing .l5-beep-bars i {
          animation: l5Wave 0.35s ease-in-out infinite alternate;
        }
        .l5-beep-btn.playing .l5-beep-bars i:nth-child(2) { animation-delay: 0.1s; }
        .l5-beep-btn.playing .l5-beep-bars i:nth-child(3) { animation-delay: 0.2s; }
        .l5-leds {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 5px;
        }
        .l5-led-chip {
          background: rgba(15, 23, 42, 0.9);
          border: 1px solid rgba(148, 163, 184, 0.2);
          border-radius: 8px;
          padding: 4px 2px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 3px;
        }
        .l5-led-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--success);
          box-shadow: 0 0 7px rgba(16, 185, 129, 0.7);
          transition: 0.25s;
        }
        .l5-led-dot.err {
          background: var(--danger);
          box-shadow: 0 0 9px var(--danger);
          animation: blinkLed 0.5s steps(2, start) infinite;
        }
        .l5-led-dot.warn {
          background: var(--gold);
          box-shadow: 0 0 8px var(--gold);
          animation: blinkLed 0.75s steps(2, start) infinite;
        }
        .l5-led-dot.off {
          background: #334155;
          box-shadow: none;
        }
        .l5-led-name {
          font-size: 0.56rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          color: var(--text-dim);
        }
        .l5-clues {
          display: flex;
          flex-direction: column;
          gap: 4px;
          font-family: 'Courier New', monospace;
          font-size: 0.69rem;
          line-height: 1.38;
          color: #cbd5e1;
        }
        .l5-clue-line {
          background: rgba(30, 41, 59, 0.45);
          border-left: 2.5px solid var(--danger);
          padding: 4px 7px;
          border-radius: 4px;
        }
        .l5-clue-line.solved {
          border-left-color: var(--success);
          color: #86efac;
        }
        .l5-slots {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 8px;
        }
        .l5-slot {
          background: rgba(15, 23, 42, 0.78);
          border: 1.5px solid rgba(148, 163, 184, 0.28);
          border-radius: 14px;
          min-height: 76px;
          padding: 8px 9px;
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          position: relative;
          transition: 0.2s ease;
          touch-action: manipulation;
        }
        .l5-slot.wide { grid-column: span 2; min-height: 64px; }
        .l5-slot:active { transform: scale(0.97); }
        .l5-slot.empty-bay {
          border: 1.5px dashed var(--gold);
          background: rgba(251, 191, 36, 0.08);
          justify-content: center;
          text-align: center;
          flex-direction: column;
          gap: 2px;
        }
        .l5-slot.empty-bay.target-on {
          border-color: var(--accent);
          background: rgba(0, 240, 255, 0.11);
          box-shadow: 0 0 12px var(--accent-glow);
        }
        .l5-slot.fixed-bay {
          border: 1.5px solid rgba(16, 185, 129, 0.75);
          background: linear-gradient(145deg, rgba(16, 185, 129, 0.14), rgba(15, 23, 42, 0.92));
          cursor: default;
          animation: snapPop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .l5-slot.wrong-flash {
          border-color: var(--danger);
          background: rgba(244, 63, 94, 0.16);
          animation: shake 0.32s ease;
        }
        .l5-slot-svg {
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          background: rgba(2, 6, 23, 0.65);
          border-radius: 10px;
          padding: 3px;
        }
        .l5-slot-info {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }
        .l5-slot-name {
          font-size: 0.76rem;
          font-weight: 800;
          color: #f8fafc;
        }
        .l5-slot-hint {
          font-size: 0.61rem;
          color: var(--text-dim);
          margin-top: 1px;
        }
        .l5-slot-tag {
          display: inline-block;
          margin-top: 3px;
          font-size: 0.56rem;
          font-weight: 800;
          letter-spacing: 0.05em;
          padding: 2px 6px;
          border-radius: 999px;
          width: fit-content;
          text-transform: uppercase;
          background: rgba(148, 163, 184, 0.16);
          color: #cbd5e1;
        }
        .l5-slot-tag.warn { background: rgba(251, 191, 36, 0.2); color: var(--gold); }
        .l5-slot-tag.ok { background: rgba(16, 185, 129, 0.22); color: var(--success); }
        .l5-empty-title { font-size: 0.74rem; font-weight: 800; color: var(--gold); }
        .l5-empty-sub { font-size: 0.61rem; color: var(--text-dim); }
        .l5-prog-track {
          width: 100%;
          height: 6px;
          background: #0f172a;
          border-radius: 999px;
          overflow: hidden;
          border: 1px solid var(--border-subtle);
          display: none;
          margin-bottom: 6px;
        }
        .l5-prog-track.show { display: block; }
        .l5-prog-fill {
          width: 0%;
          height: 100%;
          background: linear-gradient(90deg, var(--accent), var(--success));
          transition: width 0.12s linear;
        }
        .l5-post-btn {
          width: 100%;
          padding: 13px;
          border-radius: 13px;
          border: 1px solid #334155;
          background: #1e293b;
          color: #64748b;
          font-size: 0.84rem;
          font-weight: 900;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          cursor: not-allowed;
          transition: 0.25s;
          touch-action: manipulation;
        }
        .l5-post-btn.ready {
          background: linear-gradient(90deg, var(--accent), var(--accent-2));
          color: #020617;
          border-color: transparent;
          cursor: pointer;
          box-shadow: 0 0 22px var(--accent-glow);
          animation: pulseGlow 1.5s infinite;
        }
        .l5-dock {
          background: var(--panel-bg);
          border: 1px solid var(--border-subtle);
          border-radius: 20px;
          padding: 13px;
          display: flex;
          flex-direction: column;
          gap: 9px;
        }
        .l5-dock-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .l5-dock-head h2 {
          font-size: 0.8rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #cbd5e1;
        }
        .l5-dock-head span { font-size: 0.72rem; font-weight: 800; color: var(--accent); }
        .l5-tray {
          display: grid;
          grid-template-columns: 1fr;
          gap: 8px;
        }
        @media (max-width: 760px) {
          .l5-tray { grid-template-columns: repeat(2, 1fr); }
        }
        .l5-card {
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
        .l5-card.selected {
          border-color: var(--accent);
          background: rgba(0, 240, 255, 0.1);
          box-shadow: 0 0 0 2px var(--accent-glow);
          transform: translateY(-2px);
        }
        .l5-card.used {
          opacity: 0.3;
          pointer-events: none;
          filter: grayscale(0.85);
        }
        .l5-card-icon {
          width: 38px;
          height: 38px;
          flex-shrink: 0;
          background: rgba(2, 6, 23, 0.78);
          border-radius: 10px;
          padding: 3px;
        }
        .l5-card-meta h3 { font-size: 0.77rem; font-weight: 800; color: var(--text-main); }
        .l5-card-meta span { font-size: 0.63rem; color: var(--text-dim); display: block; margin-top: 1px; }
        .l5-status-note {
          font-size: 0.66rem;
          color: var(--text-dim);
          background: rgba(2, 6, 23, 0.55);
          border: 1px dashed var(--border-subtle);
          border-radius: 10px;
          padding: 7px 9px;
          line-height: 1.38;
        }

        /* Hardware Animations */
        .l5-spin { animation: l5Spin 0.9s linear infinite; }
        .l5-heat-pulse { animation: l5PulseRed 0.7s ease-in-out infinite alternate; }
        .l5-glitch { animation: l5Glitch 0.55s steps(2, start) infinite; }
        @keyframes l5Spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes l5Wave { from { height: 3px; } to { height: 10px; } }
        @keyframes l5PulseRed {
          from { opacity: 0.45; }
          to { opacity: 1; }
        }
        @keyframes l5Glitch {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 0.95; }
        }
      `;
      document.head.appendChild(style);
    }

    // Part Metadata (Maps parts to motherboard debug LEDs)
    const PART_INFO = {
      psu: { name: '750W PSU', led: 'pwr', bayLabel: 'Power Shroud', wide: true, spareTag: 'New • Tested 12V' },
      cpu: { name: 'CPU Core', led: 'cpu', bayLabel: 'CPU Socket', wide: false, spareTag: 'New • Sealed Die' },
      ram: { name: 'DDR5 RAM', led: 'ram', bayLabel: 'DIMM Slot', wide: false, spareTag: 'New • Matched Stick' },
      gpu: { name: 'Gaming GPU', led: 'vga', bayLabel: 'PCIe x16 Slot', wide: false, spareTag: 'New • Dual-Fan' },
      ssd: { name: 'NVMe SSD', led: 'boot', bayLabel: 'M.2 Boot Bay', wide: false, spareTag: 'New • OS Ready' }
    };

    const PART_ORDER = ['psu', 'cpu', 'ram', 'gpu', 'ssd'];

    // Crisp Inline SVG Builder (Reflects healthy vs. subtle faulty physical state)
    function getPartSvg(id, isFaulty) {
      if (id === 'psu') {
        const blades = isFaulty ? '' : 'l5-spin';
        const ring = isFaulty ? '#f59e0b' : '#22c55e';
        const spark = isFaulty ? `<path class="l5-glitch" d="M48 14 L43 22 L49 22 L44 30" stroke="#fbbf24" stroke-width="2.4" fill="none" stroke-linecap="round"/>` : '';
        return `<svg viewBox="0 0 64 64" width="100%" height="100%">
          <rect x="8" y="10" width="48" height="44" rx="6" fill="#0f172a" stroke="${ring}" stroke-width="2.2"/>
          <circle cx="32" cy="32" r="15" fill="#020617" stroke="#334155" stroke-width="1.8"/>
          <g transform="translate(32,32)"><g class="${blades}">
            <path d="M0 0 C0 -10 8 -12 9 -5 C10 -1 4 0 0 0 Z" fill="${isFaulty ? '#475569' : '#00f0ff'}"/>
            <path d="M0 0 C10 0 12 8 5 9 C1 10 0 4 0 0 Z" fill="${isFaulty ? '#64748b' : '#7c3aed'}"/>
            <path d="M0 0 C0 10 -8 12 -9 5 C-10 1 -4 0 0 0 Z" fill="${isFaulty ? '#475569' : '#00f0ff'}"/>
            <path d="M0 0 C-10 0 -12 -8 -5 -9 C-1 -10 0 -4 0 0 Z" fill="${isFaulty ? '#64748b' : '#7c3aed'}"/>
          </g><circle cx="0" cy="0" r="3.2" fill="#f8fafc"/></g>${spark}</svg>`;
      }
      if (id === 'cpu') {
        const stroke = isFaulty ? '#f43f5e' : '#38bdf8';
        const ring = isFaulty ? `<circle class="l5-heat-pulse" cx="32" cy="32" r="12" fill="rgba(244,63,94,0.3)" stroke="#f43f5e" stroke-width="2"/>` : `<circle cx="32" cy="32" r="4.5" fill="#00f0ff"/>`;
        return `<svg viewBox="0 0 64 64" width="100%" height="100%">
          <g stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round">
            <line x1="22" y1="8" x2="22" y2="14"/><line x1="32" y1="8" x2="32" y2="14"/><line x1="42" y1="8" x2="42" y2="14"/>
            <line x1="22" y1="50" x2="22" y2="56"/><line x1="32" y1="50" x2="32" y2="56"/><line x1="42" y1="50" x2="42" y2="56"/>
            <line x1="8" y1="22" x2="14" y2="22"/><line x1="8" y1="32" x2="14" y2="32"/><line x1="8" y1="42" x2="14" y2="42"/>
            <line x1="50" y1="22" x2="56" y2="22"/><line x1="50" y1="32" x2="56" y2="32"/><line x1="50" y1="42" x2="56" y2="42"/>
          </g>
          <rect x="14" y="14" width="36" height="36" rx="5" fill="#1e293b" stroke="${stroke}" stroke-width="2.2"/>
          <rect x="21" y="21" width="22" height="22" rx="3" fill="#0f172a" stroke="${stroke}" stroke-width="1.5"/>${ring}</svg>`;
      }
      if (id === 'ram') {
        const bar = isFaulty ? `<rect class="l5-glitch" x="8" y="15" width="48" height="6" rx="3" fill="#f43f5e"/>` : `<rect x="8" y="15" width="48" height="6" rx="3" fill="#00f0ff"/>`;
        return `<svg viewBox="0 0 64 64" width="100%" height="100%">
          ${bar}
          <rect x="8" y="21" width="48" height="23" rx="3" fill="#1e293b" stroke="${isFaulty ? '#f43f5e' : '#475569'}" stroke-width="1.8"/>
          <rect x="14" y="26" width="8" height="12" rx="1.5" fill="#0f172a"/>
          <rect x="28" y="26" width="8" height="12" rx="1.5" fill="#0f172a"/>
          <rect x="42" y="26" width="8" height="12" rx="1.5" fill="#0f172a"/>
          <path d="M12 44 V49 M20 44 V49 M28 44 V49 M36 44 V49 M44 44 V49 M52 44 V49" stroke="#fbbf24" stroke-width="2.4"/></svg>`;
      }
      if (id === 'gpu') {
        const blades = isFaulty ? '' : 'l5-spin';
        const border = isFaulty ? '#f43f5e' : '#38bdf8';
        return `<svg viewBox="0 0 64 64" width="100%" height="100%">
          <rect x="5" y="18" width="54" height="27" rx="4" fill="#0f172a" stroke="${border}" stroke-width="2"/>
          <rect x="14" y="45" width="32" height="4" rx="1" fill="#fbbf24"/>
          <circle cx="21" cy="32" r="9" fill="#020617" stroke="#334155" stroke-width="1.4"/>
          <g transform="translate(21,32)"><g class="${blades}">
            <path d="M0 0 C0 -6 5 -7 5 -2 C5 0 2 0 0 0 Z" fill="${isFaulty ? '#64748b' : '#00f0ff'}"/>
            <path d="M0 0 C6 0 7 5 2 5 C0 5 0 2 0 0 Z" fill="${isFaulty ? '#475569' : '#7c3aed'}"/>
            <path d="M0 0 C0 6 -5 7 -5 2 C-5 0 -2 0 0 0 Z" fill="${isFaulty ? '#64748b' : '#00f0ff'}"/>
            <path d="M0 0 C-6 0 -7 -5 -2 -5 C0 -5 0 -2 0 0 Z" fill="${isFaulty ? '#475569' : '#7c3aed'}"/>
          </g><circle cx="0" cy="0" r="2" fill="#f8fafc"/></g>
          <circle cx="43" cy="32" r="9" fill="#020617" stroke="#334155" stroke-width="1.4"/>
          <g transform="translate(43,32)"><g class="${blades}">
            <path d="M0 0 C0 -6 5 -7 5 -2 C5 0 2 0 0 0 Z" fill="${isFaulty ? '#64748b' : '#00f0ff'}"/>
            <path d="M0 0 C6 0 7 5 2 5 C0 5 0 2 0 0 Z" fill="${isFaulty ? '#475569' : '#7c3aed'}"/>
            <path d="M0 0 C0 6 -5 7 -5 2 C-5 0 -2 0 0 0 Z" fill="${isFaulty ? '#64748b' : '#00f0ff'}"/>
            <path d="M0 0 C-6 0 -7 -5 -2 -5 C0 -5 0 -2 0 0 Z" fill="${isFaulty ? '#475569' : '#7c3aed'}"/>
          </g><circle cx="0" cy="0" r="2" fill="#f8fafc"/></g></svg>`;
      }
      // SSD
      const ledColor = isFaulty ? '#f43f5e' : '#10b981';
      return `<svg viewBox="0 0 64 64" width="100%" height="100%">
        <rect x="8" y="18" width="48" height="28" rx="4" fill="#111827" stroke="${isFaulty ? '#f43f5e' : '#38bdf8'}" stroke-width="2"/>
        <rect x="14" y="24" width="14" height="16" rx="2" fill="#1e293b" stroke="#64748b" stroke-width="1.4"/>
        <rect x="32" y="24" width="12" height="16" rx="2" fill="#1e293b" stroke="#64748b" stroke-width="1.4"/>
        <circle class="${isFaulty ? 'l5-glitch' : ''}" cx="50" cy="26" r="2.5" fill="${ledColor}"/>
        <path d="M56 24 H60 M56 30 H60 M56 36 H60" stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round"/></svg>`;
    }

    // 3 Randomized Real-World BIOS Diagnostic Scenarios (Standard BIOS beep codes)
    const SCENARIOS = [
      {
        code: 'CASE A // NO POST & NO BOOT',
        faults: ['ram', 'ssd'],
        beeps: [150, 150, 150],
        beepText: '3 Short Beeps',
        clues: [
          { part: 'ram', text: '[DRAM LED] 3 Short Beeps • Memory parity fail, black screen' },
          { part: 'ssd', text: '[BOOT LED] "No Boot Device" • M.2 drive missing in UEFI' }
        ],
        healthyNotes: {
          psu: 'PSU is healthy — 12.0V rail steady & fan spinning normally.',
          cpu: 'CPU is healthy — temps steady at 59°C, no core error LED.',
          gpu: 'Gaming GPU is healthy — VGA LED is green & fans spin cleanly.'
        },
        decoys: ['gpu', 'psu']
      },
      {
        code: 'CASE B // BLACK SCREEN & HALT',
        faults: ['gpu', 'cpu'],
        beeps: [450, 150, 150],
        beepText: '1 Long, 2 Short',
        clues: [
          { part: 'gpu', text: '[VGA LED] 1 Long, 2 Short • No video output from PCIe slot' },
          { part: 'cpu', text: '[CPU LED] Instant thermal halt • Core fault at 102°C' }
        ],
        healthyNotes: {
          psu: 'PSU is healthy — stable voltage reaching motherboard.',
          ram: 'DDR5 RAM is healthy — DRAM check passes with green LED.',
          ssd: 'NVMe SSD is healthy — SMART health 98%, boot sector intact.'
        },
        decoys: ['ram', 'ssd']
      },
      {
        code: 'CASE C // POWER DROP & CRASH',
        faults: ['psu', 'ram'],
        beeps: [150, 150, 150],
        beepText: 'Click + 3 Short',
        clues: [
          { part: 'psu', text: '[PWR LED] Relay click & drop • 12V rail sags below 8V' },
          { part: 'ram', text: '[DRAM LED] 3 Short Beeps • Random crash & parity mismatch' }
        ],
        healthyNotes: {
          cpu: 'CPU is healthy — cores respond cleanly on standby test.',
          gpu: 'Gaming GPU is healthy — PCIe link intact, fans unobstructed.',
          ssd: 'NVMe SSD is healthy — drive detected normally in storage bay.'
        },
        decoys: ['cpu', 'ssd']
      }
    ];

    const scenario = SCENARIOS[Math.floor(Math.random() * SCENARIOS.length)];
    const sparesList = [...scenario.faults, ...scenario.decoys].sort(() => Math.random() - 0.5);

    const partState = {};
    PART_ORDER.forEach(id => {
      partState[id] = scenario.faults.includes(id) ? 'faulty' : 'ok';
    });

    let selectedSpareId = null;
    let removedCount = 0;
    let fixedCount = 0;
    let runningPost = false;
    let destroyed = false;
    let activeTimers = [];
    let postInterval = null;
    let beepCtx = null;

    function queueTimeout(fn, ms) {
      const t = setTimeout(() => {
        activeTimers = activeTimers.filter(x => x !== t);
        if (!destroyed) fn();
      }, ms);
      activeTimers.push(t);
      return t;
    }

    container.innerHTML = `
      <div class="l5-shell">
        <section class="l5-main" id="l5-main">
          <div class="l5-top-strip"></div>

          <div class="l5-diag-box">
            <div class="l5-diag-head">
              <span class="l5-case-tag">${scenario.code}</span>
              <button class="l5-beep-btn" id="l5-beep-btn">
                <span class="l5-beep-bars"><i></i><i></i><i></i></span>
                <span>PLAY: ${scenario.beepText}</span>
              </button>
            </div>

            <div class="l5-leds" id="l5-leds"></div>

            <div class="l5-clues" id="l5-clues"></div>
          </div>

          <div class="l5-slots" id="l5-slots"></div>

          <div>
            <div class="l5-prog-track" id="l5-prog-track">
              <div class="l5-prog-fill" id="l5-prog-fill"></div>
            </div>
            <button class="l5-post-btn" id="l5-post-btn">Swap Both Faulty Parts (0 / 2)</button>
          </div>
        </section>

        <section class="l5-dock">
          <div class="l5-dock-head">
            <h2>Repair Bench Spares</h2>
            <span id="l5-count">0 / 2 Fixed</span>
          </div>
          <div class="l5-tray" id="l5-tray"></div>
          <div class="l5-status-note">
            <strong>2-Step Fix:</strong> First tap a faulty part in the PC to unplug it. Then tap its matching fresh spare here and click the empty bay. *(2 extra spares are healthy decoys!)*
          </div>
        </section>
      </div>
    `;

    const mainEl = container.querySelector('#l5-main');
    const ledsEl = container.querySelector('#l5-leds');
    const cluesEl = container.querySelector('#l5-clues');
    const slotsEl = container.querySelector('#l5-slots');
    const trayEl = container.querySelector('#l5-tray');
    const countEl = container.querySelector('#l5-count');
    const postBtn = container.querySelector('#l5-post-btn');
    const beepBtn = container.querySelector('#l5-beep-btn');
    const progTrack = container.querySelector('#l5-prog-track');
    const progFill = container.querySelector('#l5-prog-fill');

    function renderLeds() {
      const order = [
        { key: 'psu', label: 'PWR' },
        { key: 'cpu', label: 'CPU' },
        { key: 'ram', label: 'DRAM' },
        { key: 'gpu', label: 'VGA' },
        { key: 'ssd', label: 'BOOT' }
      ];
      ledsEl.innerHTML = order.map(item => {
        const st = partState[item.key];
        let dotClass = '';
        if (st === 'faulty') dotClass = 'err';
        else if (st === 'empty') dotClass = 'warn';
        return `
          <div class="l5-led-chip">
            <span class="l5-led-dot ${dotClass}"></span>
            <span class="l5-led-name">${item.label}</span>
          </div>`;
      }).join('');
    }

    function renderClues() {
      cluesEl.innerHTML = scenario.clues.map(c => {
        const solved = partState[c.part] === 'fixed';
        return `<div class="l5-clue-line ${solved ? 'solved' : ''}">${solved ? '✓ FIXED: ' : '✕ '}${c.text}</div>`;
      }).join('');
    }

    function renderSlots() {
      slotsEl.innerHTML = '';
      PART_ORDER.forEach(id => {
        const info = PART_INFO[id];
        const st = partState[id];
        const slot = document.createElement('div');
        slot.id = `l5-slot-${id}`;
        slot.className = `l5-slot ${info.wide ? 'wide' : ''}`;

        if (st === 'empty') {
          slot.classList.add('empty-bay');
          if (selectedSpareId) slot.classList.add('target-on');
          slot.innerHTML = `
            <div class="l5-empty-title">+ EMPTY ${info.bayLabel.toUpperCase()}</div>
            <div class="l5-empty-sub">Install fresh ${info.name}</div>`;
        } else if (st === 'fixed') {
          slot.classList.add('fixed-bay');
          slot.innerHTML = `
            <div class="l5-slot-svg">${getPartSvg(id, false)}</div>
            <div class="l5-slot-info">
              <div class="l5-slot-name">${info.name}</div>
              <div class="l5-slot-hint">${info.bayLabel}</div>
              <span class="l5-slot-tag ok">● REPLACED</span>
            </div>`;
        } else {
          const isFaulty = st === 'faulty';
          slot.innerHTML = `
            <div class="l5-slot-svg">${getPartSvg(id, isFaulty)}</div>
            <div class="l5-slot-info">
              <div class="l5-slot-name">${info.name}</div>
              <div class="l5-slot-hint">${info.bayLabel}</div>
              <span class="l5-slot-tag">TAP TO INSPECT</span>
            </div>`;
        }

        slot.addEventListener('dragover', e => e.preventDefault());
        slot.addEventListener('drop', e => {
          e.preventDefault();
          const dragged = e.dataTransfer.getData('text/plain') || selectedSpareId;
          handleSlotClick(id, dragged);
        });
        slot.addEventListener('click', () => handleSlotClick(id, selectedSpareId));
        slotsEl.appendChild(slot);
      });
    }

    function flashSlotError(id) {
      const el = container.querySelector(`#l5-slot-${id}`);
      if (!el) return;
      el.classList.remove('wrong-flash');
      void el.offsetWidth;
      el.classList.add('wrong-flash');
    }

    function handleSlotClick(slotId, spareOverride) {
      if (destroyed || runningPost) return;
      const st = partState[slotId];
      const info = PART_INFO[slotId];

      // Step 2: Placing a fresh spare into an empty bay
      if (st === 'empty') {
        if (!spareOverride) {
          api.toast(`Pick the matching fresh ${info.name} from the Repair Bench below!`);
          return;
        }
        if (spareOverride === slotId) {
          partState[slotId] = 'fixed';
          fixedCount += 1;
          selectedSpareId = null;

          api.addScore(120);
          api.sfx('snap');
          api.vibrate([20, 28, 20]);

          const spareCard = container.querySelector(`#l5-spare-${spareOverride}`);
          if (spareCard) {
            spareCard.classList.remove('selected');
            spareCard.classList.add('used');
          }

          renderLeds();
          renderClues();
          renderSlots();
          countEl.textContent = `${fixedCount} / 2 Fixed`;
          api.toast(`✓ Fresh ${info.name} locked in! ${info.led.toUpperCase()} LED turned green.`, 'success');

          if (fixedCount === 2) {
            mainEl.classList.add('ready-glow');
            postBtn.classList.add('ready');
            postBtn.textContent = '⚡ RUN POST TEST & BOOT OS';
            api.toast('Both faulty parts replaced! Hit RUN POST TEST to verify boot.', 'success');
          } else {
            postBtn.textContent = `Swap Both Faulty Parts (${fixedCount} / 2)`;
          }
        } else {
          api.addMistake(25);
          api.sfx('error');
          api.vibrate([55, 35, 55]);
          flashSlotError(slotId);
          api.toast(`Wrong spare! That empty ${info.bayLabel} needs a fresh ${info.name}.`, 'error');
        }
        return;
      }

      if (st === 'fixed') return;

      // If holding a spare and tapping an occupied bay, remind to unplug first without punishing
      if (spareOverride) {
        if (st === 'faulty') {
          selectedSpareId = null;
          container.querySelectorAll('.l5-card').forEach(c => c.classList.remove('selected'));
          renderSlots();
          api.toast(`Deselected spare — tap the faulty ${info.name} again to unplug it first!`);
        } else {
          api.addMistake(25);
          api.sfx('error');
          api.vibrate([55, 35, 55]);
          flashSlotError(slotId);
          api.toast(scenario.healthyNotes[slotId], 'error');
        }
        return;
      }

      // Step 1: Diagnose & unplug faulty part
      if (st === 'faulty') {
        partState[slotId] = 'empty';
        removedCount += 1;
        api.addScore(100);
        api.sfx('snap');
        api.vibrate([22, 18, 22]);
        renderLeds();
        renderSlots();
        api.toast(`Good catch! Faulty ${info.name} removed (${removedCount}/2 found). Now fit a fresh spare!`, 'success');
      } else {
        api.addMistake(25);
        api.sfx('error');
        api.vibrate([60, 40, 60]);
        flashSlotError(slotId);
        api.toast(scenario.healthyNotes[slotId], 'error');
      }
    }

    function selectSpare(spareId) {
      if (runningPost) return;
      const card = container.querySelector(`#l5-spare-${spareId}`);
      if (!card || card.classList.contains('used')) return;

      if (selectedSpareId === spareId) {
        selectedSpareId = null;
        card.classList.remove('selected');
        renderSlots();
        return;
      }

      container.querySelectorAll('.l5-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      selectedSpareId = spareId;
      api.sfx('select');
      api.vibrate([12]);
      renderSlots();

      if (removedCount === 0) {
        api.toast('Spare selected — first unplug a faulty part inside the PC to open its bay!');
      } else {
        api.toast(`${PART_INFO[spareId].name} spare ready — tap its dashed empty bay!`);
      }
    }

    function playBeepPattern() {
      if (destroyed || beepBtn.classList.contains('playing')) return;
      beepBtn.classList.add('playing');

      let offset = 0;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!beepCtx) beepCtx = new AudioCtx();
        if (beepCtx.state === 'suspended') beepCtx.resume();

        scenario.beeps.forEach(dur => {
          const osc = beepCtx.createOscillator();
          const gain = beepCtx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(780, beepCtx.currentTime + offset / 1000);
          gain.gain.setValueAtTime(0.06, beepCtx.currentTime + offset / 1000);
          gain.gain.setValueAtTime(0.0001, beepCtx.currentTime + (offset + dur) / 1000);
          osc.connect(gain);
          gain.connect(beepCtx.destination);
          osc.start(beepCtx.currentTime + offset / 1000);
          osc.stop(beepCtx.currentTime + (offset + dur + 15) / 1000);
          offset += dur + 180;
        });
      } catch (e) {
        offset = scenario.beeps.reduce((acc, d) => acc + d + 180, 0);
      }

      queueTimeout(() => {
        beepBtn.classList.remove('playing');
      }, offset + 80);
    }

    function runPostTest() {
      if (destroyed || runningPost || fixedCount < 2) return;
      runningPost = true;
      postBtn.classList.remove('ready');
      postBtn.textContent = 'RUNNING UEFI POST...';
      progTrack.classList.add('show');
      api.sfx('select');
      api.vibrate([25]);

      let pct = 0;
      postInterval = setInterval(() => {
        if (destroyed) return;
        pct = Math.min(100, pct + 12);
        progFill.style.width = `${pct}%`;

        if (pct >= 100) {
          clearInterval(postInterval);
          postInterval = null;
          mainEl.classList.remove('ready-glow');
          mainEl.classList.add('repaired');
          api.sfx('boot');
          api.vibrate([40, 30, 80]);

          queueTimeout(() => {
            const fixedNames = scenario.faults.map(id => PART_INFO[id].name).join(' + ');
            api.finish(4, 'PC REPAIRED!', [
              `> DIAGNOSIS... ${scenario.code}`,
              `> REPLACED... ${fixedNames}`,
              '> ALL 5 POST LEDs... GREEN [OK]',
              '> NEXT UP: LEVEL 6 BOSS STREAMER RIG'
            ]);
          }, 380);
        }
      }, 110);
    }

    // Build Repair Bench Spares Tray
    sparesList.forEach(id => {
      const info = PART_INFO[id];
      const card = document.createElement('div');
      card.className = 'l5-card';
      card.id = `l5-spare-${id}`;
      card.draggable = true;
      card.innerHTML = `
        <div class="l5-card-icon">${getPartSvg(id, false)}</div>
        <div class="l5-card-meta">
          <h3>${info.name}</h3>
          <span>${info.spareTag}</span>
        </div>
      `;
      card.addEventListener('dragstart', e => {
        e.dataTransfer.setData('text/plain', id);
        selectSpare(id);
      });
      card.addEventListener('click', () => selectSpare(id));
      trayEl.appendChild(card);
    });

    beepBtn.addEventListener('click', playBeepPattern);
    postBtn.addEventListener('click', runPostTest);

    renderLeds();
    renderClues();
    renderSlots();

    return () => {
      destroyed = true;
      clearInterval(postInterval);
      activeTimers.forEach(t => clearTimeout(t));
      activeTimers = [];
      if (beepCtx) {
        try { beepCtx.close(); } catch (e) {}
        beepCtx = null;
      }
    };
  }
});
