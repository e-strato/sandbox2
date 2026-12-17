import { t, locale, lang } from '@/i18n'
import { EntityTag } from '@/atoms/EntityTag'
import { Icon } from '@/atoms/Icon'
import { GameIcon } from '@/engine/schedule/GameIcon'
import { clock } from '@/engine/schedule/liveData'
import type { LiveCardProps } from '@/engine/schedule/LiveCard/v3/LiveCard'
import type { SeriesView, Known, Time } from '@/engine/schedule/model'

export const app = (path: string) => '../ui-pages/app.html?lang=' + lang + '#/' + path
export const series = (id: string, map?: string) =>
  app('match/' + encodeURIComponent(id) + (map ? '/' + encodeURIComponent(map) : ''))

const L = (key: string, args?: Record<string, unknown>) => t('schedule:liveCard.' + key, args)
function when(at: Known<Time>, zone: string) {
  if (!at.known) return L('dateTbd')
  const date = new Intl.DateTimeFormat(locale(), {
    day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    timeZone: zone, timeZoneName: zone === 'Europe/Moscow' ? undefined : 'short',
  }).format(new Date(at.value))
  return zone === 'Europe/Moscow' ? date + ' ' + L('tz') : date
}

export function status(s: SeriesView, zone: string) {
  const p = s.phase, m = s.map
  const map = m && L('map', { n: m.number })
  switch (p.kind) {
    case 'draft': return [L('draft'), map]
    case 'live': return [m?.paused || s.live?.paused ? L('pause') : L('live'), map, m?.clock.known && clock(m.clock.value)]
    case 'between_maps': return [L('break')]
    case 'finished': return [L('done')]
    case 'cancelled': return [L('st.cancelTitle')]
    case 'forfeit': return [L('forfeit')]
    case 'postponed': return [t('match:cover.st.top.delayed'), when(p.newStart, zone)]
    case 'scheduled': return p.notice
      ? [p.notice.kind === 'waiting' ? t('match:cover.st.top.waiting') : L('st.delayTitle'), p.notice.expected.known && when(p.notice.expected, zone)]
      : [when(p.start, zone)]
  }
}

export function Team({ team, small }: { team: SeriesView['teams'][number], small?: boolean }) {
  if (!team.known) return <span>{L('tbd')}</span>
  const { id, name, logo } = team.value
  return <EntityTag kind="team" id={id} label={name} plain size={small ? 'l' : 'xl'}
    pic={logo ? <img className="entity-tag__logo" src={logo} alt="" /> : undefined} />
}

const gold = new Intl.NumberFormat(locale(), { notation: 'compact', maximumFractionDigits: 1 })
export function LiveCard({ s, timezone, spoil }: LiveCardProps) {
  if (!s) return null
  const stats = s.map?.stats.known && !spoil ? s.map.stats.value : null
  const score = s.score.known ? s.score.value : null
  const winner = s.phase.kind === 'finished' && s.phase.winner.known && !spoil ? s.phase.winner.value.id : null
  const duel = document.body.dataset.card === 'duel'
  const [phase, ...more] = status(s, timezone)
  const side = (i: 0 | 1) => {
    const team = s.teams[i]
    const row = stats && team.known ? stats[team.value.id] : null
    return <div className="ac-side">
      <Team team={team} />
      {!duel && row && <>
        <span className="ac-gold" aria-label={L('col.gold')}><Icon name="gold" size={14} />{row.netWorth.known ? gold.format(row.netWorth.value) : '—'}</span>
        <span className="ac-kills" aria-label={L('col.kills')}><Icon name="skull" size={14} />{row.kills.known ? row.kills.value : '—'}</span>
      </>}
      {score && <b className={team.known && winner === team.value.id ? 'ac-win' : ''}>{spoil ? '•' : score[i]}</b>}
    </div>
  }
  return <a className="ac-card" href={series(s.id, s.map?.id)} data-phase={s.phase.kind}>
    <div className="ac-meta">
      <GameIcon game={s.discipline} />
      <span>{s.tournament.known ? s.tournament.value.name : t('common:noData')}</span>
      {s.bestOf.known && <small>{L('bo', { n: s.bestOf.value })}</small>}
      <Icon name="chevron-right" size={16} />
    </div>
    <div className="ac-pair">{side(0)}{duel && <span>{score ? ':' : t('schedule:topBanner.vs')}</span>}{side(1)}</div>
    <div className="ac-phase"><strong>{phase}</strong>{more.filter(Boolean).join(' · ')}</div>
  </a>
}
