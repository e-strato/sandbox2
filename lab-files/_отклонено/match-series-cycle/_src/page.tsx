import { useCallback, useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Avatar } from '@/atoms/Avatar'
import { Breadcrumbs } from '@/atoms/Breadcrumbs'
import { Button } from '@/atoms/Button'
import { EntityTag, EntityHrefProvider } from '@/atoms/EntityTag'
import { Icon } from '@/atoms/Icon'
import { Popover } from '@/atoms/Popover'
import { Segment, type SegmentOption } from '@/atoms/Segment'
import { Widget } from '@/atoms/Widget'
import { MatchTicker, SiteHeader, SiteNavProvider, useHeaderPrefs, type SiteNav } from '@/engine/common/SiteHeader'
import { DB } from '@/data/db'
import type { StripMatch } from '@/engine/tournament/LiveStrip'
import { teamOf } from '@/match/data/refs'
import '@/tokens/tokens.css'
import { Chart } from './Chart'
import { SeriesOverview } from './SeriesOverview'
import { Draft, DraftHistory, EventList, MapResult, SeriesFacts, SeriesStats, TeamBoard, WinnerInfo } from './Panels'
import {
  displayDate, displayTime, doneCount, eventsFor, initialStage, links, maps, match, scoreAfter,
  seriesId, seriesWinner, sides, stages, timeLabel, tournament, type Stage,
} from './model'
import mark from '../../../../goatscout-design/logo/mark-white.svg'
import './cycle.css'
import './cycle-v2.css'

declare const __MATCH_CYCLE_VERSION__: string
const integrated = __MATCH_CYCLE_VERSION__ === '2'
const start = () => integrated && !new URLSearchParams(location.search).has('stage')
  ? stages.findIndex((stage) => stage.id === 'map-3-live')
  : initialStage()

const siteNav: SiteNav = {
  href: (section) => ({
    home: links.schedule, matches: links.schedule, tournaments: links.tournaments,
    teams: '../../ui-pages/teams-list-engine.html', players: '../../ui-pages/players-list-engine.html',
    heroes: '../../ui-pages/heroes-list-engine.html', profile: '../../ui-pages/profile-engine.html',
  })[section],
}

function Header({ stage, elapsed, viewer }: { stage: Stage; elapsed: number; viewer: 'in' | 'guest' }) {
  const prefs = useHeaderPrefs()
  const isLive = stage.kind === 'live' || stage.kind === 'pregame'
  const currentScore = scoreAfter(doneCount(stage))
  const current: StripMatch = {
    ...match, stage: String(match.stage ?? ''), score: [currentScore[0], currentScore[1]],
    state: stage.kind === 'series' ? 'soon' : stage.kind === 'final' ? 'done' : 'live',
    live: isLive ? `Map ${stage.map} · ${timeLabel(elapsed)}` :
      ['draft', 'pending', 'confirmed'].includes(stage.kind) ? `Map ${stage.map} · Draft` : undefined,
  }
  const ticker = (DB().data.matches as StripMatch[]).map((series) => series.id === match.id ? current : series)
  return <div className={`cycle-site-header ${prefs.ticker ? 'cycle-site-ticker' : ''}`}>
    {prefs.ticker && <MatchTicker matches={ticker} spoil={prefs.spoil} />}
    <SiteHeader active="matches" viewer={viewer} ticker={false} />
  </div>
}

function Cover({ stage, elapsed, stream }: { stage: Stage; elapsed: number; stream: boolean }) {
  const score = scoreAfter(doneCount(stage))
  const live = ['pregame','live'].includes(stage.kind)
  const status = stage.kind === 'series' ? 'До начала серии' : stage.kind === 'final' ? 'Серия завершена' :
    stage.kind === 'break' || stage.kind === 'victory' ? `Map ${stage.map} завершена` :
    live ? `Live · Map ${stage.map}` : `Draft · Map ${stage.map}`
  return <section className="cycle-cover" aria-label="Матч" data-live={live}>
    <div className="cycle-cover-teams">
      <div className="cycle-cover-team"><Avatar kind="team" id={sides[0]} size={42} /><h1>{teamOf(sides[0]).name}</h1></div>
      <div className="cycle-cover-center">
        <p className={live ? 'cycle-live' : ''}>{live && <i />}{status}</p>
        <strong>{stage.kind === 'series' ? displayTime : `${score[0]} : ${score[1]}`}</strong>
        <small>{stage.kind === 'series' ? `${displayDate} · МСК` : live ? timeLabel(elapsed) : 'Счёт серии'}</small>
      </div>
      <div className="cycle-cover-team"><Avatar kind="team" id={sides[1]} size={42} /><h2>{teamOf(sides[1]).name}</h2></div>
    </div>
    <div className="cycle-cover-foot">
      <div className="cycle-cover-meta">
        <EntityTag kind="tour" id={match.tour} href={links.tournament} size="l" />
        <span>BO{match.bo}</span>
        <span>{String(match.stage ?? '')}</span>
      </div>
      <div className="cycle-cover-links">
        {tournament && <Button href={links.tournament} size="s" variant="ghost" iconStart="info">О турнире</Button>}
        {stream && <Popover label="Трансляции" align="end" trigger={
          <Button size="s" variant="ghost" iconStart="sensors">Трансляции</Button>
        }><div className="cycle-streams"><b>Трансляции</b><p>Для записи серии нет адресов трансляций.</p></div></Popover>}
      </div>
    </div>
  </section>
}

function App() {
  const [index, setIndex] = useState(start)
  const [tab, setTab] = useState(stages[index].map)
  const [playing, setPlaying] = useState(false)
  const [elapsed, setElapsed] = useState(stages[index].at ?? 0)
  const [focus, setFocus] = useState<number | null>(null)
  const [markers, setMarkers] = useState(true)
  const [smooth, setSmooth] = useState(false)
  const [logOpen, setLogOpen] = useState(false)
  const [resultGraph, setResultGraph] = useState(false)
  const [streams, setStreams] = useState(() => new URLSearchParams(location.search).get('streams') !== 'none')
  const stage = stages[index]
  const current = maps[stage.map - 1]
  const isCurrent = tab === stage.map
  const selected = maps[tab - 1]
  const wonOverlay = isCurrent && stage.kind === 'victory'
  const draftPhase = isCurrent && (stage.kind === 'draft' || stage.kind === 'pending' || stage.kind === 'confirmed') ? stage.kind : null
  const summary = isCurrent && (stage.kind === 'break' || stage.kind === 'final')
  const available = Boolean(selected && selected.n <= stage.map)
  const showGraph = available && !draftPhase && (integrated || !summary || resultGraph)
  const timeOnChart = selected ? isCurrent ? elapsed : selected.data.duration : 0
  const startedCount = doneCount(stage)
  const knownResults = maps.slice(0, startedCount)
  const currentEvents = useMemo(() => current ? eventsFor(current) : [], [current])
  const selectedEvents = useMemo(() => selected ? eventsFor(selected) : [], [selected])
  const chartEvents = selectedEvents.filter((event) => event.t <= timeOnChart)
  const factEvents = !draftPhase && (stage.kind === 'pregame' || stage.kind === 'live') ? currentEvents.filter((event) => event.t <= elapsed) : []
  const closeAfter = index === stages.length - 1

  const chooseTab = (map: number) => {
    setTab(map)
    setFocus(null)
    setLogOpen(false)
    setResultGraph(false)
  }
  const go = useCallback((next: number) => {
    const i = Math.max(0, Math.min(next, stages.length - 1))
    const value = stages[i]
    setIndex(i)
    setTab(value.map)
    setElapsed(value.at ?? 0)
    setFocus(null)
    setLogOpen(false)
    setResultGraph(false)
    const url = new URL(location.href)
    url.searchParams.set('series', String(seriesId))
    url.searchParams.set('stage', value.id)
    history.replaceState(null, '', url.href)
  }, [])
  useEffect(() => {
    if (!playing) return
    if (closeAfter) { setPlaying(false); return }
    const timer = setTimeout(() => go(index+1), stage.wait)
    return () => clearTimeout(timer)
  }, [closeAfter, go, index, playing, stage.wait])
  useEffect(() => {
    if (!playing || !current || (stage.kind !== 'live' && stage.kind !== 'pregame')) return
    const max = stage.kind === 'pregame' ? -1 : current.data.duration
    const timer = setInterval(() => setElapsed((t) => Math.min(max, t+(stage.kind === 'pregame' ? 15 : 6))), 450)
    return () => clearInterval(timer)
  }, [current, playing, stage.kind])

  useEffect(() => {
    window.LAB = {
      view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: index }), caption: () => stage.label,
      axes: () => [{ key: 'stage', name: 'Этап', value: stage.id, options: stages.map((s) => ({ v: s.id, label: s.label })) }],
      set(key: string, value: string) {
        if (key !== 'stage') return
        const target = stages.findIndex((s) => s.id === value)
        if (target >= 0) { setPlaying(false); go(target) }
      },
      toggles: () => [], toggle() {},
    }
  }, [go, index, stage.id, stage.label])

  const labels: SegmentOption<number>[] = [
    { value: 0, label: 'О серии' },
    ...maps.slice(0, integrated ? maps.length : Math.max(1, stage.map)).map(map => {
      const complete = map.n <= startedCount
      const live = map.n === stage.map && ['pregame', 'live'].includes(stage.kind)
      return {
        value: map.n, title: `Map ${map.n}`,
        label: <><span>Map {map.n}</span>{integrated
          ? <span className="cycle-map-status" aria-hidden="true">
              {complete ? <Avatar kind="team" id={map.winner} size={14} /> : live && <i />}
            </span>
          : complete && <Icon name="check" size={14} />}</>,
        disabled: !integrated && !stage.map,
        tip: !integrated && !stage.map ? 'Будет доступна с началом драфта' : undefined,
      }
    }),
  ]
  const viewer = (new URLSearchParams(location.search).get('auth') === 'guest' ? 'guest' : 'in') as 'guest' | 'in'
  const chooseStage = (next: number) => { setPlaying(false); go(next) }
  const togglePlay = () => { if (closeAfter) go(0); setPlaying(p => !p) }
  const navigation = <Segment options={labels} value={tab} onChange={chooseTab}
    size={integrated ? 'md' : 'tabs'} aria-label="Серия и карты" />
  const graphActions = <>
    <Button size="s" variant="ghost" icon={integrated ? "list" : undefined} iconStart={integrated ? undefined : "list"} aria-label="События" pressed={logOpen}
      onClick={() => setLogOpen((value) => !value)}>{integrated ? undefined : 'События'}</Button>
    <Popover label="Настройки графика" align="end" trigger={
      <Button size="s" variant="ghost" icon="settings" aria-label="Настройки графика" />
    }>
      <div className="cycle-graph-options">
        <label><input type="checkbox" checked={markers} onChange={(e) => setMarkers(e.target.checked)} /> Метки событий</label>
        <label><input type="checkbox" checked={smooth} onChange={(e) => setSmooth(e.target.checked)} /> Сгладить линию</label>
      </div>
    </Popover>
  </>
  const graph = selected && showGraph && <div className="cycle-graph-frame">
    <Chart map={selected} now={timeOnChart} focus={focus} onFocus={setFocus} events={chartEvents} markers={markers} smooth={smooth} fitRange={integrated} />
    {wonOverlay && <div className="cycle-victory" role="status">
      <img src={mark} alt="" /><WinnerInfo map={selected} final={false} name={teamOf(selected.winner).name} />
    </div>}
  </div>
  return <SiteNavProvider value={siteNav}><EntityHrefProvider value={(kind, id) => {
    if (kind === 'tour' && id === tournament.id) return links.tournament
    if (kind === 'team') {
      const team = DB().team(id)
      return team ? `../../ui-pages/team-engine.html?team=${encodeURIComponent(team.id)}` : undefined
    }
    return undefined
  }}>
    <Header stage={stage} elapsed={elapsed} viewer={viewer} />
    <div className={integrated ? 'cycle-page cycle-page--integrated' : 'cycle-page'}>
      <Breadcrumbs items={[
        { label: 'Турниры', href: links.tournaments },
        { label: tournament.name, href: links.tournament },
        { label: `${displayDate} · ${displayTime} · ${sides.map(id => teamOf(id).name).join(' — ')}` },
      ]} className="cycle-crumbs" />
      <div className="cycle-layout">
        <main className="cycle-main" id="match">
          <Cover stage={stage} elapsed={elapsed} stream={streams} />
          {integrated ? <section className="cycle-surface" aria-label="Серия и карты" data-phase={draftPhase ?? (isCurrent ? stage.kind : 'archive')}>
            <div className="cycle-surface-menu">{navigation}</div>
            {tab === 0 && <SeriesOverview results={knownResults} final={stage.kind === 'final'} />}
            {selected && !available && <div className="cycle-surface-wait">
              <Icon name="hourglass" size={24} />
              <p>Драфт Map {selected.n} ещё не начался</p>
            </div>}
            {selected && draftPhase && <div className="cycle-surface-draft">
              <TeamBoard map={selected} heroes={draftPhase === 'confirmed'} t={null} />
              <Draft map={selected} phase={draftPhase} />
            </div>}
            {selected && showGraph && <>
              <div className="cycle-surface-chart">
                <div className="cycle-plot">
                  <div className="cycle-plot-menu">
                    <h2>Перевес по золоту</h2>
                    <div className="cycle-tab-actions">{graphActions}</div>
                  </div>
                  {graph}
                </div>
                {logOpen && <EventList events={chartEvents} onPick={setFocus} onClose={() => setLogOpen(false)} />}
              </div>
              <TeamBoard map={selected} heroes t={focus ?? timeOnChart} />
            </>}
          </section> : <>
          <div className="cycle-tabs">
            {navigation}
            <div className="cycle-tab-actions">
              {summary && <Button size="s" variant="ghost" onClick={() => { setResultGraph((show) => !show); setLogOpen(false) }}>
                {resultGraph ? 'Итоги карты' : 'График карты'}
              </Button>}
              {showGraph && graphActions}
            </div>
          </div>

          {selected && <section className="cycle-field" aria-label={`Map ${selected.n}`} data-phase={isCurrent ? stage.kind : 'archive'}>
            {draftPhase && <>
              <TeamBoard map={selected} heroes={draftPhase === 'confirmed'} t={null} />
              <Draft map={selected} phase={draftPhase} />
            </>}
            {showGraph && <>
              <TeamBoard map={selected} heroes t={focus ?? timeOnChart} />
              <Widget head="line" title="Перевес по золоту" sub={`Map ${selected.n}`} fluid
                actions={<div className="cycle-chart-legend"><span className="radiant"><i />Radiant</span><span className="dire"><i />Dire</span></div>}>
                {graph}
              </Widget>
            </>}
            {summary && !showGraph && <>
              <div className="cycle-result-banner" role="status">
                <div><Icon name="trophy" size={22} /><WinnerInfo map={selected} final={stage.kind === 'final'}
                  name={teamOf(stage.kind === 'final' ? seriesWinner : selected.winner).name} /></div>
                {stage.kind === 'break' && <span>До драфта Map {selected.n+1}</span>}
                {stage.kind === 'final' && <Button size="s" variant="ghost" onClick={() => chooseTab(0)}>О серии</Button>}
              </div>
              <MapResult map={selected} final={stage.kind === 'final'} />
            </>}
          </section>}
          <SeriesStats roster={maps[0]} />
          </>}
          <section className="cycle-description" aria-labelledby="cycle-description">
            <h2 id="cycle-description">О матче</h2>
            <p>{teamOf(sides[0]).name} и {teamOf(sides[1]).name} встретились {displayDate} в {displayTime} МСК в полуфинале верхней сетки {tournament.name}. Серия Dota 2 сыграна в формате BO{match.bo}. Здесь можно посмотреть ход каждой карты, драфт, события и статистику игроков.</p>
          </section>
        </main>

        {!integrated && <aside className="cycle-aside" aria-label="Разбор серии">
          {logOpen && showGraph ? <EventList events={chartEvents} onPick={setFocus} onClose={() => setLogOpen(false)} /> : <>
            <SeriesFacts results={knownResults} current={current ?? null} events={factEvents} started={stage.kind !== 'series'} />
            {selected && (showGraph || summary) && <DraftHistory map={selected} />}
          </>}
        </aside>}
      </div>
    </div>
    <aside className="cycle-demo" aria-label="Управление прототипом">
      <div className="cycle-demo-inner">
        <span className="cycle-demo-label">Сценарий v{__MATCH_CYCLE_VERSION__}</span>
        <Button size="s" variant="ghost" disabled={index === 0} onClick={() => chooseStage(index-1)}>Назад</Button>
        <select aria-label="Этап сценария" value={index} onChange={(e) => chooseStage(Number(e.target.value))}>
          {stages.map((s, i) => <option key={s.id} value={i}>{s.label}</option>)}
        </select>
        <Button size="s" variant="ghost" disabled={closeAfter} onClick={() => chooseStage(index+1)}>Далее</Button>
        <Button size="s" variant="primary" onClick={togglePlay}>{playing ? 'Пауза' : 'Проиграть'}</Button>
        <label className="cycle-demo-streams"><input type="checkbox" checked={streams} onChange={(e) => setStreams(e.target.checked)} /> Кнопка трансляций</label>
      </div>
    </aside>
  </EntityHrefProvider></SiteNavProvider>
}

createRoot(document.getElementById('root')!).render(<App />)
