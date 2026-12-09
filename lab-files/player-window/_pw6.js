/* Лаба «(B) Окно игрока» v6 (дирижёр 09.12 по v5): несколько окон и сравнение (как v3) в виде v5; окна встают в ряд вверху экрана,
   не над карточками; сверху — ярлычок: широкая ручка — тащить, в ней маленький крестик с кольцом-таймером (~1 мин);
   «Страница игрока» — большой кнопкой. Окна переживают переход на другую страницу (sessionStorage). */
(() => {
  const TTL = 60000, KEY = 'pw6', MAX = 3, W = 360, GAP = 12, TOP = 12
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
    return { nick, k, hero: img?.getAttribute('src'), heroName: heroName(img?.getAttribute('src')), kda,
      team: team.querySelector('.live-card-team__nm .entity-tag__name')?.textContent ?? '', side: sd?.textContent ?? '', sideB: !!sd?.classList.contains('is-b'),
      nw: 2500 + (h % 9000) + kda[0] * 400, gpm: 280 + (h % 380), lh: 40 + (h % 260), line: LINE[h % 3], linePct: 32 + (h % 40) }
  }
  // сравнение с первым окном: стрелка — больше / меньше, цвет — лучше / хуже
  const cmp = (a, b, more = true) => (b == null || a === b ? '' : (a > b ? ' is-hi' : ' is-lo') + ((a > b) === more ? ' is-good' : ' is-bad'))
  const st = (v, lbl, cls = '', c = '') => `<div class="pv__st${c}"><b class="num ${cls}">${v}</b><small>${lbl}</small></div>`
  const R = 8, C = 2 * Math.PI * R
  const html = (d, b) => `<div class="pv pv--tab">
    <div class="pv__tab"><span class="pv__grip" title="Перетащить"><i></i></span><button class="pv__x pv__x--s" aria-label="Закрыть"><svg viewBox="0 0 20 20"><circle class="pv__ring-bg" cx="10" cy="10" r="${R}"/><circle class="pv__ring" cx="10" cy="10" r="${R}" stroke-dasharray="${C}"/></svg><span>✕</span></button></div>
    <div class="pv__hd">${d.hero ? `<img class="pv__hero" src="${d.hero}" alt="">` : ''}
      <div class="pv__who"><span class="pv__nick">${d.nick}</span><span class="pv__sub">${d.heroName} · Pos ${d.k + 1} ${POS[d.k]} · ${d.team} · <span class="${d.sideB ? 'is-b' : 'is-a'}">${d.side}</span></span></div>${b ? `<span class="pv__vs">vs ${b.nick}</span>` : ''}</div>
    <div class="pv__stats">${st(d.kda[0], 'K', 'is-k', cmp(d.kda[0], b?.kda[0]))}${st(d.kda[1], 'D', 'is-d', cmp(d.kda[1], b?.kda[1], false))}${st(d.kda[2], 'A', '', cmp(d.kda[2], b?.kda[2]))}${st(k1(d.nw), 'Net Worth', '', cmp(d.nw, b?.nw))}${st(d.gpm, 'GPM', '', cmp(d.gpm, b?.gpm))}${st(d.lh, 'Добив.', '', cmp(d.lh, b?.lh))}</div>
    <div class="pv__ft"><span>Линия <b class="num ${d.line[1]}">${d.line[0]} ${d.linePct}%</b></span></div>
    <a class="pv__btn" href="#">Страница игрока →</a></div>`
  let wins = [] // { d, node, until, x, y, moved }
  const save = () => sessionStorage.setItem(KEY, JSON.stringify(wins.map((w) => ({ d: w.d, until: w.until, x: w.node.offsetLeft, y: w.node.offsetTop, moved: w.moved }))))
  const mark = () => { document.querySelectorAll('.pw-on').forEach((n) => n.classList.remove('pw-on')); document.querySelectorAll('.live-card-pl').forEach((pl) => { if (wins.some((w) => w.d.nick === pl.querySelector('.entity-tag__name')?.textContent)) pl.querySelector('.entity-tag')?.classList.add('pw-on') }) }
  // ряд вверху экрана справа налево; утащенные окна остаются где бросили
  const top = () => { const hs = [...document.querySelectorAll('header, [class*="header"]')].filter((h) => getComputedStyle(h).position.match(/fixed|sticky/)); return Math.max(0, ...hs.map((h) => h.getBoundingClientRect().bottom)) + TOP + 20 }   // под шапкой сайта (+20 — ярлычок)
  const layout = () => { let x = innerWidth - GAP; const y = top(); wins.forEach((w) => { if (w.moved) return; x -= W; w.node.style.left = x + 'px'; w.node.style.top = y + 'px'; x -= GAP }) }
  function render() {
    const base = wins[0]?.d
    wins.forEach((w, i) => {
      const n = el(html(w.d, i ? base : null)); if (w.node) { n.style.cssText = w.node.style.cssText; w.node.replaceWith(n) } else document.body.append(n)
      w.node = n; wire(w)
    })
    layout(); mark(); save()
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
      const mv = (ev) => { w.moved = true; n.style.left = ev.clientX - sx + 'px'; n.style.top = ev.clientY - sy + 'px' }
      const up = () => { g.removeEventListener('pointermove', mv); g.removeEventListener('pointerup', up); layout(); save() }
      g.addEventListener('pointermove', mv); g.addEventListener('pointerup', up)
    }
  }
  document.addEventListener('click', (e) => {
    const pl = e.target.closest('.live-card-pl'); const hit = pl && e.target.closest('.entity-tag, .live-card-pl__hero')
    if (!hit || !pl.querySelector('.hero-icon img')) return
    e.preventDefault(); e.stopPropagation()
    const d = playerOf(pl), had = wins.find((w) => w.d.nick === d.nick)
    if (had) { remove(had); return }
    if (wins.length >= MAX) { const old = wins.shift(); clearTimeout(old.t); old.node.remove() }
    wins.push({ d, until: Date.now() + TTL }); render()
  }, true)
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') [...wins].forEach(remove) })
  addEventListener('resize', layout); addEventListener('scroll', layout, { passive: true })
  addEventListener('load', () => {
    const s = JSON.parse(sessionStorage.getItem(KEY) || '[]').filter((w) => w.until > Date.now())
    if (s.length) { wins = s.map((w) => ({ d: w.d, until: w.until, moved: w.moved })); render(); wins.forEach((w, i) => { if (w.moved) { w.node.style.left = s[i].x + 'px'; w.node.style.top = s[i].y + 'px' } }) }
    const h = el('<div class="pw-hint">Клик по нику или герою — окно вверху; до 3 окон, второе и третье сравниваются с первым</div>'); document.body.append(h); setTimeout(() => h.remove(), 6000)
    if (/auto=1/.test(location.search)) setTimeout(() => { const pls = [...document.querySelectorAll('.live-card-pl')].filter((p) => p.querySelector('.hero-icon img')); [pls[0], pls[6], pls[3]].forEach((p) => p?.querySelector('.entity-tag')?.click()) }, 1500)
  })
})()
