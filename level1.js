BQ.registerLevel({
  slot: 0,
  id: 'l1',
  num: '01',
  title: 'Core Hardware',
  subtitle: 'Inside the PC Chassis',
  mapDesc: 'Install Motherboard, CPU, RGB RAM, NVMe SSD & PSU inside the rig.',
  rearMode: false,
  cabinetLabel: 'ATX RGB CHASSIS // INTERNAL BAY',
  dockTitle: 'Internal Hardware Tray',
  introToast: 'Tap a hardware part below, then tap its matching bay inside the PC!',
  bootBtnReady: '⚡ POWER ON & BOOT RIG',
  winHeadline: 'RIG ONLINE!',
  biosLines: [
    '> POST CHECK... PASSED [100%]',
    '> CPU + DDR5 RGB RAM... SYNCED',
    '> NVMe BOOT DRIVE... DETECTED',
    '> COOLING FAN SPEED... 2400 RPM'
  ],
  parts: [
    {
      id: 'motherboard', name: 'Motherboard', tag: 'Main Circuit Spine',
      slotTitle: 'ATX Backplate Bay', slotHint: 'Connects all hardware', wide: true,
      winLine: 'Locked in! The Motherboard links every chip on one circuit grid.',
      errLine: 'Wrong bay! The Motherboard needs the wide ATX Backplate at the top.'
    },
    {
      id: 'cpu', name: 'CPU Core', tag: 'Logic Processor',
      slotTitle: 'CPU Socket', slotHint: 'The system brain', wide: false,
      winLine: 'Clean snap! The CPU executes billions of instructions per second.',
      errLine: 'Careful! Match the CPU pins to the dedicated CPU Socket.'
    },
    {
      id: 'ram', name: 'RGB RAM', tag: 'High-Speed Memory',
      slotTitle: 'DIMM Memory Slot', slotHint: 'Active apps & games', wide: false,
      winLine: 'RAM synced! It feeds active game data straight to your CPU.',
      errLine: 'Not there! RAM clicks into the DIMM Memory Slot.'
    },
    {
      id: 'ssd', name: 'NVMe SSD', tag: 'Flash Storage',
      slotTitle: 'M.2 Storage Bay', slotHint: 'Saves OS & files', wide: false,
      winLine: 'Solid! Your NVMe SSD saves games and boots the OS in seconds.',
      errLine: 'Check the label—files belong inside the M.2 Storage Bay.'
    },
    {
      id: 'psu', name: 'Power Supply', tag: '750W Modular PSU',
      slotTitle: 'PSU Power Shroud', slotHint: 'Electricity & cooling', wide: false,
      winLine: 'Juice ready! The PSU converts wall AC power into clean DC voltage.',
      errLine: 'No power there! Mount the PSU inside the Power Shroud bay.'
    }
  ]
});
