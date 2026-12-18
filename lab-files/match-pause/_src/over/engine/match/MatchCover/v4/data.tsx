/** Обложка матча v4 — данные из серии входа GoatScout (модель SeriesView, адаптер ui/src/data/adapters/schedule.ts).
 *  Ничего не придумывает: чего нет во входе — строки нет (подписи по бокам, «конец в …», причина). Время — в зоне показа входа. */
import type { ReactNode } from 'react'
import { Icon, type IconName } from '@/atoms/Icon'
import { locale, t } from '@/i18n'
import type { SeriesView, TeamRef, Time } from '@/engine/schedule/model'
import { breakModel, flip, line, score, tk, type Model, type St } from './MatchCover'

export type CoverTeam = { id: string; name: string; logo?: string }
export type CoverData = {
  id: string; A: CoverTeam; B: CoverTeam; st: St
  tour: { id?: string; name: string } | null; bo: number | null; stage: string | null
  /** старт по расписанию (крошки) и зона показа */ start: Time | null; tz: string
  score: [number, number] | null
  /** ID победителя тех. решения — проигравший серым */ winner?: string
  center: Model
}

const team = (k: { known: true; value: TeamRef } | { known: false }, i: number): CoverTeam =>
  k.known ? { id: k.value.id, name: k.value.name, logo: k.value.logo ?? undefined } : { id: '?' + i, name: tk('tbd') }
/** «17:12» — 24 часа во всех языках, как на табло и в бегущей строке; «04.12» — дата табличками */
const hm = (iso: Time, tz: string) => new Date(iso).toLocaleTimeString('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
const dm = (iso: Time, tz: string) => new Date(iso).toLocaleDateString('en-GB', { timeZone: tz, day: '2-digit', month: '2-digit' }).replace('/', '.')
const day = (iso: Time, tz: string) => new Date(iso).toLocaleDateString('en-CA', { timeZone: tz })
/** «1 ч 4 мин» / «25 мин» */
const span = (ms: number) => { const m = Math.max(0, Math.round(ms / 60000)), h = Math.floor(m / 60)
  return h ? tk('h.hmin', { h, m: m % 60 }) : tk('h.min', { n: m }) }
const k = (v: number) => (Math.abs(v) >= 1000 ? (v / 1000).toLocaleString(locale(), { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + 'k' : String(v))
const ic = (n: IconName | null, s: ReactNode) => <>{n && <Icon name={n} size={12} />}{s}</>

/** Серия → обложка. now — «сейчас» входа (clock_now), tz — display_timezone */
export function coverOf(s: SeriesView, now: Time, tz: string): CoverData {
  const A = team(s.teams[0], 0), B = team(s.teams[1], 1)
  const sc = s.score.known ? s.score.value : null, [sa, sb] = sc ?? [0, 0]
  // счёт неизвестен — «– : –», а не «0 : 0» (18.12, GoatScout PR №2, DESIGN-02-02)
  const scoreN = () => (sc ? score(sa, sb) : <b className="num match-cover-score">– : –</b>)
  const start = s.start.known ? s.start.value : null, T0 = start ? hm(start, tz) : '—'
  const nameOf = (id: string) => (id === A.id ? A.name : id === B.id ? B.name : id)
  const base = { id: s.id, A, B, tour: s.tournament.known ? { id: s.tournament.value.id, name: s.tournament.value.name } : null,
    bo: s.bestOf.known ? s.bestOf.value : null, stage: s.stage.known ? s.stage.value : null, start, tz, score: sc }
  const sub = s.roster.known ? s.roster.value.find((r) => r.sub) : undefined
  const ph = s.phase
  const out = (st: St, center: Model, extra: Partial<CoverData> = {}): CoverData => ({ ...base, st, center, ...extra })

  switch (ph.kind) {
    case 'scheduled': {
      const n = ph.notice
      if (n?.kind === 'delayed') { const exp = n.expected.known ? hm(n.expected.value, tz) : '—', was = n.previous.known ? hm(n.previous.value, tz) : T0
        return out('startDelay', { tone: 'warn', icon: 'hourglass', top: tk('top.startDelay'), main: flip(exp), bottom: tk('bot.was', { t: was }),
          notes: n.reason.known ? [[tk('n.why'), n.reason.value]] : [], scheme: line(was, exp), mini: ic('hourglass', flip(exp)) }) }
      if (n?.kind === 'waiting') { const late = start ? Date.parse(now) - Date.parse(start) : 0
        return out('waiting', { tone: 'warn', icon: 'hourglass', top: tk('top.waiting'), main: <span className="match-cover-word">{tk('soon')}</span>, bottom: late > 0 ? tk('bot.late', { t: span(late) }) : tk('soon'),
          notes: n.reason.known ? [[tk('n.why'), n.reason.value]] : [], scheme: line(T0, tk('now'), late > 0 ? '+' + span(late) : '', .6), mini: ic('hourglass', flip(T0)) }) }
      if (sub) { const tm = nameOf(sub.team), forTour = sub.sub!.kind === 'standin'
        return out(forTour ? 'subTour' : 'subMatch', { tone: forTour ? 'on' : 'warn', icon: forTour ? 'person-add' : 'swap', top: tk(forTour ? 'top.subTour' : 'top.subMatch'), main: flip(T0), bottom: `${tm} · ${sub.sub!.to.nick}`,
          notes: [[tk('n.team'), tm], [tk('n.sub'), tk(forTour ? 'v.forTour' : 'v.forMatch')]], scheme: <span className="match-cover-icon"><s>{sub.sub!.from.nick}</s><Icon name="swap" size={11} /><b>{sub.sub!.to.nick}</b></span>, mini: ic(forTour ? 'person-add' : 'swap', flip(T0)) }) }
      const left = start ? Date.parse(start) - Date.parse(now) : 0
      const today = start && day(start, tz) === day(now, tz)
      return out('pre', { tone: 'dim', icon: 'clock', top: !start ? tk('soon') : today ? tk('top.today') : dm(start, tz), main: flip(T0), bottom: !start ? tk('bot.noDate') : left > 0 ? tk('bot.pre', { t: span(left) }) : tk('soon'),
        notes: base.bo ? [[tk('n.series'), tk('v.bestOf', { n: Math.ceil(base.bo / 2) })]] : [], scheme: line(tk('now'), T0, left > 0 ? span(left) : '', .35, false), mini: ic(null, flip(T0)) })
    }
    case 'postponed': { const nw = ph.newStart.known ? ph.newStart.value : null, pv = ph.previousStart.known ? ph.previousStart.value : start
      return out('delayed', { tone: 'warn', icon: 'event-repeat', top: tk('top.delayed'), main: flip(nw ? dm(nw, tz) : '—'), bottom: nw ? tk('bot.at', { t: hm(nw, tz) }) : [tk('bot.noDate'), pv ? tk('bot.was', { t: dm(pv, tz) }) : ''].filter(Boolean).join(' · '),
        notes: [], scheme: line(pv ? dm(pv, tz) : '—', nw ? dm(nw, tz) : '—', nw ? hm(nw, tz) : ''), mini: ic('event-repeat', flip(nw ? dm(nw, tz) : '—')) }) }
    case 'cancelled':
      return out('cancel', { tone: 'bad', icon: 'cancel', top: tk('top.cancel'), main: flip(T0, 'is-struck'), bottom: ph.reason.known ? ph.reason.value : '',
        notes: ph.reason.known ? [[tk('n.why'), ph.reason.value]] : [], scheme: <span className="match-cover-icon"><s>{T0}</s><Icon name="cancel" size={11} /></span>, mini: ic('cancel', flip(T0, 'is-struck')) })
    case 'forfeit':
      return out('forfeit', { tone: 'bad', icon: 'cancel', top: tk('top.cancel'), main: flip(T0, 'is-struck'), bottom: tk('bot.wo', { team: ph.winner.name }),
        notes: [[tk('n.wo'), ph.winner.name], ...(ph.reason.known ? [[tk('n.why'), ph.reason.value] as [string, string]] : [])],
        scheme: <span className="match-cover-icon"><s>{T0}</s><Icon name="cancel" size={11} /><b>{tk('n.wo')}</b></span>, mini: ic('cancel', flip(T0, 'is-struck')) }, { winner: ph.winner.id })
    case 'between_maps':
      return out('break', sc ? breakModel(sa, sb, sa + sb + 1) : { ...breakModel(0, 0, 1), main: scoreN(), mini: scoreN(), bottom: '', notes: [], scheme: null })
    case 'draft': {
      const d = s.map?.draft, n = d ? d.picks.length + d.bans.length : 0, of = 24, turn = d ? nameOf(d.active) : ''
      const sides = s.map?.sides
      return out('draft', { tone: 'on', icon: 'swords', top: tk('top.draft', { n: Math.min(of, n + 1), of }),
        main: <span className="match-cover-ticks">{Array.from({ length: of }, (_, i) => <i key={i} className={i < n ? 'is-past' : i === n ? 'is-now' : undefined} />)}</span>,
        bottom: d ? tk(d.action === 'ban' ? 'bot.bans' : 'bot.picks', { team: turn }) : '',
        notes: sides ? [[tk('n.light'), nameOf(sides.radiant)], [tk('n.dark'), nameOf(sides.dire)]] : [],
        scheme: <span className="match-cover-icon">{d ? <b>{tk('s.turn', { team: turn })}</b> : null}</span>,
        // сжата — ход драфта «3 / 24», а не время старта (дирижёр 15.12: «странное время в драфте»)
        mini: ic('swords', <b className="num match-cover-score">{Math.min(of, n + 1)} / {of}</b>) })
    }
    case 'live': {
      const m = s.map, mapN = m?.number ?? (sc ? sa + sb + 1 : '—'), clock = m?.clock.known ? m.clock.value : null
      const g = m?.gold.known ? m.gold.value.at(-1)?.radiantLead ?? null : null
      // перевес — у той команды, что впереди: Radiant + / Dire −
      const lead = g === null || !m ? null : { team: nameOf(g >= 0 ? m.sides.radiant : m.sides.dire), v: Math.abs(g) }
      const st = m?.stats.known ? m.stats.value : null, ka = st?.[A.id]?.kills, kb = st?.[B.id]?.kills
      const kills = ka?.known && kb?.known ? `${ka.value} : ${kb.value}` : null
      const min = clock === null ? null : Math.floor(clock / 60)
      // карта стоит (18.12, лаба match-pause v2) — слова и время паузы те же, что на карточке списка (LiveCard)
      if (m?.paused) {
        const at = [...m.events].reverse().find((e) => e.kind === 'pause')?.clock ?? clock
        const mmss = at === null ? null : `${Math.floor(at / 60)}:${String(Math.floor(at % 60)).padStart(2, '0')}`
        const word = t('schedule:liveCard.pause') as string, v = document.body.dataset.v, v5 = v === 'v5' || v === 'v6' || v === 'v7'
        // v4: вместо двоеточия — часы, цифры жёлтые
        const clockScore = <b className="num match-cover-score match-cover-score--pause" title={word}>{sc ? sa : '–'}<Icon name={v5 ? 'pause' as IconName : 'clock'} size={18} />{sc ? sb : '–'}</b>
        return out('live', { tone: 'warn', icon: v5 ? 'pause' as IconName : v === 'v3' || v === 'v4' ? 'clock' : 'hourglass', top: word, main: (v5 && v !== 'v7') || v === 'v4' ? clockScore : scoreN(),
          bottom: t(mmss ? 'schedule:liveCard.st.pauseAt' : 'schedule:liveCard.st.pauseMap', { t: mmss, n: mapN }) as string,
          notes: [...(lead ? [[tk('n.gold'), `+${k(lead.v)} ${lead.team}`] as [string, string]] : []), ...(kills ? [[tk('n.kills'), kills] as [string, string]] : [])],
          scheme: line('0′', min !== null ? `${min}′` : '—', '', min !== null ? Math.min(1, min / 45) : 0, false),
          mini: v5 || v === 'v4' ? clockScore : v === 'v3' ? <span className="match-cover-under">{scoreN()}<small>{word}</small></span> : <>{scoreN()}<span className="match-cover-pause"><Icon name="hourglass" size={12} />{word}</span></> })
      }
      return out('live', { tone: 'live', icon: 'sensors', top: tk('top.live', { n: mapN }), main: scoreN(),
        bottom: [min !== null ? `${min}′` : null, lead ? `+${k(lead.v)}` : null].filter(Boolean).join(' · '),
        notes: [...(lead ? [[tk('n.gold'), `+${k(lead.v)} ${lead.team}`] as [string, string]] : []), ...(kills ? [[tk('n.kills'), kills] as [string, string]] : [])],
        scheme: line('0′', min !== null ? `${min}′` : '—', '', min !== null ? Math.min(1, min / 45) : 0, false), mini: ic(null, scoreN()) })
    }
    case 'finished': {
      const w = ph.winner.known ? ph.winner.value : null
      // времени конца серии во входе нет — подписи «конец в …» нет
      return out('post', { tone: 'dim', icon: 'flag', top: tk('top.post'), main: scoreN(), bottom: w ? w.name : '',
        notes: w ? [[tk('n.winner'), w.name]] : [],
        scheme: <span className="match-cover-maps">{(s.maps ?? []).map((q) => <i key={q.id} className={q.winner.known && q.winner.value.id === A.id ? 'is-a' : undefined} />)}{w && <b>{w.name}</b>}</span>, mini: ic(null, scoreN()) })
    }
  }
}
