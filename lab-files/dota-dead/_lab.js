/* Оболочка лабы «(A) Матч Доты — мёртвые игроки»: страница во фрейме, <body data-src="_v1/page.html?d=…">. Ось «Вид» — компьютер 1440. */
(() => {
  const HERE = new URL('.', document.currentScript.src).href, b = document.body, f = document.createElement('iframe')
  f.title = document.title; f.style.cssText = 'display:block;border:0;margin:0 auto;width:100%;height:100vh;background:#000'   /* вне-токенов: обвязка лабы */
  b.style.cssText = 'margin:0;background:#171717'; b.append(f)   /* вне-токенов: обвязка лабы */
  f.src = new URL(b.dataset.src, HERE).href
  window.LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }), caption: () => '', legend: () => [],   /* 09.12: Лаба 2 читает caption() — без него «Настройки примера» пустые */
    axes: () => [], set() {}, toggles: () => [], toggle() {} }
})()
