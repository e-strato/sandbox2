/** Расписание («Матчи») движка v9 (08.12; лабы «(A) Главная — живые карточки» v87 и «(A) Карточка матча — состояния» v3; созвоны 07.12 и 08.12; дирижёр 08.12: «переносить в продукт»).
 *  Как v8, правки:
 *  · карточка матча — LiveCard v1 (вместо MatchCard v2): справа по состоянию — время старта, драфт, график; одна высота 242;
 *  · «Новостей» справа нет — карточки на всю ширину (созвон 07.12, 213-7);
 *  · сверху — баннер «Главные матчи» TopBanner v1 (вместо «Топ-матчей» TopSlider; лаба «(B) Главная — баннер топ-матча» v50, Claude-B);
 *  · в лайве — матч с настоящими данными страницы матча (PARIVISION — Spirit, Map 3; время карты бежит) и ‼️ выдуманные матчи лабы «Главная — живые карточки»
 *    (идут, драфт, до матча, завершён — liveData.useLiveDemo); матчи расписания — до матча (время старта; ‼️ составы — пример) или завершён (счёт серии; данных карт нет — «Нет данных»).
 *  ‼️ Турниры CS2 и LoL и часть турниров Dota 2 в ленте — пример (в базе их нет); матчи — только Dota 2. */
import { SiteFooter } from '@/engine/common/SiteFooter'
import { useEffect, useMemo, useRef, useState } from 'react'
import { SiteHeader } from '@/engine/common/SiteHeader'
import { Segment } from '@/atoms/Segment'
import { Button } from '@/atoms/Button'
import { EmptyState } from '@/atoms/EmptyState'
import { Popover } from '@/atoms/Popover'
import { Icon } from '@/atoms/Icon'
import type { Viewer } from '@/match/state'
import { EntityHrefProvider, type EntityHref } from '@/atoms/EntityTag'
import { CellTagsProvider } from '@/common/Table/Cell'
import { DB } from '@/data/db'
import { LiveCard } from '@/engine/schedule/LiveCard'
import { fromSchedule, useLiveMatchPage, isPageLive, useLiveDemo, clock, type LiveMatch, type LiveCase } from '@/engine/schedule/liveData'
import { TopBanner } from '@/engine/schedule/TopBanner/v2/TopBanner'   // закреплено: index указывает на v5 с другими свойствами
import { wallPool } from '@/engine/schedule/TopBanner/v1/demo'
import { TAB_LABELS } from '@/engine/schedule/ScheduleBar'
import { GameIcon } from '@/engine/schedule/GameIcon'
import { GamesChips } from '~lab/kit/GamesFilter'
import { gameSet, PLACE, useGames, VN } from '~lab/kit/games'
import { GamesFilter } from '~lab/kit/GamesFilter/v1/GamesFilter'
import { useGames as useGamesV1 } from '~lab/kit/GamesFilter/v1/games'
import { allMatches, allTours, listOf, countOf, kfmt, hm, gameOf, GAMES, type Tab, type PageState, type SchedMatch, type GameId } from '@/engine/schedule/data'
import { Mark, type Tour } from '@/engine/tournaments/Calendar'
import { fitLogo, loadRealRows, tourRows, type TourRow } from '@/engine/tournaments/data'
import '@/engine/common/SiteHeader/index.css'   // сверка ДС 04.12: стили SiteHeader — через index.css
import '@/engine/schedule/ScheduleBar/index.css'   // сверка ДС 04.12: стили ScheduleBar — через index.css
import '../SchedulePage.css'
import '../v8/SchedulePage.css'
import './SchedulePage.css'   // v9: одна колонка, между карточками — отступ раскладки
import '@/engine/common/Surface/surface.css'   // п. 13: поля карточки матча и «Новостей»
import { t } from '@/i18n'

/** Игры: Dota 2, CS2, LoL (Valorant и Mobile Legends на старте не будет) */
const G = GAMES.filter((g) => g.id === 'dota2' || g.id === 'cs2' || g.id === 'lol')
const key = (n: string) => n.replace(/\bIV\b/g, '4').replace(/\bIII\b/g, '3').replace(/\bII\b/g, '2').toLowerCase().replace(/season|series|s(?=\d)/g, '').replace(/[^a-z0-9]/g, '')
const NO_HREF: EntityHref = () => undefined
/** ‼️ пример: идущие на «сегодня» базы (21.08) турниры, которых в базе нет — [игра, название, начало, конец, тир] */
const EX: [GameId, string, string, string, 1 | 2 | 3 | 4][] = [
  ['dota2', 'Esports World Cup 2026', '2026-08-14', '2026-08-24', 1], ['dota2', 'FISSURE Universe Episode 7', '2026-08-18', '2026-08-30', 2], ['dota2', 'CCT Dota 2 Series 6', '2026-08-19', '2026-08-28', 3],
  ['dota2', 'EPL World Series: SEA S20', '2026-08-10', '2026-08-29', 3], ['dota2', 'Ultras Dota Pro League', '2026-08-05', '2026-09-02', 4], ['dota2', 'Destiny League 9', '2026-08-16', '2026-08-31', 4],
  ['cs2', 'IEM Cologne 2026', '2026-08-12', '2026-08-25', 1], ['cs2', 'CS2 Major Autumn 2026', '2026-08-18', '2026-09-06', 1], ['cs2', 'CS2 Pro League S24', '2026-08-14', '2026-09-27', 2],
  ['cs2', 'CCT Season 3 Europe', '2026-08-17', '2026-08-29', 3], ['cs2', 'CS2 Challenger Cup 7', '2026-08-20', '2026-08-30', 3], ['cs2', 'CS2 Open Qualifier 12', '2026-08-19', '2026-08-26', 4],
  ['lol', 'LEC Summer 2026 Finals', '2026-08-20', '2026-09-07', 1], ['lol', 'LCK Summer 2026', '2026-08-12', '2026-08-31', 2], ['lol', 'LPL Summer 2026', '2026-08-15', '2026-09-06', 2],
  ['lol', 'LCS Summer 2026', '2026-08-09', '2026-08-30', 2], ['lol', 'NACL Summer 2026', '2026-08-18', '2026-09-20', 3]]
const exRows = (): Tour[] => EX.map(([game, name, from, to, tier]) => ({ id: 'ex-' + key(name), name, short: name, game, tier, from, to, ex: true, state: 'live', where: null, prize: 0, stage: null, stages: [], teams: [], rosters: null, page: false, stub: true }))
const ALL0 = () => allMatches()
const flip = <T,>(s: Set<T>, x: T) => { const n = new Set(s); if (n.has(x)) n.delete(x); else n.add(x); return n }

export type SchedulePageV9Props = {
  entityHref?: EntityHref
  state?: PageState
  viewer?: Viewer
  tab?: Tab
  /** Игра в начале; 'all' — все */
  game?: GameId | 'all'
  matchHref?: (m: SchedMatch) => string | undefined
}

export function SchedulePageV9({ state = 'ok', viewer = 'in', tab: tab0 = 'live', matchHref, entityHref }: SchedulePageV9Props) {
  const [st, setSt] = useState<PageState>(state)
  const [tab, setTab] = useState<Tab>(tab0)
  // лаба games-calendar: игры — общий выбор на все страницы (GS-016, GS-019); v10 — компонент GamesFilter v1 (свой выбор, gs-games). VN — на всю страницу один, порядок хуков не меняется
  const gv = VN >= 10 ? useGamesV1() : useGames()
  const [pick, setPick] = useState<string | null>(null)       // турнир в ленте
  const [tOff, setTOff] = useState<Set<number>>(new Set())    // снятые тиры
  const [off, setOff] = useState<Set<string>>(new Set())       // снятые турниры
  const [nowMs, setNowMs] = useState(() => DB().now())   // для отсчёта до матча — тикает раз в секунду
  useEffect(() => { const h = setInterval(() => setNowMs((x) => x + 1000), 1000); return () => clearInterval(h) }, [])
  const liveM = useLiveMatchPage(ALL0().find(isPageLive))
  // ‼️ выдуманные матчи лабы (кроме f-1 — это тот же PARIVISION — Spirit, что и настоящий)
  const DEMO = useLiveDemo(useMemo(() => DB().now(), [])).filter((m) => m.id !== 'f-1')
  const tabOfL = (m: LiveMatch): Tab => (m.state === 'live' || m.state === 'draft' ? 'live' : m.state === 'done' ? 'done' : 'soon')
  useEffect(() => setSt(state), [state])
  useEffect(() => setTab(tab0), [tab0])
  const games = useMemo(() => gameSet(gv), [gv])
  const ALL = useMemo(() => allMatches(), [])
  const T = useMemo(() => allTours(), [])
  const [rows, setRows] = useState<TourRow[]>([])
  useEffect(() => { loadRealRows().then((r) => setRows([...r, ...tourRows().filter((x) => x.stub && x.tier <= 2 && !r.some((y) => key(y.name) === key(x.name))).map((x) => ({ ...x, logo: fitLogo(x.logo) }))])) }, [])
  const nowIso = new Date(DB().now()).toISOString(), now = nowIso.slice(0, 10)
  /** идущие сейчас турниры всех трёх игр — по тиру, потом по началу */
  const live = useMemo<Tour[]>(() => [...rows.map((x) => ({ ...x, game: 'dota2' as GameId })), ...exRows().filter((x) => !rows.some((y) => key(y.name) === key(x.name)))]
    .filter((x) => x.from <= now && x.to >= now).sort((a, b) => a.tier - b.tier || a.from.localeCompare(b.from)), [rows, now])
  const mine = live.filter((x) => games.has(x.game) && !tOff.has(x.tier))
  const shownT = mine.filter((x) => !off.has(x.id))
  useEffect(() => { if (pick && !shownT.some((x) => x.id === pick)) setPick(null) }, [pick, shownT])

  const tourName = (id: string) => T.find((x) => x.id === id)?.name ?? ''
  const okTour = (m: SchedMatch) => { const r = live.find((x) => key(x.name) === key(tourName(m.tour))); return !r || (!off.has(r.id) && !tOff.has(r.tier)) }
  const pickName = pick ? key(live.find((x) => x.id === pick)?.name ?? '') : ''
  const M = ALL.filter((m) => games.has(gameOf(m))).filter(okTour).filter((m) => !pick || key(tourName(m.tour)) === pickName)
  // выдуманные — только Dota 2, по турниру из ленты, без «идущих» при «ничего не идёт», нет — при «матчей нет»
  const D = st === 'empty' || !games.has('dota2') ? [] : DEMO.filter((m) => !(st === 'nolive' && tabOfL(m) === 'live')).filter((m) => !pick || key(tourName(m.tour)) === pickName)
  // «Скоро» — только не начавшиеся (дирижёр 08.12: «не те, которые идут, а те, что с датами, перенесено и всё такое»)
  const demoOf = (x: Tab) => D.filter((m) => tabOfL(m) === x)
  const schedOf = (x: Tab) => listOf(M, x, st).filter((sm) => x !== 'soon' || sm.state !== 'live')
  const counts = { live: countOf(M, 'live', st) + demoOf('live').length, soon: schedOf('soon').length + demoOf('soon').length, done: countOf(M, 'done', st) + demoOf('done').length }
  const LS = schedOf(tab), live0 = LS.filter(isPageLive)
  // ‼️ пример особых случаев до матча — у выдуманных и у части матчей расписания (по порядку в списке)
  const DEMO_CASE: Record<string, LiveCase> = { 'f-s1': 'startDelay', 'f-s2': 'delayed' }, SCHED_CASES: LiveCase[] = ['subMatch', 'waiting', 'subTour', 'cancel']
  const caseOf = (id: string, i: number): LiveCase | undefined => DEMO_CASE[id] ?? (tab === 'soon' && i % 2 === 1 && i < 8 ? SCHED_CASES[(i - 1) / 2] : undefined)
  const L: { id: string; m: LiveMatch; sm?: SchedMatch; kase?: LiveCase }[] = [...live0.map((sm) => ({ id: sm.id, m: liveM ?? fromSchedule(sm), sm })), ...demoOf(tab).map((m) => ({ id: m.id, m, kase: caseOf(m.id, -1) })),
    ...LS.filter((sm) => !isPageLive(sm)).map((sm, i) => ({ id: sm.id, m: fromSchedule(sm), sm, kase: caseOf(sm.id, i) }))]
  const shown = tab === 'done' ? L.slice(0, 40) : L
  const top = [...(liveM ? [liveM] : []), ...DEMO]
  const open = (m: SchedMatch) => { const h = matchHref?.(m); if (h) location.href = h }
  const onlyOther = !games.has('dota2')

  // игра — сегмент: «Все» и значки, цветной только выбранный
  const gameBar = VN >= 10 ? <GamesFilter /> : PLACE === 'page' ? <GamesChips /> : null

  // лента идущих турниров: нажатый — к центру ленты, если есть куда прокрутить
  const ribRef = useRef<HTMLDivElement>(null)
  const choose = (id: string | null) => { setPick(id); requestAnimationFrame(() => { const c = ribRef.current, el = c?.querySelector<HTMLElement>('.segment__btn.is-on')
    if (c && el) c.scrollTo({ left: el.offsetLeft - (c.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' }) }) }
  const tier = (n: number) => <span className={'schedule-page-tier schedule-page-tier--' + n} title={'Tier ' + n}>T{n}</span>
  // лента — атом «Сегмент» (сверка ДС 04.12: была своя разметка «под сегмент»); листается своя обёртка
  const ribbon = <div ref={ribRef} className="schedule-page-ribbon">
    <Segment<string> size="sm" aria-label={t('schedule:v8.liveTours')} value={pick ?? ''} onChange={(v) => choose(v && v !== pick ? v : null)}
      options={[{ value: '', label: t('schedule:v8.all') }, ...shownT.map((x) => ({ value: x.id, title: `${x.name} · Tier ${x.tier}`,
        label: <span className="schedule-page-ribbon__it"><span className="schedule-page-ribbon__lg"><Mark t={x} size={20} /></span><span className="schedule-page-ribbon__num">{x.short || x.name}</span>{tier(x.tier)}</span> }))]} />
  </div>

  // настройки ленты: тир, турниры галочками, «Сбросить»
  const nOn = mine.length - mine.filter((x) => off.has(x.id)).length, dirty = off.size > 0 || tOff.size > 0
  const settings = <Popover label={t('schedule:v8.settings')} align="end" className="schedule-page-pop"
    trigger={<span className="schedule-page-set"><Button variant="tonal" size="s" icon="settings" className="schedule-page-set__b" aria-label={t('schedule:v8.settings')} title={t('schedule:v8.settingsShort')} />{dirty && <i className="schedule-page-set__dot" />}</span>}>
    <div className="schedule-page-st__cap">{t('schedule:v8.tier')}</div>
    <div className="schedule-page-st__tiers">{([1, 2, 3, 4] as const).map((n) => { const on = !tOff.has(n)
      return <button key={n} type="button" aria-pressed={on} className={'schedule-page-st__tier' + (on ? ' is-on' : '')} onClick={() => setTOff((s) => flip(s, n))}>{on && <Icon name="check" size={14} />}T{n}</button> })}</div>
    <div className="schedule-page-st__cap">{t('schedule:v8.tours')}<small className="num">{t('schedule:v8.nOfM', { n: nOn, m: mine.length })}</small></div>
    {G.filter((g) => games.has(g.id)).map((g) => { const Lg = mine.filter((x) => x.game === g.id); if (!Lg.length) return null
      return <div key={g.id} className="schedule-page-st__g"><div className="schedule-page-st__gh"><GameIcon game={g.id} size={14} />{g.name}</div>
        {Lg.map((x) => { const on = !off.has(x.id)
          return <button key={x.id} type="button" role="menuitemcheckbox" aria-checked={on} className="schedule-page-st__i" onClick={() => setOff((s) => flip(s, x.id))}>
            <span className={'schedule-page-check' + (on ? ' is-on' : '')}>{on && <Icon name="check" size={14} />}</span><Mark t={x} size={20} /><span className="schedule-page-st__num">{x.name}</span>{tier(x.tier)}</button> })}</div> })}
    {!mine.length && <p className="schedule-page-st__e">{t('schedule:v8.noTours')}</p>}
    <div className="schedule-page-st__footer"><button type="button" className="schedule-page-st__reset" disabled={!dirty} onClick={() => { setOff(new Set()); setTOff(new Set()) }}>{t('schedule:v8.reset')}</button></div>
  </Popover>

  const tabs = <Segment<Tab> size="sm" width={92} className="schedule-page-tabs schedule-page-tabs" value={tab} onChange={setTab}
    options={(['live', 'soon', 'done'] as Tab[]).map((x) => ({ value: x, label: <span className="schedule-bar__t">{x === 'live' && counts.live > 0 && <i className="schedule-bar__dot" />}{TAB_LABELS[x]}<small>{kfmt(counts[x])}</small></span> }))} />

  return (
    <EntityHrefProvider value={entityHref ?? NO_HREF}><CellTagsProvider>
    <div className="spage schedule-page schedule-page--v9">
      <SiteHeader active="matches" viewer={viewer} />
      <div className="schedule-page-cols">
        <div className="schedule-page-col">
          <TopBanner matches={top} pool={wallPool(top, nowMs)} now={nowMs} clock={clock} href={(m) => (isPageLive({ id: m.id } as SchedMatch) ? matchHref?.(ALL0().find(isPageLive)!) : undefined) ?? '#match-' + m.id} />
          <div className="schedule-page-filter"><div className="schedule-page-row">{gameBar}{ribbon}{settings}{tabs}</div></div>
          {st === 'offline' && (
            <div className="spage__off" role="status"><i /><b>{t('pages:schedule.offline')}</b><span>{t('pages:schedule.offlineData', { time: hm(nowIso) })}</span><Button variant="tonal" size="s" onClick={() => setSt('ok')}>{t('pages:schedule.refresh')}</Button></div>
          )}
          <main className="spage__main">
            {st === 'skel' ? Array.from({ length: 5 }, (_, i) => <LiveCard key={i} m={fromSchedule(ALL[0])} now={nowMs} status="loading" />)
              : !L.length ? <div className="spage__empty"><EmptyState size="lg"
                  title={onlyOther ? t('schedule:v8.emptyOther', { name: G.filter((g) => games.has(g.id)).map((g) => g.name).join(', ') }) : tab === 'live' ? t('pages:schedule.empty.noLive') : t('pages:schedule.empty.none')}
                  hint={onlyOther ? t('schedule:v8.onlyDota') : tab === 'live' && counts.soon ? t('pages:schedule.empty.nextInSoon') : undefined} /></div>
              : <>{shown.map((x) => <div key={x.id} className="schedule-page-card" role="link" tabIndex={-1} onClick={(e) => { if ((e.target as HTMLElement).closest('button, a, [role="radio"], [role="tab"]')) return; if (x.sm) open(x.sm) }}><LiveCard m={x.m} now={nowMs} kase={x.kase} /></div>)}
                {L.length > shown.length && <p className="spage__more">{t('pages:schedule.shown', { n: shown.length, total: L.length })}</p>}</>}
          </main>
        </div>
      </div>
      <SiteFooter />
      {st === 'stale' && (
        <div className="spage__alert" role="alert"><i />{t('pages:schedule.stale')}
          <Button variant="ghost" size="xs" iconOnly title={t('pages:schedule.hide')} aria-label={t('pages:schedule.hide')} onClick={() => setSt('ok')}><Icon name="close" size={12} /></Button></div>
      )}
    </div>
    </CellTagsProvider></EntityHrefProvider>
  )
}
