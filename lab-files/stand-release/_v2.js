// Лаба «(B) Стенд — Релиз и Рабочие» v2: настоящий Стенд (снят с e-strato.github.io/sandbox2 17.12, скрипты убраны),
// правим только меню и заголовок: «Карта», «Список», «Выбрать вариант» → «Релиз» и «Рабочие»; «Список | Карта» — справа в заголовке «Рабочих».
// Экран — в «Настройках примера» (window.LAB). Цвета и размеры — как у песочницы (sandbox/, свои hex), это её обвязка, не продукт.
(() => {
  const $ = (q, r = document) => r.querySelector(q)
  const $$ = (q, r = document) => [...r.querySelectorAll(q)]
  const main = $('main')
  const MAIN_LIST = main.innerHTML
  const MAP_MAIN = $('#map-main').innerHTML
  const nav = $('aside > div.flex.flex-col.gap-px')
  const [aMap, bList, bPick, aSb, aBl] = [...nav.children]
  const ON = bList.className, OFF = aMap.className
  const icon = (el, name) => { const i = el.querySelector('span'); i.textContent = name }
  const item = (from, name, ic) => { const b = from.cloneNode(true); b.removeAttribute('href'); icon(b, ic); $('.truncate', b).textContent = name; $$('[data-pub-n]', b).forEach((x) => x.remove()); return b }
  const bRel = item(bPick, 'Релиз', 'verified'), bWork = item(bList, 'Рабочие', 'construction')
  // иконка «Релиза» — как у прочих пунктов (у «Выбрать вариант» была цветная ИИ)
  bRel.querySelector('span').className = aMap.querySelector('span').className
  nav.replaceChildren(bRel, bWork, aSb, aBl)
  const tree = nav.nextElementSibling
  const TREE = tree.innerHTML

  const segBtn = (ic, t, on, go) => `<span data-go="${go}" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px;border-radius:5px;font-size:13px;${on ? 'background:#383838;color:#fff' : 'color:#b3b3b3'}"><span aria-hidden="true" style="font-family:'Sandbox Symbols';font-size:16px;width:16px;height:16px;line-height:1;font-variation-settings:'FILL' 0,'wght' 400,'GRAD' 0,'opsz' 16">${ic}</span>${t}</span>`
  const seg = (v) => `<span style="display:inline-flex;gap:2px;padding:2px;border-radius:7px;background:#2c2c2c">${segBtn('grid_view', 'Список', v === 'list', 'list')}${segBtn('account_tree', 'Карта', v === 'map', 'map')}</span>`
  const head = (t, right = '') => { $('h1', main).textContent = t; $('h1', main).parentElement.querySelector('.ml-auto') ? ($('h1', main).parentElement.querySelector('.ml-auto').innerHTML = right) : $('h1', main).insertAdjacentHTML('afterend', `<div class="ml-auto flex items-center gap-2">${right}</div>`) }

  const РЕЛИЗ = { 'Вход': '0.1.2', 'Соглашение и конфиденциальность': '0.1.1' }
  const st = { screen: 'list' }
  function apply() {
    const s = st.screen, rel = s.startsWith('release')
    bRel.className = rel ? ON : OFF; bWork.className = rel ? OFF : ON
    tree.innerHTML = TREE; tree.hidden = false; main.scrollTop = 0
    if (s === 'map') { main.innerHTML = MAP_MAIN; head('Рабочие', seg('map')); return }
    main.innerHTML = MAIN_LIST
    if (s === 'list') { head('Рабочие', seg('list')); return }
    head('Релиз')
    const body = $('h1', main).parentElement.nextElementSibling
    $('.mb-9:has(> button.pb)', body)?.remove() // «Полноценный прототип» — только в «Рабочих»
    const secs = $$('section', body)
    if (s === 'release-empty') {
      secs.forEach((x) => x.remove()); tree.hidden = true
      body.insertAdjacentHTML('afterbegin', `<div style="display:grid;justify-items:center;gap:8px;margin-top:8px;padding:72px 24px;border:1px dashed #404040;border-radius:12px;color:#8a8a8a;text-align:center;font-size:13px"><span aria-hidden="true" style="font-family:'Sandbox Symbols';font-size:32px;line-height:1">verified</span><b style="color:#fff;font-size:15px;font-weight:500">Пока ни одной согласованной страницы</b>Согласованная страница переедет сюда из «Рабочих» и больше не меняется</div>`)
      return
    }
    // пример: согласовали «Вход» и «Соглашение» — остаются только их карточки, номер 0.1.N, зелёная галочка
    secs.slice(1).forEach((x) => x.remove())
    const sec = secs[0]
    $$('[role="button"]', sec).forEach((c) => {
      const t = $('.truncate', c)?.textContent
      if (!(t in РЕЛИЗ)) return c.remove()
      $('.tabular-nums .font-medium', c).textContent = РЕЛИЗ[t]
      $('.truncate', c).insertAdjacentHTML('afterend', `<span title="Согласовано" aria-hidden="true" style="font-family:'Sandbox Symbols';font-size:16px;line-height:1;color:#2fbf71;font-variation-settings:'FILL' 1">verified</span>`)
    })
    sec.querySelector('.mb-4 > span:last-child').textContent = '2'
    // в дереве слева — только согласованные
    $$(':scope > div', tree).slice(1).forEach((x) => x.remove())
    $$('button[title]', tree).forEach((b) => { if (!(b.title in РЕЛИЗ)) b.remove() })
    const cnt = $('button[aria-expanded] > span:last-child', tree); if (cnt) cnt.textContent = '2'
  }
  const SCR = [{ v: 'list', label: 'Рабочие · Список' }, { v: 'map', label: 'Рабочие · Карта' }, { v: 'release-empty', label: 'Релиз · сейчас (пусто)' }, { v: 'release', label: 'Релиз · пример: согласовали две' }]
  window.LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
    axes: () => [{ key: 'screen', name: 'Экран', value: st.screen, options: SCR }],
    set(k, x) { st[k] = x; apply() }, toggles: () => [], toggle() {}, caption: () => '' }
  // кликается, как на Стенде: пункты меню и «Список | Карта»; «Релиз» — экран-пример с двумя согласованными
  bRel.onclick = () => go('release'); bWork.onclick = () => go('list')
  document.addEventListener('click', (e) => { const g = e.target.closest('[data-go]'); if (g) go(g.dataset.go) })
  function go(s) { st.screen = s; apply() }
  apply()
})()
