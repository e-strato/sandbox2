/* Оболочка лабы «(B) Бегущая строка — по созвону 11.12» (GS-002…GS-005, созвон с Никитой 11.12, блоки 1–4).
   Готовая страница движка (lab/ui-pages, шапка сайта v6 со строкой) во фрейме; v1 — поверх своя строка (_tc.js, _tc.css).
   <body data-tc="vN">. Оси в «Настройках примера»: Страница, Вид; у v1 — «Дата не сегодня». */
(() => {
  const HERE = new URL('.', document.currentScript.src).href
  const b = document.body, f = document.createElement('iframe'), V = b.dataset.tc
  f.title = document.title; f.style.cssText = 'display:block;border:0;margin:0 auto;height:100vh;background:#000' /* вне-токенов: обвязка лабы */
  b.style.cssText = 'margin:0;background:#171717' /* вне-токенов: обвязка лабы */; b.append(f)
  const PAGES = { schedule: 'schedule-engine.html', match: 'match-engine.html?state=live', tours: 'tournaments-engine.html', team: 'team-engine.html' }
  const st = { page: 'schedule', view: 'desk', date: 'dm', moved: 'en' }
  const push = () => { const w = f.contentWindow; if (w && w.TC) w.TC.set({ date: st.date, moved: st.moved }) }
  const apply = () => { f.style.width = st.view === 'phone' ? '390px' : '100%'; const s = new URL('../ui-pages/' + PAGES[st.page], HERE).href; if (f.getAttribute('src') !== s) f.src = s; else push() }
  f.addEventListener('load', () => {
    const d = f.contentDocument; if (!d || V === 'v0') return
    f.contentWindow.TC_INIT = { v: V, date: st.date, moved: st.moved, games: new URL('../schedule-engine/games/', HERE).href, logos: new URL('../_db/img/teams-fit/', HERE).href }
    const l = d.createElement('link'); l.rel = 'stylesheet'; l.href = HERE + '_tc.css'; d.head.append(l)
    const s = d.createElement('script'); s.src = HERE + '_tc.js'; d.head.append(s)
  })
  const axes = [
    { key: 'page', name: 'Страница', options: [['schedule', 'Расписание'], ['match', 'Матч'], ['tours', 'Список турниров'], ['team', 'Команда']] },
    { key: 'view', name: 'Вид', options: [['desk', 'Компьютер 1440'], ['phone', 'Телефон 390']] },
  ]
  if (V !== 'v0') axes.push({ key: 'date', name: 'Дата не сегодня', options: [['dm', 'Число: 22.08'], ['word', 'Словом: Завтра']] })
  if (['v4', 'v5'].includes(V)) axes.push({ key: 'moved', name: 'Перенос', options: [['en', 'Moved'], ['ppd', 'PPD'], ['icon', 'Значок']] })
  window.LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
    axes: () => axes.map((a) => ({ key: a.key, name: a.name, value: st[a.key], options: a.options.map(([v, label]) => ({ v, label })) })),
    set(k, x) { st[k] = x; apply() }, toggles: () => [], toggle() {}, caption: () => '' }
  apply()
})()
