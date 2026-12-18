/* Лаба match-facts-draft v2–v5 (18.12, 319-4): правая колонка — четыре разных подхода. Вариант — data-v у body; стили — _col.css, виджеты — _side.html.
   ‼️ Тексты фактов и баны — макет, числа и пики сверены со страницей. Фаза — в «Настройках примера». */
{
  const ROUTE = ''
  const AXES = [{ key: 'phase', name: 'Фаза серии', options: [{ v: 'pre0', label: 'До старта' }, { v: 'draft', label: 'Драфт' }, { v: 'live', label: 'Идёт — Map 3' }, { v: 'post', label: 'Завершена' }] }]
  const S = { phase: new URLSearchParams(location.search).get('phase') || 'live' }
  const fr = document.getElementById('page'), V = document.body.dataset.v
  const [CSS, SIDE] = ['_col.css', '_side.txt'].map((f) => { const x = new XMLHttpRequest(); x.open('GET', f, false); x.send(); return x.responseText })
  // страница без запрета узкого окна (в продукте пока html { min-width: 1200px }) + слой правок версии
  const inject = () => { try { const d = fr.contentDocument; if (!d || d.getElementById('lab-patch')) return
    const st = d.createElement('style'); st.id = 'lab-patch'; st.textContent = CSS; d.head.appendChild(st) } catch (e) {} }
  // серии — по ID (по ?state= страница берёт первую с такой фазой, она меняется от сборки); у драфта ID нет — пример
  const ID = { pre0: 'od-1132426', live: 'od-1132388', post: 'od-1132374' }
  const src = () => '../../ui-pages/match-engine.html?lang=ru&state=' + S.phase + (ID[S.phase] ? '&series=' + ID[S.phase] : '')
  function load() { fr.src = src() }

  // факты серии, новые сверху: [где, факт]. ‼️ тексты — макет, числа — со страницы (_db)
  const FACTS = {
    pre0: [['Серия', 'Nigma Galaxy выиграли встречу в группе 2 : 0'], ['Серия', 'Team Yandex взяли на TI 6 из 13 серий'], ['Серия', 'Nigma Galaxy взяли на TI 7 из 10 серий'], ['Серия', 'Победитель выходит в финал верхней сетки']],
    draft: [['Серия', 'Проигравший вылетает с TI 2026'], ['Серия', 'На турнире команды ещё не встречались'], ['Серия', 'BetBoom Team взяли на TI 4 из 8 серий'], ['Серия', 'Team Liquid взяли на TI 7 из 11 серий']],
    live: [['Map 3', 'Первый Roshan — на 24:18'], ['Map 3', 'Doom взят на всех трёх картах серии'], ['Map 3', 'Первым погиб not_me — на 2:00'], ['Map 2', 'Team Spirit взяли карту, 29 : 8'], ['Map 2', 'Larl — 12 / 1 / 7, больше всех убийств на карте'], ['Map 1', 'PARIVISION взяли карту за 42:50 с перевесом 24.7k'], ['Map 1', 'Satanic — 12 / 2 / 12'], ['Серия', 'PARIVISION выиграли встречу в группе 2 : 0'], ['Серия', 'PARIVISION на TI без поражений: 5 из 5 серий'], ['Серия', 'Team Spirit взяли на TI 5 из 7 серий'], ['Серия', 'Победитель выходит в финал верхней сетки']],
    post: [['Серия', 'Team Liquid выиграли серию 2 : 1'], ['Серия', 'Team Falcons вылетают с TI 2026'], ['Серия', 'Вторая победа Liquid над Falcons: в группе тоже 2 : 1'], ['Серия', 'Team Liquid взяли на TI 7 из 11 серий'], ['Серия', 'Team Falcons взяли на TI 4 из 8 серий']],
  }
  const factRows = () => FACTS[S.phase].map(([w, x]) => '<div class="mf__r"><small>' + w + '</small><span>' + x + '</span></div>').join('')
  // в колонке — только целые строки: что не влезло, прячем; остальное — в окне «Все»
  const fit = (w) => { const l = w.querySelector('.mf__l'), r = [...l.children]; r.forEach((e) => { e.hidden = false; e.style.display = '' }); const h = l.getBoundingClientRect().bottom + 1
    const cut = r.findIndex((e) => e.getBoundingClientRect().bottom > h); if (cut > 0) r.slice(cut).forEach((e) => { e.style.display = 'none' })
    const all = w.querySelector('.mf__all'); all.textContent = 'Все · ' + r.length; all.style.display = cut > 0 ? '' : 'none' }
  const injectSide = () => { try { const d = fr.contentDocument; if (!d || !d.getElementById('lab-patch') || d.getElementById('lab-side')) return
    const pr = d.querySelector('.mpage__side .engine-predictions, .mpage__side .mvp'); if (!pr) return
    const box = d.createElement('div'); box.id = 'lab-side'; box.style.display = 'contents'; box.innerHTML = SIDE
    const hasDraft = S.phase === 'live', one = V === 'v2' || V === 'v5'; if (!hasDraft) box.querySelector('.lab-hb').remove()   // маленький драфт — после драфта карты (созвон, блок 13)
    const w = box.querySelector('.mf'), B = d.body; B.dataset.v = V; w.classList.add(one ? 'is-one' : 'is-fill'); if (!hasDraft) w.classList.remove('is-fill'); w.querySelector('.mf__l').innerHTML = factRows()
    w.querySelector('.mf__all').onclick = () => openPanel(d, 1)
    pr.after(box); wireFull(); if (hasDraft) mini(d)
    const panes = [['pred', S.phase === 'post' ? 'MVP' : 'Прогнозы', ICO.pred], ['facts', 'Факты', ICO.facts], ...(hasDraft ? [['draft', 'Драфт', ICO.draft]] : [])]
    if (V === 'v2') { B.dataset.pane = 'pred'; const c = d.createElement('div'); c.className = 'cs'; c.innerHTML = seg(panes.map((p) => p[1]), 0); pr.before(c)
      const ans = [...pr.querySelectorAll('[role="tablist"] button')]; if (ans.length > 1) { const my = d.createElement('button'); let on = 0; my.type = 'button'; my.className = 'my'; my.textContent = 'Мои ответы'; box.prepend(my)
        my.onclick = () => { on = 1 - on; pr.querySelectorAll('[role="tablist"] button')[on].click(); my.textContent = on ? 'К прогнозам' : 'Мои ответы' } }
      segWire(c.firstChild, (i) => { B.dataset.pane = panes[i][0] }) }
    if (V === 'v5') { B.dataset.pane = fr.contentWindow.innerWidth < 1440 ? '' : 'pred'; const r = d.createElement('div'); r.className = 'rl'
      r.innerHTML = panes.map((p) => '<button type="button" data-p="' + p[0] + '">' + p[2] + p[1] + '</button>').join(''); d.querySelector('.mpage__cols').append(r)
      const draw = () => r.querySelectorAll('button').forEach((b) => { const on = b.dataset.p === B.dataset.pane; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on) }); draw()
      r.onclick = (e) => { const p = e.target.closest('button')?.dataset.p; if (!p) return; if (d.querySelector('.lab-sp')) d._labClose(); B.dataset.pane = B.dataset.pane === p ? '' : p; draw(); fr.contentWindow.dispatchEvent(new Event('resize')) } }
    if (V === 'v3') { const L = FACTS[S.phase], f = d.createElement('button'); f.type = 'button'; f.className = 'fl'; f.title = 'Все факты серии'; let i = 0
      const draw = () => { f.innerHTML = ICO.facts + '<small>' + L[i][0] + '</small><span>' + L[i][1] + '</span><small class="num">' + (i + 1) + ' / ' + L.length + '</small>' }; draw()
      f.onclick = () => openPanel(d, 1); d.querySelector('.mpage__main').before(f)
      fr.contentWindow.setInterval(() => { if (!f.matches(':hover')) { i = (i + 1) % L.length; draw() } }, 6000) }   // под курсором стоит
    const cut = () => { if (!one && V !== 'v3') fit(w) }; cut(); new ResizeObserver(cut).observe(d.querySelector('.mpage__side')); d.fonts.ready.then(cut) } catch (e) { console.error(e) } }
  // v5 на ноутбуке: виджет открывается под обложкой (её высота разная на «О серии» и на карте)
  const under = (d) => { const c = d.querySelector('.mpage__cols'), m = d.querySelector('.mpage__main > *'); if (V === 'v5' && c && m) c.style.setProperty('--lab-top', Math.round(m.getBoundingClientRect().top - c.getBoundingClientRect().top) + 'px') }
  const ICO = {"pred": "<svg width=\"18\" height=\"18\" viewBox=\"0 0 960 960\" fill=\"currentColor\" aria-hidden=\"true\"><g transform=\"translate(0 960)\"><path d=\"M298.12-515.46q-60.66 0-103.34-42.88-42.67-42.88-42.67-103.54 0-60.66 42.67-103.34 42.68-42.67 103.34-42.67 60.66 0 103.54 42.67 42.88 42.68 42.88 103.34 0 60.66-42.88 103.54-42.88 42.88-103.54 42.88Zm-.02-91q23.1 0 39.27-16.17t16.17-39.27q0-23.1-16.17-39.05-16.17-15.94-39.27-15.94t-39.05 15.94Q243.11-685 243.11-661.9q0 23.1 15.94 39.27 15.95 16.17 39.05 16.17Zm363.77 454.59q-60.59 0-103.5-42.83t-42.91-103.43q0-60.59 42.88-103.38 42.88-42.79 103.54-42.79 60.66 0 103.46 42.83 42.79 42.83 42.79 103.42T765.3-194.66q-42.83 42.79-103.43 42.79Zm39.08-107.12q15.94-16.12 15.94-39.15 0-23.03-15.94-39.1Q685-353.3 661.9-353.3q-23.1 0-39.27 16.12t-16.17 39.15q0 23.03 16.17 39.1 16.17 16.06 39.27 16.06t39.05-16.12Zm-529.93 43.47q0-19.15 12.68-31.83l529.43-529.19q12.67-12.68 31.71-12.56 19.03.12 31.7 12.8 12.68 12.67 12.68 31.58 0 18.92-12.68 31.59L247.35-183.7q-12.68 12.68-31.83 12.68T183.7-183.7q-12.68-12.67-12.68-31.82Z\"/></g></svg>", "facts": "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M 9 15 H 5.425 q-0.45 0-0.663-0.4 t 0.062-0.775 l 8.45-12.2 q 0.2-0.275 0.5-0.375 t 0.6 0.025 q 0.3 0.125 0.475 0.4 t 0.125 0.6 l-0.975 7.725 h 4.4 q 0.475 0 0.675 0.425 t-0.1 0.8 L 9.7 22.35 q-0.2 0.25-0.513 0.325 T 8.6 22.625 q-0.275-0.125-0.438-0.4 T 8.05 21.625 l 0.95-6.625 Z\"/></svg>", "draft": "<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M 4.5 11.25 q-0.619 0-1.059-0.441 Q 3 10.369 3 9.75 v-5.25 q 0-0.619 0.441-1.06 Q 3.881 3 4.5 3 h 5.25 q 0.619 0 1.06 0.441 Q 11.25 3.881 11.25 4.5 v 5.25 q 0 0.619-0.441 1.059 Q 10.369 11.25 9.75 11.25 H 4.5 Z m 0 9.75 q-0.619 0-1.059-0.441 Q 3 20.119 3 19.5 v-5.25 q 0-0.619 0.441-1.06 Q 3.881 12.75 4.5 12.75 h 5.25 q 0.619 0 1.06 0.441 Q 11.25 13.631 11.25 14.25 v 5.25 q 0 0.619-0.441 1.059 Q 10.369 21 9.75 21 H 4.5 Z m 9.75-9.75 q-0.619 0-1.059-0.441 Q 12.75 10.369 12.75 9.75 v-5.25 q 0-0.619 0.441-1.06 Q 13.631 3 14.25 3 h 5.25 q 0.619 0 1.06 0.441 Q 21 3.881 21 4.5 v 5.25 q 0 0.619-0.441 1.059 Q 20.119 11.25 19.5 11.25 H 14.25 Z m 0 9.75 q-0.619 0-1.059-0.441 Q 12.75 20.119 12.75 19.5 v-5.25 q 0-0.619 0.441-1.06 Q 13.631 12.75 14.25 12.75 h 5.25 q 0.619 0 1.06 0.441 Q 21 13.631 21 14.25 v 5.25 q 0 0.619-0.441 1.059 Q 20.119 21 19.5 21 H 14.25 Z\"/></svg>"}
  const seg = (L, on) => '<div role="tablist" class="segment segment--fill"><span class="segment__thumb" aria-hidden="true"></span>' + L.map((x, i) => '<button type="button" role="tab" aria-selected="' + (i === on) + '" class="segment__btn' + (i === on ? ' is-on' : '') + '">' + x + '</button>').join('') + '</div>'
  // драфты серии под сеткой: карта и пики двух команд (Spirit — PARIVISION)
  const mini = (d) => { const w = d.querySelector('.lab-hb'), m = d.createElement('div'); m.className = 'hm'
    m.innerHTML = Object.entries(DR).reverse().map(([k, x]) => '<div class="hm__r">' + k + [x.a, x.b].map((l) => '<span>' + l.map((n) => icon(d, n)).join('') + '</span>').join('') + '</div>').join(''); w.append(m) }
  // v4: «График · Драфт» над графиком; кнопки страницы перерисовываются — ставим заново, если пропали
  const center = (d) => { if (V !== 'v4' || S.phase !== 'live') return; const map = d.querySelector('.mpage__main > .map'); let g = d.querySelector('.gd'), dv = d.querySelector('.dv') || d._dv
    if (!dv) { const hb = d.querySelector('.lab-hb'); if (!hb) return; const f = hb.closest('.tt-frame'); dv = d.createElement('section'); dv.className = 'dv tt-full'; dv.append(hb); f.remove() }
    if (!d.querySelector('.match-page__tabs .is-on')?.textContent.trim().startsWith('Map')) { g?.remove(); dv.remove(); d._dv = dv; d.body.dataset.center = ''; return }
    if (!map) return; if (!dv.isConnected) map.after(dv)
    if (g) return; const tools = d.querySelector('.match-page__tools'); const c = d.createElement('div'); c.className = 'gd' + (tools ? '' : ' gd--row'); c.innerHTML = seg(['График', 'Драфт'], d.body.dataset.center === 'draft' ? 1 : 0).replace('segment--fill', '')
    if (tools) tools.prepend(c); else map.before(c)
    segWire(c.firstChild, (i) => { d.body.dataset.center = i ? 'draft' : '' }) }

  // пики — со страницы (a — Team Spirit, b — PARIVISION); баны — макет
  const DR = {
    'Map 1': { a: ['Hoodwink', 'Undying', 'Night Stalker', 'Ember Spirit', 'Terrorblade'], b: ["Nature's Prophet", 'Slark', 'Doom', 'Ogre Magi', 'Rubick'], ban: ['Phantom Lancer', 'Puck', 'Pudge', 'Muerta', 'Naga Siren', 'Nyx Assassin', 'Outworld Devourer'] },
    'Map 2': { a: ['Phantom Lancer', 'Night Stalker', 'Doom', 'Clockwerk', 'Winter Wyvern'], b: ['Dark Willow', 'Undying', 'Timbersaw', 'Puck', 'Drow Ranger'], ban: ['Slardar', 'Storm Spirit', 'Witch Doctor', 'Skywrath Mage', 'Slark', 'Snapfire', 'Sniper'] },
    'Map 3': { a: ['Sven', 'Invoker', 'Underlord', 'Winter Wyvern', 'Lion'], b: ['Dark Willow', 'Mirana', 'Doom', 'Ember Spirit', 'Shadow Fiend'], ban: ['Anti-Mage', 'Axe', 'Beastmaster', 'Enigma', 'Faceless Void', 'Morphling', 'Necrophos'] },
  }
  const tabMap = (d) => { const t = d.querySelector('.match-page__tabs .is-on')?.textContent.trim(); return DR[t] ? t : 'Map 3' }
  // драфт показывает карту выбранной вкладки; на Overview — текущую
  const paintDraft = (d) => { const w = d.querySelector('.lab-hb'), m = tabMap(d); if (!w || w.dataset.map === m) return; w.dataset.map = m
    const x = DR[m]; w.querySelectorAll('.hero-board__h').forEach((e) => { const n = e.querySelector('.hero-icon').title; e.className = 'hero-board__h' + (x.a.includes(n) ? ' is-a' : x.b.includes(n) ? ' is-b' : x.ban.includes(n) ? ' is-ban' : '') })
    w.querySelector('.lab-hb__chip').innerHTML = (m === 'Map 3' ? '<span class="live-dot"></span>' : '') + m }
  const icon = (d, n) => { const e = d.querySelector('.lab-hb .hero-icon[title="' + n + '"] img'); return e ? '<img title="' + n + '" src="' + e.getAttribute('src') + '" alt="" />' : n }
  const FB_OPEN = '<button type="button" aria-label="На весь экран" title="На весь экран" class="button button--tonal button--s button--icon-only tt-btn tt-full-btn"><svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="flex: 0 0 auto;"><path transform="translate(0 24) scale(0.025)" d="M280-280h120q17 0 28.5 11.5T440-240q0 17-11.5 28.5T400-200H240q-17 0-28.5-11.5T200-240v-160q0-17 11.5-28.5T240-440q17 0 28.5 11.5T280-400v120Zm400-400H560q-17 0-28.5-11.5T520-720q0-17 11.5-28.5T560-760h160q17 0 28.5 11.5T760-720v160q0 17-11.5 28.5T720-520q-17 0-28.5-11.5T680-560v-120Z"></path></svg></button>', FB_CLOSE = '<button type="button" aria-label="Свернуть" title="Свернуть (Esc)" class="button button--tonal button--s button--icon-only tt-btn tt-full-btn"><svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="flex: 0 0 auto;"><path transform="translate(0 24) scale(0.025)" d="M360-360H240q-17 0-28.5-11.5T200-400q0-17 11.5-28.5T240-440h160q17 0 28.5 11.5T440-400v160q0 17-11.5 28.5T400-200q-17 0-28.5-11.5T360-240v-120Zm240-240h120q17 0 28.5 11.5T760-560q0 17-11.5 28.5T720-520H560q-17 0-28.5-11.5T520-560v-160q0-17 11.5-28.5T560-760q17 0 28.5 11.5T600-720v120Z"></path></svg></button>'
  // как FullFrame таблиц: заглушка той же высоты, окно .tt-full поверх .tt-backdrop, html.tt-modal, Esc / клик мимо — закрыть
  const toggleFull = (d) => { const w = d.querySelector('.lab-hb'), box = w.parentElement, fr2 = d.querySelector('.tt-frame[data-lab]'), on = !box.classList.contains('tt-full'), root = d.documentElement
    // колонка матча с contain — окно уносим в body (в продукте FullFrame не в такой колонке), закрыли — обратно на место
    if (on) d.body.appendChild(box); else fr2.appendChild(box)
    if (on) { fr2.style.minHeight = fr2.dataset.h + 'px'; box.classList.add('tt-full'); box.setAttribute('role', 'dialog'); w.classList.add('widget--full')
      const bd = d.createElement('div'); bd.className = 'tt-backdrop'; bd.onclick = () => toggleFull(d); d.body.appendChild(bd)
      root.style.overflow = 'hidden'; root.classList.add('tt-modal'); d._esc = (e) => { if (e.key === 'Escape') toggleFull(d) }; d.addEventListener('keydown', d._esc) }
    else { fr2.style.minHeight = ''; box.classList.remove('tt-full'); box.removeAttribute('role'); w.classList.remove('widget--full'); d.querySelector('.tt-backdrop')?.remove()
      root.style.overflow = ''; root.classList.remove('tt-modal'); d.removeEventListener('keydown', d._esc) }
    const b = w.querySelector('.lab-hb__open'); b.outerHTML = (on ? FB_CLOSE : FB_OPEN).replace('class="', 'class="lab-hb__open ')
    w.querySelector('.lab-hb__open').onclick = () => toggleFull(d) }
  const wireFull = () => { try { const d = fr.contentDocument; const w = d && d.querySelector('.lab-hb'); if (!w || w.dataset.w) return; w.dataset.w = 1
    const f = d.createElement('div'); f.className = 'tt-frame'; f.dataset.lab = 1; const box = d.createElement('div'); w.before(f); f.appendChild(box); box.appendChild(w)
    const last = Object.keys(DR).length - 1
    const rows = Object.entries(DR).map(([m, x], i) => '<tr' + (i === last ? ' class="is-now"' : '') + '><td><span class="lab-tag' + (i === last ? ' is-now' : '') + '">' + (i === last ? '<span class="live-dot"></span>' : '') + m + '</span></td><td><span>' + x.a.map((n) => icon(d, n)).join('') + '</span></td><td><span>' + x.b.map((n) => icon(d, n)).join('') + '</span></td><td class="is-ban"><span>' + x.ban.map((n) => icon(d, n)).join('') + '</span></td></tr>').join('')
    const t = d.createElement('div'); t.className = 'lab-hb__table'; t.innerHTML = '<table><thead><tr><th>Карта</th><th>Пики <span class=\"lab-tag\"><img src=\"../_db/img/teams-fit/team-spirit.png\" alt=\"\" />Spirit</span></th><th>Пики <span class=\"lab-tag\"><img src=\"../_db/img/teams-fit/parivision.png\" alt=\"\" />PARIVISION</span></th><th>Баны</th></tr></thead><tbody>' + rows + '</tbody></table>'; w.appendChild(t)

    const grid = (n) => d.querySelector('.lab-hb .hero-board .hero-icon[title="' + n + '"]')?.parentElement
    const hl = (n, on) => { grid(n)?.classList.toggle('is-hl', on); d.querySelectorAll('.lab-hb__table img[title="' + n + '"]').forEach((e) => e.classList.toggle('is-hl', on)) }
    w.addEventListener('mouseover', (e) => { const n = e.target.closest('img[title], .hero-icon[title]')?.getAttribute('title') || e.target.closest('.hero-board__h')?.querySelector('.hero-icon')?.getAttribute('title'); if (n) hl(n, true) })
    w.addEventListener('mouseout', (e) => { const n = e.target.closest('img[title], .hero-icon[title]')?.getAttribute('title') || e.target.closest('.hero-board__h')?.querySelector('.hero-icon')?.getAttribute('title'); if (n) hl(n, false) })
    f.dataset.h = box.offsetHeight; w.querySelector('.lab-hb__open').onclick = () => toggleFull(d) } catch (e) {} }

  const labWatch = (fn) => { const tick = () => { try { const d = fr.contentDocument; if (d && d.body && !d.body.dataset.labw) { d.body.dataset.labw = 1; new MutationObserver(() => { if (d._labT) return; d._labT = setTimeout(() => { d._labT = 0; fn(d) }, 250) }).observe(d.body, { childList: true, subtree: true }); fn(d) } } catch (e) {} }
    fr.addEventListener('load', () => { [500, 1200, 2500].forEach((t) => setTimeout(tick, t)) }) }


  // сегмент: ползунок под нажатой кнопкой (как Segment продукта)
  const segWire = (root, onPick) => { const btns = [...root.querySelectorAll('.segment__btn')], th = root.querySelector('.segment__thumb')
    // ползунок — от края самого сегмента (offsetLeft считался от другого родителя и съезжал), пересчёт при смене ширины
    const put = (b) => { const r = root.getBoundingClientRect(), q = b.getBoundingClientRect(); th.style.width = q.width + 'px'; th.style.transform = 'translateX(' + (q.left - r.left - root.clientLeft) + 'px)' }
    new ResizeObserver(() => put(btns.find((x) => x.classList.contains('is-on')))).observe(root)
    btns.forEach((b, i) => b.onclick = () => { btns.forEach((x) => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-selected', x === b) }); put(b); onPick(i) })
    requestAnimationFrame(() => put(btns.find((b) => b.classList.contains('is-on')))) }

  const SEG = "<div role=\"tablist\" class=\"segment segment--fill lab-evseg\"><span class=\"segment__thumb\" aria-hidden=\"true\"></span><button type=\"button\" role=\"tab\" aria-selected=\"true\" class=\"segment__btn is-on\">\u0421\u043e\u0431\u044b\u0442\u0438\u044f<small class=\"engine-predictions__count num\">{N}</small></button><button type=\"button\" role=\"tab\" aria-selected=\"false\" class=\"segment__btn\">\u0424\u0430\u043a\u0442\u044b<small class=\"engine-predictions__count num\">10</small></button></div>", CLOSE = "<button type=\"button\" class=\"side-panel__sq\" title=\"\u0417\u0430\u043a\u0440\u044b\u0442\u044c (Esc)\" aria-label=\"\u0417\u0430\u043a\u0440\u044b\u0442\u044c\"><svg class=\"icon\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\" style=\"flex: 0 0 auto;\"><g><path d=\"M 12 13.05 6.75 18.3 q-0.225 0.225-0.525 0.225 t-0.525-0.225 q-0.225-0.225-0.225-0.525 t 0.225-0.525 l 5.25-5.25-5.25-5.25 q-0.225-0.225-0.225-0.525 t 0.225-0.525 q 0.225-0.225 0.525-0.225 t 0.525 0.225 l 5.25 5.25 5.25-5.25 q 0.225-0.225 0.525-0.225 t 0.525 0.225 q 0.225 0.225 0.225 0.525 t-0.225 0.525 L 13.05 12 l 5.25 5.25 q 0.225 0.225 0.225 0.525 t-0.225 0.525 q-0.225 0.225-0.525 0.225 t-0.525-0.225 L 12 13.05 Z\"></path></g></svg></button>"
  const LAB_EV = {}   // события по картам: лента берётся у самого лога страницы
  const openPanel = (d, tab) => { const side = d.querySelector('.mpage__side'), old = side.querySelector('.lab-sp'); if (old) { old.querySelector('.side-panel__sq').click(); return }
    const m = tabMap(d), ev = S.phase === 'live' && LAB_EV[m], lb = d.querySelector('.match-page-log'), nEv = ev ? (ev.match(/evlog__r/g) || []).length : 0
    side.classList.add('lab-sp-on'); d.body.dataset.win = 1; lb?.classList.add('is-on'); const p = d.createElement('section'); p.className = 'side-panel lab-sp'
    p.innerHTML = '<div class="side-panel__header"><span class="side-panel__tt"><b>' + (ev ? 'События и факты' : 'Факты серии') + '</b><small></small></span>' + CLOSE + '</div><div class="side-panel__bd">' + (ev ? SEG.replace('{N}', nEv).replace('>10<', '>' + FACTS.live.length + '<') : '') + '<div class="lab-sp__body"></div></div>'
    p.querySelector('small').textContent = ev ? m + ' · Team Spirit — PARIVISION' : ''
    const body = p.querySelector('.lab-sp__body'), show = (i) => { body.innerHTML = i ? '<div class="mf__l">' + factRows() + '</div>' : '<div class="evlog event-log evlog-big lab-sp__list"><div class="evlog__list">' + ev + '</div></div>' }
    side.prepend(p); if (ev) { const bs = [...p.querySelectorAll('.segment__btn')]; bs.forEach((b, i) => { b.classList.toggle('is-on', i === tab); b.setAttribute('aria-selected', i === tab) }); segWire(p.querySelector('.segment'), show) }
    show(ev ? tab : 1)
    const close = () => { p.remove(); side.classList.remove('lab-sp-on'); delete d.body.dataset.win; d.querySelector('.match-page-log')?.classList.remove('is-on'); d.removeEventListener('keydown', esc); const w = d.querySelector('.mf'); if (w && V === 'v4') fit(w) }, esc = (e) => { if (e.key === 'Escape') close() }
    p.querySelector('.side-panel__sq').onclick = close; d.addEventListener('keydown', esc); d._labClose = close }
  labWatch((d) => { injectSide(); under(d); if (S.phase !== 'live') return; center(d)
    const was = d.querySelector('.lab-hb')?.dataset.map; paintDraft(d); const m = tabMap(d)
    if (was && was !== m && d.querySelector('.lab-sp')) d._labClose()   // сменили карту — окно прошлой закрыто
    const lb = d.querySelector('.match-page-log'); if (!lb) return
    if (!LAB_EV[m]) { const ev = d.querySelector('.map__row .evlog__list'); if (!ev) { if (lb.dataset.o !== m) { lb.dataset.o = m; lb.click() } return }
      LAB_EV[m] = ev.innerHTML; lb._own = 1; lb.click(); lb._own = 0; return }   // закрываем сам лог страницы, не окно
    if (d.querySelector('.map__row .evlog')) return
    let n = lb.querySelector('.lab-logbtn__n'); if (!n) { lb.classList.remove('button--icon-only'); lb.classList.add('lab-logbtn'); lb.insertAdjacentHTML('beforeend', '<span class="lab-logbtn__n num"></span>'); n = lb.querySelector('.lab-logbtn__n'); lb.title = 'События и факты'
      lb.addEventListener('click', (e) => { if (lb._own || !LAB_EV[tabMap(d)]) return; e.stopImmediatePropagation(); e.preventDefault(); openPanel(d, 0) }, true) }
    const c = String((LAB_EV[m].match(/evlog__r/g) || []).length); if (n.textContent !== c) n.textContent = c })
  fr.addEventListener('load', () => { [400, 1000, 2000].forEach((t) => setTimeout(wireFull, t)) })
  fr.addEventListener('load', () => { [300, 900, 1800].forEach((t) => setTimeout(injectSide, t)) })
  fr.addEventListener('load', () => { inject(); setTimeout(inject, 300) })
  window.LAB = {
    axes: () => AXES.map((a) => ({ key: a.key, name: a.name, value: S[a.key], options: a.options })),
    set: (k, v) => { S[k] = v; load() },
    toggles: () => [], toggle: () => {}, flows: () => [], cur: () => null, go: () => {},
    caption: () => AXES.map((a) => (a.options.find((o) => o.v === S[a.key]) || {}).label).join(' · '),
  }
  load()
}
