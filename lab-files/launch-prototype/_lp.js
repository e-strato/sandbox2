// Лаба «(B) Запустить прототип»: макеты «Список» песочницы и Лаборатории с плашкой над карточками. Вид плашки — data-v на body (_lp.css).
(() => {
  const C = '../_covers/'
  const I = (n) => `<span class="ms" aria-hidden="true">${n}</span>`
  // v5–v8: свой текст и без кнопки «Запустить» — кликается вся плашка
  const v = document.body.dataset.v
  const TX = {
    v5: { k: 'Прототип · на данных GoatScout', t: 'Запустить прототип', s: 'Расписание → серия → матч — всё связано, как на настоящем сайте' },
    v6: { k: '', t: 'Весь сайт — в одном окне', s: 'Запустить прототип: переходы, данные и «назад» работают по-настоящему' },
    v7: { k: 'Сначала сюда', t: 'Открыть прототип', s: 'Карточки ниже — отдельные экраны. Целиком всё работает здесь' },
    v8: { k: '', t: 'Запустить прототип', s: 'Расписание, серия, матч — вместе и на данных' },
    v9: { k: '', t: 'Запустить прототип', s: 'Все страницы вместе и на данных' },
    v10: { k: '', t: 'Запустить прототип', s: 'Все страницы вместе и на данных' },
    v11: { k: '', t: 'Полноценный прототип', s: 'Все страницы вместе и на данных' },
  }[v]
  if (TX) {
    const bannerN = () => `<a class="lp" href="#" title="Открыть приложение целиком">
      <span class="tx">${TX.k ? `<i>${TX.k}</i>` : ''}<b>${TX.t}<span class="ar">${I('arrow_forward')}</span></b><span>${TX.s}</span></span>
      <span class="pv">${(['v9', 'v10', 'v11'].includes(v) ? ['gs-heroes-list-engine', 'gs-players-list-engine', 'gs-team-engine', 'gs-tournament-engine', 'gs-match-engine', 'gs-schedule-engine'] : ['gs-schedule-engine', 'gs-match-engine', 'gs-tournaments-engine']).map((i) => `<img src="${C}${i}.jpg" alt="">`).join('')}${v === 'v7' ? `<span class="pl">${I('play_arrow')}</span>` : ''}</span>
    </a>`
    const cardN = (img, t) => `<div class="card"><img src="${C}${img}" alt=""><b>${t}</b></div>`
    const appbtn = v === 'v11' ? '' : `<span class="appbtn">${I('play_arrow')}Запустить приложение</span>`
    document.getElementById('sandbox').innerHTML = `
      <div class="top"><h1>Список</h1>${appbtn}</div>
      ${v === 'v11' ? `${bannerN()}<h2 class="sh">Общие страницы <small>5</small></h2>` : v === 'v10' ? `<h2 class="sh">Полноценный прототип</h2>${bannerN()}<h2 class="sh">Общие страницы <small>5</small></h2>` : `<h2 class="sh">Общие страницы <small>5</small></h2>
      ${bannerN()}`}
      <div class="grid">${cardN('gs-schedule-engine.jpg', 'Главная · расписание')}${cardN('gs-tournaments-engine.jpg', 'Календарь турниров')}${cardN('gs-login-engine.jpg', 'Вход')}${cardN('gs-profile-engine.jpg', 'Профиль пользователя')}</div>`
    document.getElementById('map').innerHTML = `
      <div class="top"><h1>Карта</h1>${appbtn}</div>
      ${bannerN()}
      <div class="mapc">${['gs-login-engine.jpg', 'gs-schedule-engine.jpg', 'gs-match-engine.jpg', 'gs-tournaments-engine.jpg', 'gs-profile-engine.jpg'].map((i) => `<div class="card mn"><img src="${C}${i}" alt=""></div>`).join('')}</div>`
    // наведение в лабе: первая плашка показана в состоянии «навели» (для сравнения), вторая — живая
    if (['v9', 'v10', 'v11'].includes(v)) {
      // v9: высота плашки = высота карточки списка; в покое — как карточка, наведённая показана на «Карте»
      const fit = () => { const h = document.querySelector('#sandbox .card')?.offsetHeight; if (h) document.body.style.setProperty('--card-h', h + 'px') }
      fit(); addEventListener('resize', fit); document.querySelectorAll('#sandbox .card img').forEach((i) => i.addEventListener('load', fit))
      document.querySelector('#map .lp')?.classList.add('is-hover')
    } else document.querySelector('#sandbox .lp')?.classList.add('is-hover')
    return
  }
  const banner = (small) => `<a class="lp" href="#" title="Открыть приложение целиком">
      <span class="ic">${I('play_arrow')}</span>
      <span class="tx"><b>Запустить прототип</b><span>${small
        ? 'Всё вместе и на данных: расписание → серия → матч. Варианты ниже — отдельные экраны для проверки.'
        : 'Всё вместе и на данных: расписание → серия → матч, «назад», шапка сайта. Карточки ниже — отдельные страницы для проверки.'}</span></span>
      <span class="pv"><img src="${C}gs-schedule-engine.jpg" alt=""><img src="${C}gs-match-engine.jpg" alt=""><img src="${C}gs-tournaments-engine.jpg" alt=""></span>
      <span class="go">Запустить ${I('arrow_forward')}</span>
    </a>`
  const card = (img, t) => `<div class="card"><img src="${C}${img}" alt=""><b>${t}</b></div>`
  document.getElementById('sandbox').innerHTML = `
    <div class="top"><h1>Список</h1><span class="appbtn">${I('play_arrow')}Запустить приложение</span></div>
    <h2 class="sh">Общие страницы <small>5</small></h2>
    ${banner(false)}
    <div class="grid">${card('gs-schedule-engine.jpg', 'Главная · расписание')}${card('gs-tournaments-engine.jpg', 'Календарь турниров')}${card('gs-login-engine.jpg', 'Вход')}${card('gs-profile-engine.jpg', 'Профиль пользователя')}</div>`
  const map = document.getElementById('map')
  if (map) map.innerHTML = `
    <div class="top"><h1>Карта</h1><span class="appbtn">${I('play_arrow')}Запустить приложение</span></div>
    ${banner(false).replace('Карточки ниже — отдельные страницы для проверки.', 'Узлы карты — отдельные страницы для проверки.')}
    <div class="mapc">${['gs-login-engine.jpg', 'gs-schedule-engine.jpg', 'gs-match-engine.jpg', 'gs-tournaments-engine.jpg', 'gs-profile-engine.jpg'].map((i) => `<div class="card mn"><img src="${C}${i}" alt=""></div>`).join('')}</div>`
  const lab = document.getElementById('lab')
  if (lab) lab.innerHTML = `
    <div class="top"><h1>Лаборатория</h1><span class="tabs"><span class="on">Для начальника 5</span><span>Открыты</span><span>Решены</span></span></div>
    ${banner(true)}
    <div class="grid">${card('gs-match-engine.jpg', '(D) Матч — цикл серии')}${card('gs-tournaments-engine.jpg', '(A) Форматы сеток турниров')}${card('gs-profile-engine.jpg', '(B) Окно игрока')}${card('gs-schedule-engine.jpg', '(A) Показатели виджетов')}</div>`
})()
