/* Оболочка лабы card-cs-lol (копия home-live/_page.js): вариант во фрейме, ось «Вид»: Компьютер 1440 / Телефон 390.
   <body data-desk="адрес" data-phone="адрес (нет — тот же)">. Компьютер — по умолчанию (дирижёр: лабы — сначала компьютер). */
(() => {
  const b = document.body, f = document.createElement('iframe')
  f.title = document.title; f.style.cssText = 'display:block;border:0;margin:0 auto;height:100vh;background:#000'
  b.style.cssText = 'margin:0;background:#171717'; b.append(f)
  let view = 'desk', wst = 'ready', zoom = b.dataset.zoom || '', bg = 'top', veto = 'big', lng = 'ru', spoil = 'off', corner = b.dataset.corner   // zoom — масштаб страницы (v4: три карточки 1376 рядом)   // wst — состояние данных карточки (ось «Данные»), только у вариантов с data-wst
  const apply = () => { const ph = view === 'phone'; f.style.width = ph ? '390px' : '100%'; let s = ph ? (b.dataset.phone || b.dataset.desk) : b.dataset.desk; if (b.dataset.wst != null && wst !== 'ready') s += (s.includes('?') ? '&' : '?') + 'wst=' + wst; if (zoom) s += (s.includes('?') ? '&' : '?') + 'z=' + zoom; if (b.dataset.q) s += (s.includes('?') ? '&' : '?') + b.dataset.q; if (b.dataset.veto != null && veto === 'even') s += (s.includes('?') ? '&' : '?') + 'veto=even'; if (b.dataset.full != null) s += (s.includes('?') ? '&' : '?') + 'lang=' + lng + (spoil === 'on' ? '&spoil=1' : ''); if (corner) s += (s.includes('?') ? '&' : '?') + 'corner=' + corner; if (bg === 'photo') s += (s.includes('?') ? '&' : '?') + 'bg=photo'; if (f.getAttribute('src') !== s) f.src = s }
  window.LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
    axes: () => [{ key: 'view', name: 'Вид', value: view, options: [{ v: 'desk', label: 'Компьютер 1440' }, { v: 'phone', label: 'Телефон 390' }] },
      ...(b.dataset.full != null ? [{ key: 'spoil', name: 'Скрывать счёт', value: spoil, options: [{ v: 'off', label: 'Выключено' }, { v: 'on', label: 'Включено' }] }, { key: 'lng', name: 'Язык', value: lng, options: [{ v: 'ru', label: 'RU' }, { v: 'en', label: 'EN' }, { v: 'es', label: 'ES' }] }] : []),
      ...(corner ? [{ key: 'corner', name: 'Угол значка игры', value: corner, options: [{ v: 'br', label: 'Правый нижний' }, { v: 'bl', label: 'Левый нижний' }, { v: 'tr', label: 'Правый верхний' }] }] : []),
      ...(b.dataset.zoom != null ? [{ key: 'zoom', name: 'Масштаб', value: zoom, options: [{ v: '50', label: '1/2' }, { v: '33', label: '1/3 — все три в экран' }, { v: '100', label: 'Как есть' }] }] : []),
      ...(b.dataset.bg != null ? [{ key: 'bg', name: 'Фон вето', value: bg, options: [{ v: 'top', label: 'Карта сверху' }, { v: 'photo', label: 'Фото' }] }] : []),
      ...(b.dataset.veto != null ? [{ key: 'veto', name: 'Готовое вето', value: veto, options: [{ v: 'big', label: 'Сыграют крупнее' }, { v: 'even', label: 'Семь равных' }] }] : []),
      ...(b.dataset.wst != null ? [{ key: 'wst', name: 'Данные', value: wst, options: [{ v: 'ready', label: 'Готово' }, { v: 'loading', label: 'Загрузка' }, { v: 'error', label: 'Ошибка' }] }] : [])],
    set(k, x) { if (k === 'view') { view = x; apply() } if (k === 'corner') { corner = x; apply() } if (k === 'lng') { lng = x; apply() } if (k === 'spoil') { spoil = x; apply() } if (k === 'bg') { bg = x; apply() } if (k === 'veto') { veto = x; apply() } if (k === 'wst') { wst = x; apply() } if (k === 'zoom') { zoom = x; apply() } }, toggles: () => [], toggle() {}, caption: () => '' }
  apply()
})()
