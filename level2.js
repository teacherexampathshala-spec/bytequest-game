BQ.registerLevel({
  slot: 1,
  id: 'l2',
  num: '02',
  title: 'Rear I/O Ports',
  subtitle: 'External Peripherals & Cables',
  mapDesc: 'Wire the 4K Monitor, Keyboard, LAN Ethernet, Headset & AC Power.',
  rearMode: true,
  cabinetLabel: 'REAR I/O SHIELD // EXTERNAL PORTS',
  dockTitle: 'External Cables & Devices',
  introToast: 'Plug each external device below into its matching port on the back of the PC!',
  bootBtnReady: '🚀 TEST ALL PORTS & LAUNCH OS',
  winHeadline: 'SETUP READY!',
  biosLines: [
    '> GPU HDMI 2.1... 4K 144Hz LOCKED',
    '> USB 3.0 HID... KEYBOARD ACTIVE',
    '> RJ-45 ETHERNET... 1 Gbps ONLINE',
    '> HD AUDIO 3.5mm... STEREO READY'
  ],
  parts: [
    {
      id: 'monitor', name: '4K Monitor', tag: 'Video Output Cable',
      slotTitle: 'HDMI / DisplayPort', slotHint: 'GPU video output', wide: true,
      winLine: '4K signal live! HDMI carries high-speed video from the GPU to your screen.',
      errLine: 'No display there! Plug the Monitor into the wide HDMI / DisplayPort.'
    },
    {
      id: 'keyboard', name: 'RGB Keyboard', tag: 'Input Peripheral',
      slotTitle: 'USB 3.0 Port', slotHint: 'Universal Serial Bus', wide: false,
      winLine: 'Connected! USB ports send your keystrokes and mouse clicks to the CPU.',
      errLine: 'Wrong socket! Keyboards and mice plug into the USB 3.0 Port.'
    },
    {
      id: 'ethernet', name: 'LAN Cable', tag: 'Wired Internet',
      slotTitle: 'RJ-45 Ethernet Port', slotHint: 'Low-ping network', wide: false,
      winLine: 'Link active! Wired Ethernet gives ultra-stable, low-ping internet.',
      errLine: 'No network there! Look for the square RJ-45 Ethernet Port.'
    },
    {
      id: 'headset', name: 'Gaming Headset', tag: 'Audio & Mic',
      slotTitle: '3.5mm Audio Jack', slotHint: 'Sound output & mic', wide: false,
      winLine: 'Audio crisp! The 3.5mm jack routes sound waves straight to your ears.',
      errLine: 'Check the audio icons—plug the Headset into the 3.5mm Audio Jack.'
    },
    {
      id: 'acpower', name: 'AC Power Cord', tag: 'Wall Mains Input',
      slotTitle: '3-Pin AC Inlet', slotHint: 'Rear PSU socket', wide: false,
      winLine: 'Mains live! The 3-pin cable delivers grounded electricity to the PSU.',
      errLine: 'Dangerous fit! The AC Power Cord only fits the 3-Pin AC Inlet.'
    }
  ]
});
