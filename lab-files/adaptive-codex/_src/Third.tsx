import { createRoot } from 'react-dom/client'
import { lazy, Suspense, useEffect, useState } from 'react'
import '@/tokens/tokens.css'
import { t } from '@/i18n'
import { Button } from '@/atoms/Button'
import { MenuRow } from '@/atoms/MenuList'
import { useAvatar } from '@/engine/common/SiteHeader'
import MARK from '../../../../goatscout-design/logo/mark-white.svg'
import { Dialog } from '@/atoms/Dialog'
import { FilterPanel, useTableFilter } from '@/common/TableFilter/v2/filter-base'
import { configureSiteMatchHref, configureSiteNav } from '@/engine/common/SiteHeader'
import { useSiteSchedule } from '@/engine/pages/Schedule/v10/site-data'
import { MatchPage } from '@/engine/pages/Match'
import { ToursPage } from '@/engine/pages/Tournaments/v14/ToursPage'
import { Competition } from './Competition'
import { Listing } from './Listing'
import { entity, eventLink, href, matchOfDay, query, site, tourLink } from './routes'

const page = query.get('page') || 'matches'
const state = query.get('state') || 'live'
document.body.dataset.header = query.get('header') || 'full'
const extra = {
  teams: lazy(async () => ({ default: (await import('@/engine/pages/TeamsList')).TeamsListPage })),
  players: lazy(async () => ({ default: (await import('@/engine/pages/PlayersList')).PlayersListPage })),
  heroes: lazy(async () => ({ default: (await import('@/engine/pages/HeroesList')).HeroesListPage })),
  profile: lazy(async () => ({ default: (await import('@/engine/pages/Profile')).ProfilePage })),
}
const target = (key: string) => Object.hasOwn(extra, key) ? href(key, 'index') : site(key)
configureSiteNav({ href: target })
configureSiteMatchHref(m => href('match', m.id))

const sections = ['matches', 'tournaments', 'teams', 'players', 'heroes']
function Navigation({ search }: { search: () => void }) {
  const avatar = useAvatar()
  const active = page === 'tournament' ? 'tournaments' : page === 'match' ? 'matches' : page
  const returnTab = page === 'match' && query.get('backTab')
  return <nav className="v3-nav" aria-label={t('common:nav.aria')}>
      <Button variant="ghost" size="m" onClick={search} aria-current={active !== 'matches' && active !== 'profile' ? 'page' : undefined}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <span>{t('common:nav.menu')}</span>
      </Button>
    <a href={returnTab ? href('matches', returnTab) : site('matches')} aria-current={active === 'matches' ? 'page' : undefined}>
      <img src={MARK} alt="" width={28} height={28} /><span>{t('common:nav.matches')}</span>
    </a>
    <a href={target('profile')} aria-current={page === 'profile' ? 'page' : undefined}>
      <img className="v3-avatar" src={avatar} alt="" width={24} height={24} /><span>{t('common:nav.profile')}</span>
    </a>
  </nav>
}

function Search({ close }: { close: () => void }) {
  const source = useSiteSchedule()
  const results = [
    { name: 'The International 2026', url: eventLink('ti'), sub: t('common:nav.tournaments') },
    { name: 'FISSURE Universe Episode 7', url: eventLink('ep7'), sub: t('common:nav.tournaments') },
  ]
  if (source.kind === 'ready') for (const s of source.series) {
    if (!s.teams.every(x => x.known)) continue
    const name = s.teams.map(x => x.known && x.value.name).join(' — ')
    results.push({ name, url: href('match', s.id), sub: s.tournament.known ? s.tournament.value.name : t('common:nav.matches') })
  }
  const f = useTableFilter([{ key: 'q', label: t('common:filter.search'), type: 'search', get: r => r.name + ' ' + r.sub }], results, { open: true })
  return <Dialog title={t('common:nav.menu')} onClose={close}>
    <div className="v3-search"><FilterPanel f={f} />
      {!f.count ? <div className="v3-menu">{sections.map(k =>
        <MenuRow key={k} label={t('common:nav.' + k)} href={target(k)} end="chevron" onClick={close} />)}</div>
        : <div className="v3-results">{f.rows.length ? f.rows.map(x => <a key={x.url} href={x.url}>{x.name}<small>{x.sub}</small></a>) : t('common:table.empty')}</div>}
    </div>
  </Dialog>
}

function App() {
  const Other = Object.hasOwn(extra, page) ? extra[page as keyof typeof extra] : null
  const [search, show] = useState(false)
  useEffect(() => {
    const open = () => show(true)
    const click = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest('.site-header__search')) open()
    }
    const slash = (e: KeyboardEvent) => {
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !document.querySelector('[role="dialog"]')) {
        e.preventDefault(); open()
      }
    }
    document.addEventListener('click', click)
    document.addEventListener('keydown', slash)
    return () => { document.removeEventListener('click', click); document.removeEventListener('keydown', slash) }
  }, [])
  return <>
    {Other ? <Suspense fallback={null}><Other entityHref={entity} /></Suspense> : page === 'matches' ? <Listing />
      : page === 'tournaments' ? <ToursPage tourHref={tourLink} matchHref={matchOfDay} entityHref={entity} />
      : page === 'tournament' ? <Competition tour={state === 'ep7' ? 'ep7' : 'ti'} />
      : <MatchPage seriesId={state === 'live' ? undefined : state} mapId={query.get('map') || undefined}
          matchesHref={href('matches', query.get('backTab') || 'live')} entityHref={entity} />}
    <Navigation search={() => show(true)} />
    {search && <Search close={() => show(false)} />}
  </>
}
createRoot(document.getElementById('root')!).render(<App />)
