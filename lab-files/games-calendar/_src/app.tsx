/** Лаба games-calendar (v1+ — <body data-v>) — «Матчи» (Schedule v9) и «Турниры» (Tours v12) из компонентов ui/ с правками (копии в _src/over/).
 *  Оси «Настроек примера»: Страница — матчи / турниры; Где выбор игр — в фильтре страницы / в шапке; Выбран турнир — остальные тише / скрыты.
 *  Выбор игр — общий (localStorage lab-games): выбрал на «Матчах» — так же на «Турнирах». Шапка «Матчи / Турниры» ведёт между страницами лабы, оси сохраняются. */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import { SchedulePageV9 } from '@/engine/pages/Schedule/v9/SchedulePage'
import { SchedulePageV10Site } from '@/engine/pages/Schedule/v10/SchedulePageSite'
import { PHASE_STATE } from '../../../../ui/build-pages/app-href'
import { ToursPage } from '@/engine/pages/Tournaments/v12/ToursPage'
import { ToursPage as ToursPageV13 } from '~lab/kit/ToursPage/v13/ToursPage'
import { entityHref as uiHref } from '../../../../ui/build-pages/entity-href'
import { configureSiteNav, configureSiteMatchHref } from '@/engine/common/SiteHeader'
import type { EntityHref } from '@/atoms/EntityTag'

const q = new URLSearchParams(location.search)
const st = { page: q.get('page') || 'matches', place: q.get('place') || 'page', pick: q.get('pick') || 'dim' }
const qs = (o: Partial<typeof st>) => { const s = { ...st, ...o }, u = new URLSearchParams(); if (s.page !== 'matches') u.set('page', s.page); if (s.place !== 'page') u.set('place', s.place); if (s.pick !== 'dim') u.set('pick', s.pick); return '?' + u }

const UP = (h?: string) => h && '../ui-pages/' + h
const entityHref: EntityHref = (k, id) => UP(uiHref(k, id))
const SITE: Record<string, string> = { profile: 'profile-engine.html', teams: 'teams-list-engine.html', players: 'players-list-engine.html', heroes: 'heroes-list-engine.html', login: 'login-engine.html', terms: 'legal-engine.html?doc=terms', privacy: 'legal-engine.html?doc=privacy' }
// «Матчи» и «Турниры» — страницы этой лабы (тот же файл, ?page=), остальное — готовые страницы движка
configureSiteNav({ href: (to) => (to === 'home' || to === 'matches' ? qs({ page: 'matches' }) : to === 'tournaments' ? qs({ page: 'tours' }) : UP(SITE[to])) })
const MST = { done: 'post', live: 'live', soon: 'pre0' } as const
configureSiteMatchHref((m) => `../ui-pages/match-engine.html?state=${MST[m.state]}`)

const VN = +(document.body.dataset.v ?? 'v1').slice(1)
const App = () => st.page === 'tours'
  ? VN >= 10 ? <ToursPageV13 entityHref={entityHref} tourHref={(t) => (t.page ? '../ui-pages/tournament-engine.html?tour=ti' : undefined)} matchHref={(m) => `../ui-pages/match-engine.html?state=${m.score ? 'post' : 'pre0'}`} />
  : <ToursPage entityHref={entityHref} tourHref={(t) => (t.page ? '../ui-pages/tournament-engine.html?tour=ti' : undefined)} />
  : VN >= 11 ? <SchedulePageV10Site seriesHref={(id, map, s) => '../ui-pages/match-engine.html?' + new URLSearchParams({ state: PHASE_STATE[s?.phase.kind ?? ''] ?? 'pre0', series: id, ...(map ? { map } : {}) })} />
  : <SchedulePageV9 entityHref={entityHref} matchHref={(m) => `../ui-pages/match-engine.html?state=${m.state === 'live' ? 'live' : m.score ? 'post' : 'pre0'}`} />

const AXES = [
  { key: 'page', name: 'Страница', options: [['matches', 'Матчи'], ['tours', 'Турниры']] },
  { key: 'place', name: 'Где выбор игр', options: [['page', 'В фильтре страницы'], ['header', 'В шапке сайта']] },
  { key: 'pick', name: 'Выбран турнир', options: [['dim', 'Остальные тише'], ['hide', 'Остальных нет']] },
] as const
;(window as unknown as { LAB: unknown }).LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
  axes: () => AXES.filter((a) => VN >= 10 ? a.key === 'page' : a.key !== 'pick' || st.page === 'tours').map((a) => ({ key: a.key, name: a.name, value: st[a.key], options: a.options.map(([v, label]) => ({ v, label })) })),
  set(k: 'page' | 'place' | 'pick', x: string) { location.search = qs({ [k]: x }) }, toggles: () => [], toggle() {}, caption: () => '' }

createRoot(document.getElementById('root')!).render(<App />)
