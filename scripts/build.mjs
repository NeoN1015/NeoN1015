// Draws every SVG in assets/ from content.mjs + live public GitHub data, in the portfolio's two themes.
// Run: node scripts/build.mjs   (the Action runs it daily; GITHUB_TOKEN only raises the API rate limit)
import { writeFile, mkdir } from 'node:fs/promises'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { me, nav, hero, projects, live, experience, practice } from './content.mjs'

const OUT = new URL('../assets/', import.meta.url)
const THEMES = {
  dark: { bg: '#0b0707', ink: '#f3ece8', mute: '#a3938f', red: '#e1252f', hi: '#ff5a4f', line: 'rgba(243,236,232,.13)', tile: '#160e0e',
    lv: ['#1f1515', '#5a1418', '#8f161d', '#c81e28', '#ff5a4f'], langs: ['#e1252f', '#ff5a4f', '#9e1119', '#f0948e', '#b8474d', '#a3938f'] },
  light: { bg: '#f6f3ef', ink: '#141111', mute: '#6c605d', red: '#c8141f', hi: '#c8141f', line: 'rgba(20,17,17,.16)', tile: '#ece8e4',
    lv: ['#e3dedb', '#f3b5b0', '#e4707a', '#c8141f', '#76090f'], langs: ['#c8141f', '#e4707a', '#76090f', '#f3b5b0', '#3a3230', '#6c605d'] },
}

// The user's pixel duck (portfolio favicon), body / outline / eye
const DUCK = {
  body: 'M11 2h2v1h-2zM15 2h1v1h-1zM10 3h7v1h-7zM9 4h9v1h-9zM4 5h5v1h-5zM10 5h8v1h-8zM3 6h7v1h-7zM11 6h7v1h-7zM3 7h7v1h-7zM11 7h7v1h-7zM3 8h15v1h-15zM6 9h2v1h-2zM9 9h9v1h-9zM3 10h3v1h-3zM7 10h11v1h-11zM2 11h4v1h-4zM10 11h8v1h-8zM2 12h4v1h-4zM10 12h8v1h-8zM2 13h3v1h-3zM6 13h12v1h-12zM5 14h12v1h-12zM2 15h15v1h-15zM2 16h14v1h-14zM3 17h12v1h-12zM3 18h11v1h-11zM5 19h7v1h-7z',
  line: 'M10 1h3v1h-3zM15 1h2v1h-2zM10 2h1v1h-1zM13 2h2v1h-2zM16 2h1v1h-1zM9 3h1v1h-1zM17 3h1v1h-1zM4 4h5v1h-5zM18 4h1v1h-1zM3 5h1v1h-1zM9 5h1v1h-1zM18 5h1v1h-1zM2 6h1v1h-1zM10 6h1v1h-1zM18 6h1v1h-1zM2 7h1v1h-1zM10 7h1v1h-1zM18 7h1v1h-1zM2 8h1v1h-1zM18 8h1v1h-1zM2 9h4v1h-4zM18 9h1v1h-1zM2 10h1v1h-1zM6 10h1v1h-1zM18 10h1v1h-1zM1 11h1v1h-1zM6 11h4v1h-4zM18 11h1v1h-1zM1 12h1v1h-1zM6 12h4v1h-4zM18 12h1v1h-1zM1 13h1v1h-1zM5 13h1v1h-1zM18 13h1v1h-1zM1 14h4v1h-4zM17 14h1v1h-1zM1 15h1v1h-1zM17 15h1v1h-1zM1 16h1v1h-1zM16 16h1v1h-1zM2 17h1v1h-1zM15 17h1v1h-1zM2 18h1v1h-1zM14 18h1v1h-1zM3 19h2v1h-2zM12 19h2v1h-2zM5 20h7v1h-7z',
  eye: 'M8 9h1v1h-1z',
}
const duck = (x, y, size, t, cls = '') =>
  `<g class="${cls}" transform="translate(${x} ${y}) scale(${size / 22})"><path d="${DUCK.body}" fill="#f3ece8"/><path d="${DUCK.line}" fill="#0b0707"/><path d="${DUCK.eye}" fill="#e1252f"/></g>`

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const wrap = (s, max) => s.split(' ').reduce((ls, w) => {
  const last = ls[ls.length - 1]
  if (last && (last + ' ' + w).length <= max) ls[ls.length - 1] = last + ' ' + w
  else ls.push(w)
  return ls
}, [])
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const day = (iso) => { const d = new Date(iso); return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}` }

// Images on GitHub can't load web fonts, so each SVG embeds a Google Fonts subset of just the glyphs it uses.
async function fontFaces(svg) {
  const body = svg.replace(/<style>[\s\S]*?<\/style>/, '')
  const text = [...new Set(body.match(/>[^<>]+</g)?.join('').replace(/&amp;/g, '&') ?? '')].join('')
  // only the faces this SVG uses: each one is ~20 KB
  const fams = [
    body.includes('class="c"') && 'family=Anton',
    body.includes('class="s"') && `family=Instrument+Serif${body.includes('font-style="italic"') ? ':ital@1' : ''}`,
    `family=JetBrains+Mono${body.includes('font-weight="600"') ? ':wght@400;600' : ''}`,
  ].filter(Boolean).join('&')
  const css = await (await fetch(`https://fonts.googleapis.com/css2?${fams}&text=${encodeURIComponent(text + ' ')}`)).text()
  let out = css
  for (const [, url] of css.matchAll(/url\((https:[^)]+)\)/g)) {
    const buf = Buffer.from(await (await fetch(url)).arrayBuffer())
    out = out.replace(url, `data:font/ttf;base64,${buf.toString('base64')}`)
  }
  return out
}
const CSS = `.c{font-family:Anton,Impact,'Arial Narrow',sans-serif}.s{font-family:'Instrument Serif',Georgia,serif}.m{font-family:'JetBrains Mono',Consolas,monospace}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}`
async function save(name, w, h, body, extraCss = '') {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><style>${CSS}${extraCss}</style>${body}</svg>`
  const fonts = await fontFaces(svg)
  await writeFile(new URL(name, OUT), svg.replace('<style>', `<style>${fonts}`))
}
const chip = (x, y, label, t, fill) => {
  const w = label.length * 6.6 + 18
  return [`<rect x="${x}" y="${y}" width="${w}" height="22" rx="11" fill="${fill ? t.red : 'none'}" stroke="${fill ? t.red : t.line}"/><text class="m" x="${x + w / 2}" y="${y + 15}" font-size="11" text-anchor="middle" fill="${fill ? '#fff' : t.ink}">${esc(label)}</text>`, w]
}
const flow = (x0, y0, maxW, labels, t, firstFilled) => {
  let x = x0, y = y0, out = ''
  labels.forEach((l, i) => {
    const w = l.length * 6.6 + 18
    if (x + w > x0 + maxW) { x = x0; y += 30 }
    out += chip(x, y, l, t, firstFilled && i === 0)[0]
    x += w + 8
  })
  return [out, y + 22]
}

// ---------- static cards ----------
function heroSvg(t) {
  const grid = Array.from({ length: 11 }, (_, i) => `<line x1="${i * 84}" y1="0" x2="${i * 84}" y2="360" stroke="${t.line}"/>`).join('')
  const [a, b] = hero.serif.split(' ')
  return `<rect width="840" height="360" fill="${t.bg}"/>${grid}
  ${duck(36, 22, 26, t, 'bob')}<text class="m" x="72" y="42" font-size="13" font-weight="600" fill="${t.ink}" letter-spacing="1">NEON <tspan fill="${t.red}">—</tspan> ENGINEER</text>
  <text class="m" x="804" y="42" font-size="12" fill="${t.mute}" text-anchor="end" letter-spacing="1">${esc(me.city.toUpperCase())}</text>
  <text class="c" x="36" y="178" font-size="112" fill="${t.ink}">${esc(hero.big)}</text>
  <g transform="translate(712 150)"><circle class="halo" r="66" fill="none" stroke="${t.red}" stroke-opacity=".45" stroke-dasharray="2 7"/><circle class="halo2" r="96" fill="none" stroke="${t.red}" stroke-opacity=".22" stroke-dasharray="1 9"/><circle class="core" r="34" fill="${t.red}"/></g>
  ${hero.tags.map(([k, v], i) => `<text class="m" x="36" y="${236 + i * 22}" font-size="12" fill="${t.mute}"><tspan fill="${t.red}">0${i + 1}</tspan>  <tspan fill="${t.ink}">${esc(k)}</tspan> ${esc(v)}</text>`).join('')}
  <text class="s" x="804" y="292" font-size="56" font-style="italic" text-anchor="end" fill="${t.ink}">${esc(a)} <tspan fill="${t.red}">${esc(b)}</tspan></text>
  <line x1="36" y1="318" x2="804" y2="318" stroke="${t.line}"/>
  <text class="m" x="36" y="340" font-size="11" fill="${t.mute}" letter-spacing="1">${esc(hero.foot.toUpperCase())}</text>
  <text class="m" x="804" y="340" font-size="11" fill="${t.mute}" text-anchor="end" letter-spacing="1">${esc(me.full.toUpperCase())}</text>`
}
const heroCss = `.core{animation:pulse 3.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.halo{animation:spin 24s linear infinite}.halo2{animation:spin 40s linear infinite reverse}
.bob{animation:bob 2.4s ease-in-out infinite}
@keyframes pulse{50%{transform:scale(1.12)}}@keyframes spin{to{transform:rotate(360deg)}}@keyframes bob{50%{translate:0 -3px}}`

function cardSvg(p, i, t) {
  const lines = wrap(p.line, 56).slice(0, 4)
  const [chips] = flow(22, 192, 370, p.tags, t, true)
  return `<rect x=".5" y=".5" width="409" height="231" rx="14" fill="${t.tile}" stroke="${t.line}"/>
  <text class="m" x="22" y="32" font-size="11" fill="${t.red}" letter-spacing="1">${String(i + 1).padStart(2, '0')} · ${esc(p.kind.toUpperCase())}</text>
  <text class="c" x="22" y="74" font-size="32" fill="${t.ink}">${esc(p.title.toUpperCase())}</text>
  ${lines.map((l, j) => `<text class="s" x="22" y="${108 + j * 21}" font-size="15" fill="${t.mute}">${esc(l)}</text>`).join('')}${chips}`
}

function practiceSvg(t) {
  const colW = 198
  let h = 0
  const cols = practice.map((f, i) => {
    const x = 12 + i * (colW + 12)
    const title = wrap(f.title, 15)
    const [chips, bottom] = flow(x + 16, 44 + title.length * 29 + 14, colW - 28, f.tools, t)
    h = Math.max(h, bottom + 18)
    return [x, `<text class="m" x="${x + 16}" y="30" font-size="11" fill="${t.red}">0${i + 1}</text>
    ${title.map((l, j) => `<text class="c" x="${x + 16}" y="${62 + j * 29}" font-size="22" fill="${t.ink}">${esc(l.toUpperCase())}</text>`).join('')}${chips}`]
  })
  return [h, cols.map(([x, body]) => `<rect x="${x + .5}" y=".5" width="${colW}" height="${h - 1}" rx="14" fill="${t.tile}" stroke="${t.line}"/>${body}`).join('')]
}

// ---------- buttons + README ----------
// Pill button in the portfolio's link style: bold mono caps + its drawn north-east arrow. Red = the main action.
function buttonSvg(label, big, red, withDuck, t) {
  const fs = big ? 13 : 10.5, h = big ? 40 : 28, pad = big ? 18 : 11, ls = 0.4
  const lead = withDuck ? fs + 10 : 0
  const tw = label.length * (fs * 0.6 + ls)
  const w = Math.ceil(pad + lead + tw + 7 + fs + pad - 4)
  const fg = red ? '#fff' : t.ink
  return [w, h, `<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="${h / 2 - 0.5}" fill="${red ? t.red : t.tile}" stroke="${red ? t.red : t.line}"/>
  ${withDuck ? duck(pad - 2, h / 2 - (fs + 4) / 2 - 1, fs + 4, t) : ''}
  <text class="m" x="${pad + lead}" y="${h / 2 + fs * 0.36}" font-size="${fs}" font-weight="600" fill="${fg}" letter-spacing="${ls}">${esc(label.toUpperCase())}</text>
  <g transform="translate(${pad + lead + tw + 5} ${h / 2 - fs / 2}) scale(${fs / 12}) rotate(-45 6 6)"><path d="M1.5 6H10M6.5 2.5 10 6 6.5 9.5" fill="none" stroke="${red ? '#fff' : t.red}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></g>`]
}

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
// ?v=<content hash>: a changed card gets a new address, so browsers and GitHub can't keep showing the old one
const ver = (file) => { try { return '?v=' + createHash('sha1').update(readFileSync(new URL(file, OUT))).digest('hex').slice(0, 8) } catch { return '' } }
const src = (name, theme) => `assets/${name}-${theme}.svg${ver(`${name}-${theme}.svg`)}`
const pic = (name, alt, width) => `<picture><source media="(prefers-color-scheme: dark)" srcset="${src(name, 'dark')}"><img alt="${esc(alt)}" src="${src(name, 'light')}"${width ? ` width="${width}"` : ''}></picture>`
const wanted = new Map() // button file name -> [label, big, red, duck]
function button(label, url, { big = false, red = false, withDuck = false } = {}) {
  const name = `btn-${slug(label)}-${big ? 'l' : 's'}${red ? '-red' : ''}${withDuck ? '-duck' : ''}`
  wanted.set(name, [label, big, red, withDuck])
  return `<a href="${url}">${pic(name, label)}</a>`
}

function readme() {
  const cell = (attrs, html) => `<td ${attrs}>${html}</td>`
  const card = (p, width) => `<a href="${p.links[0][1]}">${pic('work-' + p.id, p.alt, width)}</a><br>${p.links.map(([l, u], i) => button(l, u, { red: i === 0 })).join(' ')}`
  const half = 'width="50%" valign="top"'
  const cells = projects.flatMap((p) => [cell(half, card(p, '100%')), ...(p.demo ? [cell(half, `<a href="${p.links[0][1]}"><img alt="${esc(p.demo[1])}" src="${p.demo[0]}" width="100%"></a>`)] : [])])
  // an odd one out sits centred on its own row
  if (cells.length % 2) cells[cells.length - 1] = cell('colspan="2" align="center"', card(projects.at(-1), '50%'))
  const rows = []
  for (let i = 0; i < cells.length; i += 2) rows.push(`<tr>\n${cells.slice(i, i + 2).join('\n')}\n</tr>`)
  return `<!-- Generated by scripts/build.mjs from scripts/content.mjs: edit those, not this file. -->
<a href="${me.site}">${pic('hero', `${hero.big} ${hero.serif} ${me.full}, computer engineering student`, '100%')}</a>

<p align="center">
${nav.slice(0, 2).map(([l, u], i) => button(l, u, { big: true, red: i === 0, withDuck: i === 0 })).join('\n')}
</p>
<p align="center">
${nav.slice(2).map(([l, u]) => button(l, u)).join('\n')}
</p>
<p align="center"><sub>${me.sub} · ${hero.foot}</sub></p>

> ${me.quote}

${me.motto}

## 01 — Selected work

<table>
${rows.join('\n')}
</table>

## 02 — Live on the web

Everything here is running right now. Click and try it.

| Site | What it is | Links |
|---|---|---|
${live.map((s) => `| **${s.name}** | ${s.what} | ${button('Open', s.url, { red: true })} ${button('Code', s.code)} |`).join('\n')}

## 03 — Practice

${pic('practice', 'Practice: embedded and hardware, full-stack web, machine learning and data, systems and networks', '100%')}

## 04 — Experience

${experience.head}<br>
${experience.line}

## 05 — Activity

${pic('activity', 'Contribution calendar for the last 12 months, with streaks', '100%')}

${pic('stack', 'Languages across my repositories, and recent GitHub activity', '100%')}

<sub>Cards redraw every day from my public GitHub data (<a href=".github/workflows/cards.yml">workflow</a>). Quack.</sub>
`
}

// ---------- live GitHub data ----------
const API = { headers: { 'User-Agent': 'profile-cards', ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }) } }
async function gh(path) {
  const r = await fetch(`https://api.github.com${path}`, API)
  if (!r.ok) throw new Error(`GitHub ${path}: ${r.status} ${await r.text()}`)
  return r.json()
}

// Public contribution calendar, the same grid github.com shows. Cell id = contribution-day-component-<weekday>-<week>.
async function calendar() {
  const html = await (await fetch(`https://github.com/users/${me.handle}/contributions`, API)).text()
  const cells = {}
  for (const m of html.matchAll(/data-date="([\d-]+)" id="contribution-day-component-(\d)-(\d+)" data-level="(\d)"/g))
    cells[`contribution-day-component-${m[2]}-${m[3]}`] = { date: m[1], dow: +m[2], week: +m[3], level: +m[4], n: 0 }
  for (const m of html.matchAll(/for="(contribution-day-component-\d-\d+)"[^>]*>(\d+) contributions? on/g))
    if (cells[m[1]]) cells[m[1]].n = +m[2]
  const days = Object.values(cells).sort((a, b) => a.date.localeCompare(b.date))
  if (days.length < 300) throw new Error(`calendar parse found ${days.length} days; GitHub markup changed`)
  return days
}

// Streaks over days sorted oldest-first. A zero today doesn't break the current streak (the day isn't over).
export function streaks(days) {
  let longest = 0, run = 0
  for (const d of days) { run = d.n ? run + 1 : 0; longest = Math.max(longest, run) }
  let i = days.length - 1, current = 0
  if (i >= 0 && !days[i].n) i--
  while (i >= 0 && days[i].n) { current++; i-- }
  return { longest, current }
}

function activitySvg(days, t) {
  const total = days.reduce((s, d) => s + d.n, 0)
  const { longest, current } = streaks(days)
  const best = days.reduce((a, d) => (d.n > a.n ? d : a), days[0])
  const active = days.filter((d) => d.n).length
  const weeks = Math.max(...days.map((d) => d.week)) + 1
  const cell = Math.min(14, Math.floor(796 / weeks)), x0 = 22 + (796 - weeks * cell) / 2
  const grid = days.map((d) => `<rect x="${x0 + d.week * cell}" y="${58 + d.dow * cell}" width="${cell - 3}" height="${cell - 3}" rx="2" fill="${t.lv[d.level]}"><title>${d.n} on ${d.date}</title></rect>`).join('')
  const months = []
  days.forEach((d) => { if (d.dow === 0 && +d.date.slice(8) <= 7) months.push(`<text class="m" x="${x0 + d.week * cell}" y="50" font-size="10" fill="${t.mute}">${MONTHS[+d.date.slice(5, 7) - 1]}</text>`) })
  const stats = [[total, 'contributions'], [current, 'day streak'], [longest, 'longest streak'], [best.n, `best day · ${day(best.date)}`], [active, 'active days']]
  const y = 58 + 7 * cell
  return `<rect width="840" height="${y + 128}" rx="14" fill="${t.tile}"/>
  <text class="m" x="22" y="28" font-size="11" fill="${t.red}" letter-spacing="1">ACTIVITY · LAST 12 MONTHS</text>
  <text class="m" x="818" y="28" font-size="11" fill="${t.mute}" text-anchor="end">less <tspan fill="${t.lv[1]}">■</tspan><tspan fill="${t.lv[2]}">■</tspan><tspan fill="${t.lv[3]}">■</tspan><tspan fill="${t.lv[4]}">■</tspan> more</text>
  ${months.join('')}${grid}
  <path d="M0 ${y + 30} q 15 -6 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0 t 30 0" fill="none" stroke="${t.red}" stroke-opacity=".5" class="wave"/>
  <g class="swim">${duck(0, y + 6, 26, t)}</g>
  ${stats.map(([n, l], i) => `<text class="c" x="${22 + i * 164}" y="${y + 90}" font-size="38" fill="${i === 0 ? t.red : t.ink}">${n}</text><text class="m" x="${22 + i * 164}" y="${y + 114}" font-size="11" fill="${t.mute}">${esc(l)}</text>`).join('')}`
}
const activityCss = `.swim{animation:swim 22s linear infinite}.wave{animation:wave 3s linear infinite}
@keyframes swim{from{transform:translateX(860px)}to{transform:translateX(-40px)}}@keyframes wave{to{transform:translateX(-60px)}}`

function stackSvg(repos, langs, events, t) {
  const total = Object.values(langs).reduce((a, b) => a + b, 0)
  const top = Object.entries(langs).sort((a, b) => b[1] - a[1])
  const shown = top.slice(0, 5)
  const rest = top.slice(5).reduce((s, [, v]) => s + v, 0)
  if (rest) shown.push(['Other', rest])
  let x = 22
  const bar = shown.map(([, v], i) => { const w = (v / total) * 366; const r = `<rect x="${x}" y="52" width="${Math.max(w - 2, 1)}" height="12" rx="3" fill="${t.langs[i]}"/>`; x += w; return r }).join('')
  const legend = shown.map(([k, v], i) => `<circle cx="${28 + (i % 2) * 190}" cy="${94 + Math.floor(i / 2) * 26}" r="5" fill="${t.langs[i]}"/><text class="m" x="${42 + (i % 2) * 190}" y="${98 + Math.floor(i / 2) * 26}" font-size="12" fill="${t.ink}">${esc(k)} <tspan fill="${t.mute}">${((v / total) * 100).toFixed(1)}%</tspan></text>`).join('')
  const stars = repos.reduce((s, r) => s + r.stargazers_count, 0)
  const list = events.slice(0, 6).map((e, i) => `<text class="m" x="452" y="${60 + i * 26}" font-size="12" fill="${t.ink}"><tspan fill="${t.red}">${e.verb}</tspan> ${esc(e.repo)}${e.count > 1 ? `<tspan fill="${t.mute}"> ×${e.count}</tspan>` : ''}</text><text class="m" x="818" y="${60 + i * 26}" font-size="11" fill="${t.mute}" text-anchor="end">${day(e.at)}</text>`).join('')
  return `<rect width="410" height="220" rx="14" fill="${t.tile}"/><rect x="430" width="410" height="220" rx="14" fill="${t.tile}"/>
  <text class="m" x="22" y="30" font-size="11" fill="${t.red}" letter-spacing="1">LANGUAGES · BY BYTES</text>
  <text class="m" x="388" y="30" font-size="11" fill="${t.mute}" text-anchor="end">${repos.length} repos · ${stars} ★</text>${bar}${legend}
  <text class="m" x="452" y="30" font-size="11" fill="${t.red}" letter-spacing="1">RECENT</text>${list || `<text class="m" x="452" y="60" font-size="12" fill="${t.mute}">Quiet lately. Quack.</text>`}`
}

// Public events → "pushed PsycheScan ×4", merging repeats in a row.
// 'created' comes from the repos' own dates: the event feed lags and reports a new repo as a new branch.
const VERBS = { created: 'created', PushEvent: 'pushed', WatchEvent: 'starred', ForkEvent: 'forked', ReleaseEvent: 'released', PullRequestEvent: 'pr', IssuesEvent: 'issue', PublicEvent: 'opened up' }
function summarize(events, repos = []) {
  const raw = [...events, ...repos.map((r) => ({ type: 'created', repo: { name: r.full_name }, created_at: r.created_at }))]
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
  const out = []
  for (const e of raw) {
    const verb = VERBS[e.type]
    if (!verb || e.repo.name === `${me.handle}/${me.handle}`) continue
    const repo = e.repo.name.startsWith(me.handle + '/') ? e.repo.name.slice(me.handle.length + 1) : e.repo.name
    const prev = out[out.length - 1]
    if (prev && prev.verb === verb && prev.repo === repo) prev.count++
    else out.push({ verb, repo, at: e.created_at, count: 1 })
  }
  return out
}

// ---------- self-check ----------
const D = (ns) => ns.map((n, i) => ({ n, date: `2026-01-${String(i + 1).padStart(2, '0')}` }))
console.assert(JSON.stringify(streaks(D([1, 1, 0, 1, 1, 1, 0]))) === '{"longest":3,"current":3}', 'streak: zero today keeps run')
console.assert(JSON.stringify(streaks(D([1, 0, 0]))) === '{"longest":1,"current":0}', 'streak: broken')
console.assert(wrap('aa bb cc', 5).join('|') === 'aa bb|cc', 'wrap')
console.assert(summarize([{ type: 'PushEvent', repo: { name: 'NeoN1015/X' }, created_at: 'z' }, { type: 'PushEvent', repo: { name: 'NeoN1015/X' }, created_at: 'y' }])[0].count === 2, 'merge events')
console.assert(summarize([{ type: 'PushEvent', repo: { name: 'NeoN1015/NeoN1015' }, created_at: '3' }, { type: 'WatchEvent', repo: { name: 'a/b' }, created_at: '1' }], [{ full_name: 'NeoN1015/X', created_at: '2' }]).map((e) => e.verb).join() === 'created,starred', 'created repos in date order, profile repo skipped')

// ---------- build ----------
await mkdir(OUT, { recursive: true })
// static cards first, so a GitHub API failure below still leaves them up to date
const writeReadme = () => writeFile(new URL('../README.md', import.meta.url), readme())
readme() // collects the buttons it needs into `wanted`
for (const [name, t] of Object.entries(THEMES)) {
  for (const [file, [label, big, red, withDuck]] of wanted) {
    const [w, h, body] = buttonSvg(label, big, red, withDuck, t)
    await save(`${file}-${name}.svg`, w, h + 6, body) // 6px clear below, so wrapped rows don't touch
  }
  await save(`hero-${name}.svg`, 840, 360, heroSvg(t), heroCss)
  for (const [i, p] of projects.entries()) await save(`work-${p.id}-${name}.svg`, 410, 248, cardSvg(p, i, t))
  const [ph, pbody] = practiceSvg(t)
  await save(`practice-${name}.svg`, 840, ph, pbody)
}
await writeReadme()

const [days, repos, rawEvents] = await Promise.all([
  calendar(),
  // the profile repo itself is just this script: leave it out of the language mix
  gh(`/users/${me.handle}/repos?per_page=100&type=owner`).then((rs) => rs.filter((r) => !r.fork && r.name !== me.handle)),
  gh(`/users/${me.handle}/events/public?per_page=100`),
])
const events = summarize(rawEvents, repos)
const langs = {}
for (const r of repos) for (const [k, v] of Object.entries(await gh(`/repos/${me.handle}/${r.name}/languages`))) langs[k] = (langs[k] ?? 0) + v

for (const [name, t] of Object.entries(THEMES)) {
  const cell = Math.min(14, Math.floor(796 / (Math.max(...days.map((d) => d.week)) + 1)))
  await save(`activity-${name}.svg`, 840, 58 + 7 * cell + 128, activitySvg(days, t), activityCss)
  await save(`stack-${name}.svg`, 840, 220, stackSvg(repos, langs, events, t))
}
await writeReadme() // again, so the activity cards get their new fingerprints
console.log(`built: ${days.reduce((s, d) => s + d.n, 0)} contributions, ${repos.length} repos, ${Object.keys(langs).length} languages, ${events.length} events`)
