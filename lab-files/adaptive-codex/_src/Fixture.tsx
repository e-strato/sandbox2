import type { ReactNode } from 'react'
import { t, tdb } from '@/i18n'
import { Button } from '@/atoms/Button'
import { useHeaderPrefs } from '@/engine/common/SiteHeader'
import { EXAMPLE_STREAMS } from '@/engine/common/PageHeader'
import { StreamsButton } from '@/common/StreamsButton'
import type { SeriesView } from '@/engine/schedule/model'
import { Team, status } from './Card'
import { tourLink } from './routes'

export function Fixture({ s, zone, tabs, back }: {
  s: SeriesView, zone: string, tabs: ReactNode, back: string
}) {
  const { spoil } = useHeaderPrefs()
  const tour = s.tournament.known ? s.tournament.value : null
  const link = tour && tourLink(tour)
  const score = s.score.known ? (spoil ? '• : •' : s.score.value.join(' : ')) : t('schedule:topBanner.vs')
  const detail = [s.stage.known && tdb(s.stage.value), s.bestOf.known && t('schedule:liveCard.bo', { n: s.bestOf.value })].filter(Boolean)
  const streaming = ['draft','live','between_maps'].includes(s.phase.kind)
  return <header className="v3-fixture" data-phase={s.phase.kind}>
    <div className="v3-path">
      <Button variant="ghost" size="m" icon="chevron-left" href={back} aria-label={t('common:nav.matches')} />
      <a href={link || undefined}>{tour?.name ?? t('common:nav.matches')}<small>{detail.join(' · ')}</small></a>
      {streaming && <StreamsButton list={EXAMPLE_STREAMS} trigger={<Button icon="sensors" size="m" aria-label={t('common:header.streams')} />} />}
    </div>
    <a className="v3-score" href={link || undefined} title={tour?.name}><Team team={s.teams[0]} small /><strong>{score}</strong><Team team={s.teams[1]} small /></a>
    <div className="v3-phase">{status(s, zone).filter(Boolean).join(' · ')}</div>
    <div className="ac-board-tabs">{tabs}</div>
  </header>
}
