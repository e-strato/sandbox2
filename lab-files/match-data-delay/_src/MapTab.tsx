/** Копия вкладки карты v1 для лабы match-data-delay: секунда карты — снаружи (nowAt) */
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import type { MapData } from '@/match/data/maps'
import type { MatchCase, MatchState } from '@/match/state'
import { mapOf } from '@/match/data/gold'
import { seriesMatch } from '@/match/data/series'
import { useMapNow } from '@/match/data/clock'
import type { GraphLayers } from '@/engine/match/MapGraph'
import { MapGraph } from './MapGraph'   // 17.12: график движка (был запасной — графиком старого сайта)
import { MapTeams } from '@/engine/match/MapTeams'
import { MapDraft as EngineDraft } from '@/engine/match/MapDraft'   // 17.12: запасной драфт — движка, не старого сайта
import type { DraftPhase } from '@/engine/match/MapDraft'
import { Skeleton } from '@/atoms/Skeleton'
import { Loading, SkeletonLines, StatusError, type WidgetStatus } from '@/atoms/WidgetStatus'
import '@/engine/match/MapTab/v1/map-base.css'   // основа вкладки (перенесено из match/Map/v1/Map.css, 17.12 — старый сайт в архиве)
import '@/engine/match/MapTab/v1/MapTab.css'
import { t } from '@/i18n'

export type MapTabProps = {
  /** лаба: последняя пришедшая секунда карты — вместо своих часов */ nowAt?: number
  state: MatchState
  /** Номер карты серии (как value вкладки в шапке: 1…N). Не задан — карта состояния; другая — сыгранная: полный ряд, без live */
  map?: number
  /** Особый случай: nodata — нет данных о золоте; offline — нет ни данных, ни трансляции (только счёт по картам); announce / delayed / cancel — вкладки карты нет (null) */
  case?: MatchCase
  /** Высота вкладки, px. Не задана — до низа окна (−16), как в лабе: график растягивается, ниже 360 не ужимается. В «Нет данных» — по содержимому */
  height?: number
  /** Live: время идёт (×6, как в лабе). false — стоит (для сверки и снимков) */
  glide?: boolean
  /** Для историй: момент наведения при открытии */
  defaultMoment?: number | null
  /** Состояние данных: ready — как в лабе (по умолчанию) · loading — заглушка на месте графика и строки команд · error — «Не удалось загрузить» и «Повторить» */
  status?: WidgetStatus
  /** Нажали «Повторить» (status = error) */
  onRetry?: () => void
  /** Слои графика (настройки графика движка, 57-43); не задано — всё */
  layers?: Partial<GraphLayers>
  /** Другая версия графика и нижнего блока; не задано — график движка (engine/match/MapGraph) */
  Graph?: typeof MapGraph
  Teams?: typeof MapTeams
  /** Справа от графика — колонка (движок v4: лог событий, 53-39): получает карту, «сейчас» и момент, может поставить момент */
  Side?: (p: { map: MapData; now: number; moment: number | null; onMoment: (t: number | null) => void }) => ReactNode
  /** Пропсы графика сверху (движок v4: step — линия тиками) */
  graphProps?: Record<string, unknown>
  /** Драфт движка (engine/match/MapDraft v2): на «Драфте» и «Пиках готовы» сверху строка игроков, драфт под ней; драфт готов — по фазам (onPhase) место под график раскрывается внутри блока,
   *  драфт уходит за край блока. Высота блока — до низа окна с самого начала и не меняется. Не задан — драфт движка (engine/match/MapDraft) поверх графика */
  Draft?: (p: { state: MatchState; onPhase: (ph: DraftPhase) => void }) => ReactNode
  /** Фаза конца драфта — странице (кнопки графика — только когда график виден) */
  onDraftPhase?: (ph: DraftPhase) => void
}

/** Вкладка карты движка v1 (09.12, лаба match-draft v19; копия match/Map v1 — README: сайтовый компонент с правкой — копией в engine). Отличие — драфт движка v2 (проп Draft) и конец драфта в рамках блока.
 *  MapTab (не Map — не путать с JS Map). Вкладка карты страницы матча (главная колонка под шапкой): в центре — график золота (в драфте — драфт), под ним — команды с показателями.
 *  Держит «момент наведения» (секунда игры; null — «сейчас») и «сейчас» — отдаёт графику и нижнему блоку, чтобы они показывали одно и то же. */
export function MapTab({ nowAt, state: st, map, case: mcase = 'none', height, glide = true, defaultMoment = null, status = 'ready', onRetry, layers, Graph = MapGraph, Teams = MapTeams, Side, graphProps, Draft, onDraftPhase }: MapTabProps) {
  // «Нет данных» и «Нет трансляции» в лабе — всегда идущая карта (live; на первых 12′ — live12)
  const state: MatchState = mcase === 'nodata' || mcase === 'offline' ? (st === 'live12' ? 'live12' : 'live') : st
  const [moment, setMoment] = useState<number | null>(defaultMoment)
  const cfg = mapOf(state, map)
  const now = useMapNow(state, cfg.done ? cfg.t : nowAt ?? (glide ? undefined : cfg.t))
  const draft = state === 'draft' || state === 'pre0'
  const nodata = mcase === 'nodata'
  // драфт движка: на «Драфте» и «Пиках готовы» сверху строка игроков, драфт под ней; конец — по фазам драфта
  const flow = !!Draft && (st === 'draft' || st === 'pre') && mcase === 'none'
  const [ph, setPh] = useState<DraftPhase>('draft')
  const phase = (p: DraftPhase) => { setPh(p); onDraftPhase?.(p) }
  useEffect(() => { if (!flow) onDraftPhase?.('end') }, [flow])   // eslint-disable-line react-hooks/exhaustive-deps
  const heroesIn = ph !== 'draft' && ph !== 'ready'
  const graphRoom = ph === 'open' || ph === 'graph' || ph === 'end'
  useEffect(() => setMoment(defaultMoment), [state, map]) // eslint-disable-line react-hooks/exhaustive-deps
  // до низа окна — как в лабе (w-series WS_FILL): высота вкладки = окно − её верх − 16
  const root = useRef<HTMLElement>(null), [fill, setFill] = useState<number | null>(null)
  useLayoutEffect(() => { if (height != null) return; const upd = () => { const el = root.current; if (el) setFill(Math.max(560, innerHeight - el.getBoundingClientRect().top - window.scrollY - 16)) }
    // 01.12: шапка-обложка сжимается уже после переключения на карту — верх вкладки уезжает вверх, снизу оставалась пустота; пересчёт, когда страница меняет размер или заканчивается переход
    const ro = new ResizeObserver(upd); ro.observe(document.body)
    upd(); addEventListener('resize', upd); addEventListener('transitionend', upd); return () => { ro.disconnect(); removeEventListener('resize', upd); removeEventListener('transitionend', upd) } }, [height])
  // драфт готов: на «Герои выбраны» высота блока замирает (сколько было), с раскрытия — ровно до низа окна; место под график — всё, кроме строки игроков
  const [lock, setLock] = useState<number | null>(null), [teamsH, setTeamsH] = useState(0)
  useLayoutEffect(() => { if (!flow || ph === 'draft') { setLock(null); return }
    if (lock == null && root.current) setLock(root.current.offsetHeight)
    setTeamsH(root.current?.querySelector<HTMLElement>('.map-teams')?.offsetHeight ?? 0) }, [flow, ph])   // eslint-disable-line react-hooks/exhaustive-deps
  // анонс, перенос, отмена — карты нет, в лабе открыта только «Статистика»
  if (mcase === 'announce' || mcase === 'delayed' || mcase === 'cancel') return null
  if (status === 'loading') return (
    <section ref={root} className="map" style={{ height: height ?? fill ?? undefined }}>
      <Loading className="map__bd">
        <div className="map__stage map__skel"><Skeleton shape="block" height="100%" /></div>
        <SkeletonLines n={3} h={16} gap={16} widths={['100%', '70%', '85%']} />
      </Loading>
    </section>
  )
  if (status === 'error') return <section ref={root} className="map" style={{ height: height ?? fill ?? undefined }}><StatusError fill onRetry={onRetry} /></section>
  // нет ни данных, ни трансляции — только счёт по картам
  if (mcase === 'offline') { const sc = seriesMatch(state).score ?? [0, 0]
    return <section className="map"><div className="map__big"><b className="num">{sc[0]} : {sc[1]}</b><p>{t('match:map.offline')}</p></div></section> }
  return (
    <section ref={root} className={'map' + (nodata ? ' map--nodata' : '') + (flow ? ' map--draft-top' : '')} data-ph={flow ? ph : undefined}
      style={flow ? { minHeight: height ?? fill ?? undefined, height: graphRoom ? height ?? fill ?? undefined : ph === 'draft' ? undefined : lock ?? undefined, ['--map-graph-h' as string]: Math.max(240, (height ?? fill ?? 560) - teamsH) + 'px' }
        : { height: nodata ? undefined : height ?? fill ?? undefined }}>
      {nodata && <div className="map__note">{t('match:map.nodata')}</div>}
      <div className="map__bd">
        <div className={'map__row' + (Side ? ' has-side' : '')}>
        <div className="map__stage">
          <div className={'map__graph' + (draft && !flow ? ' is-off' : '')}>
            <Graph {...graphProps} state={state} map={map} case={mcase} layers={layers} now={now} moment={moment} onMoment={setMoment} />
          </div>
          <div className="map__draft">{Draft ? Draft({ state, onPhase: phase }) : <EngineDraft state={state} onPhase={phase} />}</div>
        </div>
        {Side && !draft && Side({ map: cfg.map, now, moment, onMoment: setMoment })}
        </div>
        <Teams state={state} moment={moment == null ? null : Math.max(0, moment)} now={Math.max(0, now)} map={map} case={mcase} heroes={flow ? heroesIn : undefined} />
      </div>
    </section>
  )
}
