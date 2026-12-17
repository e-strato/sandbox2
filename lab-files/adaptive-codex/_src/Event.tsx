import { useRef, useState } from 'react'
import { t } from '@/i18n'
import { Segment } from '@/atoms/Segment'
import { Button } from '@/atoms/Button'
import { EntityTag, EntityHrefProvider } from '@/atoms/EntityTag'
import { CellTagsProvider } from '@/common/Table/Cell'
import { WidgetLook } from '@/atoms/Widget'
import { SiteHeader, useHeaderPrefs } from '@/engine/common/SiteHeader'
import { SiteFooter } from '@/engine/common/SiteFooter'
import { TourCover } from '@/engine/tournament/TourCover'
import { GroupStage } from '@/engine/tournament/GroupStage'
import { HeroStats } from '@/engine/tournament/HeroStats'
import { Roster } from '@/engine/tournament/Roster'
import { Bracket } from '@/engine/tournament/Bracket'
import { bracket, type BMatch, type Side } from '@/engine/tournament/Bracket/v5/data'
import type { TourKey } from '@/tournament/state'
import '@/engine/pages/Tournament/v7/TournamentPage.css'
import '@/engine/pages/Tournament/v8/TournamentPage.css'
import { entity, href, matchOfRound, query } from './routes'

function Pair({ m, tour }: { m: BMatch, tour: TourKey }) {
  const { spoil } = useHeaderPrefs()
  const link = matchOfRound(tour, m)
  const row = (x: Side) => <span className={'ac-seed' + (!spoil && x.win ? ' won' : '')}>
    {x.team ? <EntityTag kind="team" id={x.team} size="l" plain /> : <span>{x.label}</span>}
    {x.from && <small>↓ {x.from}</small>}
    <b>{spoil && (x.score != null || m.ff) ? '•' : m.ff && x.win ? t('tournament:bracket.ff') : x.score}</b>
  </span>
  const Tag = link ? 'a' : 'div'
  return <Tag className="ac-game" data-id={m.id} data-live={m.state === 'live'} href={link}>
    <span className="ac-game-head">
      <b>{m.letter}</b>{m.state === 'live' ? t('schedule:liveCard.live') : m.when ?? t('tournament:bracket.noPair')}
      <small>{m.bo && t('schedule:liveCard.bo', { n: m.bo })}</small>
    </span>
    {row(m.a)}{row(m.b)}
  </Tag>
}

function Rounds({ tour }: { tour: TourKey }) {
  const data = bracket(tour)
  const [lane, choose] = useState<'upper' | 'lower' | 'final'>(tour === 'ti' ? 'upper' : 'final')
  const rounds = lane === 'final' ? [data.final] : data[lane]
  return <section className="ac-rounds">
    <Segment value={lane} onChange={choose} fill options={[
      { value: 'upper', label: t('tournament:bracket.upper') },
      { value: 'lower', label: t('tournament:bracket.lower') },
      { value: 'final', label: t('tournament:bracket.round.gf') },
    ]} />
    {rounds.map(round => <div className="ac-round" key={round.id}>
      <h3>{round.name}</h3>
      <div>{round.matches.map(m => <Pair key={m.id} m={m} tour={tour} />)}</div>
    </div>)}
  </section>
}

export function Event({ tour }: { tour: TourKey }) {
  const [section, change] = useState<'playoff' | 'groups' | 'roster' | 'heroes'>('playoff')
  const tabs = useRef<HTMLDivElement>(null)
  return <EntityHrefProvider value={entity}><CellTagsProvider>
    <div className="etpage etpage3 etpage5 eng-surface ac-event">
      <SiteHeader active="tournaments" viewer="in" />
      <main className="etpage__main">
        <div className="etpage__l"><WidgetLook head="flat">
          <TourCover tour={tour} />
          <div className="ac-sections" ref={tabs}>
            <Segment value={section} onChange={value => {
              change(value)
              const bar = tabs.current
              if (bar && bar.getBoundingClientRect().top <= parseFloat(getComputedStyle(bar).top) + 1)
                bar.nextElementSibling?.scrollIntoView({ block: 'start' })
            }} options={[
              { value: 'playoff', label: t('pages:tournament.playoff') },
              { value: 'groups', label: t('pages:tournament.groups') },
              { value: 'roster', label: t('tournament:roster.title') },
              { value: 'heroes', label: t('tournament:heroes.title') },
            ]} />
          </div>
          <section className="etpage__stage" key={section}>
            {section === 'playoff' ? query.get('bracket') === 'full'
              ? <Bracket tour={tour} matchHref={m => matchOfRound(tour, m)} /> : <Rounds tour={tour} />
              : section === 'groups' ? <GroupStage tour={tour} />
              : section === 'roster' ? <Roster tour={tour} /> : <HeroStats tour={tour} />}
          </section>
        </WidgetLook></div>
      </main>
      <Button className="ac-back" variant="secondary" size="m" iconStart="chevron-left" href={href('tournaments','calendar')}>{t('common:nav.tournaments')}</Button>
      <SiteFooter />
    </div>
  </CellTagsProvider></EntityHrefProvider>
}
