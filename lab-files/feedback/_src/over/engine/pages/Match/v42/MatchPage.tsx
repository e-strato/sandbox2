/** Страница матча движка v42 (18.12; GoatScout PR №2, DESIGN-01-02, 02-01, 02-02): адрес — только настоящий, без подмены.
 *  · серии с таким ID нет — «Матч не найден» (было: открывалась другая серия);
 *  · карты с таким ID нет в серии — «Карта недоступна», показателей нет (было: открывалась текущая карта);
 *  · выбранная вкладка — в адресе (onMapChange: ID карты или OVERVIEW), обновление страницы её сохраняет;
 *  · связь с источником — плашкой FeedBar (устарело / нет связи), ошибка загрузки — «Повторить» (было: вечная загрузка);
 *  · CS2 и LoL — без блоков Dota 2 (статистика, прогнозы, MVP): их данных во входе нет; справа пусто — колонки нет, страница во всю ширину (дирижёр 18.12). Остальное — как v41. Откат — index.ts на v41. */
/** Страница матча движка v41 (17.12; лаба map-tabs v8, дирижёр 17.12: «переносим все три»):
 *  320-5 — вкладки карт по очереди: видно сыгранные + столько, сколько лидеру ещё нужно побед (Bo3 при 1:0 — Map 1, Map 2; при 1:1 — Map 3);
 *        серия кончилась — только сыгранные; до старта (и при переносе / отмене) переключателя нет совсем; первая вкладка — «Overview» (RU «О серии»);
 *        будущая карта — неактивная, перед названием замок без скважины (Icon lock-nokey).
 *  321-6 / 322-7 — «О серии» на SeriesStats v3 (без команд под никами, без «Патч 7.42»); 18.12 — v4: без «Превью серии».
 *  323-8 — внизу левой колонки блок «О матче A — B» (только на «О серии», не на вкладках карт — дирижёр 17.12): заголовок стилем «Команд» (--type-title-1), текст — шаблон из данных серии. Откат — index.ts на v40. */
/** Страница матча движка v40 (17.12, задача 327-12; лаба live-atoms v1, дирижёр: 1B): точка идущей карты во вкладках «Map N» — атом LiveDot;
 *  настройки графика (шестерёнка) — строки меню MenuRow с галочкой у включённого вместо системных флажков. Остальное — v38 + раскладка v39. Откат — index.ts на v39. */
/** Страница матча движка v38 (15.12, задача 312-3): серия — по ID из адреса (#/match/<seriesId>/<mapId>), данные — вход GoatScout
 *  тем же путём, что «Матчи» (снимок → контракт → адаптер → SeriesView; useSiteSchedule). Состояние страницы — по фазе серии, а не по ?state=.
 *  Шапка — MatchCover v4 (шапка v20): данные серии в центре, крошки «Матчи › турнир › A — B · дата, время», вкладки «О серии · Map N» — в обложке справа.
 *  Кнопки лога и настроек графика — строкой над картой (раньше — в полосе вкладок).
 *  Ниже обложки: график, лог, блок команд, драфт — карта серии из входа (источник карты, match/data/source.ts + from-contract.ts); «О серии», прогнозы, MVP —
 *  команды и игроки серии (источник серии, data/extras/match.ts), чего нет в контракте — там же с пометкой. Нет данных — заглушка, а не чужой матч.
 *  Идущая серия страницы (PARIVISION — Spirit) — подробный пример OpenDota, тот же матч. Остальное — как v37.
 *  ---
 *  Было v37 (09.12, лаба match-draft v19, задача 162-3): вкладка карты движка (engine/match/MapTab v1) с драфтом v2 — сверху строка игроков, драфт под ней;
 *  драфт готов — «Герои выбраны», герои у игроков, график раскрывается внутри блока. Кнопок «События» и «Настройки графика» нет, пока графика нет (дирижёр 09.12) — проявляются вместе с ним.
 *  Было v36 (03.12, лаба match-states-d v32, задача 195-1): шапка — MatchCover v3 — в центре состояние матча (до матча, идёт, завершён, драфт)
 *  и особые случаи до начала — задержка старта, ждём старта, перенос, отмена, замена на матч и на турнир — тоже в обложке (раньше особый случай — старой шапкой). Анонс и «нет данных» — как было.
 *  Было v35 (30.11): как v34, на вкладке карты в «Драфте» и «Пиках готовы» — стандартный драфт (engine/match/MapDraft v1, лаба match-draft v9; 181-14 … 184-17) на месте графика; блок команд v2 — позиции у ников до драфта. */
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useSideSticky } from '@/engine/common/useSideSticky'
import { SiteHeader } from '@/engine/common/SiteHeader'
import { MatchPageHeader } from '@/engine/common/PageHeader'
import { MatchCover, coverCase, coverOf } from '@/engine/match/MatchCover'   // v38: шапка v20 на данных серии
import { EnginePredictions } from '@/engine/match/Predictions'
import { MapTab } from '@/engine/match/MapTab'   // v37: вкладка карты движка — драфт v2, конец драфта в рамках блока
import { MapGraph } from '@/engine/match/MapGraph'   // v34: шкала каждые 5′, время карты на шкале (179-12, 174-7)
import { MapTeams } from '@/engine/match/MapTeams'
import { MapDraft, GRAPH_SHOWN, type DraftPhase } from '@/engine/match/MapDraft'   // v37: драфт v2   // v35: стандартный драфт (лаба match-draft v9, 181-14 … 184-17)   // v34: блок команд движка v1 (171-4 … 178-11), вход в «Разбор»
import { Razbor, RazborProvider, useRazbor } from '@/engine/match/Razbor'   // v34: сайдбар «Разбор» на месте правой колонки (180-13)
import { EventLog } from '@/engine/match/EventLog'
import { SeriesStats } from '@/engine/match/SeriesStats'
import { MatchMedia } from '@/engine/match/MatchMedia'   // 26.11, 138-17 (лаба match-26 v48): медиа матча — под прогнозами
import { statsStarted } from '@/match/data/stats'  // до матча — один прогноз «до серии» (лаба match-series-stats v28)
import '../v38/MatchPage.css'   // вид — v38
import '../v39/MatchPage.css'   // планшет одной колонкой — v39
import '../v40/MatchPage.css'   // v40: настройки графика на MenuRow
import '../v41/MatchPage.css'   // v41: блок «О матче»
import './MatchPage.css'   // v42: «не найден» / «недоступна»
import { EmptyState } from '@/atoms/EmptyState'
import { FeedBar } from '@/engine/common/FeedBar'
import { linkOf } from '@/engine/match/hold'
import { Mvp } from '@/match/Mvp'
import { GRAPH_LAYERS, type GraphLayers } from '@/engine/match/MapGraph'
import { Popover } from '@/atoms/Popover'
import { Button } from '@/atoms/Button'
import { Icon } from '@/atoms/Icon'
import { LiveDot } from '@/atoms/LiveDot'
import { MenuGroup, MenuRow } from '@/atoms/MenuList'
import type { DataStatus } from '@/engine/common/DataTime'
import { SERIES_BY_STATE } from '@/match/data/series'
import { setLive, useFb } from '~lab/store'   // лаба feedback
import { FeedbackCard, FeedbackPanel, inSide } from '~lab/Feedback'
import type { MatchCase, MatchState, Viewer } from '@/match/state'
import '@/pages/Match/index.css'   // сверка ДС 04.12: стили Match — через index.css
import '@/engine/common/Surface/surface.css'   // v32: один фон #0F0F0F без рамок (лаба widget-black v16, дирижёр 20.11)
import { EntityHrefProvider, type EntityHref } from '@/atoms/EntityTag'
import { CellTagsProvider } from '@/common/Table/Cell'  // v30: команды, игроки, турнир, герои — тегами (лаба entity-tags v15, дирижёр 20.11)
import { t, tdb } from '@/i18n'
import { Segment, type SegmentOption } from '@/atoms/Segment'
import { TeamLogo } from '@/atoms/TeamLogo'
import { Skeleton } from '@/atoms/Skeleton'
import { useSiteSchedule } from '@/engine/schedule/site-data'
import type { Feed, SeriesView } from '@/engine/schedule/model'
import { PAGE_LIVE_ID } from '@/engine/schedule/liveData'
import { mapSourceOf } from '@/match/data/from-contract'
import { mapSource, setMapSource, seriesSource, setSeriesSource } from '@/match/data/source'
import { seriesSourceOf } from '@/data/extras/match'

/** Вкладка «О серии» в адресе — когда идёт карта: без неё адрес серии открывает текущую карту */
export const OVERVIEW = 'overview'

export type MatchPageProps = {
  /** Открыли вкладку — ID карты (или OVERVIEW) для адреса; undefined — адрес самой серии */ onMapChange?: (seriesId: string, mapId: string | undefined) => void
  /** ID серии из адреса; нет — по state (старые ссылки «?state=…»), иначе идущая серия страницы */ seriesId?: string; /** старая ссылка без ID: live / post / pre0 / draft */ state?: string; /** ID карты из адреса — открыть её вкладку */ mapId?: string
  /** «Матчи» в крошках */ matchesHref?: string; /** v31 (лаба event-log v5, созвон 20.11: 71-10, 72-11; дирижёр 20.11): лог событий EventLog v4 — справа от графика и закрыт по умолчанию;
 *  вкладки «О серии · карты» — слева, по ширине текста; кнопки лога и настроек графика — справа; на телефоне лог под графиком во всю ширину, без рамок и полей.
 *  Остальное — как v30. */
/** Куда ведут теги (v30, лаба entity-tags v15) */ entityHref?: EntityHref; viewer?: Viewer; /** демо: live-данные вовремя / задерживаются / пропали */ data?: DataStatus }

const ALL: GraphLayers = { fights: true, objects: true, forecast: true, fill: true }

/** v29 (лаба engine-header, дирижёр 20.11; созвон 20.11, 64-3 … 70-9): общая шапка страницы PageHeader v2 — блоком над главной колонкой,
 *  прогнозы справа — своей колонкой с самого верха (65-4); не сжимается и не липнет (64-3). Остальное — как v28.
 *  v28 (дирижёр 19.11 «заезжает под название»): шапка сжата в строку — правая колонка (прогнозы) прилипает ниже строки, а не под ней. Остальное — как v27.
 */
const NO_HREF: EntityHref = () => undefined

/** Матч движка v34 (30.11, лаба match-adv v34; созвон 30.11, задачи 171-4 … 180-13): вкладка карты — график движка v1 (шкала времени каждые 5′, время карты — плашкой на шкале)
 *  и блок команд движка v1 (фраги по центру, перевес с краю, светофор позиций, линии, «U», возрождение, рейтинги до карты); клик по команде или игроку —
 *  сайдбар «Разбор» на месте правой колонки (SidePanel, тот же, что у дня на «Турнирах»); у вкладок серии и кнопок графика — отступ 12 со всех сторон. Остальное — как v33.
 *  Было v33 (27.11, лаба page-banner v33, дирижёр 27.11): шапка — MatchCover v1 (обложка: при заходе крупная, при прокрутке прилипает и сжимается; на вкладках карт — сразу маленькая, крупная — только «О серии»).
 *  Особый случай (перенесён, отменён, нет данных) и телефон (≤ 799; в лабе не сделан) — прежняя шапка MatchPageHeader. Остальное — как v32.
 *  Было v32 — как v31, виджеты, главная колонка, прогнозы и шапка — один фон #0F0F0F без рамок (engine/common/Surface; лаба widget-black v16, дирижёр 20.11). */
/** Фаза серии → состояние страницы и особый случай (блоки ниже обложки пока рисуют пример по ним) */
export function pageState(s: SeriesView): { state: MatchState; case: MatchCase } {
  const ph = s.phase
  const sub = s.roster.known ? s.roster.value.find((r) => r.sub)?.sub : undefined
  switch (ph.kind) {
    case 'scheduled': return { state: 'pre0', case: ph.notice?.kind === 'delayed' ? 'startDelay' : ph.notice?.kind === 'waiting' ? 'waiting' : sub ? (sub.kind === 'standin' ? 'subTour' : 'subMatch') : 'none' }
    case 'postponed': return { state: 'pre0', case: 'delayed' }
    case 'cancelled': case 'forfeit': return { state: 'pre0', case: 'cancel' }
    case 'draft': return { state: 'draft', case: 'none' }
    case 'live': case 'between_maps': return { state: 'live', case: 'none' }
    case 'finished': return { state: 'post', case: 'none' }
  }
}

/** Номер карты, которую серия сейчас играет (драфт или идёт); нет — 0 («О серии») */
const curMap = (s: SeriesView) => (s.phase.kind === 'live' || s.phase.kind === 'draft' ? s.map?.number ?? (s.score.known ? s.score.value[0] + s.score.value[1] + 1 : 1) : 0)

/** v41, 320-5: сколько вкладок карт видно — сыграно + сколько побед ещё нужно лидеру (столько карт серия точно сыграет); серия кончилась — только сыгранные */
function visibleMaps(s: SeriesView): number {
  const bo = s.bestOf.known ? s.bestOf.value : Math.max(1, s.maps?.length ?? 1), win = Math.ceil(bo / 2)
  const [a, b] = s.score.known ? s.score.value : [0, 0], played = a + b
  if (s.phase.kind === 'finished') return Math.max(1, Math.min(bo, played))
  return Math.min(bo, played + win - Math.max(a, b))
}

/** v41, 320-5: до старта серии (а также перенос, отмена, техпоражение) переключателя нет */
const hasTabs = (s: SeriesView) => s.phase.kind === 'draft' || s.phase.kind === 'live' || s.phase.kind === 'between_maps' || s.phase.kind === 'finished'

/** Вкладки серии: «Overview» и карты по очереди; у сыгранной — лого победителя, у идущей — точка Live, будущая — замок без скважины */
function tabOptions(s: SeriesView, /** данные не приходят — точка Live не мигает */ still = false): SegmentOption<number>[] {
  const cur = curMap(s)
  return [{ value: 0, label: t('pages:match.overview') }, ...Array.from({ length: visibleMaps(s) }, (_, k): SegmentOption<number> => {
    const n = k + 1, done = s.maps?.find((m) => m.number === n), mt = `Map ${n}`
    if (done?.winner.known) return { value: n, label: <span className="match-page__tab"><TeamLogo team={done.winner.value.id} size={16} />{mt}</span> }
    if (n === cur) return { value: n, label: <span className="match-page__tab">{s.phase.kind === 'live' && !still ? <LiveDot /> : <i className="match-page__dot" />}{mt}</span> }
    // сыграна, но победителя во входе нет (у идущей серии список карт бывает пуст) — обычная вкладка
    const played = cur ? n < cur : n <= (s.score.known ? s.score.value[0] + s.score.value[1] : 0)
    if (played) return { value: n, label: mt }
    // будет сыграна, но ещё не началась — не открывается: замок без скважины перед названием и подсказка (лаба map-tabs v6)
    return { value: n, disabled: true, tip: `${mt} · ${t('match:header.lockTip').toLowerCase()}`, label: <span className="match-page__tab"><Icon name="lock-nokey" size={12} />{mt}</span> }
  })]
}

/** v41, 323-8: «О матче A — B» внизу страницы — описание серии из её данных; соперник не определён — блока нет */
function MatchAbout({ s }: { s: SeriesView }) {
  const [A, B] = s.teams
  if (!A.known || !B.known) return null
  const a = A.value.name, b = B.value.name
  const lines = [
    s.bestOf.known && s.tournament.known ? t('pages:match.aboutSeries', { a, b, bo: s.bestOf.value, tour: s.tournament.value.name }) : '',
    s.stage.known ? t('pages:match.aboutStage', { stage: tdb(s.stage.value) }) : '',
    s.discipline === 'dota2' ? t('pages:match.aboutPage') : '',   // про драфт и график золота — только Dota 2
  ].filter(Boolean)
  return <section className="match-about"><h2>{t('pages:match.aboutTitle', { a, b })}</h2><p>{lines.join(' ')}</p></section>
}

/** Вместо содержимого: чего нет и куда идти */
function Missing({ title, hint, action }: { title: string; hint?: string; action: ReactNode }) {
  return <section className="match-missing"><EmptyState size="lg" title={title} hint={hint} />{action}</section>
}

/** Серия по ID — из того же входа, что «Матчи»; такой нет — «Матч не найден», другую не подставляем */
export function MatchPage({ seriesId, state: want, mapId, matchesHref, viewer = 'in', data = 'ok', entityHref, onMapChange }: MatchPageProps) {
  const view = useSiteSchedule()
  const shell = (body: ReactNode) => (
    <div className="mpage mpage--engine eng-surface match-page"><SiteHeader active="matches" viewer={viewer} /><section className="mpage__body">{body}</section></div>)
  const retry = () => location.reload()
  if (view.kind === 'loading') return shell(<Skeleton shape="block" height={200} />)
  if (view.kind === 'error') {
    // вход не прошёл проверку — повтор не поможет
    const bad = view.code === 'contract' || view.code === 'version'
    return shell(<Missing title={t(bad ? 'pages:match.invalid' : 'pages:match.loadError')} action={bad ? null : <Button variant="secondary" size="s" onClick={retry}>{t('schedule:v10.retry')}</Button>} />)
  }
  // без ID — старая ссылка «?state=…»: идущая серия страницы для live, иначе первая серия с той же фазой
  const byState = (L: SeriesView[]) => (want && want !== 'live' && want !== 'live12' ? L.find((x) => x.id !== PAGE_LIVE_ID && x.teams.every((k) => k.known) && pageState(x).state === want) : undefined)
  const s = seriesId ? view.series.find((x) => x.id === seriesId) : byState(view.series) ?? view.series.find((x) => x.id === view.selectedId) ?? view.series[0]
  if (!s) return shell(<Missing title={t('pages:match.notFound')} hint={seriesId ? t('pages:match.notFoundHint', { id: seriesId }) : undefined}
    action={matchesHref ? <Button variant="secondary" size="s" href={matchesHref}>{t('pages:match.toMatches')}</Button> : null} />)
  return <MatchSeries key={s.id} s={s} now={view.now} tz={view.timezone} feed={view.feed} onRetry={retry} mapId={mapId} matchesHref={matchesHref} viewer={viewer} data={data} entityHref={entityHref} onMapChange={onMapChange} />
}

function MatchSeries({ s, now, tz, feed, onRetry, mapId, matchesHref, viewer, data, entityHref, onMapChange }: { s: SeriesView; now: string; tz: string; feed: Feed; onRetry: () => void } & Omit<MatchPageProps, 'seriesId'>) {
  const { state, case: mcase } = pageState(s)
  // карта серии из входа → блоки карты (график, команды, лог) показывают её; идущая серия страницы — пример тот же матч, только подробнее (OpenDota)
  const src = useMemo(() => (s.id === PAGE_LIVE_ID ? null : mapSourceOf(s)), [s])
  setMapSource(src)   // в рендере: блоки ниже читают источник своим рендером
  // серия — блокам примера (прогнозы, MVP, «О серии»): команды, турнир, счёт этой серии; идущая серия страницы — пример тот же матч; соперник не определён — null
  const pageLive = s.id === PAGE_LIVE_ID
  const ser = useMemo(() => (pageLive ? null : seriesSourceOf(s)), [s, pageLive])
  setSeriesSource(ser)
  // уходим — снимаем только свой источник: новая страница (другой матч) могла уже поставить свой
  useEffect(() => () => { if (mapSource() === src) setMapSource(null) }, [src])
  useEffect(() => () => { if (seriesSource() === ser) setSeriesSource(null) }, [ser])
  const dota = s.discipline === 'dota2'   // данных карт и статистики CS2 и LoL во входе нет — блоков Dota у них не показываем
  const own = dota && (pageLive || !!ser)   // блоки примера (прогнозы, MVP, «О серии») показывают эту серию
  const cur = curMap(s)
  const fromUrl = mapId ? s.maps?.find((m) => m.id === mapId)?.number ?? (s.map?.id === mapId ? s.map.number : undefined) : undefined
  // карта из адреса: её вкладка; нет такой в серии — NO_MAP («Карта недоступна»); без карты — текущая
  const [tab, setTabNow] = useState(!mapId ? cur : mapId === OVERVIEW ? 0 : fromUrl ?? NO_MAP)
  const setTab = (n: number) => {
    setTabNow(n)
    onMapChange?.(s.id, n === 0 ? (cur ? OVERVIEW : undefined) : s.map?.number === n ? s.map.id : s.maps?.find((m) => m.number === n)?.id)
  }
  const [layers, setLayers] = useState<GraphLayers>(ALL)
  const [step, setStep] = useState(false)
  const [log, setLog] = useState(false)   // v31, 71-10: лог закрыт по умолчанию
  const [draftPh, setDraftPh] = useState<DraftPhase>('end')   // v37: пока графика нет — кнопок графика нет
  const graphWait = tab !== 0 && !GRAPH_SHOWN.includes(draftPh)
  const live = state === 'live12' || state === 'live'
  // карта идёт — связь показываем в счёте и на графике; в остальных фазах — плашкой FeedBar
  const link = live && dota ? linkOf(feed, now) : null
  // справа нечего показать (CS2, LoL, соперник не определён) — колонки нет, главная во всю ширину; «Карта недоступна» — колонка остаётся: иначе по «К серии» шапка прыгала бы
  // отменена или тех. решение — ставить не на что: прогнозов нет
  const off = s.phase.kind === 'cancelled' || s.phase.kind === 'forfeit'
  const hasSide = (own && !off) || tab === NO_MAP
  // лаба feedback: что приложить к отзыву; форма — на месте правой колонки (у CS2 и LoL колонка появляется вместе с формой)
  const fb = useFb(), fbOn = fb.open && inSide, fbCard = document.body.dataset.v === 'v1'
  const fbName = (x: SeriesView['teams'][number]) => (x.known ? x.value.name : 'Определится')
  setLive({ series_id: s.id, map_id: tab > 0 ? (s.map?.number === tab ? s.map.id : s.maps?.find((m) => m.number === tab)?.id) ?? null : null, title: s.teams.map(fbName).join(' — '), map: tab > 0 ? 'Карта ' + tab : null, discipline: s.discipline, data_at: feed.observedAt.known ? String(feed.observedAt.value) : null })
  const side = useSideSticky()   // 25.11, 112-5 (лаба header-stick v31): правая колонка — как на всех страницах движка
  const settings = (<>
    {tab !== 0 && !graphWait && <>
    <Button variant="ghost" size="s" iconOnly className={'match-page-set__button match-page-log' + (log ? ' is-on' : '')} title={log ? t('pages:match.hideEvents') : t('pages:match.showEvents')} aria-label={t('pages:match.events')} aria-pressed={log} onClick={() => setLog((v) => !v)}><Icon name="list" /></Button>
    <Popover label={t('pages:match.graphSettings')} align="end" className="match-page-set" trigger={
      <Button variant="ghost" size="s" className="match-page-set__button" title={t('pages:match.graphSettings')} aria-label={t('pages:match.graphSettings')} icon="settings" />}>
      {/* v40 (лаба live-atoms 1B): слои графика — строками меню с галочкой у включённого (MenuRow), не системными флажками */}
      <MenuGroup title={t('pages:match.onGraph')}>
        {GRAPH_LAYERS.map((l) => <MenuRow key={l.key} label={l.label} end="check" checked={layers[l.key]} onClick={() => setLayers((q) => ({ ...q, [l.key]: !q[l.key] }))} />)}
        <MenuRow label={t('pages:match.stepLine')} end="check" checked={step} onClick={() => setStep(!step)} />
      </MenuGroup>
    </Popover>
    </>}
  </>)
  const tabs = hasTabs(s) ? <Segment size="tabs" className="match-page__tabs" aria-label={t('pages:match.series')} options={tabOptions(s, !!link)} value={tab} onChange={setTab} /> : undefined
  // телефон: обложки нет (MatchPageHeader), вкладки — строкой под ней; кнопки — в график (снизу слева)
  const root = useRef<HTMLDivElement>(null)
  const [phone, setPhone] = useState(() => typeof matchMedia !== 'undefined' && matchMedia('(max-width: 799px)').matches)
  useEffect(() => { const q = matchMedia('(max-width: 799px)'), f = () => setPhone(q.matches); q.addEventListener('change', f); return () => q.removeEventListener('change', f) }, [])
  const [fab, setFab] = useState<HTMLElement | null>(null)
  useLayoutEffect(() => {
    if (!phone || tab === 0) { setFab(null); return }
    const g = root.current?.querySelector('.map__stage .map-graph'); if (!g) { setFab(null); return }
    const d = document.createElement('div'); d.className = 'match-page-fab'; g.appendChild(d); setFab(d)
    return () => d.remove()
  }, [phone, tab, state, mcase])
  // у вкладки нет данных: не пример (не идущая серия страницы), карта не из входа и это не драфт — заглушка вместо чужого матча
  const noData = tab !== 0 && !pageLive && !(src && tab === src.n)
  // телефон: обложки со значком нет — связь видна только на графике текущей карты; графика нет — плашка FeedBar остаётся
  const graphHere = tab === cur && !graphWait && !noData && !src?.noGold
  const mapOf = tab === cur || cur === 0 && tab === SERIES_BY_STATE[state].cur ? undefined : tab
  return (
    <EntityHrefProvider value={entityHref ?? NO_HREF}><CellTagsProvider><RazborProvider state={state} map={mapOf ?? null}>
    <div ref={root} className={'mpage mpage--engine eng-surface match-page mpage--engine2' + (live && data === 'lost' ? ' match-page--lost' : '') + (link?.kind === 'nodata' && tab === cur ? ' match-page--nodata' : '') + (graphWait ? ' match-page--graph-wait' : '')}>
      <SiteHeader active="matches" viewer={viewer} />
      <section className="mpage__body">
        <div className={'mpage__cols' + (hasSide || fbOn ? '' : ' match-page__cols--full')}>
          <div className="match-page__col">
          {coverCase(mcase) && !phone ? <MatchCover data={coverOf(s, now, tz, link)} tabs={tabs} matchesHref={matchesHref} small={tab !== 0} /> : <><MatchPageHeader state={state} case={mcase} />{tabs && <div className="match-page__phone-tabs">{tabs}</div>}</>}
          {(!link || (phone && !graphHere)) && <FeedBar feed={feed} timezone={tz} onRetry={onRetry} />}
          <div className="mpage__main">
            {tab > 0 && !phone && !noData && <div className="match-page__tools">{settings}</div>}
            {fab && createPortal(settings, fab)}
            {tab === NO_MAP ? <Missing title={t('pages:match.mapMissing')} hint={t('pages:match.mapMissingHint', { id: mapId })} action={<Button variant="secondary" size="s" onClick={() => setTab(0)}>{t('pages:match.toSeries')}</Button>} />
              : tab === 0 && !dota ? <Missing title={t('pages:match.noGameStats')} hint={t('pages:match.noGameStatsHint')} action={null} />
              : tab === 0 ? (own ? <SeriesStats state={state} /> : <section className="map"><div className="map__big"><p>{t('match:map.noTeams')}</p></div></section>) : noData ? <section className="map"><div className="map__big"><p>{t('match:map.noContract')}</p></div></section> : <MapTab state={state} case={mcase} layers={layers} Graph={MapGraph} Teams={MapTeams} Draft={(p) => <MapDraft {...p} case={mcase} />} onDraftPhase={setDraftPh} glide={!(link && tab === cur)} graphProps={{ step, link: tab === cur ? link : null, paused: tab === cur && !!s.map?.paused }} Side={log ? (p) => <EventLog {...p} /> : undefined} map={mapOf} />}
          </div>
          {fbCard && !hasSide && !fbOn && <FeedbackCard />}
          {tab === 0 && <MatchAbout s={s} />}   {/* 17.12 дирижёр: «О матче» — только на «О серии», на вкладках карт его нет */}
          </div>
          {fbOn && <aside className="mpage__side"><FeedbackPanel /></aside>}
          {hasSide && <aside className="mpage__side" ref={side} style={fbOn ? { display: 'none' } : undefined}>
            <SideOrRazbor>
              {tab !== NO_MAP && own && !off && (live || !statsStarted(state)) && <EnginePredictions state={state} />}
              {tab !== NO_MAP && own && state === 'post' && <Mvp state={state} viewer={viewer} icon />}
              {tab !== NO_MAP && pageLive && <MatchMedia state={state} />}   {/* медиа — выдуманные карточки матча примера; у других серий блока нет (data/extras/match.ts) */}
              {fbCard && <FeedbackCard />}
            </SideOrRazbor>
          </aside>}
        </div>
      </section>
    </div>
    </RazborProvider></CellTagsProvider></EntityHrefProvider>
  )
}

/** Вкладка, когда карты из адреса в серии нет: ни одна не выбрана */
const NO_MAP = -1

/** v34, 180-13: открыт «Разбор» — он на месте колонки (виджеты не размонтируются, только прячутся); закрыт — колонка как была.
 *  Обёртка виджетов — .mpage34-keep: отступ «колонка вровень с первым блоком» (--layout-aside-top) ставится её первому виджету. */
function SideOrRazbor({ children }: { children: ReactNode }) {
  const rz = useRazbor()
  const on = !!rz?.stack.length
  return <>{on && <Razbor />}<div className="match-page-keep" style={on ? { display: 'none' } : { display: 'contents' }}>{children}</div></>
}
