// Лаба «(B) Стенд — Релиз и Рабочие» (316-1): в меню вместо «Карта · Список · Выбрать вариант» — «Релиз» и «Рабочие».
// «Список | Карта» — только у «Рабочих», справа в заголовке. Экраны рисуются в каждый <div class="stand" data-s="…">.
(() => {
  const C = '../_covers/'
  const I = (n) => `<span class="ms" aria-hidden="true">${n}</span>`
  const ОБЩИЕ = [
    ['gs-schedule-engine', 'Главная · расписание', '0.0.13', '14.12'],
    ['gs-tournaments-engine', 'Календарь турниров', '0.0.14', '14.12'],
    ['gs-login-engine', 'Вход', '0.0.2', '02.12'],
    ['gs-profile-engine', 'Профиль пользователя', '0.0.1', '25.11'],
    ['gs-legal-engine', 'Соглашение и конфиденциальность', '0.0.1', '14.12'],
  ]
  const DOTA = [
    ['gs-match-engine', 'Один матч Dota', '0.0.39', '02.12'],
    ['gs-tournament-engine', 'Один турнир', '0.0.8', '26.11'],
    ['gs-teams-list-engine', 'Команды', '0.0.2', '26.11'],
    ['gs-team-engine', 'Одна команда', '0.0.2', '26.11'],
  ]
  // пример: что будет, когда дирижёр согласует страницу — она уходит из «Рабочих» сюда
  // согласованная версия получает номер 0.1.N (versions.ts, ПРИНЯТЫЕ)
  const РЕЛИЗ = [ОБЩИЕ[2], ОБЩИЕ[4]].map(([i, t, v, d]) => [i, t, v.replace(/^0\.0\./, '0.1.'), d])

  const card = ([img, t, v, d], ok) => `<div class="card"><img src="${C}${img}.jpg" alt=""><div class="ft"><b>${t}</b>${ok ? `<span class="ok" title="Согласовано">${I('verified')}</span>` : ''}<span class="v"><b>${v}</b><small>${d}</small></span></div></div>`
  const side = (s) => {
    const rel = s === 'release' || s === 'release-empty'
    const n = s === 'release-empty' ? 0 : РЕЛИЗ.length
    const tree = rel
      ? (n ? `<div class="tr">${I('expand_more')}Общие страницы <small>${n}</small></div>${РЕЛИЗ.map((p) => `<div class="sub">${p[1]}</div>`).join('')}` : '')
      : `<div class="tr">${I('expand_more')}Общие страницы <small>5</small></div>${ОБЩИЕ.map((p) => `<div class="sub">${p[1]}</div>`).join('')}
         <div class="tr">${I('chevron_right')}Dota 2 <small>9</small></div><div class="tr">${I('chevron_right')}CS2 <small>6</small></div><div class="tr">${I('chevron_right')}LoL <small>8</small></div>`
    return `<nav class="side">
      <div class="home">${I('home')}Главная</div>
      <div class="it${rel ? ' on' : ''}">${I('verified')}Релиз<small>${n}</small></div>
      <div class="it${rel ? '' : ' on'}">${I('construction')}Рабочие<small>${28 - (s === 'release' ? n : 0)}</small></div>
      <div class="it">${I('dashboard')}Storybook<small>${I('open_in_new')}</small></div>
      <div class="it">${I('history')}Backlog</div>
      ${tree ? `<div class="sep"></div>${tree}` : ''}
    </nav>`
  }
  const seg = (on) => `<span class="seg"><span${on === 'list' ? ' class="on"' : ''}>${I('grid_view')}Список</span><span${on === 'map' ? ' class="on"' : ''}>${I('account_tree')}Карта</span></span>`
  const main = (s) => {
    if (s === 'list') return `<div class="top"><h1>Рабочие</h1>${seg('list')}</div>
      <h2 class="sh">Общие страницы <small>5</small></h2><div class="grid">${ОБЩИЕ.slice(0, 4).map((p) => card(p)).join('')}</div>
      <h2 class="sh">Dota 2 <small>9</small></h2><div class="grid">${DOTA.map((p) => card(p)).join('')}</div>`
    if (s === 'map') return `<div class="top"><h1>Рабочие</h1>${seg('map')}</div>
      <div class="mapc">${[ОБЩИЕ[2], ОБЩИЕ[0], DOTA[0], ОБЩИЕ[1], DOTA[1], ОБЩИЕ[3]].map((p) => card(p)).join('')}</div>`
    if (s === 'release') return `<div class="top"><div><h1>Релиз</h1><p>Согласованные страницы — их больше не трогаем</p></div></div>
      <h2 class="sh">Общие страницы <small>${РЕЛИЗ.length}</small></h2><div class="grid">${РЕЛИЗ.map((p) => card(p, true)).join('')}</div>`
    return `<div class="top"><div><h1>Релиз</h1><p>Согласованные страницы — их больше не трогаем</p></div></div>
      <div class="empty">${I('verified')}<b>Пока ни одной согласованной страницы</b><span>Согласованная страница переедет сюда из «Рабочих»</span></div>`
  }
  document.querySelectorAll('.stand').forEach((el) => { el.innerHTML = side(el.dataset.s) + `<div class="main">${main(el.dataset.s)}</div>` })
})()
