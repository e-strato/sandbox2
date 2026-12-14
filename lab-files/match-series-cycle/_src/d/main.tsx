/** (D) Матч — цикл серии, второй заход (дирижёр 14.12: «логика шапки должна остаться, меняется формат страницы, как объяснил Никита»).
 *  Шапка — MatchCover v3 продукта (копия с местом под вкладки, CoverTabs.tsx): крупная при входе, при прокрутке прилипает и сжимается, на вкладке карты — сразу маленькая.
 *  Вкладки «О серии · Map N» — у шапки, не в центральном блоке. Цикл серии — шагами в панели Лабы 2 (window.LAB.flows) или ?stage=…
 *  Лаба match-series-cycle v21–v24 — четыре формата страницы; лаба match-cover-compact v11–v14 — четыре места вкладок у той же шапки. */
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { Segment, type SegmentOption } from '@/atoms/Segment'
import { TeamLogo } from '@/atoms/TeamLogo'
import { DraftHero } from '@/common/DraftHero'
import { EntityHrefProvider, type EntityHref } from '@/atoms/EntityTag'
import { CellTagsProvider } from '@/common/Table/Cell'
import { SiteHeader, SiteNavProvider, type SiteNav } from '@/engine/common/SiteHeader'
import { useSideSticky } from '@/engine/common/useSideSticky'
import { EnginePredictions } from '@/engine/match/Predictions'
import { MapTab } from '@/engine/match/MapTab'
import { MapGraph } from '@/engine/match/MapGraph'
import { MapTeams } from '@/engine/match/MapTeams'
import { MapDraft } from '@/engine/match/MapDraft'
import { SeriesStats } from '@/engine/match/SeriesStats'
import { RazborProvider } from '@/engine/match/Razbor'
import type { MatchState } from '@/match/state'
import '@/tokens/tokens.css'
import '@/pages/Match/index.css'
import '@/engine/common/Surface/surface.css'
import '@/engine/pages/Match/v37/MatchPage.css'
import { A, B, BO, MAPS_INFO, STAGES, clock, mvpOf, team, type MapInfo, applyStage, prepFeed, isLive, match, openedMaps, playedMaps, scoreAt, type Stage } from './data'
import { MatchCover, type TabsPlace } from './CoverTabs'
import { DraftCol, DraftHistory, DraftRow, Facts, MapRecap, PauseBoard, SeriesResults, Seo, Shelf, W, WinnerOverlay } from './parts'
import './d.css'

type Concept = 'scene' | 'feed' | 'feedg' | 'line' | 'shelf' | 'inside'
const body = document.body.dataset
const CONCEPT = (body.concept ?? 'scene') as Concept
const LAB_KIND = body.lab ?? 'cycle'
if (body.even) document.documentElement.classList.add('dcl-even')
if (body.center) document.documentElement.classList.add('dcl-center')
const V29 = !!body.v29
// v29: у серии свой адрес по id — в лабе ?series=<id>
if (V29) { const u = new URL(location.href); u.searchParams.set('series', match.id.replace('od-', '')); history.replaceState(null, '', u) }
const q = new URLSearchParams(location.search)

type S = { order: 'new' | 'old'; view: 'show' | 'page'; stage: number; place: TabsPlace; future: 'lock' | 'hide'; timer: boolean; after: 'last' | 'series' }
const S0: S = {
  stage: Math.max(0, STAGES.findIndex((s) => s.id === (q.get('stage') ?? (LAB_KIND === 'cycle' ? 'draft3' : 'pre')))),   // дирижёр 14.12: цикл серии по умолчанию — Map 3 · Драфт
  order: q.get('order') === 'old' ? 'old' : 'new',
  view: q.get('view') === 'page' || LAB_KIND !== 'cover' ? 'page' : 'show',
  place: (q.get('place') ?? body.place ?? 'right') as TabsPlace,
  future: q.get('future') === 'hide' ? 'hide' : 'lock', timer: q.get('timer') === '1', after: q.get('after') === 'series' ? 'series' : 'last',
}

const base = '../../ui-pages/'
const nav: SiteNav = { href: (s) => `${base}${({ home: 'schedule', matches: 'schedule', tournaments: 'tournaments', teams: 'teams-list', players: 'players-list', heroes: 'heroes-list', profile: 'profile' } as Record<string, string>)[s] ?? 'schedule'}-engine.html`, unread: 2 }
const href: EntityHref = (kind, id) => kind === 'tour' ? base + 'tournament-engine.html?tour=ti' : kind === 'team' ? base + 'team-engine.html?team=' + encodeURIComponent(id) : undefined

/** Вкладка по умолчанию: до старта и после финала (по настройке) — «О серии», иначе — текущая карта */
const defaultTab = (s: Stage, after: S['after']) => s.kind === 'pre' ? 0 : s.kind === 'final' ? (after === 'series' ? 0 : s.map) : s.map
/** Состояние обложки на этапе */
const coverState = (s: Stage): MatchState => s.kind === 'pre' ? 'pre0' : s.kind === 'draft' ? 'draft' : s.kind === 'final' ? 'post' : 'live'

function tabOptions(stage: Stage, future: S['future'], results = false): SegmentOption<number>[] {
  const open = openedMaps(stage), out: SegmentOption<number>[] = [{ value: 0, label: 'О серии' }]
  for (let n = 1; n <= BO; n++) {
    const avail = n <= open
    if (!avail && future === 'hide') continue
    const now = n === open && isLive(stage) && stage.kind !== 'pause' && stage.kind !== 'win'
    const m = MAPS_INFO[n - 1], won = results && m && playedMaps(stage).some((x) => x.n === n)
    out.push({ value: n, label: now ? <span className="dc-tab-live">Map {n}<i aria-hidden /></span> : won ? <span className="dct-res">Map {n}<TeamLogo team={m.winner} size={14} alt="" /></span> : `Map ${n}`, disabled: !avail, tip: avail ? undefined : MAPS_INFO[n - 1] ? 'Откроется с началом драфта' : 'Если понадобится' })
  }
  return out
}

/** Центральный блок: что стоит на месте графика при этой вкладке. inside — история драфта и факты колонкой внутри блока карты */
function Scene(p: { stage: Stage; tab: number; st: S; onTab: (n: number) => void; height?: number; inside?: boolean }) {
  if (!p.inside) return <SceneBody {...p} />
  // История внутри: у центрального блока своя колонка — история драфта, прогнозы, факты; правой колонки страницы нет
  const { stage } = p
  return <div className="dc-inside"><div className="dc-main"><SceneBody {...p} /></div><div className="dc-inside__col">
    {stage.kind !== 'pre' && <DraftHistory stage={stage} />}<Predictions stage={stage} /><Facts stage={stage} />
  </div></div>
}
function SceneBody({ stage, tab, st, onTab, height }: { stage: Stage; tab: number; st: S; onTab: (n: number) => void; height?: number; inside?: boolean }) {
  if (tab === 0) return <>
    <SeriesResults stage={stage} onOpen={onTab} />
    <SeriesStats key={'ss' + stage.id} state="pre0" />
  </>
  const m = MAPS_INFO[tab - 1], cur = tab === stage.map
  if (cur && stage.kind === 'pause') return <W className="dc-w--flush"><PauseBoard m={m} timer={st.timer} /></W>
  const state = applyStage(stage, tab)
  const isDraft = cur && stage.kind === 'draft'
  return <div className={'dc-stage' + (isDraft ? ' dc-stage--draft' : '')}>
    <MapTab key={stage.id + ':' + tab} state={state} glide={false} height={height} Graph={MapGraph} Teams={MapTeams}
      Draft={isDraft ? (p) => <MapDraft {...p} step={14} /> : undefined} />
    {cur && stage.kind === 'win' && <WinnerOverlay key={'w' + stage.id} m={m} />}
  </div>
}

const Predictions = ({ stage }: { stage: Stage }) => stage.kind === 'final' ? null : <EnginePredictions key={'pr' + stage.id} state={stage.kind === 'pre' ? 'pre0' : 'live'} />

/** v37–v40 (дирижёр 14.12): лента по картам. Внутри карты порядок — как у всей ленты: по времени драфт → график → итоги; новое сверху — наоборот.
 *  chron — «О серии» сверху, текущая карта внизу · rev — новое сверху · block — карта одним блоком (драфт столбиком слева от графика) · fold — сыгранные свёрнуты */
const FEED = (body.feed ?? 'rev') as 'chron' | 'rev' | 'block' | 'fold'
type MapKind = 'draft' | 'live' | 'win' | 'pause' | 'done'
const mapKind = (s: Stage, n: number): MapKind => n === s.map && s.kind !== 'final' && s.kind !== 'pre' ? s.kind as MapKind : 'done'

function MapHead({ m, kind }: { m: MapInfo; kind: MapKind }) {
  return <div className="dc-mh"><h2>Map {m.n}</h2>
    {kind === 'draft' || kind === 'live'
      ? <span className="dc-mh__st"><i aria-hidden />{kind === 'draft' ? 'Драфт' : 'Идёт'}</span>
      : <span className="dc-mh__res"><TeamLogo team={m.winner} size={20} alt="" /><b>{team(m.winner).name}</b><span>победа</span><span className="dc-mh__score"><TeamLogo team={A} size={16} alt="" /><span className="dc-num">{m.kills[0]} : {m.kills[1]}</span><TeamLogo team={B} size={16} alt="" /></span><span className="dc-muted">{clock(m.dur)}</span></span>}
  </div>
}

function MapSection({ m, stage, st, onTab }: { m: MapInfo; stage: Stage; st: S; onTab: (n: number) => void }) {
  const kind = mapKind(stage, m.n), [open, setOpen] = useState(false)
  const scene = (h?: number) => <Scene stage={stage} tab={m.n} st={st} onTab={onTab} height={h} />
  const playedGraph = <MapTab state="live" map={m.n} glide={false} height={620} Graph={MapGraph} Teams={MapTeams} />
  const graph = kind === 'draft' ? null : kind === 'live' || kind === 'win' ? scene(560) : playedGraph
  const draft = kind === 'draft' ? scene() : <W title="Драфт"><DraftRow m={m} live={kind === 'live'} /></W>
  const result = kind === 'pause' ? <W className="dc-w--flush"><PauseBoard m={m} timer={st.timer} /></W>
    : kind === 'done' ? <W title="Итоги · MVP и игроки"><PauseBoard m={m} timer={false} compact /></W> : null
  let body_: ReactNode
  if (FEED === 'block' && kind !== 'draft') {
    // одним блоком: драфт столбиком слева от графика, итоги — под ними
    body_ = <div className="dc-mapcard">
      <div className="dc-mapcard__row"><DraftCol m={m} live={kind === 'live'} /><div className="dc-mapcard__graph">{graph}</div></div>
      {result}
    </div>
  } else if (FEED === 'fold' && kind === 'done' && !open) {
    const mvp = mvpOf(m)
    body_ = <W><DraftRow m={m} label />
      <div className="dc-fold"><span className="dc-fold__mvp"><DraftHero hero={mvp.hero} state="pick" size={24} />MVP <b>{mvp.nick}</b> · {mvp.heroName} · {mvp.k}/{mvp.d}/{mvp.a}</span>
        <button type="button" className="dc-more" onClick={() => setOpen(true)}>График и игроки</button></div></W>
  } else {
    const parts = [draft, graph, result].filter(Boolean)
    body_ = <>{(FEED === 'chron' ? parts : parts.reverse()).map((x, i) => <div key={i} className="dc-part">{x}</div>)}
      {FEED === 'fold' && open && <button type="button" className="dc-more" onClick={() => setOpen(false)}>Свернуть</button>}</>
  }
  return <div id={'dc-map-' + m.n} data-tab={m.n} className="dc-feed-sec"><MapHead m={m} kind={kind} />{body_}</div>
}

function Page({ st }: { st: S }) {
  const stage = STAGES[st.stage]
  const [tab, setTab] = useState(() => defaultTab(stage, st.after))
  useEffect(() => setTab(defaultTab(stage, st.after)), [stage, st.after])
  match.score = scoreAt(stage)   // счёт серии в обложке — по этапу
  const spyLock = useRef(0)
  const sideRef = useSideSticky<HTMLElement>()   // v41: правая колонка — как в продукте (липнет под шапкой сайта в обе стороны)
  useEffect(() => {   // лента: выбранная вкладка — блок, который сейчас под шапкой
    if (CONCEPT !== 'feed' && CONCEPT !== 'feedg' && CONCEPT !== 'line') return
    const run = () => { if (Date.now() - spyLock.current < 900) return
      const head = document.querySelector('.match-cover')?.getBoundingClientRect().bottom ?? 160
      const secs = [...document.querySelectorAll<HTMLElement>('.dc-feed-sec')]; if (!secs.length) return
      let on = secs[0]; for (const el of secs) if (el.getBoundingClientRect().top <= head + 80) on = el
      const n = Number(on.dataset.tab); setTab((x) => x === n ? x : n) }
    let raf = 0; const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; run() }) }
    window.addEventListener('scroll', onScroll, { passive: true }); return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll) }
  }, [stage, st.order])
  useEffect(() => {   // v37 хроника: текущая карта внизу — страница открывается на ней
    if (CONCEPT !== 'line' || FEED !== 'chron' || stage.kind === 'pre') return
    const n = stage.kind === 'final' ? stage.map : stage.map
    const t = setTimeout(() => { spyLock.current = Date.now(); document.getElementById('dc-map-' + n)?.scrollIntoView({ block: 'start' }); setTab(n) }, 300)
    return () => clearTimeout(t)
  }, [stage])
  const cs = coverState(stage)
  const statsBelow = stage.kind !== 'pre' && tab !== 0
    ? <W id="dc-stats" title="Статистика до серии" extra={<small className="dc-w__note">Была на первом плане до старта</small>} className="dc-w--flush"><SeriesStats key={'sb' + stage.id} state="pre0" /></W> : null

  let onTab = setTab, main: ReactNode, side: ReactNode = null, small = tab !== 0
  if (CONCEPT === 'scene') {
    main = <><Scene stage={stage} tab={tab} st={st} onTab={setTab} />{statsBelow}<Seo /></>
    side = <>{stage.kind !== 'pre' && <DraftHistory stage={stage} />}<Predictions stage={stage} /><Facts stage={stage} /></>
  } else if (CONCEPT === 'inside') {
    main = <><Scene stage={stage} tab={tab} st={st} onTab={setTab} inside />{statsBelow}<Seo /></>
  } else if (CONCEPT === 'line') {
    prepFeed(stage)
    const maps = MAPS_INFO.filter((m) => m.n < stage.map || (m.n === stage.map && stage.kind !== 'pre'))
    onTab = (n: number) => { spyLock.current = Date.now(); setTab(n); document.getElementById(n === 0 ? 'dc-stats' : 'dc-map-' + n)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
    // v41 (дирижёр 14.12): в ленте вкладка — место прокрутки, а не отдельный экран: обложка живёт только прокруткой — наверху крупная, при прокрутке сжимается
    small = !body.grow && stage.kind !== 'pre'
    const about = <div key="about" id="dc-stats" data-tab={0} className="dc-feed-sec">
      <div className="dc-mh"><h2>О серии</h2><span className="dc-muted">Статистика до серии</span></div>
      {stage.kind === 'final' && <SeriesResults stage={stage} onOpen={onTab} />}
      <SeriesStats state="pre0" />
      <Seo />
    </div>
    const secs = maps.map((m) => <MapSection key={m.n + stage.id} m={m} stage={stage} st={st} onTab={onTab} />)
    main = FEED === 'chron' ? <>{about}{secs}</> : <>{secs.reverse()}{about}</>
    side = <><Predictions stage={stage} /><Facts stage={stage} limit={4} /></>
  } else if (CONCEPT === 'feed' || CONCEPT === 'feedg') {
    // Лента: блоки подряд, вкладки прокручивают к своему; при прокрутке выбранная вкладка следует за блоком на экране (дирижёр 14.12).
    // feedg — у каждой сыгранной карты свой график, MVP и игроки отдельным блоком. Порядок: new — новое сверху, «О серии» внизу (вкладки наоборот); old — «О серии» сверху.
    const graphs = CONCEPT === 'feedg'
    prepFeed(stage)
    const cur = stage.kind !== 'pre' && stage.kind !== 'final' ? stage.map : 0
    const played = playedMaps(stage).filter((m) => m.n !== cur)
    const secId = (n: number) => n === 0 ? 'dc-stats' : 'dc-map-' + n
    onTab = (n: number) => { spyLock.current = Date.now(); setTab(n); document.getElementById(secId(n))?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
    small = stage.kind !== 'pre'
    const curBlock = cur ? <div key="cur" id={secId(cur)} data-tab={cur} className="dc-feed-sec dc-feed-now"><span className="dc-chip">Сейчас · {stage.label}</span>{body.dh === 'row' && stage.kind !== 'draft' && <W title={`Map ${cur} · драфт`}><DraftRow m={MAPS_INFO[cur - 1]} live={stage.kind === 'live'} /></W>}<Scene stage={stage} tab={cur} st={st} onTab={onTab} height={560} /></div> : null
    const past = played.map((m) => <div key={m.n} id={secId(m.n)} data-tab={m.n} className="dc-feed-sec">
      {graphs ? <>
        <W title={`Map ${m.n} · итог`}><MapRecap m={m} />{body.dh === 'row' && <DraftRow m={m} />}</W>
        <MapTab state="live" map={m.n} glide={false} height={620} Graph={MapGraph} Teams={MapTeams} />
        <W title={`MVP и игроки · Map ${m.n}`}><PauseBoard m={m} timer={false} compact /></W>
      </> : <W title={`Map ${m.n} · итог`}><MapRecap m={m} /><PauseBoard m={m} timer={false} compact /></W>}
    </div>)
    const stats = <div key="stats" id="dc-stats" data-tab={0} className="dc-feed-sec">
      {stage.kind === 'final' && <SeriesResults stage={stage} onOpen={onTab} />}
      {stage.kind === 'pre' ? <SeriesStats state="pre0" /> : <W title="Статистика до серии" className="dc-w--flush"><SeriesStats state="pre0" /></W>}
    </div>
    const order = st.order === 'new' ? [curBlock, ...past.reverse(), stats] : [stats, ...past, curBlock]
    main = <>{order}<Seo /></>
    // v35 (дирижёр 14.12, сверка с созвоном): история драфта — компактно рядом с графиком, справа над прогнозами
    side = <>{body.dh === '1' && stage.kind !== 'pre' && <DraftHistory stage={stage} />}<Predictions stage={stage} /><Facts stage={stage} limit={4} /></>
  } else {
    // Полка: одна широкая колонка; под сценой — полка из карточек, раскрывается одна
    const shelf = [
      ...(stage.kind !== 'pre' ? [{ key: 'stats', title: 'Статистика до серии', hint: 'Составы, форма, личные встречи', body: <SeriesStats state="pre0" /> }] : []),
      { key: 'draft', title: 'История драфта', hint: stage.kind === 'pre' || (stage.kind === 'draft' && stage.map === 1) ? 'После первого драфта' : `Карт: ${MAPS_INFO.filter((m) => m.n < stage.map || (m.n === stage.map && stage.kind !== 'draft')).length}`, body: <DraftHistory stage={stage} bare /> },
      { key: 'facts', title: 'Факты серии', hint: 'Обновляются по ходу', body: <Facts stage={stage} bare /> },
      ...(stage.kind !== 'final' ? [{ key: 'pred', title: 'Прогнозы', hint: 'Кто выиграет серию', body: <Predictions stage={stage} /> }] : []),
    ]
    main = <><Scene stage={stage} tab={tab} st={st} onTab={setTab} height={600} />
      <Shelf key={stage.id} items={shelf} initial={stage.kind === 'pre' ? 'pred' : stage.kind === 'draft' ? 'stats' : 'draft'} />
      <Seo /></>
  }
  const opts = tabOptions(stage, st.future, st.place === 'score')
  const tabs = <Segment size="tabs" className="dc-tabs" aria-label="Серия и карты" options={((CONCEPT === 'feed' || CONCEPT === 'feedg') && st.order === 'new') || (CONCEPT === 'line' && FEED !== 'chron') ? opts.reverse() : opts} value={tab} onChange={onTab} />
  return <div className={'mpage mpage--engine eng-surface match-page dc-page dc-page--' + CONCEPT + (side ? '' : ' dc-page--wide')}>
    <SiteHeader active="matches" />
    <section className="mpage__body">
      <div className="mpage__cols dc-cols">
        <div className="match-page__col dc-main">
          <MatchCover key={cs + st.place + (stage.kind === 'pause')} state={cs} small={small} tabs={tabs} place={st.place} v29={V29} pause={V29 && stage.kind === 'pause'} />
          {main}
        </div>
        {side && <aside ref={sideRef} className={body.grow ? 'mpage__side dc-side dc-side--product' : 'dc-side'}>{side}</aside>}
      </div>
    </section>
  </div>
}

/** Раскадровка шапки: по каждому состоянию — раскрытая и сжатая, рядом; ширина — как главная колонка страницы матча */
const SHOW = ['pre', 'draft1', 'live2', 'pause1', 'final'].map((id) => STAGES.find((x) => x.id === id)!)
function ShowStep({ stage, st, small }: { stage: Stage; st: S; small: boolean }) {
  const [tab, setTab] = useState(() => small ? (stage.map || 1) : 0)
  match.score = scoreAt(stage)
  const tabs = <Segment size="tabs" className="dc-tabs" aria-label="Серия и карты" options={tabOptions(stage, st.future, st.place === 'score')} value={tab} onChange={setTab} />
  return <MatchCover state={coverState(stage)} small={small} tabs={tabs} place={st.place} />
}
function Showcase({ st }: { st: S }) {
  return <div className="mpage mpage--engine eng-surface match-page dc-page">
    <SiteHeader active="matches" />
    <section className="mpage__body">
      <div className="mpage__cols dc-cols">
        <div className="match-page__col dc-main dcl-show">
          {SHOW.map((s) => <div key={s.id + st.place + st.future} className="dcl-step">
            <h3>{s.label}</h3>
            <ShowStep stage={s} st={st} small={false} />
            <small>Сжата — прокрутка или вкладка карты</small>
            <ShowStep stage={s} st={st} small />
          </div>)}
        </div>
        <aside className="dc-side" />
      </div>
    </section>
  </div>
}

const PLACES = [
  { value: 'bar', label: 'Полоса под обложкой' }, { value: 'glued', label: 'Слитно с обложкой' },
  { value: 'line', label: 'В строке турнира' }, { value: 'center', label: 'По центру' },
  { value: 'right', label: 'На месте кнопок' }, { value: 'score', label: 'Карты в счёте' },
  { value: 'left', label: 'Слева' }, { value: 'merged', label: 'Со строкой турнира' },
]
const CAPTION: Record<string, string> = {
  scene: 'Сцена: одно место в центре меняет содержимое — статистика → драфт → график → победитель → итоги карты. Статистика уезжает ниже, история драфта и факты — справа.',
  feed: 'Лента: блоки подряд, вкладки прокручивают к месту, при прокрутке выбранная вкладка следует за блоком. Порядок — в настройках. Факты — последние 4.',
  line: 'Лента по картам: у каждой карты — драфт, график, итоги; внутри карты порядок как у всей ленты. Вкладки следуют за прокруткой.',
  feedg: 'Лента с графиками: у каждой сыгранной карты — итог, график и отдельный блок MVP и игроков; листается подряд. Вкладки следуют за прокруткой, порядок — в настройках.',
  shelf: 'Полка: сцена во всю ширину, без правой колонки. Остальное — на полке под сценой, раскрывается одна карточка.',
  inside: 'История внутри: правой колонки страницы нет — у центрального блока своя колонка: история драфта, прогнозы, факты. График и команды шире.',
  cover: 'Обложка матча из продукта со своей логикой (крупная при входе, при прокрутке прилипает и сжимается, на карте сразу маленькая). Вкладки — внутри обложки, без отдельных полос. «Раскрыта и сжата» — по каждому состоянию обе формы; «В странице» — прокрути, этапы — шагами.',
}

function Lab() {
  const [st, setSt] = useState<S>(S0)
  const set = (p: Partial<S>) => setSt((x) => ({ ...x, ...p }))
  const axes = useMemo(() => [
    ...(LAB_KIND === 'cycle' ? [{ key: 'place', name: 'Вкладки', value: st.place, options: body.center ? [{ value: 'right', label: 'Шапка v20' }, ...PLACES.slice(5)] : PLACES.slice(4) }] : [{ key: 'view', name: 'Вид', value: st.view, options: [{ value: 'show', label: 'Раскрыта и сжата' }, { value: 'page', label: 'В странице' }] }]),
    ...((CONCEPT === 'feed' || CONCEPT === 'feedg') && LAB_KIND === 'cycle' ? [{ key: 'order', name: 'Порядок', value: st.order, options: [{ value: 'new', label: 'Новое сверху' }, { value: 'old', label: '«О серии» сверху' }] }] : []),
    { key: 'future', name: 'Будущие карты', value: st.future, options: [{ value: 'lock', label: 'Недоступны' }, { value: 'hide', label: 'Скрыты' }] },
    { key: 'after', name: 'После финала', value: st.after, options: [{ value: 'last', label: 'Последняя карта' }, { value: 'series', label: '«О серии»' }] },
    { key: 'timer', name: 'Таймер паузы', value: st.timer ? '1' : '0', options: [{ value: '0', label: 'Без таймера' }, { value: '1', label: 'С таймером' }] },
  ], [st])
  useEffect(() => {
    window.LAB = {
      view: 'toolbar',
      flows: () => [{ name: 'Цикл серии', steps: STAGES.map((s) => ({ name: s.label, what: s.what })) }],
      go: (_f: number, i: number) => set({ stage: i }),
      cur: () => ({ f: 0, i: st.stage }),
      axes: () => axes,
      set: (k: string, v: string) => set({ [k]: k === 'timer' ? v === '1' : v } as Partial<S>),
      caption: () => CAPTION[LAB_KIND === 'cover' ? 'cover' : CONCEPT] + ' ‼️ Серия PARIVISION — Team Spirit настоящая, MVP, факты и ход драфта — пример.',
    }
    window.dispatchEvent(new Event('lab:change'))
  }, [st, axes])
  return <SiteNavProvider value={nav}><EntityHrefProvider value={href}><CellTagsProvider><RazborProvider state="live" map={null}>
    {st.view === 'show' ? <Showcase st={st} /> : <Page st={st} />}
  </RazborProvider></CellTagsProvider></EntityHrefProvider></SiteNavProvider>
}

declare global { interface Window { LAB?: unknown } }
createRoot(document.getElementById('root')!).render(<Lab />)
