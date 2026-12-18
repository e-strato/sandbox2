/** ЛАБА card-cs-lol v7 (v6 + остаток сверки с Figma и ТЗ: фон вето — вид карты сверху, график на узком экране) — CS2 в карточке матча по ТЗ «Карточка матча CS2» 0.1 (cs2-card.md, 18.12): шапка колонок, строка команды, лента и правая часть.
 *  Слева: счёт раундов под названием карты, живые, $ с перевесом у лидера, закуп; у игроков — фото / оружие / череп, точка верификации, ник, K/D/A.
 *  Справа один блок по ходу серии: Veto → заставка GOAT → Live (экономика + причины побед) → Halftime / пауза / овертайм → Next Map → FIN.
 *  ‼️ Данные — пример (src/data.ts): покрытие GoatScout по CS2 не подтверждено. Нет значения — прочерк, 0 не подставляем. */
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Avatar } from '@/atoms/Avatar'
import { EntityTag } from '@/atoms/EntityTag'
import { EventChip } from '@/atoms/EventChip'
import { Icon } from '@/atoms/Icon'
import { MapChip } from '@/atoms/MapChip'
import type { SeriesView } from '@/engine/schedule/model'
import goat from '../../../../../src/img/goat.svg'
import ancient from '../../../../../src/img/ancient.jpg'
import anubis from '../../../../../src/img/anubis.jpg'
import cache from '../../../../../src/img/cache.jpg'
import dust2 from '../../../../../src/img/dust2.jpg'
import inferno from '../../../../../src/img/inferno.jpg'
import mirage from '../../../../../src/img/mirage.jpg'
import nuke from '../../../../../src/img/nuke.jpg'
import ancientT from '../../../../../src/img/top/ancient.png'
import anubisT from '../../../../../src/img/top/anubis.png'
import cacheT from '../../../../../src/img/top/cache.png'
import dust2T from '../../../../../src/img/top/dust2.png'
import infernoT from '../../../../../src/img/top/inferno.png'
import mirageT from '../../../../../src/img/top/mirage.png'
import nukeT from '../../../../../src/img/top/nuke.png'
import kill from '../../../../../../../../cs-match/img/i/icon_skull_default.svg'
import bomb from '../../../../../../../../cs-match/img/i/icon_bomb_explosion_default.svg'
import defuse from '../../../../../../../../cs-match/img/i/icon_defuse_default.svg'
import time from '../../../../../../../../cs-match/img/i/icon_time_default.svg'
import './cs6.css'

const GUNS = import.meta.glob('../../../../../../../../cs-match/img/w/*.svg', { eager: true, import: 'default' }) as Record<string, string>
const gunImg = (g: string) => Object.entries(GUNS).find(([k]) => k.endsWith('/' + g + '.svg'))?.[1]
export const GUN_NAME: Record<string, string> = { ak47: 'AK-47', awp: 'AWP', deagle: 'Desert Eagle', famas: 'FAMAS', galilar: 'Galil AR', glock: 'Glock-18', m4a1: 'M4A4', m4a1_silencer: 'M4A1-S', mac10: 'MAC-10', mp9: 'MP9', p250: 'P250', tec9: 'Tec-9', usp_silencer: 'USP-S' }
const MAPS: Record<string, string> = { Ancient: ancient, Anubis: anubis, Cache: cache, 'Dust II': dust2, Inferno: inferno, Mirage: mirage, Nuke: nuke }
/** вид карты сверху (радар) — фон вето, как на макете Никиты в Figma; «Фото» — настройка примера (?bg=photo) */
const TOP: Record<string, string> = { Ancient: ancientT, Anubis: anubisT, Cache: cacheT, 'Dust II': dust2T, Inferno: infernoT, Mirage: mirageT, Nuke: nukeT }
/** радары разной светлоты — выравниваем яркостью */
const BRIGHT: Record<string, number> = { Cache: 0.75, Ancient: 1.05, 'Dust II': 1.15, Anubis: 1.1 }
const PHOTO = new URLSearchParams(location.search).get('bg') === 'photo'

export type Cs6Side = 'CT' | 'T'
export type Cs6Why = 'kill' | 'bomb' | 'time' | 'defuse'
export type Cs6Round = { n: number; w: 0 | 1; side: Cs6Side; why: Cs6Why }
export type Cs6Player = { gun?: string; dead?: boolean; kda?: [number, number, number] }
/** шаг вето: team null — решающая; n null — порядок неизвестен (есть только итог); map — номер игровой карты; start — стартовая сторона первой и второй команды */
export type Cs6Step = { n: number | null; team: 0 | 1 | null; act: 'ban' | 'pick' | 'left'; name: string; map?: number; start?: [Cs6Side, Cs6Side] }
export type Cs6Veto = { pool: string[]; steps: Cs6Step[]; next: { n: number; team: 0 | 1; act: 'ban' | 'pick'; left: number | null } | null }
export type Cs6 = {
  stage: 'pre' | 'veto' | 'intro' | 'live' | 'halftime' | 'next' | 'fin'
  map?: { no: number; name: string }
  /** стартовая сторона первой команды на этой карте (по умолчанию T) */
  first?: Cs6Side
  /** завершённые раунды текущей (в перерыве и в конце — прошлой) карты; null — счёт ещё не подтверждён */
  rounds?: Cs6Round[] | null
  /** $ команды по раундам; последняя точка — идущий раунд */
  econ?: [number[], number[]]
  money?: [number | null, number | null]
  players?: [Cs6Player[], Cs6Player[]]
  pause?: { kind: 'tactical' | 'technical' | 'unknown'; team?: string }
  next?: { no: number; name: string | null; by: string | null }
  veto?: Cs6Veto
  /** события сверх раундов — свежие первыми */
  events?: { why: Cs6Why; side?: Cs6Side; text: string }[]
}

const FULL = 20000, HALF = 10000
const dash = <span className="live-card-dim">—</span>
const usd = (n: number) => '$' + n.toLocaleString('en-US')
const WHY: Record<Cs6Why, string> = { kill: 'Elimination', bomb: 'Bomb exploded', time: 'Time ran out', defuse: 'Bomb defused' }
const WHY_IMG: Record<Cs6Why, string> = { kill, bomb, time, defuse }
const names = (s: SeriesView) => s.teams.map((x) => (x.known ? x.value.name : 'TBD')) as [string, string]
const scoreOf = (c: Cs6): [number, number] | null => (c.rounds ? [c.rounds.filter((r) => r.w === 0).length, c.rounds.filter((r) => r.w === 1).length] : null)
const nowRound = (c: Cs6) => (c.rounds ? c.rounds.length + 1 : null)
/** стороны: половины по 12, овертайм — по 3; в первый овертайм входят теми же сторонами. Первая команда примера начинает за T */
export const sideAt = (n: number, i: 0 | 1, first: Cs6Side = 'T'): Cs6Side => {
  const flip = n <= 12 ? 0 : n <= 24 ? 1 : 1 + ((Math.floor((n - 25) / 3) + 1) >> 1)
  return ((first === 'T') === ((flip + i) % 2 === 0)) ? 'T' : 'CT'
}
/** закуп — по той же сумме, что на графике: 1-й и 13-й раунд — Pistol */
const buyOf = (round: number, v: number) => (round === 1 || round === 13 ? 'Pistol' : v >= FULL ? 'Full Buy' : v >= HALF ? 'Half Buy' : 'Eco')

function Why({ why, side, title, style }: { why: Cs6Why; side?: Cs6Side; title?: string; style?: CSSProperties }) {
  return <i className={'cs6-why' + (side ? ' is-' + side.toLowerCase() : '')} role={title ? 'img' : undefined} aria-label={title} title={title} style={{ ...style, '--m': `url("${WHY_IMG[why]}")` } as CSSProperties} />
}

/* ── слева ── */
export function Cs6Head({ c }: { c: Cs6 }) {
  const live = c.stage === 'live' || c.stage === 'halftime', past = c.stage === 'next' || c.stage === 'fin'
  return <>
    <span className="live-card-head__lb cs6-c-map" title="Rounds won">{(live || past) && c.map ? c.map.name : 'Rounds'}</span>
    <span className="live-card-head__lb cs6-c-alive">Alive</span>
    <span className="live-card-head__lb">$</span>
    <span className="live-card-head__lb">Buy Type</span>
    <span className="live-card-head__pos cs6-head__pl">{live ? 'Stats / Equipment' : past && c.map ? `Players · ${c.map.name}, final` : 'Players'}</span>
  </>
}

export function Cs6Row({ s, c, i, head }: { s: SeriesView; c: Cs6; i: 0 | 1; head: (side: ReactNode) => ReactNode }) {
  const tm = s.teams[i], id = tm.known ? tm.value.id : '', round = nowRound(c), sc = scoreOf(c)
  const live = c.stage === 'live', half = c.stage === 'halftime'
  // в перерыве сторона — ещё первой половины; между картами и после — сторон нет
  const side = live && round ? sideAt(round, i, c.first) : half ? sideAt(12, i, c.first) : null
  const ps = c.players?.[i], alive = live && ps ? ps.filter((p) => !p.dead).length : null
  const mon = live ? c.money?.[i] ?? null : null, other = live ? c.money?.[i ? 0 : 1] ?? null : null
  const buy = mon != null && round ? buyOf(round, mon) : null
  const slots = s.roster.known && id ? s.roster.value.filter((r) => r.team === id).sort((a, b) => a.slot - b.slot) : []
  return <div className="live-card-team">
    {head(side && <span className={'live-card-side-name is-' + side.toLowerCase()}>{side}</span>)}
    <span className="live-card-num live-card-cell num cs6-c-map">{sc && c.stage !== 'veto' ? sc[i] : dash}</span>
    <span className={'live-card-num live-card-cell num cs6-c-alive' + (alive != null && alive < 3 ? ' is-few' : '')}>{alive ?? dash}</span>
    <span className="live-card-num live-card-cell num cs6-money">{mon != null ? <>{usd(mon)}{other != null && mon > other && <small title="Lead">+{usd(mon - other)}</small>}</> : dash}</span>
    <span className="live-card-cell">{buy ? <span className={'cs6-buy is-' + buy.split(' ')[0].toLowerCase()}>{buy}</span> : dash}</span>
    <span className="live-card-team__pl">{[0, 1, 2, 3, 4].map((k) => {
      const r = slots[k], p = ps?.[k], ok = !!r && r.confirmed.known && r.confirmed.value, g = live && p?.gun
      return <span key={k} className="live-card-pl">
        <span className="live-card-pl__hero cs6-pic">{live && p?.dead ? <i className="cs6-dead" role="img" aria-label="Dead" title="Dead" style={{ '--m': `url("${kill}")` } as CSSProperties} />
          : g && gunImg(g) ? <img src={gunImg(g)} alt={GUN_NAME[g] ?? g} title={GUN_NAME[g] ?? g} />
          : <Avatar kind="player" id={r?.player.id ?? ''} src={r?.player.photo ?? undefined} pos={k + 1} size={28} radius={8} alt="" />}</span>
        {r ? <EntityTag kind="player" id={r.player.id} size="s" label={r.player.nick} dot={{ ok, title: ok ? 'Verified' : 'Not verified yet' }} /> : dash}
        {p?.kda ? <span className="live-card-kd num" title="Kills / Deaths / Assists"><b>{p.kda[0]}</b>/<i>{p.kda[1]}</i>/{p.kda[2]}</span> : <span className="live-card-kd num">—/—/—</span>}
      </span> })}</span>
  </div>
}

/** Лента: события и итоги раундов, свежие первыми; в перерыве и в конце — с названием сыгранной карты */
export function Cs6Feed({ s, c }: { s: SeriesView; c: Cs6 }) {
  const nm = names(s), past = c.stage === 'next' || c.stage === 'fin', on = past || c.stage === 'live' || c.stage === 'halftime'
  const rounds = on ? [...(c.rounds ?? [])].reverse().slice(0, 4) : []
  return <div className="live-card-foot event-feed"><div className="event-feed__strip">
    {on && (c.events ?? []).map((e, i) => <EventChip key={'e' + i} tone="strong" tabIndex={0}><Why why={e.why} side={e.side} /><span>{e.text}</span></EventChip>)}
    {rounds.map((r) => <EventChip key={r.n} tabIndex={0}><Why why={r.why} side={r.side} /><span>{past && c.map ? c.map.name + ' · ' : ''}Round <span className="num">{r.n}</span> · {nm[r.w]} · {WHY[r.why]}</span></EventChip>)}
    {!rounds.length && !(on && c.events?.length) && <span className="event-feed__none">No events yet</span>}
  </div></div>
}

/* ── справа ── */
export function Cs6SideOf({ s, c }: { s: SeriesView; c: Cs6 }) {
  if (c.stage === 'veto' && c.veto) return <Veto s={s} v={c.veto} />
  if (c.stage === 'intro' && c.map) return <Poster name={c.map.name} cls="is-intro" goat title={c.map.name} line={`Map ${c.map.no} · Starting soon`} />
  if (c.stage === 'next' && c.next) return c.next.name
    ? <Poster name={c.next.name} title={`Next Map — ${c.next.name}`} line={`Map ${c.next.no}${c.next.by ? ' · Picked by ' + c.next.by : ' · Decider'}`} />
    : <Poster name={null} title="Waiting for the next map" line={`Map ${c.next.no}`} />
  return <Econ s={s} c={c} />
}

/** Широкий фон карты: Next Map и заставка GOAT перед стартом. Нет картинки — нейтральный фон, чужую не подставляем */
function Poster({ name, title, line, goat: g, cls }: { name: string | null; title: string; line: string; goat?: boolean; cls?: string }) {
  const bg = name ? MAPS[name] : undefined
  return <div className={'live-card-side cs6-fill cs6-poster' + (cls ? ' ' + cls : '') + (bg ? '' : ' is-plain')}>
    {bg && <img className="cs6-poster__bg" src={bg} alt="" />}
    <div className="cs6-poster__tx">{g && <img className="cs6-goat" src={goat} alt="GoatScout" />}<b>{title}</b><span>{line}</span></div>
  </div>
}

/** Veto: семь равных частей на всю высоту; сверху ходы первой команды, снизу второй (по центрам их строк), решающая — посередине */
function Veto({ s, v }: { s: SeriesView; v: Cs6Veto }) {
  const nm = names(s), bo = s.bestOf.known ? s.bestOf.value : '—', first = v.steps.find((x) => x.map === 1), done = !v.next
  const ACT = { ban: 'Ban', pick: 'Pick', left: 'Decider' }
  const mark = (st: Cs6Step) => <span className={'cs6-mk is-' + st.act}><b>{ACT[st.act]}</b>{st.n != null && <i className="num">{st.n}</i>}</span>
  return <div className={'live-card-side cs6-fill cs6-veto' + (PHOTO ? '' : ' is-top') + (done ? ' is-done' : '')}>
    <div className="cs6-veto__maps">{v.pool.map((m) => { const st = v.steps.find((x) => x.name === m)
      return <div key={m} className={'cs6-map' + (st ? ' is-' + st.act : '')} title={st ? `${m} · ${ACT[st.act]}${st.team != null ? ' · ' + nm[st.team] : ''}${st.map ? ' · Map ' + st.map : ''}` : m}>
        {MAPS[m] && <img src={(PHOTO ? MAPS : TOP)[m]} alt="" style={{ '--br': BRIGHT[m] ?? 1.5 } as CSSProperties} />}
        {([0, 1] as const).map((i) => <span key={i} className={'cs6-map__half is-' + (i ? 'b' : 'a')}>
          {st?.team === i && mark(st)}{done && st?.start && <span className={'cs6-map__sd is-' + st.start[i].toLowerCase()} title={`${nm[i]} starts ${st.start[i]}`}>{st.start[i]}</span>}</span>)}
        <span className="cs6-map__mid">{st?.map && <small>Map {st.map}</small>}<b>{m}</b>{st?.act === 'left' && mark(st)}</span>
      </div> })}</div>
    <div className="cs6-veto__hd"><MapChip live={!done}>Veto · Bo{bo}</MapChip></div>
    <div className="cs6-veto__ft">{v.next ? <><span><b>{nm[v.next.team]}</b> {v.next.act === 'ban' ? 'to ban' : 'to pick'} · Step {v.next.n}</span>{v.next.left != null && <b className="num">0:{String(v.next.left).padStart(2, '0')}</b>}</>
      : first && <span><b>Map 1 — {first.name}</b> · {first.team != null ? 'Picked by ' + nm[first.team] : 'Decider'}</span>}</div>
  </div>
}

/** Экономика по раундам: две линии с точками, пороги закупа, границы половин; под графиком — причина победы в ряду победителя, цвет — сторона */
function Econ({ s, c }: { s: SeriesView; c: Cs6 }) {
  const ids = s.teams.map((x) => (x.known ? x.value.id : '')), nm = names(s)
  const sc = scoreOf(c), R = c.rounds ?? [], round = nowRound(c), fin = c.stage === 'fin', half = c.stage === 'halftime'
  const last = fin || half ? R.length : R.length + 1, otEnd = last <= 24 ? 24 : 24 + Math.ceil((last - 24) / 6) * 6
  // длинный овертайм: сверх 30 раундов показываем со второй половины, иначе значки не прочитать
  const from = otEnd > 30 ? 13 : 1, cnt = otEnd - from + 1
  // ширина графика — по месту: на телефоне и планшете он под матчем во всю ширину, высота та же
  const box = useRef<HTMLDivElement>(null), [W, setW] = useState(296)
  useLayoutEffect(() => { const el = box.current; if (!el) return; const f = () => setW(Math.max(240, Math.round(el.clientWidth))); const ro = new ResizeObserver(f); ro.observe(el); f(); return () => ro.disconnect() }, [])
  const L = 30, H = 128, top = 6, bot = 4, step = (W - L) / cnt, X = (n: number) => L + step * (n - from + 0.5), Y = (v: number) => top + (1 - Math.min(v, 30000) / 30000) * (H - top - bot)
  const pts = (k: 0 | 1) => (c.econ?.[k] ?? []).slice(0, last).map((v, i) => ({ n: i + 1, v })).filter((p) => p.n >= from)
  const bounds = [12, ...Array.from({ length: Math.max(0, Math.ceil((otEnd - 24) / 3)) }, (_, i) => 24 + i * 3)].filter((b) => b >= from && b < otEnd)
  const ticks = [from, 6, 12, 18, 24, 30, 36].filter((n) => n >= from && n <= otEnd), pct = (x: number) => (x / W) * 100 + '%'
  const p = c.pause, title = p && { tactical: 'Tactical pause', technical: 'Technical pause', unknown: 'Pause' }[p.kind]
  const w = fin && s.phase.kind === 'finished' && s.phase.winner.known ? s.phase.winner.value.name : null
  const score = <b className="num">{sc ? `${sc[0]} : ${sc[1]}` : '— : —'}</b>
  return <div className={'live-card-side cs6-econ' + (half ? ' is-half' : '')}>
    <div className="live-card-side__hd cs6-econ__hd">
      {p ? <><MapChip tone="warn" icon={<Icon name="hourglass" size={14} />}>{title}{p.team ? ' · ' + p.team : ''}</MapChip><span>R{round} · {score}</span></>
        : fin ? <><MapChip icon={<Icon name="flag" size={14} />}>{w ? `${w} won ${s.score.known ? s.score.value.join(' : ') : ''}` : 'Final'}</MapChip><span>{c.map?.name} {score}</span></>
        : half ? <><MapChip>Map {c.map?.no} · {c.map?.name} · Halftime</MapChip><span>{score}</span></>
        : <><MapChip live>Map {c.map?.no} · {c.map?.name}{round ? ` · Round ${round}` : ''}</MapChip><span>{score}</span></>}
    </div>
    <div className="live-card-side__body">
      <div className="cs6-g" ref={box}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Team economy by round: ${nm.join(', ')}`}>
          {([[FULL, 'Full', 'is-full'], [HALF, 'Half', 'is-half']] as const).map(([v, tx, k]) => <g key={k} className={'cs6-g__th ' + k}><line x1={L} x2={W} y1={Y(v)} y2={Y(v)} /><text x={0} y={Y(v) - 1}>{tx}</text><text className="is-usd" x={0} y={Y(v) + 9}>${v / 1000}k</text></g>)}
          {bounds.map((b) => <line key={b} className="cs6-g__half" x1={X(b) + step / 2} x2={X(b) + step / 2} y1={0} y2={H} />)}
          {([1, 0] as const).map((k) => <g key={k} className={'cs6-g__l is-' + (k ? 'b' : 'a')}><polyline points={pts(k).map((q) => `${X(q.n).toFixed(1)},${Y(q.v).toFixed(1)}`).join(' ')} />
            {pts(k).map((q) => <circle key={q.n} className={q.n > R.length ? 'is-now' : undefined} cx={X(q.n)} cy={Y(q.v)} r={q.n > R.length ? 3 : 2}><title>{`Round ${q.n} · ${nm[k]} · ${usd(q.v)}`}</title></circle>)}</g>)}
        </svg>
        <div className="cs6-g__rows" style={{ '--ic': Math.min(13, step - 0.5).toFixed(1) + 'px' } as CSSProperties}>
          {([0, 1] as const).map((k) => <div key={k} className="cs6-g__row"><span className={'cs6-g__tm is-' + (k ? 'b' : 'a')} title={nm[k]}><Avatar kind="team" id={ids[k]} size={14} fallback="icon" alt={nm[k]} /></span>
            {R.filter((r) => r.w === k && r.n >= from).map((r) => <Why key={r.n} why={r.why} side={r.side} title={`Round ${r.n} · ${nm[k]} (${r.side}) · ${WHY[r.why]}`} style={{ left: pct(X(r.n)) }} />)}</div>)}
        </div>
        <div className="cs6-g__ax num">{ticks.map((n) => <span key={n} style={{ left: pct(X(n)) }}>{n}</span>)}</div>
      </div>
      {half && <div className="cs6-half"><img className="cs6-goat" src={goat} alt="GoatScout" /><b>Halftime</b><span>Sides switch next round</span></div>}
    </div>
  </div>
}
