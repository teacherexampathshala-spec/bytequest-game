window.BQ_ART = {
  motherboard: `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <rect x="6" y="6" width="52" height="52" rx="6" fill="#0f172a" stroke="#00f0ff" stroke-width="2.2"/>
      <path d="M14 18 H26 V26 M48 16 V34 H38 M16 48 H34 V40" stroke="#0ea5e9" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <rect x="22" y="20" width="16" height="16" rx="2" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/>
      <rect x="44" y="14" width="4" height="22" rx="1" fill="#7c3aed"/>
      <rect x="50" y="14" width="4" height="22" rx="1" fill="#7c3aed"/>
      <rect x="14" y="44" width="28" height="5" rx="1.5" fill="#334155" stroke="#94a3b8" stroke-width="1"/>
      <circle cx="11" cy="11" r="2" fill="#fbbf24"/><circle cx="53" cy="11" r="2" fill="#fbbf24"/>
      <circle cx="11" cy="53" r="2" fill="#fbbf24"/><circle cx="53" cy="53" r="2" fill="#fbbf24"/>
    </svg>`,
  cpu: `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <g stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round">
        <line x1="20" y1="8" x2="20" y2="14"/><line x1="28" y1="8" x2="28" y2="14"/>
        <line x1="36" y1="8" x2="36" y2="14"/><line x1="44" y1="8" x2="44" y2="14"/>
        <line x1="20" y1="50" x2="20" y2="56"/><line x1="28" y1="50" x2="28" y2="56"/>
        <line x1="36" y1="50" x2="36" y2="56"/><line x1="44" y1="50" x2="44" y2="56"/>
        <line x1="8" y1="20" x2="14" y2="20"/><line x1="8" y1="28" x2="14" y2="28"/>
        <line x1="8" y1="36" x2="14" y2="36"/><line x1="8" y1="44" x2="14" y2="44"/>
        <line x1="50" y1="20" x2="56" y2="20"/><line x1="50" y1="28" x2="56" y2="28"/>
        <line x1="50" y1="36" x2="56" y2="36"/><line x1="50" y1="44" x2="56" y2="44"/>
      </g>
      <rect x="14" y="14" width="36" height="36" rx="5" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
      <rect x="21" y="21" width="22" height="22" rx="3" fill="#0f172a" stroke="#00f0ff" stroke-width="2"/>
      <circle cx="32" cy="32" r="4" fill="#00f0ff"/>
    </svg>`,
  ram: `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <rect class="ram-rgb-bar" x="8" y="15" width="48" height="6" rx="3" fill="#a855f7"/>
      <rect x="8" y="21" width="48" height="23" rx="3" fill="#1e293b" stroke="#475569" stroke-width="1.8"/>
      <rect x="14" y="26" width="8" height="12" rx="1.5" fill="#0f172a"/>
      <rect x="28" y="26" width="8" height="12" rx="1.5" fill="#0f172a"/>
      <rect x="42" y="26" width="8" height="12" rx="1.5" fill="#0f172a"/>
      <path d="M12 44 V49 M17 44 V49 M22 44 V49 M27 44 V49 M37 44 V49 M42 44 V49 M47 44 V49 M52 44 V49" stroke="#fbbf24" stroke-width="2.5"/>
    </svg>`,
  ssd: `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <rect x="8" y="18" width="48" height="28" rx="4" fill="#111827" stroke="#38bdf8" stroke-width="2"/>
      <rect x="14" y="24" width="14" height="16" rx="2" fill="#1e293b" stroke="#64748b" stroke-width="1.4"/>
      <rect x="32" y="24" width="12" height="16" rx="2" fill="#1e293b" stroke="#64748b" stroke-width="1.4"/>
      <circle cx="50" cy="26" r="2.2" fill="#10b981"/>
      <path d="M56 24 H60 M56 30 H60 M56 36 H60" stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,
  psu: `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <rect x="8" y="10" width="48" height="44" rx="6" fill="#0f172a" stroke="#64748b" stroke-width="2.2"/>
      <circle cx="32" cy="32" r="16" fill="#020617" stroke="#334155" stroke-width="2"/>
      <g class="fan-blades">
        <path d="M32 32 C32 22, 41 20, 42 26 C43 30, 36 32, 32 32 Z" fill="#00f0ff"/>
        <path d="M32 32 C42 32, 44 41, 38 42 C34 43, 32 36, 32 32 Z" fill="#7c3aed"/>
        <path d="M32 32 C32 42, 23 44, 22 38 C21 34, 28 32, 32 32 Z" fill="#00f0ff"/>
        <path d="M32 32 C22 32, 20 23, 26 22 C30 21, 32 28, 32 32 Z" fill="#7c3aed"/>
      </g>
      <circle cx="32" cy="32" r="4" fill="#f8fafc"/>
    </svg>`,
  monitor: `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <rect x="7" y="10" width="50" height="33" rx="4" fill="#0f172a" stroke="#00f0ff" stroke-width="2.2"/>
      <rect class="screen-glow" x="11" y="14" width="42" height="25" rx="2" fill="#1e293b"/>
      <path d="M16 32 L25 22 L33 28 L42 18 L48 25" stroke="#00f0ff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="28" y="43" width="8" height="7" fill="#475569"/>
      <rect x="20" y="50" width="24" height="4" rx="2" fill="#94a3b8"/>
    </svg>`,
  keyboard: `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <rect x="6" y="18" width="52" height="28" rx="5" fill="#0f172a" stroke="#38bdf8" stroke-width="2.2"/>
      <g fill="#1e293b" stroke="#7c3aed" stroke-width="1">
        <rect x="11" y="23" width="6" height="5" rx="1"/><rect x="19" y="23" width="6" height="5" rx="1"/>
        <rect x="27" y="23" width="6" height="5" rx="1"/><rect x="35" y="23" width="6" height="5" rx="1"/>
        <rect x="43" y="23" width="10" height="5" rx="1"/>
        <rect x="11" y="30" width="8" height="5" rx="1"/><rect x="21" y="30" width="6" height="5" rx="1"/>
        <rect x="29" y="30" width="6" height="5" rx="1"/><rect x="37" y="30" width="16" height="5" rx="1"/>
      </g>
      <rect class="ram-rgb-bar" x="18" y="38" width="28" height="4" rx="1.5" fill="#00f0ff"/>
    </svg>`,
  ethernet: `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <rect x="16" y="10" width="32" height="28" rx="4" fill="#1e293b" stroke="#38bdf8" stroke-width="2.2"/>
      <rect x="23" y="14" width="18" height="10" rx="2" fill="#0f172a"/>
      <path d="M26 14 V20 M30 14 V20 M34 14 V20 M38 14 V20" stroke="#fbbf24" stroke-width="2"/>
      <circle class="net-blink" cx="21" cy="32" r="2.6" fill="#22c55e"/>
      <circle class="net-blink" cx="43" cy="32" r="2.6" fill="#fbbf24"/>
      <path d="M27 38 H37 V46 H27 Z" fill="#475569"/>
      <line x1="32" y1="46" x2="32" y2="56" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
  headset: `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <path d="M14 34 C14 18, 50 18, 50 34" stroke="#a855f7" stroke-width="4" fill="none" stroke-linecap="round"/>
      <rect x="9" y="30" width="10" height="18" rx="4" fill="#1e293b" stroke="#00f0ff" stroke-width="2"/>
      <rect x="45" y="30" width="10" height="18" rx="4" fill="#1e293b" stroke="#00f0ff" stroke-width="2"/>
      <path d="M14 48 Q20 56 32 54" stroke="#94a3b8" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <circle cx="33" cy="54" r="3" fill="#ff2a85"/>
    </svg>`,
  acpower: `
    <svg viewBox="0 0 64 64" width="100%" height="100%">
      <rect x="14" y="12" width="36" height="28" rx="5" fill="#0f172a" stroke="#f59e0b" stroke-width="2.2"/>
      <rect x="29" y="17" width="6" height="8" rx="1" fill="#fbbf24"/>
      <rect x="20" y="27" width="6" height="8" rx="1" fill="#fbbf24"/>
      <rect x="38" y="27" width="6" height="8" rx="1" fill="#fbbf24"/>
      <path d="M27 40 H37 V48 H27 Z" fill="#475569"/>
      <line x1="32" y1="48" x2="32" y2="57" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
    </svg>`
};
