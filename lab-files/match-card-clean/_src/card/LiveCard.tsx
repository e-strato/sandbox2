/** ЛАБА «(B) Карточка — чистовой вид» v2 (созвон 09.12, задачи 237–241 + правки дирижёра 09.12): копия LiveCard v1 с правками; v3 — K/D/A под игроком, значки в шапке, форма всегда 5 точек; v4 — команда крупнее, позиции над героями, золото — подсветка всей ячейки, монета; v5 — значки позиций RoleIcon, в драфте у игроков аватары (герой ещё не назначен), драфт крупнее. Было: */
/** Карточка матча в списке «Матчи» (главная движка). Перенесено из лабы «(A) Главная — живые карточки» v87 и «(A) Карточка матча — состояния» v3 (дирижёр 08.12).
 *  Слева чёрная часть — шапка (турнир · Bo · стадия + названия колонок), две строки команд, бегущая строка фактов;
 *  справа — по состоянию: до матча (дата, время старта, «До матча»), драфт (ряды на высотах строк команд, «чей ход» на разделителе),
 *  идёт / завершён (график или все герои, «Live / Итог · время»), особые случаи (как обложка страницы матча). Справа у всех одно устройство: метка сверху, низ строкой.
 *  Одна высота у всех состояний, загрузки и ошибки — 242. ‼️ Данные — пример (liveData.ts). */
import type { ReactNode } from 'react'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { DB, img } from '@/data/db'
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
import { tourOf } from '@/engine/schedule/data'
import { type LiveMatch, type LiveCase, clock, k1, lead, short, CM, draftTurn, heroesOf, bansOf, nickOf, confirmedOf, subOf, useFresh, mapsOfSeries } from '@/engine/schedule/liveData'
import { MiniGraphVx } from './MiniGraphVx'
import { HeroBoard } from '@/engine/schedule/LiveCard/HeroBoard'
import { DraftSlot } from '@/engine/schedule/LiveCard/DraftSlot'
import { Foot } from './Foot'
import { Flash, useFlash } from '@/atoms/Flash'
/** v30: вспышки башен и убийств цветом стороны — ?sf=1 */
const SF = new URLSearchParams(location.search).get('sf') === '1'
/** v33–v35 (дирижёр 09.12: «наведение странное — двойная рамка»): ?hov=1 — обводка по краю чёрного блока · 2 — серая рамка светлее · 3 — чёрный блок чуть светлее */
const HOV = new URLSearchParams(location.search).get('hov') ?? ''
import './LiveCard.css'

const p2 = (n: number) => String(n).padStart(2, '0')
/** K/D/A игрока — ‼️ ЛАБА: в живых данных примера его нет, делим убийства команды по игрокам (доли постоянные, растут вместе со счётом) */
const W = [0.3, 0.24, 0.2, 0.15, 0.11]
const kdaOf = (m: LiveMatch, i: 0 | 1, k: number) => { const own = (m as { kda?: { k: number; d: number; a: number }[][] }).kda?.[i]?.[k]; if (own) return own
  const sh = (o: number) => W[(k + o + m.id.length) % 5]
  return { k: Math.round(m.k[i] * sh(0)), d: Math.round(m.k[1 - i] * sh(2)), a: Math.round(m.k[i] * 0.6 * sh(4) * 2) } }
/** значок колонки в шапке — как в таблицах турнира (дирижёр 09.12) */
const COL: Record<string, IconName> = { kills: 'skull' }
/* ── мелкие части ── */
/** вспышка при смене значения (Kills, Gold, Towers, Barracks) */
function Pulse({ v }: { v: ReactNode }) {
  const [n, setN] = useState(0), prev = useRef(v)
  useEffect(() => { if (prev.current !== v) { prev.current = v; setN((x) => x + 1) } }, [v])
  return <span className="live-card-pulse">{n > 0 && <i key={n} className="live-card-pulse__ring" />}<b key={'b' + n} className={n ? 'live-card-pulse__bump' : undefined}>{v}</b></span>
}
/** золото (созвон 09.12, 237): изменение — вспышка ячейки целиком, без пульсации; цифры жёлтым.
 *  v28 (дирижёр 09.12): вспышка — атомом Flash (как на странице матча, MapTeams v3), прямоугольником во всю ячейку, без скругления */
function GoldCell({ v }: { v: string }) {
  const n = useFlash(v, true, false)
  return <span className="live-card-num num live-card-gold">{n > 0 && <Flash key={n} tone="gold" />}{v}</span>
}
/** правая часть: метка сверху, содержимое, строка снизу — одно устройство у всех состояний */
function Side({ head, foot, children, className }: { head?: ReactNode; foot?: [ReactNode, ReactNode]; children: ReactNode; className?: string }) {
  return <div className={'live-card-side' + (className ? ' ' + className : '')}>
    {head != null && <div className="live-card-side__hd">{head}</div>}
    <div className="live-card-side__body">{children}</div>
    {foot && <div className="live-card-side__ft"><span>{foot[0]}</span><b className="num">{foot[1]}</b></div>}
  </div>
}

/* ── v18–v21 · нижняя строка — лента событий плашками, 4 подачи (?foot=1…4) — Foot.tsx ── */

/* ── правая часть по состояниям ── */
function PreSide({ m, now }: { m: LiveMatch; now: number }) {
  const ms = Math.max(0, m.start! - now), st = new Date(m.start!), wd = st.toLocaleDateString(locale(), { weekday: 'short' })
  const date = wd[0].toUpperCase() + wd.slice(1) + ', ' + st.toLocaleDateString(locale(), { day: 'numeric', month: 'long' })
  const dd = Math.floor(ms / 86400000), left = (dd ? t('schedule:liveCard.days', { count: dd }) + ' ' : '') + `${p2(Math.floor(ms / 3600000) % 24)}:${p2(Math.floor(ms / 60000) % 60)}:${p2(Math.floor(ms / 1000) % 60)}`
  return <Side head={<MapChip icon={<Icon name="calendar" size={14} />}>{date}</MapChip>} foot={[t('schedule:liveCard.untilStart'), left]} className="live-card-pre">
    <TimeTiles text={`${p2(st.getHours())}:${p2(st.getMinutes())}`} /><small className="live-card-pre__tz" title={t('schedule:liveCard.tzTip')}>{t('schedule:liveCard.tz')}</small>
  </Side>
}
/** драфт (v7, дирижёр 09.12): поля 16 со всех сторон, всё прижато влево; пики — на всю ширину, баны мельче;
 *  сверху вниз: баны A · пики A · линия хода · пики B · баны B — отступы одинаковые, у линии хода — больше */
function DraftSide({ m }: { m: LiveMatch }) {
  const d = m.draft!, [side, ban] = draftTurn(d), cur = Math.min(d.step, 23)
  const num: [number[], number[]][] = [[[], []], [[], []]]
  CM.forEach(([s, b], i) => num[s][b ? 1 : 0].push(i + 1))
  // v9 (дирижёр 09.12): пики — иконками героев 44, ряд на всю ширину
  const pick = (s: 0 | 1, k: number) => { const n = num[s][0][k], h = d.picks[s][k] ?? null
    return <DraftSlot key={'p' + k} hero={h} n={h ? undefined : n} now={n === cur + 1} left={d.left} size={44} /> }
  const bans = (s: 0 | 1) => <span className="live-card-draft__bn">{[0, 1, 2, 3, 4, 5, 6].map((k) => { const n = num[s][1][k]
    return <DraftSlot key={'b' + k} hero={d.bans[s][k] ?? null} ban now={n === cur + 1} left={d.left} size={20} /> })}</span>
  const picks = (s: 0 | 1) => <span className="live-card-draft__pk">{[0, 1, 2, 3, 4].map((k) => pick(s, k))}</span>
  // v11 (дирижёр 09.12): всё — от линий таблицы слева: баны A — на высоте шапки, пики A — строки первой команды,
  // линия хода — на разделителе команд, пики B — строки второй, баны B — бегущей строки
  const ref = useRef<HTMLDivElement>(null), [y, setY] = useState<number[] | null>(null)
  useLayoutEffect(() => { const el = ref.current, card = el?.closest('.live-card'); if (!el || !card) return
    const f = () => { const r = card.querySelectorAll('.live-card-team'), hd = card.querySelector('.live-card-head'), ft = card.querySelector('.live-card-foot'); if (r.length < 2 || !hd || !ft) return
      const p = el.getBoundingClientRect().top, c = (e: Element) => { const b = e.getBoundingClientRect(); return b.top + b.height / 2 - p }
      const a = r[0].getBoundingClientRect(), b = r[1].getBoundingClientRect()
      setY([c(hd), c(r[0]), (a.bottom + b.top) / 2 - p, c(r[1]), c(ft)]) }
    const ro = new ResizeObserver(f); ro.observe(card); f(); return () => ro.disconnect() }, [])
  const at = (i: number, node: ReactNode) => <div className="live-card-draft__at" style={{ top: y![i] }}>{node}</div>
  return <Side className="live-card-draft">
    <div ref={ref} className="live-card-draft__area">{y && <>
      {at(0, bans(0))}{at(1, picks(0))}
      {at(2, <div className="live-card-draft__turn"><span className="live-card-draft__st"><EntityTag kind="team" id={side ? m.b : m.a} size="s" label={short(side ? m.b : m.a)} /><span>{t('schedule:liveCard.turn', { kind: t(ban ? 'schedule:liveCard.ban' : 'schedule:liveCard.pick'), n: cur + 1, all: 24 })}</span><b className="live-card-draft__left num">{'0:' + p2(Math.max(0, d.left))}</b></span></div>)}
      {at(3, picks(1))}{at(4, bans(1))}</>}
    </div>
  </Side>
}
/** завершён (лаба «(A) Карточка матча — итоги» v3, дирижёр 08.12): по центру — лого и название победителя, «Победа · 2:1», метки карт с лого взявшего; внизу — «Итог» и общее время серии */
function DoneSide({ m }: { m: LiveMatch }) {
  const L = mapsOfSeries(m), W = m.series[0] > m.series[1] ? m.a : m.b, total = L.reduce((s, x) => s + x.dur, 0)
  return <Side head={<MapChip icon={<Icon name="flag" size={14} />}>{t('match:cover.st.top.post')}</MapChip>} foot={[t('schedule:liveCard.done'), total ? clock(total) : '']} className="live-card-done">
    <div className="live-card-done__c"><TeamLogo team={W} size={40} /><b className="live-card-done__t">{DB().team(W)?.name ?? W}</b>
      <span className="live-card-done__s">{t('match:cover.st.n.winner')} · <b className="num">{Math.max(...m.series)}:{Math.min(...m.series)}</b></span>
      {L.length > 0 && <span className="live-card-done__maps">{L.map((x, i) => <span key={i} className={'live-card-done__m' + (x.win === W ? ' is-w' : '')} title={(DB().team(x.win)?.name ?? x.win) + ' · ' + clock(x.dur)}>Map {i + 1}<TeamLogo team={x.win} size={14} /></span>)}</span>}</div>
  </Side>
}
function LiveSide({ m }: { m: LiveMatch }) {
  const [view, setView] = useState<'g' | 'h'>('g')
  return <Side className="live-card-live" foot={[t(m.state === 'live' ? 'schedule:liveCard.live' : 'schedule:liveCard.done'), m.known === false ? '' : clock(m.t)]}
    head={<><MapChip live={m.state === 'live'}>Map {m.map}</MapChip>
      {m.known !== false && <Segment size="xs" value={view} onChange={setView} aria-label={t('schedule:liveCard.view')} options={[{ value: 'g', label: <Icon name="trending" size={14} />, title: t('schedule:liveCard.graph') }, { value: 'h', label: <Icon name="grid" size={14} />, title: t('schedule:liveCard.heroes') }]} />}</>}>
    {m.known === false ? <EmptyState title={t('common:noData')} fill /> : view === 'g' ? <MiniGraphVx m={m} /> : <HeroBoard picks={[heroesOf(m, 0), heroesOf(m, 1)]} bans={bansOf(m).flat()} />}
  </Side>
}

/* ── особые состояния — как обложка страницы матча (MatchCover v3): те же тексты match:cover.st.*, значки и тон ── */
const CASE: Record<'startDelay' | 'waiting' | 'delayed' | 'cancel' | 'subMatch' | 'subTour', { icon: IconName; tone: 'warn' | 'bad' | 'on' }> = {
  startDelay: { icon: 'hourglass', tone: 'warn' }, waiting: { icon: 'hourglass', tone: 'warn' }, delayed: { icon: 'event-repeat', tone: 'warn' },
  cancel: { icon: 'cancel', tone: 'bad' }, subMatch: { icon: 'swap', tone: 'warn' }, subTour: { icon: 'person-add', tone: 'on' } }
function CaseSide({ m, kase }: { m: LiveMatch; kase: LiveCase }) {
  const st = new Date(m.start ?? Date.now()), hm0 = `${p2(st.getHours())}:${p2(st.getMinutes())}`, T = (k: string, o?: Record<string, unknown>) => t('match:cover.st.' + k, o) as string
  const day = (d: Date) => { const w = d.toLocaleDateString(locale(), { weekday: 'short' }); return w[0].toUpperCase() + w.slice(1) + ', ' + d.toLocaleDateString(locale(), { day: 'numeric', month: 'long' }) }
  if (kase === 'between' || kase === 'nodata' || kase === 'offline') {
    const L = lead(m), won = L >= 0 ? m.a : m.b
    // между картами: m.map — следующая карта, прошлая — m.map − 1 (её победитель — ‼️ для показа по перевесу)
    if (kase === 'between') return <Side head={<MapChip>Map {m.map}</MapChip>} foot={[t('schedule:liveCard.break'), t('schedule:liveCard.mapWon', { map: 'Map ' + Math.max(1, (m.map ?? 2) - 1), team: short(won) })]} className="live-card-case">
      <EmptyState title={t('schedule:liveCard.between', { map: 'Map ' + m.map })} fill /></Side>
    return <Side head={<MapChip live>Map {m.map}</MapChip>} foot={[t('schedule:liveCard.live'), kase === 'nodata' ? clock(m.t) : '—']} className="live-card-case">
      <EmptyState title={kase === 'nodata' ? t('match:graph.noGold') : t('schedule:liveCard.offline')} fill /></Side>
  }
  const c = CASE[kase], head = <MapChip tone={c.tone} icon={<Icon name={c.icon} size={14} />}>{T('top.' + kase)}</MapChip>
  const s = subOf(kase)
  const body = kase === 'waiting' ? <b className="live-card-case__word">{T('soon')}</b>
    : <><TimeTiles text={kase === 'startDelay' ? '18:40' : kase === 'delayed' ? '16:00' : hm0} struck={kase === 'cancel'} /><small className="live-card-pre__tz">{kase === 'delayed' ? day(new Date(st.getTime() + 2 * 86400000)) : t('schedule:liveCard.tz')}</small></>
  const foot: [string, string] = kase === 'startDelay' ? [T('bot.was', { t: hm0 }), '+0:40'] : kase === 'waiting' ? [T('bot.late', { t: T('h.min', { n: 25 }) }), '']
    : kase === 'delayed' ? [T('bot.was', { t: day(st) }), ''] : kase === 'cancel' ? [T('bot.wo', { team: short(m.a) }), '']
    : [short(s!.i ? m.b : m.a), t('schedule:liveCard.sub', { in: s!.inn, out: nickOf(m, s!.i, s!.k) })]
  return <Side head={head} foot={foot} className="live-card-pre live-card-case">{body}</Side>
}

/* ── строка команды ── */
function TeamRow({ m, i, hit, kase }: { m: LiveMatch; i: 0 | 1; hit: boolean; kase?: LiveCase }) {
  // v30 (дирижёр 09.12, «попробовать»): башни / бараки и убийства — вспышкой атома Flash цветом стороны, взявшей объект или убившей (Radiant / Dire)
  const fTw = useFlash((m.tw[i] ?? 0) * 10 + (m.rx?.[i] ?? 0), m.state === 'live'), fK = useFlash(m.k[i], m.state === 'live')
  const id = i ? m.b : m.a, s = (DB() as any).teamStats(m.tour, id), on = (m.state === 'live' || m.state === 'done') && m.known !== false && kase !== 'nodata' && kase !== 'offline' && kase !== 'between', L = lead(m), ld = i ? -L : L
  const lose = (m.state === 'done' && m.series[i] < m.series[1 - i]) || (kase === 'cancel' && i === 1), sub = subOf(kase)
  const cell = (k: number) => {
    if (m.state === 'soon') { const isSub = sub && sub.i === i && sub.k === k, nk = isSub ? sub.inn : nickOf(m, i, k)
      return <span key={k} className={'live-card-pl' + (isSub ? ' is-sub' : '')}>
      <Avatar kind="player" id={nk} size={28} radius={8} fallback="icon" alt="" />
      <EntityTag kind="player" id={nk} size="s" noPic label={nk} />
      <span className={'live-card-pl__ok' + (confirmedOf(i, k) ? ' is-ok' : '')} title={t(confirmedOf(i, k) ? 'schedule:liveCard.confirmedTip' : 'schedule:liveCard.waitingTip')}>{confirmedOf(i, k) ? <><Icon name="check" size={10} />{t('schedule:liveCard.inRoster')}</> : t('schedule:liveCard.waiting')}</span>
    </span> }
    if (m.state === 'draft') { const nk = nickOf(m, i, k), ok = confirmedOf(i, k)
      // v5 (дирижёр 09.12): в драфте герой игроку ещё не назначен — круглый аватар игрока; героев раздаём на старте карты
      return <span key={k} className="live-card-pl">
        <Avatar kind="player" id={nk} size={28} radius={14} fallback="icon" alt="" />
        <EntityTag kind="player" id={nk} size="s" label={nk} pic={<i className={'live-card-pl__dot' + (ok ? ' is-ok' : '')} title={t(ok ? 'schedule:liveCard.confirmedTip' : 'schedule:liveCard.waitingTip')} />} />
        <span className="live-card-pl__gap" />
      </span> }
    const h = heroesOf(m, i)[k], dead = m.state === 'live' ? (m.dead?.[i][k] ?? 0) - m.t : 0, ok = confirmedOf(i, k)
    // созвон 09.12: убитый — череп поверх и таймер возрождения, как на странице матча (240); вместо линии и % — точка «подтверждён на серию» (239)
    return <span key={k} className="live-card-pl">
      <span className={'live-card-pl__hero' + (dead > 0 ? ' is-dead' : '')} title={dead > 0 ? t('match:marks.respawnTip', { s: dead }) : undefined}>{h ? <HeroIcon hero={h} size={28} dead={dead > 0} pos={dead > 0 ? dead : undefined} posNum posTone="bad" /> : <HeroIcon hero={null} size={28} />}{dead > 0 && <Icon name="skull" size={14} className="live-card-pl__skull" />}</span>
      {h ? <EntityTag kind="player" id={nickOf(m, i, k)} size="s" label={nickOf(m, i, k)} pic={<i className={'live-card-pl__dot' + (ok ? ' is-ok' : '')} title={t(ok ? 'schedule:liveCard.confirmedTip' : 'schedule:liveCard.waitingTip')} />} /> : <span className="live-card-dim">—</span>}
      {h && m.state !== 'draft' ? <Kda mono {...kdaOf(m, i, k)} /> : <span className="live-card-pl__gap" />}
    </span>
  }
  return <div className={'live-card-team' + (hit ? ' is-hit' : '') + (lose ? ' is-lose' : '')}>
    <span className="live-card-team__lead"><span className={'live-card-score num' + (m.state === 'soon' ? ' is-none' : '')} title={t('schedule:liveCard.col.maps')}>{m.state === 'soon' ? '—' : m.series[i]}</span>
    <span className="live-card-team__nm"><EntityTag kind="team" id={id} size="l" label={DB().team(id)?.name ?? id} muted={lose} />
      <span className="live-card-team__sd"><span className={'live-card-side-name is-' + (i ? 'b' : 'a')}>{t(i ? 'schedule:liveCard.side.b' : 'schedule:liveCard.side.a')}</span><Form size="sm" res={(s?.form ?? []).slice(0, 5).map((f: any) => (f.win ? 'w' : 'l'))} of={5} /></span></span></span>
    {SF ? <span className={"live-card-num live-card-tb num lc-sf is-" + (i ? 'b' : 'a')}>{on && fTw > 0 && <Flash key={fTw} tone="up" />}{on ? <>{m.tw[i]}<i>/</i>{m.rx?.[i] ?? 0}</> : <span className="live-card-dim">—</span>}</span>
  : <span className="live-card-num live-card-tb num">{on ? <><Pulse v={m.tw[i]} /><i>/</i><Pulse v={m.rx?.[i] ?? 0} /></> : <span className="live-card-dim">—</span>}</span>}
    {on && ld > 0 ? <GoldCell v={'+' + k1(ld)} /> : <span className="live-card-num num live-card-gold"><span className="live-card-dim">—</span></span>}
    {SF ? <span className={"live-card-num num lc-sf is-" + (i ? 'b' : 'a')}>{on && fK > 0 && <Flash key={fK} tone="up" />}{on ? m.k[i] : <span className="live-card-dim">—</span>}</span>
  : <span className="live-card-num num">{on ? <Pulse v={m.k[i]} /> : <span className="live-card-dim">—</span>}</span>}
    <span className="live-card-team__pl">{[0, 1, 2, 3, 4].map(cell)}</span>
  </div>
}

/** Загрузка — заглушки по форме карточки: шапка, две строки команд, лента; справа — метка, место, строка */
function LiveCardSkeleton() {
  const row = <div className="live-card-team live-card-sk__row"><span className="live-card-sk__nm"><Skeleton width={140} height={18} /><Skeleton width={90} height={10} /></span>{[0, 1, 2].map((k) => <Skeleton key={k} width={24} height={16} />)}<span className="live-card-team__pl">{[0, 1, 2, 3, 4].map((k) => <span key={k} className="live-card-pl"><Skeleton width={28} height={28} /><Skeleton width={44} height={10} /></span>)}</span></div>
  return <Loading className="live-card live-card--loading">
    <div className="live-card-main"><div className="live-card-head"><Skeleton width={220} height={14} /></div>{row}{row}<Skeleton width="60%" height={12} /></div>
    <div className="live-card-side"><div className="live-card-side__hd"><Skeleton width={72} height={24} /></div><div className="live-card-side__body"><Skeleton width="100%" height="100%" /></div><div className="live-card-side__ft"><Skeleton width={60} height={12} /><Skeleton width={40} height={12} /></div></div>
  </Loading>
}

export type LiveCardProps = {
  /** Матч (формат — liveData.ts) */
  m: LiveMatch
  /** Сейчас, мс — для отсчёта до матча */
  now: number
  /** Данные: ready — карточка · loading — заглушки по форме · error — «Не удалось загрузить» и «Повторить» */
  status?: 'ready' | 'loading' | 'error'
  /** Нажали «Повторить» в состоянии error */
  onRetry?: () => void
  /** Особый случай: задержка, ждём старта, перенос, отмена, замена, стенд-ин, между картами, нет данных, нет данных и трансляции */
  kase?: LiveCase
}

/** Карточка матча в списке «Матчи» */
export function LiveCard({ m, now, status = 'ready', onRetry, kase }: LiveCardProps) {
  return status === 'loading' ? <LiveCardSkeleton /> : status === 'error' ? <div className="live-card live-card--error"><StatusError fill onRetry={onRetry} /></div> : <LiveCardReady m={m} now={now} kase={kase} />
}
function LiveCardReady({ m, now, kase }: { m: LiveMatch; now: number; kase?: LiveCase }) {
  const fresh = useFresh(m), tour = tourOf(m.tour), tl = img(tour.logo)
  const right = kase ? <CaseSide m={m} kase={kase} /> : m.state === 'soon' ? <PreSide m={m} now={now} /> : m.state === 'draft' ? <DraftSide m={m} /> : m.state === 'done' ? <DoneSide m={m} /> : <LiveSide m={m} />
  return <article className={'live-card' + (kase === 'cancel' ? ' live-card--cancel' : '') + (HOV ? ' live-card--h' + HOV : '')} tabIndex={0}>
    <div className="live-card-main">
      <div className="live-card-head">
        <span className="live-card-head__tour"><EntityTag kind="tour" id={m.tour} size="s" label={tour.short || tour.name} pic={tl ? <img className="etag__logo" src={tl} alt="" /> : undefined} /><span className="live-card-head__bo">Bo{m.bo}</span><span className="live-card-head__stg">{tdb(m.stage)}</span></span>
        <span className="live-card-head__lb live-card-head__tb" title={t('schedule:liveCard.col.towers') + ' / ' + t('schedule:liveCard.col.barracks')}><Icon name="tower" size={14} /><i>/</i><Icon name="barracks" size={14} /></span>
        <span className="live-card-head__lb live-card-head__ic" title={t('schedule:liveCard.col.gold')}><img className="live-card-head__coin" src={img('w-bottom-2/gold.png')} alt="" /></span>
        <span className="live-card-head__lb live-card-head__ic" title={t('schedule:liveCard.col.kills')}><Icon name={COL.kills} size={14} /></span>
        {/* v4 (дирижёр 09.12): над каждым героем — значок его позиции, как в таблицах турнира */}
        <span className="live-card-head__pos">{([1, 2, 3, 4, 5] as const).map((p) => <span key={p} title={POS_ROLE[p]}><RoleIcon pos={p} color="currentColor" />{p}</span>)}</span>
      </div>
      <TeamRow m={m} i={0} hit={!!fresh && fresh.side === 0} kase={kase} />
      <TeamRow m={m} i={1} hit={!!fresh && fresh.side === 1} kase={kase} />
      <Foot m={m} />
    </div>
    {right}
  </article>
}
