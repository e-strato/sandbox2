import { t, tdb } from '@/i18n'
import '@/engine/match/SeriesPreview/v1/SeriesPreview.css'
import { TeamLogo } from '@/atoms/TeamLogo'
import { allMatches } from '@/engine/schedule/data'
import { useHeaderPrefs } from '@/engine/common/SiteHeader'
import type { SeriesView } from '@/engine/schedule/model'

// Только факты текущего турнира, известные к началу выбранного матча.
export function Summary({ series: s }: { series: SeriesView }) {
  const { spoil } = useHeaderPrefs()
  const [a,b] = s.teams
  if (!a.known || !b.known || !s.tournament.known) return null
  const tour = s.tournament.value
  const current = allMatches().find(m => m.id === s.id)
  const earlier = current && allMatches().filter(m =>
    m.tour === current.tour && m.start < current.start && m.state === 'done' && m.score &&
    ((m.a === a.value.id && m.b === b.value.id) || (m.b === a.value.id && m.a === b.value.id)))
  const done = s.phase.kind === 'finished'
  const score = !spoil && s.score.known ? s.score.value : null
  const draw = done && score && score[0] === score[1]
  const heading = done ? t('match:preview.chipFinal') : t('match:preview.title')
  return <section className="series-preview ios-summary">
    <div className="series-preview__logos" aria-hidden><TeamLogo team={a.value.id} size={190} alt=""/><TeamLogo team={b.value.id} size={190} alt=""/></div>
    <div className="series-preview__header"><h3>{heading}</h3></div>
    <p>{[tour.name, s.stage.known && tdb(s.stage.value), draw && t('common:form.d')].filter(Boolean).join(' · ')}</p>
    {!done && earlier && !earlier.length && <p>{t('match:preview.notMet', { a: a.value.name, b: b.value.name })}</p>}
    <div className="series-preview__chips">
      {score && <span><b className="num">{score.join(' : ')}</b>{done ? heading : t('match:preview.chipNow')}</span>}
      {!spoil && earlier?.slice(-2).map(m => <span key={m.id}><b className="num">{(m.a === a.value.id ? m.score : m.score?.slice().reverse())?.join(' : ')}</b>{tdb(m.stage)}</span>)}
      {s.bestOf.known && <span>{t('schedule:liveCard.bo',{ n: s.bestOf.value })}</span>}
    </div>
  </section>
}
