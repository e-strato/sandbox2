/** «Матчи» v15 на сайте (18.12; GoatScout PR №2): игры — из адреса (?game=cs2,lol), иначе общий выбор; баннер ведёт в серию по ID. */
/** «Матчи» v14 на сайте (17.12, 327-12): как v13, страница — v14 (вкладка «Live» — LiveDot). */
/** «Матчи» v13 на сайте (16.12, адаптив 314-6): как v11, баннер — TopBanner v3 (уже 800 — по одной афише, листается пальцем).
 *  ---
 *  «Матчи» v11 на сайте (15.12, выбор игр — GamesFilter; данные, адрес, баннер — из v10): наши матчи в формате входа GoatScout (site-data.ts) → та же страница, что на стенде.
 *  Фильтры — в адресе (filter-url.ts), переход в серию — `seriesHref` по ID серии.
 *  Над фильтрами — баннер «Главные матчи» TopBanner v2 (15.12, дирижёр: «вернуть на сайт, пусть хотя бы на выдуманных матчах»): ‼️ матчи баннера — пример liveData, не вход GoatScout. */
import { useEffect, useMemo, useState } from 'react'
import { Banner } from '~lab/Banner/Banner'
import { TopBanner } from '@/engine/schedule/TopBanner'
import { withExamples } from '~lab/examples'
import { useSiteSchedule } from '@/engine/schedule/site-data'
import type { ScheduleView, SeriesView } from '@/engine/schedule/model'
import type { GameId, Tab } from '@/engine/schedule/data'
import { SchedulePageV11, defaultFilter, tabOf, type ScheduleFilter } from './SchedulePage'
import { filterFromUrl, filterToUrl, gamesFromUrl } from './filter-url'
import { gameSet, initGames, useGames } from '@/engine/common/GamesFilter'

export type SchedulePageV11SiteProps = {
  /** Адрес серии по её ID (и текущей карте); нет — карточка не ведёт никуда */
  seriesHref?: (seriesId: string, mapId: string | undefined, s: SeriesView | undefined) => string | undefined
  spoil?: boolean
}

/** Вкладка, когда её нет в адресе: первая непустая у выбранных игр (Live → Скоро → Итоги) — прямая ссылка на игру без идущих матчей не открывает пустой список */
function firstTab(view: ScheduleView, games: Set<GameId>): Tab {
  const L = view.kind === 'ready' ? view.series.filter((s) => games.has(s.discipline as GameId)) : []
  return (['live', 'soon', 'done'] as Tab[]).find((x) => L.some((s) => tabOf(s) === x)) ?? 'live'
}

export function SchedulePageV11Site({ seriesHref, spoil }: SchedulePageV11SiteProps) {
  const site = useSiteSchedule(), view = useMemo(() => withExamples(site), [site])
  const games = useGames()
  // игры из адреса — до первого показа списка: прямая ссылка сразу показывает свою игру
  const [filter, setFilter] = useState<ScheduleFilter>(() => { const g = gamesFromUrl(); if (g) initGames(g); return { ...defaultFilter(view), tab: firstTab(view, gameSet(g ?? games)), ...filterFromUrl() } })
  useEffect(() => filterToUrl(filter, games), [filter, games])
  const open = (id: string, mapId?: string) => { const h = seriesHref?.(id, mapId, view.kind === 'ready' ? view.series.find((s) => s.id === id) : undefined); if (h) location.href = h }
  // баннер — из того же списка, что на странице: игра, турнир и вкладка уже применены (GoatScout UX-02)
  const top = view.kind === 'ready' ? (list: SeriesView[], more: SeriesView[]) => ['v5', 'v6', 'v7', 'v8'].includes(document.body.dataset.v ?? '') ? <TopBanner series={list} more={more} now={Date.parse(view.now)} timezone={view.timezone} href={(s) => seriesHref?.(s.id, s.map?.id, s)} />
    : <Banner series={list} now={Date.parse(view.now)} href={(s) => seriesHref?.(s.id, s.map?.id, s)} /> : undefined
  return <SchedulePageV11 top={top} view={view} filter={filter} onFilterChange={setFilter} onOpenSeries={open} onRetry={() => location.reload()} spoil={spoil} />
}
