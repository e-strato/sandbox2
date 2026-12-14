// Лаба «Баннер топ-матчей — вайрфреймы» (Claude-C, задача 244-12). Один движок на все варианты: <body data-v="kp|nf|okko|prime|dazn|kick|one|start">.
// Ось «Главное» (панель лабы, window.LAB): что на карточке крупно — повод, счёт, логотипы или время. ‼️ Матчи выдуманные.
(() => {
  const M = [
    { why: 'Решающая карта', hook: 'Карта 5 решит, кто чемпион', pa: 'Yatoro', pb: 'Quinn', live: true, a: 'Team Spirit', b: 'Gaimin Gladiators', sa: 'Spirit', sb: 'GG', score: [2, 2], map: 'Карта 5', clock: '24:10', tour: 'The International 2026', stage: 'Гранд-финал · Bo5', when: 'Идёт сейчас', inn: 'Идёт · 24:10', cd: null },
    { why: 'Финал', hook: 'Финал BLAST Slam', pa: 'Pure', pb: 'Malr1ne', a: 'Tundra Esports', b: 'Team Falcons', sa: 'Tundra', sb: 'Falcons', time: '19:00', tour: 'BLAST Slam VI', stage: 'Гранд-финал · Bo5', when: 'Сегодня · 19:00', inn: 'Через 2 ч 14 мин', cd: ['00', '02', '14'] },
    { why: 'Андердог', hook: '№ 34 в рейтинге против № 2', pa: 'Ace', pb: 'miCKe', a: 'Nigma Galaxy', b: 'Team Liquid', sa: 'Nigma', sb: 'Liquid', time: '16:00', tour: 'DreamLeague S28', stage: 'Плей-офф · Bo3', when: 'Завтра · 16:00', inn: 'Через 1 д 6 ч', cd: ['01', '06', '00'] },
    { why: 'Фаворит', hook: '11 побед подряд у Falcons', pa: 'ATF', pb: 'Pure', a: 'Team Falcons', b: 'BetBoom Team', sa: 'Falcons', sb: 'BetBoom', time: '22:00', tour: 'DreamLeague S28', stage: 'Группа A · Bo2', when: 'Сегодня · 22:00', inn: 'Через 5 ч', cd: ['00', '05', '00'] },
    { why: 'Против бывших', hook: 'Larl впервые против Spirit', pa: 'Larl', pb: 'Collapse', a: 'PARIVISION', b: 'Team Spirit', sa: 'PARIVISION', sb: 'Spirit', time: '13:00', tour: 'PGL Wallachia S7', stage: 'Полуфинал · Bo3', when: 'Сб, 13 дек · 13:00', inn: 'Через 3 д', cd: ['03', '20', '00'] },
    { why: 'Игрок в фокусе', hook: 'Yatoro — третий финал TI подряд', pa: 'Yatoro', pb: 'Pure', a: 'Team Spirit', b: 'Tundra Esports', sa: 'Spirit', sb: 'Tundra', time: '18:00', tour: 'The International 2026', stage: 'Финал верхней сетки · Bo3', when: 'Вс, 14 дек · 18:00', inn: 'Через 4 д', cd: ['04', '01', '00'] },
  ]
  const MODES = [
    { v: 'why', label: 'Повод' }, { v: 'score', label: 'Счёт' }, { v: 'logos', label: 'Логотипы' }, { v: 'time', label: 'Время' },
  ]
  // v51–v54 (дирижёр 14.12: «не нравится, как текст перестраивается между 1 и 2 строками»): cap = flip · слова переезжают, reveal · строка открывается окном, dots · многоточие, swap · сменяются
  { const c = new URLSearchParams(location.search).get('cap'); if (c) document.body.dataset.cap = c }
  if (new URLSearchParams(location.search).has('bare')) document.body.dataset.bare = ''   // v50: просто подборка — без подложки виджета и заголовка
  if (new URLSearchParams(location.search).has('embed')) document.body.dataset.embed = ''   // v49: баннер внутри главной — без подписи «Откуда» и полей страницы
  let V = document.body.dataset.v
  // v38–v40 (дирижёр 14.12: «анимация раскрытия плохая»): data-anim — win · окно открывает одну широкую картинку, без растяжения; fade · без раскрытия, ряд проявляется; slot · большая карточка стоит на месте, меняется содержимое
  const ANIM = document.body.dataset.anim
  // v36–v37 (Claude-D, дирижёр 14.12): на месте серых сцен и афиш — генерации Codex. Файлы: _img/<сцена>/<N>.jpg (16 : 9) и _img/<сцена>/<N>-poster.jpg (2 : 3).
  // Нет файла — под ним остаётся серый вайрфрейм. N — стиль генерации (панель «Генерация»); 0 — без картинок.
  const GEN = [{ v: '5', label: 'Иллюстрация · по центру' }, { v: '1', label: 'Фото' }, { v: '2', label: 'Иллюстрация' }, { v: '3', label: 'Графика' }, { v: '4', label: '3D' }, { v: '0', label: 'Вайрфрейм' }]
  let gen = document.body.dataset.gen ?? '0'
  // v45 (дирижёр 14.12: «текст не всегда читабелен»): подложка текста — переключатель в панели
  const READ = [{ v: 'shadowwhite', label: 'Тень + белый заголовок' }, { v: 'blurwhite', label: 'Размытие + белый заголовок' }, { v: 'blur', label: 'Размытие снизу' }, { v: 'below', label: 'Текст под картинкой' }, { v: 'glass', label: 'Стеклянная плашка' }, { v: 'shadow', label: 'Тень у текста' }]
  const wideUrl = (m) => `_img/${SLUG[m.why]}/${gen}.jpg`
  // v44: набор 5 (Codex, композиция по центру) — пока файла нет, под ним видна иллюстрация 2
  const wideBg = (m) => gen === '5' ? `url('${wideUrl(m)}'), url('_img/${SLUG[m.why]}/2.jpg')` : `url('${wideUrl(m)}')`
  const SLUG = { 'Решающая карта': 'duel', 'Финал': 'final', 'Андердог': 'underdog', 'Фаворит': 'favorite', 'Против бывших': 'ex-team', 'Игрок в фокусе': 'player' }
  const genImg = (m, poster) => gen === '0' ? '' : `<div class="gen-img" style="background-image:url('_img/${SLUG[m.why]}/${gen}${poster ? '-poster' : ''}.jpg')"></div>`
  const SRC_ALL = {
    kp: ['Кинопоиск', 'ряд афиш, карточка в фокусе шире остальных, ряд едет к ней'],
    nf: ['Netflix, главная 2025', 'рамка фокуса стоит слева, ряд едет под неё, вертикальная афиша раскрывается в широкую'],
    okko: ['Okko, megogo', 'карусель: в центре крупно, соседи по краям'],
    prime: ['Prime Video, «Супер-карусель»', 'большие вертикальные афиши одного размера, наведение раскрывает подробности'],
    dazn2: ['DAZN', 'одно событие на весь баннер: игроки по краям смотрят в центр, по центру матч; снизу следующие — клик делает главным'],
    kp7: ['Кинопоиск, ряд афиш', 'как v19, всё по центру: текст и сцена на карточке, подписи на афишах'],
    xhero: ['Кинопоиск HD / Okko, главная', 'баннер на фоне — сцена матча во всю ширину, слева текст; под ним справа ряд афиш 2 : 3 — выбранная подсвечена, фон и текст меняются наплывом'],
    xback: ['Okko / Apple TV', 'ряд афиш 2 : 3 стоит; афиша в фокусе растёт (2 : 3), а фон всего блока наплывом становится сценой её матча; текст сверху слева'],
    xfan: ['Колода афиш', 'афиши 2 : 3 веером справа: в центре крупная, по бокам повёрнуты и меньше; листается — веер поворачивается; текст слева'],
    xflip: ['Переворот афиши', 'пять афиш 2 : 3 влезают; в фокусе афиша чуть растёт (2 : 3) и переворачивается — на обороте повод, команды и дата'],
    rw2: ['Формат с созвона: «1/2 — два прямоугольных, листаются»', 'два горизонтальных баннера на половину ширины каждый; ряд листается на один'],
    rw3: ['Формат с созвона: «три прямоугольных с листанием»', 'три горизонтальных баннера на треть ширины; ряд листается на один'],
    rwmix: ['Формат с созвона: прямоугольный + вертикальные', 'слева большой горизонтальный, справа две вертикальные афиши; следующая афиша раскрывается в большой'],
    r5grow: ['Кинопоиск, скрин дирижёра', 'пять афиш влезают целиком; центральная растёт крупно, пропорции те же; ряд едет на одну'],
    r5wide: ['Кинопоиск, скрин дирижёра', 'пять влезают целиком; центральная раскрывается в широкую и выше остальных'],
    r5flow: ['Кинопоиск, скрин дирижёра', 'пять влезают целиком; размер падает от центра к краям, крайние приглушены — глубина'],
    r5down: ['Кинопоиск, скрин дирижёра', 'пять одинаковых афиш влезают целиком; центральная раскрывается вниз — под картинкой выезжает плашка с текстом'],
    kp9: ['Кинопоиск, ряд афиш', 'как v19, карточки обычного размера: в фокусе афиша растёт, сохраняя пропорции (148 × 220 → 210 × 312), не расширяется'],
    kp8: ['Кинопоиск, ряд афиш', 'как v19, карточки меньше — обычного размера: афиша 148 × 220, раскрытая 390'],
    kp6: ['Кинопоиск, ряд афиш', 'как v18; повод фиолетовым, без LIVE; на широкой картинке — сцена по поводу матча: двое друг против друга, андердог против фаворита, команда, игрок против бывшей команды, игрок в фокусе'],
    kp5: ['Кинопоиск, ряд афиш', 'как v17; команды — нашим тегом команды (квадратная картинка, без подложки), отступы как в v16'],
    kp4: ['Кинопоиск, ряд афиш', 'как v16; вся карточка — кнопка; на ней только повод рыжим, матч крупно тегами команд и дата'],
    kp3: ['Кинопоиск, ряд афиш', 'карточка в фокусе раскрывается в широкую и стоит в центре; ряд едет к ней, прошлая сжимается в афишу, картинка меняется на широкую, потом проявляется текст'],
    kp2: ['Кинопоиск, «Снято специально»', 'карточка в фокусе растёт на месте и остаётся вертикальной, соседи не двигаются; название на месте, фон плавно меняется на кадр, снизу проявляются подробности'],
    nf2: ['Netflix, главная 2025', 'рамка фокуса стоит слева; ряд едет, прошлая карточка сжимается, новая раскрывается в широкую и меняет картинку, потом проявляется текст'],
    dazn: ['DAZN', 'одно событие на весь баннер: два человека по краям, по центру матч; снизу следующие'],
    kick: ['kick.com', 'трансляция в центре, рядом описание; соседние трансляции за ней'],
    one: ['ONE Championship', 'событие и отсчёт до начала; картинка справа'],
    fnatic: ['Fnatic', 'анонс одного матча на весь баннер: команды, логотипы, отсчёт, кнопка; под ним — следующие матчи'],
    s365: ['365Scores, «Featured Match»', 'карточка матча: лига, отсчёт, команды на своих цветах, дата · время; ссылки в страницу матча'],
    city: ['Man City', 'большой анонс слева, справа — карточка «Следующий матч» с кнопками'],
    start: ['START', 'большое промо сверху, ряд обложек под ним — выбранная ведёт промо'],
  }
  let SRC = SRC_ALL[V]
  let hover = false
  let mode = new URLSearchParams(location.search).get('m') || 'why', cur = 0, timer = null
  const DUR = 6000

  // ── текст карточки: L — крупная (герой), M — средняя (карточка в фокусе), S — афиша
  const kick = (m) => `<div class="kick">${m.live ? '<span class="live">LIVE</span>' : ''}<span class="why">${m.why}</span></div>`
  const status = (m) => m.live ? `${m.map} · ${m.clock}` : m.when
  const circ = (d) => `<span class="dot" style="width:${d}px;height:${d}px"></span>`
  function text(m, sz) {
    const big = sz === 'L' ? 'ttl' : sz === 'M' ? 'ttl-m' : 'ttl-s'
    const teams = sz === 'L' ? 'ttl-m' : 'ttl-s'
    const sub = sz === 'S' ? 'sub-s' : 'sub'
    const d = { L: 56, M: 40, S: 24 }[sz], dn = { L: 28, M: 24, S: 16 }[sz]
    const meta = `<div class="${sub}">${m.tour} · ${m.stage}</div>`
    if (mode === 'why') return `${kick(m)}<div class="${big}">${m.hook}</div>${sz === 'S' ? '' : `<div class="${teams}">${m.a} — ${m.b}</div>`}${sz === 'S' ? '' : meta}<div class="${sz === 'S' ? 'sub-s' : 'when'}">${status(m)}</div>`
    if (mode === 'score') {
      const midc = m.live ? `<span class="${sz === 'S' ? 'score-s' : 'score'}">${m.score[0]} : ${m.score[1]}</span>` : `<span class="${sz === 'S' ? 'when' : 'score-s'}">${m.time}</span>`
      const nm = sz === 'S' ? 'ttl-s' : 'n'
      return `${kick(m)}<div class="vs">${circ(dn)}<span class="${nm}">${m.sa}</span>${midc}<span class="${nm}">${m.sb}</span>${circ(dn)}</div>${sz === 'S' ? `<div class="sub-s">${m.live ? status(m) : m.when.split(' · ')[0]}</div>` : meta + `<div class="when">${m.live ? status(m) : m.when}</div>`}`
    }
    if (mode === 'logos') {
      const one = (n) => `<span class="c">${circ(d)}<span class="${sz === 'S' ? 'sub-s' : 'n'}">${n}</span></span>`
      return `${kick(m)}<div class="logos">${one(m.sa)}<span class="mid">${m.live ? m.score.join(' : ') : 'vs'}</span>${one(m.sb)}</div>${sz === 'S' ? '' : meta}<div class="${sz === 'S' ? 'sub-s' : 'when'}">${status(m)}</div>`
    }
    // time
    return `${kick(m)}<div class="${big}">${m.inn}</div>${sz === 'S' ? `<div class="sub-s">${m.sa} — ${m.sb}</div>` : `<div class="${teams}">${m.a} — ${m.b}</div>${meta}`}`
  }
  const CHEV = (d) => `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="${d < 0 ? 'M14.5 6l-6 6 6 6' : 'M9.5 6l6 6-6 6'}"/></svg>`
  // игрок: голова кругом и тело, лицо и взгляд — в сторону центра (dir 1 — вправо, -1 — влево)
  const PERSON = (dir, tone = 'var(--w-zinc-500)') => `<svg viewBox="0 0 200 260" preserveAspectRatio="xMidYMax meet" style="position:absolute;left:0;right:0;bottom:0;width:100%;height:92%"><g transform="${dir < 0 ? 'translate(200,0) scale(-1,1)' : ''}"><path d="M14 260 C14 168 56 132 100 132 C144 132 186 168 186 260 Z" style="fill:${tone}"/><circle cx="104" cy="72" r="44" style="fill:${tone}"/><path d="M146 70 Q154 78 146 84 Z" style="fill:${tone}"/><circle cx="132" cy="64" r="4.5" style="fill:var(--w-muted)"/></g></svg>`
  const cta = (m) => `<button class="cta">${m.live ? 'Смотреть матч' : 'К матчу'}</button>`
  const pic = (cls, style, inner = '') => `<div class="pic ${cls}" style="${style}">${inner}</div>`

  const head = (title = 'Главные матчи', nav = true) => `<div class="hd"><h2>${title}</h2>${nav ? `<div class="nav"><button class="btn-r" data-go="-1">${CHEV(-1)}</button><button class="btn-r" data-go="1">${CHEV(1)}</button></div>` : ''}</div>`
  const bars = (n = M.length) => `<div class="bars" style="--dur:${DUR / 1000}s">${Array.from({ length: n }, (_, i) => `<i class="${i === cur ? 'on' : ''}" data-i="${i}"></i>`).join('')}</div>`

  // ── шаблоны вариантов
  const T = {
    // DAZN v13: игроки фигурами — голова и тело, смотрят в центр; смена — игроки въезжают с краёв
    dazn2() {
      const m = M[cur]
      const side = (dir, name, team) => `<div class="pic" style="position:absolute;${dir > 0 ? 'left' : 'right'}:0;top:0;width:340px;height:380px;border-radius:0">
        <div class="${dir > 0 ? 'in-l' : 'in-r'}" style="position:absolute;inset:0">${PERSON(dir)}</div>
        <div class="sub-s" style="position:absolute;${dir > 0 ? 'left' : 'right'}:var(--space-16);top:var(--space-16)">${name} · ${team}</div></div>`
      return `<div style="position:relative;height:380px;margin:calc(-1 * var(--pad-block)) calc(-1 * var(--pad-block)) 0">
        ${side(1, m.pa, m.sa)}${side(-1, m.pb, m.sb)}
        <div class="tx fade" style="position:absolute;left:340px;right:340px;top:0;bottom:0;align-items:center;justify-content:center;text-align:center">${text(m, 'L')}${cta(m).replace('class="cta"', 'class="cta" style="align-self:center"')}</div></div>
        <div style="display:flex;gap:var(--space-12);margin-top:var(--space-12)">${M.filter((_, i) => i !== cur).slice(0, 4).map((x) => {
          const i = M.indexOf(x)
          return `<div class="pic" data-i="${i}" style="flex:1;height:96px;cursor:pointer"><div class="tx" style="position:absolute;left:var(--space-12);right:var(--space-12);top:var(--space-12)">${text(x, 'S')}</div></div>`
        }).join('')}</div>`
    },
    // Netflix v14 — своя отрисовка ниже (живые узлы, без перерисовки, чтобы анимация шла)
    nf2() { return '' },
    kp2() { return '' },
    kp3() { return '' },
    kp4() { return '' },
    kp5() { return '' },
    kp6() { return '' },
    kp7() { return '' },
    kp8() { return '' },
    kp9() { return '' },
    xhero() { return '' }, xback() { return '' }, xfan() { return '' }, xflip() { return '' },
    rw2() { return '' }, rw3() { return '' }, rwmix() { return '' },
    r5grow() { return '' }, r5wide() { return '' }, r5flow() { return '' }, r5down() { return '' },
    // Кинопоиск: ряд, карточка в фокусе широкая, ряд едет так, чтобы она стояла в центре
    kp() {
      const H = 320, W = 213, WF = 520, G = 12, VIEW = 1036 - 24
      let x = 0; const xs = M.map((_, i) => { const at = x; x += (i === cur ? WF : W) + G; return at })
      const shift = Math.min(0, Math.max(-(x - G - VIEW), VIEW / 2 - (xs[cur] + WF / 2)))
      return `${head()}<div style="height:${H}px;position:relative"><div class="anim" style="display:flex;gap:var(--space-12);transform:translateX(${shift}px)">${M.map((m, i) => {
        const on = i === cur
        return `<div class="pic anim ${on ? 'on' : ''}" data-i="${i}" style="flex:none;width:${on ? WF : W}px;height:${H}px;cursor:pointer"><div class="shade"></div><div class="tx ${on ? 'fade' : ''}" style="position:absolute;left:var(--space-16);right:var(--space-16);bottom:var(--space-16)">${text(m, on ? 'M' : 'S')}</div></div>`
      }).join('')}</div></div><div style="margin-top:var(--space-12)">${bars()}</div>`
    },
    // Netflix: рамка фокуса слева, ряд уезжает влево, новая афиша раскрывается в широкую
    nf() {
      const H = 300, W = 200, WF = 534, G = 12
      const shift = -cur * (W + G)
      return `${head()}<div style="height:${H}px;position:relative;overflow:hidden"><div class="anim" style="display:flex;gap:var(--space-12);transform:translateX(${shift}px)">${M.concat(M).map((m, j) => {
        const i = j % M.length, on = j === cur
        return `<div class="pic anim ${on ? 'on' : ''}" data-i="${i}" style="flex:none;width:${on ? WF : W}px;height:${H}px;cursor:pointer">${on ? '<div class="shade-l"></div>' : '<div class="shade"></div>'}<div class="tx ${on ? 'fade' : ''}" style="position:absolute;left:var(--space-20);right:var(--space-20);bottom:var(--space-20)">${text(m, on ? 'M' : 'S')}${on ? cta(m) : ''}</div></div>`
      }).join('')}</div></div><div style="margin-top:var(--space-12)">${bars()}</div>`
    },
    // Okko / megogo: центр крупно, соседи по краям
    okko() {
      const H = 360, W = 760, G = 16, VIEW = 1036 - 24
      const n = M.length, idx = [cur - 1, cur, cur + 1].map((i) => (i + n) % n)
      const left = (VIEW - W) / 2
      return `<div style="height:${H}px;position:relative">${idx.map((i, k) => {
        const m = M[i], on = k === 1, x = left + (k - 1) * (W + G)
        return `<div class="pic anim ${on ? 'on' : ''}" data-i="${i}" style="position:absolute;top:0;left:${x}px;width:${W}px;height:${H}px;opacity:${on ? 1 : 0.4};cursor:pointer"><div class="shade-l"></div>${on ? `<div class="tx fade" style="position:absolute;left:var(--space-32);bottom:var(--space-32);width:440px">${text(m, 'L')}${cta(m)}</div>` : ''}</div>`
      }).join('')}<button class="btn-r" data-go="-1" style="position:absolute;left:${left - 14}px;top:${H / 2 - 14}px">${CHEV(-1)}</button><button class="btn-r" data-go="1" style="position:absolute;left:${left + W - 14}px;top:${H / 2 - 14}px">${CHEV(1)}</button></div><div style="margin-top:var(--space-12)">${bars()}</div>`
    },
    // Prime Video: большие вертикальные афиши, все видны; наведение — подробности
    prime() {
      const H = 380, W = (1036 - 24 - 3 * 12) / 4
      return `${head()}<div style="display:flex;gap:var(--space-12)">${M.slice(0, 4).map((m, i) =>
        `<div class="pic pr" data-i="${i}" style="flex:none;width:${W}px;height:${H}px"><div class="shade"></div><div class="tx" style="position:absolute;left:var(--space-14);right:var(--space-14);bottom:var(--space-14)">${text(m, 'S')}<div class="more sub-s">${m.tour} · ${m.stage}</div>${cta(m)}</div></div>`).join('')}</div>
        <style>.pr .more,.pr .cta{display:none}.pr:hover{background:var(--w-hover)}.pr:hover .more,.pr:hover .cta{display:block}</style>`
    },
    // DAZN: одно событие на весь баннер, люди по краям; снизу следующие матчи
    dazn() {
      const m = M[cur]
      return `<div style="position:relative;height:380px;margin:calc(-1 * var(--pad-block)) calc(-1 * var(--pad-block)) 0">
        ${pic('', 'position:absolute;left:0;top:0;width:340px;height:380px;border-radius:0', '<div class="x">Игрок A</div>')}
        ${pic('', 'position:absolute;right:0;top:0;width:340px;height:380px;border-radius:0', '<div class="x">Игрок B</div>')}
        <div class="tx fade" style="position:absolute;left:340px;right:340px;top:0;bottom:0;align-items:center;justify-content:center;text-align:center">${text(m, 'L')}${cta(m).replace('class="cta"', 'class="cta" style="align-self:center"')}</div></div>
        <div style="display:flex;gap:var(--space-12);margin-top:var(--space-12)">${M.filter((_, i) => i !== cur).slice(0, 4).map((x) => {
          const i = M.indexOf(x)
          return `<div class="pic" data-i="${i}" style="flex:1;height:96px;cursor:pointer"><div class="tx" style="position:absolute;left:var(--space-12);right:var(--space-12);top:var(--space-12)">${text(x, 'S')}</div></div>`
        }).join('')}</div>`
    },
    // kick: трансляция в центре, описание рядом, соседи за ней
    kick() {
      const m = M[cur], n = M.length, prev = M[(cur - 1 + n) % n], next = M[(cur + 1) % n]
      return `<div style="position:relative;height:340px">
        ${pic('', 'position:absolute;left:0;top:40px;width:420px;height:236px;opacity:.35')}
        ${pic('', 'position:absolute;right:0;top:40px;width:420px;height:236px;opacity:.35')}
        <div class="anim" style="position:absolute;left:96px;top:0;width:820px;height:316px;display:flex;background:var(--c-surface-2);border-radius:var(--radius-card);overflow:hidden">
          ${pic('on', 'flex:none;width:480px;height:316px;border-radius:0', `${m.live ? '<span class="live" style="position:absolute;left:var(--space-12);top:var(--space-12)">LIVE</span>' : ''}<div class="x">Трансляция</div>`)}
          <div class="tx fade" style="flex:1;padding:var(--space-20);justify-content:flex-end">${text(m, 'M')}${cta(m)}</div>
        </div>
        <button class="btn-r" data-go="-1" style="position:absolute;left:82px;top:144px">${CHEV(-1)}</button><button class="btn-r" data-go="1" style="position:absolute;left:902px;top:144px">${CHEV(1)}</button>
        <div style="position:absolute;left:0;right:0;bottom:0">${bars()}</div></div>`
    },
    // ONE: событие и отсчёт; картинка справа
    one() {
      const m = M[cur]
      const cd = m.cd ? `<div class="cd">${[['дн', m.cd[0]], ['ч', m.cd[1]], ['мин', m.cd[2]]].map(([l, d]) => `<span class="u"><span class="d">${d}</span><span class="l">${l}</span></span>`).join('<span class="d" style="color:var(--c-text-3)">:</span>')}</div>` : ''
      return `${head()}<div style="display:flex;gap:var(--space-12);height:340px">
        <div class="tx fade" style="flex:none;width:420px;justify-content:center;padding:var(--space-12) var(--space-12) var(--space-12) var(--space-8)">${text(m, 'L')}${cd ? `<div style="margin-top:var(--space-16)">${cd}</div>` : ''}${cta(m)}</div>
        ${pic('on', 'flex:1;height:340px', '<div class="x">Картинка матча</div>')}</div>`
    },
    // Fnatic: анонс одного матча на весь баннер; снизу следующие
    fnatic() {
      const m = M[cur]
      const cd = m.cd ? `<div class="cd" style="justify-content:center">${[['дн', m.cd[0]], ['ч', m.cd[1]], ['мин', m.cd[2]], ['сек', '12']].map(([l, d]) => `<span class="u"><span class="d">${d}</span><span class="l">${l}</span></span>`).join('')}</div>` : ''
      const big = { why: m.hook, score: `${m.sa} ${m.live ? m.score.join(' : ') : 'vs'} ${m.sb}`, logos: '', time: m.inn }[mode]
      return `<div style="position:relative;height:400px;margin:calc(-1 * var(--pad-block)) calc(-1 * var(--pad-block)) 0">${pic('on', 'position:absolute;inset:0;border-radius:0', '<div class="shade"></div>')}
        <div class="tx fade" style="position:absolute;inset:0;align-items:center;justify-content:center;text-align:center;gap:var(--space-12)">
          <div class="kick" style="justify-content:center">${m.live ? '<span class="live">LIVE</span>' : ''}<span class="why">${m.why}</span><span>· ${m.tour}</span></div>
          ${big ? `<div class="ttl">${big}</div>` : ''}
          <div class="logos"><span class="c">${circ(mode === 'logos' ? 88 : 64)}<span class="n">${m.sa}</span></span><span class="${m.live ? 'score' : 'mid'}">${m.live ? m.score.join(' : ') : 'vs'}</span><span class="c">${circ(mode === 'logos' ? 88 : 64)}<span class="n">${m.sb}</span></span></div>
          ${cd}<div class="sub">${m.stage} · ${status(m)}</div>${cta(m).replace('class="cta"', 'class="cta" style="align-self:center"')}</div></div>
        <div style="display:flex;gap:var(--space-12);margin-top:var(--space-12)">${M.filter((_, i) => i !== cur).slice(0, 3).map((x) => `<div class="pic" data-i="${M.indexOf(x)}" style="flex:1;height:132px;cursor:pointer;padding:var(--space-12);display:flex;flex-direction:column;gap:var(--space-6)">
          <div class="sub-s">${x.tour} · ${x.stage.split(' · ')[1]}</div><div class="sub-s">${x.when}</div>
          <div class="vs">${circ(20)}<span class="ttl-s">${x.sa}</span></div><div class="vs">${circ(20)}<span class="ttl-s">${x.sb}</span></div></div>`).join('')}</div>`
    },
    // 365Scores: карточка «Матч дня» — лига, отсчёт, команды на своих цветах, дата; ссылки в матч
    s365() {
      const m = M[cur]
      const mid = m.live ? `<span class="score">${m.score.join(' : ')}</span>` : `<span class="score">${m.cd ? m.cd.slice(1).join(':') + ':12' : m.time}</span>`
      const big = mode === 'why' ? `<div class="ttl-m" style="text-align:center">${m.hook}</div>` : ''
      const band = (n, side) => `<div style="flex:1;height:56px;display:flex;align-items:center;justify-content:${side};gap:var(--space-12);padding:0 var(--space-16);background:var(--w-white-${side === 'flex-start' ? '10' : '6'});border-radius:var(--radius-card)">${side === 'flex-start' ? circ(mode === 'logos' ? 56 : 40) + `<span class="n" style="font:var(--type-title-3)">${n}</span>` : `<span class="n" style="font:var(--type-title-3)">${n}</span>` + circ(mode === 'logos' ? 56 : 40)}</div>`
      return `${head('Матч дня')}<div class="tx fade" style="align-items:stretch;gap:var(--space-12)">
        <div class="kick" style="justify-content:center">${m.live ? '<span class="live">LIVE</span>' : ''}<span class="why">${m.why}</span><span>· ${m.tour}</span></div>
        ${big}<div style="display:flex;justify-content:center">${mode === 'time' && !m.live ? `<span class="score">${m.inn}</span>` : mid}</div>
        <div style="display:flex;align-items:center;gap:var(--space-12)">${band(m.a, 'flex-start')}<span class="mid">VS</span>${band(m.b, 'flex-end')}</div>
        <div class="sub" style="text-align:center">${m.stage} · ${status(m)}</div>
        <div style="display:flex;justify-content:space-around;border-top:1px solid var(--c-border);padding-top:var(--space-12)">${['Страница матча', 'Составы', 'Статистика', 'Сетка'].map((t) => `<span style="display:flex;flex-direction:column;align-items:center;gap:var(--space-4)"><span class="pic" style="width:20px;height:20px;border-radius:var(--radius-4)"></span><span class="sub-s">${t}</span></span>`).join('')}</div>
      </div><div style="margin-top:var(--space-12)">${bars()}</div>`
    },
    // Man City: большой анонс слева, карточка «Следующий матч» справа
    city() {
      const m = M[cur], n = M[(cur + 1) % M.length]
      return `<div style="display:flex;gap:var(--space-12);height:360px">
        <div class="pic on" style="flex:1;height:360px"><div class="shade-l"></div><div class="tx fade" style="position:absolute;left:var(--space-32);bottom:var(--space-32);right:var(--space-32)">${text(m, 'L')}${cta(m)}</div></div>
        <div style="flex:none;width:300px;display:flex;flex-direction:column;gap:var(--space-12)">
          <div style="background:var(--c-surface-2);border-radius:var(--radius-card);padding:var(--pad-card);display:flex;flex-direction:column;gap:var(--space-12);flex:1">
            <div style="display:flex;justify-content:space-between"><span class="sub-s">Следующий матч</span><span class="sub-s">Все матчи ›</span></div>
            <div style="text-align:center" class="tx"><div class="ttl-s">${n.when}</div><div class="sub-s">${n.tour}</div></div>
            <div style="display:flex;align-items:center;justify-content:space-around"><span class="logos"><span class="c">${circ(48)}<span class="sub-s">${n.sa}</span></span></span><span class="when" style="padding:var(--space-4) var(--space-8);background:var(--w-white-6);border-radius:var(--radius-4)">${n.time || 'LIVE'}</span><span class="logos"><span class="c">${circ(48)}<span class="sub-s">${n.sb}</span></span></span></div>
            <div style="display:flex;gap:var(--space-8);margin-top:auto"><button class="cta" style="flex:1;margin:0;background:var(--w-white-10);color:var(--c-text)">Превью</button><button class="cta" style="flex:1;margin:0">К матчу</button></div>
          </div>
          <div style="background:var(--c-surface-2);border-radius:var(--radius-card);padding:var(--pad-card);display:flex;flex-direction:column;gap:var(--space-8)"><span class="sub-s">Прошлый матч</span><div class="vs">${circ(20)}<span class="ttl-s">Spirit</span><span class="score-s">2 : 1</span><span class="ttl-s">Falcons</span>${circ(20)}</div></div>
        </div></div><div style="margin-top:var(--space-12)">${bars()}</div>`
    },
    // START: промо сверху, ряд обложек под ним
    start() {
      const m = M[cur]
      return `<div style="position:relative;height:300px;margin:calc(-1 * var(--pad-block)) calc(-1 * var(--pad-block)) 0">${pic('on', 'position:absolute;inset:0;border-radius:0', '<div class="shade-l"></div>')}
        <div class="tx fade" style="position:absolute;left:var(--space-32);bottom:var(--space-24);width:480px">${text(m, 'L')}${cta(m)}</div></div>
        <div style="display:flex;gap:var(--space-12);margin-top:var(--space-12)">${M.map((x, i) => `<div class="pic ${i === cur ? 'on' : ''}" data-i="${i}" style="flex:1;height:112px;cursor:pointer;outline:${i === cur ? '2px solid var(--c-text)' : '0'};outline-offset:-2px"><div class="shade"></div><div class="tx" style="position:absolute;left:var(--space-10);right:var(--space-10);bottom:var(--space-10)">${text(x, 'S').replace(/<div class="kick">[\s\S]*?<\/div>/, '')}</div></div>`).join('')}</div>`
    },
  }



  // ── Кинопоиск v15: узлы живут; карточка в фокусе растёт на месте (scale), фон — наплывом в кадр, название стоит
  function kp2Mount() {
    const N = 5, blk = root.querySelector('.blk')
    const L = M.slice(0, N)
    blk.innerHTML = `${head()}<div class="kp-row">${L.map((m, j) => `<div class="kp-card" data-j="${j}" style="transform-origin:${j === 0 ? 'left' : j === N - 1 ? 'right' : 'center'} center">
        <div class="kp-art kp-poster">${PERSON(1, 'var(--w-hover)').replace('width:100%;height:92%', 'width:100%;height:58%')}</div>
        <div class="kp-art kp-still"><div style="position:absolute;left:-14%;bottom:0;width:70%;height:100%">${PERSON(1, 'var(--w-zinc-500)').replace('height:92%', 'height:60%')}</div><div style="position:absolute;right:-14%;bottom:0;width:70%;height:100%">${PERSON(-1, 'var(--w-zinc-500)').replace('height:92%', 'height:60%')}</div></div>
        <div class="shade"></div>
        <div class="kp-logo ttl-s">${{ why: m.hook, score: `${m.sa} ${m.live ? m.score.join(' : ') : '—'} ${m.sb}`, logos: `${m.sa} — ${m.sb}`, time: m.inn }[mode]}</div>
        <div class="tx kp-base">${mode === 'logos' ? `<div class="vs" style="justify-content:center">${circ(28)}<span class="mid">vs</span>${circ(28)}</div>` : ''}<div class="sub-s" style="text-align:center">${m.sa} — ${m.sb}</div></div>
        <div class="tx kp-more">${kick(m)}<div class="sub-s">${m.tour}</div><div class="when">${status(m)}</div>${cta(m)}</div></div>`).join('')}</div><div style="margin-top:var(--space-12)" class="kp-bars"></div>`
    const cards = [...blk.querySelectorAll('.kp-card')], barsEl = blk.querySelector('.kp-bars')
    let at = cur % N
    const apply = () => { cards.forEach((c, j) => c.classList.toggle('on', j === at)); cur = at; barsEl.innerHTML = bars(N) }
    kpGo = (k) => { at = ((k % N) + N) % N; apply(); tick() }
    kpAt = () => at
    apply()
  }
  let kpGo = null, kpAt = null



  // ── v30–v33: новые раскрытия; афиши строго 2 : 3 (дирижёр 09.12)
  const poster = (m) => `<div class="nf-art nf-v">${PERSON(1, 'var(--w-hover)').replace('width:100%;height:92%', 'width:100%;height:58%')}${genImg(m, true)}</div>`
  const sceneV = (m) => `<div style="position:absolute;top:0;bottom:0;left:-62%;width:162%">${sceneArt(m).replace(/<span class="scene-cap">.*<\/span>/, '')}</div>`
  const sceneW = (m, sc = 1, origin = 'right bottom') => `<div style="position:absolute;inset:0;transform:scale(${sc});transform-origin:${origin}">${sceneArt(m).replace(/<span class="scene-cap">.*<\/span>/, '')}</div>`
  const capS = (m) => `<div class="ttl-s why">${m.hook}</div><div class="sub-s">${m.live ? `Идёт · ${m.map} · ${m.clock}` : m.when}</div>`
  function xMount() {
    const N = M.length, blk = root.querySelector('.blk')
    let at = cur, apply
    if (V === 'xhero') {
      blk.innerHTML = `<div class="xh">${M.map((m, j) => `<div class="xh-bg" data-k="${j}">${sceneW(m, .72)}<div class="shade-l"></div><div class="shade"></div></div>`).join('')}
        ${M.map((m, j) => `<div class="tx xh-tx" data-k="${j}">${textV19(m, 'L')}</div>`).join('')}
        <div class="xh-row">${M.map((m, j) => `<div class="nf-card xh-p" data-j="${j}">${poster(m)}<div class="shade"></div></div>`).join('')}</div>
        <div class="nav xh-nav"><button class="btn-r" data-go="-1">${CHEV(-1)}</button><button class="btn-r" data-go="1">${CHEV(1)}</button></div></div><div style="margin-top:var(--space-12)" class="nf-bars"></div>`
      apply = () => blk.querySelectorAll('[data-k], .xh-p').forEach((e) => e.classList.toggle('on', +(e.dataset.k ?? e.dataset.j) === at))
    }
    if (V === 'xback') {
      blk.innerHTML = `<div class="xb">${M.map((m, j) => `<div class="xh-bg" data-k="${j}">${sceneW(m, .7, 'right top')}<div class="shade"></div><div class="shade-l"></div></div>`).join('')}
        ${M.map((m, j) => `<div class="tx xb-tx" data-k="${j}">${textV19(m, 'L')}</div>`).join('')}
        <div class="xb-row">${M.slice(0, 5).map((m, j) => `<div class="nf-card xb-p" data-j="${j}">${poster(m)}<div class="shade"></div><div class="tx nf-cap">${capS(m)}</div></div>`).join('')}</div>
        <div class="nav xh-nav"><button class="btn-r" data-go="-1">${CHEV(-1)}</button><button class="btn-r" data-go="1">${CHEV(1)}</button></div></div><div style="margin-top:var(--space-12)" class="nf-bars"></div>`
      apply = () => blk.querySelectorAll('[data-k], .xb-p').forEach((e) => e.classList.toggle('on', +(e.dataset.k ?? e.dataset.j) === at))
    }
    if (V === 'xfan') {
      const C = 712, SL = { 0: [240, 0, 0, 5, 1], 1: [196, 140, 7, 4, .85], 2: [160, 225, 13, 3, .55] } // ширина, сдвиг центра, поворот, слой, прозрачность
      blk.innerHTML = `${head()}<div class="xf">${M.map((m, j) => `<div class="tx xh-tx xf-tx" data-k="${j}">${textV19(m, 'L')}</div>`).join('')}
        ${M.map((m, j) => `<div class="nf-card xf-p" data-j="${j}">${poster(m)}<div class="nf-art nf-h">${sceneV(m)}<div class="shade"></div></div><div class="shade nf-sh"></div></div>`).join('')}</div><div style="margin-top:var(--space-12)" class="nf-bars"></div>`
      apply = () => {
        blk.querySelectorAll('[data-k]').forEach((e) => e.classList.toggle('on', +e.dataset.k === at))
        blk.querySelectorAll('.xf-p').forEach((c) => {
          let d = ((+c.dataset.j - at) % N + N) % N; if (d > N / 2) d -= N
          const a = Math.abs(d), sg = Math.sign(d) || 1, [w, off, r, z, o] = SL[Math.min(a, 2)]
          const hide = a > 2
          Object.assign(c.style, { width: w + 'px', height: w * 1.5 + 'px', left: C + sg * (hide ? 330 : off) - w / 2 + 'px', top: 380 - w * 1.5 + 'px', transform: `rotate(${sg * (hide ? 18 : r)}deg)`, zIndex: z, opacity: hide ? 0 : o })
          c.classList.toggle('on', d === 0)
        })
      }
    }
    if (V === 'xflip') {
      blk.innerHTML = `${head()}<div class="xl">${M.slice(0, 5).map((m, j) => `<div class="xl-p" data-j="${j}"><div class="xl-in">
          <div class="xl-f nf-card">${poster(m)}<div class="shade"></div><div class="tx nf-cap">${capS(m)}</div></div>
          <div class="xl-b"><div class="nf-art" style="opacity:.35">${sceneV(m)}</div><div class="shade"></div><div class="tx xl-tx">${textV19({ ...m, a: m.sa, b: m.sb }, 'S')}</div></div></div></div>`).join('')}</div><div style="margin-top:var(--space-12)" class="nf-bars"></div>`
      apply = () => blk.querySelectorAll('.xl-p').forEach((e) => e.classList.toggle('on', +e.dataset.j === at))
    }
    const K = V === 'xback' || V === 'xflip' ? 5 : N
    const barsEl = blk.querySelector('.nf-bars')
    nfGo = (k) => { at = ((k % K) + K) % K; apply(); cur = at; barsEl.innerHTML = bars(K); tick() }
    nfAt = () => at
    at = at % K; blk.classList.add('nf-still'); apply(); barsEl.innerHTML = bars(K); void blk.offsetWidth; blk.classList.remove('nf-still')
  }
  // ── v27–v29: форматы с созвона (Никита 09.12: «1/2 — два прямоугольных, листаются; три прямоугольных; вертикальные»)
  const RW = { // места видимых слотов слева направо [x, y, w, h]; on — в каких слотах крупный текст и сцена
    rw2: { VH: 282, s: [[0, 0, 500, 282], [512, 0, 500, 282]], on: [0, 1] },
    rw3: { VH: 220, s: [[0, 0, 329, 220], [341, 0, 330, 220], [683, 0, 329, 220]], on: [0, 1, 2] },
    rwmix: { VH: 338, s: [[0, 0, 600, 338], [612, 0, 194, 338], [818, 0, 194, 338]], on: [0] },
  }
  function rwMount() {
    const cfg = RW[V], N = M.length, K = cfg.s.length, blk = root.querySelector('.blk')
    let at = cur
    blk.innerHTML = `${head()}<div class="r5-view" style="height:${cfg.VH}px">${M.map((m, j) => `<div class="nf-card r5-card rw-card" data-j="${j}">
        <div class="r5-pic"><div class="nf-art nf-v">${PERSON(1, 'var(--w-hover)').replace('width:100%;height:92%', 'width:100%;height:58%')}</div>
        <div class="nf-art nf-h"><div style="position:absolute;inset:0;transform:scale(.86);transform-origin:right bottom">${sceneArt(m).replace(/<span class="scene-cap">.*<\/span>/, '')}</div><div class="shade-l"></div><div class="shade"></div></div>
        <div class="shade nf-sh"></div></div>
        <div class="tx nf-cap"><div class="ttl-s why">${m.hook}</div><div class="sub-s">${m.live ? `Идёт · ${m.map} · ${m.clock}` : m.when}</div></div>
        <div class="tx nf-big">${textV19(V === 'rw3' ? { ...m, a: m.sa, b: m.sb } : m, 'L')}</div></div>`).join('')}</div><div style="margin-top:var(--space-12)" class="nf-bars"></div>`
    const cards = [...blk.querySelectorAll('.rw-card')], barsEl = blk.querySelector('.nf-bars')
    const prev = new Map()
    const apply = () => {
      cards.forEach((c, j) => {
        const d = ((j - at) % N + N) % N, was = prev.get(j)
        const far = was !== undefined && was === N - 1 && d === N - 2 // ушла влево — тихо перенести за правый край
        if (far) c.classList.add('r5-jump')
        const last = cfg.s[K - 1], first = cfg.s[0]
        const [x, y, w, h] = d < K ? cfg.s[d] : d === N - 1 ? [-first[2] - 12, first[1], first[2], first[3]] : [1024 + (d - K) * (last[2] + 12), last[1], last[2], last[3]]
        Object.assign(c.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' })
        c.classList.toggle('on', d < K && cfg.on.includes(d))
        if (far) { void c.offsetWidth; c.classList.remove('r5-jump') }
        prev.set(j, d)
      })
      cur = at; barsEl.innerHTML = bars()
    }
    nfGo = (k) => { at = ((k % N) + N) % N; apply(); tick() }
    nfAt = () => at
    blk.classList.add('nf-still'); apply(); void blk.offsetWidth; blk.classList.remove('nf-still')
  }
  // ── v23–v26: пять афиш влезают целиком (скрин дирижёра с Кинопоиска), центральная в фокусе; узлы живут, меняются только места
  const R5 = { // места слотов −2…2: [x, y, w, h, прозрачность]; VH — высота ряда
    r5grow: { VH: 366, s: [[0, 48, 180, 270, 1], [192, 48, 180, 270, 1], [384, 0, 244, 366, 1], [640, 48, 180, 270, 1], [832, 48, 180, 270, 1]] },
    r5wide: { VH: 300, s: [[0, 38, 150, 225, 1], [162, 38, 150, 225, 1], [324, 0, 364, 300, 1], [700, 38, 150, 225, 1], [862, 38, 150, 225, 1]] },
    r5flow: { VH: 372, s: [[0, 66, 160, 240, .45], [173, 39, 196, 294, .7], [382, 0, 248, 372, 1], [643, 39, 196, 294, .7], [852, 66, 160, 240, .45]] },
    r5down: { VH: 400, s: [[0, 0, 192, 288, 1], [204, 0, 192, 288, 1], [408, 0, 196, 400, 1], [616, 0, 192, 288, 1], [820, 0, 192, 288, 1]] },
  }
  function r5Mount() {
    const cfg = R5[V], N = M.length, blk = root.querySelector('.blk')
    let at = cur
    blk.innerHTML = `${head()}<div class="r5-view" style="height:${cfg.VH}px">${M.map((m, j) => `<div class="nf-card r5-card" data-j="${j}">
        <div class="r5-pic"><div class="nf-art nf-v">${PERSON(1, 'var(--w-hover)').replace('width:100%;height:92%', 'width:100%;height:58%')}</div>
        <div class="nf-art nf-h">${V === 'r5wide' ? `<div style="position:absolute;inset:0;transform:scale(.8);transform-origin:right bottom">${sceneArt(m).replace(/<span class="scene-cap">.*<\/span>/, '')}</div><div class="shade-l"></div>` : `<div style="position:absolute;top:0;bottom:0;left:-62%;width:162%">${sceneArt(m).replace(/<span class="scene-cap">.*<\/span>/, '')}</div><div class="shade"></div>`}</div>
        <div class="shade nf-sh"></div></div>
        <div class="tx nf-cap"><div class="ttl-s why">${m.hook}</div><div class="sub-s">${m.live ? `Идёт · ${m.map} · ${m.clock}` : m.when}</div></div>
        <div class="tx nf-big">${textV19(m, V === 'r5wide' ? 'L' : 'S')}</div></div>`).join('')}</div><div style="margin-top:var(--space-12)" class="nf-bars"></div>`
    const cards = [...blk.querySelectorAll('.r5-card')], barsEl = blk.querySelector('.nf-bars')
    const prev = new Map()
    const slotOf = (j) => { let d = ((j - at) % N + N) % N; if (d > 2) d -= N; return d } // −3…2; −3 — за левым краем
    const apply = () => {
      cards.forEach((c, j) => {
        const d = slotOf(j), was = prev.get(j)
        const far = was !== undefined && Math.abs(d - was) > 1 // перескок с левого края на правый — без анимации
        c.classList.toggle('r5-jump', far); c.classList.toggle('on', d === 0)
        const [x, y, w, h, o] = d < -2 ? [-cfg.s[0][2] - 12, cfg.s[0][1], cfg.s[0][2], cfg.s[0][3], 0] : cfg.s[d + 2]
        if (far) { // встаёт за правым краем и въезжает на место
          const e = cfg.s[4]; Object.assign(c.style, { left: 1012 + 12 + 'px', top: e[1] + 'px', width: e[2] + 'px', height: e[3] + 'px', opacity: 0 })
          void c.offsetWidth; c.classList.remove('r5-jump')
        }
        Object.assign(c.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', opacity: o })
        prev.set(j, d)
      })
      cur = at; barsEl.innerHTML = bars()
    }
    nfGo = (k) => { at = ((k % N) + N) % N; apply(); tick() }
    nfAt = () => at
    blk.classList.add('nf-still'); apply(); void blk.offsetWidth; blk.classList.remove('nf-still')
  }
  // ── Netflix v14: узлы живут, меняются только стили — ширина, сдвиг ряда, картинка, текст по очереди

  // v17: повод рыжим · матч тегами команд · дата; вся карточка — кнопка
  const team = (n, sz) => `<span class="team-tag ${sz}">${circ(sz === 'L' ? 28 : 18)}<span>${n}</span></span>`

  // v19: сцена на широкой картинке — по поводу матча (начальник 09.12: фокус на игрока, противостояние, команду, андердог, фаворит, переход, встречу с бывшей командой)
  const fig = (left, w, h, dir, tone = 'var(--w-zinc-500)') => `<div style="position:absolute;left:${left}%;bottom:0;width:${w}%;height:${h}%">${PERSON(dir, tone).replace('height:92%', 'height:100%')}</div>`
  const SCENE = {
    'Решающая карта': ['Противостояние', () => fig(44, 30, 96, 1) + fig(70, 30, 96, -1)],
    'Финал': ['Противостояние', () => fig(44, 30, 96, 1) + fig(70, 30, 96, -1)],
    'Андердог': ['Андердог против фаворита', () => fig(48, 20, 64, 1) + fig(66, 36, 104, -1)],
    'Фаворит': ['Фаворит — команда', () => fig(52, 24, 76, 1) + fig(80, 24, 76, -1) + fig(64, 30, 100, -1, 'var(--w-zinc-300)')],
    'Против бывших': ['Против бывшей команды', () => fig(46, 28, 98, 1, 'var(--w-zinc-300)') + fig(70, 20, 70, -1) + fig(82, 20, 70, -1)],
    'Игрок в фокусе': ['Игрок в фокусе', () => fig(54, 42, 104, -1, 'var(--w-zinc-300)')],
  }
  const sceneArt = (m) => `${SCENE[m.why][1]()}${genImg(m)}<span class="scene-cap">${SCENE[m.why][0]}</span>`
  const textV19 = (m, sz) => `<div class="${sz === 'L' ? 'ttl-m' : 'ttl-s'} why">${m.hook}</div>
    <div class="etags ${sz}">${etag(sz === 'L' ? m.a : m.sa, sz)}<span class="mid">vs</span>${etag(sz === 'L' ? m.b : m.sb, sz)}</div>
    <div class="${sz === 'L' ? 'date-l' : 'sub-s'}">${m.live ? `Идёт · ${m.map} · ${m.clock}` : m.when}</div>`
  // v18: тег команды как EntityTag v3 — картинка квадратом (скругление 4), без подложки, имя шрифтом строки
  // v41–v43 (дирижёр 14.12: «если теги — то и логотипы команд»): лого из общей базы лаб; нет в базе — квадрат с тегом
  const LOGO = { 'Team Spirit': 'team-spirit', Spirit: 'team-spirit', 'Tundra Esports': 'tundra-esports', Tundra: 'tundra-esports', 'Team Falcons': 'team-falcons', Falcons: 'team-falcons', 'Nigma Galaxy': 'nigma-galaxy', Nigma: 'nigma-galaxy', 'Team Liquid': 'team-liquid', Liquid: 'team-liquid', 'BetBoom Team': 'betboom-team', BetBoom: 'betboom-team', PARIVISION: 'parivision' }
  const TAG = { 'Gaimin Gladiators': 'GG', GG: 'GG' }
  const etagPic = (n) => !('logos' in document.body.dataset) ? '<span class="etag-pic"></span>' : LOGO[n] ? `<span class="etag-pic etag-pic--logo"><img src="../_db/img/teams-fit/${LOGO[n]}.png" alt="" /></span>` : `<span class="etag-pic etag-pic--tag">${TAG[n] ?? n.slice(0, 2)}</span>`
  // v47 (дирижёр 14.12): тег команды — ссылка на её страницу; навёл на тег — подсветка, клик — на команду, а не по карточке
  // v48 (дирижёр 14.12: «реальные теги, без подчёркивания»): тег продукта EntityTag v3 (команда, размер S) — копия его CSS в _entity-tag.css; плашка при наведении, клик — на команду
  const etagDs = (n, sz) => LOGO[n]
    ? `<a class="entity-tag entity-tag--${sz === 'L' ? 'l' : 's'} entity-tag--team" href="../ui-pages/team-engine.html?team=${LOGO[n]}" target="_blank" rel="noopener" title="${n}"><span class="entity-tag__pic"><img src="../_db/img/teams-fit/${LOGO[n]}.png" alt="" /></span><span class="entity-tag__name">${n}</span></a>`
    : `<span class="entity-tag entity-tag--${sz === 'L' ? 'l' : 's'} entity-tag--team entity-tag--plain"><span class="entity-tag__pic entity-tag__pic--none etag-pic--tag">${TAG[n] ?? n.slice(0, 2)}</span><span class="entity-tag__name">${n}</span></span>`
  const etag = (n, sz) => 'ds' in document.body.dataset ? etagDs(n, sz) : 'links' in document.body.dataset && LOGO[n] ? `<a class="etag etag--link ${sz}" href="../ui-pages/team-engine.html?team=${LOGO[n]}" target="_blank" rel="noopener">${etagPic(n)}<span>${n}</span></a>` : `<span class="etag ${sz}">${etagPic(n)}<span>${n}</span></span>`
  const textEtag = (m, sz) => `<div class="${sz === 'L' ? 'ttl-m' : 'ttl-s'} why">${m.hook}</div>
    <div class="etags ${sz}">${etag(sz === 'L' ? m.a : m.sa, sz)}<span class="mid">vs</span>${etag(sz === 'L' ? m.b : m.sb, sz)}</div>
    <div class="${sz === 'L' ? 'date-l' : 'sub-s'}">${m.live ? `<span class="live">LIVE</span> ${m.map} · ${m.clock}` : m.when}</div>`
  const textTag = (m, sz) => `<div class="${sz === 'L' ? 'ttl-m' : 'ttl-s'} why">${m.hook}</div>
    <div class="teams ${sz}">${team(sz === 'L' ? m.a : m.sa, sz)}<span class="mid">vs</span>${team(sz === 'L' ? m.b : m.sb, sz)}</div>
    <div class="${sz === 'L' ? 'date-l' : 'sub-s'}">${m.live ? `<span class="live">LIVE</span> ${m.map} · ${m.clock}` : m.when}</div>`
  function nf2Mount(center, tagged, opt = {}) {
    const { H = 300, W = 200, WF = 534, HF = H, mid = false, small = false, grow = false } = opt, G = 12, N = M.length, VIEW = 'bleed' in document.body.dataset ? 1036 : 1036 - 24   // data-bleed — ряд до краёв блока, без боковых полей
    const L = M.concat(M, M)
    let at = N + cur
    const blk = root.querySelector('.blk')
    blk.innerHTML = `${head()}<div class="nf-view" style="height:${HF}px"><div class="nf-track">${L.map((m, j) => `<div class="nf-card" data-j="${j}" style="height:${H}px">
        ${ANIM === 'win' && gen !== '0' ? `<div class="gen-win" style="background-image:${wideBg(m)}"></div>` : ''}${'read' in document.body.dataset ? '<div class="read-blur"></div>' : ''}
        <div class="nf-art nf-v">${PERSON(1, 'var(--w-hover)').replace('width:100%;height:92%', 'width:100%;height:62%')}${genImg(m, true)}</div>
        <div class="nf-art nf-h">${grow ? `<div style="position:absolute;top:0;bottom:0;left:-62%;width:162%">${sceneArt(m).replace(/<span class="scene-cap">.*<\/span>/, '')}</div><div class="shade"></div>` : small ? `<div style="position:absolute;inset:0;transform:scale(.78);transform-origin:right top">${sceneArt(m).replace(/<span class="scene-cap">.*<\/span>/, '')}</div><span class="scene-cap">${SCENE[m.why][0]}</span>` : mid ? `<div style="position:absolute;inset:0;left:-22%">${sceneArt(m).replace(/<span class="scene-cap">.*<\/span>/, '')}</div><span class="scene-cap">${SCENE[m.why][0]}</span><div class="shade"></div>` : tagged === 3 ? sceneArt(m) : `<div style="position:absolute;right:0;top:0;bottom:0;width:62%">${PERSON(-1, 'var(--w-zinc-500)')}</div>`}<div class="shade-l"></div></div>
        <div class="shade nf-sh"></div>
        <div class="tx nf-cap">${tagged === 3 ? textV19(m, 'S') : tagged === 2 ? textEtag(m, 'S') : tagged ? textTag(m, 'S') : text(m, 'S')}</div>
        <div class="tx nf-big">${grow ? textV19(m, 'S') : tagged === 3 ? textV19(m, 'L') : tagged === 2 ? textEtag(m, 'L') : tagged ? textTag(m, 'L') : text(m, 'M') + cta(m)}</div></div>`).join('')}</div>${ANIM === 'slot' ? `<div class="nf-hero" style="left:${VIEW / 2 - WF / 2}px;width:${WF}px;height:${HF}px">${M.map((m, k) => `<div class="nf-hl" data-k="${k}">${gen !== '0' ? `<div class="gen-win" style="background-image:url('${wideUrl(m)}')"></div>` : `<div class="nf-hl-wire">${sceneArt(m).replace(/<span class="scene-cap">.*<\/span>/, '')}</div>`}<div class="shade-l"></div><div class="shade"></div><div class="tx nf-big">${textV19(m, 'L')}</div></div>`).join('')}</div>` : ''}</div><div style="margin-top:var(--space-12)" class="nf-bars"></div>`
    const track = blk.querySelector('.nf-track'), cards = [...blk.querySelectorAll('.nf-card')], barsEl = blk.querySelector('.nf-bars')
    const apply = () => {
      cards.forEach((c, j) => { c.classList.toggle('on', j === at); c.style.width = (j === at ? WF : W) + 'px'; if (grow) c.style.height = (j === at ? HF : H) + 'px' })
      const VW = 'embed' in document.body.dataset ? blk.querySelector('.nf-view').clientWidth : VIEW   // v49: внутри главной — по реальной ширине колонки
      track.style.transform = `translateX(${center ? VW / 2 - (at * (W + G) + WF / 2) : -at * (W + G)}px)`
      cur = at % N; barsEl.innerHTML = bars()
      blk.querySelectorAll('.nf-hl').forEach((h) => h.classList.toggle('on', +h.dataset.k === at % N))
    }
    const jump = () => { // бесшовно: ушли в третью копию — тихо вернуться во вторую
      if (at < 2 * N && at >= N) return
      blk.classList.add('nf-still'); at = N + (at % N); apply(); void track.offsetWidth; blk.classList.remove('nf-still')
    }
    track.addEventListener('transitionend', (e) => { if (e.target === track) jump() })
    // v51: слова переезжают — запомнить места слов, перестроить, сдвинуть слова обратно и отпустить (FLIP)
    const words = () => [...blk.querySelectorAll('.nf-cap .why .w')]
    const flip = (go) => {
      const ws = words(), a = ws.map((w) => [w.offsetLeft, w.offsetTop])
      go()
      ws.forEach((w, i) => { const dx = a[i][0] - w.offsetLeft, dy = a[i][1] - w.offsetTop; if (!dx && !dy) return
        w.style.transition = 'none'; w.style.transform = `translate(${dx}px, ${dy}px)`
        requestAnimationFrame(() => requestAnimationFrame(() => { w.style.transition = 'transform .7s cubic-bezier(.65,0,.35,1)'; w.style.transform = '' })) })
    }
    nfGo = (k) => { if (document.body.dataset.cap === 'flip') return flip(() => { at = k; apply() }), tick()
      at = k; apply(); if (ANIM === 'fade') { blk.querySelector('.nf-view').animate([{ opacity: .3 }, { opacity: 1 }], { duration: 380, easing: 'ease-out' }); jump() } tick() }
    nfAt = () => at
    blk.classList.add('nf-still'); apply(); void track.offsetWidth; blk.classList.remove('nf-still')
    if (document.body.dataset.cap === 'flip') blk.querySelectorAll('.nf-cap .why').forEach((e) => { e.innerHTML = e.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(' ') })
  }
  let nfGo = null, nfAt = null
  const root = document.getElementById('w')
  function render() {
    root.innerHTML = `<div class="page"><div class="src"><b>Откуда:</b>${SRC[0]} — ${SRC[1]}</div><div class="blk">${T[V]()}</div></div>`
    if (V === 'nf2') nf2Mount()
    if (V === 'kp3') nf2Mount(true)
    if (V === 'kp4') nf2Mount(true, true)
    if (V === 'kp5') nf2Mount(true, 2)
    if (V === 'kp6') nf2Mount(true, 3)
    if (V === 'kp7') nf2Mount(true, 3, { mid: true })
    if (V.startsWith('r5')) r5Mount()
    if (V.startsWith('rw')) rwMount()
    if (V.startsWith('x')) xMount()
    if (V === 'kp9') nf2Mount(true, 3, { H: 220, W: 148, WF: 210, HF: 312, grow: true })
    if (V === 'kp8') nf2Mount(true, 3, { H: 220, W: 148, WF: 390, small: true })
    if (V === 'kp2') kp2Mount()
  }
  const go = (i) => { cur = (i + M.length) % M.length; render(); tick() }
  const step = (d) => V === 'nf2' || V === 'kp3' || V === 'kp4' || V === 'kp5' || V === 'kp6' || V === 'kp7' || V === 'kp8' || V === 'kp9' || V.startsWith('r5') || V.startsWith('rw') || V.startsWith('x') ? nfGo(nfAt() + d) : V === 'kp2' ? kpGo(kpAt() + d) : go(cur + d)
  function tick() { clearTimeout(timer); if (V === 'prime' || hover) return; timer = setTimeout(() => step(1), DUR) }
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-go]'); if (b) return step(+b.dataset.go)
    const xc = e.target.closest('.xl-p'); if (xc) return nfGo(+xc.dataset.j)
    if (e.target.closest('a.etag--link, a.entity-tag')) return
    const nc = e.target.closest('.nf-card[data-j]'); if (nc) return nfGo(+nc.dataset.j)
    const kc = e.target.closest('.kp-card'); if (kc) return kpGo(+kc.dataset.j)
    const c = e.target.closest('[data-i]'); if (c && V !== 'prime') go(+c.dataset.i)
  })
  root.addEventListener('mouseenter', () => { hover = true; clearTimeout(timer) })
  root.addEventListener('mouseleave', () => { hover = false; tick() })
  const subs = new Set()
  window.LAB = {
    view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }), toggles: () => [], toggle() {},
    caption: () => `${SRC[0]}: ${SRC[1]}`,
    axes: () => document.body.dataset.gen != null ? [{ key: 'gen', name: 'Генерация', value: gen, options: GEN }, ...(ANIM ? [{ key: 'text', name: 'Текст', value: V, options: [{ v: 'kp6', label: 'Слева' }, { v: 'kp7', label: 'По центру' }] }] : []), ...('read' in document.body.dataset && !document.body.dataset.readOpts?.match(/^\S+$/) ? [{ key: 'read', name: 'Подложка текста', value: document.body.dataset.read, options: document.body.dataset.readOpts ? READ.filter((o) => document.body.dataset.readOpts.split(' ').includes(o.v)) : READ }] : [])] : V === 'kp4' || V === 'kp5' || V === 'kp6' || V === 'kp7' || V === 'kp8' || V === 'kp9' || V.startsWith('r5') || V.startsWith('rw') || V.startsWith('x') ? [] : [{ key: 'main', name: 'Главное', value: mode, options: MODES }],
    set(k, x) { if (k === 'main') { mode = x; render(); subs.forEach((f) => f()) } if (k === 'gen') { gen = x; render(); subs.forEach((f) => f()) } if (k === 'read') { document.body.dataset.read = x; subs.forEach((f) => f()) } if (k === 'text') { V = x; document.body.dataset.v = x; SRC = SRC_ALL[V]; render(); subs.forEach((f) => f()) } },
  }
  render(); tick()
})()
