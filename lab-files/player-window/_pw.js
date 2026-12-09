/* Лаба «(B) Окно игрока» (задача 242, созвон 09.12 блоки 18, 20, 21): клик по тегу игрока или команды в карточке — небольшое окно.
   Режим — <script data-mode>: pop (у тега), float (плавающее, двигается), multi (несколько + сравнение), dock (справа снизу, вкладки).
   Данные: ник, герой, K/D/A, команда, сторона — из карточки; Net Worth, GPM, добивания, позиция, линия — выдуманы (по нику). */
(() => {
  const MODE = document.currentScript.dataset.mode || 'pop'
  const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)
  const k1 = (v) => (v / 1000).toFixed(1) + 'k'
  const POS = ['Carry', 'Mid', 'Offlane', 'Soft Support', 'Hard Support']
  const LINE = [['Easy', 'is-k'], ['Mid', ''], ['Hard', 'is-d']]
  const heroName = (src) => (src || '').split('/').pop().replace(/\.\w+$/, '').replace(/[_-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
  const el = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild }

  function playerOf(tag) {
    const pl = tag.closest('.live-card-pl'), team = tag.closest('.live-card-team'), k = [...pl.parentNode.children].indexOf(pl)
    const nick = tag.querySelector('.entity-tag__name')?.textContent ?? '', img = pl.querySelector('.hero-icon img')
    const kda = ['k', 'd', 'a'].map((x) => parseInt(pl.querySelector('.kda__' + x)?.textContent ?? '') || 0)
    const sd = team.querySelector('.live-card-side-name'), h = hash(nick)
    return { type: 'pl', id: 'p:' + nick, nick, k, hero: img?.getAttribute('src'), heroName: heroName(img?.getAttribute('src')),
      dead: pl.querySelector('.hero-icon--skull') ? (pl.querySelector('.hero-icon')?.textContent.trim() || '') : '',
      kda, team: team.querySelector('.live-card-team__nm .entity-tag__name')?.textContent ?? '', side: sd?.textContent ?? '', sideB: sd?.classList.contains('is-b'),
      nw: 2500 + (h % 9000) + kda[0] * 400, gpm: 280 + (h % 380), lh: 40 + (h % 260), line: LINE[h % 3], linePct: 32 + (h % 40) }
  }
  function teamOf(tag) {
    const team = tag.closest('.live-card-team'), sd = team.querySelector('.live-card-side-name')
    const pls = [...team.querySelectorAll('.live-card-pl')].map((pl) => ({ nick: pl.querySelector('.entity-tag__name')?.textContent ?? '—', hero: pl.querySelector('.hero-icon img')?.getAttribute('src'), kda: [...pl.querySelectorAll('.kda i')].map((i) => i.textContent).join(' / ') }))
    const name = tag.querySelector('.entity-tag__name')?.textContent ?? ''
    return { type: 'tm', id: 't:' + name, name, logo: tag.querySelector('img')?.getAttribute('src'), side: sd?.textContent ?? '', sideB: sd?.classList.contains('is-b'), pls,
      score: team.querySelector('.score-badge')?.textContent ?? '', tb: team.querySelector('.live-card-tb')?.textContent ?? '—' }
  }
  const sub = (d, extra) => `${extra ?? ''}${d.side ? `<span class="${d.sideB ? 'is-b' : 'is-a'}">${d.side}</span>` : ''}`
  const head = (d) => d.type === 'pl'
    ? `<div class="pw__hd"><div class="pw__who"><span class="pw__nick">${d.nick}</span><span class="pw__sub">${d.team} · ${sub(d)}</span></div><button class="pw__x" aria-label="Закрыть">✕</button></div>`
    : `<div class="pw__hd">${d.logo ? `<img class="pw__pic" src="${d.logo}" alt="">` : ''}<div class="pw__who"><span class="pw__nick">${d.name}</span><span class="pw__sub">${sub(d, d.score ? 'Карты ' + d.score + ' · ' : '')}</span></div><button class="pw__x" aria-label="Закрыть">✕</button></div>`
  const st = (v, lbl, cls = '', cmp = '') => `<div class="pw__st ${cmp}"><b class="num ${cls}">${v}</b><small>${lbl}</small></div>`
  function body(d, base) {
    if (d.type === 'tm') return `<div class="pw__bd">${d.pls.map((p) => `<div class="pw__pl">${p.hero ? `<img src="${p.hero}" alt="">` : '<i></i>'}<span>${p.nick}</span><span class="num">${p.kda}</span></div>`).join('')}
      <div class="pw__row"><span>Башни / бараки</span><b>${d.tb}</b></div><a class="pw__go" href="#">Страница команды →</a></div>`
    const c = (a, b, more = true) => (!base || a === b ? '' : (a > b ? 'is-hi' : 'is-lo') + ((a > b) === more ? ' is-good' : ' is-bad'))   // стрелка — больше / меньше, цвет — лучше / хуже первого
    return `<div class="pw__bd">
      <div class="pw__hero">${d.hero ? `<img src="${d.hero}" alt="">` : ''}<div><b>${d.heroName || '—'}</b><small>Этот матч · Pos ${d.k + 1} · ${POS[d.k]}</small></div>${d.dead ? `<span class="pw__dead">☠ ${d.dead} с</span>` : ''}</div>
      <div class="pw__grid">${st(d.kda[0], 'Kills', 'is-k', c(d.kda[0], base?.kda[0]))}${st(d.kda[1], 'Deaths', 'is-d', c(d.kda[1], base?.kda[1], false))}${st(d.kda[2], 'Assists', '', c(d.kda[2], base?.kda[2]))}
        ${st(k1(d.nw), 'Net Worth', '', c(d.nw, base?.nw))}${st(d.gpm, 'GPM', '', c(d.gpm, base?.gpm))}${st(d.lh, 'Добивания', '', c(d.lh, base?.lh))}</div>
      <div class="pw__row"><span>Линия</span><b class="${d.line[1]}">${d.line[0]} ${d.linePct}%</b></div>
      <a class="pw__go" href="#">Страница игрока →</a></div>`
  }
  const card = (d, base) => el(`<div class="pw" data-id="${d.id}">${head(d)}${body(d, base)}</div>`)

  let wins = [] // { d, node }
  const mark = () => { document.querySelectorAll('.pw-on').forEach((n) => n.classList.remove('pw-on')); wins.forEach((w) => w.tag?.isConnected && w.tag.classList.add('pw-on')) }
  const close = (w) => { w.node.remove(); wins = wins.filter((x) => x !== w); if (MODE === 'multi') rebase(); mark() }
  const closeAll = () => { wins.forEach((w) => w.node.remove()); wins = []; dock?.remove(); dock = null; mark() }
  function place(node, tag, dx = 0, dy = 0) {
    const r = tag.getBoundingClientRect(), w = 280
    let x = Math.min(Math.max(8, r.left + dx), innerWidth - w - 8), y = r.bottom + 8 + dy
    node.style.left = x + 'px'; node.style.top = y + 'px'
    const h = node.offsetHeight; if (y + h > innerHeight - 8) { node.style.top = Math.max(8, r.top - h - 8) + 'px'; node.classList.add('pw--up') }
    return x - r.left
  }
  function drag(node) {
    node.classList.add('pw--drag')
    node.querySelector('.pw__hd').addEventListener('pointerdown', (e) => {
      if (e.target.closest('.pw__x')) return
      const sx = e.clientX - node.offsetLeft, sy = e.clientY - node.offsetTop; node.setPointerCapture(e.pointerId)
      const mv = (ev) => { node.style.left = ev.clientX - sx + 'px'; node.style.top = ev.clientY - sy + 'px' }
      const up = () => { node.removeEventListener('pointermove', mv); node.removeEventListener('pointerup', up) }
      node.addEventListener('pointermove', mv); node.addEventListener('pointerup', up)
    })
  }
  function rebase() { // multi: окна игроков после первого сравниваются с первым
    const first = wins.find((w) => w.d.type === 'pl')
    wins.forEach((w) => { if (w.d.type !== 'pl') return; const n = card(w.d, w === first ? null : first.d); n.style.cssText = w.node.style.cssText; w.node.replaceWith(n); w.node = n; wire(w) })
  }
  function wire(w) { w.node.querySelector('.pw__x').addEventListener('click', () => close(w)); if (MODE === 'float' || MODE === 'multi') drag(w.node) }

  let dock = null, cur = null
  function renderDock() {
    if (!wins.length) { dock?.remove(); dock = null; return }
    if (!dock) { dock = el('<div class="pw-dock"><div class="pw-dock__tabs"></div><div class="pw-dock__body"></div></div>'); document.body.append(dock) }
    dock.querySelector('.pw-dock__tabs').innerHTML = wins.map((w, i) => `<button class="pw-dock__tab${w === cur ? ' is-on' : ''}" data-i="${i}">${w.d.nick ?? w.d.name}<i data-x="${i}">✕</i></button>`).join('')
    dock.querySelector('.pw-dock__tabs').onclick = (e) => { const x = e.target.closest('[data-x]'), t = e.target.closest('[data-i]'); if (x) { const w = wins[+x.dataset.x]; wins = wins.filter((y) => y !== w); if (cur === w) cur = wins[wins.length - 1] } else if (t) cur = wins[+t.dataset.i]; renderDock(); mark() }
    const b = dock.querySelector('.pw-dock__body'); b.innerHTML = ''; const n = card(cur.d); b.append(n); n.querySelector('.pw__x').onclick = () => closeAll()
  }

  function open(tag) {
    const d = tag.closest('.live-card-pl') ? playerOf(tag) : teamOf(tag)
    const had = wins.find((w) => w.d.id === d.id)
    if (MODE === 'dock') { if (had) cur = had; else { cur = { d, tag }; wins.push(cur); if (wins.length > 5) wins.shift() } renderDock(); mark(); return }
    if (had) { close(had); return }
    if (MODE !== 'multi') closeAll()
    if (MODE === 'multi' && wins.length >= 3) close(wins[0])
    const first = MODE === 'multi' ? wins.find((w) => w.d.type === 'pl') : null
    const w = { d, tag, node: card(d, d.type === 'pl' && first ? first.d : null) }
    document.body.append(w.node)
    if (MODE === 'multi' && wins.length) { const last = wins[wins.length - 1].node; w.node.style.left = Math.min(last.offsetLeft + 292, innerWidth - 288) + 'px'; w.node.style.top = last.offsetTop + 'px' }
    else { const ax = place(w.node, tag); if (MODE === 'pop') { w.node.append(el(`<i class="pw__arrow"></i>`)); w.node.style.setProperty('--ax', Math.max(8, Math.min(260, -ax + 12)) + 'px') } }
    wins.push(w); wire(w); mark()
  }

  document.addEventListener('click', (e) => {
    const tag = e.target.closest('.live-card-pl .entity-tag, .live-card-team__nm .entity-tag')
    if (tag) { e.preventDefault(); e.stopPropagation(); open(tag); return }
    if (MODE === 'pop' && !e.target.closest('.pw')) closeAll()
  }, true)
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll() })
  if (MODE === 'pop') addEventListener('scroll', closeAll, { passive: true })
  const hint = { pop: 'Клик по нику или команде — окно у тега', float: 'Клик по нику или команде — окно; тащите за шапку', multi: 'Откройте до 3 игроков — второй и третий сравниваются с первым', dock: 'Клик по нику или команде — окно справа снизу, вкладками' }[MODE]
  addEventListener('load', () => { const h = el(`<div class="pw-hint">${hint}</div>`); document.body.append(h); setTimeout(() => h.remove(), 6000) })
  // для снимка: ?auto=1 — открыть первых игроков
  if (/auto=1/.test(location.search)) addEventListener('load', () => setTimeout(() => {
    const tags = [...document.querySelectorAll('.live-card-pl .entity-tag')]; const t0 = tags.find((t) => t.getBoundingClientRect().top > 120)
    if (!t0) return; open(t0); if (MODE === 'multi' || MODE === 'dock') { open(tags[tags.indexOf(t0) + 6] ?? tags[1]) }
  }, 1500))
})()
