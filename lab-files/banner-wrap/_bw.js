/* Лаба banner-wrap (Claude-B, дирижёр 17.12: «почему текст обрезается в широком формате? даже если 2 строки — то 2 строки, не должен обрезаться»).
   Живая страница «Матчи» (ui-pages/app.html), баннер «Главные матчи» — TopBanner v2 (широкий, от 1000) и v3 (узкий).
   Правки версии — слой CSS поверх страницы (селекторы с :root — стили страницы подгружаются позже слоя): v0 — как сейчас, v3 — маленькая афиша одной строкой, раскрытая — целиком; v4, v5 — раскрытая разворачивается после раскрытия афиши (v1, v2 — в _отклонено). */
(function () {
  const V = document.body.dataset.v
  // v15 — основа v16, v17 (две подписи: маленькая и большая в конечном размере)
  const TWIN = `:root .top-banner2:not(.is-small) .top-banner2__cap:not(.bw-big) { transition: transform .7s cubic-bezier(.65, 0, .35, 1), width .7s cubic-bezier(.65, 0, .35, 1), opacity .3s ease; }
      :root .top-banner2:not(.is-small) .top-banner2__card.is-on .top-banner2__cap:not(.bw-big) { opacity: 0; transition: transform .7s cubic-bezier(.65, 0, .35, 1), width .7s cubic-bezier(.65, 0, .35, 1), opacity .35s ease .24s; }
      :root .top-banner2 .bw-big { width: calc((var(--tb-wf) - 40px) / 1.45); transform: translateX(-50%) scale(1.45); opacity: 0; pointer-events: none; transition: opacity .35s ease; }
      :root .top-banner2:not(.is-small) .top-banner2__card.is-on .bw-big { opacity: 1; transition: opacity .35s ease .2s; }
      :root .top-banner2.is-small .bw-big { display: none; }
      :root .bw-big .top-banner2__why { white-space: normal; overflow: visible; text-overflow: clip; text-wrap: balance; }
      :root .bw-big .entity-tag__name { overflow: visible; text-overflow: clip; max-width: none; }`
  const PATCH = {
    v0: '',
    // повод переносится, сколько нужно строк; без многоточия
    v1: `:root .top-banner2__why, :root .top-banner3__why { white-space: normal; overflow: visible; text-overflow: clip; text-wrap: balance; }`,
    // + названия команд целиком: строка команд переносится, «vs» остаётся между ними
    v2: `:root .top-banner2__why, :root .top-banner3__why { white-space: normal; overflow: visible; text-overflow: clip; text-wrap: balance; }
      :root .top-banner2__teams, :root .top-banner3__teams { flex-wrap: wrap; white-space: normal; row-gap: var(--space-2); }
      :root .top-banner2__teams .entity-tag, :root .top-banner3__teams .entity-tag { max-width: none; min-width: auto; }
      :root .top-banner2__teams .entity-tag__name, :root .top-banner3__teams .entity-tag__name { overflow: visible; text-overflow: clip; white-space: nowrap; max-width: none; }`,
    // v3 (дирижёр 17.12: «в маленьком — свёрнуты до одной строки, в большом разворачиваются, даже если больше одной — тогда 2»):
    //   маленькая афиша — как сейчас, одной строкой с многоточием; раскрытая — повод и команды целиком, повод переносится
    v3: `:root .top-banner2__card.is-on .top-banner2__why { white-space: normal; overflow: visible; text-overflow: clip; text-wrap: balance; }
      :root .top-banner2__card.is-on .top-banner2__teams .entity-tag__name { overflow: visible; text-overflow: clip; max-width: none; }
      :root .top-banner2__card.is-on .top-banner2__teams .entity-tag { max-width: none; min-width: auto; }`,
    // v4 (дирижёр 17.12: «криво — сразу гигантская, ещё карточка не открылась; плавно, связать с открытием карточки»):
    //   пока афиша раскрывается — повод одной строкой, как было; раскрылась (конец перехода ширины) — строка гаснет, переносится и проявляется
    v4: `:root .top-banner2__why { transition: opacity .18s ease; }
      :root .top-banner2__card[data-bw-fade] .top-banner2__why { opacity: 0; }
      :root .top-banner2__card.is-on[data-bw-open] .top-banner2__why { white-space: normal; overflow: visible; text-overflow: clip; text-wrap: balance; }
      :root .top-banner2__card.is-on[data-bw-open] .top-banner2__teams .entity-tag__name { overflow: visible; text-overflow: clip; max-width: none; }`,
    // v5: то же по времени, но без мигания — повод вырастает на вторую строку плавно (высота и прозрачность нового текста вместе)
    v5: `:root .top-banner2__why { interpolate-size: allow-keywords; height: auto; transition: height .32s cubic-bezier(.2, 0, 0, 1), opacity .32s ease; }
      :root .top-banner2__card[data-bw-fade] .top-banner2__why { opacity: .35; }
      :root .top-banner2__card.is-on[data-bw-open] .top-banner2__why { white-space: normal; overflow: hidden; text-overflow: clip; text-wrap: balance; }
      :root .top-banner2__card.is-on[data-bw-open] .top-banner2__teams .entity-tag__name { overflow: visible; text-overflow: clip; max-width: none; }`,
    // v6 (дирижёр 17.12: «v4 лучше, но переход видно — хотелось бы, чтобы его видно не было»): смена прячется в движение —
    //   повод гаснет сразу при нажатии (пока афиша едет), проявляется уже целиком к концу раскрытия, с лёгким подъёмом
    v6: `:root .top-banner2__why { transition: opacity .2s ease, transform .35s cubic-bezier(.2, 0, 0, 1); }
      :root .top-banner2__card.is-on:not([data-bw-open]) .top-banner2__why { opacity: 0; transform: translateY(4px); }
      :root .top-banner2__card.is-on[data-bw-open] .top-banner2__why { white-space: normal; overflow: visible; text-overflow: clip; text-wrap: balance; }
      :root .top-banner2__card.is-on[data-bw-open] .top-banner2__teams .entity-tag__name { overflow: visible; text-overflow: clip; max-width: none; }`,
    // v7: ничего не сдвигается — в конце раскрытия готовый повод в 2 строки ложится поверх строки ровно в то же место (низом к низу)
    //   и перетекает в неё (0,35 с); потом подменяет настоящую — подпись растёт вверх уже под ним, команды и время не двигаются
    v7: `:root .top-banner2__why { transition: opacity .35s ease; }
      :root .top-banner2__card[data-bw-fade] .top-banner2__why:not(.bw-ghost) { opacity: 0; }
      :root .bw-ghost { position: absolute; left: 0; right: 0; margin: 0 auto; white-space: normal; overflow: visible; text-overflow: clip; text-wrap: balance; opacity: 0; transition: opacity .35s ease; pointer-events: none; }
      :root .bw-ghost.is-in { opacity: 1; }
      :root .top-banner2__card.is-on[data-bw-open] .top-banner2__why { white-space: normal; overflow: visible; text-overflow: clip; text-wrap: balance; }
      :root .top-banner2__card.is-on[data-bw-open] .top-banner2__teams .entity-tag__name { overflow: visible; text-overflow: clip; max-width: none; }`,
    // v8 (дирижёр 17.12: «v6 хорошо, но очень быстро пропадает — не сразу, а когда пройдёт процентов 50»): раскрытие афиши — 0,7 с, к середине разгоняется;
    //   повод держится первую половину (0,32 с), гаснет за 0,16 с, к концу раскрытия переносится и проявляется с лёгким подъёмом
    v8: `:root .top-banner2__why { transition: opacity .16s ease, transform .35s cubic-bezier(.2, 0, 0, 1); }
      :root .top-banner2__card.is-on[data-bw-hide]:not([data-bw-open]) .top-banner2__why { opacity: 0; transform: translateY(4px); }
      :root .top-banner2__card.is-on[data-bw-open] .top-banner2__why { white-space: normal; overflow: visible; text-overflow: clip; text-wrap: balance; }
      :root .top-banner2__card.is-on[data-bw-open] .top-banner2__teams .entity-tag__name { overflow: visible; text-overflow: clip; max-width: none; }`,
    // v9 (дирижёр 17.12: «не хочу момента, когда текст полностью пропадает — лучше бы просто рос»): с середины раскрытия старая строка и новая (2 строки,
    //   низом к низу) видны вместе и перетекают одна в другую за 0,4 с с лёгким размытием посередине — текст не исчезает ни на миг
    v9: `:root .top-banner2__why { transition: opacity .4s ease, filter .4s ease; }
      :root .top-banner2__card[data-bw-fade] .top-banner2__why:not(.bw-ghost) { filter: blur(3px); }
      :root .bw-ghost { filter: blur(3px); transition: opacity .4s ease, filter .4s ease; }
      :root .bw-ghost.is-in { filter: blur(0); }
      :root .top-banner2__card[data-bw-fade] .top-banner2__why:not(.bw-ghost) { opacity: 0; }
      :root .bw-ghost { position: absolute; white-space: normal; overflow: visible; text-overflow: clip; text-wrap: balance; opacity: 0; pointer-events: none; }
      :root .bw-ghost.is-in { opacity: 1; }
      :root .top-banner2__card.is-on[data-bw-open] .top-banner2__why { white-space: normal; overflow: visible; text-overflow: clip; text-wrap: balance; }
      :root .top-banner2__card.is-on[data-bw-open] .top-banner2__teams .entity-tag__name { overflow: visible; text-overflow: clip; max-width: none; }`,
    // v10: то же без размытия — новая строка проявляется поверх старой и чуть поднимается на место (4 px), старая уходит
    v10: `:root .top-banner2__why { transition: opacity .45s ease; }
      :root .bw-ghost { transform: translateY(4px); transition: opacity .45s ease, transform .45s cubic-bezier(.2, 0, 0, 1); }
      :root .bw-ghost.is-in { transform: none; }
      :root .top-banner2__card[data-bw-fade] .top-banner2__why:not(.bw-ghost) { opacity: 0; }
      :root .bw-ghost { position: absolute; white-space: normal; overflow: visible; text-overflow: clip; text-wrap: balance; opacity: 0; pointer-events: none; }
      :root .bw-ghost.is-in { opacity: 1; }
      :root .top-banner2__card.is-on[data-bw-open] .top-banner2__why { white-space: normal; overflow: visible; text-overflow: clip; text-wrap: balance; }
      :root .top-banner2__card.is-on[data-bw-open] .top-banner2__teams .entity-tag__name { overflow: visible; text-overflow: clip; max-width: none; }`,
    // v11 (дирижёр 17.12: «и с подъёмом, и с размытием, и размытие чуть дольше»): v9 + v10 — новая строка проявляется размытой и чуть ниже,
    //   поднимается на место; прозрачность — 0,45 с, размытие уходит дольше — 0,7 с
    v11: `:root .top-banner2__why { transition: opacity .45s ease, filter .7s ease; }
      :root .top-banner2__card[data-bw-fade] .top-banner2__why:not(.bw-ghost) { opacity: 0; filter: blur(4px); }
      :root .bw-ghost { position: absolute; white-space: normal; overflow: visible; text-overflow: clip; text-wrap: balance; opacity: 0; pointer-events: none;
        filter: blur(4px); transform: translateY(4px); transition: opacity .45s ease, filter .7s ease, transform .5s cubic-bezier(.2, 0, 0, 1); }
      :root .bw-ghost.is-in { opacity: 1; filter: blur(0); transform: none; }
      :root .top-banner2__card.is-on[data-bw-open] .top-banner2__why { white-space: normal; overflow: visible; text-overflow: clip; text-wrap: balance; }
      :root .top-banner2__card.is-on[data-bw-open] .top-banner2__teams .entity-tag__name { overflow: visible; text-overflow: clip; max-width: none; }`,
    // v12 (дирижёр 17.12: «у тех, что просто расширяются — только подъём; у тех, что в 2 строки — и размытие; и на увеличение, и на уменьшение»):
    //   раскрытие — как v11, но размытие только если повод переходит на 2 строки (data-bw-two); сворачивание — то же наоборот:
    //   2 строки (застывшие, своей шириной) гаснут, одна строка проявляется на месте с подъёмом (и с размытием, если было 2)
    v12: `:root .top-banner2__why { transition: opacity .45s ease, filter .7s ease, transform .5s cubic-bezier(.2, 0, 0, 1); }
      :root .top-banner2__card[data-bw-fade] .top-banner2__why:not(.bw-ghost) { opacity: 0; }
      :root .top-banner2__card[data-bw-fade][data-bw-two] .top-banner2__why:not(.bw-ghost) { filter: blur(4px); }
      :root .top-banner2__card[data-bw-in] .top-banner2__why:not(.bw-ghost) { opacity: 0; transform: translateY(4px); transition: none; }
      :root .top-banner2__card[data-bw-in][data-bw-two] .top-banner2__why:not(.bw-ghost) { filter: blur(4px); }
      :root .bw-ghost { position: absolute; white-space: normal; overflow: visible; text-overflow: clip; text-wrap: balance; pointer-events: none; transition: opacity .45s ease, filter .7s ease, transform .5s cubic-bezier(.2, 0, 0, 1); }
      :root .bw-ghost.is-pre { opacity: 0; transform: translateY(4px); }
      :root [data-bw-two] .bw-ghost.is-pre { filter: blur(4px); }
      :root .bw-ghost.is-out { opacity: 0; transition: opacity .3s ease, filter .45s ease; }
      :root [data-bw-two] .bw-ghost.is-out { filter: blur(4px); }
      :root .top-banner2__card.is-on[data-bw-open] .top-banner2__why { white-space: normal; overflow: visible; text-overflow: clip; text-wrap: balance; }
      :root .top-banner2__card.is-on[data-bw-open] .top-banner2__teams .entity-tag__name { overflow: visible; text-overflow: clip; max-width: none; }`,
    // v13 (дирижёр 17.12: «всё равно тупит — перестарались, давай по-другому»): только CSS, без скриптов и подмены текста —
    //   повод — один текст по ширине подписи (переносится, пока она растёт), видно 1 строку с многоточием; раскрылась — высота плавно растёт до 2 строк
    v13: `:root .top-banner2__why { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 1; white-space: normal; overflow: hidden;
        max-height: 1lh; transition: max-height .3s cubic-bezier(.2, 0, 0, 1); }
      :root .top-banner2__card.is-on .top-banner2__why { -webkit-line-clamp: 2; max-height: 2lh; transition: max-height .45s cubic-bezier(.2, 0, 0, 1) .25s; }`,
    // v14: только CSS — на маленьких афишах повода нет (команды и время), у раскрытой он проявляется в 2 строки к концу раскрытия; свернулась — сразу гаснет
    v14: `:root .top-banner2__why { white-space: normal; overflow: hidden; text-overflow: clip; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2;
        max-height: 0; opacity: 0; transition: opacity .2s ease, max-height .2s ease; }
      :root .top-banner2__card.is-on .top-banner2__why { max-height: 2lh; opacity: 1; transition: opacity .4s ease .35s, max-height .45s cubic-bezier(.2, 0, 0, 1) .2s; }`,
    // v15 (дирижёр 17.12: «13 более-менее, но криво — погугли, как делают другие»): приём каруселей Material 3 — содержимое не перестраивается,
    //   пока карточка растёт: у афиши две готовые подписи — маленькая (строка с многоточием) и большая (сразу в конечном размере, повод в 2 строки,
    //   команды целиком); карточка открывает большую как окно. Раскрытие: маленькая гаснет, большая проявляется (внахлёст, текст не пропадает); сворачивание — наоборот
    v15: TWIN,
    // v16 (дирижёр 17.12: «найди 4 других варианта»): шторка — большая подпись открывается снизу вверх (clip-path inset), маленькая гаснет; сворачивание — шторка вниз
    v16: TWIN + `
      :root .top-banner2 .bw-big { opacity: 1; clip-path: inset(100% -20% 0 -20%); transition: clip-path .3s cubic-bezier(.4, 0, 1, 1); }
      :root .top-banner2:not(.is-small) .top-banner2__card.is-on .bw-big { opacity: 1; clip-path: inset(-20% -20% -20% -20%); transition: clip-path .5s cubic-bezier(.2, 0, 0, 1) .22s; }`,
    // v17: по словам — большая подпись проявляется слово за словом (прозрачность, размытие, подъём; шаг 35 мс), маленькая гаснет
    v17: TWIN + `
      :root .bw-w { display: inline-block; opacity: 0; filter: blur(4px); transform: translateY(5px); transition: opacity .2s ease, filter .2s ease, transform .2s ease; }
      :root .top-banner2:not(.is-small) .top-banner2__card.is-on .bw-w { opacity: 1; filter: blur(0); transform: none;
        transition: opacity .35s ease calc(.22s + var(--i) * 35ms), filter .45s ease calc(.22s + var(--i) * 35ms), transform .45s cubic-bezier(.2, 0, 0, 1) calc(.22s + var(--i) * 35ms); }`,
    // v18: подгонка в одну строку (text-fit / FitText) — повод не переносится: в раскрытой шрифт плавно уменьшается ровно настолько, чтобы строка влезла (не меньше 75 %)
    v18: `:root .top-banner2:not(.is-small) .top-banner2__card.is-on .top-banner2__why { font-size: calc(var(--bw-fs) * var(--bw-fit, 1)); transition: font-size .45s cubic-bezier(.2, 0, 0, 1) .2s; }
      :root .top-banner2__why { transition: font-size .3s ease; }
      :root .top-banner2:not(.is-small) .top-banner2__card.is-on .top-banner2__teams .entity-tag__name { overflow: visible; text-overflow: clip; max-width: none; }`,
    // v19: бегущая строка (как название трека у Spotify / Apple Music) — одна строка всегда; не влезает и в раскрытой — после раскрытия
    //   медленно едет до конца и обратно, края гаснут
    v19: `:root .top-banner2:not(.is-small) .top-banner2__card.is-on[data-bw-run] .top-banner2__why { text-overflow: clip;
        mask-image: linear-gradient(90deg, transparent, #000 var(--space-12), #000 calc(100% - var(--space-12)), transparent); }
      :root .top-banner2:not(.is-small) .top-banner2__card.is-on[data-bw-run] .bw-in { display: inline-block; padding-inline: var(--space-12); animation: bw-run var(--bw-dur) ease-in-out 1s infinite alternate; }
      @keyframes bw-run { 0%, 15% { transform: translateX(0); } 85%, 100% { transform: translateX(calc(-1 * var(--bw-shift))); } }
      :root .top-banner2:not(.is-small) .top-banner2__card.is-on .top-banner2__teams .entity-tag__name { overflow: visible; text-overflow: clip; max-width: none; }`,
  }
  const AXES = [{ key: 'lang', name: 'Язык', options: [{ v: 'ru', label: 'RU' }, { v: 'en', label: 'EN' }] }]
  const S = { lang: 'ru' }
  const fr = document.getElementById('page')
  const inject = () => { try { const d = fr.contentDocument; if (!d || !d.head || d.getElementById('lab-patch')) return
    const st = d.createElement('style'); st.id = 'lab-patch'; st.textContent = 'html { min-width: 0 !important; }\n' + PATCH[V]; d.head.append(st) } catch (e) {} }
  // v4, v5: повод разворачивается только после того, как афиша раскрылась (конец перехода её ширины), сворачивается — сразу
  const PHASE = ['v4', 'v5', 'v6', 'v7', 'v8', 'v9', 'v10', 'v11', 'v12'].includes(V)
  const MORPH = V === 'v9' || V === 'v10' || V === 'v11' || V === 'v12'   // перетекание на ходу раскрытия, с середины
  const watch = () => { try { const d = fr.contentDocument; if (!PHASE || !d || !d.body || d.body.dataset.bwWatch) return
    d.body.dataset.bwWatch = '1'
    const opened = (c) => { if (!c.classList.contains('is-on') || c.dataset.bwOpen !== undefined || c.dataset.bwBusy !== undefined) return
      if (MORPH) { c.dataset.bwBusy = ''; const cap = c.querySelector('.top-banner2__cap'), w = c.querySelector('.top-banner2__why'); if (!cap || !w) return
        if (V === 'v12') { const wf = parseFloat(getComputedStyle(c).getPropertyValue('--tb-wf')) || c.offsetWidth
          if (w.scrollWidth > (wf - 40) / 1.45 + 1) c.dataset.bwTwo = ''; else delete c.dataset.bwTwo }   // повод в раскрытой не влезет в строку — будет 2
        const cs = getComputedStyle(cap), g = w.cloneNode(true); g.classList.add('bw-ghost')
        if (V === 'v12') g.classList.add('is-pre')
        // ширина — вся ширина подписи (растёт вместе с ней), низ — по низу строки
        g.style.left = cs.paddingLeft; g.style.right = cs.paddingRight; g.style.bottom = (cap.clientHeight - w.offsetTop - w.offsetHeight) + 'px'; cap.append(g)
        g.offsetWidth; g.classList.add('is-in'); g.classList.remove('is-pre'); c.dataset.bwFade = ''
        setTimeout(() => { g.remove(); delete c.dataset.bwBusy; if (!c.classList.contains('is-on')) return delete c.dataset.bwFade
          const st = w.style.transition; w.style.transition = 'none'; c.dataset.bwOpen = ''; delete c.dataset.bwFade; w.offsetHeight; w.style.transition = st }, { v9: 420, v10: 470, v11: 720, v12: 720 }[V])   // подмена — когда новая строка встала и размытие ушло
        return }
      if (V === 'v6') { c.dataset.bwOpen = ''; return }
      if (V === 'v8') { c.dataset.bwOpen = ''; return }
      if (V === 'v7') { c.dataset.bwBusy = ''; const cap = c.querySelector('.top-banner2__cap'), w = c.querySelector('.top-banner2__why'); if (!cap || !w) return
        const g = w.cloneNode(true); g.classList.add('bw-ghost'); g.style.width = w.parentElement.clientWidth + 'px'
        g.style.bottom = (cap.clientHeight - w.offsetTop - w.offsetHeight) + 'px'; cap.append(g)
        g.offsetWidth   // стиль ведущего слоя применён — дальше обе строки меняют прозрачность одновременно
        g.classList.add('is-in'); c.dataset.bwFade = ''
        setTimeout(() => { if (!c.classList.contains('is-on')) { g.remove(); delete c.dataset.bwFade; delete c.dataset.bwBusy; return }
          const st = w.style.transition; w.style.transition = 'none'; c.dataset.bwOpen = ''; delete c.dataset.bwFade; delete c.dataset.bwBusy; g.remove(); w.offsetHeight; w.style.transition = st }, 380)
        return }
      if (V === 'v4') { c.dataset.bwFade = ''; setTimeout(() => { if (!c.classList.contains('is-on')) return delete c.dataset.bwFade; c.dataset.bwOpen = ''; requestAnimationFrame(() => delete c.dataset.bwFade) }, 180) }
      else { const w = c.querySelector('.top-banner2__why'); const h0 = w.offsetHeight; c.dataset.bwOpen = ''; const h1 = w.scrollHeight
        // высота: от одной строки к нужной — задаём числами, чтобы переход шёл и без interpolate-size
        w.style.height = h0 + 'px'; c.dataset.bwFade = ''; requestAnimationFrame(() => { w.style.height = h1 + 'px'; delete c.dataset.bwFade; setTimeout(() => { w.style.height = '' }, 360) }) } }
    d.addEventListener('transitionend', (e) => { const c = e.target.closest?.('.top-banner2__card'); if (c && e.target === c && e.propertyName === 'width' && (V !== 'v8' || c.dataset.bwHide !== undefined) && !MORPH) opened(c) })
    new MutationObserver((ms) => { for (const m of ms) { const c = m.target
      if (!c.classList?.contains('top-banner2__card')) continue
      if (V === 'v12' && !c.classList.contains('is-on') && c.dataset.bwOpen !== undefined) {
        // сворачивание: 2 строки застывают своей шириной и гаснут, одна строка проявляется с подъёмом (и размытием, если было 2)
        const cap = c.querySelector('.top-banner2__cap'), w = c.querySelector('.top-banner2__why')
        c.querySelectorAll('.bw-ghost').forEach((g) => g.remove())
        if (cap && w) { const g = w.cloneNode(true); g.classList.add('bw-ghost')
          g.style.left = w.offsetLeft + 'px'; g.style.width = w.offsetWidth + 'px'; g.style.bottom = (cap.clientHeight - w.offsetTop - w.offsetHeight) + 'px'
          c.dataset.bwIn = ''; delete c.dataset.bwOpen; cap.append(g); g.offsetWidth; w.offsetWidth
          delete c.dataset.bwIn; g.classList.add('is-out'); setTimeout(() => g.remove(), 480) }
        else delete c.dataset.bwOpen
        continue }
      if (!c.classList.contains('is-on')) { delete c.dataset.bwHide; delete c.dataset.bwOpen; delete c.dataset.bwFade; delete c.dataset.bwBusy; c.querySelectorAll('.bw-ghost').forEach((g) => g.remove()); const w = c.querySelector('.top-banner2__why'); if (w) w.style.height = '' }
      else if (MORPH) { setTimeout(() => opened(c), 330) }   // середина раскрытия (0,7 с)
      else if (V === 'v8') { if (c.dataset.bwHide !== undefined || c.dataset.bwOpen !== undefined) continue
        setTimeout(() => { if (c.classList.contains('is-on')) c.dataset.bwHide = '' }, 320); setTimeout(() => opened(c), 560) }
      else setTimeout(() => opened(c), V === 'v6' ? 520 : 900)   // v6: проявляется к концу раскрытия, а не после; остальные — запасной таймер, если перехода не было   // запасной: перехода не было (первый показ, уменьшенное движение)
    } }).observe(d.body, { subtree: true, attributes: true, attributeFilter: ['class'] })
    d.querySelectorAll('.top-banner2__card.is-on').forEach((c) => setTimeout(() => opened(c), 300))
  } catch (e) {} }
  setInterval(watch, 200)
  // v15: вторая, большая подпись у каждой афиши — один раз при загрузке (в продукте — разметкой); текст (время матча) — следом за маленькой
  const words = (el) => { const w = el.querySelector('.top-banner2__why'); if (!w || w.dataset.bwSplit === w.textContent) return
    const t = w.textContent; w.innerHTML = t.split(' ').map((x, i) => `<span class="bw-w" style="--i:${i}">${x}</span>`).join(' '); w.dataset.bwSplit = w.textContent }
  // v18, v19: меряем один раз на афишу — сколько места у повода в раскрытой и какой ширины сам текст одной строкой
  const measure = () => { try { const d = fr.contentDocument; if (!d || (V !== 'v18' && V !== 'v19')) return
    d.querySelectorAll('.top-banner2__card').forEach((c) => { const w = c.querySelector('.top-banner2__why'); if (!w) return
      if (V === 'v19' && !w.querySelector('.bw-in')) w.innerHTML = `<span class="bw-in">${w.textContent}</span>`   // страница перерисовала — обёртка заново
      if (c.dataset.bwM === w.textContent) return
      const wf = parseFloat(getComputedStyle(c).getPropertyValue('--tb-wf')); if (!wf) return
      const fs = parseFloat(getComputedStyle(w).fontSize), avail = (wf - 40) / 1.45
      const full = w.scrollWidth   // одной строкой (nowrap) — полная ширина текста
      c.dataset.bwM = w.textContent
      if (V === 'v18') { c.style.setProperty('--bw-fs', fs + 'px'); c.style.setProperty('--bw-fit', String(Math.max(.75, Math.min(1, (avail - 2) / full)))) }
      else if (full > avail) { const sh = full - avail + 24; c.dataset.bwRun = ''; c.style.setProperty('--bw-shift', sh + 'px'); c.style.setProperty('--bw-dur', Math.max(2.5, sh / 30) + 's') } }) } catch (e) {} }
  setInterval(measure, 250)
  const twin = () => { try { const d = fr.contentDocument; if (!['v15', 'v16', 'v17'].includes(V) || !d) return
    d.querySelectorAll('.top-banner2__card').forEach((c) => { const cap = c.querySelector('.top-banner2__cap:not(.bw-big)'); if (!cap) return
      let big = c.querySelector('.bw-big')
      if (!big) { big = cap.cloneNode(true); big.classList.add('bw-big'); big.setAttribute('aria-hidden', 'true'); c.append(big) }
      else if (big.dataset.src !== cap.innerHTML) { big.innerHTML = cap.innerHTML }
      if (V === 'v17') words(big)
      big.dataset.src = cap.innerHTML }) } catch (e) {} }
  setInterval(twin, 250)
  const load = () => { fr.src = '../ui-pages/app.html?lang=' + S.lang + '#/matches' }
  fr.addEventListener('load', inject); setInterval(inject, 200)
  window.LAB = {
    axes: () => AXES.map((a) => ({ key: a.key, name: a.name, value: S[a.key], options: a.options })),
    set: (k, v) => { S[k] = v; load() },
    toggles: () => [], toggle: () => {}, flows: () => [], cur: () => null, go: () => {},
    caption: () => S.lang.toUpperCase(),
  }
  load()
})()
