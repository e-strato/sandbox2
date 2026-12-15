/** Лаба visx-charts — «Настройки примера» поверх всего приложения движка: какая страница открыта (хеш-маршрут app.tsx).
 *  Графики продукта: матч — «Перевес по золоту» (MapGraph), игрок — «Динамика» (PlayerTrend) и «Герои» (PlayerHeroes), профиль — «Баллы» (ProfileGraph) и кольцо винрейта, команда — кольца винрейта. */
const PAGES = [
  ['match-live', 'Матч · идёт', '#/match?state=live'], ['match-post', 'Матч · завершён', '#/match?state=post'],
  ['player', 'Игрок', '#/player'], ['profile', 'Профиль', '#/profile'], ['team', 'Команда', '#/team'],
] as const
if (!location.hash) history.replaceState(null, '', location.pathname + location.search + PAGES[0][2])
const cur = () => PAGES.find((p) => location.hash.startsWith(p[2]))?.[0] ?? PAGES.find((p) => location.hash.startsWith(p[2].split('?')[0]))?.[0] ?? ''
;(window as unknown as { LAB: unknown }).LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
  axes: () => [{ key: 'page', name: 'Страница', value: cur(), options: PAGES.map(([v, label]) => ({ v, label })) }],
  set(_k: string, x: string) { const p = PAGES.find((q) => q[0] === x); if (p) location.hash = p[2] }, toggles: () => [], toggle() {}, caption: () => '' }
