/* Лаба «(B) Матч — карты по очереди» (созвон 17.12, блоки 9 и 17, задача 320-5).
   Готовая страница матча (lab/ui-pages/match-engine.html) во фрейме; v1 — переключатель карт собирается по правилу (_mt.js).
   Фаза серии — в «Настройках примера». Страница под переключателем — из ближайшей фазы продукта (до старта / идёт / после), счёт серии на ней не меняется. */
(() => {
  const HERE = new URL('.', document.currentScript.src).href
  const b = document.body, f = document.createElement('iframe'), V = b.dataset.v
  f.title = document.title; f.style.cssText = 'display:block;border:0;width:100%;height:100vh;background:#000' /* вне-токенов: обвязка лабы */
  b.style.cssText = 'margin:0;background:#171717' /* вне-токенов: обвязка лабы */; b.append(f)
  // фаза серии: bo, счёт [a, b], идёт ли карта; base — состояние страницы продукта под ней
  const SERIES = [
    ['bo3-pre', 'Bo3 · до старта', { bo: 3, s: [0, 0], live: false, base: 'pre0' }],
    ['bo3-m1', 'Bo3 · идёт Map 1', { bo: 3, s: [0, 0], live: true, base: 'live' }],
    ['bo3-m2', 'Bo3 · 1:0, идёт Map 2', { bo: 3, s: [1, 0], live: true, base: 'live' }],
    ['bo3-m3', 'Bo3 · 1:1, идёт Map 3', { bo: 3, s: [1, 1], live: true, base: 'live' }],
    ['bo3-20', 'Bo3 · итог 2:0', { bo: 3, s: [2, 0], live: false, base: 'post' }],
    ['bo3-21', 'Bo3 · итог 2:1', { bo: 3, s: [2, 1], live: false, base: 'post' }],
    ['bo5-m1', 'Bo5 · идёт Map 1', { bo: 5, s: [0, 0], live: true, base: 'live' }],
    ['bo5-m3', 'Bo5 · 2:0, идёт Map 3', { bo: 5, s: [2, 0], live: true, base: 'live' }],
    ['bo5-m4', 'Bo5 · 2:1, идёт Map 4', { bo: 5, s: [2, 1], live: true, base: 'live' }],
    ['bo5-m5', 'Bo5 · 2:2, идёт Map 5', { bo: 5, s: [2, 2], live: true, base: 'live' }],
  ]
  // v3+ (дирижёр 17.12: «Overview — самое норм»): первая вкладка — Overview, без выбора
  const st = { series: 'bo3-m1', about: ['v1', 'v2'].includes(V) ? 'about' : 'overview' , icon: 'lock' }
  const ICON = [['lock', 'Замок (как сейчас)'], ['lock_nokey', 'Замок без скважины'], ['lock_clock', 'Замок с часами (lock_clock)'], ['hourglass', 'Песочные часы']]
  // v2 (дирижёр 17.12): как назвать первую вкладку по-английски — варианты
  const ABOUT = [['about', 'About the series'], ['overview', 'Overview'], ['series', 'Series'], ['info', 'Info'], ['about1', 'About']]
  const cur = () => SERIES.find(([k]) => k === st.series)[2]
  const lab = () => ({ ...cur(), about: ABOUT.find(([k]) => k === st.about)[1], icon: st.icon })
  const push = () => { const w = f.contentWindow; if (w && w.MT) w.MT.set(lab()) }
  const apply = () => { const s = new URL('../../ui-pages/match-engine.html?state=' + cur().base, HERE).href; if (f.getAttribute('src') !== s) f.src = s; else push() }
  // подключаемся, как только у страницы готова разметка, — не ждём картинок (в Лаборатории рядом грузятся миниатюры всех версий, load приходит поздно)
  const inject = () => {
    const w = f.contentWindow, d = f.contentDocument
    if (V === 'v0' || !w || !d || !d.head || w.MT_V || d.readyState === 'loading' || !w.location.href.includes('match-engine')) return
    w.MT_INIT = lab(); w.MT_V = V
    const s = d.createElement('script'); s.src = HERE + '_mt.js'; d.head.append(s)
  }
  setInterval(inject, 100)
  const axes = V === 'v0'
    ? [{ key: 'series', name: 'Страница', options: [['bo3-pre', 'До матча'], ['bo3-m3', 'Live'], ['bo3-21', 'После']] }]
    : [{ key: 'series', name: 'Серия', options: SERIES.map(([k, label]) => [k, label]) },
      ...(V === 'v2' ? [{ key: 'about', name: 'Первая вкладка (EN)', options: ABOUT }] : []),
      ...(V === 'v5' ? [{ key: 'icon', name: 'Значок', options: ICON }] : [])]
  window.LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
    axes: () => axes.map((a) => ({ key: a.key, name: a.name, value: st[a.key], options: a.options.map(([v, label]) => ({ v, label })) })),
    set(k, x) { st[k] = x; apply() }, toggles: () => [], toggle() {}, caption: () => '' }
  apply()
})()
