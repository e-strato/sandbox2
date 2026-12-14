import { createContext, useContext, useLayoutEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { Button } from '@/atoms/Button'
import { Avatar } from '@/atoms/Avatar'
import { StreamsButton } from '@/common/StreamsButton'
import { EXAMPLE_STREAMS } from '@/engine/common/PageHeader'
import { EntityHrefProvider, EntityTag, type EntityHref } from '@/atoms/EntityTag'
import { Popover } from '@/atoms/Popover'
import { Icon } from '@/atoms/Icon'
import { Segment, type SegmentOption } from '@/atoms/Segment'
import { TeamLogo } from '@/atoms/TeamLogo'
import { SidePanel } from '@/engine/common/SidePanel'
import { EventChip } from '@/atoms/EventChip'
import { CellTagsProvider } from '@/common/Table/Cell'
import { useSideSticky } from '@/engine/common/useSideSticky'
import { SiteHeader, SiteNavProvider, configureSiteMatchHref, type SiteNav } from '@/engine/common/SiteHeader'
import { Header } from '@/engine/match/Header'
import { MatchCover } from '@/engine/match/MatchCover'
import { EnginePredictions } from '@/engine/match/Predictions'
import { MapTab } from '@/engine/match/MapTab'
import { MapGraph } from '@/engine/match/MapGraph'
import { MapTeams } from '@/engine/match/MapTeams'
import { GRAPH_SHOWN, MapDraft, type DraftPhase } from '@/engine/match/MapDraft'
import { Razbor, RazborProvider, useRazbor } from '@/engine/match/Razbor'
import { EventLog } from '@/engine/match/EventLog'
import { SeriesStats } from '@/engine/match/SeriesStats'
import { MatchMedia } from '@/engine/match/MatchMedia'
import { Mvp } from '@/match/Mvp'
import { GRAPH_LAYERS, type GraphLayers } from '@/match/MapGraph'
import { SERIES_BY_STATE, dbx, seriesMatch } from '@/match/data/series'
import { MAPS, bldText } from '@/match/data/maps'
import { mapOf, objectivesOf } from '@/match/data/gold'
import { scoreAt } from '@/match/data/teams'
import { statsStarted } from '@/match/data/stats'
import { MATCH_STATES, type MatchState } from '@/match/state'
import { t } from '@/i18n'
import '@/tokens/tokens.css'
import '@/pages/Match/index.css'
import '@/engine/common/Surface/surface.css'
import '@/engine/pages/Match/v37/MatchPage.css'
import { CoverNavigation, isCoverNavigation } from './CoverNavigation'
import './v37.css'

const base = '../../ui-pages/'
const pages: Record<string, string> = {
  home: 'schedule', matches: 'schedule', tournaments: 'tournaments', teams: 'teams-list',
  players: 'players-list', heroes: 'heroes-list', profile: 'profile',
}
const nav: SiteNav = { href: (section) => `${base}${pages[section]}-engine.html`, unread: 2 }
const href: EntityHref = (kind, id) => {
  if (kind === 'tour') return base + 'tournament-engine.html?tour=ti'
  if (kind === 'team') return base + 'team-engine.html?team=' + encodeURIComponent(id)
  if (kind === 'hero') return base + 'hero-engine.html?hero=' + encodeURIComponent(id)
  if (kind === 'player') return base + 'player-engine.html'
}
configureSiteMatchHref((match) => base + 'match-engine.html?state=' + ({ done: 'post', live: 'live', soon: 'pre0' })[match.state])

const noEntityLink: EntityHref = () => undefined
const GraphControls = createContext<ReactNode>(null)
function MatchGraph(props: ComponentProps<typeof MapGraph>) {
  const controls = useContext(GraphControls)
  const info = layout === 'path' && controls ? mapOf(props.state, props.map) : null
  const objectives = info ? objectivesOf(info.map, info.done ? info.t : props.now ?? info.t).slice(-3).reverse() : []
  return <div className="v37-graph">
    {controls && <div className="v37-graph-controls">
      {objectives.length > 0 && <div className="v37-live-fact" aria-label="Последние события">
        {objectives.map((item) => {
          const label = item.kind === 'roshan' ? 'Рошан' : bldText(item.label)
          return <EventChip key={`${item.t}-${item.label}-${item.radiantLost}`}
            icon={item.kind === 'roshan' ? 'roshan' : item.rax ? 'barracks' : 'tower'}
            side={item.kind === 'roshan' ? undefined : item.radiantLost ? 'dire' : 'radiant'}
            aria-label={`${label}, ${clock(item.t)}. Показать на графике`}
            aria-pressed={props.moment === item.t} onClick={() => props.onMoment?.(item.t)}>
            <time>{clock(item.t)}</time>{label}
          </EventChip>
        })}
      </div>}
      {controls}
    </div>}
    <MapGraph {...props} />
  </div>
}

const layout = document.body.dataset.matchLayout
const tournamentDisclosure = layout === 'application-inline' || layout === 'application-stack'
const applicationCover = layout === 'application' || tournamentDisclosure
const expandedHeader = layout === 'right-header' || layout === 'scoreboard' || layout === 'versus'
const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

function SeriesResults({ state }: { state: MatchState }) {
  const series = seriesMatch(state)
  const results = series.maps
  if (!results.length) return null
  const [a, b] = series.score ?? [0, 0]
  return <section className="v37-results" aria-label="Результаты карт">
    <h2>Результаты карт</h2>
    {layout && state === 'post' && a !== b && <div className="v37-series-winner">
      <span>Победитель серии</span><EntityTag kind="team" id={a > b ? series.a : series.b} size="s" /><b>{a} : {b}</b>
    </div>}
    <ul>{results.map((map, index) => {
      const detail = MAPS[map.id]
      const score = layout && detail ? scoreAt(detail, detail.duration) : null
      return <li key={map.id}>
        <span>Map {index + 1}</span><EntityTag kind="team" id={map.win} size="s" />
        {score && <span className="v37-result-detail" title="Фраги Radiant : Dire">{score.radiant} : {score.dire} · {clock(detail.duration)}</span>}
      </li>
    })}</ul>
  </section>
}

function Sidebar({ state, tucked = false }: { state: MatchState; tucked?: boolean }) {
  const opened = Boolean(useRazbor()?.stack.length)
  const live = state === 'live' || state === 'live12'
  return <>{opened && !tucked && <Razbor />}
    <div className="match-page-keep" style={{ display: opened || tucked ? 'none' : 'contents' }}>
      {(live || !statsStarted(state)) && <EnginePredictions state={state} />}
      {state === 'post' && <Mvp state={state} viewer="in" icon />}
      <MatchMedia state={state} />
    </div>
  </>
}

const coverDate = new Intl.DateTimeFormat('ru', {
  day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Moscow',
})

function TournamentContext({ state, open, onOpen }: {
  state: MatchState
  open: boolean
  onOpen: (value: boolean) => void
}) {
  const match = seriesMatch(state)
  const tour = dbx().tour(match.tour)
  const live = state === 'live' || state === 'live12'
  const title = tour?.short || tour?.name || 'Турнир'
  return <>
    <div className="app-cover-context">
      <Button size="s" variant="ghost" className="app-cover-tournament"
        iconEnd={open ? 'chevron-up' : 'chevron-down'} aria-label={`Турнир · ${title}`}
        title={tour?.name ?? title} aria-controls="match-cover-context" aria-expanded={open}
        onClick={() => onOpen(!open)}>
        <Avatar kind="tour" id={match.tour} size={18} />
        <span>{title}</span>
      </Button>
      <span className={`app-cover-status${live ? ' is-live' : ''}`}>
        {live ? 'Идёт' : state === 'post' ? 'Завершён' : state === 'draft' ? 'Драфт' : 'Скоро'}
      </span>
    </div>
    <div id="match-cover-context" className="app-cover-details" hidden={!open}>
      <span className="app-cover-stage" title={String(match.stage ?? '')}>{String(match.stage ?? '')}</span>
      <span>BO{match.bo}</span>
      <time dateTime={match.start}>{coverDate.format(new Date(match.start))} МСК</time>
      <Button size="s" variant="ghost" href={href('tour', match.tour) ?? '../../ui-pages/tournaments-engine.html'}>О турнире</Button>
      {state !== 'post' && <StreamsButton list={EXAMPLE_STREAMS} live={live && layout === 'application-inline'} />}
    </div>
  </>
}

function Match({ state, tab, setTab, coverOpen, changeCover }: {
  state: MatchState
  tab: number
  setTab: (value: number) => void
  coverOpen: boolean
  changeCover: (open: boolean) => void
}) {
  const current = SERIES_BY_STATE[state].cur
  const [layers, setLayers] = useState<GraphLayers>({ fights: true, objects: true, forecast: true, fill: true })
  const [step, setStep] = useState(false)
  const [log, setLog] = useState(layout === 'review' && (state === 'live' || state === 'live12'))
  const [dock, setDock] = useState<HTMLDivElement | null>(null)
  const [draftPhase, setDraftPhase] = useState<DraftPhase>('end')
  const side = useSideSticky()
  const column = useRef<HTMLDivElement>(null)
  const [cover, setCover] = useState<HTMLElement | null>(null)
  const [coverCompact, setCoverCompact] = useState(!coverOpen)
  useLayoutEffect(() => {
    const card = column.current?.querySelector<HTMLElement>('.page-cover-card') ?? null
    setCover(card)
    if (!applicationCover || tournamentDisclosure || !card) return
    const context = card.querySelector<HTMLElement>('.page-cover-chips')
    if (context) context.id = 'match-cover-context'
    const section = card.closest('.match-cover')
    if (!section) return
    const sync = () => setCoverCompact(section.classList.contains('is-compact'))
    const observer = new MutationObserver(sync)
    observer.observe(section, { attributes: true, attributeFilter: ['class'] })
    sync()
    return () => observer.disconnect()
  }, [])
  const inDraft = state === 'draft' || state === 'pre'
  const controls = (!inDraft || GRAPH_SHOWN.includes(draftPhase)) && <>
    <Button variant="ghost" size="s" icon="list" aria-label={t('pages:match.events')} aria-pressed={log} onClick={() => setLog((open) => !open)} />
    <Popover label={t('pages:match.graphSettings')} align="end" className="match-page-set" trigger={
      <Button variant="ghost" size="s" icon="settings" aria-label={t('pages:match.graphSettings')} />
    }>
      <b className="match-page-set__t">{t('pages:match.onGraph')}</b>
      {GRAPH_LAYERS.map(({ key, label }) => <label key={key} className="match-page-set__row">
        <input type="checkbox" checked={layers[key]} onChange={(event) => setLayers({ ...layers, [key]: event.target.checked })} />
        <span>{label}</span>
      </label>)}
      <label className="match-page-set__row">
        <input type="checkbox" checked={step} onChange={(event) => setStep(event.target.checked)} />
        <span>{t('pages:match.stepLine')}</span>
      </label>
    </Popover>
  </>
  const docked = layout === 'review' && Boolean(dock && log && tab && !inDraft)
  const eventLog: ComponentProps<typeof MapTab>['Side'] = log && state !== 'draft' ? (props) =>
    docked && dock ? createPortal(
      <SidePanel title="События карты" sub={`Map ${tab}`} label={`События Map ${tab}`}
        onClose={() => setLog(false)} className="v37-event-dock">
        <EntityHrefProvider value={noEntityLink}><EventLog {...props} /></EntityHrefProvider>
      </SidePanel>, dock
    ) : <EventLog {...props} />
    : undefined
  return <RazborProvider state={state} map={tab === current ? null : tab}>
    <div className="mpage mpage--engine eng-surface match-page mpage--engine2 v37-lab" data-cover-open={tournamentDisclosure ? coverOpen : undefined}>
      <SiteHeader active="matches" viewer="in" />
      <section className="mpage__body">
        <div className="mpage__cols">
          <div className="match-page__col" ref={column}>
            <MatchCover state={state} small={tournamentDisclosure || (applicationCover ? !coverOpen : tab !== 0)} />
            {cover && createPortal(
              <div className="v37-cover-tabs">
                {tournamentDisclosure && <TournamentContext state={state} open={coverOpen} onOpen={changeCover} />}
                {isCoverNavigation(layout)
                  ? <CoverNavigation style={layout} state={state} selected={tab} onSelect={setTab} />
                  : layout === 'path'
                  ? <SeriesPath state={state} selected={tab} onSelect={setTab} />
                  : <Header state={state} value={tab} onChange={setTab} statLabel={t('pages:match.series')} />}
                {applicationCover && !tournamentDisclosure && <Button size="s" variant="ghost" className="match-cover-disclosure"
                  aria-expanded={!coverCompact} aria-controls="match-cover-context"
                  iconEnd={coverCompact ? 'chevron-down' : 'chevron-up'}
                  onClick={() => changeCover(coverCompact)}>
                  {coverCompact ? 'Раскрыть' : 'Свернуть'}
                </Button>}
              </div>, cover)}
            <div className="mpage__main">
              {tab === 0 ? <>
                {!applicationCover && <SeriesResults state={state} />}
                <SeriesStats state={state} />
              </> : <GraphControls.Provider value={controls}>
                {applicationCover && controls && <div className="v37-graph-controls">{controls}</div>}
                <MapTab key={tab} state={state} map={tab === current ? undefined : tab}
                  Graph={applicationCover ? MapGraph : MatchGraph} Teams={MapTeams} Draft={(props) => <MapDraft {...props} />} onDraftPhase={setDraftPhase}
                  layers={layers} graphProps={{ step }} Side={eventLog} />
              </GraphControls.Provider>}
            </div>
          </div>
          <aside className="mpage__side" ref={side}>
            <Sidebar state={state} tucked={docked} />
            {layout === 'review' && <div className="v37-dock" hidden={!docked} ref={setDock} />}
          </aside>
        </div>
      </section>
    </div>
  </RazborProvider>
}

const stateParam = new URLSearchParams(location.search).get('state')
const initialState = MATCH_STATES.find(({ value }) => stateParam === value)?.value ?? 'live'
const options = MATCH_STATES.map(({ value, label }) => ({ v: value, label }))
function SeriesPath({ state, selected, onSelect }: {
  state: MatchState
  selected: number
  onSelect: (value: number) => void
}) {
  const series = seriesMatch(state)
  const live = state === 'live' || state === 'live12'
  const current = SERIES_BY_STATE[state]
  const options: SegmentOption<number>[] = [
    { value: 0, label: <span className="v37-path-cell">
      <b><Icon name="list" size={14} />О серии</b><small>BO{series.bo}</small>
    </span> },
    ...mapOptions(state).slice(1).map(({ v, label, off }, index) => {
      const result = series.maps[index]
      const active = current.cur === Number(v)
      const detail = result && MAPS[result.id]
      const status = result ? dbx().name(result.win, 'mid')
        : active ? live ? 'Идёт' : 'Драфт' : 'Ожидается'
      return {
        value: Number(v), disabled: off, title: `${label} · ${status}`,
        label: <span className="v37-path-cell"><b>
          {label}
          {result && <TeamLogo team={result.win} size={16} alt="" />}
          {!result && active && live && <i className="match-header__dot" />}
          {off && <Icon name="lock" size={12} />}
        </b><small>{status}{detail ? ` · ${clock(detail.duration)}` : active && current.minute ? ` · ${current.minute}` : ''}</small></span>,
      }
    }),
  ]
  return <Segment fill size="tabs" className="v37-path" options={options} aria-label="О серии и карты" value={selected} onChange={onSelect} />
}

function mapOptions(state: MatchState) {
  const series = seriesMatch(state)
  const current = SERIES_BY_STATE[state].cur
  return [{ v: '0', label: 'О серии', off: false }, ...Array.from({ length: series.bo }, (_, i) => ({
    v: String(i + 1), label: `Map ${i + 1}`, off: i >= series.maps.length && i + 1 !== current,
  }))]
}
function Lab() {
  const [state, change] = useState<MatchState>(initialState)
  const [tab, setTab] = useState(() => {
    const fromUrl = new URLSearchParams(location.search).get('map')
    return layout && mapOptions(initialState).some(({ v, off }) => v === fromUrl && !off)
      ? Number(fromUrl) : expandedHeader ? 0 : SERIES_BY_STATE[initialState].cur
  })
  const [coverOpen, setCoverOpen] = useState(() => new URLSearchParams(location.search).get('open') === '1')
  const changeCover = (open: boolean) => {
    if (open && !tournamentDisclosure && window.scrollY > 0) window.scrollTo({ top: 0, behavior: 'instant' })
    setCoverOpen(open)
  }
  useLayoutEffect(() => {
    window.LAB = {
      view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }), caption: () => '',
      axes: () => [
        { key: 'state', name: 'Состояние v37', value: state, options },
        ...(layout ? [{ key: 'map', name: 'Вкладка', value: String(tab), options: mapOptions(state) }] : []),
      ],
      set(key: string, value: string) {
        const next = options.find(({ v }) => key === 'state' && value === v)
        if (next) {
          change(next.v)
          setTab(SERIES_BY_STATE[next.v].cur)
        }
        if (key === 'map' && mapOptions(state).some(({ v, off }) => v === value && !off)) setTab(Number(value))
      },
      toggles: () => tournamentDisclosure ? [{ key: 'cover', name: 'Шапка раскрыта', value: coverOpen }] : [],
      toggle(key: string) { if (tournamentDisclosure && key === 'cover') changeCover(!coverOpen) },
    }
  }, [state, tab, coverOpen])
  return <SiteNavProvider value={nav}><EntityHrefProvider value={href}><CellTagsProvider>
    <Match key={state} state={state} tab={tab} setTab={setTab} coverOpen={coverOpen} changeCover={changeCover} />
  </CellTagsProvider></EntityHrefProvider></SiteNavProvider>
}
createRoot(document.getElementById('root')!).render(<Lab />)
