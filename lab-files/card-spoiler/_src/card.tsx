/** Лаба «(A) Карточка матча — скрытие результатов»: копия ui/src/engine/schedule/LiveCard/v3/LiveCard.tsx (ui не трогаем) + настройка «Скрывать счёт» включена.
 *  Как в бегущей строке шапки (MatchTicker, spoil): счёт — точками «•». Ось V (?v=1…3) — что ещё прячем и как:
 *  v1 — только исход: счёт серии, победитель, кто взял карту; игра (убийства, золото, график, лента) — видна ·
 *  v2 — всё, что выдаёт исход: и игра — точками, график и лента — сообщением «скрыто» · v3 — то же, что v2, но размыто.
 *  У каждой карточки — «Показать счёт»: открывает только её. */
import type { ReactNode } from 'react'
import { createContext, useContext, useLayoutEffect, useRef, useState } from 'react'
import { EntityTag } from '@/atoms/EntityTag'
import { Avatar } from '@/atoms/Avatar'
import { HeroIcon } from '@/atoms/HeroIcon'
import { Loading, StatusError } from '@/atoms/WidgetStatus'
import { Skeleton } from '@/atoms/Skeleton'
import { t, tdb, locale } from '@/i18n'
import { Form } from '@/atoms/Form'
import { Kda } from '@/atoms/Kda'
import { POS_ROLE } from '@/atoms/PosIcon'
import { RoleIcon } from '@/atoms/RoleIcon'
import { Icon, type IconName } from '@/atoms/Icon'
import { EmptyState } from '@/atoms/EmptyState'
import { Segment } from '@/atoms/Segment'
import { TeamLogo } from '@/atoms/TeamLogo'
import { MapChip } from '@/atoms/MapChip'
import { TimeTiles } from '@/atoms/TimeTiles'
import { ScoreBadge } from '@/atoms/ScoreBadge'
import { HeroBoard } from '@/engine/schedule/LiveCard/HeroBoard'
import { DraftSlot } from '@/engine/schedule/LiveCard/DraftSlot'
import { MiniGraph } from '@/engine/schedule/LiveCard/MiniGraph/v3/MiniGraph'
import { EventFeed } from '@/engine/schedule/LiveCard/EventFeed/v2/EventFeed'
import type { Known, MapView, PlayerRef, SeriesView, TeamRef, Time } from '@/engine/schedule/model'
import '@/engine/schedule/LiveCard/v2/LiveCard.css'
import '@/engine/schedule/LiveCard/v3/LiveCard.css'
import { Button } from '@/atoms/Button'
import './card.css'

/** v4 — как v3, графики размыты сильнее (дирижёр 15.12) */
export const V0 = Number(new URLSearchParams(location.search).get('v') || 1)
export const V = V0 === 4 ? 3 : V0
document.documentElement.dataset.v = String(V0)
/** скрыт ли счёт у этой карточки (настройка включена и «Показать» не нажимали) */
const Hide = createContext<{ hide: boolean; show: () => void }>({ hide: false, show: () => {} })
const useHide = () => useContext(Hide)
/** число под скрытием: v1 и v2 — точка, v3 — само значение размыто */
const H = ({ v, game }: { v: ReactNode; game?: boolean }) => { const { hide } = useHide()
  if (!hide || (game && V === 1)) return <>{v}</>
  return V === 3 ? <span className="lab-blur">{v}</span> : <span className="lab-dot num">•</span> }
const ShowBtn = () => { const { show } = useHide(); return <Button variant="tonal" size="s" iconStart="eye" onClick={show}>Показать счёт</Button> }
const p2 = (n: number) => String(n).padStart(2, '0')
const clock = (s: number) => `${Math.floor(s / 60)}:${p2(Math.floor(s % 60))}`
const k1 = (n: number) => (Math.abs(n) >= 1000 ? (n / 1000).toFixed(1).replace('.', ',') + 'k' : String(Math.round(n)))
const T = (k: string, o?: Record<string, unknown>) => t('match:cover.st.' + k, o) as string
const L = (k: string, o?: Record<string, unknown>) => t('schedule:liveCard.' + k, o) as string
const dash = <span className="live-card-dim">—</span>

/** время и дата — в зоне отображения из входа (G11), а не в зоне браузера */
const fmt = (iso: Time, tz: string) => {
  const d = new Date(iso), hm = new Intl.DateTimeFormat('ru-RU', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false }).format(d)
  const wd = new Intl.DateTimeFormat(locale(), { timeZone: tz, weekday: 'short' }).format(d)
  return { hm, day: wd[0].toUpperCase() + wd.slice(1) + ', ' + new Intl.DateTimeFormat(locale(), { timeZone: tz, day: 'numeric', month: 'long' }).format(d) }
}
const tzLabel = (tz: string) => (tz === 'Europe/Moscow' ? L('tz') : tz)
const nameOf = (x: Known<TeamRef>) => (x.known ? x.value.name : L('tbd'))

/** правая часть: метка сверху, содержимое, строка снизу — одно устройство у всех состояний (как v2) */
function Side({ head, foot, children, className }: { head?: ReactNode; foot?: [ReactNode, ReactNode]; children: ReactNode; className?: string }) {
  return <div className={'live-card-side' + (className ? ' ' + className : '')}>
    {head != null && <div className="live-card-side__hd">{head}</div>}
    <div className="live-card-side__body">{children}</div>
    {foot && <div className="live-card-side__ft"><span>{foot[0]}</span><b className="num">{foot[1]}</b></div>}
  </div>
}
const chip = (icon: IconName, text: string, tone?: 'warn' | 'bad' | 'on') => <MapChip tone={tone} icon={<Icon name={icon} size={14} />}>{text}</MapChip>
const S = (k: string, o?: Record<string, unknown>) => t('schedule:liveCard.st.' + k, o) as string
/** цифры в тексте — моноширинным: отсчёт и время не прыгают (лаба card-gs-states v15) */
const numify = (tx: string) => tx.split(/(\d[\d:,.]*)/).map((p, i) => (i % 2 ? <span key={i} className="num">{p}</span> : p))

/* ── правая часть: одно устройство у всех состояний (лаба «(A) Карточка матча — состояния по данным GoatScout» v15, дирижёр 14.12) ──
   по центру одна главная вещь высотой 56 — плитки времени, значок в скруглённом квадрате, лого со значком в углу или «кто → кого»;
   под ней заголовок и 1–2 строки, всё по центру, без метки сверху и строки снизу. Состояние — только справа, левая часть всегда обычная. */
type Tone = 'warn' | 'bad' | 'on' | 'mute'
type Msg = { show?: boolean; tone: Tone; icon: IconName; title: string; lines: string[]; at?: Known<Time>; who?: TeamRef; swap?: { from: PlayerRef; to: PlayerRef }; tiles?: string }
function StatePanel({ m, tz, children }: { m: Msg; tz: string; children?: ReactNode }) {
  const time = m.at?.known && !m.tiles ? fmt(m.at.value, tz) : null, when = time ? time.day + ', ' + time.hm + ' ' + tzLabel(tz) : ''
  return <div className={'live-card-side live-card-st is-' + m.tone}>
    <div className="live-card-st__body">
      {children}
      {m.tiles ? <span className="live-card-st__main"><TimeTiles text={m.tiles} /></span>
        : m.who ? <span className="live-card-st__main live-card-st__lg"><TeamLogo team={m.who.id} size={48} /><span className="live-card-st__bd"><Icon name={m.icon} size={14} /></span></span>
        : m.swap ? <span className="live-card-st__main live-card-st__sw"><span className="live-card-st__p is-out"><Avatar kind="player" id={m.swap.from.id} size={28} radius={8} fallback="icon" alt="" /><s>{m.swap.from.nick}</s></span>
            <Icon name="arrow-right" size={16} /><span className="live-card-st__p is-in"><Avatar kind="player" id={m.swap.to.id} size={28} radius={8} fallback="icon" alt="" /><b>{m.swap.to.nick}</b></span></span>
        : <span className="live-card-st__main live-card-st__ic"><Icon name={m.icon} size={28} /></span>}
      {m.title && <b className="live-card-st__t">{numify(m.title)}</b>}
      {m.lines.map((x, i) => <span key={i} className="live-card-st__l">{numify(x)}</span>)}
      {when && <span className="live-card-st__l live-card-st__time num">{when}</span>}
      {m.show && <span className="lab-show"><ShowBtn /></span>}
    </div>
  </div>
}

/** что показать справа — только из данных; null — обычная правая часть (драфт, идёт) */
function msgOf(s: SeriesView, tz: string, now: number, hide = false): Msg | null {
  const ph0 = s.phase, maps0 = s.maps ?? []
  if (hide && ph0.kind === 'finished') { const total = maps0.reduce((a, x) => a + (x.duration.known ? x.duration.value : 0), 0)
    return { show: true, tone: 'mute', icon: 'eye', title: T('top.post'), lines: ['Итог скрыт' + (maps0.length ? ' · ' + S('maps', { count: maps0.length }) : ''), ...(total ? [S('total', { t: clock(total) })] : [])] } }
  if (hide && ph0.kind === 'forfeit') return { show: true, tone: 'mute', icon: 'eye', title: L('forfeit'), lines: ['Итог скрыт'] }
  if (hide && ph0.kind === 'between_maps') { const last = maps0.at(-1)
    return { show: true, tone: 'mute', icon: 'hourglass', title: L('break'), lines: [L('between', { map: 'Map ' + ((last?.number ?? 0) + 1) }), 'Кто взял Map ' + (last?.number ?? 1) + ' — скрыто'] } }
  const ph = s.phase, at = (x: Known<Time>) => (x.known ? fmt(x.value, tz).day + ', ' + fmt(x.value, tz).hm : '')
  switch (ph.kind) {
    case 'cancelled': return { tone: 'bad', icon: 'cancel', title: S('cancelTitle'), lines: [ph.reason.known ? ph.reason.value : S('cancelNo')], at: s.start }
    case 'forfeit': return { tone: 'bad', icon: 'cancel', title: T('bot.wo', { team: ph.winner.name }), lines: [ph.reason.known ? ph.reason.value : S('woBy'), S('woScore')], who: ph.winner }
    case 'postponed': return { tone: 'warn', icon: 'event-repeat', title: ph.newStart.known ? T('top.delayed') : L('dateTbd'),
      lines: [ph.newStart.known ? S('movedAt', { at: at(ph.newStart) }) : S('movedNoDate'), ...(ph.previousStart.known ? [T('bot.was', { t: at(ph.previousStart) })] : [])] }
    case 'between_maps': { const last = s.maps?.at(-1)
      return { tone: 'mute', icon: 'hourglass', title: L('break'), lines: [L('between', { map: 'Map ' + ((last?.number ?? 0) + 1) }), ...(last ? [L('mapWon', { map: 'Map ' + last.number, team: nameOf(last.winner) })] : [])], ...(last?.winner.known ? { who: last.winner.value } : {}) } }
    case 'finished': { const sc = s.score.known ? s.score.value : null, maps = s.maps ?? [], total = maps.reduce((a, x) => a + (x.duration.known ? x.duration.value : 0), 0)
      return { tone: 'on', icon: 'flag', title: ph.winner.known ? ph.winner.value.name : L('tbd'), ...(ph.winner.known ? { who: ph.winner.value } : {}),
        lines: [[...(sc ? [S('won', { s: Math.max(...sc) + ':' + Math.min(...sc) })] : []), ...(maps.length ? [S('maps', { count: maps.length })] : [])].join(' · '), ...(total ? [S('total', { t: clock(total) })] : [])].filter(Boolean) } }
    case 'scheduled': {
      const n = ph.notice
      if (n?.kind === 'delayed') return { tone: 'warn', icon: 'hourglass', title: S('delayTitle'), lines: [n.expected.known ? S('delayAt', { t: fmt(n.expected.value, tz).hm, was: n.previous.known ? fmt(n.previous.value, tz).hm : '—' }) : S('delayNoTime'), ...(n.reason.known ? [n.reason.value] : [])] }
      if (n?.kind === 'waiting') { const late = n.previous.known ? Math.max(0, Math.round((now - Date.parse(n.previous.value)) / 60000)) : null
        return { tone: 'warn', icon: 'hourglass', title: T('top.waiting'), lines: [n.expected.known ? S('waitAt', { t: fmt(n.expected.value, tz).hm }) : S('waitNoTime'), ...(late != null && n.previous.known ? [S('waitLate', { n: late, was: fmt(n.previous.value, tz).hm })] : [])] } }
      if (!ph.start.known) { const who = !s.teams[0].known || !s.teams[1].known, bo = !s.bestOf.known
        return { tone: 'mute', icon: 'calendar', title: L('dateTbd'), lines: [who || bo ? S('unknown', { what: S(who && bo ? 'whoFmt' : who ? 'who' : 'fmt') }) : S('noTime')] } }
      const sub = s.roster.known ? s.roster.value.find((r) => r.sub)?.sub : undefined
      if (sub) return { tone: sub.kind === 'standin' ? 'on' : 'warn', icon: sub.kind === 'standin' ? 'person-add' : 'swap', title: S(sub.kind === 'standin' ? 'standin' : 'replacement'),
        lines: [S(sub.applied ? 'applied' : 'announced')], swap: { from: sub.from, to: sub.to }, at: ph.start }
      const st = Date.parse(ph.start.value), ms = Math.max(0, st - now), dd = Math.floor(ms / 86400000)
      const left = (dd ? L('days', { count: dd }) + ' ' : '') + `${p2(Math.floor(ms / 3600000) % 24)}:${p2(Math.floor(ms / 60000) % 60)}:${p2(Math.floor(ms / 1000) % 60)}`
      return { tone: 'mute', icon: 'calendar', title: '', tiles: fmt(ph.start.value, tz).hm, lines: [S('dayTz', { d: fmt(ph.start.value, tz).day, tz: tzLabel(tz) }), S('left', { t: left })] }
    }
    default: return null
  }
}

/* ── правая часть по стадиям ── */
function SideOf({ s, now, tz }: { s: SeriesView; now: number; tz: string }) {
  const { hide } = useHide(), msg = msgOf(s, tz, now, hide)
  if (msg) return <StatePanel m={msg} tz={tz} />
  if (s.phase.kind === 'draft') return s.map?.draft ? <DraftSide s={s} m={s.map} /> : <Side head={<MapChip live>{L('draft')}</MapChip>}><EmptyState title={t('common:noData')} fill /></Side>
  return s.map ? <LiveSide s={s} m={s.map} /> : <Side head={<MapChip live>Live</MapChip>} foot={[L('live'), '—']}><EmptyState title={t('common:noData')} fill /></Side>
}

/** верх графика — команда первой строки; перевес Radiant − Dire переводим в перевес первой строки */
const rowSide = (s: SeriesView, m: MapView, i: 0 | 1) => { const id = s.teams[i].known ? s.teams[i].value.id : null; return id === m.sides.radiant ? 'radiant' : id === m.sides.dire ? 'dire' : undefined }

function LiveSide({ s, m }: { s: SeriesView; m: MapView }) {
  const [view, setView] = useState<'g' | 'h'>('g'), top = rowSide(s, m, 0) ?? 'radiant', sg = top === 'radiant' ? 1 : -1
  const topId = top === 'radiant' ? m.sides.radiant : m.sides.dire
  const ev = m.events.filter((e) => e.kind === 'tower' || e.kind === 'rax' || e.kind === 'rosh')
    .map((e) => ({ id: e.id, clock: e.clock, kind: e.kind as 'tower' | 'rax' | 'rosh', top: e.team === topId, title: (e.text ?? t('schedule:liveCard.feed.kind.' + e.kind)) + ' · ' + clock(e.clock) }))
  // пауза карты (связь в порядке) — панелью состояния, под ней бледный график
  const hz = useHide().hide && V >= 2
  if (m.paused) { const at = [...m.events].reverse().find((e) => e.kind === 'pause')?.clock ?? (m.clock.known ? m.clock.value : null)
    return <StatePanel m={{ show: hz, tone: 'warn', icon: 'hourglass', title: L('pause'), lines: [at != null ? S('pauseAt', { t: clock(at), n: m.number }) : S('pauseMap', { n: m.number }), S('pauseOk')] }} tz="">
      {m.gold.known && !hz && <span className="live-card-st__graph"><MiniGraph points={m.gold.value.map((g) => ({ clock: g.clock, lead: sg * g.radiantLead }))} clock={m.clock.known ? m.clock.value : 0} topSide={top} events={ev} /></span>}
    </StatePanel> }
  const hide = hz
  if (hide && V === 2) return <StatePanel m={{ show: true, tone: 'mute', icon: 'eye', title: 'Идёт · Map ' + m.number, lines: ['Счёт, перевес и события скрыты', ...(m.clock.known ? [clock(m.clock.value)] : [])] }} tz="" />
  const heroes = (team: string) => (m.players.known ? m.players.value.filter((p) => p.team === team).sort((a, b) => a.slot - b.slot).map((p) => p.hero) : [])
  return <Side className={'live-card-live live-card-st-foot' + (hide && V === 3 ? ' lab-blur-graph' : '')} foot={[L('live'), m.clock.known ? clock(m.clock.value) : '—']}
    head={<><MapChip live>Map {m.number}</MapChip>
      {m.gold.known && <Segment size="xs" value={view} onChange={setView} aria-label={L('view')} options={[{ value: 'g', label: <Icon name="trending" size={14} />, title: L('graph') }, { value: 'h', label: <Icon name="grid" size={14} />, title: L('heroes') }]} />}</>}>
    {hide && V === 3 && <span className="lab-show lab-show--over"><ShowBtn /></span>}
    {!m.gold.known ? <EmptyState title={t('match:graph.noGold')} fill />
      : view === 'g' ? <MiniGraph points={m.gold.value.map((g) => ({ clock: g.clock, lead: sg * g.radiantLead }))} clock={m.clock.known ? m.clock.value : m.gold.value.at(-1)?.clock ?? 0} topSide={top} events={ev} />
      : <HeroBoard picks={[heroes(m.sides.radiant), heroes(m.sides.dire)]} bans={m.draft?.bans.map((b) => b.hero) ?? []} />}
  </Side>
}

/** драфт: ряды — по высотам строк таблицы слева (как v2); порядок пиков и банов — из входа; правила патча не проверены (G10) — без «из 24» */
function DraftSide({ s, m }: { s: SeriesView; m: MapView }) {
  const d = m.draft!, ids = s.teams.map((x) => (x.known ? x.value.id : '')) as [string, string]
  const pk = (id: string) => d.picks.filter((p) => p.team === id).sort((a, b) => a.order - b.order).map((p) => p.hero)
  const bn = (id: string) => d.bans.filter((p) => p.team === id).sort((a, b) => a.order - b.order).map((p) => p.hero)
  const left = d.left.known ? d.left.value : 0, act = d.active, ban = d.action === 'ban', step = d.picks.length + d.bans.length + 1
  const picks = (i: 0 | 1) => { const h = pk(ids[i]); return <span className="live-card-draft__pk">{[0, 1, 2, 3, 4].map((k) => <DraftSlot key={k} hero={h[k] ?? null} now={!ban && act === ids[i] && k === h.length} left={left} size={44} />)}</span> }
  const bans = (i: 0 | 1) => { const h = bn(ids[i]); return <span className="live-card-draft__bn">{[0, 1, 2, 3, 4, 5, 6].map((k) => <DraftSlot key={k} hero={h[k] ?? null} ban now={ban && act === ids[i] && k === h.length} left={left} size={20} />)}</span> }
  const ref = useRef<HTMLDivElement>(null), [y, setY] = useState<number[] | null>(null)
  useLayoutEffect(() => { const el = ref.current, card = el?.closest('.live-card'); if (!el || !card) return
    const f = () => { const r = card.querySelectorAll('.live-card-team'), hd = card.querySelector('.live-card-head'), ft = card.querySelector('.live-card-foot'); if (r.length < 2 || !hd || !ft) return
      const p = el.getBoundingClientRect().top, c = (e: Element) => { const b = e.getBoundingClientRect(); return b.top + b.height / 2 - p }
      const a = r[0].getBoundingClientRect(), b = r[1].getBoundingClientRect()
      setY([c(hd), c(r[0]), (a.bottom + b.top) / 2 - p, c(r[1]), c(ft)]) }
    const ro = new ResizeObserver(f); ro.observe(card); f(); return () => ro.disconnect() }, [])
  const at = (i: number, node: ReactNode) => <div className="live-card-draft__at" style={{ top: y![i] }}>{node}</div>
  const who = s.teams.find((x) => x.known && x.value.id === act)
  return <Side className="live-card-draft">
    <div ref={ref} className="live-card-draft__area" title={t('schedule:liveCard.draft')}>{y && <>
      {at(0, bans(0))}{at(1, picks(0))}
      {at(2, <div className="live-card-draft__turn"><span className="live-card-draft__st">{who?.known && <EntityTag kind="team" id={who.value.id} size="s" label={who.value.name} />}
        <span>{t(ban ? 'schedule:liveCard.ban' : 'schedule:liveCard.pick')} · {step}</span>{d.left.known && <b className="live-card-draft__left num">{'0:' + p2(Math.max(0, left))}</b>}</span></div>)}
      {at(3, picks(1))}{at(4, bans(1))}</>}
    </div>
  </Side>
}

/* ── строка команды ── */
function TeamRow({ s, i }: { s: SeriesView; i: 0 | 1 }) {
  const hideGame = useHide().hide && V >= 2
  const tm = s.teams[i], id = tm.known ? tm.value.id : null, m = s.map, ph = s.phase.kind
  const inGame = (ph === 'live' || ph === 'finished') && !!m
  const st = id && m?.stats.known ? m.stats.value[id] : undefined
  const side = m ? rowSide(s, m, i) : undefined
  const lead = id && m?.gold.known && m.gold.value.length ? (side === 'radiant' ? 1 : side === 'dire' ? -1 : 0) * m.gold.value.at(-1)!.radiantLead : 0
  // проигравший — только по результату из входа; у отмены победителя нет — строки не гасим
  const slots = s.roster.known && id ? s.roster.value.filter((r) => r.team === id).sort((a, b) => a.slot - b.slot) : []
  const nick = (p: PlayerRef) => p.nick
  const cell = (k: number) => {
    const r = slots[k]
    if (!inGame) {
      if (!r) return <span key={k} className="live-card-pl"><Avatar kind="player" id="" size={28} radius={8} fallback="icon" alt="" />{dash}<span className="live-card-pl__gap" /></span>
      const ok = r.confirmed.known && r.confirmed.value, sub = r.sub
      return <span key={k} className="live-card-pl" title={sub ? L('sub', { in: sub.to.nick, out: sub.from.nick }) : undefined}>
        <Avatar kind="player" id={r.player.id} size={28} radius={ph === 'draft' ? 14 : 8} fallback="icon" alt="" />
        <EntityTag kind="player" id={r.player.id} size="s" noPic label={nick(r.player)} />
        <span className={'live-card-pl__ok' + (ok ? ' is-ok' : '')} title={L(ok ? 'confirmedTip' : 'waitingTip')}>{ok ? <><Icon name="check" size={10} />{L('inRoster')}</> : L('waiting')}</span>
      </span>
    }
    const pl = m!.players.known ? m!.players.value.filter((p) => p.team === id).sort((a, b) => a.slot - b.slot)[k] : undefined
    if (!pl) return <span key={k} className="live-card-pl"><HeroIcon hero={null} size={28} />{dash}<span className="live-card-pl__gap" /></span>
    const ok = r?.confirmed.known ? r.confirmed.value : false, dead = !pl.alive && pl.respawn.known ? pl.respawn.value : 0
    return <span key={k} className="live-card-pl">
      <span className="live-card-pl__hero" title={dead ? t('match:marks.respawnTip', { s: dead }) : undefined}><HeroIcon hero={pl.hero} size={28} skull={!pl.alive && !hideGame} pos={(!hideGame && dead) || undefined} posNum posTone="bad" /></span>
      <EntityTag kind="player" id={pl.player.id} size="s" label={pl.player.nick} dot={{ ok, title: L(ok ? 'confirmedTip' : 'waitingTip') }} />
      {pl.kills.known ? <H game v={<Kda mono k={pl.kills.value} d={pl.deaths} a={pl.assists} />} /> : <span className="live-card-pl__gap">{dash}</span>}
    </span>
  }
  const sc = s.score.known ? s.score.value[i] : null
  return <div className="live-card-team">
    <span className="live-card-team__lead">{useHide().hide && sc != null && ph !== 'scheduled' && ph !== 'postponed' ? <span className="score-badge num"><H v={sc} /></span> : <ScoreBadge value={ph === 'scheduled' || ph === 'postponed' ? null : sc} title={L('col.maps')} />}
      <span className="live-card-team__nm">{tm.known ? <EntityTag kind="team" id={tm.value.id} size="xl" label={tm.value.name} /> : <b className="live-card-dim">{L('tbd')}</b>}
        <span className="live-card-team__sd">{side && <span className={'live-card-side-name is-' + (side === 'radiant' ? 'a' : 'b')}>{L(side === 'radiant' ? 'side.a' : 'side.b')}</span>}
          <Form size="sm" empty="dot" res={(id ? s.form[id] ?? [] : []).slice(0, 5)} of={5} /></span></span></span>
    <span className="live-card-num live-card-cell num live-card-tb">{inGame && st ? <H game v={<>{st.towers}<i>/</i>{st.barracks}</>} /> : dash}</span>
    <span className="live-card-num num live-card-gold">{inGame && (lead > 0 || hideGame) ? <H game v={lead > 0 ? '+' + k1(lead) : '—'} /> : dash}</span>
    <span className="live-card-num live-card-cell num">{inGame && st?.kills.known ? <H game v={st.kills.value} /> : dash}</span>
    <span className="live-card-team__pl">{[0, 1, 2, 3, 4].map(cell)}</span>
  </div>
}

function LiveCardSkeleton() {
  const row = <div className="live-card-team live-card-sk__row"><span className="live-card-sk__nm"><Skeleton width={140} height={18} /><Skeleton width={90} height={10} /></span>{[0, 1, 2].map((k) => <Skeleton key={k} width={24} height={16} />)}<span className="live-card-team__pl">{[0, 1, 2, 3, 4].map((k) => <span key={k} className="live-card-pl"><Skeleton width={28} height={28} /><Skeleton width={44} height={10} /></span>)}</span></div>
  return <Loading className="live-card live-card--loading">
    <div className="live-card-main"><div className="live-card-head"><Skeleton width={220} height={14} /></div>{row}{row}<Skeleton width="60%" height={12} /></div>
    <div className="live-card-side"><div className="live-card-side__hd"><Skeleton width={72} height={24} /></div><div className="live-card-side__body"><Skeleton width="100%" height="100%" /></div><div className="live-card-side__ft"><Skeleton width={60} height={12} /><Skeleton width={40} height={12} /></div></div>
  </Loading>
}

export type LiveCardProps = {
  /** Серия — модель экрана (строит адаптер из входа) */
  s?: SeriesView
  /** «Сейчас» из входа (clock_now), мс — отсчёт до старта и «опаздывает на» */
  now: number
  /** Зона отображения из входа (display_timezone) */
  timezone: string
  /** ready — карточка · loading — заглушки по форме · error — «Не удалось загрузить» и «Повторить» */
  status?: 'ready' | 'loading' | 'error'
  /** Нажали «Повторить» */
  onRetry?: () => void
}

/** Карточка матча в списке «Матчи» (v3, на модели данных) */
export function LiveCard({ s, now, timezone, status = 'ready', onRetry }: LiveCardProps) {
  const [shown, setShown] = useState(false)
  if (status === 'loading') return <LiveCardSkeleton />
  if (status === 'error' || !s) return <div className="live-card live-card--error"><StatusError fill onRetry={onRetry} /></div>
  const tour = s.tournament
  const m = s.map, side = (id: string) => (m ? (id === m.sides.radiant ? 'radiant' : id === m.sides.dire ? 'dire' : undefined) : undefined) as 'radiant' | 'dire' | undefined
  const teamName = (id: string) => { for (const x of s.teams) if (x.known && x.value.id === id) return x.value.name; return id }
  const hide = !shown, feedHidden = hide && V >= 2 && !!m && (s.phase.kind === 'live')
  return <Hide.Provider value={{ hide, show: () => setShown(true) }}><article className="live-card" tabIndex={0} data-series={s.id}>
    <div className="live-card-main">
      <div className="live-card-head">
        <span className="live-card-head__tour">{tour.known ? <EntityTag kind="tour" id={tour.value.id} size="s" label={tour.value.name} pic={tour.value.logo ? <img className="etag__logo" src={tour.value.logo} alt="" /> : undefined} /> : <span className="live-card-dim">{L('tbd')}</span>}
          <span className="live-card-head__bo">{s.bestOf.known ? 'Bo' + s.bestOf.value : 'Bo —'}</span>{s.stage.known && <span className="live-card-head__stg">{tdb(s.stage.value)}</span>}</span>
        <span className="live-card-head__lb live-card-head__tb" title={L('col.towers') + ' / ' + L('col.barracks')}><Icon name="tower" size={14} /><i>/</i><Icon name="barracks" size={14} /></span>
        <span className="live-card-head__lb live-card-head__ic" title={L('col.gold')}><Icon name="gold" size={14} /></span>
        <span className="live-card-head__lb live-card-head__ic" title={L('col.kills')}><Icon name="skull" size={14} /></span>
        <span className="live-card-head__pos">{([1, 2, 3, 4, 5] as const).map((p) => <span key={p} title={POS_ROLE[p]}><RoleIcon pos={p} color="currentColor" />{p}</span>)}</span>
      </div>
      <TeamRow s={s} i={0} />
      <TeamRow s={s} i={1} />
      {feedHidden && V === 2 ? <div className="live-card-foot event-feed"><span className="event-feed__none">События скрыты</span></div>
        : <div className={feedHidden ? 'lab-blur-feed' : undefined}><EventFeed events={m?.events ?? []} clock={m?.clock.known ? m.clock.value : null} facts={s.facts} teamName={teamName} sideOf={side} /></div>}
    </div>
    <SideOf s={s} now={now} tz={timezone} />
  </article></Hide.Provider>
}
