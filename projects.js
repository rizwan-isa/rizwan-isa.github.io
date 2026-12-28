/*
 * Rizwan Isa | Engineering Services — portfolio data
 * ---------------------------------------------------
 * The page renders every project from this file. To add or update a project,
 * edit PROJECTS only; index.html does not need to change.
 *
 * Fields
 *   id        Blueprint number from plan.md (1–20) or the Batch 3 board number (21–26).
 *   slug      Folder name under assets/projects/<slug>/.
 *   status    "ready"   → shown in the showcase (needs a populated 3D cover).
 *             "planned" → hidden on the public page; listed only in preview mode
 *                         (open index.html?preview=1) as an "in preparation" card.
 *   featured  true → larger card at the top of the showcase.
 *   category  One or more of: esp32 | edge-ai | home | motor | stm32 | dfm
 *   gallery   Multi-image gallery. Each entry:
 *               { slot, src, alt, caption }
 *             slot is one of GALLERY_SLOTS below. Leave src empty ("") for a
 *             view that is not rendered yet: it is skipped on the public page
 *             and shown as a dashed placeholder in preview mode.
 *             Drop finished files into assets/projects/<slug>/ using the slot
 *             file names and fill in src, e.g.
 *               assets/projects/17-cm5-edge-ai/04-copper.webp
 *
 * Rules: zero client IP. Never name or show past employers or clients.
 * No third-party citations or upstream project names in titles or copy.
 */

window.GALLERY_SLOTS = [
  { slot: "hero",       file: "01-hero.webp",       label: "Hero cover · populated 3D" },
  { slot: "view-top",   file: "02-3d-top.webp",     label: "Populated 3D · top view" },
  { slot: "view-angle", file: "03-3d-angle.webp",   label: "Populated 3D · bottom / close-up angle" },
  { slot: "copper",     file: "04-copper.webp",     label: "2D multilayer copper routing" },
  { slot: "schematic",  file: "05-schematic.webp",  label: "Schematic sheet" },
  { slot: "dfm",        file: "06-dfm.webp",        label: "JLCPCB production / DFM package" }
];

window.PROJECTS = [
  {
    id: 5,
    slug: "05-esp32s3",
    status: "ready",
    featured: true,
    title: "ESP32-S3 4-Layer Board, Populated and Reviewed",
    kicker: "ESP32-S3 · 4-layer",
    category: ["esp32", "dfm"],
    summary: "36 × 60 mm, 4-layer ESP32-S3 board. Review covered USB-C, ESD, power, the RF feed, and the Gerber, BOM and CPL package.",
    specs: [
      ["MCU", "ESP32-S3 QFN"],
      ["Stack", "4 layers, 1.6 mm"],
      ["Size", "36 × 60 mm"],
      ["Interfaces", "USB-C, U.FL, headers, buttons"],
    ],
    tags: ["ESP32-S3", "4-layer", "USB-C", "ESP-IDF bring-up", "JLCPCB outputs"],
    gallery: [
      { slot: "hero", src: "assets/projects/05-esp32s3/01-hero.webp", alt: "Populated 3D view of the ESP32-S3 4-layer board with USB-C, buttons and headers", caption: "Populated 3D assembly view" },
      { slot: "view-top", src: "assets/projects/05-esp32s3/02-3d-top.webp", alt: "", caption: "" },
      { slot: "view-angle", src: "", alt: "", caption: "" },
      { slot: "copper", src: "assets/projects/05-esp32s3/04-copper.webp", alt: "", caption: "" },
      { slot: "schematic", src: "", alt: "", caption: "" },
      { slot: "dfm", src: "assets/projects/05-esp32s3/06-dfm.webp", alt: "", caption: "" },
    ]
  },
  {
    id: 11,
    slug: "11-rp2040-motor-driver",
    status: "ready",
    featured: true,
    title: "Dual Brushless Motor Driver Module",
    kicker: "RP2040 · Motor driver",
    category: ["motor"],
    summary: "Motor driver module with MOSFET half-bridges and gate drive, bulk capacitors, high-current pads, power connector and motor outputs.",
    specs: [
      ["Controller", "RP2040"],
      ["Stage", "MOSFET half-bridges and gate drive"],
      ["Power", "Bulk capacitors, high-current pads"],
      ["Outputs", "Power connector and motor outputs"],
    ],
    tags: ["RP2040", "Brushless", "Half-bridge", "Gate drive"],
    gallery: [
      { slot: "hero", src: "assets/projects/11-rp2040-motor-driver/01-hero.webp", alt: "Populated 3D view of the dual brushless motor driver module", caption: "Populated 3D assembly view" },
      { slot: "view-top", src: "assets/projects/11-rp2040-motor-driver/02-3d-top.webp", alt: "", caption: "" },
      { slot: "view-angle", src: "", alt: "", caption: "" },
      { slot: "copper", src: "assets/projects/11-rp2040-motor-driver/04-copper.webp", alt: "", caption: "" },
      { slot: "schematic", src: "", alt: "", caption: "" },
      { slot: "dfm", src: "assets/projects/11-rp2040-motor-driver/06-dfm.webp", alt: "", caption: "" },
    ]
  },
  {
    id: 14,
    slug: "14-stm32h7-lorawan-node",
    status: "ready",
    featured: true,
    title: "STM32H7 LoRaWAN Environmental Node",
    kicker: "STM32H7 · LoRaWAN",
    category: ["stm32", "esp32"],
    summary: "4-layer environmental sensor node built around an STM32H743, with a RAK3172 LoRaWAN module, an ESP32-C3 for Wi-Fi and BLE, USB-C, battery charging and microSD logging.",
    specs: [
      ["MCU", "STM32H743ZI (LQFP-144)"],
      ["Radio", "RAK3172 LoRaWAN + ESP32-C3"],
      ["Stack", "4 layers, 1.6 mm"],
      ["Interfaces", "USB-C, SMA, microSD, screw terminals, headers"],
    ],
    tags: ["STM32H7", "LoRaWAN", "ESP32-C3", "Environmental sensing", "4-layer"],
    gallery: [
      { slot: "hero", src: "assets/projects/14-stm32h7-lorawan-node/01-hero.webp", alt: "Populated 3D view of the STM32H7 LoRaWAN environmental sensor node", caption: "Populated 3D assembly view" },
      { slot: "view-top", src: "assets/projects/14-stm32h7-lorawan-node/02-3d-top.webp", alt: "", caption: "" },
      { slot: "view-angle", src: "", alt: "", caption: "" },
      { slot: "copper", src: "assets/projects/14-stm32h7-lorawan-node/04-copper.webp", alt: "", caption: "" },
      { slot: "schematic", src: "", alt: "", caption: "" },
      { slot: "dfm", src: "assets/projects/14-stm32h7-lorawan-node/06-dfm.webp", alt: "", caption: "" },
    ]
  },
  {
    id: 15,
    slug: "15-cm4-smarthome-gateway",
    status: "ready",
    featured: true,
    title: "CM4 Smart-Home Gateway",
    kicker: "CM4 · Home automation",
    category: ["home", "edge-ai"],
    summary: "Multilayer Raspberry Pi CM4 gateway carrier for home automation, with Zigbee, Thread, LoRa and wM-Bus radio modules, NVMe storage, PoE Ethernet, RS485 and USB.",
    specs: [
      ["Module", "Raspberry Pi CM4"],
      ["Radios", "Zigbee, Thread, LoRa, wM-Bus, ESP32-C3"],
      ["Stack", "4 copper layers"],
      ["I/O", "PoE Ethernet, NVMe, USB hub, RS485, terminal blocks"],
    ],
    tags: ["CM4", "Home automation", "Zigbee", "Thread", "LoRa", "PoE", "NVMe"],
    gallery: [
      { slot: "hero", src: "assets/projects/15-cm4-smarthome-gateway/01-hero.webp", alt: "Populated 3D view of the CM4 smart-home gateway carrier", caption: "Populated 3D assembly view" },
      { slot: "view-top", src: "assets/projects/15-cm4-smarthome-gateway/02-3d-top.webp", alt: "", caption: "" },
      { slot: "view-angle", src: "", alt: "", caption: "" },
      { slot: "copper", src: "assets/projects/15-cm4-smarthome-gateway/04-copper.webp", alt: "", caption: "" },
      { slot: "schematic", src: "", alt: "", caption: "" },
      { slot: "dfm", src: "assets/projects/15-cm4-smarthome-gateway/06-dfm.webp", alt: "", caption: "" },
    ]
  },
  {
    id: 16,
    slug: "16-voice-ai-satellite",
    status: "ready",
    featured: true,
    title: "Voice AI Satellite",
    kicker: "Voice AI · ESP32-S3",
    category: ["home", "esp32"],
    summary: "4-layer ESP32-S3 voice board with an XMOS XU316 audio processor, dual MEMS microphones, a 12-LED WS2812 ring, speaker output, USB-C and a 3.5 mm audio jack.",
    specs: [
      ["MCU", "ESP32-S3 + XMOS XU316"],
      ["Audio", "Dual MEMS microphones, speaker output, 3.5 mm jack"],
      ["Stack", "4 layers, 1.6 mm"],
      ["Size", "78 × 59 mm"],
    ],
    tags: ["ESP32-S3", "XMOS XU316", "Voice AI", "MEMS microphones", "LED ring"],
    gallery: [
      { slot: "hero", src: "assets/projects/16-voice-ai-satellite/01-hero.webp", alt: "Populated 3D view of the Voice AI Satellite board with LED ring and dual MEMS microphones", caption: "Populated 3D assembly view" },
      { slot: "view-top", src: "assets/projects/16-voice-ai-satellite/02-3d-top.webp", alt: "", caption: "" },
      { slot: "view-angle", src: "", alt: "", caption: "" },
      { slot: "copper", src: "assets/projects/16-voice-ai-satellite/04-copper.webp", alt: "", caption: "" },
      { slot: "schematic", src: "", alt: "", caption: "" },
      { slot: "dfm", src: "assets/projects/16-voice-ai-satellite/06-dfm.webp", alt: "", caption: "" },
    ]
  },
  {
    id: 17,
    slug: "17-cm5-edge-ai",
    status: "ready",
    featured: true,
    title: "6-Layer CM5 Edge-AI Carrier",
    kicker: "CM5 · Edge AI",
    category: ["edge-ai"],
    summary: "6-layer Raspberry Pi CM5 carrier with USB-C, Ethernet, PoE parts and expansion connectors, shown as a populated 3D assembly.",
    specs: [
      ["Module", "Raspberry Pi CM5"],
      ["Stack", "6 copper layers"],
      ["Power", "USB-C, PoE parts"],
      ["I/O", "Ethernet, NVMe, expansion connectors"],
    ],
    tags: ["CM5", "6-layer", "Edge AI", "USB-C", "Ethernet", "PoE"],
    gallery: [
      { slot: "hero", src: "assets/projects/17-cm5-edge-ai/01-hero.webp", alt: "Populated 3D view of the 6-layer CM5 carrier with the CM5 module beside it", caption: "Populated 3D assembly view" },
      { slot: "view-top", src: "assets/projects/17-cm5-edge-ai/02-3d-top.webp", alt: "", caption: "" },
      { slot: "view-angle", src: "", alt: "", caption: "" },
      { slot: "copper", src: "assets/projects/17-cm5-edge-ai/04-copper.webp", alt: "", caption: "" },
      { slot: "schematic", src: "assets/projects/17-cm5-edge-ai/05-schematic.webp", alt: "", caption: "" },
      { slot: "dfm", src: "assets/projects/17-cm5-edge-ai/06-dfm.webp", alt: "", caption: "" },
    ]
  },
  {
    id: 19,
    slug: "19-foc-bldc",
    status: "ready",
    featured: true,
    title: "650 W FOC BLDC Motor Controller",
    kicker: "FOC · Motor control",
    category: ["motor"],
    summary: "650 W BLDC controller with FOC support: three-phase MOSFET power stage, phase current sensing, bulk capacitors, gate drivers and controller module.",
    specs: [
      ["Power", "650 W BLDC, FOC support"],
      ["Stage", "Three-phase MOSFET bridge"],
      ["Sensing", "Phase current sensing"],
      ["Support", "Bulk capacitors, gate drivers, connectors"],
    ],
    tags: ["BLDC", "FOC", "Power stage", "Current sensing", "Robotics"],
    gallery: [
      { slot: "hero", src: "assets/projects/19-foc-bldc/01-hero.webp", alt: "Populated 3D view of the 650 W FOC BLDC motor controller", caption: "Populated 3D assembly view" },
      { slot: "view-top", src: "assets/projects/19-foc-bldc/02-3d-top.webp", alt: "", caption: "" },
      { slot: "view-angle", src: "", alt: "", caption: "" },
      { slot: "copper", src: "assets/projects/19-foc-bldc/04-copper.webp", alt: "", caption: "" },
      { slot: "schematic", src: "assets/projects/19-foc-bldc/05-schematic.webp", alt: "", caption: "" },
      { slot: "dfm", src: "assets/projects/19-foc-bldc/06-dfm.webp", alt: "", caption: "" },
    ]
  },
  {
    id: 4,
    slug: "04-obd2-canfd-dongle",
    status: "ready",
    featured: true,
    title: "OBD-II CAN-FD Diagnostic Dongle",
    kicker: "OBD-II · CAN-FD",
    category: ["esp32", "dfm"],
    summary: "Compact 4-layer automotive diagnostic and telemetry board with an ESP32-C5, a TCAN3414 CAN-FD transceiver, CAN-FD ESD protection, input fuse and OBD-II header.",
    specs: [
      ["MCU", "ESP32-C5"],
      ["Bus", "TCAN3414 CAN-FD transceiver"],
      ["Stack", "4 layers, 1.0 mm"],
      ["Interfaces", "OBD-II header, USB header, status LEDs"],
    ],
    tags: ["ESP32-C5", "CAN-FD", "OBD-II", "Automotive", "Diagnostics"],
    gallery: [
      { slot: "hero", src: "assets/projects/04-obd2-canfd-dongle/01-hero.webp", alt: "Populated 3D view of the OBD-II CAN-FD diagnostic dongle", caption: "Populated 3D assembly view" },
      { slot: "view-top", src: "assets/projects/04-obd2-canfd-dongle/02-3d-top.webp", alt: "", caption: "" },
      { slot: "view-angle", src: "", alt: "", caption: "" },
      { slot: "copper", src: "assets/projects/04-obd2-canfd-dongle/04-copper.webp", alt: "", caption: "" },
      { slot: "schematic", src: "", alt: "", caption: "" },
      { slot: "dfm", src: "assets/projects/04-obd2-canfd-dongle/06-dfm.webp", alt: "", caption: "" },
    ]
  },

  {
    id: 21,
    slug: "21-matter-thread-gateway",
    status: "ready",
    featured: true,
    title: "8-Layer Matter & Thread Smart-Home Gateway",
    kicker: "Matter · Thread gateway",
    category: ["home", "edge-ai", "dfm"],
    summary: "8-layer Linux smart-home gateway built around an AM6231 processor with DDR4 and eMMC, an MGM240P Matter and Thread radio, Ethernet, USB and user buttons, 83.7 × 80.3 mm.",
    specs: [
      ["Processor", "AM6231 with DDR4 and eMMC"],
      ["Radio", "MGM240P Matter / Thread"],
      ["Stack", "8 layers, 1.0 mm"],
      ["Size", "83.7 × 80.3 mm"],
    ],
    tags: ["AM6231", "MGM240P", "Matter", "Thread", "8-layer", "Ethernet"],
    gallery: [
      { slot: "hero", src: "assets/projects/21-matter-thread-gateway/01-hero.webp", alt: "Populated 3D view of the 8-layer Matter and Thread smart-home gateway", caption: "Populated 3D assembly view" },
      { slot: "view-top", src: "assets/projects/21-matter-thread-gateway/02-3d-top.webp", alt: "", caption: "" },
      { slot: "view-angle", src: "", alt: "", caption: "" },
      { slot: "copper", src: "assets/projects/21-matter-thread-gateway/04-copper.webp", alt: "", caption: "" },
      { slot: "schematic", src: "", alt: "", caption: "" },
      { slot: "dfm", src: "assets/projects/21-matter-thread-gateway/06-dfm.webp", alt: "", caption: "" },
    ]
  },
  {
    id: 22,
    slug: "22-ethernet-switch-8port",
    status: "ready",
    featured: true,
    title: "4-Layer 8-Port Managed Ethernet Switch",
    kicker: "KSZ8997 · Managed switch",
    category: ["edge-ai", "dfm"],
    summary: "4-layer managed Ethernet switch built around a KSZ8997 switch IC, with eight RJ45 ports, a DC barrel jack and power circuitry, 162.1 × 90.1 mm.",
    specs: [
      ["Switch IC", "KSZ8997 managed switch"],
      ["Ports", "8 × RJ45"],
      ["Stack", "4 layers, 1.6 mm"],
      ["Size", "162.1 × 90.1 mm"],
    ],
    tags: ["KSZ8997", "8-port Ethernet", "Managed switch", "RJ45", "4-layer"],
    gallery: [
      { slot: "hero", src: "assets/projects/22-ethernet-switch-8port/01-hero.webp", alt: "Populated 3D view of the 4-layer 8-port managed Ethernet switch with eight RJ45 ports", caption: "Populated 3D assembly view" },
      { slot: "view-top", src: "assets/projects/22-ethernet-switch-8port/02-3d-top.webp", alt: "", caption: "" },
      { slot: "view-angle", src: "", alt: "", caption: "" },
      { slot: "copper", src: "assets/projects/22-ethernet-switch-8port/04-copper.webp", alt: "", caption: "" },
      { slot: "schematic", src: "", alt: "", caption: "" },
      { slot: "dfm", src: "assets/projects/22-ethernet-switch-8port/06-dfm.webp", alt: "", caption: "" },
    ]
  },
  {
    id: 23,
    slug: "23-solar-lora-node",
    status: "ready",
    featured: true,
    title: "Solar-Powered LoRaWAN Sensor Node",
    kicker: "Solar · LoRaWAN",
    category: ["home", "dfm"],
    summary: "2-layer energy-harvesting environmental sensor node with four solar cells, a RAK3172 LoRaWAN module and a BME688 sensor, 37.2 × 91.3 mm.",
    specs: [
      ["Radio", "RAK3172 LoRaWAN"],
      ["Power", "4 solar cells, energy harvesting"],
      ["Sensor", "BME688 environmental sensor"],
      ["Stack", "2 layers, 1.6 mm"],
      ["Size", "37.2 × 91.3 mm"],
    ],
    tags: ["LoRaWAN", "RAK3172", "Solar harvesting", "BME688", "Low power"],
    gallery: [
      { slot: "hero", src: "assets/projects/23-solar-lora-node/01-hero.webp", alt: "Populated 3D view of the solar-powered LoRaWAN sensor node with four solar cells", caption: "Populated 3D assembly view" },
      { slot: "view-top", src: "assets/projects/23-solar-lora-node/02-3d-top.webp", alt: "", caption: "" },
      { slot: "view-angle", src: "", alt: "", caption: "" },
      { slot: "copper", src: "assets/projects/23-solar-lora-node/04-copper.webp", alt: "", caption: "" },
      { slot: "schematic", src: "", alt: "", caption: "" },
      { slot: "dfm", src: "assets/projects/23-solar-lora-node/06-dfm.webp", alt: "", caption: "" },
    ]
  },
  {
    id: 24,
    slug: "24-smart-bms-cmu",
    status: "ready",
    featured: true,
    title: "8-Layer 6S–16S Smart BMS Cell Monitor",
    kicker: "BMS · Cell monitor",
    category: ["motor", "dfm"],
    summary: "8-layer battery management cell monitor unit for 6S to 16S packs, built around a TI BQ79616 with cell balancing and isoSPI communication, 99.1 × 61.1 mm.",
    specs: [
      ["Monitor", "TI BQ79616"],
      ["Cells", "6S to 16S, cell balancing"],
      ["Comms", "isoSPI"],
      ["Stack", "8 layers, 1.7 mm"],
      ["Size", "99.1 × 61.1 mm"],
    ],
    tags: ["BQ79616", "BMS", "Cell balancing", "isoSPI", "8-layer", "Battery packs"],
    gallery: [
      { slot: "hero", src: "assets/projects/24-smart-bms-cmu/01-hero.webp", alt: "Populated 3D view of the 8-layer 6S to 16S smart BMS cell monitor unit", caption: "Populated 3D assembly view" },
      { slot: "view-top", src: "assets/projects/24-smart-bms-cmu/02-3d-top.webp", alt: "", caption: "" },
      { slot: "view-angle", src: "", alt: "", caption: "" },
      { slot: "copper", src: "assets/projects/24-smart-bms-cmu/04-copper.webp", alt: "", caption: "" },
      { slot: "schematic", src: "", alt: "", caption: "" },
      { slot: "dfm", src: "assets/projects/24-smart-bms-cmu/06-dfm.webp", alt: "", caption: "" },
    ]
  },
  {
    id: 25,
    slug: "25-industrial-rs485-relay",
    status: "ready",
    featured: true,
    title: "Industrial ESP32-S3 RS-485 & Relay PLC",
    kicker: "ESP32-S3 · Industrial PLC",
    category: ["esp32", "home", "dfm"],
    summary: "4-layer ESP32-S3 DIN-rail controller with two Omron G5Q relays, isolated RS-485 and CAN, screw terminals and USB-C, 72.2 × 90.2 mm.",
    specs: [
      ["MCU", "ESP32-S3 module"],
      ["Outputs", "2 relays"],
      ["Fieldbus", "Isolated RS-485 and CAN"],
      ["Stack", "4 layers, 1.6 mm"],
      ["Size", "72.2 × 90.2 mm"],
    ],
    tags: ["ESP32-S3", "RS-485", "CAN", "Relays", "DIN rail", "Isolation"],
    gallery: [
      { slot: "hero", src: "assets/projects/25-industrial-rs485-relay/01-hero.webp", alt: "Populated 3D view of the industrial ESP32-S3 RS-485 and relay PLC with screw terminals", caption: "Populated 3D assembly view" },
      { slot: "view-top", src: "assets/projects/25-industrial-rs485-relay/02-3d-top.webp", alt: "", caption: "" },
      { slot: "view-angle", src: "", alt: "", caption: "" },
      { slot: "copper", src: "assets/projects/25-industrial-rs485-relay/04-copper.webp", alt: "", caption: "" },
      { slot: "schematic", src: "", alt: "", caption: "" },
      { slot: "dfm", src: "assets/projects/25-industrial-rs485-relay/06-dfm.webp", alt: "", caption: "" },
    ]
  },
  {
    id: 26,
    slug: "26-stm32-flight-controller",
    status: "ready",
    featured: true,
    title: "STM32F405 4-Layer Flight Controller",
    kicker: "STM32F405 · Flight controller",
    category: ["stm32", "dfm"],
    summary: "Compact 4-layer STM32F405 flight controller with an IMU, a barometer, USB-C, SWD, battery input and JST-SH connectors, 40.1 × 40.1 mm.",
    specs: [
      ["MCU", "STM32F405"],
      ["Sensors", "IMU and barometer"],
      ["Interfaces", "USB-C, SWD, battery input, JST-SH"],
      ["Stack", "4 layers, 1.6 mm"],
      ["Size", "40.1 × 40.1 mm"],
    ],
    tags: ["STM32F405", "Flight controller", "IMU", "Barometer", "JST-SH", "USB-C"],
    gallery: [
      { slot: "hero", src: "assets/projects/26-stm32-flight-controller/01-hero.webp", alt: "Populated 3D view of the STM32F405 4-layer flight controller with USB-C and JST-SH connectors", caption: "Populated 3D assembly view" },
      { slot: "view-top", src: "assets/projects/26-stm32-flight-controller/02-3d-top.webp", alt: "", caption: "" },
      { slot: "view-angle", src: "", alt: "", caption: "" },
      { slot: "copper", src: "assets/projects/26-stm32-flight-controller/04-copper.webp", alt: "", caption: "" },
      { slot: "schematic", src: "", alt: "", caption: "" },
      { slot: "dfm", src: "assets/projects/26-stm32-flight-controller/06-dfm.webp", alt: "", caption: "" },
    ]
  },

  /* ---- Planned slots (blueprint #1–#20). Hidden unless ?preview=1. ----
     When a populated 3D cover is ready, set status: "ready" and add the hero
     gallery entry. Titles are working titles from the blueprint. */
  { id: 3,  slug: "03-esp32-keyword-spotting", status: "planned", title: "ESP32 Keyword-Spotting Board", kicker: "Voice · Audio", category: ["home", "esp32"], summary: "ESP32 board with I2S MEMS microphone, audio input review and bring-up notes.", tags: ["ESP32", "I2S microphone", "Keyword spotting"], gallery: [] },
  { id: 18, slug: "18-matter-thread-node", status: "planned", title: "Matter / Thread Low-Power Node", kicker: "Matter · Thread", category: ["home", "esp32"], summary: "ESP32-C6 Wi-Fi 6, BLE and 802.15.4 node with battery and solar charging.", tags: ["ESP32-C6", "Matter", "Thread", "Low power"], gallery: [] },
  { id: 8,  slug: "08-esp32-relay-board", status: "planned", title: "4-Channel ESP32 Relay Board", kicker: "IoT control", category: ["home", "esp32"], summary: "Relay drive and isolation review with production outputs.", tags: ["ESP32", "Relays", "Isolation"], gallery: [] },
  { id: 2,  slug: "02-kicad10-template", status: "planned", title: "KiCad 10 Production Template and JLCPCB DFM Workflow", kicker: "KiCad workflow · DFM", category: ["dfm"], summary: "Original Engineering Services template, DFM checklist, ERC/DRC and fab outputs.", tags: ["KiCad 10", "DFM", "CI"], gallery: [] },
  { id: 20, slug: "20-dfm-before-after", status: "planned", title: "Before vs After Pre-Manufacture DFM Review", kicker: "Design review", category: ["dfm"], summary: "Annotated review with issue list, recommendations and automated ERC/DRC outputs.", tags: ["DFM", "EMC review", "ERC/DRC"], gallery: [] },
  { id: 1,  slug: "01-esp32c3-production", status: "planned", title: "ESP32-C3 Production Package", kicker: "ESP32-C3", category: ["esp32"], summary: "KiCad production package, DFM check and JLCPCB BOM/CPL.", tags: ["ESP32-C3", "JLCPCB"], gallery: [] },
  { id: 6,  slug: "06-esp32c3-lipo", status: "planned", title: "ESP32-C3 IoT Board with LiPo Charging", kicker: "Battery IoT", category: ["esp32"], summary: "Charger and power-path review with JLCPCB outputs.", tags: ["ESP32-C3", "LiPo", "Power path"], gallery: [] },
  { id: 7,  slug: "07-esp32c3-nfc", status: "planned", title: "ESP32-C3 NFC Controller Review", kicker: "ESP32-C3 · NFC", category: ["esp32"], summary: "NFC, ESD and DFM review with firmware scaffold.", tags: ["ESP32-C3", "NFC"], gallery: [] },
  { id: 12, slug: "12-stm32f4-usb-buck", status: "planned", title: "STM32F4 USB + Buck Reference Board", kicker: "STM32", category: ["stm32"], summary: "USB and buck layout review with STM32 bring-up example.", tags: ["STM32F4", "USB", "Buck"], gallery: [] },
  { id: 13, slug: "13-stm32h7-audio", status: "planned", title: "STM32H7 Audio Board", kicker: "STM32 · Audio", category: ["stm32"], summary: "Analogue audio layout review.", tags: ["STM32H7", "Analogue audio"], gallery: [] },
  { id: 9,  slug: "09-usbc-pd-100w", status: "planned", title: "100 W USB-C PD Board", kicker: "USB-C PD", category: ["stm32"], summary: "USB-C PD board with STM32 companion. Publish only if the images are confirmed clear of client identity.", tags: ["USB-C PD", "STM32"], gallery: [] },
  { id: 10, slug: "10-ethernet-stepper", status: "planned", title: "Ethernet Stepper Motor Controller", kicker: "Motor control", category: ["motor"], summary: "Motor driver thermal and current review with production outputs.", tags: ["Stepper", "Ethernet"], gallery: [] }
];
