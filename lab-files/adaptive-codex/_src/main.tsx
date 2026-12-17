import { createRoot } from 'react-dom/client'
import { useRef, useState } from 'react'
import '@/tokens/tokens.css'
import { lang, t } from '@/i18n'
import { Button } from '@/atoms/Button'
import { EntityHrefProvider } from '@/atoms/EntityTag'
import { configureSiteNav, configureSiteMatchHref, useHeaderPrefs } from '@/engine/common/SiteHeader'
import { useSiteSchedule } from '@/engine/pages/Schedule/v10/site-data'
import { SchedulePageV11, defaultFilter, tabOf, type ScheduleFilter } from '@/engine/pages/Schedule/v12/SchedulePage'
import { filterFromUrl, filterToUrl } from '@/engine/pages/Schedule/v10/filter-url'
import type { ScheduleView, SeriesView } from '@/engine/schedule/model'
import { series, Team, status, app } from './Card'
import duel from '@/engine/schedule/TopBanner/v2/img/duel.jpg'
import player from '@/engine/schedule/TopBanner/v2/img/player.jpg'
import final from '@/engine/schedule/TopBanner/v2/img/final.jpg'
import favorite from '@/engine/schedule/TopBanner/v2/img/favorite.jpg'

const q = new URLSearchParams(location.search)
for (const k of ['card', 'tablet', 'tabs', 'banner', 'header']) document.body.dataset[k] = q.get(k) ?? ''
const initial = q.get('state')
configureSiteNav({ href: target => {
  if (target === 'terms' || target === 'privacy') return '../ui-pages/legal-engine.html?doc=' + target + '&lang=' + lang
  if (target === 'login') return '../ui-pages/login-engine.html?lang=' + lang
  return ['matches', 'home'].includes(target) ? location.href : app(target)
} })
configureSiteMatchHref(m => series(m.id))

// Слайды из того же списка, что карточки. У каждого есть адрес серии.
const covers = [duel, player, final, favorite]
function Highlights({ items, zone }: { items: SeriesView[], zone: string }) {
  const track = useRef<HTMLDivElement>(null)
  const [index, select] = useState(0)
  // В афишах сначала решающая карта, затем турниры старшего тира.
  const rank = (s: SeriesView) => s.bestOf.known && s.map?.number === s.bestOf.value
    ? 0 : s.tournament.known ? s.tournament.value.tier : 4
  const slides = items.filter(s => tabOf(s) === 'live').sort((a, b) => rank(a) - rank(b)).slice(0, covers.length)
  if (!slides.length) return null
  return <section className="ac-top" aria-label={t('schedule:topBanner.title')}>
    <div ref={track} className="ac-track" onScroll={e => {
      const el = e.currentTarget
      select(Math.max(0, Math.min(slides.length - 1, Math.round(el.scrollLeft / el.clientWidth))))
    }}>
      {slides.map((s, i) => <a key={s.id} href={series(s.id, s.map?.id)} className="ac-cover">
        <img src={covers[i]} alt="" />
        <span className="ac-context">{s.tournament.known && s.tournament.value.name}</span>
        <span className={s.teams.some(x => x.known && x.value.name.length > 22) ? 'ac-teams ac-long' : 'ac-teams'}>
          <Team team={s.teams[0]} small /><small>{t('schedule:topBanner.vs')}</small><Team team={s.teams[1]} small />
        </span>
        <span className="ac-time">{status(s, zone).filter(Boolean).join(' · ')}</span>
      </a>)}
    </div>
    <div className="ac-pager">
      {slides.map((s, i) => <Button key={s.id} variant="ghost" size="m" iconOnly aria-label={t('schedule:v8.matchN', { n: i + 1 })}
        aria-current={index === i} onClick={() => { const el = track.current!; el.scrollLeft = el.clientWidth * i }}><i /></Button>)}
    </div>
  </section>
}
function Matches() {
  const source = useSiteSchedule()
  const { spoil } = useHeaderPrefs()
  const [mode, setMode] = useState(initial)
  const view: ScheduleView = mode === 'error' ? { kind: 'error', code: 'network' }
    : mode === 'empty' && source.kind === 'ready' ? { ...source, series: [], selectedId: null } : source
  const [filter, change] = useState<ScheduleFilter>(() => ({
    ...defaultFilter(view), ...(initial === 'soon' || initial === 'done' ? { tab: initial } : {}), ...filterFromUrl(),
  }))
  return <SchedulePageV11 view={view} filter={filter} spoil={spoil}
    onOpenSeries={(id, map) => location.assign(series(id, map))}
    onFilterChange={next => {
      if (next.tab !== filter.tab && mode !== 'empty' && mode !== 'error') reportTab(next.tab)
      change(next)
      filterToUrl(next)
    }}
    onRetry={() => {
      if (window.matchMedia('(min-width: 1200px)').matches) location.replace(app('matches?tab=' + filter.tab))
      else {
        setMode('live')
        const url = new URL(location.href)
        url.searchParams.set('state', filter.tab)
        history.replaceState(history.state, '', url)
      }
      reportTab(filter.tab)
    }}
    top={view.kind === 'ready' && <Highlights items={view.series} zone={view.timezone} />} />
}
function reportTab(tab: string) {
  const host = window.parent as Window & { scheduleTab?: (tab: string) => void }
  host.scheduleTab?.(tab)
}
createRoot(document.getElementById('root')!).render(
  <EntityHrefProvider value={(kind, id) => kind === 'team' ? app('team?team=' + encodeURIComponent(id)) : undefined}>
    <Matches />
  </EntityHrefProvider>
)
