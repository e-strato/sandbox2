/** ‼️ С v7 в сборке не участвует (дирижёр 16.12: «один компонент, который уменьшается, а не другие компоненты») — история v3–v5 (_app-v3, _app-v4).
 *  Лаба adaptive-matches v4–v6 — карточка матча на планшете и телефоне (до 1199). От 1200 — LiveCard v3 продукта без изменений.
 *  v4–v6 (пачка дирижёра 16.12: «плотнее, настроек меньше, герои везде, длинные названия — как на компьютере, многоточием»): три вида — CARD из адреса.
 *  · rows (v4) — команда одной строкой: лого, имя…, перевес у ведущей, убийства, счёт; герои обеих команд — одной полосой 5 против 5 внизу;
 *  · team (v5) — герои прямо в строке команды; убийства и перевес — в нижней строке вместе со стадией;
 *  · duel (v6) — команды слева и справа, в центре счёт серии, под каждой — её герои, между ними — убийства.
 *  Имена везде в одну строку с многоточием (как в LiveCard на компьютере).
 *  ---
 *  v3:
 *  Дирижёр (пачка 1, комм. 2): правой части с графиком на узком нет, карточка — просто кликабельная, окон внутри нет.
 *  Что оставили из большой карточки и почему:
 *  · шапка — игра, турнир, Bo; справа — состояние одной строкой (Live · Map 3 · 34:06 / Драфт / время старта / Итог): главное «что сейчас» — в одном месте;
 *  · две строки команд: имя (переносится, не режется), перевес золота — только у ведущей (одно число вместо двух), убийства карты, счёт серии;
 *  · под именем — пять героев маленькими значками (идёт и драфт): по ним видно «кто на чём», не открывая матч (настройка «Герои»);
 *  · низ — стадия турнира и последнее событие карты, одной строкой.
 *  Клик по карточке открывает серию — его ловит страница (обёртка .schedule-page-card); внутри нет ни ссылок, ни кнопок. */
import type { ReactNode } from 'react'
import { t, tdb, locale } from '@/i18n'
import { EntityTag } from '@/atoms/EntityTag'
import { HeroIcon } from '@/atoms/HeroIcon'
import { Icon } from '@/atoms/Icon'
import { GameIcon } from '@/engine/schedule/GameIcon'
import { clock } from '@/engine/schedule/liveData'
import { LiveCard as Wide, type LiveCardProps } from '@/engine/schedule/LiveCard/v3/LiveCard'
import type { SeriesView, Known, Time } from '@/engine/schedule/model'
import { useNarrow, CARD } from './narrow'

export type { LiveCardProps }
export function LiveCard(p: LiveCardProps) { return useNarrow() ? <Compact {...p} /> : <Wide {...p} /> }

const L = (k: string, a?: Record<string, unknown>) => t('schedule:liveCard.' + k, a)
const kf = new Intl.NumberFormat(locale(), { notation: 'compact', maximumFractionDigits: 1 })
const k1 = { format: (n: number) => (n >= 1000 ? kf.format(n) : String(Math.round(n))) }

function startText(at: Known<Time>, now: number, zone: string) {
  if (!at.known) return L('dateTbd')
  const d = new Date(at.value), same = (x: Date) => x.toLocaleDateString('en-CA', { timeZone: zone })
  const hm = new Intl.DateTimeFormat(locale(), { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: zone }).format(d)
  if (same(d) === same(new Date(now))) return hm
  return new Intl.DateTimeFormat(locale(), { day: 'numeric', month: 'short', timeZone: zone }).format(d) + ', ' + hm
}

/** состояние серии — одной строкой справа в шапке; tone — цвет точки */
function stateOf(s: SeriesView, now: number, zone: string): { text: string; tone?: 'live' | 'warn' | 'dim' } {
  const p = s.phase, m = s.map, map = m ? L('map', { n: m.number }) : null
  switch (p.kind) {
    case 'live': return { text: [m?.paused ? L('pause') : L('live'), map, m?.clock.known ? clock(m.clock.value) : null].filter(Boolean).join(' · '), tone: 'live' }
    case 'draft': return { text: [L('draft'), map].filter(Boolean).join(' · '), tone: 'live' }
    case 'between_maps': return { text: L('break'), tone: 'live' }
    case 'finished': return { text: L('done'), tone: 'dim' }
    case 'cancelled': return { text: L('st.cancelTitle'), tone: 'warn' }
    case 'forfeit': return { text: L('forfeit'), tone: 'warn' }
    case 'postponed': return { text: t('match:cover.st.top.delayed') + ' · ' + startText(p.newStart, now, zone), tone: 'warn' }
    case 'scheduled': return p.notice ? { text: (p.notice.kind === 'waiting' ? t('match:cover.st.top.waiting') : L('st.delayTitle')), tone: 'warn' } : { text: startText(p.start, now, zone) }
  }
}

function Compact({ s, now, timezone, status = 'ready', spoil = false, ...rest }: LiveCardProps) {
  if (status === 'error') return <Wide s={s} now={now} timezone={timezone} status={status} spoil={spoil} {...rest} />
  if (status === 'loading' || !s) return <div className="nc nc--skel" aria-busy="true"><i /><i /><i /></div>
  const m = s.map, ids = s.teams.map((x) => (x.known ? x.value.id : '')) as [string, string]
  const stats = m?.stats.known && !spoil ? m.stats.value : null
  const nw = (id: string) => { const v = stats?.[id]?.netWorth; return v?.known ? v.value : null }
  const a = nw(ids[0]), b = nw(ids[1]), lead = a != null && b != null ? a - b : null
  const kills = (i: 0 | 1) => { const k = stats?.[ids[i]]?.kills; return k?.known ? k.value : null }
  const score = s.score.known && !spoil ? s.score.value : null
  const won = s.phase.kind === 'finished' && s.phase.winner.known && !spoil ? s.phase.winner.value.id : null
  const players = m?.players.known && !spoil ? m.players.value : []
  const st = stateOf(s, now, timezone)
  const last = m && !spoil ? [...m.events].reverse().find((e) => e.text) : undefined
  const lose = (i: 0 | 1) => (won && won !== ids[i] ? ' is-lose' : '')
  const tag = (i: 0 | 1) => { const tm = s.teams[i]
    return tm.known ? <EntityTag kind="team" id={tm.value.id} label={tm.value.name} size="m" plain pic={tm.value.logo ? <img className="entity-tag__logo" src={tm.value.logo} alt="" /> : undefined} /> : <b className="nc__tbd">{L('tbd')}</b> }
  const heroes = (i: 0 | 1) => { const h = players.filter((x) => x.team === ids[i]).sort((x, y) => x.slot - y.slot)
    return h.length ? <span className={'nc__heroes' + (i ? ' is-b' : '')}>{h.map((x) => <HeroIcon key={x.slot} hero={x.hero} size={18} dead={!x.alive} />)}</span> : null }
  const goldOf = (i: 0 | 1) => { const v = lead != null && lead !== 0 && (i === 0 ? lead > 0 : lead < 0) ? Math.abs(lead) : null
    return <span className="nc__gold num" title={L('col.gold')}>{v != null && <><Icon name="gold" size={12} />+{k1.format(v)}</>}</span> }
  const killsOf = (i: 0 | 1) => { const k = kills(i); return <span className="nc__k num" title={L('col.kills')}>{k != null && <><Icon name="skull" size={12} />{k}</>}</span> }
  const sc = (i: 0 | 1) => <b className="nc__sc num">{score ? score[i] : spoil && s.score.known ? '•' : ''}</b>
  const leadTeam = lead ? s.teams[lead > 0 ? 0 : 1] : null
  const stage = s.stage.known ? tdb(s.stage.value) : null
  const head = <div className="nc__hd">
    <GameIcon game={s.discipline} />
    <span className="nc__tour">{s.tournament.known ? s.tournament.value.name : t('common:noData')}</span>
    {s.bestOf.known && <span className="nc__bo num">{L('bo', { n: s.bestOf.value })}</span>}
    <span className={'nc__st num' + (st.tone ? ' is-' + st.tone : '')}>{st.tone === 'live' && <i />}{st.text}</span>
  </div>
  const foot = (extra?: ReactNode) => (stage || last || extra) && <div className="nc__ft">{extra}{stage && <span className="nc__stage">{stage}</span>}{last && <span className="nc__ev">{last.text}</span>}</div>
  const label = s.teams.map((x) => (x.known ? x.value.name : L('tbd'))).join(' — ')
  let main: ReactNode
  if (CARD === 'team') main = <>
    {([0, 1] as const).map((i) => <div key={i} className={'nc__row nc__row--team' + lose(i)}><span className="nc__nm">{tag(i)}</span>{heroes(i)}{sc(i)}</div>)}
    {foot(kills(0) != null && <span className="nc__sum num"><Icon name="skull" size={12} />{kills(0)} : {kills(1)}{leadTeam?.known && lead ? <> · <Icon name="gold" size={12} /><em>+{k1.format(Math.abs(lead))}</em><span className="nc__who">{leadTeam.value.name}</span></> : null}</span>)}
  </>
  else if (CARD === 'duel') main = <>
    <div className="nc__duel">
      <span className={'nc__side' + lose(0)}>{tag(0)}</span>
      <b className="nc__mid num">{score ? score[0] + ' : ' + score[1] : t('schedule:topBanner.vs')}</b>
      <span className={'nc__side is-b' + lose(1)}>{tag(1)}</span>
      {players.length > 0 && <>{heroes(0)}<span className="nc__mk num">{kills(0) != null && <><Icon name="skull" size={12} />{kills(0)} : {kills(1)}</>}</span>{heroes(1)}</>}
    </div>
    {foot()}
  </>
  else main = <>
    {([0, 1] as const).map((i) => <div key={i} className={'nc__row' + lose(i)}><span className="nc__nm">{tag(i)}</span>{goldOf(i)}{killsOf(i)}{sc(i)}</div>)}
    {players.length > 0 && <div className="nc__strip">{heroes(0)}<span className="nc__vs">{t('schedule:topBanner.vs')}</span>{heroes(1)}</div>}
    {foot()}
  </>
  return <article className={'live-card nc nc--' + CARD} data-phase={s.phase.kind} tabIndex={0} aria-label={label}>{head}{main}</article>
}
