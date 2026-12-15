// Лаба «(B) Карточки песочницы — карта и список»: одни данные, вид — по варианту (data-v на <body>).
// Поля карточки (дирижёр 15.12): название · тип (иконка: страница / сценарий / концепт / ожидает) · с чем связана (игра; у сценария — страница) · версия 0.0.N · дата.
// Номера и даты — как сейчас на Стенде.
;(function () {
  const C = '../_covers/'
  const CARDS = [
    { t: 'Главная · расписание', type: 'page', game: 'all', v: '0.0.11', d: '14.12', cover: 'gs-schedule-engine' },
    { t: 'Один матч Dota', type: 'page', game: 'dota2', v: '0.0.37', d: '02.12', cover: 'gs-match-engine' },
    { t: 'Драфт: сгорел резерв', type: 'scenario', game: 'dota2', rel: 'Один матч Dota', v: '0.0.37', d: '09.12', cover: 'сц-драфт-сгорел-резерв' },
    { t: 'Один матч Counter-Strike', type: 'concept', game: 'cs2', v: '', d: '09.12', cover: 'gs-match-cs-engine' },
    { t: 'Турнир', type: 'planned', game: 'cs2', v: '', d: '' },
  ]
  const TYPE = {
    page: ['web', 'Страница'],
    scenario: ['play_circle', 'Сценарий'],
    concept: ['lightbulb', 'Концепт'],
    planned: ['hourglass_empty', 'Ожидает спецификации'],
    nopage: ['folder_off', 'Нет страницы'],
  }
  const GAME = { all: 'Все игры', dota2: 'Dota 2', cs2: 'CS2', lol: 'LoL' }
  const I = (n) => `<span class="ms" aria-hidden="true">${n}</span>`
  const game = (c) => `<span class="g g-${c.game}">${c.game === 'all' ? I('layers') : '<i></i>'}${GAME[c.game]}</span>`
  const cover = (c) => c.cover ? `<img src="${C}${c.cover}.jpg" alt="">` : `<span class="ph">${I(TYPE[c.type][0])}</span>`
  const ver = (c) => c.type === 'concept' ? '<span class="ver con">концепт</span>' : c.v ? `<span class="ver">${c.v}</span>` : ''
  const rel = (c) => c.rel ? `<span class="rel">${I('subdirectory_arrow_right')}${c.rel}</span>` : ''

  // v1 «Две строки»: иконка типа + название; ниже — игра · версия · дата
  const v1 = (c) => `<div class="cv">${cover(c)}</div>
    <div class="hd"><span class="ty ty-${c.type}" title="${TYPE[c.type][1]}">${I(TYPE[c.type][0])}</span><b>${c.t}</b></div>
    <div class="mt">${game(c)}${c.v || c.type === 'concept' ? '<span class="dot">·</span>' + ver(c) : ''}${c.d ? '<span class="dot">·</span><span class="dt">' + c.d + '</span>' : c.type === 'planned' ? '<span class="dot">·</span><span class="dt">' + TYPE.planned[1] + '</span>' : ''}</div>${rel(c)}`

  // v2 «Метки на обложке»: тип — плашкой слева сверху, версия — справа сверху; под обложкой название, игра и дата
  const v2 = (c) => `<div class="cv">${cover(c)}<span class="chip tl ty-${c.type}">${I(TYPE[c.type][0])}${TYPE[c.type][1]}</span>${c.v && c.type !== 'concept' ? `<span class="chip tr">${c.v}</span>` : ''}</div>
    <div class="hd"><b>${c.t}</b></div>
    <div class="mt">${game(c)}${c.d ? '<span class="dot">·</span><span class="dt">' + c.d + '</span>' : ''}</div>${rel(c)}`

  // v3 «Номер справа»: слева иконка типа и название, под ним игра; справа столбиком версия и дата
  const v3 = (c) => `<div class="cv">${cover(c)}</div>
    <div class="row"><span class="ty ty-${c.type}" title="${TYPE[c.type][1]}">${I(TYPE[c.type][0])}</span>
      <div class="tx"><b>${c.t}</b>${game(c)}${rel(c)}</div>
      <div class="side">${ver(c) || (c.type === 'planned' ? '<span class="ver mu">—</span>' : '')}<span class="dt">${c.d || (c.type === 'planned' ? 'ждём спеку' : '')}</span></div></div>`

  // v4 «Минимум»: название; одна строка — тип словом (если не страница) · игра · версия · дата
  const v4 = (c) => `<div class="cv">${cover(c)}</div>
    <div class="hd"><b>${c.t}</b></div>
    <div class="mt">${c.type !== 'page' ? `<span class="tw ty-${c.type}">${I(TYPE[c.type][0])}${TYPE[c.type][1]}</span><span class="dot">·</span>` : ''}${game(c)}${c.v && c.type !== 'concept' ? '<span class="dot">·</span>' + ver(c) : ''}${c.d ? '<span class="dot">·</span><span class="dt">' + c.d + '</span>' : ''}</div>${rel(c)}`

  // v5 (дирижёр 15.12: «одну идеальную версию»): основа — v3 (иконка класса слева, номер и дата справа);
  // тип — нашим тегом «иконка + слово», как «Для всех игр»: висит в углу карточки (или строкой под названием — «Настройки примера»).
  // Сценарий — путь, концепт — молния; «Нет страницы», «Ожидает спецификации» — тоже тегами. У страницы одной игры тега нет.
  const T5 = {
    page: ['web'], shared: ['web', 'layers', 'Для всех игр'], scenario: ['route', 'route', 'Сценарий'], concept: ['bolt', 'bolt', 'Концепт'],
    nopage: ['folder_off', 'folder_off', 'Нет страницы'], planned: ['hourglass_empty', 'hourglass_empty', 'Ожидает спецификации'],
  }
  const kind = (c) => c.type === 'page' && c.game === 'all' ? 'shared' : c.type
  const tag5 = (c, где) => { const k = T5[kind(c)]; return k[2] ? `<span class="tag5 ${где} k-${kind(c)}">${I(k[1])}${k[2]}</span>` : '' }
  const v5 = (c) => `<div class="cv">${cover(c)}</div>${tag5(c, 'corner')}
    <div class="row"><span class="ty k-${kind(c)}">${I(T5[kind(c)][0])}</span>
      <div class="tx"><b>${c.t}</b>${kind(c) === 'shared' ? '' : game(c)}${rel(c)}${tag5(c, 'inrow')}</div>
      <div class="side">${c.v && c.type !== 'concept' ? `<span class="ver">${c.v}</span>` : '<span class="ver mu">—</span>'}<span class="dt">${c.d || '—'}</span></div></div>`
  // v6 (дирижёр 15.12 по v5: «строка игры под названием бессмысленна; тег — лентой под 45°, на цветном, не на чёрном»)
  const v6 = (c) => { const k = T5[kind(c)]
    return `<div class="cv">${cover(c)}</div>${k[2] ? `<span class="rib k-${kind(c)}" title="${k[2]}">${I(k[1])}${kind(c) === 'planned' ? 'Ожидает' : k[2]}</span>` : ''}
    <div class="row"><span class="ty k-${kind(c)}">${I(k[0])}</span>
      <div class="tx"><b>${c.t}</b>${rel(c)}</div>
      <div class="side">${c.v && c.type !== 'concept' ? `<span class="ver">${c.v}</span>` : '<span class="ver mu">—</span>'}<span class="dt">${c.d || '—'}</span></div></div>` }
  if (['v5', 'v6', 'v7', 'v8', 'v9', 'v10'].includes(document.body.dataset.v)) CARDS.push(
    { t: 'Турнир', type: 'nopage', game: 'cs2', v: '', d: '' },
    { t: 'Чемпионы', type: 'planned', game: 'lol', v: '', d: '' },
  ), CARDS.splice(4, 1)
  // «Настройки примера» Лаборатории: где висит тег
  if (document.body.dataset.v === 'v5') {
    const ax = { key: 'tag', name: 'Тег типа', value: new URLSearchParams(location.search).get('tag') || 'corner', options: [{ v: 'corner', label: 'В углу' }, { v: 'row', label: 'Под названием' }] }
    document.body.dataset.tag = ax.value
    window.LAB = { axes: () => [ax], set: (k, v) => { if (k === 'tag') { ax.value = v; document.body.dataset.tag = v } }, flows: () => [] }
  }

  // v7 — разметка v6, лента тоньше, иконка крупнее и залитая (_cards.css)
  // v8 (дирижёр 15.12 по v7: «иконки плотные и залитые везде; для всех игр — без иконки; нет страницы — крестик; текст чуть больше»)
  const T8 = { page: 'web', shared: 'web', scenario: 'play_circle', concept: 'bolt', nopage: 'close', planned: 'pending' }
  const v8 = (c) => { const k = T5[kind(c)], ic = T8[kind(c)]
    return `<div class="cv">${c.cover ? cover(c) : `<span class="ph">${I(ic)}</span>`}</div>${k[2] ? `<span class="rib k-${kind(c)}" title="${k[2]}">${kind(c) === 'shared' ? '' : I(ic)}<span class="rt">${kind(c) === 'planned' ? 'Ожидает' : k[2]}</span></span>` : ''}
    <div class="row"><span class="ty k-${kind(c)}">${I(ic)}</span>
      <div class="tx"><b>${c.t}</b>${rel(c)}</div>
      <div class="side">${c.v && c.type !== 'concept' ? `<span class="ver">${c.v}</span>` : '<span class="ver mu">—</span>'}<span class="dt">${c.d || '—'}</span></div></div>` }
  // v9 — разметка v8: в списке лента ближе к углу, на карте — уголок только с иконкой (_cards.css)
  const V = { v1, v2, v3, v4, v5, v6, v7: v6, v8, v9: v8, v10: v8 }[document.body.dataset.v]
  const grid = (cls) => CARDS.map((c) => `<div class="card ${cls} t-${c.type}">${V(c)}</div>`).join('')
  document.getElementById('list').innerHTML = grid('lc')
  document.getElementById('map').innerHTML = grid('mc')
})()
