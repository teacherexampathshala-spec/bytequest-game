# ByteQuest // World 1: Hardware Lab

An interactive, mobile-first HTML5/CSS3/Vanilla JS educational game designed to teach Computer Science hardware fundamentals to kids, beginners, and students through hands-on rigs, arcade sorting, BIOS diagnostics, and budget-building challenges.

Built with **zero external dependencies**, **zero image assets** (100% custom inline animated SVG hardware), **Web Audio synthesized sound effects**, and **crash-safe `localStorage` persistence**.

---

## Key Features

- **Dark Cyber-RGB UI:** Responsive portrait-first layout with the active rig at the top and tap-friendly parts in the bottom thumb zone (also supports drag-and-drop and keyboard arrows on desktop).
- **Custom Animated Inline SVGs:** Vector hardware parts drawn directly in code—spinning GPU/PSU cooling fans, pulsing DDR5 RGB RAM strips, animated AIO liquid coolant tubes, and blinking RJ-45 Ethernet link LEDs.
- **Unlockable RGB Case Themes:**
  - **Cyan** (`cyber`) — Unlocked by default
  - **Synth Pink** (`synth`) — Unlocks at `1` total star
  - **Matrix Lime** (`matrix`) — Unlocks at `3` total stars
- **3-Star Mastery & Ranks:** Every level tracks best stars (`0` errors → `3★` **Silicon Architect**, `1–2` errors → `2★` **Rig Technician**, `3+` errors → `1★` **Junior Builder**) with live accuracy and combo streaks.
- **Built-in Audio & Haptics:** Zero external audio files—uses the Web Audio API for select, snap, error, boot, and BIOS beep-code tones (with a global mute toggle) plus subtle mobile vibration via `navigator.vibrate`.
- **Modular Plug-In Architecture:** Each level is an independent `.js` module registered through `BQ.registerLevel(...)`, making it simple to add new levels or edit existing content without touching the core engine.

---

## World 1: Hardware Lab (6 Playable Levels • 18 Max Stars)

| Level | File | Title | Mode | What Players Learn |
| :--- | :--- | :--- | :--- | :--- |
| **01** | `level1.js` | Core Hardware | Assembly | Installing internal components: Motherboard, CPU Core, RGB RAM, NVMe SSD, and 750W Modular PSU |
| **02** | `level2.js` | Rear I/O Ports | Assembly | Connecting external peripherals: 4K Monitor (HDMI/DP), Keyboard (USB 3.0), LAN Cable (RJ-45), Headset (3.5mm), and 3-Pin AC Power |
| **03** | `level3.js` | I/O Speed Sorter | Arcade | Sorting 12 falling devices (6 Input + 6 Output) against ramping drop speeds (`4.8s` down to `2.5s`) with tap buttons or `←`/`→` (`A`/`D`) keys |
| **04** | `level4.js` | Gaming Upgrade | Sequential Build | Solving thermal throttling (`94°C / 42 FPS` → `56°C / 165 FPS`) using real order dependencies: Thermal Paste → AIO Cooler, Dual-Fan Pro GPU → 8-Pin PCIe Power, plus Airflow Fan Kit |
| **05** | `level5.js` | PC Doctor | Diagnostics | Reading debug LEDs (`PWR`, `CPU`, `DRAM`, `VGA`, `BOOT`) and standard BIOS beep codes across 3 randomized fault scenarios (A/B/C), unplugging 2 faulty parts, and fitting fresh spares from a bench with 2 decoys |
| **06** | `level6.js` | BOSS: Streamer PC | Budget Builder | Spec'ing a balanced 1080p 60fps streaming rig (`CPU`, `GPU`, `RAM`, `SSD`, `PSU`) under a strict `$1,000` cap with `50W` base draw, avoiding bottlenecks and keeping `80W+` PSU headroom (`$930` balanced build = `90/100`; `$990` 32GB RAM pro combo = `96/100`) |

---

## Project Structure

```text
bytequest/
├── index.html   # App shell, World 1 map UI, HUD, victory modal & script loader
├── style.css    # Theme variables, responsive grid, glass/RGB UI & keyframe animations
├── art.js       # Shared inline SVG hardware graphics (window.BQ_ART)
├── engine.js    # Core engine (window.BQ): map, audio, haptics, save data & level runner
├── level1.js    # Level 01: Core Hardware (standard assembly config)
├── level2.js    # Level 02: Rear I/O Ports (standard assembly config)
├── level3.js    # Level 03: I/O Speed Sorter (custom arcade module)
├── level4.js    # Level 04: Gaming Upgrade (custom sequential upgrade module)
├── level5.js    # Level 05: PC Doctor (custom BIOS diagnostics module)
├── level6.js    # Level 06: BOSS: Streamer PC (custom budget builder module)
└── README.md    # Documentation & developer guide
```

All filenames are strictly **lowercase** to prevent 404 errors on case-sensitive web hosts such as GitHub Pages and Linux servers.

---

## How to Run Locally or Deploy

No build step, Node.js, or bundler is required.

- **Play Locally:** Keep all files in the same folder and open `index.html` in any modern desktop or mobile browser (or tap **Play** in **Spck Code Editor** / **Acode** on Android).
- **Deploy on GitHub Pages:** Keep the files in the repository root, enable **Settings → Pages → Deploy from branch → `main` / `/ (root)`**, and wait 1–2 minutes for the green Actions check.
- **Package for Web Game Portals (itch.io / CrazyGames / Payhip):** Zip all files directly at the root level (so `index.html` is at the top level inside the `.zip`, not nested in an extra folder).

---

## Developer Guide: Customizing & Adding Levels

### 1. Public Engine API (`window.BQ`)
`engine.js` exposes:
- `BQ.registerLevel(config)` — Plugs a level object into the World Map and unlocks it automatically.
- `BQ.boot()`, `BQ.openMenu()`, `BQ.restartLevel()`, `BQ.toggleSound()`, `BQ.selectTheme(id)`, `BQ.powerOnRig()`, `BQ.handleModalNext()`.

### 2. Adding a Standard Assembly Level
Create `level7.js` using the declarative schema and register it with `BQ.registerLevel({ ... })`:

```javascript
BQ.registerLevel({
  slot: 6, // Zero-based map slot index
  id: 'l7',
  num: '07',
  title: 'Example Rig',
  subtitle: 'Subtitle',
  mapDesc: 'Short card description for the World Map.',
  rearMode: false,
  cabinetLabel: 'CHASSIS HEADER',
  dockTitle: 'Parts Tray',
  introToast: 'One-line opening instruction.',
  bootBtnReady: '⚡ POWER ON',
  winHeadline: 'ONLINE!',
  biosLines: ['> CHECK 1... OK', '> CHECK 2... OK'],
  parts: [
    {
      id: 'motherboard', // Must match a key in BQ_ART unless artKey is set
      name: 'Motherboard',
      tag: 'Short descriptor',
      slotTitle: 'Bay Title',
      slotHint: 'Hint text',
      wide: true,
      winLine: 'Correct placement message.',
      errLine: 'Wrong placement hint.'
    }
  ]
});
```

### 3. Adding a Custom Mini-Game Level
Set `type: 'custom'` and implement `mount(container, api)` returning an optional cleanup function (called automatically when restarting or returning to the map):

```javascript
BQ.registerLevel({
  slot: 6,
  id: 'l7',
  num: '07',
  title: 'Custom Lab',
  subtitle: 'Interactive Mode',
  mapDesc: 'Short description.',
  type: 'custom',
  introToast: 'Opening instruction.',
  mount(container, api) {
    // api.addScore(pts)
    // api.addMistake(penalty = 25)
    // api.toast(message, 'normal' | 'success' | 'error')
    // api.sfx('select' | 'snap' | 'error' | 'boot')
    // api.vibrate(pattern)
    // api.finish(totalItems, headline, biosLines)

    return () => {
      // Clear intervals, timeouts, animation frames & event listeners here
    };
  }
});
```

### 4. Loading the New File
Append one script tag below `level6.js` inside `index.html`:

```html
<script src="level7.js"></script>
```

### 5. Local Storage Keys & Resetting Progress
Progress is stored client-side with crash-safe `try/catch` guards:
- `bytequest_w1_stars` — JSON object mapping level IDs (`l1`–`l6`) to best star counts (`1`–`3`)
- `bytequest_theme` — Active RGB theme ID (`cyber`, `synth`, or `matrix`)

To reset progress during testing, clear site storage or delete those keys in browser DevTools.

### 6. Customizing Themes
Edit the CSS custom properties (`--accent`, `--accent-2`, `--accent-glow`, `--bg-dark`) in `style.css` under `:root`, `body[data-theme="synth"]`, and `body[data-theme="matrix"]`.

---

## Tech Stack

- **HTML5** (semantic markup + responsive viewport)
- **CSS3** (CSS Grid, Flexbox, CSS custom properties, backdrop blur & keyframe animations)
- **Vanilla JavaScript (ES6+)** (IIFE module pattern, `requestAnimationFrame`, Web Audio API, Vibration API, `localStorage`)
- **Inline SVG** (resolution-independent animated hardware vectors)

---

## Browser & Device Compatibility

- Tested design targets: modern mobile Chrome/Safari (portrait touch mode) and desktop Chrome/Edge/Firefox (mouse drag-and-drop + keyboard controls in Level 3).
- Audio cues gracefully fall back if browser autoplay policies block `AudioContext`, and `localStorage` calls fall back safely in restricted preview iframes.

---

## Planned Roadmap

- **World 2 — Binary & Logic (Levels 7–12):** 4-Bit & 8-Bit Binary Switches, Hex Colour Decoder, Logic Gates (`AND`, `OR`, `NOT`, `XOR`, `NAND`), and Firewall Circuit Override.
- **World 3 — Cyber & Networks (Levels 13–18):** LAN/WAN Routing, IP & Ports Packet Control, Cipher Vault, Phishing Defense, Load Balancer & DDoS Boss.
- **World 4 — Code & Algorithms (Levels 19–24):** Stack (LIFO), Queue (FIFO), Visual Sorting, Binary Search, CPU Scheduling & Final Mini-OS Boss.
- **Bonus Mode:** 60-Second Blitz Speedrun with local high scores.

---

## Credits & License

**Created by:** Vivaan Singh

**License:** All Rights Reserved. This repository's source code, inline SVG assets, and level designs may not be redistributed, resold, or republished as a competing product without explicit written permission from the author.
