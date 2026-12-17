import { useState, useRef } from 'react'
import { t } from '@/i18n'
import { Button } from '@/atoms/Button'
import { useHeaderPrefs } from '@/engine/common/SiteHeader'
import { gameSet, useGames } from '@/engine/common/GamesFilter'
import { useSiteSchedule } from '@/engine/pages/Schedule/v10/site-data'
import { SchedulePageV11, defaultFilter, tabOf, type ScheduleFilter } from '@/engine/pages/Schedule/v13/SchedulePage'
import { filterFromUrl, filterToUrl } from '@/engine/pages/Schedule/v10/filter-url'
import type { ScheduleView, SeriesView } from '@/engine/schedule/model'
import { Team, status } from '../Card'
import { href, query } from '../routes'
import { visit } from './history'
import '@/engine/schedule/TopBanner/v3/TopBanner.css'
import duel from '@/engine/schedule/TopBanner/v2/img/duel.jpg'
import player from '@/engine/schedule/TopBanner/v2/img/player.jpg'
import final from '@/engine/schedule/TopBanner/v2/img/final.jpg'
import favorite from '@/engine/schedule/TopBanner/v2/img/favorite.jpg'

const covers = [duel, player, final, favorite]
const decider = (s: SeriesView) => s.bestOf.known && s.map?.number === s.bestOf.value

// Афиши и карточки читают один вход, включая точный ID карты.
function Posters({ series, zone, open }: { series: SeriesView[], zone: string, open: (id: string, map?: string) => string }) {
  const { spoil } = useHeaderPrefs()
  const [index, set] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  const games = gameSet(useGames())
  const items = series.filter(s => games.has(s.discipline) && s.teams.every(x => x.known) && tabOf(s) === 'live')
    .sort((a,b) => Number(decider(b)) - Number(decider(a))).slice(0, covers.length)
  if (!items.length) return null
  return <section className="top-banner3__n" aria-label={t('schedule:topBanner.title')}>
    <div ref={track} className="top-banner3__track" onScroll={e => {
      const el = e.currentTarget
      set(Math.round(el.scrollLeft / el.clientWidth))
    }}>
      {items.map((s, i) => <a key={s.id} className="top-banner3__slide" href={open(s.id,s.map?.id)}>
        <img className="top-banner3__img" src={covers[i]} alt="" />
        <span className="ios-live">{status(s, zone)[0]}</span>
        <span className="top-banner3__cap">
          <b className="top-banner3__why">{s.tournament.known && s.tournament.value.name}</b>
          <span className="top-banner3__teams"><Team team={s.teams[0]} small /><small>{s.score.known && !spoil ? s.score.value.join(' : ') : t('schedule:topBanner.vs')}</small><Team team={s.teams[1]} small /></span>
          <span className="top-banner3__when is-live">{status(s, zone).slice(1).filter(Boolean).join(' · ')}</span>
        </span>
      </a>)}
    </div>
    {items.length > 1 && <div className="v3-bars">{items.map((s, i) => <Button key={s.id} size="m" iconOnly variant="ghost"
      aria-label={t('schedule:v8.matchN', { n: i + 1 })} aria-current={i === index}
      onClick={() => { if (track.current) track.current.scrollLeft = track.current.clientWidth * i }}><i /></Button>)}</div>}
  </section>
}

export function Listing() {
  const initial = query.get('state')
  const source = useSiteSchedule()
  const { spoil } = useHeaderPrefs()
  const view: ScheduleView = initial === 'error' ? { kind: 'error', code: 'network' }
    : initial === 'empty' && source.kind === 'ready' ? { ...source, series: [], selectedId: null } : source
  const [filter, change] = useState<ScheduleFilter>(() => ({
    ...defaultFilter(view), ...(initial === 'soon' || initial === 'done' || initial === 'live' ? { tab: initial } : {}), ...filterFromUrl(),
  }))
  const open = (id: string, map?: string) => {
    const link = new URL(href('match', id, map), location.href)
    link.searchParams.set('backTab', filter.tab)
    return link.href
  }
  return <SchedulePageV11 view={view} filter={filter} spoil={spoil}
    onOpenSeries={(id, map) => visit(open(id, map))}
    onFilterChange={next => {
      change(next)
      filterToUrl(next)
      window.scrollTo(0, 0)
    }}
    onRetry={() => visit(href('matches', filter.tab))}
    top={view.kind === 'ready' && filter.tab === 'live' && !filter.tournament_id && <Posters series={view.series} zone={view.timezone} open={open} />} />
}
