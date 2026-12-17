/* Лаба map-tabs, v1 — переключатель карт страницы матча по созвону 17.12 (блоки 9 и 17, 320-5), поверх готовой страницы.
   Правило: вкладка «Map N» видна, только если карта точно будет сыграна.
     видно карт = сыграно + (сколько побед ещё нужно лидеру серии); серия закончилась — только сыгранные; до старта — ни одной.
     Bo3: идёт Map 1 → Map 1 и Map 2 (Map 3 нет — может быть 2:0); 1:0 → так же; 1:1 → появляется Map 3.
     Bo5: идёт Map 1 → Map 1–3; 2:0 → Map 1–3; 2:1 → Map 1–4; 2:2 → Map 1–5.
   Сыгранная — обычная вкладка, идущая — точка Live и выбрана, будущая — недоступна (is-off, как у продукта до старта).
   v2 (дирижёр 17.12 по v1): до старта карт нет — переключатель не показываем совсем (одна вкладка — не выбор);
        будущая карта — неактивной, как у продукта до матча: подпись в обёртке (атом Segment гасит её), замок, подсказка «доступна, когда начнётся».
   v3 (дирижёр 17.12 по v2: «Overview самое норм; замок — перед, на место атома Live»): первая вкладка Overview; замок перед «Map N».
   v4: как v3, без замка — будущая карта только тусклой подписью (для сравнения).
   v5 (дирижёр 17.12: «нет замка без скважины? покажи в настройках»): как v3, значок — в «Настройках примера»: замок продукта, без скважины, lock_clock, песочные часы.
   v6 (дирижёр 17.12: «замок без скважины», вариант 1 генератора calls/icons — lock-nokey): Overview, залитый замок без скважины перед «Map N».
   v7 (дирижёр 17.12: «обновим лабу и добавим в неё ещё лабу»): v6 + лаба (D) match-stats-trim v2 — «Игроки» без команд под никами и без «Патч 7.42».
   v8 (дирижёр 17.12: «блок „О матче“ — в свою лабу, как попросили»): v7 + внизу левой колонки «О матче A — B», заголовок стилем «Команд» (323-8).
   Вкладки — настоящие кнопки атома Segment из страницы: продуктовый переключатель скрыт, рядом — его копия с вкладками по правилу. */
(() => {
  let S = window.MT_INIT
  const V2 = window.MT_V !== 'v1'
  // v5: значок недоступной карты — выбор в «Настройках примера»; векторы — Material Symbols Rounded, залитые, wght 400, opsz 48 (как Icon продукта)
  const ICONS = {"lock_nokey": "<svg class=\"icon\" width=\"12\" height=\"12\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\" style=\"flex: 0 0 auto;\"><path d=\"M 5.5 22 q-0.619 0-1.059-0.441 Q 4 21.119 4 20.5 v-10.85 q 0-0.619 0.441-1.06 Q 4.881 8.15 5.5 8.15 h 1.75 v-2.4 q 0-1.971 1.39-3.361 Q 10.03 1 12.003 1 q 1.972 0 3.36 1.389 Q 16.75 3.779 16.75 5.75 v 2.4 h 1.75 q 0.619 0 1.06 0.441 Q 20 9.031 20 9.65 v 10.85 q 0 0.619-0.441 1.059 Q 19.119 22 18.5 22 H 5.5 Z M 8.75 8.15 h 6.5 v-2.4 q 0-1.354-0.947-2.302-0.947-0.948-2.3-0.948 T 9.7 3.448 q-0.95 0.948-0.95 2.302 v 2.4 Z\"></path></svg>", "lock_clock": "<svg class=\"icon\" width=\"12\" height=\"12\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\" style=\"flex: 0 0 auto;\"><path d=\"M8.75 8.15H15.25V5.825Q15.25 4.4 14.312 3.45Q13.375 2.5 12 2.5Q10.625 2.5 9.688 3.45Q8.75 4.4 8.75 5.825ZM5.5 22Q4.925 22 4.463 21.538Q4 21.075 4 20.5V9.65Q4 9.075 4.463 8.612Q4.925 8.15 5.5 8.15H7.25V5.825Q7.25 3.8 8.625 2.4Q10 1 12 1Q14 1 15.375 2.4Q16.75 3.8 16.75 5.825V8.15H18.5Q19.075 8.15 19.538 8.612Q20 9.075 20 9.65V11Q20 11.312 19.767 11.544Q19.534 11.775 19.205 11.725Q19.05 11.725 18.875 11.712Q18.7 11.7 18.5 11.7V9.65Q18.5 9.65 18.5 9.65Q18.5 9.65 18.5 9.65H5.5Q5.5 9.65 5.5 9.65Q5.5 9.65 5.5 9.65V20.5Q5.5 20.5 5.5 20.5Q5.5 20.5 5.5 20.5H13.025Q13.069 20.6 13.109 20.704Q13.15 20.809 13.2 20.904Q13.4 21.3 13.197 21.65Q12.994 22 12.6 22ZM18.825 22.85Q16.85 22.85 15.425 21.425Q14 20 14 18.025Q14 16.05 15.425 14.625Q16.85 13.2 18.825 13.2Q20.8 13.2 22.225 14.625Q23.65 16.05 23.65 18.025Q23.65 20 22.225 21.425Q20.8 22.85 18.825 22.85ZM19.25 17.975V15.399Q19.25 15.175 19.1 15.025Q18.95 14.875 18.725 14.875Q18.5 14.875 18.35 15.025Q18.2 15.175 18.2 15.399V17.95Q18.2 18.102 18.262 18.244Q18.325 18.386 18.45 18.5L20.35 20.25Q20.475 20.375 20.675 20.363Q20.875 20.35 21 20.225Q21.15 20.075 21.138 19.875Q21.125 19.675 20.975 19.55ZM12.5 18.025Q12.5 18.35 12.538 18.667Q12.575 18.984 12.638 19.29Q12.7 19.596 12.8 19.898Q12.9 20.2 13.025 20.5H5.5Q5.5 20.5 5.5 20.5Q5.5 20.5 5.5 20.5V9.65Q5.5 9.65 5.5 9.65Q5.5 9.65 5.5 9.65H18.5Q18.5 9.65 18.5 9.65Q18.5 9.65 18.5 9.65V11.7Q18.5 11.7 18.5 11.7Q18.5 11.7 18.5 11.7Q16.05 11.825 14.275 13.662Q12.5 15.5 12.5 18.025Z\"></path></svg>", "hourglass": "<svg class=\"icon\" width=\"12\" height=\"12\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\" style=\"flex: 0 0 auto;\"><path d=\"M7.7 20.5H16.3V17.325Q16.3 15.525 15.05 14.287Q13.8 13.05 12 13.05Q10.2 13.05 8.95 14.287Q7.7 15.525 7.7 17.325ZM4.75 22Q4.425 22 4.213 21.788Q4 21.575 4 21.25Q4 20.925 4.213 20.712Q4.425 20.5 4.75 20.5H6.2V17.325Q6.2 15.55 7.2 14.1Q8.2 12.65 9.85 12Q8.2 11.325 7.2 9.875Q6.2 8.425 6.2 6.65V3.5H4.75Q4.425 3.5 4.213 3.287Q4 3.075 4 2.75Q4 2.425 4.213 2.212Q4.425 2 4.75 2H19.25Q19.575 2 19.788 2.212Q20 2.425 20 2.75Q20 3.075 19.788 3.287Q19.575 3.5 19.25 3.5H17.8V6.65Q17.8 8.425 16.8 9.875Q15.8 11.325 14.15 12Q15.8 12.65 16.8 14.1Q17.8 15.55 17.8 17.325V20.5H19.25Q19.575 20.5 19.788 20.712Q20 20.925 20 21.25Q20 21.575 19.788 21.788Q19.575 22 19.25 22Z\"></path></svg>"}
  // замок — значок lock продукта (Icon), как у недоступной карты до матча
  const LOCK = '<svg class="icon" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="flex: 0 0 auto;"><g><path d="M 5.5 22 q-0.619 0-1.059-0.441 Q 4 21.119 4 20.5 v-10.85 q 0-0.619 0.441-1.06 Q 4.881 8.15 5.5 8.15 h 1.75 v-2.4 q 0-1.971 1.39-3.361 Q 10.03 1 12.003 1 q 1.972 0 3.36 1.389 Q 16.75 3.779 16.75 5.75 v 2.4 h 1.75 q 0.619 0 1.06 0.441 Q 20 9.031 20 9.65 v 10.85 q 0 0.619-0.441 1.059 Q 19.119 22 18.5 22 H 5.5 Z m 7.863-5.551 Q 13.925 15.899 13.925 15.125 q 0-0.75-0.567-1.363 t-1.363-0.613 q-0.796 0-1.358 0.613 t-0.562 1.375 q 0 0.763 0.567 1.312 t 1.363 0.55 q 0.796 0 1.358-0.551 Z M 8.75 8.15 h 6.5 v-2.4 q 0-1.354-0.947-2.302-0.947-0.948-2.3-0.948 T 9.7 3.448 q-0.95 0.948-0.95 2.302 v 2.4 Z"></path></g></svg>'
  const set = (x) => { S = x; draw() }
  window.MT = { set }
  function plan({ bo, s, live }) {
    const W = Math.ceil(bo / 2), played = s[0] + s[1], lead = Math.max(s[0], s[1])
    if (!live && played === 0) return []
    if (lead >= W) return Array.from({ length: played }, () => 'done')
    const n = played + (W - lead)
    return Array.from({ length: n }, (_, i) => (i < played ? 'done' : i === played && live ? 'live' : 'off'))
  }
  function draw() {
    const seg = document.querySelector('.match-page__tabs:not([data-mt])')
    if (!seg) return
    seg.style.display = 'none'
    document.querySelector('[data-mt]')?.remove()
    const copy = seg.cloneNode(false); copy.dataset.mt = ''; copy.style.display = ''
    const thumb = seg.querySelector('.segment__thumb').cloneNode(true)
    const about = [...seg.children].find((c) => c.tagName === 'BUTTON' && !/^Map \d/.test(c.textContent.trim())).cloneNode(true)
    if (V2 && S.about) about.textContent = S.about   // v2: варианты названия первой вкладки
    const tpl = [...seg.children].find((c) => /^Map \d/.test(c.textContent.trim()))
    copy.append(thumb, about)
    const tabs = plan(S), sel = tabs.indexOf('live')
    if (V2 && !tabs.length) return   // v2: до старта — без переключателя
    about.className = 'segment__btn' + (sel < 0 ? ' is-on' : '')
    tabs.forEach((k, i) => {
      const b = tpl.cloneNode(false)
      b.className = 'segment__btn' + (k === 'off' ? ' is-off' : '') + (i === sel ? ' is-on' : '')
      b.innerHTML = k === 'live' ? `<span class="match-page__tab"><i class="match-page__dot is-live"></i>Map ${i + 1}</span>`
        // v3: замок перед подписью — на месте точки Live; v4: без замка, только тусклая подпись
        : k === 'off' && ['v6', 'v7', 'v8'].includes(window.MT_V) ? `<span class="match-page__tab">${ICONS.lock_nokey}Map ${i + 1}</span>`
        : k === 'off' && window.MT_V === 'v5' ? `<span class="match-page__tab">${ICONS[S.icon] || LOCK}Map ${i + 1}</span>`
        : k === 'off' && window.MT_V === 'v3' ? `<span class="match-page__tab">${LOCK}Map ${i + 1}</span>`
        : k === 'off' && window.MT_V === 'v4' ? `<span class="match-page__tab">Map ${i + 1}</span>`
        : k === 'off' && V2 ? `<span class="match-page__tab">Map ${i + 1}${LOCK}</span>` : `Map ${i + 1}`
      if (k === 'off' && V2) { b.setAttribute('aria-disabled', 'true'); b.dataset.tip = `Map ${i + 1} · available once the map starts` }
      copy.append(b)
    })
    seg.after(copy)
    const on = copy.querySelector('.is-on')
    if (on) { thumb.style.width = on.offsetWidth + 'px'; thumb.style.transform = `translateX(${on.offsetLeft}px)` }
  }
  // v7: + лаба Claude-D match-stats-trim v2 (321-6, 322-7) — в «Игроках» без команд под никами и без «Патч 7.42»; правила — как в её слое правок
  if (['v7', 'v8'].includes(window.MT_V)) { const st = document.createElement('style'); st.textContent = '.series-stats__vs small { display: none; } .series-stats__per .segment__btn:nth-of-type(2) { display: none; }'; document.head.append(st) }
  // v8: + блок «О матче A — B» внизу левой колонки (созвон 17.12, блок 12, 323-8; текст — как в лабе цикла серии GS-046/047, пример) —
  //     заголовок тем же стилем, что «Команды» (SeriesStats: --type-title-1), левый край — по нему
  if (window.MT_V === 'v8') {
    const st = document.createElement('style')
    st.textContent = '.mt-seo { padding: var(--space-32) var(--space-24) var(--space-24); } .mt-seo h2 { margin: 0 0 var(--space-8); color: var(--c-text); font: var(--type-title-1); } .mt-seo p { margin: 0; max-width: 720px; color: var(--c-text-3); font: var(--type-body-2); }'
    document.head.append(st)
    const seo = () => {
      const col = document.querySelector('.match-page__col'); if (!col || col.querySelector('.mt-seo')) return
      const crumb = [...document.querySelectorAll('nav a, nav span, [class*="crumb"] *')].map((e) => e.textContent.trim()).find((x) => / — /.test(x) && x.length < 80)
      const [A, B] = (crumb || 'Team A — Team B').split(' · ')[0].replace(/^[^\p{L}\d]+/u, '').split(' — ')
      const ru = (document.documentElement.lang || 'en').startsWith('ru')
      const box = document.createElement('section'); box.className = 'mt-seo'
      box.innerHTML = ru
        ? `<h2>О матче ${A} — ${B}</h2><p>${A} и ${B} встречаются в серии до 2 побед (Bo3) на The International 2026. На странице — драфт и график золота каждой карты, MVP и показатели игроков, статистика команд до серии. Текст — пример.</p>`
        : `<h2>About the match ${A} — ${B}</h2><p>${A} and ${B} meet in a best-of-3 series at The International 2026. The page has the draft and gold graph of every map, the MVP and player stats, and team stats before the series. Sample text.</p>`
      col.append(box)
    }
    seo(); new MutationObserver(seo).observe(document.body, { childList: true, subtree: true })
  }
  draw()
  // страница дорисовывается (данные, шрифты) — переключатель продукта может появиться позже
  new MutationObserver(() => { if (document.querySelector('.match-page__tabs:not([data-mt])')?.style.display !== 'none') draw() })
    .observe(document.body, { childList: true, subtree: true })
})()
