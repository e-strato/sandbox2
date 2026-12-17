import type { ReactNode } from 'react'
import { t, tdb } from '@/i18n'
import { Button } from '@/atoms/Button'
import { useHeaderPrefs } from '@/engine/common/SiteHeader'
import type { SeriesView } from '@/engine/schedule/model'
import { Team, status } from './Card'
import { tourLink } from './routes'

export function Scoreboard({ s, zone, tabs, back }: {
  s: SeriesView, zone: string, tabs: ReactNode, back: string
}) {
  const { spoil } = useHeaderPrefs()
  const tour = s.tournament.known ? s.tournament.value : null
  const link = tour && tourLink(tour)
  const score = s.score.known ? (spoil ? '• : •' : s.score.value.join(' : ')) : t('schedule:topBanner.vs')
  const details = [s.stage.known && tdb(s.stage.value), s.bestOf.known && t('schedule:liveCard.bo', { n: s.bestOf.value })].filter(Boolean)
  const phase = status(s, zone)
  return <div className="ac-board" data-phase={s.phase.kind}>
    <div className="ac-trail">
      <Button href={back} variant="ghost" size="m" icon="chevron-left" aria-label={t('common:nav.matches')} />
      {link ? <a href={link}>{tour.name}</a> : <span>{tour?.name ?? t('common:nav.matches')}</span>}
      <span>{details.join(' · ')}</span>
    </div>
    <div className="ac-board-pair">
      <Team team={s.teams[0]} /><strong>{score}</strong><Team team={s.teams[1]} />
    </div>
    <div className="ac-board-state"><b>{phase[0]}</b>{phase.slice(1).filter(Boolean).join(' · ')}</div>
    <div className="ac-board-tabs">{tabs}</div>
  </div>
}
