/** Лаба role-placeholders — «Настройки примера» и подпись версии. Версия задаёт window.RP_MODE (build.mjs):
 *  page — главная «Матчи», сразу вкладка Upcoming; card — одна карточка с правилом; big — большие аватары. Тон головы — html[data-rp-tone] (gray, mute) */
const MODE = (window as unknown as { RP_MODE?: string }).RP_MODE ?? 'page'
/** v37 (дирижёр 17.12: «брать только то, что на страницах»): настоящие страницы сайта с новым аватаром — где стоит аватар игрока.
 *  Путь в приложении → что смотреть. Выбор — «Страница» в настройках примера */
const SITE: { v: string; label: string; hash: string; what: string }[] = [
  { v: 'matches', label: 'Матчи · скоро', hash: '#/matches?tab=soon', what: 'карточка матча: игроки до матча и на драфте' },
  { v: 'match-pre', label: 'Матч · до матча', hash: '#/match?state=pre0', what: '«О серии» — игроки команд; прогнозы' },
  { v: 'match-live', label: 'Матч · Live', hash: '#/match?state=live', what: 'лог событий — теги игроков; клик по игроку — «Разбор»' },
  { v: 'match-post', label: 'Матч · после', hash: '#/match?state=post', what: 'MVP матча' },
  { v: 'tournament', label: 'Турнир', hash: '#/tournament?tour=ti', what: 'участники — составы по позициям' },
  { v: 'team', label: 'Команда', hash: '#/team?team=team-spirit', what: 'состав карточками, плитки, трансферы' },
  { v: 'player', label: 'Игрок', hash: '#/player', what: 'состав игрока' },
  { v: 'teams', label: 'Команды', hash: '#/teams', what: 'рейтинг — составы, «нет игрока»' },
]
const site = () => SITE.find((x) => location.hash.startsWith(x.hash.split('?')[0]) && location.hash.includes(x.hash.split('?')[1] ?? '')) ?? SITE[0]
if (MODE === 'site' && !location.hash) history.replaceState(null, '', location.pathname + location.search + SITE[0].hash)
// вкладка «Скоро» (Upcoming) — там карточки до матча с составами (дирижёр 15.12)
if (MODE === 'page' && !location.hash) history.replaceState(null, '', location.pathname + location.search + '#/matches?tab=soon')
const V36 = (window as unknown as { RP_V36?: boolean }).RP_V36
const CAPTION: Record<string, string> = {
  site: 'Страницы сайта как будут: фото игрока в круге, без фото — голова позиции без круга, свои заглушки — на атоме.',
  page: 'Главная «Матчи», вкладка Upcoming: у игрока без фото в карточке — голова персонажа его позиции (1 Carry … 5 Hard support), без круга.',
  card: 'Одна карточка: Team Spirit — PARIVISION до матча; у кого есть фото лица — фото (Yatoro, Larl, rue, Satanic), у остальных — голова персонажа позиции.',
  base: 'Одна карточка, как v32, и ниже — места, где позиция игрока неизвестна: базовая заглушка — голова персонажа (v33 — 1, Carry; v34 — 5, в очках).',
  all: 'Все текущие компоненты ui/ с аватаром игрока — по истории Storybook. «Все игроки без фото» — увидеть заглушку в каждом месте. Внизу — места, где фото рисуют мимо атома.',
  big: 'Пять голов крупно и их вид в карточке, 28 px.',
}
;(window as unknown as { LAB: unknown }).LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
  axes: () => MODE === 'site' ? [{ key: 'page', name: 'Страница', value: site().v, options: SITE.map((x) => ({ v: x.v, label: x.label })) }] : [],
  set(k: string, v: string) { const x = SITE.find((y) => y.v === v); if (k === 'page' && x) { location.hash = x.hash; window.scrollTo(0, 0) } }, toggles: () => MODE === 'all' || MODE === 'site' ? [{ key: 'nophoto', name: 'Все игроки без фото', value: sessionStorage.getItem('rp-nophoto') === '1' }] : [],
  toggle(k: string) { if (k === 'nophoto') { sessionStorage.setItem('rp-nophoto', sessionStorage.getItem('rp-nophoto') === '1' ? '0' : '1'); location.reload() } },
  caption: () => MODE === 'site' ? CAPTION.site + ' Здесь: ' + site().what + '.' : (V36 ? 'v36 — как будет в продукте: фото игрока везде в круге, без фото — голова позиции без круга (позиция передана в составах), свои заглушки (буква, «?», серый круг, пусто) — на атоме. ' : '') + CAPTION[MODE] + ' Головы — по персонажам Марата.',
}
export {}
