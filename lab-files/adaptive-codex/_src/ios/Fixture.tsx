import type { ReactNode } from 'react'
import { t, tdb, locale } from '@/i18n'
import { allMatches } from '@/engine/schedule/data'
import { Button } from '@/atoms/Button'
import { Icon } from '@/atoms/Icon'
import { Popover } from '@/atoms/Popover'
import { useHeaderPrefs } from '@/engine/common/SiteHeader'
import { EXAMPLE_STREAMS, PhAbout, tourRows, tourFmt } from '@/engine/common/PageHeader'
import { StreamsButton } from '@/common/StreamsButton'
import type { SeriesView } from '@/engine/schedule/model'
import { Team, status } from '../Card'
import { tourLink } from '../routes'
import { back as returnToList } from './history'

export function Fixture({ s, zone, tabs, back }: {
  s: SeriesView, zone: string, tabs: ReactNode, back: string
}) {
  const { spoil } = useHeaderPrefs()
  const tour = s.tournament.known ? s.tournament.value : null
  const link = tour && tourLink(tour)
  const key = link && new URL(link,location.href).searchParams.get('state') === 'ep7' ? 'ep7' : 'ti'
  const score = s.score.known ? (spoil ? '• : •' : s.score.value.join(' : ')) : t('schedule:topBanner.vs')
  const detail = [s.stage.known && tdb(s.stage.value), s.bestOf.known && t('schedule:liveCard.bo', { n: s.bestOf.value })].filter(Boolean)
  const streaming = ['draft','live','between_maps'].includes(s.phase.kind)
  const pending = allMatches().find(m => m.id === s.id && m.tbd)
  const phase = pending ? [new Date(pending.start).toLocaleDateString(locale(), { day: 'numeric', month: 'short', timeZone:'UTC' }), t('schedule:card.timeTbd')]
    : status(s, zone).filter(Boolean)
  const wideName = s.teams.some(team => team.known && team.value.name.length > 24)
  return <header className="v3-fixture" data-phase={s.phase.kind}>
    <div className="ios-context">
      <Button variant="ghost" size="m" icon="chevron-left" aria-label={t('common:nav.matches')} onClick={() => returnToList(back)} />
      <a className="ios-crumb" href={back}>{t('common:nav.matches')}<Icon name="chevron-right" size={16} /></a>
      <a className="ios-event" href={link || undefined}><span>{tour?.name ?? t('common:nav.matches')}{link && <Icon name="chevron-right" size={14} />}</span>
        {detail.length > 0 && <small>{detail.join(' · ')}</small>}</a>
      {link && <Popover label={t('match:cover.aboutTour')} align="end" className="page-header-pop page-header-pop--about"
          trigger={<Button variant="ghost" icon="info-outline" size="m" aria-label={t('match:cover.aboutTour')} />}>
          <div className="page-header-about__header"><a href={link}>{tour?.name}</a></div>
          <PhAbout rows={tourRows(key)} format={tourFmt(key)} />
        </Popover>}
    </div>
    <div className="v3-score" data-long={wideName}>
      {wideName ? s.teams.map((team,i) => <div key={i}><Team team={team} small />
        <strong>{s.score.known ? (spoil ? '•' : s.score.value[i]) : '—'}</strong></div>) :
        <><Team team={s.teams[0]} small /><strong>{score}</strong><Team team={s.teams[1]} small /></>}
    </div>
    <div className="ios-status">
      <div className="v3-phase">{phase.join(' · ')}</div>
      {streaming && <StreamsButton list={EXAMPLE_STREAMS} trigger={<Button variant="ghost" icon="sensors" size="m" aria-label={t('common:header.streams')} />} />}
    </div>
    <div className="ac-board-tabs">{tabs}</div>
  </header>
}
