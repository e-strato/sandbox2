/** ЛАБА card-cs-lol v4: копия LiveCard v3 (ui) + игра серии — Dota 2 / CS2 / LoL. Меняется: колонки и игроки слева, сторона под командой, правая часть «идёт»
 *  (CS2 — счёт карты и полоса раундов, вариант v1; LoL — счёт серии цифрами). ‼️ раунды, деньги, K–D, игра LoL — пример (data.ts).
 *  Дальше — исходный комментарий v3.
 *  Карточка матча в списке «Матчи» v3 — на модели данных (ui/src/engine/schedule/model.ts; задание GoatScout GC-SCHEDULE-UI-01, 14.12).
 *  Вид — как v2 (тот же CSS и атомы); меняется источник: карточка ничего не выдумывает и не читает базу лабы — всё из SeriesView.
 *  - стадия — один вид из перечня (Phase): отмена без победителя, тех. решение — с победителем из входа (G04);
 *  - «неизвестно» — прочерк или «Уточняется», а не 0, Invalid Date и случайный соперник (G01, G09);
 *  - состав и замены — из входа, подтверждение null = «Ждём» (G03, G08); победитель прошлой карты — из результата карты (G05);
 *  - график — точки со своим временем, строки и цвет — по сторонам текущей карты (G07, UX-17); время — в зоне из входа (G11);
 *  - пауза карты и связь — разные оси: пауза — меткой карты, связь — у страницы (плашка «Данные могли устареть»), часы не идут сами (UX-05).
 *  Правая часть — лаба «(A) Карточка матча — состояния по данным GoatScout» v15 (дирижёр 14.12): одно устройство у всех состояний — по центру главная вещь
 *  высотой 56 (плитки, значок, лого, «кто → кого»), заголовок и 1–2 строки, цифры моноширинным. Состояние — только справа: левая часть всегда обычная
 *  (без затемнения проигравшего, рамок у ника и пометок). Тексты состояний — schedule:liveCard.st.*, на согласовании у Product Owner. */
import type { ReactNode } from 'react'
import { createContext, useContext, useLayoutEffect, useMemo, useRef, useState } from 'react'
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
import { MapChip } from '@/atoms/MapChip'
import { TimeTiles } from '@/atoms/TimeTiles'
import { ScoreBadge } from '@/atoms/ScoreBadge'
import { Button } from '@/atoms/Button'
import { HeroBoard } from '@/engine/schedule/LiveCard/HeroBoard'
import { DraftSlot } from '@/engine/schedule/LiveCard/DraftSlot'
import { MiniGraph } from '@/engine/schedule/LiveCard/MiniGraph/v3/MiniGraph'
import { EventFeed } from '@/engine/schedule/LiveCard/EventFeed/v2/EventFeed'
import { DB } from '@/data/db'
import type { Known, MapView, PlayerRef, SeriesView, TeamRef, Time } from '@/engine/schedule/model'
import '@/engine/schedule/LiveCard/v2/LiveCard.css'
import '@/engine/schedule/LiveCard/v3/LiveCard.css'
import './card.css'
import { score, type CsMap, type Round, type Win } from './data'

/* ── скрытие результатов (настройка «Скрывать счёт»; лаба «(A) Карточка матча — скрытие результатов» v4, дирижёр 15.12):
   исход (счёт серии, победитель, кто взял карту) и игра (башни, золото, убийства, K/D/A, лента, график) размыты и без цвета,
   график — сильнее и без подписей; черепов убитых нет; у каждой карточки «Показать счёт» — открывает только её ── */
/** данные игры, которых нет во входе (пример лабы) */
export type Game = { kind: 'cs'; maps: CsMap[]; sideA: 'CT' | 'T'; money: readonly [number, number]; kd: readonly (readonly (readonly [number, number])[])[]; paused?: boolean }
  | { kind: 'lol'; game: number; minute: number; kills: readonly [number, number]; side: readonly ['blue' | 'red', 'blue' | 'red']; paused?: boolean }
const GameCtx = createContext<Game | null>(null)
const Hide = createContext<{ hide: boolean; show: () => void; feed: Feed }>({ hide: false, show: () => {}, feed: 'fresh' })
const useHide = () => useContext(Hide)
/** значение под скрытием — размыто и без цвета (по цвету пятна не понять, кто ведёт) */
const H = ({ v }: { v: ReactNode }) => (useHide().hide ? <span className="live-card-blur">{v}</span> : <>{v}</>)
const ShowBtn = () => { const { show } = useHide(); return <Button variant="tonal" size="s" iconStart="eye" onClick={show}>{t('schedule:liveCard.st.show')}</Button> }
type Feed = 'fresh' | 'stale' | 'offline'
const p2 = (n: number) => String(n).padStart(2, '0')
const clock = (s: number) => `${Math.floor(s / 60)}:${p2(Math.floor(s % 60))}`
const k1 = (n: number) => (Math.abs(n) >= 1000 ? (n / 1000).toFixed(1).replace('.', ',') + 'k' : String(Math.round(n)))
const T = (k: string, o?: Record<string, unknown>) => t('match:cover.st.' + k, o) as string
const L = (k: string, o?: Record<string, unknown>) => t('schedule:liveCard.' + k, o) as string
const dash = <span className="live-card-dim">—</span>

/** время и дата — в зоне отображения из входа (G11), а не в зоне браузера */
const fmt = (iso: Time, tz: string) => {
  const d = new Date(iso), hm = new Intl.DateTimeFormat(locale(), { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false }).format(d)
  const wd = new Intl.DateTimeFormat(locale(), { timeZone: tz, weekday: 'short' }).format(d)
  return { hm, day: wd[0].toUpperCase() + wd.slice(1) + ', ' + new Intl.DateTimeFormat(locale(), { timeZone: tz, day: 'numeric', month: 'long' }).format(d) }
}
/** подпись зоны: МСК — словом; другая — коротким именем из Intl (GMT+3, CET), а не сырым IANA */
const tzLabel = (tz: string) => (tz === 'Europe/Moscow' ? L('tz') : new Intl.DateTimeFormat(locale(), { timeZone: tz, timeZoneName: 'short' }).formatToParts(new Date()).find((x) => x.type === 'timeZoneName')?.value ?? tz)
const nameOf = (x: Known<TeamRef>) => (x.known ? x.value.name : L('tbd'))
/** лого из входа — когда команды нет в базе лабы (стенд GoatScout); есть в базе — тег берёт своё (тот же файл, с подсветкой цветом лого) */
const ownLogo = (x: TeamRef) => (x.logo && !DB().team(x.id) ? <img className="etag__logo" src={x.logo} alt="" /> : undefined)

/** правая часть: метка сверху, содержимое, строка снизу — одно устройство у всех состояний (как v2) */
function Side({ head, foot, children, className }: { head?: ReactNode; foot?: [ReactNode, ReactNode]; children: ReactNode; className?: string }) {
  return <div className={'live-card-side' + (className ? ' ' + className : '')}>
    {head != null && <div className="live-card-side__hd">{head}</div>}
    <div className="live-card-side__body">{children}</div>
    {foot && <div className="live-card-side__ft"><span>{foot[0]}</span><b className="num">{foot[1]}</b></div>}
  </div>
}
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
        : m.who ? <span className="live-card-st__main live-card-st__lg"><Avatar kind="team" id={m.who.id} src={m.who.logo ?? undefined} size={48} fallback="icon" alt="" /><span className="live-card-st__bd"><Icon name={m.icon} size={14} /></span></span>
        : m.swap ? <span className="live-card-st__main live-card-st__sw"><span className="live-card-st__p is-out"><Avatar kind="player" id={m.swap.from.id} src={m.swap.from.photo ?? undefined} size={28} radius={8} fallback="icon" alt="" /><s>{m.swap.from.nick}</s></span>
            <Icon name="arrow-right" size={16} /><span className="live-card-st__p is-in"><Avatar kind="player" id={m.swap.to.id} src={m.swap.to.photo ?? undefined} size={28} radius={8} fallback="icon" alt="" /><b>{m.swap.to.nick}</b></span></span>
        : <span className="live-card-st__main live-card-st__ic"><Icon name={m.icon} size={28} /></span>}
      {m.title && <b className="live-card-st__t">{numify(m.title)}</b>}
      {m.lines.map((x, i) => <span key={i} className="live-card-st__l">{numify(x)}</span>)}
      {when && <span className="live-card-st__l live-card-st__time num">{when}</span>}
      {m.show && <span className="live-card-st__show"><ShowBtn /></span>}
    </div>
  </div>
}

/** что показать справа — только из данных; null — обычная правая часть (драфт, идёт) */
function msgOf(s: SeriesView, tz: string, now: number, hide = false): Msg | null {
  const ph0 = s.phase, maps0 = s.maps ?? []
  // скрыт счёт: исход не показываем — ни победителя, ни счёта, ни кто взял карту
  if (hide && ph0.kind === 'finished') { const total = maps0.reduce((a, x) => a + (x.duration.known ? x.duration.value : 0), 0)
    return { show: true, tone: 'mute', icon: 'eye', title: T('top.post'), lines: [S('hidden') + (maps0.length ? ' · ' + S('maps', { count: maps0.length }) : ''), ...(total ? [S('total', { t: clock(total) })] : [])] } }
  if (hide && ph0.kind === 'forfeit') return { show: true, tone: 'mute', icon: 'eye', title: L('forfeit'), lines: [S('hidden')] }
  if (hide && ph0.kind === 'between_maps') { const last = maps0.at(-1)
    return { show: true, tone: 'mute', icon: 'hourglass', title: L('break'), lines: [L('between', { map: 'Map ' + ((last?.number ?? 0) + 1) }), S('mapHidden', { map: 'Map ' + (last?.number ?? 1) })] } }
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
  const msg = msgOf(s, tz, now, useHide().hide)
  if (msg) return <StatePanel m={msg} tz={tz} />
  const g = useContext(GameCtx)
  if (g && s.discipline !== 'dota2' && s.phase.kind === 'live') return g.paused
    ? <StatePanel m={{ tone: 'warn', icon: 'hourglass', title: L('pause'), lines: [g.kind === 'cs' ? 'Тактическая пауза · Map ' + g.maps.length : 'Игра ' + g.game, S('pauseOk')] }} tz="" />
    : g.kind === 'cs' ? <CsLive g={g} s={s} /> : <LolLive g={g} s={s} />
  if (s.phase.kind === 'draft') return s.map?.draft ? <DraftSide s={s} m={s.map} /> : <Side head={<MapChip live>{L('draft')}</MapChip>}><EmptyState title={t('common:noData')} fill /></Side>
  return s.map ? <LiveSide s={s} m={s.map} /> : <Side head={<MapChip live>{L('live')}</MapChip>} foot={[L('live'), '—']}><EmptyState title={t('common:noData')} fill /></Side>
}

/** верх графика — команда первой строки; перевес Radiant − Dire переводим в перевес первой строки */
const rowSide = (s: SeriesView, m: MapView, i: 0 | 1) => { const id = s.teams[i].known ? s.teams[i].value.id : null; return id === m.sides.radiant ? 'radiant' : id === m.sides.dire ? 'dire' : undefined }

function LiveSide({ s, m }: { s: SeriesView; m: MapView }) {
  const [view, setView] = useState<'g' | 'h'>('g'), top = rowSide(s, m, 0) ?? 'radiant', sg = top === 'radiant' ? 1 : -1
  const topId = top === 'radiant' ? m.sides.radiant : m.sides.dire
  const ev = m.events.filter((e) => e.kind === 'tower' || e.kind === 'rax' || e.kind === 'rosh')
    .map((e) => ({ id: e.id, clock: e.clock, kind: e.kind as 'tower' | 'rax' | 'rosh', top: e.team === topId, title: (e.text ?? t('schedule:liveCard.feed.kind.' + e.kind)) + ' · ' + clock(e.clock) }))
  // пауза карты — панелью состояния, под ней бледный график; вторая строка — о связи (пауза и связь — разные оси, UX-05: при потере связи не пишем «связь в порядке»)
  const { hide, feed } = useHide()
  if (m.paused) { const at = [...m.events].reverse().find((e) => e.kind === 'pause')?.clock ?? (m.clock.known ? m.clock.value : null)
    return <StatePanel m={{ show: hide, tone: 'warn', icon: 'hourglass', title: L('pause'), lines: [at != null ? S('pauseAt', { t: clock(at), n: m.number }) : S('pauseMap', { n: m.number }), S(feed === 'fresh' ? 'pauseOk' : feed === 'stale' ? 'feedStale' : 'feedOffline')] }} tz="">
      {m.gold.known && !hide && <span className="live-card-st__graph"><MiniGraph points={m.gold.value.map((g) => ({ clock: g.clock, lead: sg * g.radiantLead }))} clock={m.clock.known ? m.clock.value : 0} topSide={top} events={ev} /></span>}
    </StatePanel> }
  const heroes = (team: string) => (m.players.known ? m.players.value.filter((p) => p.team === team).sort((a, b) => a.slot - b.slot).map((p) => p.hero) : [])
  return <Side className={'live-card-live live-card-st-foot' + (hide ? ' is-hidden' : '')} foot={[L('live'), m.clock.known ? clock(m.clock.value) : '—']}
    head={<><MapChip live>Map {m.number}</MapChip>
      {(m.gold.known || m.players.known) && <Segment size="xs" value={view} onChange={setView} aria-label={L('view')} options={[{ value: 'g', label: <Icon name="trending" size={14} />, title: L('graph') }, { value: 'h', label: <Icon name="grid" size={14} />, title: L('heroes') }]} />}</>}>
    {hide && <span className="live-card-st__show live-card-st__show--over"><ShowBtn /></span>}
    {view === 'g' && !m.gold.known ? <EmptyState title={t('match:graph.noGold')} fill />
      : view === 'g' && m.gold.known ? <MiniGraph points={m.gold.value.map((g) => ({ clock: g.clock, lead: sg * g.radiantLead }))} clock={m.clock.known ? m.clock.value : m.gold.value.at(-1)?.clock ?? 0} topSide={top} events={ev} />
      : <HeroBoard picks={[heroes(m.sides.radiant), heroes(m.sides.dire)]} bans={m.draft?.bans.map((b) => b.hero) ?? []} />}
  </Side>
}

/** драфт: ряды — по высотам строк таблицы слева (как v2); порядок пиков и банов — из входа; правила патча не проверены (G10) — без «из 24» */
function DraftSide({ s, m }: { s: SeriesView; m: MapView }) {
  const d = m.draft!, ids = s.teams.map((x) => (x.known ? x.value.id : '')) as [string, string]
  const pk = (id: string) => d.picks.filter((p) => p.team === id).sort((a, b) => a.order - b.order).map((p) => p.hero)
  const bn = (id: string) => d.bans.filter((p) => p.team === id).sort((a, b) => a.order - b.order).map((p) => p.hero)
  const left = d.left.known ? d.left.value : null, act = d.active, ban = d.action === 'ban', step = d.picks.length + d.bans.length + 1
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
        <span>{t(ban ? 'schedule:liveCard.ban' : 'schedule:liveCard.pick')} · {step}</span>{left != null && <b className="live-card-draft__left num">{clock(Math.max(0, left))}</b>}</span></div>)}
      {at(3, picks(1))}{at(4, bans(1))}</>}
    </div>
  </Side>
}

/* ── строка команды ── */
function TeamRow({ s, i }: { s: SeriesView; i: 0 | 1 }) {
  const hide = useHide().hide
  const tm = s.teams[i], id = tm.known ? tm.value.id : null, m = s.map, ph = s.phase.kind
  const inGame = (ph === 'live' || ph === 'finished') && !!m
  const st = id && m?.stats.known ? m.stats.value[id] : undefined
  const side = m ? rowSide(s, m, i) : undefined
  const lead = id && m?.gold.known && m.gold.value.length ? (side === 'radiant' ? 1 : side === 'dire' ? -1 : 0) * m.gold.value.at(-1)!.radiantLead : 0
  // проигравший — только по результату из входа; у отмены победителя нет — строки не гасим
  const slots = s.roster.known && id ? s.roster.value.filter((r) => r.team === id).sort((a, b) => a.slot - b.slot) : []
  const cell = (k: number) => {
    const r = slots[k]
    if (!inGame) {
      if (!r) return <span key={k} className="live-card-pl"><Avatar kind="player" id="" size={28} radius={8} fallback="icon" alt="" />{dash}<span className="live-card-pl__gap" /></span>
      const ok = r.confirmed.known && r.confirmed.value, sub = r.sub
      return <span key={k} className="live-card-pl" title={sub ? L('sub', { in: sub.to.nick, out: sub.from.nick }) : undefined}>
        <Avatar kind="player" id={r.player.id} src={r.player.photo ?? undefined} size={28} radius={ph === 'draft' ? 14 : 8} fallback="icon" alt="" />
        <EntityTag kind="player" id={r.player.id} size="s" noPic label={r.player.nick} />
        <span className={'live-card-pl__ok' + (ok ? ' is-ok' : '')} title={L(ok ? 'confirmedTip' : 'waitingTip')}>{ok ? <><Icon name="check" size={10} />{L('inRoster')}</> : L('waiting')}</span>
      </span>
    }
    const pl = m!.players.known ? m!.players.value.filter((p) => p.team === id).sort((a, b) => a.slot - b.slot)[k] : undefined
    if (!pl) return <span key={k} className="live-card-pl"><HeroIcon hero={null} size={28} />{dash}<span className="live-card-pl__gap" /></span>
    const ok = r?.confirmed.known ? r.confirmed.value : false, dead = !pl.alive && pl.respawn.known ? pl.respawn.value : 0
    return <span key={k} className="live-card-pl">
      <span className="live-card-pl__hero" title={dead ? t('match:marks.respawnTip', { s: dead }) : undefined}><HeroIcon hero={pl.hero} size={28} skull={!pl.alive && !hide} pos={(!hide && dead) || undefined} posNum posTone="bad" /></span>
      <EntityTag kind="player" id={pl.player.id} size="s" label={pl.player.nick} dot={{ ok, title: L(ok ? 'confirmedTip' : 'waitingTip') }} />
      <H v={<Kda mono k={pl.kills.known ? pl.kills.value : null} d={pl.deaths} a={pl.assists} />} />
    </span>
  }
  const sc = s.score.known ? s.score.value[i] : null
  const g = useContext(GameCtx)
  if (g && s.discipline !== 'dota2') return <OtherRow s={s} i={i} g={g} sc={sc} cell={cell} />
  return <div className="live-card-team">
    <span className="live-card-team__lead">{hide && sc != null && ph !== 'scheduled' && ph !== 'postponed' ? <span className="score-badge num"><H v={sc} /></span> : <ScoreBadge value={ph === 'scheduled' || ph === 'postponed' ? null : sc} title={L('col.maps')} />}
      <span className="live-card-team__nm">{tm.known ? <EntityTag kind="team" id={tm.value.id} size="xl" label={tm.value.name} pic={ownLogo(tm.value)} /> : <b className="live-card-dim">{L('tbd')}</b>}
        <span className="live-card-team__sd">{side && <span className={'live-card-side-name is-' + (side === 'radiant' ? 'a' : 'b')}>{L(side === 'radiant' ? 'side.a' : 'side.b')}</span>}
          <Form size="sm" empty="dot" res={(id ? s.form[id] ?? [] : []).slice(0, 5)} of={5} /></span></span></span>
    <span className="live-card-num live-card-cell num live-card-tb">{inGame && st ? <H v={<>{st.towers}<i>/</i>{st.barracks}</>} /> : dash}</span>
    <span className="live-card-num num live-card-gold">{inGame && (lead > 0 || hide) ? <H v={lead > 0 ? '+' + k1(lead) : '—'} /> : dash}</span>
    <span className="live-card-num live-card-cell num">{inGame && st?.kills.known ? <H v={st.kills.value} /> : dash}</span>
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
  /** Настройка «Скрывать счёт»: исход и ход игры размыты, у карточки — «Показать счёт» */
  spoil?: boolean
  /** Связь с источником (feed из входа): при паузе карты вторая строка — о связи, а не «связь в порядке» */
  feed?: Feed
  /** Только для историй: наведение / фокус без мыши и клавиатуры (как у Button v4) */
  forceState?: 'hover' | 'focus'
}

/** Карточка матча в списке «Матчи» (v3, на модели данных) */
export function LiveCard({ s, now, timezone, status = 'ready', onRetry, spoil = false, feed = 'fresh', forceState, game = null }: LiveCardProps & { game?: Game | null }) {
  // «Показать счёт» — до следующего включения настройки: выключили и включили — снова скрыто
  const [shown, setShown] = useState<boolean | null>(null)
  if (!spoil && shown) setShown(null)
  const hide = spoil && !shown
  const ctx = useMemo(() => ({ hide, show: () => setShown(true), feed }), [hide, feed])
  if (status === 'loading') return <LiveCardSkeleton />
  if (status === 'error' || !s) return <div className="live-card live-card--error"><StatusError fill onRetry={onRetry} /></div>
  const tour = s.tournament
  const m = s.map, side = (id: string) => (m ? (id === m.sides.radiant ? 'radiant' : id === m.sides.dire ? 'dire' : undefined) : undefined) as 'radiant' | 'dire' | undefined
  const teamName = (id: string) => { for (const x of s.teams) if (x.known && x.value.id === id) return x.value.name; return id }
  const label = s.teams.map(nameOf).join(' — ')
  return <GameCtx.Provider value={game}><Hide.Provider value={ctx}><article className="live-card live-card--v3" tabIndex={0} aria-label={label} data-series={s.id} data-force={forceState}>
    <div className="live-card-main">
      <div className="live-card-head">
        <span className="live-card-head__tour">{tour.known ? <EntityTag kind="tour" id={tour.value.id} size="s" label={tour.value.name} pic={tour.value.logo ? <img className="etag__logo" src={tour.value.logo} alt="" /> : undefined} /> : <span className="live-card-dim">{L('tbd')}</span>}
          <span className="live-card-head__bo">{L('bo', { n: s.bestOf.known ? s.bestOf.value : '—' })}</span>{s.stage.known && <span className="live-card-head__stg">{tdb(s.stage.value)}</span>}</span>
        {s.discipline === 'dota2' ? <>
        <span className="live-card-head__lb live-card-head__tb" title={L('col.towers') + ' / ' + L('col.barracks')}><Icon name="tower" size={14} /><i>/</i><Icon name="barracks" size={14} /></span>
        <span className="live-card-head__lb live-card-head__ic" title={L('col.gold')}><Icon name="gold" size={14} /></span>
        <span className="live-card-head__lb live-card-head__ic" title={L('col.kills')}><Icon name="skull" size={14} /></span>
        <span className="live-card-head__pos">{([1, 2, 3, 4, 5] as const).map((p) => <span key={p} title={POS_ROLE[p]}><RoleIcon pos={p} color="currentColor" />{p}</span>)}</span></>
        : <>{(s.discipline === 'cs2' ? ['Раунды', 'Деньги', 'Убийства'] : ['', '', 'Убийства']).map((c, i) => <span key={i} className="live-card-head__lb">{c}</span>)}<span className="live-card-head__pos" /></>}
      </div>
      <TeamRow s={s} i={0} />
      <TeamRow s={s} i={1} />
      <div className={hide && s.phase.kind === 'live' ? 'live-card-blur-feed' : undefined}><EventFeed events={m?.events ?? []} clock={m?.clock.known ? m.clock.value : null} facts={s.facts} teamName={teamName} sideOf={side} /></div>
    </div>
    <SideOf s={s} now={now} tz={timezone} />
  </article></Hide.Provider></GameCtx.Provider>
}

/* ── ЛАБА: CS2 и LoL ── */
const sideAt = (g: Extract<Game, { kind: 'cs' }>, team: Win, n: number) => { const a = n <= 12 ? g.sideA : g.sideA === 'CT' ? 'T' : 'CT'; return team === 'a' ? a : a === 'CT' ? 'T' : 'CT' }
const money = (n: number) => '$' + (n >= 1000 ? (n / 1000).toFixed(1).replace('.', ',') + 'k' : String(n))
function OtherRow({ s, i, g, sc, cell }: { s: SeriesView; i: 0 | 1; g: Game; sc: number | null; cell: (k: number) => ReactNode }) {
  const tm = s.teams[i], ph = s.phase.kind, live = ph === 'live', cs = g.kind === 'cs' ? g : null
  const cur = cs ? cs.maps.find((m) => !m.done) : undefined, rn = cur ? cur.rounds.length + 1 : 0
  const nums: ReactNode[] = cs ? [live && cur ? score(cur.rounds)[i] : dash, live ? money(cs.money[i]) : dash, live || ph === 'finished' ? cs.kd[i].reduce((a, x) => a + x[0], 0) : dash]
    : [dash, dash, live && g.kind === 'lol' ? g.kills[i] : dash]
  const side = live ? (cs ? sideAt(cs, i === 0 ? 'a' : 'b', rn) : g.kind === 'lol' ? g.side[i] : null) : null
  const players = s.roster.known && tm.known ? s.roster.value.filter((r) => r.team === tm.value.id).sort((a, b) => a.slot - b.slot) : []
  const pl = (k: number) => { const r = players[k]
    if (!(live || ph === 'finished') || !r) return cell(k)
    const kd = cs?.kd[i][k]
    return <span key={k} className="live-card-pl"><Avatar kind="player" id={r.player.id} size={28} radius={8} fallback="icon" alt="" />
      <EntityTag kind="player" id={r.player.id} size="s" noPic label={r.player.nick} />{kd ? <span className="lab-cs-kd num" title="Убийства – смерти"><b>{kd[0]}</b>–<i>{kd[1]}</i></span> : <span className="live-card-pl__gap" />}</span> }
  return <div className="live-card-team">
    <span className="live-card-team__lead"><ScoreBadge value={ph === 'scheduled' || ph === 'postponed' ? null : sc} />
      <span className="live-card-team__nm">{tm.known ? <EntityTag kind="team" id={tm.value.id} size="xl" label={tm.value.name} /> : <b className="live-card-dim">{L('tbd')}</b>}
        <span className="live-card-team__sd">{side && <span className={'lab-cs-side is-' + side.toLowerCase()}>{side === 'blue' ? 'Blue' : side === 'red' ? 'Red' : side}</span>}
          <Form size="sm" empty="dot" res={(tm.known ? s.form[tm.value.id] ?? [] : []).slice(0, 5)} of={5} /></span></span></span>
    {nums.map((x, k) => <span key={k} className="live-card-num live-card-cell num">{x}</span>)}
    <span className="live-card-team__pl">{[0, 1, 2, 3, 4].map(pl)}</span>
  </div>
}
/** CS2 идёт — вариант v1: счёт карты крупно, половины, полоса раундов 12 | 12 (цвет — сторона победителя), «Раунд N» */
function CsLive({ g, s }: { g: Extract<Game, { kind: 'cs' }>; s: SeriesView }) {
  const m = g.maps.find((x) => !x.done)!, [a, b] = score(m.rounds), sc = s.score.known ? s.score.value : [0, 0]
  const half = (h: 1 | 2) => score(m.rounds.filter((r) => (h === 1 ? r.n <= 12 : r.n > 12))).join(':')
  const cell = (n: number) => { const r: Round | undefined = m.rounds[n - 1], now = n === m.rounds.length + 1
    return <i key={n} className={'lab-cs-r' + (r ? ' is-' + sideAt(g, r.win, n).toLowerCase() : '') + (now ? ' is-now' : '')} title={String(n)} /> }
  return <Side className="lab-cs-v1" head={<><MapChip live>Map {m.n} · {m.name}</MapChip><span className="lab-cs-maps num">Карты {sc[0]}:{sc[1]}</span></>} foot={['Раунд', String(m.rounds.length + 1)]}>
    <div className="lab-cs-v1__body">
      <span className="lab-cs-big num"><b>{a}</b><i>:</i><b>{b}</b></span>
      <span className="lab-cs-halves num">{half(1)} · {half(2)}</span>
      <span className="lab-cs-strip is-m"><span>{Array.from({ length: 12 }, (_, k) => cell(k + 1))}</span><span>{Array.from({ length: 12 }, (_, k) => cell(k + 13))}</span></span>
    </div>
  </Side>
}
/** LoL идёт — просто счётом: счёт серии цифрами (плитки — только для времени), «Игра N · минута», убийства */
function LolLive({ g, s }: { g: Extract<Game, { kind: 'lol' }>; s: SeriesView }) {
  const sc = s.score.known ? s.score.value : [0, 0]
  return <Side className="lab-cs-v1" head={<MapChip live>Игра {g.game}</MapChip>} foot={['Live', g.minute + '′']}>
    <div className="lab-cs-v1__body">
      <span className="lab-cs-big num"><b>{sc[0]}</b><i>:</i><b>{sc[1]}</b></span>
      <span className="lab-cs-halves num">Убийства {g.kills[0]} : {g.kills[1]}</span>
    </div>
  </Side>
}
