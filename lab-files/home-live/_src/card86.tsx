/** v86 — чистая сборка карточки живого матча (дирижёр 08.12: «собрать идеальную версию из компонентов, чтобы перенести»).
 *  Вид = v82, но без флагов прошлых версий: один компонент LiveCard и его части. Всё из атомов ДС (ui/src/atoms) и токенов;
 *  своё — только то, чего в ДС нет (метка карты, плитки времени, ячейка драфта, лента фактов, мини-график) — список в заметке v86.
 *
 *  Карточка: слева чёрная часть — шапка (турнир · Bo · стадия + метки колонок), две строки команд, лента фактов;
 *  справа — по состоянию: до матча (дата, время старта, «До матча»), драфт (ряды на высотах строк команд, «чей ход» на разделителе),
 *  идёт / завершён (график или все герои, «Live / Итог · время»). У всех состояний справа одно устройство: метка сверху, низ строкой.
 *  ‼️ Данные — выдуманные (sim.ts): герои идущих карт, баны, проценты линий, подтверждение игроков. */
import type { ReactNode } from 'react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { DB, img } from '@/data/db'
import { EntityTag } from '@/atoms/EntityTag'
import { Avatar } from '@/atoms/Avatar'
import { HeroIcon } from '@/atoms/HeroIcon'
import { Loading, StatusError } from '@/atoms/WidgetStatus'
import { Skeleton } from '@/atoms/Skeleton'
import { t, tdb, locale } from '@/i18n'
import { laneColor } from '@/match/data/marks'
import { Form } from '@/atoms/Form'
import { Icon, type IconName } from '@/atoms/Icon'
import { EmptyState } from '@/atoms/EmptyState'
import { Segment } from '@/atoms/Segment'
import { tourOf } from '@/engine/schedule/data'
import { type LM, clock, k1, lead, short, HEROES, nick, CM, draftTurn } from './sim'
import { useFresh, Facts } from './parts'
import { MiniMG } from './cardmc'
import './card86.css'
import radiantIcon from './img/radiant.jpg'   // от Никиты 08.12: синяя — Radiant
import direIcon from './img/dire.jpg'         // рыжая — Dire

const p2 = (n: number) => String(n).padStart(2, '0')
const hash = (s: string, h = 7, k = 31) => { for (const c of s) h = (h * k + c.charCodeAt(0)) >>> 0; return h }

/* ── данные карточки (‼️ выдуманные — потом из данных матча) ── */
/** герои команды: драфт — из драфта; до матча — нет; идёт / завершён — 5 по id матча */
const heroes = (m: LM, i: 0 | 1): (string | null)[] => {
  if (m.state === 'draft' && m.draft) return Array.from({ length: 5 }, (_, k) => m.draft!.picks[i][k] ?? null)
  if (m.state === 'soon') return Array(5).fill(null)
  const h = hash(m.id, 0)
  return Array.from({ length: 5 }, (_, k) => HEROES[(h + (i * 5 + k) * 7) % HEROES.length])
}
/** баны: драфт — из драфта; идёт / завершён — 7 на команду из героев не в пиках */
const bansOf = (m: LM): string[][] => {
  if (m.state === 'draft' && m.draft) return m.draft.bans
  const used = new Set([0, 1].flatMap((i) => heroes(m, i as 0 | 1))), pool = HEROES.filter((x) => !used.has(x)), h = hash(m.id, 3, 37)
  return [0, 1].map((i) => Array.from({ length: 7 }, (_, k) => pool[(h + i * 7 + k) % pool.length]))
}
/** линия игрока по позиции и шанс её выиграть — для атома LaneTag */
const LANE = ['easy', 'mid', 'hard', 'hard', 'easy'] as const   // ключи match:marks.lane.* — как на странице матча
const laneOf = (m: LM, i: 0 | 1, k: number) => { const pct = 30 + ((hash(m.id, 7, 33) + i * 13 + k * 29) % 36); return { line: LANE[k], pct, up: pct >= 50 } }
/** игрок подтверждён на матч (до матча); для показа — 4-й слот второй команды не подтверждён */
const confirmed = (i: 0 | 1, k: number) => !(i === 1 && k === 3)

/* ── мелкие части ── */
/** вспышка при смене значения (Kills, Gold, Towers, Barracks) */
function Pulse({ v }: { v: ReactNode }) {
  const [n, setN] = useState(0), prev = useRef(v)
  useEffect(() => { if (prev.current !== v) { prev.current = v; setN((x) => x + 1) } }, [v])
  return <span className="lcard-pulse">{n > 0 && <i key={n} className="lcard-pulse__ring" />}<b key={'b' + n} className={n ? 'lcard-pulse__bump' : undefined}>{v}</b></span>
}
/** метка карты — как вкладка идущей карты на странице матча (Header v4): точка, «Map N»; до матча — значок и дата */
export function MapChip({ live, icon, tone, children }: { live?: boolean; icon?: ReactNode; tone?: 'warn' | 'bad' | 'on'; children: ReactNode }) {
  return <span className={'lcard-chip' + (live ? ' is-live' : '') + (tone ? ' is-' + tone : '')}>{live && <i className="lcard-chip__dot" />}{icon}{children}</span>
}
/** плитки времени «18:00» */
export function Tiles({ text, struck }: { text: string; struck?: boolean }) {
  return <span className={'lcard-tiles num' + (struck ? ' is-struck' : '')}>{text.split('').map((c, i) => c === ':' ? <i key={i}>:</i> : <span key={i}>{c}</span>)}</span>
}
/** правая часть: метка сверху, содержимое, строка снизу — одно устройство у всех состояний */
export function Side({ head, foot, children, className }: { head: ReactNode; foot: [ReactNode, ReactNode]; children: ReactNode; className?: string }) {
  return <div className={'lcard-side' + (className ? ' ' + className : '')}>
    <div className="lcard-side__hd">{head}</div>
    <div className="lcard-side__body">{children}</div>
    <div className="lcard-side__ft"><span>{foot[0]}</span><b className="num">{foot[1]}</b></div>
  </div>
}

/* ── правая часть по состояниям ── */
function PreSide({ m, now }: { m: LM; now: number }) {
  const ms = Math.max(0, m.start! - now), st = new Date(m.start!), wd = st.toLocaleDateString(locale(), { weekday: 'short' })
  const date = wd[0].toUpperCase() + wd.slice(1) + ', ' + st.toLocaleDateString(locale(), { day: 'numeric', month: 'long' })
  const dd = Math.floor(ms / 86400000), left = (dd ? t('schedule:liveCard.days', { count: dd }) + ' ' : '') + `${p2(Math.floor(ms / 3600000) % 24)}:${p2(Math.floor(ms / 60000) % 60)}:${p2(Math.floor(ms / 1000) % 60)}`
  return <Side head={<MapChip icon={<Icon name="calendar" size={14} />}>{date}</MapChip>} foot={[t('schedule:liveCard.untilStart'), left]} className="lcard-pre">
    <Tiles text={`${p2(st.getHours())}:${p2(st.getMinutes())}`} /><small className="lcard-pre__tz" title={t('schedule:liveCard.tzTip')}>{t('schedule:liveCard.tz')}</small>
  </Side>
}
/** драфт: ряды команд на высотах их строк слева, «чей ход» — на линии разделителя (черта продолжает разделитель таблицы) */
function DraftSide({ m }: { m: LM }) {
  const d = m.draft!, [side, ban] = draftTurn(d), cur = Math.min(d.step, 23)
  const num: [number[], number[]][] = [[[], []], [[], []]]
  CM.forEach(([s, b], i) => num[s][b ? 1 : 0].push(i + 1))
  const slot = (s: 0 | 1, b: boolean, k: number) => { const hero = (b ? d.bans : d.picks)[s][k] ?? null, n = num[s][b ? 1 : 0][k], now = n === cur + 1
    return <span key={(b ? 'b' : 'p') + k} className={'lcard-slot' + (b ? ' is-ban' : '') + (now ? ' is-now' : '')}>{!now && <b className="lcard-slot__n num">{n}</b>}
      {hero ? <HeroIcon hero={hero} ban={b} /> : now ? <i className="num">{b ? Math.max(0, d.left) : '0:' + p2(Math.max(0, d.left))}</i> : null}</span> }
  const row = (s: 0 | 1) => <span className="lcard-draft__row"><span className="lcard-draft__pk">{[0, 1, 2, 3, 4].map((k) => slot(s, false, k))}</span><span className="lcard-draft__bn">{[0, 1, 2, 3, 4, 5, 6].map((k) => slot(s, true, k))}</span></span>
  const ref = useRef<HTMLDivElement>(null), [y, setY] = useState<[number, number, number] | null>(null)
  useLayoutEffect(() => { const el = ref.current, card = el?.closest('.lcard'); if (!el || !card) return
    const f = () => { const r = card.querySelectorAll('.lcard-team'), p = el.getBoundingClientRect(); if (r.length < 2) return
      const a = r[0].getBoundingClientRect(), b = r[1].getBoundingClientRect(); setY([a.top + a.height / 2 - p.top, (a.bottom + b.top) / 2 - p.top, b.top + b.height / 2 - p.top]) }
    const ro = new ResizeObserver(f); ro.observe(card); f(); return () => ro.disconnect() }, [])
  return <Side head={<MapChip live>Map {m.map}</MapChip>} foot={[t('schedule:liveCard.draft'), '0:' + p2(Math.max(0, d.left))]} className="lcard-draft">
    <div ref={ref} className="lcard-draft__area">{y && <>
      <div className="lcard-draft__at" style={{ top: y[0] }}>{row(0)}</div>
      <div className="lcard-draft__at lcard-draft__turn" style={{ top: y[1] }}><span className="lcard-draft__st"><EntityTag kind="team" id={side ? m.b : m.a} size="s" label={short(side ? m.b : m.a)} /><span>{t('schedule:liveCard.turn', { kind: t(ban ? 'schedule:liveCard.ban' : 'schedule:liveCard.pick'), n: cur + 1, all: 24 })}</span></span></div>
      <div className="lcard-draft__at" style={{ top: y[2] }}>{row(1)}</div></>}</div>
  </Side>
}
/** все герои игры сеткой на всю область: выбранные — рамкой цвета стороны, забаненные — крестом; размер иконки — по месту */
function HeroBoard({ m }: { m: LM }) {
  const ref = useRef<HTMLDivElement>(null), [box, setBox] = useState<[number, number]>([0, 0])
  useLayoutEffect(() => { const el = ref.current; if (!el) return; const f = () => setBox([el.clientWidth, el.clientHeight]); const ro = new ResizeObserver(f); ro.observe(el); f(); return () => ro.disconnect() }, [])
  const all = Object.keys((DB() as any).data.heroes as Record<string, unknown>).sort(), g = 2, [W, H] = box
  let sz = 10, cols = 1
  for (let t = 40; t >= 10; t--) { const c = Math.floor((W + g) / (t + g)), r = Math.ceil(all.length / Math.max(1, c)); if (c > 0 && r * (t + g) - g <= H) { sz = t; cols = c; break } }
  const pk = [0, 1].map((i) => new Set(heroes(m, i as 0 | 1))), bn = new Set(bansOf(m).flat())
  return <div ref={ref} className="lcard-board">{W > 0 && <div className="lcard-board__grid" style={{ gridTemplateColumns: `repeat(${cols}, ${sz}px)` }}>{all.map((h) => {
    const s = pk[0].has(h) ? ' is-a' : pk[1].has(h) ? ' is-b' : bn.has(h) ? ' is-ban' : ''
    return <span key={h} className={'lcard-board__h' + s}><HeroIcon hero={h} size={sz} ban={s === ' is-ban'} /></span> })}</div>}</div>
}
/** график перевеса на всю высоту места: высота берётся у места, оси — по золоту и минутам; время и перевес — не на графике */
export function GraphFill({ m }: { m: LM }) {
  const ref = useRef<HTMLDivElement>(null), [h, setH] = useState(0)
  useLayoutEffect(() => { const el = ref.current; if (!el) return; const ro = new ResizeObserver(() => setH(Math.floor(el.clientHeight))); ro.observe(el); setH(Math.floor(el.clientHeight)); return () => ro.disconnect() }, [])
  return <div ref={ref} className="lcard-graph">{h > 40 && <MiniMG m={m} h={h} clean split axes noVal noNow />}</div>
}
function LiveSide({ m }: { m: LM }) {
  const [view, setView] = useState<'g' | 'h'>('g')
  return <Side className="lcard-live" foot={[t(m.state === 'live' ? 'schedule:liveCard.live' : 'schedule:liveCard.done'), clock(m.t)]}
    head={<><MapChip live={m.state === 'live'}>Map {m.map}</MapChip>
      <Segment size="xs" value={view} onChange={setView} aria-label={t('schedule:liveCard.view')} options={[{ value: 'g', label: <Icon name="trending" size={14} />, title: t('schedule:liveCard.graph') }, { value: 'h', label: <Icon name="grid" size={14} />, title: t('schedule:liveCard.heroes') }]} /></>}>
    {view === 'g' ? <GraphFill m={m} /> : <HeroBoard m={m} />}
  </Side>
}

/* ── особые состояния — как обложка страницы матча (MatchCover v3): те же тексты match:cover.st.*, значки и тон ── */
export type CardCase = 'startDelay' | 'waiting' | 'delayed' | 'cancel' | 'subMatch' | 'subTour' | 'between' | 'nodata' | 'offline'
const CASE: Record<'startDelay' | 'waiting' | 'delayed' | 'cancel' | 'subMatch' | 'subTour', { icon: IconName; tone: 'warn' | 'bad' | 'on' }> = {
  startDelay: { icon: 'hourglass', tone: 'warn' }, waiting: { icon: 'hourglass', tone: 'warn' }, delayed: { icon: 'event-repeat', tone: 'warn' },
  cancel: { icon: 'cancel', tone: 'bad' }, subMatch: { icon: 'swap', tone: 'warn' }, subTour: { icon: 'person-add', tone: 'on' } }
/** замена в составе (‼️ выдуманная): кто вышел и кто вместо — для subMatch у первой команды 4-й игрок, для subTour у второй 2-й */
const subOf = (m: LM, kase?: CardCase) => kase === 'subMatch' ? { i: 0 as const, k: 3, inn: 'Ghost' } : kase === 'subTour' ? { i: 1 as const, k: 1, inn: 'Ace' } : null
function CaseSide({ m, kase }: { m: LM; kase: CardCase }) {
  const st = new Date(m.start ?? Date.now()), hm0 = `${p2(st.getHours())}:${p2(st.getMinutes())}`, T = (k: string, o?: Record<string, unknown>) => t('match:cover.st.' + k, o) as string
  const day = (d: Date) => { const w = d.toLocaleDateString(locale(), { weekday: 'short' }); return w[0].toUpperCase() + w.slice(1) + ', ' + d.toLocaleDateString(locale(), { day: 'numeric', month: 'long' }) }
  if (kase === 'between' || kase === 'nodata' || kase === 'offline') {
    const L = lead(m), won = L >= 0 ? m.a : m.b
    // между картами: m.map — следующая карта, прошлая — m.map − 1 (её победитель — ‼️ для показа по перевесу)
    if (kase === 'between') return <Side head={<MapChip>Map {m.map}</MapChip>} foot={[t('schedule:liveCard.break'), t('schedule:liveCard.mapWon', { map: 'Map ' + Math.max(1, (m.map ?? 2) - 1), team: short(won) })]} className="lcard-case">
      <EmptyState title={t('schedule:liveCard.between', { map: 'Map ' + m.map })} fill /></Side>
    return <Side head={<MapChip live>Map {m.map}</MapChip>} foot={[t('schedule:liveCard.live'), kase === 'nodata' ? clock(m.t) : '—']} className="lcard-case">
      <EmptyState title={kase === 'nodata' ? t('match:graph.noGold') : t('schedule:liveCard.offline')} fill /></Side>
  }
  const c = CASE[kase], head = <MapChip tone={c.tone} icon={<Icon name={c.icon} size={14} />}>{T('top.' + kase)}</MapChip>
  const s = subOf(m, kase)
  const body = kase === 'waiting' ? <b className="lcard-case__word">{T('soon')}</b>
    : <><Tiles text={kase === 'startDelay' ? '18:40' : kase === 'delayed' ? '16:00' : hm0} struck={kase === 'cancel'} /><small className="lcard-pre__tz">{kase === 'delayed' ? day(new Date(st.getTime() + 2 * 86400000)) : t('schedule:liveCard.tz')}</small></>
  const foot: [string, string] = kase === 'startDelay' ? [T('bot.was', { t: hm0 }), '+0:40'] : kase === 'waiting' ? [T('bot.late', { t: T('h.min', { n: 25 }) }), '']
    : kase === 'delayed' ? [T('bot.was', { t: day(st) }), ''] : kase === 'cancel' ? [T('bot.wo', { team: short(m.a) }), '']
    : [short(s!.i ? m.b : m.a), t('schedule:liveCard.sub', { in: s!.inn, out: nick(s!.i ? m.b : m.a, s!.k) })]
  return <Side head={head} foot={foot} className="lcard-pre lcard-case">{body}</Side>
}

/* ── строка команды ── */
function TeamRow({ m, i, hit, sideIcon, kase }: { m: LM; i: 0 | 1; hit: boolean; sideIcon?: boolean; kase?: CardCase }) {
  const id = i ? m.b : m.a, s = (DB() as any).teamStats(m.tour, id), on = (m.state === 'live' || m.state === 'done') && kase !== 'nodata' && kase !== 'offline' && kase !== 'between', L = lead(m), ld = i ? -L : L
  const lose = (m.state === 'done' && m.series[i] < m.series[1 - i]) || (kase === 'cancel' && i === 1), sub = subOf(m, kase)
  const cell = (k: number) => {
    if (m.state === 'soon') { const isSub = sub && sub.i === i && sub.k === k, nk = isSub ? sub.inn : nick(id, k)
      return <span key={k} className={'lcard-pl' + (isSub ? ' is-sub' : '')}>
      <Avatar kind="player" id={nk} size={28} radius={8} fallback="icon" alt="" />
      <EntityTag kind="player" id={nk} size="s" noPic label={nk} />
      <span className={'lcard-pl__ok' + (confirmed(i, k) ? ' is-ok' : '')} title={t(confirmed(i, k) ? 'schedule:liveCard.confirmedTip' : 'schedule:liveCard.waitingTip')}>{confirmed(i, k) ? <><Icon name="check" size={10} />{t('schedule:liveCard.inRoster')}</> : t('schedule:liveCard.waiting')}</span>
    </span> }
    const h = heroes(m, i)[k], dead = m.state === 'live' ? (m.dead?.[i][k] ?? 0) - m.t : 0
    return <span key={k} className="lcard-pl">
      <span className="lcard-pl__hero">{h ? <HeroIcon hero={h} size={28} dead={dead > 0} /> : <HeroIcon hero={null} size={28} />}{dead > 0 && <i className="lcard-pl__rs num">{dead}</i>}</span>
      {h ? <EntityTag kind="player" id={nick(id, k)} size="s" noPic label={nick(id, k)} /> : <span className="lcard-dim">—</span>}
      {h && m.state !== 'draft' ? (() => { const l = laneOf(m, i, k); return <span className="lcard-pl__lane num" style={{ color: laneColor(l.pct) }} title={t('match:marks.laneTip')}>{t(`match:marks.lane.${l.line}`)} {l.pct}%</span> })() : <span className="lcard-pl__gap" />}
    </span>
  }
  return <div className={'lcard-team' + (hit ? ' is-hit' : '') + (lose ? ' is-lose' : '')}>
    <span className="lcard-team__nm"><EntityTag kind="team" id={id} size="l" label={DB().team(id)?.name ?? id} muted={lose} />
      <span className="lcard-team__sd"><span className={'lcard-side-name is-' + (i ? 'b' : 'a')}>{sideIcon && <img className="lcard-side-ic" src={i ? direIcon : radiantIcon} alt="" />}{t(i ? 'schedule:liveCard.side.b' : 'schedule:liveCard.side.a')}</span>{s?.form && <Form size="sm" res={s.form.slice(0, 5).map((f: any) => (f.win ? 'w' : 'l'))} of={5} />}</span></span>
    <span className="lcard-num lcard-num--big num">{m.state === 'soon' ? '—' : m.series[i]}</span>
    <span className={'lcard-num num lcard-gold is-' + (i ? 'b' : 'a')}>{on && ld > 0 ? <Pulse v={'+' + k1(ld)} /> : <span className="lcard-dim">—</span>}</span>
    <span className="lcard-num num">{on ? <Pulse v={m.k[i]} /> : <span className="lcard-dim">—</span>}</span>
    <span className="lcard-team__pl">{[0, 1, 2, 3, 4].map(cell)}</span>
    <span className="lcard-num num">{on ? <Pulse v={m.tw[i]} /> : <span className="lcard-dim">—</span>}</span>
    <span className="lcard-num num">{on ? <Pulse v={m.rx?.[i] ?? 0} /> : <span className="lcard-dim">—</span>}</span>
  </div>
}

/** Загрузка — заглушки по форме карточки: шапка, две строки команд, лента; справа — метка, место, строка */
function LiveCardSkeleton() {
  const row = <div className="lcard-team lcard-sk__row"><span className="lcard-sk__nm"><Skeleton width={140} height={18} /><Skeleton width={90} height={10} /></span>{[0, 1, 2].map((k) => <Skeleton key={k} width={24} height={16} />)}<span className="lcard-team__pl">{[0, 1, 2, 3, 4].map((k) => <span key={k} className="lcard-pl"><Skeleton width={28} height={28} /><Skeleton width={44} height={10} /></span>)}</span>{[0, 1].map((k) => <Skeleton key={k} width={24} height={16} />)}</div>
  return <Loading className="lcard is-loading">
    <div className="lcard-main"><div className="lcard-head"><Skeleton width={220} height={14} /></div>{row}{row}<Skeleton width="60%" height={12} /></div>
    <div className="lcard-side"><div className="lcard-side__hd"><Skeleton width={72} height={24} /></div><div className="lcard-side__body"><Skeleton width="100%" height="100%" /></div><div className="lcard-side__ft"><Skeleton width={60} height={12} /><Skeleton width={40} height={12} /></div></div>
  </Loading>
}

/** Карточка матча в списке «Матчи» — v86. status: ready — карточка · loading — заглушки по форме · error — «Не удалось загрузить» и «Повторить» (атомы WidgetStatus) */
/** fixed (лаба состояний v3, дирижёр 08.12: «высота должна быть зафиксирована, во всех состояниях одинаковая»): одна высота карточки у всех состояний, загрузки и ошибки */
export function LiveCard({ m, now, sideIcon = true, status = 'ready', onRetry, kase, fixed, right }: { m: LM; now: number; sideIcon?: boolean; status?: 'ready' | 'loading' | 'error'; onRetry?: () => void; kase?: CardCase; fixed?: boolean; right?: ReactNode }) {
  const body = status === 'loading' ? <LiveCardSkeleton /> : status === 'error' ? <div className="lcard is-error"><StatusError fill onRetry={onRetry} /></div> : <LiveCardReady m={m} now={now} sideIcon={sideIcon} kase={kase} right={right} />
  return fixed ? <div className="lcard-fix">{body}</div> : body
}
function LiveCardReady({ m, now, sideIcon, kase, right: over }: { m: LM; now: number; sideIcon?: boolean; kase?: CardCase; right?: ReactNode }) {
  const fresh = useFresh(m), tour = tourOf(m.tour), tl = img(tour.logo)
  const right = over ? over : kase ? <CaseSide m={m} kase={kase} /> : m.state === 'soon' ? <PreSide m={m} now={now} /> : m.state === 'draft' ? <DraftSide m={m} /> : <LiveSide m={m} />
  return <article className={'lcard' + (m.state === 'live' || m.state === 'draft' ? ' is-live' : '') + (kase === 'cancel' ? ' is-cancel' : '')} tabIndex={0}>
    <div className="lcard-main">
      <div className="lcard-head">
        <span className="lcard-head__tour"><EntityTag kind="tour" id={m.tour} size="s" label={tour.short || tour.name} pic={tl ? <img className="etag__logo" src={tl} alt="" /> : undefined} /><span className="lcard-head__bo">Bo{m.bo}</span><span className="lcard-head__stg">{tdb(m.stage)}</span></span>
        {['maps', 'gold', 'kills', m.state === 'soon' ? 'roster' : 'draft', 'towers', 'barracks'].map((x) => <span key={x} className="lcard-head__lb">{t('schedule:liveCard.col.' + x)}</span>)}
      </div>
      <TeamRow m={m} i={0} hit={!!fresh && fresh.side === 0} sideIcon={sideIcon} kase={kase} />
      <TeamRow m={m} i={1} hit={!!fresh && fresh.side === 1} sideIcon={sideIcon} kase={kase} />
      <div className="lcard-foot"><Facts m={m} loop /></div>
    </div>
    {right}
  </article>
}
