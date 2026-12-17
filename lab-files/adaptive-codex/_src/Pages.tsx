import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import { configureSiteMatchHref, configureSiteNav } from '@/engine/common/SiteHeader'
import { MatchPage } from '@/engine/pages/Match'
import { ToursPage } from '@/engine/pages/Tournaments'
import { Event } from './Event'
import { entity, href, matchOfDay, query, site, tourLink } from './routes'

const page = query.get('page')
const state = query.get('state')
document.body.dataset.header = query.get('header') || 'compact'
configureSiteNav({ href: site })
configureSiteMatchHref(m => href('match', m.id))

createRoot(document.getElementById('root')!).render(
  page === 'tournaments' ? <ToursPage tourHref={tourLink} matchHref={matchOfDay} entityHref={entity} />
  : page === 'tournament' ? <Event tour={state === 'ep7' ? 'ep7' : 'ti'} />
  : <MatchPage seriesId={state && state !== 'live' ? state : undefined} mapId={query.get('map') || undefined}
      matchesHref={href('matches', 'live')} entityHref={entity} />
)
