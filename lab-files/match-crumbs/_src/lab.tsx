/** Лаба match-crumbs — «Настройки примера»: какая серия открыта (хеш-маршрут приложения #/match/<ID>). */
const SERIES = [
  ['live', 'Идёт · Map 3', '#/match'], ['draft', 'Драфт · Map 2', '#/match/f-draft'],
  ['pre', 'До старта', '#/match/f-s3'], ['post', 'Завершён', '#/match/f-d1'],
] as const
if (!location.hash) history.replaceState(null, '', location.pathname + location.search + SERIES[0][2])
const cur = () => [...SERIES].reverse().find((p) => location.hash.startsWith(p[2]))?.[0] ?? ''
;(window as unknown as { LAB: unknown }).LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
  axes: () => [{ key: 'series', name: 'Серия', value: cur(), options: SERIES.map(([v, label]) => ({ v, label })) }],
  set(_k: string, x: string) { const p = SERIES.find((q) => q[0] === x); if (p) location.hash = p[2] }, toggles: () => [], toggle() {}, caption: () => '' }
