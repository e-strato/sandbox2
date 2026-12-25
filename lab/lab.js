// sandbox/lab-view/lab.js — Лаборатория песочницы: лабы проекта с вариантами, «Настройками примера» и комментариями.
// Отдаёт плагин labView (plugin.ts) по адресу /lab/: реестр лаб — api/registry, файлы вариантов — с того же адреса
// (window.LAB_VIEW.files из config.js), поэтому страница варианта нам доступна: читаем её window.LAB (оси, свитчи,
// сценарии, подпись, легенда) и рисуем рамки комментариев прямо в ней. Пачка → POST api/pack → папка комментариев проекта.
// Без сервера (сборка для отправки) данные — window.L2_PUB, свои или песочницы-родителя.
// ‼️ Вариант-обёртка истории Storybook (iframe на другом порту) — другой origin: в режиме комментариев её не листать и не кликать,
//    текст под рамкой не читается — в пачку идут адрес истории и рамка внутри неё.
;(async () => {
  // ——— мелочи
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], B = document.body
  const I = (n) => `<span class="ms" aria-hidden="true">${n}</span>`
  const esc = (x) => String(x ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  const pl = (n, a, b, c) => (n % 10 === 1 && n % 100 !== 11 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? b : c)
  const many = (n, w) => `${n} ${w === 'к' ? pl(n, 'комментарий', 'комментария', 'комментариев') : pl(n, 'вариант', 'варианта', 'вариантов')}`
  const DEV = { desk: { w: 1440, h: 900, name: 'Компьютер', re: /desk|comp|1440/i }, tablet: { w: 834, h: 1112, name: 'Планшет', re: /tablet|планш|834/i }, phone: { w: 390, h: 844, name: 'Телефон', re: /phone|тел|390/i } }   // планшет 834 — дирижёр 16.12 (адаптив 314-6)
  const KEY = 'laba2:'
  // где лежат файлы лаб: config.js от плагина labView (window.LAB_VIEW.files)
  const FILES = (window.LAB_VIEW && window.LAB_VIEW.files) || '/sandbox2/lab-files/'
  // внутри песочницы (кадром, ?embed=1): меню, поиск и вкладки — её; карточка лабы открывает вкладку песочницы
  const EMBED = new URLSearchParams(location.search).has('embed'); B.classList.toggle('embed', EMBED)
  // одноразовая вкладка комментариев (дирижёр 20.11): открыта из песочницы по «Комментировать» — сразу режим комментариев,
  // выйти из него нельзя; «Отправить агенту» → «Скопировать» (окно остаётся), «Закрыть» / «Продолжить комментирование», «Продолжить комментирование» — остаёмся
  const P0 = new URLSearchParams(location.search), ONCE = !EMBED && !!P0.get('cm'); B.classList.toggle('once', ONCE)
  // «Песочница для отправки 2» (205-11, дирижёр 02.12): та же Лаба 2 статикой — данные из pub.js (window.L2_PUB: страницы и «На выбор»),
  // без сервера: «Сохранить» скачивает zip с пачками всех страниц; «Другой дизайн» и старые варианты скрыты
  // данные без сервера: свои (window.L2_PUB) или песочницы-родителя, если лаба открыта в её кадре с того же адреса
  const PUB = window.L2_PUB || (() => { try { return (parent !== window && parent.L2_PUB) || null } catch (e) { return null } })(); B.classList.toggle('pub', !!PUB)
  // черновики прежней версии (lab/review/v7) — переносим один раз
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('rv7:') && localStorage.getItem(KEY + k.slice(4)) == null) localStorage.setItem(KEY + k.slice(4), localStorage.getItem(k)) } } catch (e) {}
  const ld = (k, d) => { try { return JSON.parse(localStorage.getItem(KEY + k)) ?? d } catch (e) { return d } }
  const sv = (k, v) => { try { localStorage.setItem(KEY + k, JSON.stringify(v)) } catch (e) { toast('Черновик не сохранился (много картинок) — отправьте пачку') } }

  // ——— реестр лаб — тот же файл, что читает песочница
  const ts = PUB ? '' : await fetch('api/registry', { cache: 'no-store' }).then((r) => r.text()).catch(() => null)
  if (!PUB && !ts) return (document.body.innerHTML = '<p style="padding:32px">Не открылся реестр лаб — песочница не отвечает?</p>')
  const parse = (t) => new Function('return ' + t.slice(t.indexOf('[', t.indexOf('=', t.indexOf('export const РАЗБОРЫ')))))()
  const LABS = PUB ? PUB.labs : parse(ts)
  const ORDER = PUB ? Object.fromEntries(PUB.groups.map(([g], i) => [g, i])) : { 'на выбор': 0, 'открыт': 1, 'ждёт сверки': 2, 'бэклог': 3, 'решён': 4 }
  // порядок (дирижёр 23.12): «Завершены» — по времени закрытия, последняя первой; остальные вкладки — по букве агента в начале названия: (A), (B)…, дальше Codex и прочие.
  // Стенд для начальника (PUB) — как в его списке
  let closedAt = PUB ? {} : await fetch('api/closed', { cache: 'no-store' }).then((r) => r.json()).catch(() => ({}))
  const letter = (l) => { const m = /^\((?:Claude-)?([A-ZА-Я])\)/.exec(l.название); return m ? 'ABCE'['АВСЕ'.indexOf(m[1])] || m[1] : '~' + (/^\(([^)]*)\)/.exec(l.название)?.[1] || '~') }
  const byRule = (a, b) => PUB || a.статус !== b.статус ? 0 : a.статус === 'решён' ? (closedAt[b.id] || '').localeCompare(closedAt[a.id] || '') : letter(a) < letter(b) ? -1 : letter(a) > letter(b) ? 1 : 0
  // номера задач лабы (дирижёр 23.12: «в лабе помечать задачу») — из поля «пункты»: «задача 409», «задачи 398, 404», «385-23»; на Стенде для начальника не показываем
  const nums = (l) => { if (PUB) return ''; const t = l.пункты || '', N = new Set(); for (const m of t.matchAll(/(?:задач[а-я]*|^)\s*(\d{3}(?:-\d{1,2})?(?:(?:,\s*|\s+и\s+)\d{3}(?:-\d{1,2})?(?!\d))*)(?!\d)/gi)) for (const x of m[1].matchAll(/(\d{3})(?:-\d{1,2})?/g)) N.add(x[1]); for (const m of t.matchAll(/(?<![\w–-])([1-9]\d\d)-\d{1,2}(?![\d-])/g)) N.add(m[1]); return [...N].join(', ') }
  const sorted = () => [...LABS].sort((a, b) => ORDER[a.статус] - ORDER[b.статус] || byRule(a, b)), SORTED = sorted()
  const fromHash = () => LABS.find((x) => x.id === decodeURIComponent(location.hash.slice(5))) || null

  // ——— состояние
  const S = { lab: null, ver: null, dev: 'desk', key: null, cm: false, draw: true, sync: ld('live', false), showOld: false, comments: [], rejected: [], archived: [] }
  let main = null, pending = null, thumbs = [], loadId = 0
  let feed = []; const dots = new Set()   // «Обновилось»: строки { lab, file, kind: new | re | lab } и жёлтые точки '<лаба>/<файл>'
  const all = () => [...S.lab.варианты.map((v) => ({ ...v, src: v.src || FILES + `${S.lab.id}/${v.файл}` })), ...S.archived]
  const live = () => all().filter((v) => !v.old && !S.rejected.includes(v.файл))
  const olds = () => [...all().filter((v) => !v.old && S.rejected.includes(v.файл)), ...S.archived]
  const ver = () => all().find((v) => v.файл === S.ver)
  const open = () => S.comments.filter((c) => !c.sent)
  const here = (c) => c.ver === S.ver && c.dev === S.dev && c.key === S.key
  // комментарии живут только во вкладке комментариев (дирижёр 20.11: «закрыл — значит решил не отправлять»): в одноразовой вкладке —
  // sessionStorage (умирает с вкладкой), в песочнице их нет вовсе; прямой адрес /lab/ — localStorage
  const ssv = (k, v) => { try { sessionStorage.setItem(KEY + k, JSON.stringify(v)) } catch (e) { toast('Черновик не сохранился (много картинок) — отправьте пачку') } }
  const sld = (k, d) => { try { return JSON.parse(sessionStorage.getItem(KEY + k)) ?? d } catch (e) { return d } }
  const persist = () => { if (ONCE) ssv('c:' + S.lab.id, S.comments); else if (!EMBED) sv('c:' + S.lab.id, S.comments); sv('r:' + S.lab.id, S.rejected) }
  const chosen = (v) => S.lab.выбор && S.lab.выбор.файл === v.файл

  // ——— window.LAB варианта: снимок, восстановление, подпись состояния
  const LAB = (fr) => { try { return fr && fr.f.contentWindow && fr.f.contentWindow.LAB } catch (e) { return null } }
  const devAxis = (L) => L && L.axes().find((a) => a.key === 'view' && a.options.some((o) => DEV.desk.re.test(o.v + o.label)))
  function snap(L) {
    if (!L) return null
    const s = { axes: {}, toggles: {}, cur: L.cur ? L.cur() : null }
    L.axes().forEach((a) => (s.axes[a.key] = a.value)); (L.toggles?.() || []).forEach((t) => (s.toggles[t.key] = t.value))
    return s
  }
  function apply(L, s) {
    if (!L || !s) return
    L.axes().forEach((a) => { const v = s.axes[a.key]; if (v != null && v !== a.value && a.options.some((o) => o.v === v && !o.off)) L.set(a.key, v) })
    ;(L.toggles?.() || []).forEach((t) => { const v = s.toggles[t.key]; if (v != null && v !== t.value && !t.off) L.toggle(t.key) })
    if (s.cur && L.flows().length) { const c = L.cur(); if (c.f !== s.cur.f || c.i !== s.cur.i) L.go(s.cur.f, s.cur.i) }
  }
  function label(L) {
    if (!L) return 'Экран'
    const dv = devAxis(L), p = L.axes().filter((a) => a !== dv && a.key !== (dv || {}).key).map((a) => (a.options.find((o) => o.v === a.value) || {}).label || a.value)
    const F = L.flows(); if (F.length && L.cur) { const c = L.cur(), st = F[c.f] && F[c.f].steps[c.i]; if (st) p.push(`${F.length > 1 ? F[c.f].name + ' · ' : ''}шаг ${c.i + 1} ${st.name}`) }
    return p.join(' · ') || 'Экран'
  }

  // ——— кадр: holder (размер после масштаба) → box (натуральный размер, scale) → iframe
  const inner = (el) => { const c = getComputedStyle(el); return [el.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight), el.clientHeight - parseFloat(c.paddingTop) - parseFloat(c.paddingBottom)] }
  // миниатюра — картинка (снимает сервер, thumbs.ts); живая страница — на Стенде, при «Экраны вместе» и если снять не вышло
  const asPic = (src) => !PUB && !S.sync && src.startsWith(FILES)
  function frame(src, dev, thumb) {
    const pic = thumb && asPic(src), holder = document.createElement('div'), box = document.createElement('div'), f = document.createElement(pic ? 'img' : 'iframe')
    if (pic) f.alt = ''
    holder.className = 'holder'; box.append(f); holder.append(box)
    if (!thumb) f.src = src
    const fr = { holder, f, s: 1, dev, src, pic }
    fr.load = async () => {
      fr.on = true; if (!fr.pic) return void (f.src = src)
      const d = DEV[fr.dev], n = (fr.n = (fr.n || 0) + 1)
      while (thumbs.includes(fr) && fr.n === n) {
        const r = document.hidden ? { st: 'wait' } : await fetch('api/thumb?' + new URLSearchParams({ src: decodeURI(src.slice(FILES.length)), w: d.w, h: d.h })).then((r) => r.json()).catch(() => ({ st: 'wait' }))
        if (r.st === 'ready') return void (f.src = `api/thumb/${r.key}.jpg`)
        if (r.st === 'error') return film.live(fr)
        await new Promise((ok) => setTimeout(ok, 1200))
      }
    }
    fr.size = (d) => { fr.dev = d; f.style.width = box.style.width = DEV[d].w + 'px'; f.style.height = box.style.height = DEV[d].h + 'px' }
    // компьютер — во всю ширину или высоту; телефон — в настоящем размере, меньше — только если не влезает
    fr.fit = (cw, ch) => { const d = DEV[fr.dev]; fr.s = fr.dev !== 'desk' && !thumb ? Math.min(1, ch / d.h, cw / d.w) : Math.min(cw / d.w, ch / d.h); box.style.transform = `scale(${fr.s})`; holder.style.width = d.w * fr.s + 'px'; holder.style.height = d.h * fr.s + 'px' }
    fr.size(dev); return fr
  }
  const cv = $('#cv')
  new ResizeObserver(() => { if (main) main.fit(...inner(cv)); notes() }).observe(cv)
  function mountMain() {
    if (S.cm && $$('#tool [aria-pressed=true]')[0]?.dataset.t === 'freeze') setTool('draw')
    const v = ver(); cv.innerHTML = ''; main = null; if (!v) return
    const fr = main = frame(v.src, S.dev); cv.append(fr.holder); fr.fit(...inner(cv)); seenVer(S.lab.id, v.файл)
    fr.f.addEventListener('load', () => { if (main !== fr) return; if (PUB && v.axes) shim(fr, v); wire(fr) })
  }
  // у страниц продукта своего window.LAB нет — состояния (?state=…) из blocks.ts даём осями: смена — перезагрузка кадра с новым параметром
  function shim(fr, v) {
    let w; try { w = fr.f.contentWindow } catch (e) { return }
    if (!w || w.LAB) return
    const q = () => new URL(w.location.href).searchParams
    w.LAB = { axes: () => v.axes.map((a) => ({ key: a.key, name: a.name, value: q().get(a.key) || a.options[0].v, options: a.options })),
      set: (k, x) => { const u = new URL(w.location.href); u.searchParams.set(k, x); fr.f.src = u.pathname + u.search + u.hash },
      toggles: () => [], toggle: () => {}, flows: () => [], cur: () => null, go: () => {} }
  }
  function setDev(d) {
    S.dev = d; cancel(); if (!main) return
    main.size(d); main.fit(...inner(cv)); main.holder.classList.remove('pop'); void main.holder.offsetWidth; main.holder.classList.add('pop')
    const L = LAB(main), a = devAxis(L); if (a) { const o = a.options.find((o) => DEV[d].re.test(o.v + o.label)); if (o) L.set(a.key, o.v) }
    film(); setTimeout(draw, 80); ui()
  }
  function setVer(f, after) {
    if (f === S.ver) return after && after()
    const sn = snap(LAB(main))
    S.ver = f; cancel(); mountMain()
    if (main) main.f.addEventListener('load', () => { apply(LAB(main), sn); after && after(); ui() }, { once: true })
    ui()
  }

  // ——— рамки внутри варианта: протяжка мыши (клик работает как обычно)
  const FRAME_CSS = `.l2-layer{position:absolute;left:0;top:0;width:100%;pointer-events:none;z-index:2147483646}
.l2-fix{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:2147483646}.l2-r{position:absolute;border:2px solid #0d99ff;background:rgba(13,153,255,.12);border-radius:4px;animation:l2In .28s cubic-bezier(.32,.72,0,1)}
.l2-r.pend{border-style:dashed}.l2-r.hot{background:rgba(13,153,255,.28);box-shadow:0 0 0 6px rgba(13,153,255,.25)}
.l2-r b{position:absolute;left:-11px;top:-11px;min-width:22px;height:22px;border-radius:11px;background:#0d99ff;color:#fff;font:600 12px/22px Inter,system-ui;text-align:center;box-shadow:0 2px 6px rgba(0,0,0,.4)}
@keyframes l2In{from{opacity:0;transform:scale(.96)}}body.l2-on{cursor:crosshair;-webkit-user-select:none;user-select:none}body.l2-on iframe{pointer-events:none}
body.l2-on img,body.l2-on a{-webkit-user-drag:none}.l2-freeze{position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:2147483645;pointer-events:auto;-webkit-user-drag:none}body.l2-drag,body.l2-drag *{cursor:crosshair!important}`
  function wire(fr) {
    let w, d; try { w = fr.f.contentWindow; d = fr.f.contentDocument } catch (e) { return }
    if (!d || !d.body) return
    const st = d.createElement('style'); st.textContent = FRAME_CSS; d.head.append(st)
    fr.layer = d.createElement('div'); fr.layer.className = 'l2-layer'; d.body.append(fr.layer)
    // сохранённые рамки — в слое поверх окна: место считаем от элемента под рамкой на каждой прокрутке (и внутренних блоков тоже)
    fr.fix = d.createElement('div'); fr.fix.className = 'l2-fix'; d.body.append(fr.fix)
    let st0 = null, el = null, eat = false
    d.addEventListener('pointerdown', (e) => { if (S.cm && S.draw && e.button === 0) { st0 = { x: e.pageX, y: e.pageY }; askGeo() } })
    d.addEventListener('pointermove', (e) => {
      if (!st0) return
      const r = { x: Math.min(st0.x, e.pageX), y: Math.min(st0.y, e.pageY), w: Math.abs(e.pageX - st0.x), h: Math.abs(e.pageY - st0.y) }
      if (!el && r.w + r.h < 8) return
      e.preventDefault(); d.body.classList.add('l2-drag')
      if (!el) { cancel(true); el = d.createElement('div'); el.className = 'l2-r pend'; fr.layer.append(el) }
      Object.assign(el.style, { left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h + 'px' })
      el._r = { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.w), h: Math.round(r.h) }
    })
    d.addEventListener('pointerup', () => {
      d.body.classList.remove('l2-drag')
      if (el && el._r.w > 6 && el._r.h > 6) { const b = screen(el._r); pending = { r: el._r, el, shot: fresh(b) }; eat = true; composer(b)
        // поле комментария — после снимка, чтобы не попало в кадр
        const cp = $('.comp'); cp.classList.add('wait'); pending.shot.then((u) => { const pv = $('.pv', cp)   // превью снимка — как в «Сандбокс два» (дирижёр 16.12); окно невидимо, пока снимок делается, — в кадр не попадает
          const fit = () => { const r = cp.getBoundingClientRect(); if (r.bottom > innerHeight - 12) cp.style.top = Math.max(12, innerHeight - 12 - r.height) + 'px' }
          if (u && pv) { pv.onload = fit; pv.src = u; pv.hidden = false }
          cp.classList.remove('wait'); fit(); $('textarea', cp)?.focus() }) } else if (el) el.remove()
      st0 = null; el = null
    })
    // картинки и ссылки браузер тянет сам и обрывает протяжку — в режиме комментариев не даём
    d.addEventListener('dragstart', (e) => { if (S.cm && S.draw) e.preventDefault() })
    d.addEventListener('click', (e) => { if (eat) { e.preventDefault(); e.stopPropagation(); eat = false } }, true)
    w.addEventListener('scroll', place, { passive: true }); d.addEventListener('scroll', place, { capture: true, passive: true }); w.addEventListener('resize', place)
    // V / C / S, когда фокус внутри варианта — и в его вложенных кадрах (лабы с оболочкой: страница во фрейме)
    const hook = (doc) => { if (!doc || doc.l2k) return; doc.l2k = true; doc.addEventListener('keydown', toolKey)
      doc.querySelectorAll('iframe').forEach((f) => { const on = () => { try { hook(f.contentDocument) } catch (e) {} }; on(); f.addEventListener('load', on) }) }
    hook(d)   // кадры оболочки создаются её скриптом до load — тут они уже есть; при смене страницы внутри — ловим load
    S.key = label(LAB(fr)); draw(); ui()
  }
  // состояние варианта могли поменять и кликом внутри страницы — сверяем раз в 0,4 с (вкладка скрыта — не тратим)
  setInterval(() => {
    if (!main || document.hidden) return
    const L = LAB(main); if (!L) return
    const k = label(L); if (k !== S.key) { S.key = k; cancel(); draw(); syncThumbs(); ui() }
  }, 400)
  function screen(r) { const b = main.f.getBoundingClientRect(), w = main.f.contentWindow; return { x: b.left + (r.x - w.scrollX) * main.s, y: b.top + (r.y - w.scrollY) * main.s, w: r.w * main.s, h: r.h * main.s, frame: b } }
  // рамка комментария в координатах окна варианта: от элемента-якоря (едет вместе с ним — и при прокрутке блока внутри страницы), нет якоря — от страницы
  function view(c) {
    const d = main.f.contentDocument, w = main.f.contentWindow
    const ANCH = view.m || (view.m = new WeakMap()); let el = ANCH.get(c); if (el && !el.isConnected) el = null
    if (!el && c.anchor) { try { el = d.querySelector(c.anchor.sel) } catch (e) {} ; if (el) ANCH.set(c, el) }
    if (el) { const b = el.getBoundingClientRect(); return { x: b.left + c.anchor.dx, y: b.top + c.anchor.dy, w: c.r.w, h: c.r.h } }
    return { x: c.r.x - w.scrollX, y: c.r.y - w.scrollY, w: c.r.w, h: c.r.h }
  }
  const onScreen = (v) => { const b = main.f.getBoundingClientRect(); return { x: b.left + v.x * main.s, y: b.top + v.y * main.s, w: v.w * main.s, h: v.h * main.s, frame: b } }
  let placeQ = 0
  function place() { if (!placeQ) placeQ = requestAnimationFrame(() => { placeQ = 0; if (!main || !main.fix) return
    main.fix.querySelectorAll('.l2-r').forEach((x) => { const c = S.comments.find((y) => y.id === x.dataset.id); if (!c) return
      const v = view(c); Object.assign(x.style, { left: v.x + 'px', top: v.y + 'px' }) })
    drawNotes() }) }
  // якорь — самый маленький элемент, в котором целиком лежит рамка (не слой Лабы 2); путь — до body, чтобы найти и после перезагрузки
  function anchorOf(r) {
    const d = main.f.contentDocument, w = main.f.contentWindow
    let best = null, area = Infinity
    for (const el of d.body.querySelectorAll('*')) {
      if (el.closest('.l2-layer,.l2-fix') || /^(SCRIPT|STYLE)$/.test(el.tagName) || el instanceof w.SVGElement) continue
      const b = el.getBoundingClientRect(), x = b.left + w.scrollX, y = b.top + w.scrollY
      if (x <= r.x && y <= r.y && x + b.width >= r.x + r.w && y + b.height >= r.y + r.h && b.width * b.height < area) { best = el; area = b.width * b.height }
    }
    if (!best) return null
    const b = best.getBoundingClientRect()
    return { el: best, sel: fullPath(best), dx: Math.round(r.x - w.scrollX - b.left), dy: Math.round(r.y - w.scrollY - b.top) }
  }
  function fullPath(el) {
    const p = []
    for (let e = el; e && e.tagName !== 'BODY'; e = e.parentElement) {
      if (e.id) { p.unshift('#' + CSS.escape(e.id)); break }
      p.unshift(`${e.tagName.toLowerCase()}:nth-child(${[...e.parentElement.children].indexOf(e) + 1})`)
    }
    return (p[0] && p[0][0] === '#' ? '' : 'body > ') + p.join(' > ')
  }
  function draw() {
    if (!main || !main.layer) return
    let d; try { d = main.f.contentDocument } catch (e) { return }
    const L = main.layer
    L.style.height = '0px'   // слой сам входит в scrollHeight: без сброса короткая страница остаётся длинной
    L.style.height = d.documentElement.scrollHeight + 'px'
    L.querySelectorAll('.l2-r:not(.pend)').forEach((x) => x.remove()); main.fix.innerHTML = ''
    d.body.classList.toggle('l2-on', S.cm && S.draw)   // «Листать» — страница живая: кадры внутри варианта листаются и нажимаются
    open().forEach((c, i) => { if (!here(c)) return
      const x = d.createElement('div'); x.className = 'l2-r'; x.dataset.id = c.id
      const v = view(c); Object.assign(x.style, { left: v.x + 'px', top: v.y + 'px', width: v.w + 'px', height: v.h + 'px' })
      x.innerHTML = `<b>${i + 1}</b>`; main.fix.append(x) })
    notes()
  }
  // что под рамкой — чтобы агент не сбился: селектор, текст, рамка элемента; встроенная история — её адрес и рамка внутри
  function grab(r) {
    const d = main.f.contentDocument, w = main.f.contentWindow, out = []
    for (const el of d.body.querySelectorAll('*')) {
      if (out.length >= 8) break
      if (el.closest('.l2-layer') || /^(SCRIPT|STYLE|path|line|g)$/.test(el.tagName)) continue
      const b = el.getBoundingClientRect(), x = b.left + w.scrollX, y = b.top + w.scrollY
      const ix = Math.max(0, Math.min(x + b.width, r.x + r.w) - Math.max(x, r.x)), iy = Math.max(0, Math.min(y + b.height, r.y + r.h) - Math.max(y, r.y))
      if (!ix || !iy) continue
      if (el.tagName === 'IFRAME') { out.push({ sel: path(el), embedded: el.src, inFrame: { x: Math.round(r.x - x), y: Math.round(r.y - y), w: r.w, h: r.h } }); continue }
      if ((ix * iy) / (b.width * b.height) < 0.6) continue
      const t = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join(' ').trim()
      if (!t && el.children.length) continue
      out.push({ sel: path(el), text: (t || el.textContent.trim()).slice(0, 80), box: { x: Math.round(x), y: Math.round(y), w: Math.round(b.width), h: Math.round(b.height) } })
    }
    return out
  }
  function path(el) {
    const p = []
    for (let e = el; e && e.tagName !== 'BODY' && p.length < 4; e = e.parentElement) {
      let s = e.tagName.toLowerCase(); if (e.id) { p.unshift(s + '#' + e.id); break }
      if (typeof e.className === 'string' && e.className.trim()) s += '.' + e.className.trim().split(/\s+/)[0]
      const sib = e.parentElement ? [...e.parentElement.children].filter((x) => x.tagName === e.tagName) : []
      if (sib.length > 1) s += `:nth-of-type(${sib.indexOf(e) + 1})`
      p.unshift(s)
    }
    return p.join(' > ')
  }
  function cancel(silent) { if (pending) { pending.el.remove(); pending = null; if (!silent) composer(null) } }

  // ——— поле комментария: текст + картинки (перетащить, ⌘V, скрепка); картинки ужимаем до 1600 px
  const shrink = (file) => new Promise((res) => { const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => {
    const k = Math.min(1, 1600 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * k; c.height = im.height * k
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', 0.85)) }; im.src = r.result }; r.readAsDataURL(file) })
  function composer(box) {
    $('.comp')?.remove(); if (!box) return
    const imgs = [], el = document.createElement('div'); el.className = 'comp'
    el.innerHTML = `<img class="pv" hidden alt=""><textarea placeholder="Что поправить здесь? Картинку — перетащите или ⌘V" rows="3"></textarea><div class="ims"></div>
<div class="row"><label class="btn" title="Картинка">${I('attach_file')}<input type="file" accept="image/*" multiple hidden></label><span style="flex:1"></span><button type="button" class="btn" data-x>Отмена</button><button type="button" class="btn blue" data-ok>Добавить</button></div>
<div class="drop">${I('image')}Отпустите — картинка прикрепится</div>`
    document.body.append(el)
    const W = 320, x = Math.min(innerWidth - W - 12, Math.max(12, box.x + box.w + 12 > innerWidth - W ? box.x - W - 12 : box.x + box.w + 12))
    Object.assign(el.style, { left: x + 'px', top: Math.min(innerHeight - 220, Math.max(12, box.y)) + 'px', width: W + 'px' })
    const ta = $('textarea', el), IM = $('.ims', el); setTimeout(() => ta.focus(), 30)
    const show = () => { IM.innerHTML = imgs.map((d, i) => `<span><img src="${d}"><button type="button" data-i="${i}">${I('close')}</button></span>`).join(''); $$('[data-i]', IM).forEach((b) => (b.onclick = () => { imgs.splice(+b.dataset.i, 1); show() })) }
    const add = async (files) => { for (const f of files) if (f.type.startsWith('image/')) imgs.push(await shrink(f)); show() }
    $('input', el).onchange = (e) => add([...e.target.files])
    ta.addEventListener('paste', (e) => { const f = [...e.clipboardData.files]; if (f.length) { e.preventDefault(); add(f) } })
    el.addEventListener('dragover', (e) => { e.preventDefault(); el.classList.add('is-drop') })
    el.addEventListener('dragleave', (e) => { if (!el.contains(e.relatedTarget)) el.classList.remove('is-drop') })
    el.addEventListener('drop', (e) => { e.preventDefault(); el.classList.remove('is-drop'); add([...e.dataTransfer.files]) })
    const close = () => { el.classList.add('out'); setTimeout(() => el.remove(), 160) }
    const ok = () => { const t = ta.value.trim(); if (!t && !imgs.length) return ta.focus(); close(); commit(t, imgs) }
    const no = () => { close(); cancel(true) }
    $('[data-ok]', el).onclick = ok; $('[data-x]', el).onclick = no
    ta.onkeydown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ok() } if (e.key === 'Escape') no() }
  }
  // ——— снимок области: кадр вкладки (разрешение браузера — один раз, пока открыта эта вкладка), вырезаем рамку с полями.
  // Так видно и то, что внутри истории Storybook (другой адрес — иначе не снять): вид, нажатые кнопки, состояние виджета.
  let cap = null, vid = null, geo = null
  async function startCap() {
    if (cap || !navigator.mediaDevices?.getDisplayMedia) return
    try {
      cap = await navigator.mediaDevices.getDisplayMedia({ video: { displaySurface: 'browser', frameRate: 30 }, audio: false, preferCurrentTab: true, selfBrowserSurface: 'include' })
      vid = document.createElement('video'); vid.muted = true; vid.srcObject = cap; await vid.play()
      cap.getVideoTracks()[0].onended = () => { cap = null; vid = null }
      askGeo()
    } catch (e) { cap = null; vid = null; toast('Без снимков: доступ к вкладке не дан — комментарии пойдут без картинки области') }
  }
  // доступ держим, пока открыта вкладка Лабы 2: Chrome спрашивает на каждый новый запрос, а не раз навсегда
  // где наша страница во вкладке: внутри песочницы спрашиваем её (кадр на другом адресе — сами не узнаем)
  function askGeo() { if (EMBED) parent.postMessage({ laba2: 'geo?' }, '*'); else geo = { x: 0, y: 0, w: innerWidth } }
  addEventListener('message', (e) => { if (e.source === parent && e.data?.laba2 === 'geo') geo = e.data })
  addEventListener('resize', askGeo)
  // кадр видео отстаёт от экрана — ждём 0,25 с и два свежих кадра, чтобы рамка на снимке была уже полной (не дольше 0,9 с)
  const fresh = (b) => !vid ? Promise.resolve(null) : new Promise((res) => {
    let n = 0; const t = setTimeout(() => res(shoot(b)), 900)
    const next = () => vid.requestVideoFrameCallback(() => { if (++n < 2) return next(); clearTimeout(t); res(shoot(b)) })
    setTimeout(next, 250)
  })
  function shoot(b, P = 32, MAX = 1600) {
    if (!vid || !geo || !vid.videoWidth) return null
    const k = vid.videoWidth / geo.w
    const x = Math.max(0, (geo.x + b.x - P) * k), y = Math.max(0, (geo.y + b.y - P) * k)
    const w = Math.min(vid.videoWidth - x, (b.w + 2 * P) * k), h = Math.min(vid.videoHeight - y, (b.h + 2 * P) * k)
    if (w < 4 || h < 4) return null
    const m = Math.min(1, MAX / Math.max(w, h)), c = document.createElement('canvas'); c.width = w * m; c.height = h * m
    c.getContext('2d').drawImage(vid, x, y, w, h, 0, 0, c.width, c.height)
    return c.toDataURL('image/jpeg', 0.85)
  }
  async function commit(text, images) {
    if (!pending) return
    const P = pending, shot = await P.shot
    if (pending !== P) return
    const w = main.f.contentWindow
    const an = anchorOf(pending.r)
    S.comments.push({ id: 'c' + Date.now(), anchor: an ? { sel: an.sel, dx: an.dx, dy: an.dy } : undefined, ver: S.ver, dev: S.dev, key: S.key, snap: snap(LAB(main)), scrollY: Math.round(w.scrollY), r: pending.r, els: grab(pending.r), text, images, shot, t: new Date().toISOString() }); if (an) (view.m || (view.m = new WeakMap())).set(S.comments[S.comments.length - 1], an.el)
    pending.el.remove(); pending = null; persist(); draw(); ui()
  }
  function focusC(c) {
    const go = () => { const w = main.f.contentWindow; apply(LAB(main), c.snap)
      setTimeout(() => { const ae = c.anchor && (() => { try { return main.f.contentDocument.querySelector(c.anchor.sel) } catch (e) { return null } })(); if (ae) ae.scrollIntoView({ block: 'center', behavior: 'smooth' }); else w.scrollTo({ top: Math.max(0, c.r.y - 120), behavior: 'smooth' }); const x = main.fix && main.fix.querySelector(`[data-id="${c.id}"]`); if (x) { x.classList.add('hot'); setTimeout(() => x.classList.remove('hot'), 1200) } }, 120) }
    if (c.dev !== S.dev) setDev(c.dev)
    setVer(c.ver, go)
  }
  // заметки у рамок: справа от рамки (не влезает — слева), едут с прокруткой; перерисовка — не чаще кадра
  let notesQ = 0
  function notes() { if (!notesQ) notesQ = requestAnimationFrame(() => { notesQ = 0; drawNotes() }) }
  function drawNotes() {
    const N = $('#notes'); N.innerHTML = ''
    if (!main || !S.cm || !main.layer) return
    open().forEach((c, i) => { if (!here(c)) return
      const b = onScreen(view(c)); if (b.y + b.h < b.frame.top || b.y > b.frame.bottom) return
      const el = document.createElement('div'); el.className = 'note'
      el.innerHTML = `<b>${i + 1}</b>${esc(c.text)}${c.shot ? `<img class="shot" src="${c.shot}" alt="">` : ''}${c.images?.length ? `<div class="im">${c.images.map((d) => `<img src="${d}">`).join('')}</div>` : ''}<button type="button" class="x" title="Удалить">${I('close')}</button>`
      let x = b.x + b.w + 10; if (x + 220 > innerWidth - 8) x = Math.max(8, b.x - 230)
      el.style.left = x + 'px'; el.style.top = Math.max(b.frame.top, b.y) + 'px'
      el.onclick = (e) => { if (e.target.closest('.x')) { S.comments = S.comments.filter((y) => y !== c); persist(); draw(); ui() } else focusC(c) }
      N.append(el) })
  }

  // ——— все лабы — как список в песочнице: сегмент по статусу, поиск, обложка-кадр
  let ixSeg = PUB ? PUB.groups[0][0] : ld('ix', 'на выбор'), ixQ = ''
  const tone = (id) => [...id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7)
  function index() {
    S.lab = null; B.classList.add('index'); mode(false); cv.innerHTML = ''; main = null; dropThumbs(); composer(null)
    if (location.hash) history.replaceState(null, '', location.pathname)
    const q = ixQ.trim().toLowerCase(), L = SORTED.filter((x) => x.статус === ixSeg && (!q || (nums(x) + ' ' + x.название + ' ' + x.задача).toLowerCase().includes(q)))
    const G = PUB ? PUB.groups : [['на выбор', 'Стенд'], ['открыт', 'Открыты'], ['ждёт сверки', 'Ждут сверки'], ['бэклог', 'Бэклог'], ['решён', 'Завершены']]
    $('#index').innerHTML = `<header class="ix-h"><h1>${PUB ? esc(PUB.title) : 'Лаборатория'}</h1>${G.length > 1 ? `<div class="seg">${G.map(([g, t]) => `<button type="button" data-g="${g}" aria-pressed="${g === ixSeg}">${t}<span>${LABS.filter((x) => x.статус === g).length}</span></button>`).join('')}<i></i></div>` : ''}
<label class="ix-q">${I('search')}<input type="search" placeholder="Поиск по лабам" value="${esc(ixQ)}"></label></header>
<div class="ix-grid">${L.map((x) => { const ok = x.статус === 'решён', n = x.варианты.length
      return `<button type="button" class="ix-c" data-id="${esc(x.id)}"><div class="ix-cv"><div class="ix-pg" style="background:radial-gradient(70% 90% at 15% 10%,hsl(${tone(x.id)} 70% 45% / .35),transparent 70%),#17171b">
<div class="ix-t">${esc(x.название)}</div><div class="ix-b"><span class="ix-cn">${many(n)}</span>${nums(x) ? `<span class="ix-n" title="Номер задачи">${nums(x)}</span>` : ''}</div></div>${x.лента ? `<span class="ix-rib${{ 'Принято': ' is-ok', 'Заблокирована': ' is-wait' }[x.лента] || ''}">${esc(x.лента)}</span>` : ''}</div>
<div class="ix-f"><span class="ix-ic${ok ? ' ok' : ''}">${I(ok ? 'check' : 'animated_images')}</span><div><b>${esc(x.название)}</b><span>${ok && x.выбор ? 'Решено: ' + esc(x.выбор.что || x.выбор.файл) : many(n)}</span></div></div></button>` }).join('') || '<p class="mu">Ничего не нашлось</p>'}</div>`
    // одна вкладка (Стенд: только «На выбор») — переключатель не нужен (дирижёр 17.12)
    if ($('#index .seg')) segSlider($('#index .seg'))
    marks()
    $$('.ix-c').forEach((b) => (b.onclick = () => EMBED ? parent.postMessage({ laba2: 'open', id: b.dataset.id }, '*') : loadLab(LABS.find((x) => x.id === b.dataset.id))))
    $$('#index .seg button').forEach((b) => (b.onclick = () => { ixSeg = b.dataset.g; sv('ix', ixSeg); index() }))
    const inp = $('.ix-q input'); inp.oninput = () => { ixQ = inp.value; const p = inp.selectionStart; index(); const n = $('.ix-q input'); n.focus(); n.setSelectionRange(p, p) }
  }
  async function loadLab(lab) {
    if (!lab) return index()
    const id = ++loadId
    S.lab = lab; if (fromHash() !== lab) location.hash = 'lab=' + encodeURIComponent(lab.id)
    B.classList.remove('index'); mode(false)
    S.comments = ONCE ? sld('c:' + lab.id, []) : EMBED ? [] : ld('c:' + lab.id, []); S.rejected = ld('r:' + lab.id, []); S.archived = []
    S.ver = live()[0]?.файл; S.key = null; ctrlSig = ''; $('#axes').innerHTML = ''; $('#steps').innerHTML = ''
    $('#title').textContent = lab.название
    film(); mountMain(); ui()
    // снятые раньше: архив из реестра + файлы _отклонено/<лаба>/
    if (PUB) return
    const rej = await fetch('api/old?id=' + encodeURIComponent(lab.id)).then((r) => r.json()).catch(() => [])
    if (id !== loadId) return
    const nm = (f) => f.replace(/\.html$/, '').replace(/^(v\d+)-/, '$1 · ').replace(/-/g, ' ')
    S.archived = [...(lab.архив || []).map((v) => ({ ...v, src: FILES + `${lab.id}/${v.файл}`, old: true })), ...rej.map((f) => ({ файл: f, имя: nm(f), src: FILES + `_отклонено/${lab.id}/${f}`, old: true }))]
    if (S.showOld) film(); ui()
  }
  addEventListener('hashchange', () => { const n = fromHash(); if (n !== S.lab) loadLab(n) })
  addEventListener('message', (e) => { if (EMBED && e.source === parent && e.data?.laba2 === 'q') { ixQ = String(e.data.q || ''); if (!S.lab) index() } })
  $('#back').onclick = () => index()

  // ——— версии справа: миниатюра грузится, только когда видна в колонке; пока дорисовывается — серая заглушка
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && !e.target._fr.on) e.target._fr.load() }), { root: $('.right'), rootMargin: '200px' })
  function dropThumbs() { thumbs.forEach((t) => { t.ro.disconnect(); seen.unobserve(t.th) }); thumbs = []; $('#film').innerHTML = '' }
  function film() {
    dropThumbs()
    const el = $('#film')
    const add = (v, old) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'fv' + (old ? ' old' : ''); b.dataset.v = v.файл; b.title = v.заметка || ''
      b.innerHTML = `<span class="badge" hidden></span>${chosen(v) ? `<span class="ok">${I('check')}</span>` : ''}<div class="th"></div><span class="nm">${esc(v.имя)}${old ? ' · снят' : ''}</span>`
      el.append(b)
      const th = $('.th', b), fr = frame(v.src, S.dev, true); th.append(fr.holder); th._fr = fr; fr.th = th
      fr.ro = new ResizeObserver(() => fr.fit(...inner(th))); fr.ro.observe(th); seen.observe(th)
      fr.f.addEventListener('load', () => { if (S.sync) apply(LAB(fr), snap(LAB(main))); setTimeout(() => fr.holder.classList.add('ready'), fr.pic ? 0 : 1500) })
      thumbs.push(fr); b.onclick = () => setVer(v.файл)
    }
    film.add = add
    film.live = (fr) => { const x = document.createElement('iframe'); x.style.cssText = fr.f.style.cssText; x.onload = () => setTimeout(() => fr.holder.classList.add('ready'), 1500); fr.f.replaceWith(x); fr.f = x; fr.pic = false; x.src = fr.src }
    live().forEach((v) => add(v)); marks()
    if (S.showOld && olds().length) { el.insertAdjacentHTML('beforeend', '<div class="fsep">Старые варианты</div>'); olds().forEach((v) => add(v, true)) }
  }
  function syncThumbs() { if (!S.sync || !main) return; const sn = snap(LAB(main)); thumbs.forEach((t) => { try { apply(LAB(t), sn) } catch (e) {} }) }

  // ——— левая колонка: настройки примера, сценарии, подпись (перерисовываем, только если что-то поменялось)
  let ctrlSig = '', frameN = 0
  function controls() {
    const L = LAB(main); if (!L) return
    const dv = devAxis(L), A = L.axes().filter((a) => a.key !== (dv || {}).key), T = L.toggles ? L.toggles() : [], F = L.flows(), c = L.cur ? L.cur() : null
    const cap = L.caption(), leg = L.legend ? L.legend() : []
    // кнопки держат LAB своего кадра — новый кадр (другой вариант) перерисовывает их, даже если настройки те же
    main.id ??= ++frameN
    const sig = main.id + JSON.stringify([A, T, F, c, cap, leg]); if (sig === ctrlSig) return; ctrlSig = sig
    $('#axes').innerHTML = A.map((a) => `<div class="ax"><span>${esc(a.name)}</span>${a.options.length <= 4
      ? `<div class="opts">${a.options.map((o) => `<button type="button" data-k="${esc(a.key)}" data-v="${esc(o.v)}" aria-pressed="${o.v === a.value}"${o.off ? ` disabled title="${esc(o.offNote || 'позже')}"` : ''}>${esc(o.label)}</button>`).join('')}</div>`
      : `<select data-k="${esc(a.key)}">${a.options.map((o) => `<option value="${esc(o.v)}"${o.v === a.value ? ' selected' : ''}${o.off ? ' disabled' : ''}>${esc(o.label)}</option>`).join('')}</select>`}</div>`).join('')
      + T.map((t) => `<button type="button" class="sw" role="switch" aria-checked="${t.value}" data-t="${esc(t.key)}"${t.off ? ' disabled' : ''}><i></i>${esc(t.name)}</button>`).join('')
    $$('#axes .opts button').forEach((b) => (b.onclick = () => { L.set(b.dataset.k, b.dataset.v); ui() }))
    $$('#axes select').forEach((s) => (s.onchange = () => { L.set(s.dataset.k, s.value); ui() }))
    $$('#axes [data-t]').forEach((b) => (b.onclick = () => { L.toggle(b.dataset.t); ui() }))
    $('#axesSec').hidden = !A.length && !T.length
    $('#steps').innerHTML = F.map((f, fi) => `<div class="fl">${I('account_tree')}${esc(f.name)}</div>` + f.steps.map((s, n) => { const on = c && c.f === fi && c.i === n
      return `<button type="button" class="step${on ? ' on' : ''}" data-f="${fi}" data-n="${n}"><b>${n + 1}</b><span>${esc(s.name)}${on && s.what ? `<em>${esc(s.what)}</em>` : ''}</span></button>` }).join('')).join('')
    $$('#steps [data-n]').forEach((b) => (b.onclick = () => { L.go(+b.dataset.f, +b.dataset.n); ui() }))
    $('#stepsSec').hidden = !F.length
    $('#cap').textContent = cap; $('#leg').innerHTML = leg.map((l) => `<span><i style="background:${esc(l.color)}"></i>${esc(l.text)}</span>`).join('')
    $('#capSec').hidden = !cap && !leg.length
  }
  // текст в 3 строки; длиннее — «Развернуть» (раскрытое помним, пока текст тот же)
  function clamp(el, text) {
    if (el.dataset.t !== text) { el.dataset.t = text; el.textContent = text; el.classList.remove('open') }
    let b = el.nextElementSibling
    if (!b || !b.classList.contains('more')) { b = document.createElement('button'); b.type = 'button'; b.className = 'more'; el.after(b); b.onclick = () => { el.classList.toggle('open'); b.textContent = el.classList.contains('open') ? 'Свернуть' : 'Развернуть' } }
    requestAnimationFrame(() => { b.hidden = !(el.classList.contains('open') || el.scrollHeight > el.clientHeight + 2); b.textContent = el.classList.contains('open') ? 'Свернуть' : 'Развернуть' })
  }
  function ui() {
    if (!S.lab) return
    const k = open(), v = ver(), lab = S.lab
    $('#tags').innerHTML = `${nums(lab) ? `<span class="tag">Задача ${nums(lab)}</span>` : ''}${lab.лента ? `<span class="tag rib${{ 'Принято': ' is-ok', 'Заблокирована': ' is-wait' }[lab.лента] || ''}">${I('flag')}${esc(lab.лента)}</span>` : ''}<span class="tag">${esc(PUB ? (PUB.groups.find(([g]) => g === lab.статус) || [, lab.статус])[1] : lab.статус)}</span>`
    clamp($('#task'), lab.задача || '')
    $('#vname').innerHTML = v ? esc(v.имя) + (chosen(v) ? `<span class="tag pick">${I('check')}Выбран</span>` : '') + (v.old ? '<span class="tag">снят</span>' : '') : 'Нет вариантов'
    clamp($('#vnote'), v ? v.заметка || '' : '')
    $('#cmL').textContent = S.cm ? 'Готово' : 'Комментировать'; $('#cm').classList.toggle('on', S.cm)
    const n = $('#cmN'); n.hidden = !k.length; if (n.textContent !== String(k.length)) { n.textContent = k.length; n.classList.remove('bump'); void n.offsetWidth; n.classList.add('bump') }
    // «Отправить агенту» — в том же доке, когда есть что отправить; сколько — в подсказке
    const can = PUB ? pubAll().length > 0 : k.length > 0 || S.rejected.length > 0; $('#sendBtn').hidden = $('#sendSep').hidden = !can
    $('#sendBtn').title = PUB ? many(pubAll().length, 'к') + ' на всех страницах' : many(k.length, 'к') + (S.rejected.length ? ` · снято ${S.rejected.length}` : '')
    $('#state').textContent = S.key || 'Экран'; $('#here').textContent = `${k.filter(here).length} здесь · ${k.length} всего`
    $('#sync').setAttribute('aria-checked', S.sync); $('#old').setAttribute('aria-checked', S.showOld); $('#oldN').textContent = olds().length
    $('#rej').disabled = !v || v.old
    $$('.fv').forEach((c) => { c.classList.toggle('on', c.dataset.v === S.ver); const b = $('.badge', c), m = k.filter((x) => x.ver === c.dataset.v).length; b.hidden = !m; b.textContent = m })
    controls(); notes()
  }
  function mode(on) { if (S.cm === on) return; S.cm = on; B.classList.toggle('cm', on); if (on) startCap(); else { cancel(true); composer(null) } draw(); ui() }
  // в режиме комментариев два инструмента (дирижёр 23.11: «на варианте не могу проскроллить и ничего нажать»):
  // «Листать» — прокрутка, клики, переключатели внутри варианта; «Выделять» — протяжкой рамка. Рамки видны в обоих
  const tool = $('#tool'), toolMv = segSlider(tool)
  // «Стоп-кадр» (S): кадр вкладки в этот миг кладём картинкой поверх варианта — наведение и всплывашки остаются как были, выделяем поверх.
  // Снимок области берётся с этой же картинки. Отпускает — «Листать» / «Выделять» или смена варианта.
  function setTool(t) {
    S.draw = t !== 'look'; B.classList.toggle('draw', S.draw); $$('button', tool).forEach((b) => b.setAttribute('aria-pressed', b.dataset.t === t)); toolMv()
    unfreeze(); if (t === 'freeze') freeze()
    rate(S.draw ? 30 : 5); draw()
  }
  function unfreeze() { try { main?.f.contentDocument?.querySelector('.l2-freeze')?.remove() } catch (e) {} }
  function freeze() {
    if (!main) return
    if (!vid) { toast('Стоп-кадру нужен доступ к вкладке — разрешите показ вкладки и нажмите S ещё раз'); startCap(); return }
    askGeo()
    const b = main.f.getBoundingClientRect(), d = main.f.contentDocument
    const url = shoot({ x: b.left, y: b.top, w: b.width, h: b.height, frame: b }, 0, 3000); if (!url || !d) return toast('Стоп-кадр не снялся — попробуйте ещё раз')
    const im = d.createElement('img'); im.className = 'l2-freeze'; im.src = url; im.draggable = false; d.body.append(im)
  }
  // тормоза в «Листать» (дирижёр 23.11): запись вкладки 30 кадров/с тяжела при прокрутке — пока листаем, 5 кадров/с, выделяем — 30
  function rate(fps) { try { cap?.getVideoTracks()[0]?.applyConstraints({ frameRate: fps }) } catch (e) {} }
  $$('button', tool).forEach((b) => (b.onclick = () => setTool(b.dataset.t)))
  function toolKey(e) { if (!S.cm || e.metaKey || e.ctrlKey || e.altKey || /TEXTAREA|INPUT|SELECT/.test(e.target.tagName) || e.target.isContentEditable) return
    if (e.code === 'KeyV') setTool('look'); if (e.code === 'KeyC') setTool('draw'); if (e.code === 'KeyS') setTool('freeze') }
  addEventListener('keydown', toolKey)   // и внутри варианта — см. wire()
  setTool('draw')

  // ——— отправка: пачка файлом, потом — готовый текст агенту (кто ведёт — метка в названии лабы)
  function toast(t, act, fn) {
    $('.toast')?.remove(); const el = document.createElement('div'); el.className = 'toast'; el.innerHTML = `<span>${t}</span>` + (act ? `<button type="button">${act}</button>` : '')
    document.body.append(el); if (act) $('button', el).onclick = () => { fn(); el.remove() }
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 250) }, 5000)
  }
  async function send() {
    if (PUB) return save()
    const L = open(), lab = S.lab; if (!L.length && !S.rejected.length) return
    const body = { lab: lab.id, title: lab.название, created: new Date().toISOString(),
      task: 'Новая версия vN+1 от последней — правки только в этих местах. Открыть вариант (ver), ширину (viewport), выставить settings (оси window.LAB), прокрутить до scrollY — рамка r в координатах страницы варианта; embedded — адрес встроенной истории Storybook и рамка внутри неё. snapshot — images[0] это снимок выделенной области, как дирижёр её видел (смотреть первым: в нём вид и состояние виджета). rejected — варианты, которые дирижёр снял: перенести в _отклонено/ и сделать другой дизайн.',
      rejected: S.rejected,
      comments: L.map((c, i) => ({ n: i + 1, ver: c.ver, name: (all().find((v) => v.файл === c.ver) || {}).имя, device: DEV[c.dev].name, viewport: DEV[c.dev].w + '×' + DEV[c.dev].h, state: c.key, settings: c.snap, scrollY: c.scrollY, r: c.r, anchor: c.anchor, elements: c.els, text: c.text, snapshot: c.shot ? 'images[0] — снимок выделенной области в момент комментария (рамка пунктиром)' : undefined, images: [...(c.shot ? [c.shot] : []), ...(c.images || [])].map((d) => ({ data: d })) })) }
    $('#sendBtn').disabled = true
    const res = await fetch('api/pack', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then((r) => r.json()).catch((e) => ({ error: e.message }))
    $('#sendBtn').disabled = false
    if (res.error) return toast('Не сохранилось: ' + esc(res.error))
    S.comments = S.comments.filter((c) => !L.includes(c)); const rej = S.rejected.length; S.rejected = []; persist(); if (!ONCE) mode(false)
    const m = /^\(([A-ZА-Я])\)/.exec(lab.название), who = m ? 'Claude-' + ({ А: 'A', В: 'B', С: 'C' }[m[1]] || m[1]) : null
    const n = body.comments.length, imgs = body.comments.reduce((a, c) => a + c.images.length, 0)
    const text = `${who ? who + ', т' : 'Т'}ебе новая пачка комментариев дирижёра по лабе «${lab.название}» (${lab.id}): sandbox-project/${res.file} — ${many(n, 'к')}`
      + `${imgs ? `, картинки (${imgs}) лежат рядом` : ''}${rej ? `, снято вариантов: ${rej}` : ''}. Прочитай файл и отработай: новая версия от последней, правки только в отмеченных местах`
      + `${rej ? ', снятые варианты — в _отклонено/ и другой дизайн' : ''}. Потом коротко отпишись по каждому комментарию.`
    const bg = document.createElement('div'); bg.className = 'modal'
    bg.innerHTML = `<div><h2>${who ? 'Отправьте ' + who : 'Отправьте агенту, который ведёт лабу'}</h2><p class="mu">Пачка сохранена. Скопируйте текст и вставьте агенту</p>
<textarea rows="6" spellcheck="false">${esc(text)}</textarea><div class="row"><button type="button" class="btn" data-x>${ONCE ? 'Продолжить комментирование' : 'Закрыть'}</button><button type="button" class="btn blue" data-ok>${I('content_copy')}Скопировать</button></div></div>`
    document.body.append(bg)
    const close = () => { bg.classList.add('out'); setTimeout(() => bg.remove(), 250); film(); ui() }, ta = $('textarea', bg)
    // «Скопировать» окно не закрывает (дирижёр 24.11: копия не легла — а окно уже закрылось, текст потерян); закрывает только «Закрыть»
    $('[data-ok]', bg).onclick = async () => { let ok = true; try { await navigator.clipboard.writeText(ta.value) } catch (e) { ta.select(); ok = document.execCommand('copy') }
      $('[data-ok]', bg).innerHTML = ok ? I('check') + 'Скопировано · ещё раз' : I('content_copy') + 'Не скопировалось · ещё раз' }
    $('[data-x]', bg).onclick = close
  }

  // ——— «Песочница для отправки 2»: zip без сервера — по папке на страницу: pack.json (как пачка Лабы 2) + картинки файлами
  function pubAll() { return LABS.flatMap((lab) => (S.lab && lab.id === S.lab.id ? S.comments : ld('c:' + lab.id, [])).filter((c) => !c.sent).map((c) => ({ lab, c }))) }
  async function save() {
    const A = pubAll(); if (!A.length) return toast('Комментариев пока нет')
    const files = [], enc = new TextEncoder(), day = new Date().toISOString().slice(0, 10)
    const b64 = (d) => { const m = /^data:([^;]+);base64,(.*)$/.exec(d || ''); if (!m) return null; const bin = atob(m[2]), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return { u, ext: m[1].split('/')[1].replace('jpeg', 'jpg') } }
    for (const lab of LABS) {
      const L = A.filter((x) => x.lab === lab).map((x) => x.c); if (!L.length) continue
      const comments = L.map((c, i) => { const v = lab.варианты.find((x) => x.файл === c.ver) || {}
        const images = [...(c.shot ? [c.shot] : []), ...(c.images || [])].map((d, j) => { const f = b64(d); if (!f) return null; const name = `c${i + 1}-${j + 1}.${f.ext}`; files.push({ name: `${lab.id}/${name}`, data: f.u }); return { file: name } }).filter(Boolean)
        return { n: i + 1, ver: c.ver, name: v.имя, src: v.src, device: DEV[c.dev].name, viewport: DEV[c.dev].w + '×' + DEV[c.dev].h, state: c.key, settings: c.snap, scrollY: c.scrollY, r: c.r, anchor: c.anchor, elements: c.els, text: c.text,
          snapshot: c.shot ? 'images[0] — снимок выделенной области в момент комментария' : undefined, images, t: c.t } })
      files.push({ name: `${lab.id}/pack.json`, data: enc.encode(JSON.stringify({ lab: lab.id, title: lab.название, from: 'Песочница для отправки 2', created: new Date().toISOString(), comments }, null, 2)) })
    }
    const url = URL.createObjectURL(new Blob([zip(files)], { type: 'application/zip' })), a = document.createElement('a')
    a.href = url; a.download = `комментарии-${day}.zip`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 5000)
    toast(`Сохранено: ${many(A.length, 'к')} — пришлите архив нам`)
  }
  // zip без сжатия (store): локальные заголовки + центральный каталог; имена — UTF-8 (флаг 0x800)
  function zip(files) {
    const T = zip.t || (zip.t = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0 }))
    const crc = (u) => { let c = 0xffffffff; for (let i = 0; i < u.length; i++) c = T[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0 }
    const enc = new TextEncoder(), parts = [], cd = []; let off = 0
    const hdr = (n) => { const b = new DataView(new ArrayBuffer(n)); return b }
    for (const f of files) {
      const nm = enc.encode(f.name), c = crc(f.data), sz = f.data.length
      const h = hdr(30); h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x800, true); h.setUint32(14, c, true); h.setUint32(18, sz, true); h.setUint32(22, sz, true); h.setUint16(26, nm.length, true)
      parts.push(new Uint8Array(h.buffer), nm, f.data)
      const e = hdr(46); e.setUint32(0, 0x02014b50, true); e.setUint16(4, 20, true); e.setUint16(6, 20, true); e.setUint16(8, 0x800, true); e.setUint32(16, c, true); e.setUint32(20, sz, true); e.setUint32(24, sz, true); e.setUint16(28, nm.length, true); e.setUint32(42, off, true)
      cd.push(new Uint8Array(e.buffer), nm); off += 30 + nm.length + sz
    }
    const cdl = cd.reduce((a, x) => a + x.length, 0), z = hdr(22)
    z.setUint32(0, 0x06054b50, true); z.setUint16(8, files.length, true); z.setUint16(10, files.length, true); z.setUint32(12, cdl, true); z.setUint32(16, off, true)
    return new Blob([...parts, ...cd, new Uint8Array(z.buffer)])
  }

  // ——— кнопки
  if (PUB) { $('#sendBtn').innerHTML = I('download') + 'Сохранить'; $('#back').innerHTML = I('chevron_left') + 'Все страницы'; document.title = PUB.title }
  function segSlider(el) {
    const mv = () => { const b = $('[aria-pressed=true]', el), i = $(':scope>i', el); if (b && i) { i.style.left = b.offsetLeft + 'px'; i.style.width = b.offsetWidth + 'px' } }
    requestAnimationFrame(mv); document.fonts && document.fonts.ready.then(mv); new ResizeObserver(mv).observe(el); return mv
  }
  const dev = $('#dev')
  dev.innerHTML = `<button type="button" data-v="desk" aria-pressed="true">${I('desktop_windows')}Компьютер</button><button type="button" data-v="tablet" aria-pressed="false">${I('tablet_mac')}Планшет</button><button type="button" data-v="phone" aria-pressed="false">${I('smartphone')}Телефон</button><i></i>`
  const devMv = segSlider(dev)
  $$('button', dev).forEach((b) => (b.onclick = () => { $$('button', dev).forEach((x) => x.setAttribute('aria-pressed', x === b)); devMv(); setDev(b.dataset.v) }))
  // в песочнице «Комментировать» открывает эту же лабу отдельной вкладкой: песочница перезагружается от правок кода,
  // и сбивает комментирование (дирижёр 20.11); черновики общие (тот же адрес — то же localStorage)
  $('#cm').onclick = () => {
    if (EMBED && !S.cm && S.lab) {
      const u = new URL(location.pathname, location.origin)
      u.searchParams.set('cm', '1'); if (S.ver) u.searchParams.set('v', S.ver); u.searchParams.set('d', S.dev); const sn = snap(LAB(main)); if (sn) u.searchParams.set('s', JSON.stringify(sn)); u.hash = 'lab=' + encodeURIComponent(S.lab.id)
      return window.open(u, 'laba2-cm')
    }
    mode(!S.cm)
  }
  if (EMBED) $('#cm').title = 'Откроется отдельной вкладкой — там ничего не перезагружается'
  // «Другой дизайн» (снятые варианты) общие для песочницы и вкладки комментариев — подхватываем из соседней вкладки
  addEventListener('storage', (e) => {
    if (!S.lab || e.key !== KEY + 'r:' + S.lab.id) return
    S.rejected = ld('r:' + S.lab.id, []); film(); ui()
  })
  $('#rej').onclick = () => {
    const v = ver(); if (!v || v.old) return
    S.rejected.push(v.файл); persist(); S.ver = live()[0]?.файл; mountMain(); film(); ui()
    toast(`${esc(v.имя)} снят — уйдёт агенту с пачкой: «другой дизайн»`, 'Вернуть', () => { S.rejected = S.rejected.filter((x) => x !== v.файл); persist(); film(); ui() })
  }
  $('#sendBtn').onclick = send
  const panels = (on) => { B.classList.toggle('ui-off', on); sv('uioff', on); $('#uiBtn').classList.toggle('on', on) }
  $('#uiBtn').onclick = () => panels(!B.classList.contains('ui-off')); panels(ld('uioff', false))
  addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === '\\') { e.preventDefault(); panels(!B.classList.contains('ui-off')) }
  })
  $('#sync').onclick = () => { S.sync = !S.sync; sv('live', S.sync); film(); ui() }
  $('#old').onclick = () => { S.showOld = !S.showOld; film(); ui() }
  $('#zip').onclick = () => toast('«Снять варианты · ZIP» — пока в песочнице')

  // ——— «Обновилось» внизу левой колонки (дирижёр 22.12, лаба lab-updates v3): агент собрал новое — говорим что, сами ничего не перезагружаем.
  // Раз в 3 с сверяем реестр и отпечатки файлов; строка — одна на лабу, висит, пока не открыли. Завершённые лабы не следим.
  // На Стенде (PUB) и в одноразовой вкладке комментариев (ONCE) выключено.
  function seenVer(id, file) { if (feed.some((f) => f.lab === id && f.file === file)) { feed = feed.filter((f) => f.lab !== id || f.file !== file); feedDraw() } if (dots.delete(id + '/' + file)) marks() }
  function marks() {
    const labs = new Set([...dots].map((k) => k.slice(0, k.indexOf('/'))))
    $$('.fv').forEach((c) => c.classList.toggle('upd', !!S.lab && dots.has(S.lab.id + '/' + c.dataset.v)))
    $('#back').classList.toggle('upd', [...labs].some((id) => id !== S.lab?.id))
    $$('.ix-c').forEach((c) => c.classList.toggle('upd', labs.has(c.dataset.id)))
    $$('#index .seg button').forEach((b) => b.classList.toggle('upd', LABS.some((l) => labs.has(l.id) && l.статус === b.dataset.g)))
  }
  function feedDraw() {
    const el = $('#feed'); el.hidden = !feed.length
    el.innerHTML = '<div class="h"><span>Обновилось</span><button type="button" class="lnk">Скрыть всё</button></div>' + feed.map((f, i) => {
      const l = LABS.find((x) => x.id === f.lab), v = l?.варианты.find((x) => x.файл === f.file), here = f.lab === S.lab?.id, on = here && f.file === S.ver
      const what = on ? 'На экране · Обновить' : here ? (f.kind === 'new' ? 'Эта лаба · Новая версия' : 'Эта лаба · Пересобрана') : (f.kind === 'lab' ? 'Новая лаба · ' : 'Другая лаба · ') + (v?.имя || '')
      const name = here ? v?.имя : l?.название
      const isIn = !f.shown; f.shown = true
      return `<button type="button" class="r${isIn ? ' in' : ''}" data-i="${i}" title="${esc(name)} — ${esc(what)}"><i></i><span><b>${esc(name)}</b><em>${esc(what)}</em></span>${I(on ? 'refresh' : 'chevron_right')}</button>` }).join('')
    $('.lnk', el).onclick = () => { feed = []; feedDraw() }
    $$('.r', el).forEach((b) => (b.onclick = () => openUpd(feed[+b.dataset.i])))
  }
  function openUpd(f) {
    if (f.lab !== S.lab?.id) {
      if (EMBED) { feed = feed.filter((x) => x !== f); dots.delete(f.lab + '/' + f.file); feedDraw(); marks(); return parent.postMessage({ laba2: 'open', id: f.lab }, '*') }
      loadLab(LABS.find((x) => x.id === f.lab)); if (all().some((v) => v.файл === f.file)) setVer(f.file)
      return
    }
    // миниатюра этой версии — тоже свежая
    const th = thumbs.find((t) => t.src === FILES + `${f.lab}/${f.file}`); if (th?.on) th.pic ? th.load() : (th.f.src = th.src)
    if (f.file !== S.ver) return setVer(f.file)
    // та же версия: перечитываем на месте, настройки и прокрутка остаются
    const sn = snap(LAB(main)); let y = 0; try { y = main.f.contentWindow.scrollY } catch (e) {}
    mountMain(); ui()
    const fr = main; fr.f.addEventListener('load', () => { apply(LAB(fr), sn); ui(); setTimeout(() => { try { fr.f.contentWindow.scrollTo(0, y) } catch (e) {} }, 300) }, { once: true })
  }
  function report(lab, file, kind) {
    const was = feed.find((f) => f.lab === lab)
    if (was && kind === 're' && was.kind !== 're') return   // новую ещё не открыл, а её пересобрали — строка уже есть
    if (was) dots.delete(lab + '/' + was.file)
    feed = [{ lab, file, kind }, ...feed.filter((f) => f.lab !== lab)]; dots.add(lab + '/' + file)
  }
  // реестр поменялся: новые и снятые версии, статусы, названия — на месте, без перерисовки того, что на экране
  function takeRegistry(next) {
    const cur = S.lab, gone = cur && ver()
    LABS.splice(0, LABS.length, ...next); SORTED.splice(0, SORTED.length, ...sorted())
    feed = feed.filter((f) => LABS.some((l) => l.id === f.lab && l.варианты.some((v) => v.файл === f.file)))
    ;[...dots].forEach((k) => { if (!LABS.some((l) => l.варианты.some((v) => l.id + '/' + v.файл === k))) dots.delete(k) })
    if (!cur) { if (document.activeElement?.type !== 'search') index(); return }
    const now = LABS.find((l) => l.id === cur.id); if (!now) return
    S.lab = now
    if (gone && !gone.old && !now.варианты.some((v) => v.файл === gone.файл)) S.archived.unshift({ ...gone, old: true })   // сняли ту, что на экране, — остаётся до переключения
    const want = live().map((v) => v.файл), have = $$('.fv:not(.old)').map((b) => b.dataset.v)
    $$('.fv:not(.old)').forEach((b) => { if (!want.includes(b.dataset.v) && b.dataset.v !== S.ver) { const t = thumbs.find((x) => x.th === $('.th', b)); if (t) { t.ro.disconnect(); seen.unobserve(t.th); thumbs = thumbs.filter((x) => x !== t) } b.remove() } })
    live().filter((v) => !have.includes(v.файл)).forEach((v) => {
      film.add(v); const b = $('#film').lastElementChild, after = want.slice(want.indexOf(v.файл) + 1).map((f) => $$('.fv').find((x) => x.dataset.v === f)).find(Boolean)
      if (after) after.before(b); else { const sep = $('#film .fsep'); if (sep) sep.before(b) }
    })
    $('#title').textContent = now.название; ui()
  }
  if (!PUB && !ONCE) {
    let regText = ts, state = null, prev = '', busy = false
    const poll = async () => {
      if (busy || document.hidden) return
      busy = true
      try {
        const get = (u) => fetch(u, { cache: 'no-store' }).then((r) => { if (!r.ok) throw 0; return r })
        const reg = await get('api/registry').then((r) => r.text()), next = parse(reg), watch = next.filter((l) => l.статус !== 'решён')
        const now = await get('api/state?ids=' + encodeURIComponent(watch.map((l) => l.id).join(','))).then((r) => r.json())
        const sig = reg + JSON.stringify(now)
        if (!state) { state = now; prev = sig; return }
        if (sig !== prev) { prev = sig; return }   // ещё пишут — ждём, пока два раза подряд одинаково
        const before = new Map(LABS.map((l) => [l.id, l])), old = state; state = now
        if (reg !== regText) { regText = reg; closedAt = await get('api/closed').then((r) => r.json()).catch(() => closedAt); takeRegistry(next) }
        for (const l of watch) {
          const was = before.get(l.id), ready = l.варианты.filter((v) => now[l.id + '/' + v.файл])
          if (was && was.статус === 'решён') continue   // только вернули в работу — отпечатков до этого не было
          const key = (v) => l.id + '/' + v.файл, fresh = ready.filter((v) => !old[key(v)] || (was && !was.варианты.some((x) => x.файл === v.файл)))
          if (fresh.length) { report(l.id, fresh[0].файл, was && was.варианты.length ? 'new' : 'lab'); continue }
          const re = ready.filter((v) => old[key(v)] !== now[key(v)])
          if (re.length) report(l.id, (re.find((v) => l.id === S.lab?.id && v.файл === S.ver) || re[0]).файл, 're')
        }
        feedDraw(); marks()
      } catch (e) { /* сервер перезапускается или реестр дописывают — в следующий раз */ } finally { busy = false }
    }
    poll(); setInterval(poll, 3000); document.addEventListener('visibilitychange', poll)
    new MutationObserver(() => { if (feed.length) feedDraw() }).observe($('#vname'), { childList: true })   // сменили лабу или вариант — подписи «Эта / Другая лаба» заново
  }

  loadLab(fromHash())
  // пришли из песочницы по «Комментировать»: тот же вариант и устройство — и сразу режим комментариев
  if (ONCE && S.lab) {
    history.replaceState(null, '', location.pathname + location.hash)
    // настройки примера (оси window.LAB) — как были в песочнице: «Турнир», «Идёт» и т. п.
    let sn = null; try { sn = JSON.parse(P0.get('s') || 'null') } catch (e) {}
    const go = () => { apply(LAB(main), sn); mode(true); ui() }
    if (P0.get('d') && DEV[P0.get('d')] && P0.get('d') !== S.dev) setDev(P0.get('d'))
    if (P0.get('v') && P0.get('v') !== S.ver && all().some((v) => v.файл === P0.get('v'))) setVer(P0.get('v'), go)
    else if (main) main.f.addEventListener('load', go, { once: true })
    else go()
  }
})()
