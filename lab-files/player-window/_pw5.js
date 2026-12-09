/* Лаба «(B) Окно игрока» v5 (дирижёр 09.12 по v1–v4): только игрок (клик по нику или герою), окно широкое и низкое, как видео;
   одна шапка (герой + ник + позиция, команда); у крестика — кольцо-таймер ~60 с, потом окно пропадает;
   переживает переход на другую страницу (sessionStorage: игрок, место, сколько осталось), закрыть можно сразу. Тащится за шапку. */
(() => {
  const TTL = 60000, KEY = 'pw5'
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
  const st = (v, lbl, cls = '') => `<div class="pv__st"><b class="num ${cls}">${v}</b><small>${lbl}</small></div>`
  const R = 11, C = 2 * Math.PI * R
  const html = (d) => `<div class="pv">
    <div class="pv__hd">${d.hero ? `<img class="pv__hero" src="${d.hero}" alt="">` : ''}
      <div class="pv__who"><span class="pv__nick">${d.nick}</span><span class="pv__sub">${d.heroName} · Pos ${d.k + 1} ${POS[d.k]} · ${d.team} · <span class="${d.sideB ? 'is-b' : 'is-a'}">${d.side}</span></span></div>
      <button class="pv__x" aria-label="Закрыть"><svg viewBox="0 0 28 28"><circle class="pv__ring-bg" cx="14" cy="14" r="${R}"/><circle class="pv__ring" cx="14" cy="14" r="${R}" stroke-dasharray="${C}"/></svg><span>✕</span></button></div>
    <div class="pv__stats">${st(d.kda[0], 'K', 'is-k')}${st(d.kda[1], 'D', 'is-d')}${st(d.kda[2], 'A')}${st(k1(d.nw), 'Net Worth')}${st(d.gpm, 'GPM')}${st(d.lh, 'Добив.')}</div>
    <div class="pv__ft"><span>Линия <b class="num ${d.line[1]}">${d.line[0]} ${d.linePct}%</b></span><a class="pv__go" href="#">Страница игрока →</a></div></div>`
  let win = null, timer = 0
  const save = () => win && sessionStorage.setItem(KEY, JSON.stringify({ d: win.d, x: win.node.offsetLeft, y: win.node.offsetTop, until: win.until }))
  const close = () => { if (!win) return; win.node.remove(); clearTimeout(timer); win = null; sessionStorage.removeItem(KEY); document.querySelectorAll('.pw-on').forEach((n) => n.classList.remove('pw-on')) }
  function show(d, x, y, until) {
    close()
    const node = el(html(d)); document.body.append(node)
    node.style.left = Math.min(Math.max(8, x), innerWidth - node.offsetWidth - 8) + 'px'
    node.style.top = Math.min(Math.max(8, y), innerHeight - node.offsetHeight - 8) + 'px'
    const left = until - Date.now(), ring = node.querySelector('.pv__ring')
    ring.style.strokeDashoffset = C * (1 - left / TTL); ring.getBoundingClientRect()
    ring.style.transition = `stroke-dashoffset ${left}ms linear`; ring.style.strokeDashoffset = C
    win = { d, node, until }; timer = setTimeout(close, left)
    node.querySelector('.pv__x').onclick = close
    const hd = node.querySelector('.pv__hd')
    hd.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.pv__x')) return
      const sx = e.clientX - node.offsetLeft, sy = e.clientY - node.offsetTop; hd.setPointerCapture(e.pointerId)
      const mv = (ev) => { node.style.left = ev.clientX - sx + 'px'; node.style.top = ev.clientY - sy + 'px' }
      const up = () => { hd.removeEventListener('pointermove', mv); hd.removeEventListener('pointerup', up); save() }
      hd.addEventListener('pointermove', mv); hd.addEventListener('pointerup', up)
    })
    save()
  }
  document.addEventListener('click', (e) => {
    const pl = e.target.closest('.live-card-pl'); const hit = pl && e.target.closest('.entity-tag, .live-card-pl__hero')
    if (!hit || !pl.querySelector('.hero-icon img')) return
    e.preventDefault(); e.stopPropagation()
    const d = playerOf(pl); if (win && win.d.nick === d.nick) { close(); return }
    const r = pl.getBoundingClientRect(); show(d, r.left - 40, r.bottom + 8, Date.now() + TTL)
    document.querySelectorAll('.pw-on').forEach((n) => n.classList.remove('pw-on')); pl.querySelector('.entity-tag')?.classList.add('pw-on')
  }, true)
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close() })
  addEventListener('beforeunload', save)
  addEventListener('load', () => {
    const s = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (s && s.until > Date.now()) show(s.d, s.x, s.y, s.until)
    const h = el('<div class="pw-hint">Клик по нику или герою — окно игрока; ~1 мин и пропадёт, обновите страницу — останется</div>'); document.body.append(h); setTimeout(() => h.remove(), 6000)
    if (/auto=1/.test(location.search)) setTimeout(() => { const pl = [...document.querySelectorAll('.live-card-pl')].find((p) => p.getBoundingClientRect().top > 400 && p.querySelector('.hero-icon img')); pl?.querySelector('.entity-tag')?.click() }, 1500)
  })
})()
