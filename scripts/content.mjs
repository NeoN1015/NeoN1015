// Everything on the profile: build.mjs turns this into the SVG cards, the buttons and README.md.
// Words copied from the portfolio's src/content.js: keep the two in step.
// No phone, address or email here: this repo is public.
const IO = 'https://neon1015.github.io/'
const GH = 'https://github.com/NeoN1015/'

export const me = {
  handle: 'NeoN1015',
  full: 'Gerald C. Esplana',
  city: 'Muntinlupa · PH',
  site: IO + 'NEON_PORTFOLIO/',
  sub: 'Muntinlupa City, PH · BS Computer Engineering, Colegio de Muntinlupa',
  quote: 'I like things that work in the real world: a sensor that notices, a circuit that decides, a screen someone actually uses.',
  motto: 'Curiosity is my whole ***method:*** take it ***apart,*** learn how it ***works,*** then build it ***better.***',
}

// Buttons under the banner: the first two are big (Portfolio in red), the rest a smaller row of live sites.
export const nav = [
  ['Portfolio', IO + 'NEON_PORTFOLIO/'],
  ['Repositories', 'https://github.com/NeoN1015?tab=repositories'],
  ['PsycheScan', IO + 'PsycheScan/official/'],
  ['Sprint Slayer', IO + 'SPRINT-SLAYER/'],
  ['Event Calendar', IO + 'Calendar/calendar.html'],
  ['CDM site', IO + 'CDMwebsite/cdm.html'],
  ['Cupang site', IO + 'CUPANG-ELEMENTARY-SCHOOL-/'],
]

export const hero = {
  big: 'STAY CURIOUS,',
  serif: 'engineer everything.',
  tags: [
    ['Circuits,', 'tested on the bench.'],
    ['Signals,', 'read off an ESP32.'],
    ['Screens,', 'someone actually uses.'],
  ],
  foot: 'Embedded · Full stack · Machine learning · Networks',
}

// `id` names the card file; `alt` describes the card image; the first link is red; `demo` puts a GIF beside the card.
// Karaoke Maker: its code is private. Link only to the preview repo, never to source or a Setup file.
export const projects = [
  { id: 'karaoke', title: 'Karaoke Maker', kind: 'Featured · private code', alt: 'Karaoke Maker: turns any song into karaoke',
    line: 'A Windows app that turns a song into karaoke: it removes the singer, finds the lyrics and lights up each word as it is sung. Your phone is the remote.',
    tags: ['Python', 'Demucs', 'Whisper', 'Tkinter'],
    links: [['See the preview', GH + 'Karaoke']],
    demo: ['assets/karaoke-player.gif', 'The karaoke player: lyrics turn red word by word'] },
  { id: 'psychescan', title: 'PsycheScan', kind: 'Thesis · 2025 – now', alt: 'PsycheScan: stress and anxiety detection with CNN-LSTM and ESP32',
    line: 'Real-time early detection of stress and anxiety from vital-signs sensors, read by a hybrid CNN-LSTM model, with a browser-only site that records ESP32 sessions over USB.',
    tags: ['Python', 'CNN-LSTM', 'ESP32', 'React', 'Web Serial'],
    links: [['Live site', IO + 'PsycheScan/official/'], ['Data site', IO + 'PsycheScan/'], ['Code', GH + 'PsycheScan'], ['Collector', GH + 'DATA-GATHERING']] },
  { id: 'sprintslayer', title: 'Sprint Slayer', kind: 'Web + desktop + mobile · 2026', alt: 'Sprint Slayer: a Scrum board where every sprint is a boss fight',
    line: 'A Scrum board where every sprint is a boss fight: plan tasks, finish them with proof, and each one hits the boss. In sync on Windows, Android and the web.',
    tags: ['JavaScript', 'Supabase', 'WebView2', 'Android'],
    links: [['Play the demo', IO + 'SPRINT-SLAYER/'], ['Code', GH + 'SPRINT-SLAYER']] },
  { id: 'smartpos', title: 'SmartPOS', kind: 'Full stack · 2026', alt: 'SmartPOS: point of sale with a decision-support dashboard',
    line: 'Role-based point of sale for small businesses: sales, receipts and live inventory, plus a decision-support dashboard with profit, top sellers and restock alerts.',
    tags: ['React', 'PHP', 'SQLite', 'Tailwind', 'Recharts'],
    links: [['Code', GH + 'POS_DSS_Project']] },
  { id: 'pcmonitor', title: 'NeoN PC Monitor', kind: 'Desktop app · 2026', alt: 'NeoN PC Monitor: live watts and electricity cost on a 3D desk',
    line: 'A Windows app that estimates what a PC draws and what it costs: live watts on a 3D desk, billing cycles, app tracking, and an LSTM that flags unusual use.',
    tags: ['Python', 'Tkinter', 'SQLite', 'LSTM'],
    links: [['Code', GH + 'PC-MONITORING']] },
  { id: 'calendar', title: 'Event Calendar', kind: 'Full stack · group project', alt: 'Event Calendar: full-stack calendar with drag and drop',
    line: 'A full-stack event calendar with drag and drop, month, week and day views, and saved events: FullCalendar on GitHub Pages, an Express and SQLite API on Render.',
    tags: ['Node.js', 'Express', 'SQLite', 'FullCalendar'],
    links: [['Live app', IO + 'Calendar/calendar.html'], ['API', 'https://calendar-8mgz.onrender.com/events'], ['Code', GH + 'Calendar']] },
  { id: 'protecttag', title: 'ProtectTag', kind: 'Hardware + app · 2025', alt: 'ProtectTag: fall-detecting wearable with live map',
    line: 'A wearable that detects falls with a three-stage algorithm and streams location, speed and geofence status to Firebase, with a live map app that sounds alerts.',
    tags: ['ESP32', 'GPS', 'MPU6050', 'Firebase', 'Leaflet.js'],
    links: [['On the portfolio', IO + 'NEON_PORTFOLIO/']] },
  { id: 'sanitizer', title: 'Contactless Sanitizer', kind: 'Embedded · 2026', alt: 'Contactless Sanitizer: IR sensors and Arduino',
    line: 'A touch-free dispenser: IR proximity sensors tell an Arduino when a hand arrives, and it releases exactly one dose.',
    tags: ['Arduino', 'C++', 'IR sensors'],
    links: [['On the portfolio', IO + 'NEON_PORTFOLIO/']] },
  { id: 'irrigation', title: 'Smart Irrigation', kind: 'Pure electronics · 2025', alt: 'Smart Irrigation: analog sensors and IC logic, no code',
    line: 'Waters plants from live soil-moisture readings using only analog sensors and IC logic. No microcontroller, no code.',
    tags: ['Analog sensors', 'IC logic', 'Circuit design'],
    links: [['On the portfolio', IO + 'NEON_PORTFOLIO/']] },
  { id: 'schools', title: 'School websites', kind: 'Web · 2024', alt: 'School websites for Colegio de Muntinlupa and Cupang Elementary',
    line: 'A full site for Colegio de Muntinlupa with announcements, student resources and responsive pages, and an accessible site for Cupang Elementary School.',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Node.js'],
    links: [['CDM live', IO + 'CDMwebsite/cdm.html'], ['CDM code', GH + 'CDMwebsite'], ['Cupang live', IO + 'CUPANG-ELEMENTARY-SCHOOL-/'], ['Cupang code', GH + 'CUPANG-ELEMENTARY-SCHOOL-']] },
  { id: 'chips', title: 'Tiny Tapeout chips', kind: 'IC design bootcamp · 2026', alt: 'Tiny Tapeout chips: Verilog designs as 3D chip layouts',
    line: 'Verilog designs hardened into real chip layouts you can fly through in 3D: a frequency counter on SkyWater 130 nm and a trial design on IHP 130 nm.',
    tags: ['Verilog', 'Tiny Tapeout', 'sky130', 'IHP SG13G2'],
    links: [['Counter in 3D', IO + 'Frequency-Counter/'], ['IHP chip in 3D', IO + 'CDM_GERALD/'], ['Code', GH + 'Frequency-Counter']] },
]

// "Live on the web" table: name, what it is, url, repo
export const live = [
  ['Portfolio', 'Stay curious, engineer everything: everything I build, in one place', IO + 'NEON_PORTFOLIO/', 'NEON_PORTFOLIO'],
  ['PsycheScan', 'Official site for the real-time stress and anxiety detector', IO + 'PsycheScan/official/', 'PsycheScan'],
  ['PsycheScan Collect', 'Records ESP32 sensor sessions in the browser over Web Serial', IO + 'PsycheScan/', 'DATA-GATHERING'],
  ['Sprint Slayer', 'Scrum board where finished tasks hit a boss. No account needed', IO + 'SPRINT-SLAYER/', 'SPRINT-SLAYER'],
  ['Event Calendar', 'Drag-and-drop calendar backed by a live Express API', IO + 'Calendar/calendar.html', 'Calendar'],
  ['Colegio de Muntinlupa', 'Proposed school website', IO + 'CDMwebsite/cdm.html', 'CDMwebsite'],
  ['Cupang Elementary School', 'Proposed school website', IO + 'CUPANG-ELEMENTARY-SCHOOL-/', 'CUPANG-ELEMENTARY-SCHOOL-'],
  ['Frequency counter chip', 'Fly-through 3D layout, SkyWater 130 nm', IO + 'Frequency-Counter/', 'Frequency-Counter'],
  ['IHP trial chip', 'Fly-through 3D layout, IHP 130 nm', IO + 'CDM_GERALD/', 'CDM_GERALD'],
].map(([name, what, url, repo]) => ({ name, what, url, repo, code: GH + repo }))

export const experience = {
  head: '**Bioinformatics Engineering Intern** · KE TEXH Solutions Inc., Los Baños, Laguna · Jun – Jul 2026, 300 hours',
  line: 'System architect, tester, code reviewer and debugger for the BioSentinel ASF platform. Built farm and animal registration and verification modules for SENAITE LIMS, configured Docker environments, and ran sprints under Scrum.',
}

export const practice = [
  { title: 'Embedded & hardware', tools: ['Arduino', 'ESP32', 'C / C++', 'Sensors', 'Circuit design', 'Proteus', 'Assembly', 'PlatformIO'] },
  { title: 'Full-stack web', tools: ['React', 'JavaScript', 'PHP', 'Node.js', 'Tailwind', 'SQLite', 'MySQL', 'Firebase'] },
  { title: 'Machine learning & data', tools: ['Python', 'CNN-LSTM', 'MATLAB', 'Recharts', 'Leaflet.js'] },
  { title: 'Systems & networks', tools: ['Docker', 'Git', 'Cisco PT', 'OSI & routing', 'Security', 'Java', 'Figma'] },
]
