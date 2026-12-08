/** v83 — чистая сборка карточки живого матча (дирижёр 08.12: «собрать идеальную версию из компонентов, чтобы перенести»).
 *  Вид = v82, но без флагов прошлых версий: один компонент LiveCard и его части. Всё из атомов ДС (ui/src/atoms) и токенов;
 *  своё — только то, чего в ДС нет (метка карты, плитки времени, ячейка драфта, лента фактов, мини-график) — список в заметке v83.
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
import { LaneTag } from '@/atoms/LaneTag'
import { Form } from '@/atoms/Form'
import { Icon } from '@/atoms/Icon'
import { Segment } from '@/atoms/Segment'
import { tourOf } from '@/engine/schedule/data'
import { type LM, clock, k1, lead, short, HEROES, nick, CM, draftTurn } from './sim'
import { useFresh, Facts } from './parts'
import { MiniMG } from './cardmc'
import './card83.css'
import radiantIcon from './img/radiant.jpg'   // от Никиты 08.12: синяя — Radiant
import direIcon from './img/dire.jpg'         // рыжая — Dire

const p2 = (n: number) => String(n).padStart(2, '0')
const pl = (n: number, one: string, few: string, many: string) => { const t = n % 100, u = n % 10; return t > 10 && t < 20 ? many : u === 1 ? one : u > 1 && u < 5 ? few : many }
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
const LANE = ['easy', 'mid', 'hard', 'hard', 'easy'] as const
const laneOf = (m: LM, i: 0 | 1, k: number) => { const pct = 30 + ((hash(m.id, 7, 33) + i * 13 + k * 29) % 36); return { line: LANE[k], pct, up: pct >= 50 } }
/** игрок подтверждён на матч (до матча); для показа — 4-й слот второй команды не подтверждён */
const confirmed = (i: 0 | 1, k: number) => !(i === 1 && k === 3)

/* ── мелкие части ── */
/** вспышка при смене значения (Kills, Gold, Towers, Barracks) */
function Pulse({ v }: { v: ReactNode }) {
  const [n, setN] = useState(0), prev = useRef(v)
  useEffect(() => { if (prev.current !== v) { prev.current = v; setN((x) => x + 1) } }, [v])
  return <span className="lc-pulse">{n > 0 && <i key={n} className="lc-pulse__ring" />}<b key={'b' + n} className={n ? 'lc-pulse__bump' : undefined}>{v}</b></span>
}
/** метка карты — как вкладка идущей карты на странице матча (Header v4): точка, «Map N»; до матча — значок и дата */
function MapChip({ live, icon, children }: { live?: boolean; icon?: ReactNode; children: ReactNode }) {
  return <span className={'lc-chip' + (live ? ' is-live' : '')}>{live && <i className="lc-chip__dot" />}{icon}{children}</span>
}
/** плитки времени «18:00» */
function Tiles({ text }: { text: string }) {
  return <span className="lc-tiles num">{text.split('').map((c, i) => c === ':' ? <i key={i}>:</i> : <span key={i}>{c}</span>)}</span>
}
/** правая часть: метка сверху, содержимое, строка снизу — одно устройство у всех состояний */
function Side({ head, foot, children, className }: { head: ReactNode; foot: [ReactNode, ReactNode]; children: ReactNode; className?: string }) {
  return <div className={'lc-side' + (className ? ' ' + className : '')}>
    <div className="lc-side__hd">{head}</div>
    <div className="lc-side__body">{children}</div>
    <div className="lc-side__ft"><span>{foot[0]}</span><b className="num">{foot[1]}</b></div>
  </div>
}

/* ── правая часть по состояниям ── */
function PreSide({ m, now }: { m: LM; now: number }) {
  const ms = Math.max(0, m.start! - now), st = new Date(m.start!), wd = st.toLocaleDateString('ru', { weekday: 'short' })
  const date = wd[0].toUpperCase() + wd.slice(1) + ', ' + st.toLocaleDateString('ru', { day: 'numeric', month: 'long' })
  const dd = Math.floor(ms / 86400000), left = (dd ? `${dd} ${pl(dd, 'день', 'дня', 'дней')} ` : '') + `${p2(Math.floor(ms / 3600000) % 24)}:${p2(Math.floor(ms / 60000) % 60)}:${p2(Math.floor(ms / 1000) % 60)}`
  return <Side head={<MapChip icon={<Icon name="calendar" size={14} />}>{date}</MapChip>} foot={['До матча', left]} className="lc-pre">
    <Tiles text={`${p2(st.getHours())}:${p2(st.getMinutes())}`} /><small className="lc-pre__tz">МСК</small>
  </Side>
}
/** драфт: ряды команд на высотах их строк слева, «чей ход» — на линии разделителя (черта продолжает разделитель таблицы) */
function DraftSide({ m }: { m: LM }) {
  const d = m.draft!, [side, ban] = draftTurn(d), cur = Math.min(d.step, 23)
  const num: [number[], number[]][] = [[[], []], [[], []]]
  CM.forEach(([s, b], i) => num[s][b ? 1 : 0].push(i + 1))
  const slot = (s: 0 | 1, b: boolean, k: number) => { const hero = (b ? d.bans : d.picks)[s][k] ?? null, n = num[s][b ? 1 : 0][k], now = n === cur + 1
    return <span key={(b ? 'b' : 'p') + k} className={'lc-slot' + (b ? ' is-ban' : '') + (now ? ' is-now' : '')}>{!now && <b className="lc-slot__n num">{n}</b>}
      {hero ? <HeroIcon hero={hero} ban={b} /> : now ? <i className="num">{b ? Math.max(0, d.left) : '0:' + p2(Math.max(0, d.left))}</i> : null}</span> }
  const row = (s: 0 | 1) => <span className="lc-draft__row"><span className="lc-draft__pk">{[0, 1, 2, 3, 4].map((k) => slot(s, false, k))}</span><span className="lc-draft__bn">{[0, 1, 2, 3, 4, 5, 6].map((k) => slot(s, true, k))}</span></span>
  const ref = useRef<HTMLDivElement>(null), [y, setY] = useState<[number, number, number] | null>(null)
  useLayoutEffect(() => { const el = ref.current, card = el?.closest('.lc'); if (!el || !card) return
    const f = () => { const r = card.querySelectorAll('.lc-team'), p = el.getBoundingClientRect(); if (r.length < 2) return
      const a = r[0].getBoundingClientRect(), b = r[1].getBoundingClientRect(); setY([a.top + a.height / 2 - p.top, (a.bottom + b.top) / 2 - p.top, b.top + b.height / 2 - p.top]) }
    const ro = new ResizeObserver(f); ro.observe(card); f(); return () => ro.disconnect() }, [])
  return <Side head={<MapChip live>Map {m.map}</MapChip>} foot={['Драфт', '0:' + p2(Math.max(0, d.left))]} className="lc-draft">
    <div ref={ref} className="lc-draft__area">{y && <>
      <div className="lc-draft__at" style={{ top: y[0] }}>{row(0)}</div>
      <div className="lc-draft__at lc-draft__turn" style={{ top: y[1] }}><span className="lc-draft__st"><EntityTag kind="team" id={side ? m.b : m.a} size="s" label={short(side ? m.b : m.a)} /><span>{ban ? 'Бан' : 'Пик'} · Ход {cur + 1} из 24</span></span></div>
      <div className="lc-draft__at" style={{ top: y[2] }}>{row(1)}</div></>}</div>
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
  return <div ref={ref} className="lc-board">{W > 0 && <div className="lc-board__grid" style={{ gridTemplateColumns: `repeat(${cols}, ${sz}px)` }}>{all.map((h) => {
    const s = pk[0].has(h) ? ' is-a' : pk[1].has(h) ? ' is-b' : bn.has(h) ? ' is-ban' : ''
    return <span key={h} className={'lc-board__h' + s}><HeroIcon hero={h} size={sz} ban={s === ' is-ban'} /></span> })}</div>}</div>
}
/** график перевеса на всю высоту места: высота берётся у места, оси — по золоту и минутам; время и перевес — не на графике */
function GraphFill({ m }: { m: LM }) {
  const ref = useRef<HTMLDivElement>(null), [h, setH] = useState(0)
  useLayoutEffect(() => { const el = ref.current; if (!el) return; const ro = new ResizeObserver(() => setH(Math.floor(el.clientHeight))); ro.observe(el); setH(Math.floor(el.clientHeight)); return () => ro.disconnect() }, [])
  return <div ref={ref} className="lc-graph">{h > 40 && <MiniMG m={m} h={h} clean split axes noVal noNow />}</div>
}
function LiveSide({ m }: { m: LM }) {
  const [view, setView] = useState<'g' | 'h'>('g')
  return <Side className="lc-live" foot={[m.state === 'live' ? 'Live' : 'Итог', clock(m.t)]}
    head={<><MapChip live={m.state === 'live'}>Map {m.map}</MapChip>
      <Segment size="xs" value={view} onChange={setView} aria-label="Вид" options={[{ value: 'g', label: <Icon name="trending" size={14} />, title: 'График' }, { value: 'h', label: <Icon name="grid" size={14} />, title: 'Герои' }]} /></>}>
    {view === 'g' ? <GraphFill m={m} /> : <HeroBoard m={m} />}
  </Side>
}

/* ── строка команды ── */
function TeamRow({ m, i, hit, sideIcon }: { m: LM; i: 0 | 1; hit: boolean; sideIcon?: boolean }) {
  const id = i ? m.b : m.a, s = (DB() as any).teamStats(m.tour, id), on = m.state === 'live' || m.state === 'done', L = lead(m), ld = i ? -L : L
  const lose = m.state === 'done' && m.series[i] < m.series[1 - i]
  const cell = (k: number) => {
    if (m.state === 'soon') return <span key={k} className="lc-pl">
      <Avatar kind="player" id={nick(id, k)} size={28} radius={8} fallback="icon" alt="" />
      <EntityTag kind="player" id={nick(id, k)} size="s" noPic label={nick(id, k)} />
      <span className={'lc-pl__ok' + (confirmed(i, k) ? ' is-ok' : '')} title={confirmed(i, k) ? 'Подтверждён на матч' : 'Участие ещё не подтверждено'}>{confirmed(i, k) ? <><Icon name="check" size={10} />В составе</> : 'Ждём'}</span>
    </span>
    const h = heroes(m, i)[k], dead = m.state === 'live' ? (m.dead?.[i][k] ?? 0) - m.t : 0
    return <span key={k} className="lc-pl">
      <span className="lc-pl__hero">{h ? <HeroIcon hero={h} size={28} dead={dead > 0} /> : <HeroIcon hero={null} size={28} />}{dead > 0 && <i className="lc-pl__rs num">{dead}</i>}</span>
      {h ? <EntityTag kind="player" id={nick(id, k)} size="s" noPic label={nick(id, k)} /> : <span className="lc-dim">—</span>}
      {h && m.state !== 'draft' ? <LaneTag lane={laneOf(m, i, k)} /> : <span className="lc-pl__gap" />}
    </span>
  }
  return <div className={'lc-team' + (hit ? ' is-hit' : '') + (lose ? ' is-lose' : '')}>
    <span className="lc-team__nm"><EntityTag kind="team" id={id} size="l" label={DB().team(id)?.name ?? id} muted={lose} />
      <span className="lc-team__sd"><span className={'lc-side-name is-' + (i ? 'b' : 'a')}>{sideIcon && <img className="lc-side-ic" src={i ? direIcon : radiantIcon} alt="" />}{i ? 'Dire' : 'Radiant'}</span>{s?.form && <Form size="sm" res={s.form.slice(0, 5).map((f: any) => (f.win ? 'w' : 'l'))} of={5} />}</span></span>
    <span className="lc-num lc-num--big num">{m.state === 'soon' ? '—' : m.series[i]}</span>
    <span className={'lc-num num lc-gold is-' + (i ? 'b' : 'a')}>{on && ld > 0 ? <Pulse v={'+' + k1(ld)} /> : <span className="lc-dim">—</span>}</span>
    <span className="lc-num num">{on ? <Pulse v={m.k[i]} /> : <span className="lc-dim">—</span>}</span>
    <span className="lc-team__pl">{[0, 1, 2, 3, 4].map(cell)}</span>
    <span className="lc-num num">{on ? <Pulse v={m.tw[i]} /> : <span className="lc-dim">—</span>}</span>
    <span className="lc-num num">{on ? <Pulse v={m.rx?.[i] ?? 0} /> : <span className="lc-dim">—</span>}</span>
  </div>
}

/** Карточка матча в списке «Матчи» — v83 */
export function LiveCard({ m, now, sideIcon }: { m: LM; now: number; sideIcon?: boolean }) {
  const fresh = useFresh(m), t = tourOf(m.tour), tl = img(t.logo)
  const right = m.state === 'soon' ? <PreSide m={m} now={now} /> : m.state === 'draft' ? <DraftSide m={m} /> : <LiveSide m={m} />
  return <article className={'lc' + (m.state === 'live' || m.state === 'draft' ? ' is-live' : '')} tabIndex={0}>
    <div className="lc-main">
      <div className="lc-head">
        <span className="lc-head__tour"><EntityTag kind="tour" id={m.tour} size="s" label={t.short || t.name} pic={tl ? <img className="etag__logo" src={tl} alt="" /> : undefined} /><span className="lc-head__bo">Bo{m.bo}</span><span className="lc-head__stg">{m.stage}</span></span>
        {['Карты', 'Gold', 'Kills', m.state === 'soon' ? 'Состав' : 'Драфт', 'Towers', 'Barracks'].map((x) => <span key={x} className="lc-head__lb">{x}</span>)}
      </div>
      <TeamRow m={m} i={0} hit={!!fresh && fresh.side === 0} sideIcon={sideIcon} />
      <TeamRow m={m} i={1} hit={!!fresh && fresh.side === 1} sideIcon={sideIcon} />
      <div className="lc-foot"><Facts m={m} loop /></div>
    </div>
    {right}
  </article>
}
