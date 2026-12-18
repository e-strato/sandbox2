/** Лаба games-filter-no-all v1: «Турниры» и «Матчи» продукта, в фильтре игр нет «Все». Шапка ведёт между двумя страницами этой лабы, выбор игр общий.
 *  Первый показ во вкладке — включены все три, даже если раньше что-то выключали. */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import { entityHref as uiHref, seriesHref, tourHref } from '../../../../ui/build-pages/entity-href'
import { ToursPage } from '@/engine/pages/Tournaments'
import { SchedulePageV11Site } from '@/engine/pages/Schedule'
import { initGames } from '@/engine/common/GamesFilter'
import { configureSiteNav, configureSiteMatchHref } from '@/engine/common/SiteHeader'
import type { EntityHref } from '@/atoms/EntityTag'

const page = new URLSearchParams(location.search).get('page') === 'matches' ? 'matches' : 'tours'
const UP = (h?: string) => h && '../ui-pages/' + h
const entityHref: EntityHref = (k, id) => UP(uiHref(k, id))
const SITE: Record<string, string> = { profile: 'profile-engine.html', teams: 'teams-list-engine.html', players: 'players-list-engine.html', heroes: 'heroes-list-engine.html' }
configureSiteNav({ href: (to) => (to === 'home' || to === 'matches' ? '?page=matches' : to === 'tournaments' ? '?page=tours' : UP(SITE[to])) })
configureSiteMatchHref((m) => UP(seriesHref(m.id)))
if (!sessionStorage.getItem('lab-no-all')) { sessionStorage.setItem('lab-no-all', '1'); initGames([]) }

;(window as unknown as { LAB: unknown }).LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
  axes: () => [{ key: 'page', name: 'Страница', value: page, options: [{ v: 'tours', label: 'Турниры' }, { v: 'matches', label: 'Матчи' }] }],
  set(_: string, x: string) { location.search = '?page=' + x }, toggles: () => [], toggle() {}, caption: () => '' }

createRoot(document.getElementById('root')!).render(page === 'matches'
  ? <SchedulePageV11Site seriesHref={(id, map) => UP(seriesHref(id) + (map ? '&map=' + encodeURIComponent(map) : ''))} />
  : <ToursPage entityHref={entityHref} tourHref={(x) => UP(tourHref(x.id))} seriesHref={(id) => UP(seriesHref(id))} />)
