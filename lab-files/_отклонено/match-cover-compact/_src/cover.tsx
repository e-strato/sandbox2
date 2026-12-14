import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Button } from '@/atoms/Button'
import { EntityHrefProvider, EntityTag } from '@/atoms/EntityTag'
import { TeamLogo } from '@/atoms/TeamLogo'
import { Header } from '@/engine/match/Header'
import { MatchCover } from '@/engine/match/MatchCover'
import { MAPS } from '@/match/data/maps'
import { dbx, seriesMatch, SERIES_BY_STATE, type DbMatch } from '@/match/data/series'
import { scoreAt } from '@/match/data/teams'
import type { MatchState } from '@/match/state'
import '@/tokens/tokens.css'
import './cover.css'

const variant = document.body.dataset.cover ?? 'inline'
const states = [
  { v: 'pre0', label: 'До начала' }, { v: 'draft', label: 'Драфт' },
  { v: 'live', label: 'Идёт' }, { v: 'post', label: 'Завершено' },
] as const
const widths = [{ v: '1044', label: '1044 px' }, { v: '804', label: '804 px' }] as const
const availableState = (input: string | null) => states.find(({ v }) => v === input)?.v ?? 'live'
const query = new URLSearchParams(location.search)
const startAt = new Intl.DateTimeFormat('ru', {
  timeZone: 'Europe/Moscow', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
})
const time = new Intl.DateTimeFormat('ru', { timeZone: 'Europe/Moscow', hour: '2-digit', minute: '2-digit' })
const duration = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

function Team({ id }: { id: string }) {
  const name = dbx().name(id)
  return <span className="short-cover-team" title={name}>
    <TeamLogo team={id} size={24} alt="" /><b>{name}</b>
  </span>
}

function Details({ match, state, tab, kind }: {
  match: DbMatch
  state: MatchState
  tab: number
  kind: 'both' | 'identity' | 'results'
}) {
  const current = SERIES_BY_STATE[state]
  const tour = dbx().tour(match.tour)
  const options = Array.from({ length: match.bo }, (_, i) => {
    const result = match.maps[i]
    const map = result && MAPS[result.id]
    const score = map ? scoreAt(map, map.duration) : undefined
    return { n: i + 1, result, map, score }
  })
  const identity = <dl className="short-cover-meta">
    <div><dt>Турнир</dt><dd><EntityTag kind="tour" id={match.tour} label={tour?.name} size="s" /></dd></div>
    <div><dt>Стадия</dt><dd>{String(match.stage ?? '—')}</dd></div>
    <div><dt>Начало</dt><dd>{startAt.format(new Date(match.start))} МСК</dd></div>
    <div><dt>Формат</dt><dd>BO{match.bo}</dd></div>
  </dl>
  const results = <ol className="short-cover-results" aria-label="Карты серии">
    {options.filter(({ n }) => !tab || n === tab).map(({ n, result, map, score }) =>
      <li key={n}>
        <b>Map {n}</b>
        <span>{result ? <EntityTag kind="team" id={result.win} size="s" />
          : n === current.cur ? state === 'draft' ? 'Драфт' : 'Идёт' : 'Ожидается'}</span>
        <span className="short-cover-numbers" title={score ? 'Фраги Radiant : Dire' : undefined}>
          {score && map ? <>{score.radiant} : {score.dire} · {duration(map.duration)}</>
            : n === current.cur ? current.minute : '—'}
        </span>
      </li>)}
  </ol>
  return <div className={`short-cover-details short-cover-details--${kind}`}>
    {kind !== 'results' && <section aria-label="О матче">{identity}</section>}
    {kind !== 'identity' && <section aria-label={tab ? `О карте ${tab}` : 'Все карты'}>{results}</section>}
  </div>
}

type Section = 'identity' | 'results'
function Cover({ state, tab, onTab, opened, onOpened }: {
  state: MatchState
  tab: number
  onTab: (value: number) => void
  opened: boolean
  onOpened: (value: boolean) => void
}) {
  const match = seriesMatch(state)
  const [section, setSection] = useState<Section>('results')
  const handle = useRef<HTMLButtonElement | null>(null)
  const tour = dbx().tour(match.tour)
  const live = match.state === 'live'
  const score = state === 'pre0' ? time.format(new Date(match.start)) : match.score?.join(' : ') ?? '0 : 0'
  const status = state === 'draft' ? 'Драфт' : live ? 'Идёт' : state === 'post' ? 'Завершено' : 'Скоро'
  const chooseTab = (value: number) => {
    onTab(value)
    if (variant === 'context' && opened) setSection('results')
  }
  const marker = <span className={`short-cover-state${live ? ' is-live' : ''}`}>
    {live && <i aria-hidden="true" />}{status}
  </span>
  const scoreLabel = <span className="short-cover-score">{score}</span>
  const tournament = <span className="short-cover-tournament" title={tour?.name}>
    {tour?.name ?? 'Турнир'} <span>BO{match.bo}</span>
  </span>
  const closeOnEscape = (event: React.KeyboardEvent) => {
    if (event.key !== 'Escape' || !opened || event.defaultPrevented) return
    event.preventDefault()
    onOpened(false)
    handle.current?.focus()
  }

  return <section className={`short-cover short-cover--${variant}`} data-open={opened} aria-label="Шапка матча" onKeyDown={closeOnEscape}>
    <div className="short-cover-bar">
      <div className="short-cover-match">
        <Team id={match.a} />
        {scoreLabel}
        <Team id={match.b} />
      </div>
      <div className="short-cover-info">
        {marker}
        {tournament}
      </div>
      <div className="short-cover-controls">
        <Header state={state} value={tab} onChange={chooseTab} statLabel="О серии" />
        <Button size="s" variant="ghost" className="short-cover-toggle"
          iconEnd={opened ? 'chevron-up' : 'chevron-down'}
          aria-expanded={opened} aria-controls="short-cover-panel"
          onClick={(event) => { handle.current = event.currentTarget; onOpened(!opened) }}>
          {opened ? 'Свернуть' : 'Раскрыть'}
        </Button>
      </div>
    </div>
    <div id="short-cover-panel" className="short-cover-panel" hidden={!opened}>
      {variant === 'context' && <div className="short-cover-sections" aria-label="Разделы подробностей">
        <Button size="s" variant="ghost" pressed={section === 'results'} onClick={() => setSection('results')}>Карты</Button>
        <Button size="s" variant="ghost" pressed={section === 'identity'} onClick={() => setSection('identity')}>О турнире</Button>
      </div>}
      <Details match={match} state={state} tab={tab} kind={variant === 'context' ? section : 'both'} />
    </div>
  </section>
}

function App() {
  const [state, setState] = useState<MatchState>(() => availableState(query.get('state')))
  const [width, setWidth] = useState(query.get('width') === '804' ? '804' : '1044')
  const [tab, setTab] = useState(0)
  const [open, setOpen] = useState(query.get('open') === '1')
  useEffect(() => {
    window.LAB = {
      view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }), caption: () => '',
      axes: () => [
        { key: 'state', name: 'Матч', value: state, options: [...states] },
        { key: 'width', name: 'Ширина шапки', value: width, options: [...widths] },
      ],
      set(key: string, value: string) {
        if (key === 'state') { setState(availableState(value)); setTab(0) }
        if (key === 'width') setWidth(value === '804' ? '804' : '1044')
      },
      toggles: () => variant === 'current' ? [] : [{ key: 'open', name: 'Раскрыто', value: open }],
      toggle(key: string) { if (key === 'open') setOpen((value) => !value) },
    }
  }, [state, width, open])
  return <main className="short-cover-stage" data-width={width}>
    <EntityHrefProvider value={(kind) => kind === 'tour' ? '../../ui-pages/tournament-engine.html?tour=ti' : undefined}>
      {variant === 'current'
        ? <MatchCover key={state} state={state} small />
        : <Cover state={state} tab={tab} onTab={setTab} opened={open} onOpened={setOpen} />}
    </EntityHrefProvider>
  </main>
}

createRoot(document.getElementById('root')!).render(<App />)
