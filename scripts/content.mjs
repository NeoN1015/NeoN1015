// Words for the profile cards. Copied from the portfolio's src/content.js: keep the two in step.
// No phone, address or email here: this repo is public.
export const me = {
  handle: 'NeoN1015',
  full: 'Gerald C. Esplana',
  city: 'Muntinlupa · PH',
  site: 'https://neon1015.github.io/NEON_PORTFOLIO/',
}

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

// Newest first. `id` names the card file.
export const projects = [
  { id: 'psychescan', title: 'PsycheScan', kind: 'Thesis · 2025 – now',
    line: 'Real-time early detection of stress and anxiety from vital-signs sensors, read by a hybrid CNN-LSTM model, with a browser-only site that records ESP32 sessions over USB.',
    tags: ['Python', 'CNN-LSTM', 'ESP32', 'React', 'Web Serial'] },
  { id: 'smartpos', title: 'SmartPOS', kind: 'Full stack · 2026',
    line: 'Role-based point of sale for small businesses: sales, receipts and live inventory, plus a decision-support dashboard with profit, top sellers and restock alerts.',
    tags: ['React', 'PHP', 'SQLite', 'Tailwind', 'Recharts'] },
  { id: 'protecttag', title: 'ProtectTag', kind: 'Hardware + app · 2025',
    line: 'A wearable that detects falls with a three-stage algorithm and streams location, speed and geofence status to Firebase, with a live map app that sounds alerts.',
    tags: ['ESP32', 'GPS', 'MPU6050', 'Firebase', 'Leaflet.js'] },
  { id: 'sanitizer', title: 'Contactless Sanitizer', kind: 'Embedded · 2026',
    line: 'A touch-free dispenser: IR proximity sensors tell an Arduino when a hand arrives, and it releases exactly one dose.',
    tags: ['Arduino', 'C++', 'IR sensors'] },
  { id: 'irrigation', title: 'Smart Irrigation', kind: 'Pure electronics · 2025',
    line: 'Waters plants from live soil-moisture readings using only analog sensors and IC logic. No microcontroller, no code.',
    tags: ['Analog sensors', 'IC logic', 'Circuit design'] },
  { id: 'schools', title: 'School websites', kind: 'Web · 2024',
    line: 'A full site for Colegio de Muntinlupa with announcements, student resources and responsive pages, and an accessible site for Cupang Elementary School.',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Node.js'] },
]

export const practice = [
  { title: 'Embedded & hardware', tools: ['Arduino', 'ESP32', 'C / C++', 'Sensors', 'Circuit design', 'Proteus', 'Assembly', 'PlatformIO'] },
  { title: 'Full-stack web', tools: ['React', 'JavaScript', 'PHP', 'Node.js', 'Tailwind', 'SQLite', 'MySQL', 'Firebase'] },
  { title: 'Machine learning & data', tools: ['Python', 'CNN-LSTM', 'MATLAB', 'Recharts', 'Leaflet.js'] },
  { title: 'Systems & networks', tools: ['Docker', 'Git', 'Cisco PT', 'OSI & routing', 'Security', 'Java', 'Figma'] },
]
