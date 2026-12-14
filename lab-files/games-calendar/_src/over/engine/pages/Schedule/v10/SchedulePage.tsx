/** ЛАБА games-calendar v11 (копия Schedule v10 Claude-A, 15.12): выбор игр — GamesFilter v1 (мультивыбор, общий с «Турнирами»; GS-016, GS-019) вместо сегмента одной игры.
 *  Список — по выбранным играм; в фильтр контракта (onFilterChange) discipline уходит, только если выбрана одна игра, иначе null (⚠️ контракт — одна дисциплина, мультивыбор согласовать с GoatScout). */
/** Расписание («Матчи») движка v10 (15.12; задание GoatScout GC-SCHEDULE-UI-01, моки 0.2.2-candidate).
 *  Как v9, но на модели экрана (`ScheduleView` — engine/schedule/model.ts), а не на базе лабы:
 *  · карточка — LiveCard v3 (состояния справа, скрытие счёта — `spoil`);
 *  · фильтры — игра, турнир (лента), статус (вкладки) — из серий входа; наружу — `onFilterChange`, хранит их тот, кто держит страницу (URL, переходы);
 *  · переход в серию — только по ID: `onOpenSeries(seriesId, mapId?)`, карта — только своя (текущая карта серии);
 *  · связь (feed) — отдельно от игры: stale / offline — плашка над списком, время последнего кадра из входа, таймеры не тикают — «сейчас» берётся из входа;
 *  · загрузка, ошибка («Повторить» → `onRetry`, ошибка остаётся до нового ответа), «Матчей нет» и «По этим фильтрам матчей нет» — разные состояния.
 *  Нет по сравнению с v9: своего баннера «Главные матчи» (синхронизация промо с фильтрами — открытый вопрос Product Owner) и настроек ленты (тир, скрытие турниров).
 *  Баннер приносит тот, кто держит страницу, — слот `top` под шапкой сайта (15.12, дирижёр: на сайте баннер вернуть; стенд GoatScout — без него).
 *  Адаптива нет — только десктоп 1200 (DECISIONS 15.12). */
import type { ReactNode } from 'react'
import { SiteHeader } from '@/engine/common/SiteHeader'
import { SiteFooter } from '@/engine/common/SiteFooter'
import { Segment } from '@/atoms/Segment'
import { useEffect } from 'react'
import { GamesFilter } from '~lab/kit/GamesFilter/v1/GamesFilter'
import { gameSet, useGames } from '~lab/kit/GamesFilter/v1/games'
import { Button } from '@/atoms/Button'
import { EmptyState } from '@/atoms/EmptyState'
import { LiveCard } from '@/engine/schedule/LiveCard/v3/LiveCard'
import { TAB_LABELS } from '@/engine/schedule/ScheduleBar'
import { GameIcon } from '@/engine/schedule/GameIcon'
import { kfmt, type Tab, type GameId } from '@/engine/schedule/data'
import type { ScheduleView, SeriesView } from '@/engine/schedule/model'
import type { Discipline } from '@/data/contract/schedule'
import '@/engine/common/SiteHeader/index.css'
import '@/engine/schedule/ScheduleBar/index.css'
import '../SchedulePage.css'
import '../v8/SchedulePage.css'
import '../v9/SchedulePage.css'
import './SchedulePage.css'
import '@/engine/common/Surface/surface.css'
import { t, locale } from '@/i18n'

/** Фильтр страницы — как `Interactions.onFilterChange` контракта GoatScout */
export type ScheduleFilter = { discipline: Discipline | null; tournament_id: string | null; tab: Tab }
/** Вкладка → статус фильтра контракта. Вкладка — группа статусов (tabOf: «Скоро» = scheduled + postponed, «Итоги» = finished + cancelled),
 *  а в контракте фильтр — один статус: наружу уходит главный статус группы */
export const TAB_STATUS = { live: 'live', soon: 'scheduled', done: 'finished' } as const

/** Вкладка серии: идёт (драфт, карта, перерыв) · скоро (по расписанию, перенесён) · завершён (итог, отмена, тех. решение) */
export const tabOf = (s: SeriesView): Tab => {
  const k = s.phase.kind
  return k === 'draft' || k === 'live' || k === 'between_maps' ? 'live' : k === 'scheduled' || k === 'postponed' ? 'soon' : 'done'
}
/** Фильтр по умолчанию — вкладка выбранной серии (UX-01: контекст выбранной серии сохраняется) */
export function defaultFilter(v: ScheduleView): ScheduleFilter {
  if (v.kind !== 'ready') return { discipline: null, tournament_id: null, tab: 'live' }
  const sel = v.series.find((s) => s.id === v.selectedId)
  const tab = sel ? tabOf(sel) : (['live', 'soon', 'done'] as Tab[]).find((x) => v.series.some((s) => tabOf(s) === x)) ?? 'live'
  return { discipline: null, tournament_id: null, tab }
}

const GAMES: { id: Discipline; name: string }[] = [{ id: 'dota2', name: 'Dota 2' }, { id: 'cs2', name: 'CS2' }, { id: 'lol', name: 'LoL' }]

export type SchedulePageV10Props = {
  view: ScheduleView
  filter: ScheduleFilter
  onFilterChange: (f: ScheduleFilter) => void
  /** Переход в серию — только по ID из входа; карта — текущая карта этой серии */
  onOpenSeries: (seriesId: string, mapId?: string) => void
  /** «Повторить» при ошибке загрузки и «Обновить» при потере связи — один вызов, состояние меняет только новый ответ */
  onRetry: () => void
  /** Настройка «Скрывать счёт» */
  spoil?: boolean
  /** Над фильтрами, под шапкой сайта: баннер «Главные матчи» (на сайте — TopBanner; на стенде GoatScout — пусто) */
  top?: ReactNode
}

function timeIn(iso: string, tz: string) {
  return new Intl.DateTimeFormat(locale(), { timeZone: tz, day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(iso))
}

export function SchedulePageV10({ view, filter, onFilterChange, onOpenSeries, onRetry, spoil, top }: SchedulePageV10Props) {
  const set = (p: Partial<ScheduleFilter>) => onFilterChange({ ...filter, ...p })
  const ready = view.kind === 'ready' ? view : null
  const all = ready?.series ?? []
  const gv = useGames(), gs = gameSet(gv)
  // выбор игр — общий; в контракт — одна игра или null; сменили игры — турнир сбрасываем
  useEffect(() => { const d = gv.length === 1 ? gv[0] as Discipline : null; if (d !== filter.discipline || filter.tournament_id) set({ discipline: d, tournament_id: null }) }, [gv.join()])   // eslint-disable-line react-hooks/exhaustive-deps
  const byGame = all.filter((s) => gs.has(s.discipline as GameId))
  const tours = [...new Map(byGame.flatMap((s) => (s.tournament.known ? [[s.tournament.value.id, s.tournament.value] as const] : []))).values()]
  const byTour = byGame.filter((s) => !filter.tournament_id || (s.tournament.known && s.tournament.value.id === filter.tournament_id))
  const count = (x: Tab) => byTour.filter((s) => tabOf(s) === x).length
  const list = byTour.filter((s) => tabOf(s) === filter.tab)
  const now = ready ? Date.parse(ready.now) : 0

  const gameBar = <GamesFilter />
  const tier = (n: number) => <span className={'schedule-page-tier schedule-page-tier--' + n} title={t('schedule:v10.tier', { n })}>T{n}</span>
  const ribbon = <div className="schedule-page-ribbon">
    <Segment<string> size="sm" aria-label={t('schedule:v8.liveTours')} value={filter.tournament_id ?? ''} onChange={(v) => set({ tournament_id: v || null })}
      options={[{ value: '', label: t('schedule:v8.all') }, ...tours.map((x) => ({ value: x.id, title: `${x.name} · ${t('schedule:v10.tier', { n: x.tier })}`,
        label: <span className="schedule-page-ribbon__it"><span className="schedule-page-ribbon__num">{x.name}</span>{tier(x.tier)}</span> }))]} />
  </div>
  const tabs = <Segment<Tab> size="sm" width={92} className="schedule-page-tabs" aria-label={t('schedule:v10.tabsAria')} value={filter.tab} onChange={(x) => set({ tab: x })}
    options={(['live', 'soon', 'done'] as Tab[]).map((x) => ({ value: x, label: <span className="schedule-bar__t">{x === 'live' && count('live') > 0 && <i className="schedule-bar__dot" />}{TAB_LABELS[x]}<small>{kfmt(count(x))}</small></span> }))} />

  // связь — отдельно от игры: плашка над списком, время последнего кадра — из входа, в зоне входа
  const feed = ready?.feed
  const feedBar = feed && feed.kind !== 'fresh' && <div className="spage__off schedule-v10-feed" role="status" data-feed={feed.kind}><i />
    <b>{feed.kind === 'offline' ? t('schedule:v10.offline') : t('schedule:v10.stale')}</b>
    <span>{feed.observedAt.known ? t('schedule:v10.staleAt', { time: timeIn(feed.observedAt.value, ready!.timezone) }) : t('schedule:v10.staleNo')}</span>
    <Button variant="tonal" size="s" onClick={onRetry}>{t('pages:schedule.refresh')}</Button></div>

  const open = (s: SeriesView) => onOpenSeries(s.id, s.map ? s.map.id : undefined)
  const body = view.kind === 'loading' ? Array.from({ length: 4 }, (_, i) => <LiveCard key={i} now={0} timezone="UTC" status="loading" />)
    : view.kind === 'error' && (view.code === 'contract' || view.code === 'version')
      ? <div className="spage__empty schedule-v10-error" role="alert" data-detail={view.detail}><EmptyState size="lg" title={t('schedule:v10.invalid')} hint={t('schedule:v10.invalidHint')} /></div>
    : view.kind === 'error' ? <div className="spage__empty schedule-v10-error" role="alert"><EmptyState size="lg" title={t('schedule:v10.error')} />
        <Button variant="secondary" size="s" onClick={onRetry}>{t('schedule:v10.retry')}</Button></div>
    : !all.length ? <div className="spage__empty"><EmptyState size="lg" title={t('schedule:v10.empty')} /></div>
    : !list.length ? <div className="spage__empty"><EmptyState size="lg" title={t('schedule:v10.emptyFilter')} /></div>
    : list.map((s) => <div key={s.id} className="schedule-page-card" data-series={s.id}
        onClick={(e) => { if ((e.target as HTMLElement).closest('button, a, [role="radio"], [role="tab"]')) return; open(s) }}
        onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && (e.target as HTMLElement).classList.contains('live-card')) { e.preventDefault(); open(s) } }}>
        <LiveCard s={s} now={now} timezone={ready!.timezone} feed={ready!.feed.kind} spoil={spoil} /></div>)

  return (
    <div className="spage schedule-page schedule-page--v9 schedule-page--v10">
      <SiteHeader active="matches" viewer="in" />
      <div className="schedule-page-cols">
        <div className="schedule-page-col">
          {top}
          <div className="schedule-page-filter"><div className="schedule-page-row">{gameBar}{ribbon}{tabs}</div></div>
          {feedBar}
          <main className="spage__main">{body}</main>
        </div>
      </div>
      <SiteFooter />
    </div>
  )
}

/** Маршрут серии без страницы матча на этих данных: «← Матчи», карточка той же серии и честная подпись (страницу матча этот шов не добавляет) */
export function SeriesRouteV10({ view, seriesId, mapId, onBack, spoil }: { view: ScheduleView; seriesId: string; mapId: string | null; onBack: () => void; spoil?: boolean }) {
  const ready = view.kind === 'ready' ? view : null
  const s = ready?.series.find((x) => x.id === seriesId)
  return (
    <div className="spage schedule-page schedule-page--v9 schedule-page--v10">
      <SiteHeader active="matches" viewer="in" />
      <div className="schedule-page-cols"><div className="schedule-page-col">
        <div className="schedule-page-filter"><div className="schedule-page-row">
          <Button variant="tonal" size="s" iconStart="chevron-left" onClick={onBack}>{t('schedule:v10.back')}</Button>
          <span className="schedule-v10-route num">{t('schedule:v10.matchTitle')} · {seriesId}{mapId ? ' · ' + t('schedule:v10.matchMap', { id: mapId }) : ''}</span>
        </div></div>
        <main className="spage__main">
          {s && ready ? <LiveCard s={s} now={Date.parse(ready.now)} timezone={ready.timezone} spoil={spoil} /> : null}
          <div className="spage__empty"><EmptyState title={t('schedule:v10.matchNote', { id: seriesId })} /></div>
        </main>
      </div></div>
      <SiteFooter />
    </div>
  )
}
