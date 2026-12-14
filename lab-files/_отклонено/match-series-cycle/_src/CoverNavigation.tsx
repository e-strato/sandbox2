import { useState } from 'react'
import { Button } from '@/atoms/Button'
import { Icon } from '@/atoms/Icon'
import { Popover } from '@/atoms/Popover'
import { TeamLogo } from '@/atoms/TeamLogo'
import { MAPS } from '@/match/data/maps'
import { SERIES_BY_STATE, dbx, seriesMatch } from '@/match/data/series'
import type { MatchState } from '@/match/state'
import { scoreAt } from '@/match/data/teams'
import './cover-navigation.css'

const styles = ['links', 'timeline', 'picker', 'cards', 'pager'] as const
type Style = typeof styles[number]

export function isCoverNavigation(style: string | undefined): style is Style {
  return styles.some((value) => value === style)
}

type Props = {
  style: Style
  state: MatchState
  selected: number
  onSelect: (value: number) => void
}

export function CoverNavigation({ style, state, selected, onSelect }: Props) {
  const [open, setOpen] = useState(false)
  const series = seriesMatch(state)
  const current = SERIES_BY_STATE[state]
  const live = state === 'live' || state === 'live12'
  const cards = Array.from({ length: series.bo }, (_, index) => {
    const n = index + 1
    const result = series.maps[index]
    const data = result && MAPS[result.id]
    const active = n === current.cur && !result
    return {
      n, name: `Map ${n}`, winner: result?.win,
      score: data ? scoreAt(data, data.duration) : undefined,
      status: result ? dbx().name(result.win, 'mid') : active ? live ? current.minute ?? 'Идёт' : 'Драфт' : 'Ожидается',
      active, available: Boolean(result || active),
    }
  })
  const available = cards.filter((map) => map.available)
  const activeIndex = available.findIndex((map) => map.n === selected)
  const previous = available[activeIndex - 1]
  const next = available[activeIndex + 1]
  const activeMap = cards.find((map) => map.n === selected)
  const select = (n: number) => {
    onSelect(n)
    setOpen(false)
  }
  const overview = <button type="button" className="match-cover-overview"
    aria-current={selected === 0 ? 'page' : undefined} onClick={() => select(0)}>О серии</button>

  if (style === 'picker') {
    return <nav className="match-cover-nav match-cover-nav--picker" aria-label="Серия и карты">
      {overview}
      <Popover label="Выбор карты" align="end" open={open} onOpenChange={setOpen}
        trigger={<Button size="s" iconEnd="chevron-down" aria-label="Выбрать карту">
          {activeMap ? <>{activeMap.name} <span className="match-cover-nav-meta">{activeMap.status}</span></> : 'Карты серии'}
        </Button>}>
        <div className="match-cover-options">{cards.map((map) =>
          <Button key={map.n} size="s" variant="ghost" spread disabled={!map.available}
            aria-current={selected === map.n ? 'page' : undefined} onClick={() => select(map.n)}>
            {map.name}<span className="match-cover-nav-meta">{map.status}</span>
          </Button>
        )}</div>
      </Popover>
    </nav>
  }

  if (style === 'pager') {
    return <nav className="match-cover-nav match-cover-nav--pager" aria-label="Серия и карты">
      {overview}
      <div className="match-cover-pager">
        <Button size="s" variant="ghost" icon="chevron-left" aria-label="Предыдущая карта"
          disabled={!previous} onClick={() => previous && select(previous.n)} />
        <span aria-live="polite"><b>{activeMap?.name ?? 'Карты серии'}</b>
          <small>{activeMap?.status ?? `Сыграно ${series.maps.length} из ${series.bo}`}</small>
        </span>
        <Button size="s" variant="ghost" icon="chevron-right" aria-label="Следующая карта"
          disabled={!next} onClick={() => next && select(next.n)} />
      </div>
    </nav>
  }

  return <nav className={`match-cover-nav match-cover-nav--${style}`} aria-label="Серия и карты">
    {overview}
    <ol className="match-cover-map-list">{cards.map((map) => <li key={map.n}>
      <button type="button" disabled={!map.available} onClick={() => select(map.n)}
        aria-current={selected === map.n ? 'page' : undefined}
        className={`match-cover-map${map.active && live ? ' is-live' : ''}`}>
        {style === 'timeline' && <span className="match-cover-map-node" aria-hidden="true">
          {map.winner ? <TeamLogo team={map.winner} size={16} alt="" /> : map.n}
        </span>}
        <span className="match-cover-map-main">
          <b>{map.name}</b>
          {style === 'links' ? (map.winner ? <TeamLogo team={map.winner} size={14} alt="" /> : map.active && live && <i className="match-cover-nav-dot" />)
            : <small>{map.status}</small>}
        </span>
        {style === 'cards' && <span className="match-cover-card-score" title={map.score ? "Фраги Radiant : Dire" : undefined}>
          {map.score ? <>{map.score.radiant} : {map.score.dire}</> : map.active && live ? <Icon name="sensors" size={16} /> : <Icon name={map.available ? 'swords' : 'lock'} size={14} />}
        </span>}
      </button>
    </li>)}</ol>
  </nav>
}
