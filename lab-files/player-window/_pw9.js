/* Лаба «(B) Окно игрока» v9 (дирижёр 09.12 по v8): новое окно — рядом с последним (открытым или утащенным): справа, слева, под ним;
   нет места — рядом с другими, потом верхний ряд.
   Было v8 (дирижёр 09.12 по v7): крестик с таймером — внутри окна, снаружи — только ручка (6 точек);
   окна ложатся по сетке: новое — в свободную ячейку рядом с уже открытыми (верхний ряд справа налево, потом справа / слева / под соседом);
   при перетаскивании прилипает к ячейке или к краю соседа, остальные окна не двигаются.
   Было v7 (дирижёр 09.12 по v6): ручка — значок Material drag_indicator (6 точек); линия — цветом рядом с ником;
   картинка героя и показатели — квадратные; крестик крупнее; то же окно для команды (клик по названию команды).
   Было v6 (дирижёр 09.12 по v5): несколько окон и сравнение (как v3) в виде v5; окна встают в ряд вверху экрана,
   не над карточками; сверху — ярлычок: широкая ручка — тащить, в ней маленький крестик с кольцом-таймером (~1 мин);
   «Страница игрока» — большой кнопкой. Окна переживают переход на другую страницу (sessionStorage). */
(() => {
  const TTL = 60000, KEY = 'pw9', MAX = 3, W = 360, GAP = 12, TOP = 12
  const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)
  const k1 = (v) => (v / 1000).toFixed(1) + 'k'
  const POS = ['Carry', 'Mid', 'Offlane', 'Soft Support', 'Hard Support']
  const LINE = [['Easy', 'is-k'], ['Mid', ''], ['Hard', 'is-d']]
  const heroName = (src) => (src || '').split('/').pop().replace(/\.\w+$/, '').replace(/[_-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
  const el = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild }
  function playerOf(pl) {
    const team = pl.closest('.live-card-team'), k = [...pl.parentNode.children].indexOf(pl), img = pl.querySelector('.hero-icon img')
    const nick = pl.querySelector('.entity-tag__name')?.textContent ?? '', h = hash(nick), sd = team.querySelector('.live-card-side-name')
    const kda = ['k', 'd', 'a'].map((x) => parseInt(pl.querySelector('.kda__' + x)?.textContent ?? '') || 0)
    return { type: 'pl', id: 'p:' + nick, nick, k, hero: img?.getAttribute('src'), heroName: heroName(img?.getAttribute('src')), kda,
      team: team.querySelector('.live-card-team__nm .entity-tag__name')?.textContent ?? '', side: sd?.textContent ?? '', sideB: !!sd?.classList.contains('is-b'),
      nw: 2500 + (h % 9000) + kda[0] * 400, gpm: 280 + (h % 380), lh: 40 + (h % 260), line: LINE[h % 3], linePct: 32 + (h % 40) }
  }
  function teamOf(tag) {
    const team = tag.closest('.live-card-team'), sd = team.querySelector('.live-card-side-name'), name = tag.querySelector('.entity-tag__name')?.textContent ?? ''
    const tb = (team.querySelector('.live-card-tb')?.textContent ?? '').split('/').map((x) => parseInt(x) || 0)
    const cells = [...team.querySelectorAll(':scope > .num, :scope > .live-card-num, :scope > span')].map((c) => c.textContent.trim())
    const pls = [...team.querySelectorAll('.live-card-pl')]
    return { type: 'tm', id: 't:' + name, name, logo: tag.querySelector('img')?.getAttribute('src'), side: sd?.textContent ?? '', sideB: !!sd?.classList.contains('is-b'),
      score: team.querySelector('.score-badge')?.textContent ?? '', tw: tb[0] || 0, rx: tb[1] || 0,
      kills: parseInt(cells[cells.length - 2]) || 0, gold: parseFloat((team.querySelector('.live-card-gold')?.textContent ?? '').replace(',', '.').replace(/[^\d.]/g, '')) * 1000 || 0,
      heroes: pls.map((p) => p.querySelector('.hero-icon img')?.getAttribute('src')), nicks: pls.map((p) => p.querySelector('.entity-tag__name')?.textContent ?? '—') }
  }
  // сравнение с первым окном: стрелка — больше / меньше, цвет — лучше / хуже
  const cmp = (a, b, more = true) => (b == null || a === b ? '' : (a > b ? ' is-hi' : ' is-lo') + ((a > b) === more ? ' is-good' : ' is-bad'))
  const st = (v, lbl, cls = '', c = '') => `<div class="pv__st${c}"><b class="num ${cls}">${v}</b><small>${lbl}</small></div>`
  const R = 10, C = 2 * Math.PI * R
  const tab = `<div class="pv__tab"><span class="pv__grip" title="Перетащить"><svg viewBox="0 -960 960 960"><path d="M358.41-160Q326-160 303-183.29t-23-56Q280-272 303.23-295t55.86-23q31.91 0 55.41 23.29 23.5 23.29 23.5 56T414.41-183q-23.59 23-56 23Zm241 0Q567-160 544-183.29t-23-56Q521-272 544.23-295t55.86-23q31.91 0 55.41 23.29 23.5 23.29 23.5 56T655.41-183q-23.59 23-56 23Zm-241-241Q326-401 303-423.09t-23-57q0-32.62 23.23-55.77Q326.46-559 359.09-559q31.91 0 55.41 23.23 23.5 23.23 23.5 55.86Q438-445 414.41-423t-56 22Zm241 0Q567-401 544-423.09t-23-57q0-32.62 23.23-55.77Q567.46-559 600.09-559q31.91 0 55.41 23.23 23.5 23.23 23.5 55.86Q679-445 655.41-423t-56 22Zm-241-241Q326-642 303-665.29t-23-56Q280-754 303.23-777t55.86-23q31.91 0 55.41 23.29 23.5 23.29 23.5 56T414.41-665q-23.59 23-56 23Zm241 0Q567-642 544-665.29t-23-56Q521-754 544.23-777t55.86-23q31.91 0 55.41 23.29 23.5 23.29 23.5 56T655.41-665q-23.59 23-56 23Z"/></svg></span></div>`
  const xb = `<button class="pv__x" aria-label="Закрыть"><svg viewBox="0 0 24 24"><circle class="pv__ring-bg" cx="12" cy="12" r="${R}"/><circle class="pv__ring" cx="12" cy="12" r="${R}" stroke-dasharray="${C}"/></svg><span>✕</span></button>`
  const side = (d) => `<span class="${d.sideB ? 'is-b' : 'is-a'}">${d.side}</span>`
  const html = (d, b) => d.type === 'tm' ? `<div class="pv pv--tab pv--sq pv--grid">${tab}
    <div class="pv__hd">${d.logo ? `<img class="pv__hero pv__hero--sq" src="${d.logo}" alt="">` : ''}
      <div class="pv__who"><span class="pv__nick">${d.name}</span><span class="pv__sub">Карты ${d.score || '0'} · ${side(d)}</span></div>${b ? `<span class="pv__vs">vs ${b.name}</span>` : ''}${xb}</div>
    <div class="pv__stats">${st(d.kills, 'Убийства', 'is-k', cmp(d.kills, b?.kills))}${st(d.tw, 'Башни', '', cmp(d.tw, b?.tw))}${st(d.rx, 'Бараки', '', cmp(d.rx, b?.rx))}${st(d.gold ? '+' + k1(d.gold) : '—', 'Золото', d.gold ? 'is-g' : '', '')}</div>
    <div class="pv__heroes">${d.heroes.map((h, i) => `<span>${h ? `<img src="${h}" alt="">` : ''}<small>${d.nicks[i]}</small></span>`).join('')}</div>
    <a class="pv__btn" href="#">Страница команды →</a></div>`
    : `<div class="pv pv--tab pv--sq pv--grid">${tab}
    <div class="pv__hd">${d.hero ? `<img class="pv__hero pv__hero--sq" src="${d.hero}" alt="">` : ''}
      <div class="pv__who"><span class="pv__nick">${d.nick}<b class="pv__line num ${d.line[1]}">${d.line[0]} ${d.linePct}%</b></span><span class="pv__sub">${d.heroName} · Pos ${d.k + 1} ${POS[d.k]} · ${d.team} · ${side(d)}</span></div>${b ? `<span class="pv__vs">vs ${b.nick}</span>` : ''}${xb}</div>
    <div class="pv__stats">${st(d.kda[0], 'K', 'is-k', cmp(d.kda[0], b?.kda[0]))}${st(d.kda[1], 'D', 'is-d', cmp(d.kda[1], b?.kda[1], false))}${st(d.kda[2], 'A', '', cmp(d.kda[2], b?.kda[2]))}${st(k1(d.nw), 'Net Worth', '', cmp(d.nw, b?.nw))}${st(d.gpm, 'GPM', '', cmp(d.gpm, b?.gpm))}${st(d.lh, 'Добив.', '', cmp(d.lh, b?.lh))}</div>
    <a class="pv__btn" href="#">Страница игрока →</a></div>`
  let wins = [] // { d, node, until, x, y }
  const save = () => sessionStorage.setItem(KEY, JSON.stringify(wins.map((w) => ({ d: w.d, until: w.until, x: w.x, y: w.y, at: w.at }))))
  const mark = () => { document.querySelectorAll('.pw-on').forEach((n) => n.classList.remove('pw-on')); document.querySelectorAll('.live-card-team__nm .entity-tag').forEach((t) => { if (wins.some((w) => w.d.type === 'tm' && w.d.name === t.querySelector('.entity-tag__name')?.textContent)) t.classList.add('pw-on') }); document.querySelectorAll('.live-card-pl').forEach((pl) => { if (wins.some((w) => w.d.type === 'pl' && w.d.nick === pl.querySelector('.entity-tag__name')?.textContent)) pl.querySelector('.entity-tag')?.classList.add('pw-on') }) }
  // низ всех прилипших к верху элементов (шапка, лента матчей) — окна под ними, не под шапкой (дирижёр 09.12: «уезжать не должны»)
  const top = () => { let b = 0; for (const n of document.body.querySelectorAll('*')) { const p = getComputedStyle(n).position; if (p !== 'fixed' && p !== 'sticky') continue; if (n.closest('.pv, .pw-hint')) continue; const r = n.getBoundingClientRect(); if (r.top <= 1 && r.height < 200 && r.bottom > b) b = r.bottom } return b + TOP + 20 }   // +20 — ярлычок
  // сетка: ячейки верхнего ряда справа налево + места вплотную к соседям (справа, слева, под); занятое и за краем экрана — нельзя
  const TAB = 28
  const rect = (w) => ({ x: w.x, y: w.y, r: w.x + W, b: w.y + (w.node?.offsetHeight || 220) })
  const hit = (a, b) => a.x < b.r + GAP - 1 && b.x < a.r + GAP - 1 && a.y - TAB < b.b + GAP - 1 && b.y - TAB < a.b + GAP - 1
  function spots(me) {
    const y0 = top(), out = [], h = me.node?.offsetHeight || 220
    // сначала — места вплотную к последнему тронутому окну, потом к остальным (по свежести), в конце — верхний ряд справа налево
    wins.filter((o) => o !== me && o.x != null).sort((a, b) => (b.at || 0) - (a.at || 0)).forEach((o) => { const r = rect(o); out.push({ x: o.x - GAP - W, y: o.y }, { x: r.r + GAP, y: o.y }, { x: o.x, y: r.b + GAP + TAB }) })
    for (let x = innerWidth - GAP - W; x >= GAP; x -= W + GAP) out.push({ x, y: y0 })
    return out.filter((p) => p.x >= GAP - 1 && p.x + W <= innerWidth - GAP + 1 && p.y >= y0 && p.y + h <= innerHeight - GAP)
      .filter((p) => !wins.some((o) => o !== me && o.x != null && hit({ x: p.x, y: p.y, r: p.x + W, b: p.y + h }, rect(o))))
  }
  const put = (w) => { w.node.style.left = w.x + 'px'; w.node.style.top = w.y + 'px' }
  function place(w) { w.at = Date.now(); const s = spots(w); const p = s[0] ?? { x: innerWidth - GAP - W, y: top() }; w.x = p.x; w.y = p.y; put(w) }
  function snap(w) {   // после перетаскивания: ближайшая свободная ячейка в 64 px — прилипнуть, иначе остаться (в пределах экрана)
    let best = null, bd = 64; for (const p of spots(w)) { const d = Math.hypot(p.x - w.x, p.y - w.y); if (d < bd) { bd = d; best = p } }
    if (best) { w.x = best.x; w.y = best.y }
    w.x = Math.min(Math.max(GAP, w.x), innerWidth - W - GAP); w.y = Math.min(Math.max(top(), w.y), innerHeight - w.node.offsetHeight - GAP); put(w)
  }
  function render() {
    wins.forEach((w) => {
      const base = wins.find((x) => x.d.type === w.d.type); const n = el(html(w.d, base && base !== w ? base.d : null)); if (w.node) { n.style.cssText = w.node.style.cssText; w.node.replaceWith(n) } else document.body.append(n)
      w.node = n; wire(w); if (w.x == null) place(w); else put(w)
    })
    mark(); save()
  }
  function remove(w) { clearTimeout(w.t); w.node?.remove(); wins = wins.filter((x) => x !== w); render() }
  function wire(w) {
    const left = w.until - Date.now(), ring = w.node.querySelector('.pv__ring')
    ring.style.strokeDashoffset = C * (1 - left / TTL); ring.getBoundingClientRect()
    ring.style.transition = `stroke-dashoffset ${left}ms linear`; ring.style.strokeDashoffset = C
    clearTimeout(w.t); w.t = setTimeout(() => remove(w), left)
    w.node.querySelector('.pv__x').onclick = () => remove(w)
    const g = w.node.querySelector('.pv__grip'), n = w.node
    g.onpointerdown = (e) => {
      const sx = e.clientX - n.offsetLeft, sy = e.clientY - n.offsetTop; g.setPointerCapture(e.pointerId)
      const mv = (ev) => { w.x = ev.clientX - sx; w.y = ev.clientY - sy; put(w) }
      const up = () => { g.removeEventListener('pointermove', mv); g.removeEventListener('pointerup', up); snap(w); w.at = Date.now(); save() }
      g.addEventListener('pointermove', mv); g.addEventListener('pointerup', up)
    }
  }
  document.addEventListener('click', (e) => {
    const tt = e.target.closest('.live-card-team__nm .entity-tag'), pl = e.target.closest('.live-card-pl'), hit = pl && e.target.closest('.entity-tag, .live-card-pl__hero')
    if (!tt && (!hit || !pl.querySelector('.hero-icon img'))) return
    e.preventDefault(); e.stopPropagation()
    const d = tt ? teamOf(tt) : playerOf(pl), had = wins.find((w) => w.d.id === d.id)
    if (had) { remove(had); return }
    if (wins.length >= MAX) { const old = wins.shift(); clearTimeout(old.t); old.node.remove() }
    wins.push({ d, until: Date.now() + TTL }); render()
  }, true)
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') [...wins].forEach(remove) })
  addEventListener('resize', () => wins.forEach(snap))
  addEventListener('load', () => {
    const s = JSON.parse(sessionStorage.getItem(KEY) || '[]').filter((w) => w.until > Date.now())
    if (s.length) { wins = s.map((w) => ({ d: w.d, until: w.until, x: w.x, y: w.y, at: w.at })); render() }
    const h = el('<div class="pw-hint">Клик по нику, герою или команде — окно вверху, следующее — рядом с последним; тащить за 6 точек — прилипает к соседу; до 3 окон, игрок сравнивается с первым игроком, команда — с первой командой</div>'); document.body.append(h); setTimeout(() => h.remove(), 6000)
    if (/auto=1/.test(location.search)) setTimeout(() => { const pls = [...document.querySelectorAll('.live-card-pl')].filter((p) => p.querySelector('.hero-icon img')); [pls[0], pls[6]].forEach((p) => p?.querySelector('.entity-tag')?.click()); document.querySelector('.live-card-team__nm .entity-tag')?.click() }, 1500)
  })
})()
