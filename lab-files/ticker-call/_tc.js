/* Лаба ticker-call, v1 — бегущая строка шапки сайта (MatchTicker v6) по созвону 11.12 с Никитой, поверх готовой страницы.
   GS-002 (блок 1): счёт серии по картам — у идущих и завершённых всегда.
   GS-003 (блок 2): матч не сегодня — дата в плашке времени («22.08 · 01:00» или «Завтра · 01:00»), сегодня — только время.
   GS-004 (блок 3): Live — номер карты, счёт серии (на Map 1 — 0:0); Dota 2 — минута карты, CS2 — раунд; Draft — явной плашкой.
   GS-005 (блок 4): перенесённый — плашка «Перенесён», по наведению новая дата (или «пока неизвестна»); статусы — плашками одного вида.
   ‼️ Выдумка лабы: в базе один идущий и один ближайший матч, остальные состояния — демо на командах из базы; CS2 — у NAVI, MongolZ, MOUZ, FaZe.
   v2 (дирижёр 14.12 по v1): команды — нашим тегом (EntityTag v3: ссылка на команду, плашка при наведении), матч — клик по остальной строке;
        Draft и пауза между картами — в формате Live: «Map 2 · Draft», «Map 2 · Break» (вместо «Map 1 завершилась → Map 2»);
        подсказка переноса — каждый кусок с большой; у плашки времени со стороны часов отступ меньше (оптика).
   v3 (дирижёр 14.12 по v2): Live (идёт, Draft, Break) — фиолетовой плашкой, как акцент сайта, а не красной.
   v4 (дирижёр 14.12 по v3): Live — как метка карты в продукте (MapChip live: серая плашка, мигающая фиолетовая точка), не заливкой;
        «Перенесён» длинно — коротко по-английски, вид в «Настройках примера» (Moved / PPD / значок); строку можно двигать:
        наведение — стоп, колесо или перетаскивание мышью — листает (клик после перетаскивания не срабатывает); сама дальше едет с того же места.
   v5 (дирижёр 14.12 по v4: «подлагивает, проверь адаптивность»): как v4, плавнее и для телефона —
        движение — анимацией браузера (Web Animations, крутится вне основного потока, как CSS у v1–v3), колесо и перетаскивание
        только сдвигают её время; ширина ленты меряется после отрисовки, шрифтов и смены размера; сверка с меню аватара — не чаще раза в кадр; остановка по наведению — только мышью (на телефоне тап не замораживает строку),
        палец тянет строку по горизонтали, вертикальная прокрутка страницы не ломается.
   v6 (дирижёр 14.12 по v5): перенос — не меткой слева, а в плашке времени, как дата и время: значок переноса из библиотеки
        (Icon «event-repeat», жёлтый — как у переноса в карточке матча), прежние дата и время зачёркнуты; новая дата — наведением,
        на телефоне — долгим нажатием (тап по-прежнему открывает матч).
   v7 (дирижёр 14.12 по v6): Live без плашки — точка и текст, главным остаётся счёт; плашка переноса — в одном тоне,
        как зелёный итог: жёлтый значок и текст на жёлтой подложке, а не на серой.
   v8 (дирижёр 14.12 по v7: «много места под неактуальную дату — может, ставить новую без зачёркивания»): в плашке переноса —
        значок и новые дата и время (как у ближайших: сегодня — только время); новой даты нет — значок и «TBD»;
        прежние дата и время — в подсказке: «Перенесён · Было 21.08 · 19:00».
   Все версии: «Скрывать счёт» и «Строка матчей» из меню аватара (prefs шапки v6, localStorage gs-header-prefs) действуют и на строку лабы:
        счёт «•:•», без зелёного итога и серого проигравшего; строка выключена — пропадает.
   «Сейчас» в демо — 21.08, 15:00 по Москве (как у идущего матча в базе). Своя строка встаёт вместо продуктовой (та скрыта). */
(() => {
  const I = window.TC_INIT || {}, S = { date: I.date || 'dm', moved: I.moved || 'en', spoil: false }, V2 = I.v !== 'v1', V3 = !['v1', 'v2'].includes(I.v), V4 = !['v1', 'v2', 'v3'].includes(I.v), V5 = !['v1', 'v2', 'v3', 'v4'].includes(I.v), V6 = !['v1', 'v2', 'v3', 'v4', 'v5'].includes(I.v), V7 = !['v1', 'v2', 'v3', 'v4', 'v5', 'v6'].includes(I.v), V8 = !['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7'].includes(I.v)
  const spoilNow = () => { try { return JSON.parse(localStorage.getItem('gs-header-prefs') || '{}').spoil === true } catch { return false } }
  const TAG = { parivision: 'PARI', 'team-spirit': 'Spirit', 'betboom-team': 'BB', og: 'OG', 'team-liquid': 'Liquid', 'team-falcons': 'FLCN', 'natus-vincere': 'NAVI', 'the-mongolz': 'MongolZ',
    'team-resilience': 'Resilience', 'lgd-gaming': 'LGD', 'team-yandex': 'Yandex', 'nigma-galaxy': 'NGX', 'vici-gaming': 'VG', 'tundra-esports': 'Tundra', 'mouz': 'MOUZ', 'faze-clan': 'FaZe',
    'aurora-gaming': 'Aurora', 'heroic': 'HEROIC', '1w-team': '1w', 'team-tidebound': 'Tidebound' }
  const NAME = { parivision: 'PARIVISION', 'team-spirit': 'Team Spirit', 'betboom-team': 'BetBoom Team', og: 'OG', 'team-liquid': 'Team Liquid', 'team-falcons': 'Team Falcons', 'natus-vincere': 'Natus Vincere', 'the-mongolz': 'The MongolZ',
    'team-resilience': 'Team Resilience', 'lgd-gaming': 'LGD Gaming', 'team-yandex': 'Team Yandex', 'nigma-galaxy': 'Nigma Galaxy', 'vici-gaming': 'Vici Gaming', 'tundra-esports': 'Tundra Esports', mouz: 'MOUZ', 'faze-clan': 'FaZe Clan',
    'aurora-gaming': 'Aurora Gaming', heroic: 'HEROIC', '1w-team': '1w Team', 'team-tidebound': 'Team Tidebound' }
  const GAME = { dota2: ['dota.svg', 'Dota 2'], cs2: ['cs.svg', 'CS2'] }
  /* st: live · draft · pause (карта завершилась, следующая не началась) · soon · moved (перенесён) · done
     day: 0 — сегодня, 1 — завтра (после полуночи). Время — по Москве. */
  const M = [
    { g: 'dota2', st: 'live', a: 'parivision', b: 'team-spirit', s: [1, 1], map: 3, min: 33, href: 'match-engine.html?state=live' },
    { g: 'cs2', st: 'live', a: 'natus-vincere', b: 'the-mongolz', s: [1, 0], map: 2, round: 17 },
    { g: 'dota2', st: 'live', a: 'betboom-team', b: 'og', s: [0, 0], map: 1, min: 6 },
    { g: 'dota2', st: 'draft', a: 'team-liquid', b: 'team-falcons', s: [1, 0], map: 2 },
    { g: 'dota2', st: 'pause', a: 'team-resilience', b: 'lgd-gaming', s: [1, 0], map: 1 },
    { g: 'dota2', st: 'soon', a: 'team-yandex', b: 'nigma-galaxy', day: 0, t: '17:12', href: 'match-engine.html?state=pre0' },
    { g: 'cs2', st: 'soon', a: 'mouz', b: 'faze-clan', day: 0, t: '23:00' },
    { g: 'dota2', st: 'soon', a: 'tundra-esports', b: 'vici-gaming', day: 1, t: '01:00' },
    { g: 'dota2', st: 'moved', a: 'aurora-gaming', b: '1w-team', day: 0, t: '19:00', to: { d: '23.08', t: '18:00' } },
    { g: 'cs2', st: 'moved', a: 'heroic', b: 'team-tidebound', day: 0, t: '20:30', to: null },
    { g: 'dota2', st: 'done', a: 'team-liquid', b: 'team-falcons', s: [2, 1], href: 'match-engine.html?state=post' },
    { g: 'dota2', st: 'done', a: 'betboom-team', b: '1w-team', s: [2, 1], href: 'match-engine.html?state=post' },
    { g: 'cs2', st: 'done', a: 'natus-vincere', b: 'mouz', s: [0, 2] },
  ]
  const CLOCK = '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M12.825 11.7V7.425q0-.325-.213-.537T12.075 6.675q-.325 0-.537.213T11.325 7.425V12q0 .15.05.275t.15.25l3.6 3.725q.225.25.562.238T16.25 16.25q.225-.225.225-.55t-.225-.55ZM12 22q-2.05 0-3.875-.788t-3.188-2.15Q3.575 17.7 2.788 15.875T2 12q0-2.05.788-3.875t2.15-3.188Q6.3 3.575 8.125 2.788T12 2q2.05 0 3.875.788t3.188 2.15Q20.425 6.3 21.213 8.125T22 12q0 2.05-.788 3.875t-2.15 3.188Q17.7 20.425 15.875 21.213T12 22Z"/></svg>'
  const MOVED = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M10 15h5m-2-2 2 2-2 2"/></svg>'
  const REPEAT = '<svg class="tc-rep" viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path transform="translate(0 24) scale(0.025)" d="M180-80q-24 0-42-18t-18-42v-620q0-24 18-42t42-18h65v-28q0-13.6 9-22.8 9-9.2 23.02-9.2t23.5 9.2Q310-861.6 310-848v28h340v-28q0-13.6 9-22.8 9-9.2 23.02-9.2t23.5 9.2Q715-861.6 715-848v28h65q24 0 42 18t18 42v270q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-80H180v430h294q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32Q486.75-80 474-80H180ZM760 0q-64 0-114.5-35.5T573-128q-5-11 2.5-21.5T595-160q14 0 25.5 8.5T639-130q18 32 50 51t71 19q58 0 99-41t41-99q0-58-41-99t-99-41q-29 0-54 10.5T662-300h28q13 0 21.5 8.5T720-270q0 13-8.5 21.5T690-240H590q-12.75 0-21.37-8.63Q560-257.25 560-270v-100q0-13 8.5-21.5T590-400q13 0 21.5 8.5T620-370v27q27-26 63-41.5t77-15.5q83 0 141.5 58.5T960-200q0 83-58.5 141.5T760 0Z"/></svg>'
  const DAY = (d) => d === 0 ? '' : S.date === 'word' ? 'Завтра' : '22.08'
  const team = (id, dim) => V2
    ? `<a class="entity-tag entity-tag--team tc-tag${dim ? ' is-dim' : ''}" href="team-engine.html?team=${id}" title="${NAME[id]}"><span class="avatar avatar--team entity-tag__pic"><img alt="" src="${I.logos}${id}.png"></span><span class="entity-tag__name">${TAG[id]}</span></a>`
    : `<span class="site-header-ticker__t${dim ? ' is-dim' : ''}" title="${NAME[id]}"><span class="avatar avatar--team team-logo" style="--av-s: 18px;"><img alt="" src="${I.logos}${id}.png"></span>${TAG[id]}</span>`
  const chip = (m) => {
    if (m.st === 'live') return `<b class="tc-st tc-st--live"><i></i>Map ${m.map} · ${m.g === 'cs2' ? 'R' + m.round : String(m.min).padStart(2, '0') + '′'}</b>`
    if (V2 && m.st === 'draft') return `<b class="tc-st tc-st--live"><i></i>Map ${m.map} · Draft</b>`
    if (V2 && m.st === 'pause') return `<b class="tc-st tc-st--live"><i></i>Map ${m.map + 1} · Break</b>`
    if (m.st === 'draft') return `<b class="tc-st tc-st--draft">Draft · Map ${m.map}</b>`
    if (m.st === 'pause') return `<b class="tc-st">Map ${m.map} завершилась</b>`
    if (V6 && m.st === 'moved') return ''
    if (V4 && m.st === 'moved') return S.moved === 'icon'
      ? `<b class="tc-st tc-st--moved tc-st--ic" aria-label="Перенесён">${MOVED}</b>`
      : `<b class="tc-st tc-st--moved">${S.moved === 'ppd' ? 'PPD' : 'Moved'}</b>`
    if (m.st === 'moved') return `<b class="tc-st tc-st--moved">Перенесён</b>`
    return ''
  }
  const mid = (m) => {
    if (m.st === 'soon') { const d = DAY(m.day); return `<b class="site-header-ticker__s site-header-ticker__s--time tc-time num">${CLOCK}${d ? `<span class="tc-day">${d}</span>` : ''}${m.t}</b>` }
    if (V8 && m.st === 'moved') return `<b class="site-header-ticker__s site-header-ticker__s--time tc-time tc-moved num" aria-label="Перенесён">${REPEAT}${m.to ? `<span class="tc-day">${m.to.d}</span>${m.to.t}` : 'TBD'}</b>`
    if (V6 && m.st === 'moved') return `<b class="site-header-ticker__s site-header-ticker__s--time tc-time tc-moved num" aria-label="Перенесён">${REPEAT}<s>21.08 · ${m.t}</s></b>`
    if (m.st === 'moved') return `<b class="site-header-ticker__s tc-old num">${m.t}</b>`
    if (S.spoil) return `<b class="site-header-ticker__s num" aria-label="Счёт скрыт">•:•</b>`
    return `<b class="site-header-ticker__s num${m.st === 'done' ? ' site-header-ticker__s--fin' : ''}">${m.s[0]}:${m.s[1]}</b>`
  }
  const item = (m) => {
    const win = m.st === 'done' && !S.spoil ? (m.s[0] > m.s[1] ? 'a' : 'b') : '', T = m.href && !V2 ? 'a' : 'span'
    const tip = V8 && m.st === 'moved' ? ` data-tip="Перенесён${m.to ? '' : ' · Новая дата пока неизвестна'} · Было 21.08 · ${m.t}"`
      : m.st === 'moved' ? ` data-tip="${m.to ? (V2 ? `Перенесён · Новая дата ${m.to.d} · ${m.to.t}` : `Перенесён · новая дата ${m.to.d} · ${m.to.t}`) : (V2 ? 'Перенесён · Новая дата пока неизвестна' : 'Перенесён · новая дата пока неизвестна')}"` : ''
    return `<${T} class="site-header-ticker__m is-${m.st === 'live' || m.st === 'done' ? m.st : m.st === 'soon' ? 'soon' : 'pause'} tc-m"${m.href ? (V2 ? ` data-href="${m.href}"` : ` href="${m.href}"`) : ''}${tip} title="${NAME[m.a]} — ${NAME[m.b]} · Bo3">`
      + `<span role="img" aria-label="${GAME[m.g][1]}" class="game-ic site-header-ticker__g" style="width: 12px; height: 12px; mask-image: url(&quot;${I.games}${GAME[m.g][0]}&quot;);"></span>`
      + chip(m) + team(m.a, win === 'b') + mid(m) + team(m.b, win === 'a')
      + (m.st === 'pause' && !V2 ? `<span class="site-header-ticker__nx">Map ${m.map + 1}</span>` : '') + `</${T}>`
  }
  let nav = null, tipEl = null, key = ''
  const draw = () => {
    const orig = document.querySelector('nav.site-header-ticker:not(.tc-nav)')
    if (!orig) { nav?.remove(); nav = null; key = ''; return }   // «Строка матчей» выключена — строки нет
    S.spoil = spoilNow(); key = S.date + S.spoil + S.moved
    if (!nav || !nav.isConnected) { nav = document.createElement('nav'); nav.className = orig.className + ' tc-nav'; nav.setAttribute('aria-label', orig.getAttribute('aria-label') || ''); orig.after(nav) }
    nav.style.setProperty('--d', M.length * 10 + 's')
    const row = M.map(item).join(''); nav.innerHTML = `<div class="site-header-ticker__in">${row}${row}</div>`
    if (V4) run()
  }
  /* подсказка с новой датой — вне строки (у строки overflow: hidden) */
  const showTip = (m) => {
    if (!tipEl) { tipEl = document.createElement('div'); tipEl.className = 'tc-tip'; tipEl.setAttribute('role', 'tooltip'); document.body.append(tipEl) }
    const r = m.getBoundingClientRect(); tipEl.textContent = m.dataset.tip; tipEl.hidden = false
    tipEl.style.left = Math.max(4, Math.min(r.left, innerWidth - tipEl.offsetWidth - 4)) + 'px'; tipEl.style.top = r.bottom + 4 + 'px' /* вне-токенов: позиция подсказки */
  }
  document.addEventListener('mouseover', (e) => {
    if (V6 && e.sourceCapabilities && e.sourceCapabilities.firesTouchEvents) return
    const m = e.target.closest && e.target.closest('.tc-m[data-tip]')
    if (!m) { if (tipEl) tipEl.hidden = true; return }
    showTip(m)
  })
  /* v2: тег — своя ссылка (на команду), остальная строка ведёт на матч */
  document.addEventListener('click', (e) => { const m = e.target.closest && e.target.closest('.tc-m[data-href]'); if (m && !e.target.closest('.entity-tag')) location.href = m.dataset.href })
  if (V2) document.documentElement.classList.add('tc-v2')
  if (V3) document.documentElement.classList.add('tc-v3')
  if (V4) document.documentElement.classList.add('tc-v4')
  if (V5) document.documentElement.classList.add('tc-v5')
  if (V6) document.documentElement.classList.add('tc-v6')
  if (V7) document.documentElement.classList.add('tc-v7')
  if (V8) document.documentElement.classList.add('tc-v8')
  /* v4: строку двигает скрипт, не CSS-анимация — чтобы колесо и перетаскивание продолжали с того же места.
     Скорость как в продукте: 10 с на матч. Наведение — стоп. Половина ленты = один круг (строка повторена дважды). */
  let x = 0, last = 0, hover = false, drag = null, moved = false, half = 0
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const wrap = (half) => { if (x <= -half) x += half; if (x > 0) x -= half }
  const tick = (t) => {
    const inn = nav && nav.isConnected && nav.firstElementChild
    if (inn) { half = inn.scrollWidth / 2
      const dt = last ? Math.min(t - last, 100) : 0
      if (!hover && !drag && !still) x -= half / (M.length * 10000) * dt
      wrap(half); inn.style.transform = `translateX(${x}px)` }
    last = t; requestAnimationFrame(tick) }
  /* v5: анимация браузера; x ↔ время: сдвиг на ширину половины = один круг */
  let anim = null
  const dur = () => M.length * 10000
  const animate = () => { const inn = nav && nav.isConnected && nav.firstElementChild; if (!inn) return
    const t = anim ? anim.currentTime : 0, paused = anim && anim.playState === 'paused'; anim?.cancel()
    half = inn.scrollWidth / 2
    anim = inn.animate([{ transform: 'translate3d(0,0,0)' }, { transform: `translate3d(${-half}px,0,0)` }], { duration: dur(), iterations: Infinity })
    anim.currentTime = t; if (paused || still) anim.pause() }
  const shift = (dx) => { if (!anim || !half) return; const d = dur(); anim.currentTime = (((anim.currentTime - dx / half * d) % d) + d) % d }
  const hold = (on) => { if (!anim) return; if (on) anim.pause(); else if (!still) anim.play() }
  let started = false
  const run = () => { if (V5) { animate(); if (started) return; started = true
      document.addEventListener('pointerover', (e) => { if (e.pointerType !== 'mouse') return; const on = !!(e.target.closest && e.target.closest('.tc-nav')); if (on !== hover) { hover = on; if (!drag) hold(on) } })
      addEventListener('resize', animate); document.fonts?.ready.then(animate)
      document.addEventListener('wheel', (e) => { if (!e.target.closest || !e.target.closest('.tc-nav')) return
        e.preventDefault(); shift(-(Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY)) }, { passive: false })
      document.addEventListener('pointerdown', (e) => { if (!e.target.closest || !e.target.closest('.tc-nav') || e.button !== 0) return
        drag = { sx: e.clientX }; moved = false; hold(true) })
      document.addEventListener('pointermove', (e) => { if (!drag) return
        const dx = e.clientX - drag.sx; if (!moved && Math.abs(dx) > 4) { moved = true; nav.classList.add('is-drag') }
        if (moved) { shift(dx); drag.sx = e.clientX; if (tipEl) tipEl.hidden = true } })
      /* v6: долгое нажатие пальцем по перенесённому — подсказка с новой датой, клик после него не срабатывает */
      let press = null
      if (V6) { document.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') return
          const m = e.target.closest && e.target.closest('.tc-m[data-tip]'); if (tipEl) tipEl.hidden = true; if (!m) return
          press = setTimeout(() => { press = null; moved = true; showTip(m) }, 450) })
        const stop = () => { if (press) { clearTimeout(press); press = null } }
        document.addEventListener('pointermove', (e) => { if (drag && Math.abs(e.clientX - drag.sx) > 4) stop() })
        document.addEventListener('pointerup', stop); document.addEventListener('pointercancel', stop)
        document.addEventListener('contextmenu', (e) => { if (e.target.closest && e.target.closest('.tc-m[data-tip]')) e.preventDefault() }) }
      const up = () => { if (!drag) return; drag = null; nav?.classList.remove('is-drag'); hold(hover) }
      document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up)
      document.addEventListener('click', (e) => { if (moved && e.target.closest && e.target.closest('.tc-nav')) { e.preventDefault(); e.stopPropagation(); moved = false } }, true)
      document.addEventListener('dragstart', (e) => { if (e.target.closest && e.target.closest('.tc-nav')) e.preventDefault() })
      return }
    if (started) return; started = true; requestAnimationFrame(tick)
    document.addEventListener('pointerover', (e) => { hover = !!(e.target.closest && e.target.closest('.tc-nav')) })
    document.addEventListener('wheel', (e) => { if (!e.target.closest || !e.target.closest('.tc-nav')) return
      e.preventDefault(); x -= Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY }, { passive: false })
    document.addEventListener('pointerdown', (e) => { if (!e.target.closest || !e.target.closest('.tc-nav') || e.button !== 0) return
      drag = { sx: e.clientX, x0: x }; moved = false })
    document.addEventListener('pointermove', (e) => { if (!drag) return
      const dx = e.clientX - drag.sx; if (Math.abs(dx) > 4) { moved = true; nav.classList.add('is-drag') }
      if (moved) { x = drag.x0 + dx; if (tipEl) tipEl.hidden = true } })
    document.addEventListener('pointerup', () => { drag = null; nav?.classList.remove('is-drag') })
    document.addEventListener('click', (e) => { if (moved && e.target.closest && e.target.closest('.tc-nav')) { e.preventDefault(); e.stopPropagation(); moved = false } }, true)
    document.addEventListener('dragstart', (e) => { if (e.target.closest && e.target.closest('.tc-nav')) e.preventDefault() })
  }
  window.TC = { set(p) { Object.assign(S, p); draw() } }
  /* меню аватара меняет prefs → продуктовая строка перерисуется → сверяем: нет строки, нет нашей, сменился «Скрывать счёт» */
  const check = () => { const orig = document.querySelector('nav.site-header-ticker:not(.tc-nav)')
    if (!orig ? nav : (!nav || !nav.isConnected || key !== S.date + spoilNow() + S.moved)) draw() }
  let queued = false
  const checkSoon = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; check() }) }
  draw(); new MutationObserver(V5 ? checkSoon : check).observe(document.body, { childList: true, subtree: true, characterData: true })
})()
