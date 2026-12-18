/* Оболочка лабы tournament-formats-2: страница _b/page.html во фрейме; оси — только в «Настройках примера» (window.LAB).
   <body data-p="page | lol | six | states" data-axes="tour state all now bronze">; all — состояние на весь турнир (v5) */
(() => {
  const b = document.body, f = document.createElement('iframe')
  f.title = document.title; f.style.cssText = 'display:block;border:0;margin:0 auto;height:100vh;background:#000'
  b.style.cssText = 'margin:0;background:#171717'; b.append(f)
  const S = { view: 'desk', now: 'live', bronze: '1', tour: 'se', state: 'asis', groups: 'played' }, has = (b.dataset.axes || '').split(' ')
  /* v6 (groups): группы и плей-офф — раздельно. Плей-офф выбирают, только когда группы сыграны; у турниров без групп настройки «Группы» нет */
  const two = has.includes('groups'), NOGR = ['gauntlet', 'gauntlet4', 'delow'], DEMO = ['gauntlet4', 'delow']
  const gr = () => (NOGR.includes(S.tour) ? 'played' : S.groups), pl = () => (gr() !== 'played' ? 'unpub' : DEMO.includes(S.tour) && S.state !== 'unpub' ? 'asis' : S.state)
  const apply = () => { f.style.width = S.view === 'phone' ? '390px' : '100%'; const s = `_b/page.html?p=${b.dataset.p}&now=${S.now}&bronze=${S.bronze}&tour=${S.tour}${two ? `&groups=${gr()}&state=${pl()}` : `&state=${S.state}`}`; if (f.getAttribute('src') !== s) f.src = s }
  window.LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
    axes: () => [{ key: 'view', name: 'Вид', value: S.view, options: [{ v: 'desk', label: 'Компьютер 1440' }, { v: 'phone', label: 'Телефон 390' }] },
      ...(has.includes('tour') ? [{ key: 'tour', name: 'Турнир', value: S.tour, options: [{ v: 'se', label: 'GSL + Single Elimination' }, { v: 'de', label: 'Swiss + Double Elimination' }, { v: 'hybrid', label: 'Hybrid' }, { v: 'rr', label: 'Round Robin, два круга' }, { v: 'worlds', label: 'Worlds — Swiss' }, { v: 'battle', label: 'Group Battle' }, { v: 'gauntlet', label: 'Gauntlet' }, ...(two ? [{ v: 'gauntlet4', label: 'Gauntlet, 4 команды' }, { v: 'delow', label: 'Double Elimination, старт снизу' }] : [])] }] : []),
      ...(two && !NOGR.includes(S.tour) ? [{ key: 'groups', name: 'Группы', value: S.groups, options: [{ v: 'unpub', label: 'Не опубликованы' }, { v: 'live', label: 'Идут' }, { v: 'played', label: 'Сыграны' }] }] : []),
      ...(two ? [{ key: 'state', name: 'Плей-офф', value: pl(), options: [{ v: 'unpub', label: 'Не опубликован' }, ...(gr() !== 'played' ? [] : DEMO.includes(S.tour) ? [{ v: 'asis', label: 'Идёт' }] : [{ v: 'wait', label: 'Ждём жеребьёвку' }, { v: 'choose', label: 'Выбирают соперника' }, { v: 'live', label: 'Идёт матч' }, { v: 'confirm', label: 'Итог проверяют' }, { v: 'asis', label: 'Сыгран' }, { v: 'postponed', label: 'Перенос' }, { v: 'cancelled', label: 'Отмена' }, { v: 'ff', label: 'Техническая победа' }, { v: 'replace', label: 'Замена команды' }, { v: 'loading', label: 'Загрузка' }, { v: 'offline', label: 'Нет связи' }, { v: 'error', label: 'Ошибка' }, { v: 'unsupported', label: 'Формат не поддержан' }])] }] : []),
      ...(has.includes('state') ? [{ key: 'state', name: has.includes('all') ? 'Состояние' : 'Плей-офф', value: S.state, options: [{ v: 'asis', label: 'Как есть' }, ...(has.includes('all') ? [{ v: 'unpub-all', label: 'Сетка не опубликована' }, { v: 'unpub', label: 'Не опубликован только плей-офф' }] : [{ v: 'unpub', label: 'Сетка не опубликована' }]), { v: 'wait', label: 'Ждём жеребьёвку' }, { v: 'choose', label: 'Выбирают соперника' }, { v: 'live', label: 'Идёт матч' }, { v: 'confirm', label: 'Итог проверяют' }, { v: 'postponed', label: 'Перенос' }, { v: 'cancelled', label: 'Отмена' }, { v: 'ff', label: 'Техническая победа' }, { v: 'replace', label: 'Замена команды' }, { v: 'loading', label: 'Загрузка' }, { v: 'offline', label: 'Нет связи' }, { v: 'error', label: 'Ошибка' }, { v: 'unsupported', label: 'Формат не поддержан' }] }] : []),
      ...(has.includes('now') ? [{ key: 'now', name: 'Момент', value: S.now, options: [{ v: 'live', label: 'Идёт' }, { v: 'final', label: 'Закончено' }] }] : []),
      ...(has.includes('bronze') && (!two || (S.tour === 'se' && pl() !== 'unpub')) ? [{ key: 'bronze', name: 'Матч за 3-е место', value: S.bronze, options: [{ v: '1', label: 'Есть' }, { v: '0', label: 'Нет' }] }] : [])],
    set(k, x) { S[k] = x; apply() }, toggles: () => [], toggle() {}, caption: () => '' }
  apply()
})()
