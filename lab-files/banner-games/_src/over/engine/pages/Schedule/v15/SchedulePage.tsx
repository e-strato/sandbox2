/** «Матчи» v15 (18.12; GoatScout PR №2, DESIGN-01-01, 01-02): турнир из адреса переживает возврат и прямую ссылку — сбрасываем его, только когда выключили его игру
 *  (было: сброс при каждом открытии страницы); плашка связи — общий FeedBar (он же на странице матча). Остальное — как v14. Откат — index.ts на v14. */
/** «Матчи» v14 (17.12, задача 327-12): точка у вкладки «Live» — атом LiveDot (один знак Live, фиолетовый; было своё <i> цветом текста). Остальное — v13. Откат — index.ts на v13. */
/** Расписание («Матчи») движка v13 (16.12, адаптив 314-6, лаба adaptive-matches v9 — дирижёр: «шикарный результат»). Как v11 (v12 — только CSS телефона, он здесь же), правки:
 *  · карточка — LiveCard v4: одна на все ширины, сжимается по своей ширине (на телефоне — без игроков);
 *  · уже 1200 статус Live / Upcoming / Results — серой кнопкой со списком (Button secondary + Popover + MenuList), а не сегментом (пачка 1, комм. 1);
 *  · фильтры: планшет — одной строкой (игры, лента турниров, статус в конце), телефон — две (игры и статус; лента — во всю ширину).
 *  ---
 *  Расписание («Матчи») движка v11 (15.12, лаба games-calendar v11; созвон 11.12, GS-016, GS-019; дирижёр 15.12: «переносим»). Как v10, правка одна:
 *  выбор игр — GamesFilter (мультивыбор, общий с «Турнирами») вместо сегмента одной игры; список — по выбранным играм.
 *  В фильтр контракта GoatScout (onFilterChange) discipline уходит, только если выбрана одна игра, иначе null — ⚠️ в контракте одна дисциплина, мультивыбор согласовать с GoatScout.
 *  Стенд GoatScout (src/review/DeliveryReview.tsx) остаётся на v10. Фильтр, вкладки, tabOf — из v10. Ниже — описание v10:
 */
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
import { useEffect, useState, useSyncExternalStore } from 'react'
import { Popover } from '@/atoms/Popover'
import { MenuRow } from '@/atoms/MenuList'
import { GamesFilter, gameSet, useGames } from '@/engine/common/GamesFilter'
import { Button } from '@/atoms/Button'
import { EmptyState } from '@/atoms/EmptyState'
import { LiveCard } from '@/engine/schedule/LiveCard'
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
import '../v10/SchedulePage.css'
import '../v11/SchedulePage.css'
import '../v13/SchedulePage.css'   // вид — v13
import { LiveDot } from '@/atoms/LiveDot'
import '@/engine/common/Surface/surface.css'
import { t } from '@/i18n'
import { FeedBar } from '@/engine/common/FeedBar'

import { defaultFilter, tabOf, TAB_STATUS, type ScheduleFilter } from '../v10/SchedulePage'
export { defaultFilter, tabOf, TAB_STATUS, type ScheduleFilter }

export type SchedulePageV11Props = {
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
  top?: ReactNode | ((list: SeriesView[], more: SeriesView[]) => ReactNode)   // 18.12: list — серии списка после фильтров; more — остальные «Live» и «Скоро» того же фильтра (баннер добирает ими до пяти), в «Итогах» пусто
}

const mq = typeof matchMedia === 'function' ? matchMedia('(max-width: 1199px)') : null
/** уже 1200 (планшет, телефон) */
const useNarrow = () => useSyncExternalStore((cb) => { mq?.addEventListener('change', cb); return () => mq?.removeEventListener('change', cb) }, () => !!mq?.matches)

export function SchedulePageV11({ view, filter, onFilterChange, onOpenSeries, onRetry, spoil, top }: SchedulePageV11Props) {
  const set = (p: Partial<ScheduleFilter>) => onFilterChange({ ...filter, ...p })
  const ready = view.kind === 'ready' ? view : null
  const all = ready?.series ?? []
  const gv = useGames(), gs = gameSet(gv)
  // выбор игр — общий; в контракт — одна игра или null. Турнир держим, пока его игра включена
  useEffect(() => {
    const d = gv.length === 1 ? gv[0] as Discipline : null
    const tour = filter.tournament_id ? all.find((x) => x.tournament.known && x.tournament.value.id === filter.tournament_id) : undefined
    const drop = !!tour && !gs.has(tour.discipline as GameId)
    if (d !== filter.discipline || drop) set({ discipline: d, ...(drop ? { tournament_id: null } : {}) })
  }, [gv.join()])   // eslint-disable-line react-hooks/exhaustive-deps
  const byGame = all.filter((s) => gs.has(s.discipline as GameId))
  const tours = [...new Map(byGame.flatMap((s) => (s.tournament.known ? [[s.tournament.value.id, s.tournament.value] as const] : []))).values()]
  const byTour = byGame.filter((s) => !filter.tournament_id || (s.tournament.known && s.tournament.value.id === filter.tournament_id))
  const count = (x: Tab) => byTour.filter((s) => tabOf(s) === x).length
  const list = byTour.filter((s) => tabOf(s) === filter.tab)
  const now = ready ? Date.parse(ready.now) : 0

  const gameBar = <GamesFilter />
  const tier = (n: number) => <span className={'schedule-page-tier schedule-page-tier--' + n} title={t('schedule:v10.tier', { n })}>{t('schedule:v10.tierShort', { n })}</span>
  const ribbon = <div className="schedule-page-ribbon">
    <Segment<string> size="sm" aria-label={t('schedule:v8.liveTours')} value={filter.tournament_id ?? ''} onChange={(v) => set({ tournament_id: v || null })}
      options={[{ value: '', label: t('schedule:v8.all') }, ...tours.map((x) => ({ value: x.id, title: `${x.name} · ${t('schedule:v10.tier', { n: x.tier })}`,
        label: <span className="schedule-page-ribbon__it"><span className="schedule-page-ribbon__num">{x.name}</span>{tier(x.tier)}</span> }))]} />
  </div>
  const narrow = useNarrow(), [menu, setMenu] = useState(false)
  const tabLabel = (x: Tab) => <span className="schedule-bar__t">{x === 'live' && count('live') > 0 && <LiveDot />}{TAB_LABELS[x]}<small>{kfmt(count(x))}</small></span>
  // уже 1200 — статус серой кнопкой со списком (v13)
  const tabs = narrow ? <Popover open={menu} onOpenChange={setMenu} align="end" label={t('schedule:v10.tabsAria')} className="schedule-page-menu"
      trigger={<Button variant="secondary" size="s" iconEnd="chevron-down" className="schedule-page-status">{tabLabel(filter.tab)}</Button>}>
      {(['live', 'soon', 'done'] as Tab[]).map((x) => <MenuRow key={x} label={tabLabel(x)} end="check" checked={x === filter.tab} onClick={() => { set({ tab: x }); setMenu(false) }} />)}
    </Popover>
    : <Segment<Tab> size="sm" width={92} className="schedule-page-tabs" aria-label={t('schedule:v10.tabsAria')} value={filter.tab} onChange={(x) => set({ tab: x })}
    options={(['live', 'soon', 'done'] as Tab[]).map((x) => ({ value: x, label: <span className="schedule-bar__t">{x === 'live' && count('live') > 0 && <LiveDot />}{TAB_LABELS[x]}<small>{kfmt(count(x))}</small></span> }))} />

  // связь — отдельно от игры: плашка над списком, время последнего кадра — из входа, в зоне входа
  const feedBar = ready && <FeedBar feed={ready.feed} timezone={ready.timezone} onRetry={onRetry} />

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
          {typeof top === 'function' ? top(list, filter.tab === 'done' ? [] : byTour.filter((s) => !list.includes(s) && tabOf(s) !== 'done')) : top}
          <div className="schedule-page-filter"><div className="schedule-page-row">{gameBar}{ribbon}{tabs}</div></div>
          {feedBar}
          <main className="spage__main">{body}</main>
        </div>
      </div>
      <SiteFooter />
    </div>
  )
}

export { SeriesRouteV10 as SeriesRouteV11 } from '../v10/SchedulePage'
