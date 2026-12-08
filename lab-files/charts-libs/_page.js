/* Оболочка лабы «Графики в библиотеках»: страница во фрейме. «Настройки примера»: «Вид» — Компьютер 1440 / Телефон 390,
   «Матч» — Завершён / Идёт (идёт — график растёт вживую, ×6 к реальному; дирижёр 08.12: «как будет, когда график будет двигаться»).
   <body data-desk="адрес" data-match="post | live" — с чего открывать>. Переключил «Матч» — страница перезагружается, время идёт заново. */
(() => {
  const b = document.body, f = document.createElement('iframe')
  f.title = document.title; f.style.cssText = 'display:block;border:0;margin:0 auto;height:100vh;background:#000'   /* вне-токенов: обвязка лабы */
  b.style.cssText = 'margin:0;background:#171717'; b.append(f)   /* вне-токенов: обвязка лабы */
  let view = 'desk', match = b.dataset.match || 'post', show = 'ours'
  /* v9 · сравнение: <body data-cmp> — ось «График»: Оригинал / visx, переключает без перезагрузки (время идёт дальше) */
  const cmp = 'cmp' in b.dataset
  const apply = () => { f.style.width = view === 'phone' ? '390px' : '100%'; const s = b.dataset.desk + (match === 'live' ? '&m=live' : '') + (cmp ? '&show=' + show : ''); if (f.getAttribute('src') !== s) f.src = s }
  window.LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
    axes: () => [
      { key: 'view', name: 'Вид', value: view, options: [{ v: 'desk', label: 'Компьютер 1440' }, { v: 'phone', label: 'Телефон 390' }] },
      { key: 'match', name: 'Матч', value: match, options: [{ v: 'post', label: 'Завершён' }, { v: 'live', label: 'Идёт' }] },
      ...(cmp ? [{ key: 'show', name: 'График', value: show, options: [{ v: 'ours', label: 'Оригинал' }, { v: 'visx3', label: 'visx' }] }] : []),
    ],
    set(k, x) { if (k === 'show') { show = x; f.contentWindow?.postMessage({ cmpShow: x }, '*'); return } if (k === 'view') view = x; if (k === 'match') match = x; apply() }, toggles: () => [], toggle() {}, caption: () => '' }
  apply()
})()
