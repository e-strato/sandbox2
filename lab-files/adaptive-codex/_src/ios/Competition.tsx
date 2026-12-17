import { useState } from 'react'
import { t } from '@/i18n'
import { Segment } from '@/atoms/Segment'
import { EntityHrefProvider } from '@/atoms/EntityTag'
import { CellTagsProvider } from '@/common/Table/Cell'
import { WidgetLook } from '@/atoms/Widget'
import { SiteHeader } from '@/engine/common/SiteHeader'
import { SiteFooter } from '@/engine/common/SiteFooter'
import { TourCover } from '@/engine/tournament/TourCover'
import { GroupStage } from '@/engine/tournament/GroupStage'
import { HeroStats } from '@/engine/tournament/HeroStats'
import { Roster } from '@/engine/tournament/Roster'
import { Bracket } from '@/engine/tournament/Bracket'
import type { TourKey } from '@/tournament/state'
import '@/engine/pages/Tournament/v7/TournamentPage.css'
import '@/engine/pages/Tournament/v8/TournamentPage.css'
import { Heading } from './Heading'
import { entity, matchOfRound, query } from '../routes'

export function Competition({ tour }: { tour: TourKey }) {
  const [stage, select] = useState<'groups' | 'playoff'>(query.get('stage') === 'groups' ? 'groups' : 'playoff')
  return <EntityHrefProvider value={entity}><CellTagsProvider>
    <div className="etpage etpage3 etpage5 eng-surface ac-event">
      <SiteHeader active="tournaments" viewer="in" />
      <Heading page="tournament" />
      <main className="etpage__main">
        <div className="etpage__l"><WidgetLook head="flat">
          <TourCover tour={tour} />
          <Segment value={stage} fill className="v3-stage" onChange={v => {
            select(v)
            const u = new URL(location.href)
            u.searchParams.set('stage',v)
            history.replaceState(history.state, '', u)
          }} options={[
            { value: 'groups', label: t('pages:tournament.groups') },
            { value: 'playoff', label: t('pages:tournament.playoff') },
          ]} />
          <section className="etpage__stage">
            {stage === 'playoff' ? <Bracket tour={tour} matchHref={m => matchOfRound(tour, m)} /> : <GroupStage narrow tour={tour} />}
            <Roster tour={tour} />
            <HeroStats narrow tour={tour} />
          </section>
        </WidgetLook></div>
      </main>
      <SiteFooter />
    </div>
  </CellTagsProvider></EntityHrefProvider>
}
