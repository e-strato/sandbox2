/* Лаба «(B) Бегущая строка — время без часиков» (созвон 17.12, блок 21, задача 326-11).
   Готовая страница движка (lab/ui-pages, шапка сайта со строкой) во фрейме; v1 — поверх правка времени (_tt.js).
   <body data-v="vN">. Оси в «Настройках примера»: Страница, Вид. */
(() => {
  const HERE = new URL('.', document.currentScript.src).href
  const b = document.body, f = document.createElement('iframe'), V = b.dataset.v
  f.title = document.title; f.style.cssText = 'display:block;border:0;margin:0 auto;height:100vh;background:#000' /* вне-токенов: обвязка лабы */
  b.style.cssText = 'margin:0;background:#171717' /* вне-токенов: обвязка лабы */; b.append(f)
  const PAGES = { schedule: 'schedule-engine.html', match: 'match-engine.html?state=live', tours: 'tournaments-engine.html' }
  const st = { page: 'schedule', view: 'desk' }
  const apply = () => { f.style.width = st.view === 'phone' ? '390px' : '100%'; const s = new URL('../ui-pages/' + PAGES[st.page], HERE).href; if (f.getAttribute('src') !== s) f.src = s }
  f.addEventListener('load', () => {
    const d = f.contentDocument; if (!d || V === 'v0') return
    f.contentWindow.TT_V = V
    const s = d.createElement('script'); s.src = HERE + '_tt.js'; d.head.append(s)
  })
  const axes = [
    { key: 'page', name: 'Страница', options: [['schedule', 'Расписание'], ['match', 'Матч'], ['tours', 'Список турниров']] },
    { key: 'view', name: 'Вид', options: [['desk', 'Компьютер 1440'], ['phone', 'Телефон 390']] },
  ]
  window.LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
    axes: () => axes.map((a) => ({ key: a.key, name: a.name, value: st[a.key], options: a.options.map(([v, label]) => ({ v, label })) })),
    set(k, x) { st[k] = x; apply() }, toggles: () => [], toggle() {}, caption: () => '' }
  apply()
})()
