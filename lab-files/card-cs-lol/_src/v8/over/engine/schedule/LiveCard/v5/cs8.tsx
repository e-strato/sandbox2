/** ЛАБА card-cs-lol v8 (18.12, после отзыва Никиты о v7) — CS2 в карточке матча языком карточки Доты: значки вместо слов в шапке, ровные колонки, график от черты между командами.
 *  Вето: семь равных полос с фото карт, ход — круглым значком на строке команды. Live: раунд — столбик, вверх первая команда, вниз вторая; высота — закуп, цвет — сторона победителя, значок — причина.
 *  ‼️ Данные — пример (src/cs-data.ts). Нет значения — прочерк, 0 не подставляем. */
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Avatar } from '@/atoms/Avatar'
import { EntityTag } from '@/atoms/EntityTag'
import { Icon } from '@/atoms/Icon'
import { locale } from '@/i18n'
import { Kda } from '@/atoms/Kda'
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
import kill from '../../../../../../../../cs-match/img/i/icon_skull_default.svg'
import bomb from '../../../../../../../../cs-match/img/i/icon_bomb_explosion_default.svg'
import defuse from '../../../../../../../../cs-match/img/i/icon_defuse_default.svg'
import time from '../../../../../../../../cs-match/img/i/icon_time_default.svg'
import { Feed8, Mask, type Tone8 } from './feed8'
import { Veto8, vetoFeed, type VetoLook } from './veto8'
import './cs8.css'

const GUNS = import.meta.glob('../../../../../../../../cs-match/img/w/*.svg', { eager: true, import: 'default' }) as Record<string, string>
const gunImg = (g: string) => Object.entries(GUNS).find(([k]) => k.endsWith('/' + g + '.svg'))?.[1]
export const GUN_NAME: Record<string, string> = { ak47: 'AK-47', awp: 'AWP', deagle: 'Desert Eagle', famas: 'FAMAS', galilar: 'Galil AR', glock: 'Glock-18', m4a1: 'M4A4', m4a1_silencer: 'M4A1-S', mac10: 'MAC-10', mp9: 'MP9', p250: 'P250', tec9: 'Tec-9', usp_silencer: 'USP-S' }
const MAPS: Record<string, string> = { Ancient: ancient, Anubis: anubis, Cache: cache, 'Dust II': dust2, Inferno: inferno, Mirage: mirage, Nuke: nuke }
/** готовое вето: карты, на которых сыграют, крупнее; ?veto=even — семь равных, как в ТЗ. Пока вето идёт — всегда семь равных */
const BIG = new URLSearchParams(location.search).get('veto') !== 'even'

/** вид вето: v8 — полосами (нет параметра), v10–v13 — ?look= */
const LOOK = new URLSearchParams(location.search).get('look') as VetoLook | null

export type Cs8Side = 'CT' | 'T'
export type Cs8Why = 'kill' | 'bomb' | 'time' | 'defuse'
export type Cs8Round = { n: number; w: 0 | 1; side: Cs8Side; why: Cs8Why }
export type Cs8Player = { gun?: string; dead?: boolean; kda?: [number, number, number] }
/** шаг вето: team null — решающая; n null — порядок неизвестен (есть только итог); map — номер игровой карты; start — стартовая сторона первой и второй команды */
export type Cs8Step = { n: number | null; team: 0 | 1 | null; act: 'ban' | 'pick' | 'left'; name: string; map?: number; start?: [Cs8Side, Cs8Side] }
export type Cs8Veto = { pool: string[]; steps: Cs8Step[]; next: { n: number; team: 0 | 1; act: 'ban' | 'pick'; left: number | null } | null }
export type Cs8 = {
  stage: 'pre' | 'veto' | 'intro' | 'live' | 'halftime' | 'next' | 'fin'
  map?: { no: number; name: string }
  /** стартовая сторона первой команды на этой карте (по умолчанию T) */
  first?: Cs8Side
  /** завершённые раунды текущей (в перерыве и в конце — прошлой) карты; null — счёт ещё не подтверждён */
  rounds?: Cs8Round[] | null
  /** $ команды по раундам; последняя точка — идущий раунд */
  econ?: [number[], number[]]
  money?: [number | null, number | null]
  players?: [Cs8Player[], Cs8Player[]]
  pause?: { kind: 'tactical' | 'technical' | 'unknown'; team?: string }
  next?: { no: number; name: string | null; by: string | null }
  veto?: Cs8Veto
  /** события сверх раундов — свежие первыми */
  events?: { why: Cs8Why; side?: Cs8Side; text: string }[]
}

const FULL = 20000, HALF = 10000
const dash = <span className="live-card-dim">—</span>
const usd = (n: number) => '$' + n.toLocaleString('en-US')
const WHY: Record<Cs8Why, string> = { kill: 'уничтожение', bomb: 'взрыв бомбы', time: 'вышло время', defuse: 'разминирование' }
const WHY_IMG: Record<Cs8Why, string> = { kill, bomb, time, defuse }
const names = (s: SeriesView) => s.teams.map((x) => (x.known ? x.value.name : 'TBD')) as [string, string]
const scoreOf = (c: Cs8): [number, number] | null => (c.rounds ? [c.rounds.filter((r) => r.w === 0).length, c.rounds.filter((r) => r.w === 1).length] : null)
const nowRound = (c: Cs8) => (c.rounds ? c.rounds.length + 1 : null)
/** стороны: половины по 12, овертайм — по 3; в первый овертайм входят теми же сторонами. Первая команда примера начинает за T */
export const sideAt = (n: number, i: 0 | 1, first: Cs8Side = 'T'): Cs8Side => {
  const flip = n <= 12 ? 0 : n <= 24 ? 1 : 1 + ((Math.floor((n - 25) / 3) + 1) >> 1)
  return ((first === 'T') === ((flip + i) % 2 === 0)) ? 'T' : 'CT'
}
/** закуп — по той же сумме, что на графике: 1-й и 13-й раунд — Pistol */
const buyOf = (round: number, v: number) => (round === 1 || round === 13 ? 'Pistol' : v >= FULL ? 'Full' : v >= HALF ? 'Half' : 'Eco')

const BUY: Record<string, string> = { Pistol: 'Пистолетный раунд', Full: 'Full Buy', Half: 'Half Buy', Eco: 'Eco' }
const k1 = (n: number) => (n / 1000).toLocaleString(locale(), { maximumFractionDigits: 1 }) + 'k'
const tone = (x?: Cs8Side): Tone8 | undefined => (x === 'CT' ? 'ct' : x === 'T' ? 't' : undefined)

/* ── слева ── */
export function Cs8Head({ c }: { c: Cs8 }) {
  const on = c.stage !== 'pre' && c.stage !== 'veto' && c.stage !== 'intro'
  return <>
    <span className="live-card-head__lb cs8-head__map" title="Раунды на карте">{on && c.map ? c.map.name : 'Раунды'}</span>
    <span className="live-card-head__lb live-card-head__ic" title="Живые игроки"><Icon name="ph-player" size={14} /></span>
    <span className="live-card-head__lb live-card-head__ic" title="Закуп в этом раунде"><Icon name="gold" size={14} /></span>
    <span className="live-card-head__pos cs8-head__pl">{c.stage === 'next' || c.stage === 'fin' ? `Итог ${c.map?.name ?? 'карты'}` : ''}</span>
  </>
}

export function Cs8Row({ s, c, i, head }: { s: SeriesView; c: Cs8; i: 0 | 1; head: (side: ReactNode) => ReactNode }) {
  const tm = s.teams[i], id = tm.known ? tm.value.id : '', round = nowRound(c), sc = scoreOf(c)
  const live = c.stage === 'live', half = c.stage === 'halftime'
  // в перерыве сторона — ещё первой половины; между картами и после — сторон нет
  const side = live && round ? sideAt(round, i, c.first) : half ? sideAt(12, i, c.first) : null
  const ps = c.players?.[i], alive = live && ps ? ps.filter((p) => !p.dead).length : null
  const mon = live ? c.money?.[i] ?? null : null, other = live ? c.money?.[i ? 0 : 1] ?? null : null
  const buy = mon != null && round ? buyOf(round, mon) : null, up = mon != null && other != null && mon > other ? mon - other : 0
  const slots = s.roster.known && id ? s.roster.value.filter((r) => r.team === id).sort((a, b) => a.slot - b.slot) : []
  const lost = !!sc && (c.stage === 'next' || c.stage === 'fin') && sc[i] < sc[i ? 0 : 1]
  return <div className="live-card-team">
    {head(side && <span className={'live-card-side-name is-' + side.toLowerCase()}>{side}</span>)}
    <span className={'live-card-num live-card-cell num cs8-rounds' + (lost ? ' is-lost' : '')}>{sc && c.stage !== 'veto' ? sc[i] : dash}</span>
    <span className="live-card-num live-card-cell num">{alive ?? dash}</span>
    <span className="live-card-cell cs8-buy">{mon != null && buy ? <><b className="num">{usd(mon)}</b><small title={BUY[buy]}>{buy}{up > 0 && <i className="num" title="Больше, чем у соперника">+{k1(up)}</i>}</small></> : dash}</span>
    <span className="live-card-team__pl">{[0, 1, 2, 3, 4].map((k) => {
      const r = slots[k], who = r?.sub?.applied ? r.sub.to : r?.player, p = ps?.[k], ok = !!r && r.confirmed.known && r.confirmed.value, g = live ? p?.gun : undefined, dead = live && !!p?.dead
      return <span key={k} className={'live-card-pl' + (dead ? ' is-dead' : '')}>
        <span className="live-card-pl__hero cs8-pic">{dead ? <span role="img" aria-label="Погиб" title="Погиб"><Icon name="skull" size={20} /></span>
          : g && gunImg(g) ? <img src={gunImg(g)} alt={GUN_NAME[g] ?? g} title={GUN_NAME[g] ?? g} />
          : <Avatar kind="player" id={who?.id ?? ''} src={who?.photo ?? undefined} pos={k + 1} size={28} radius={8} alt="" />}</span>
        {who ? <EntityTag kind="player" id={who.id} size="s" label={who.nick} dot={{ ok, title: ok ? 'Подтверждён' : 'Ждём подтверждения' }} /> : dash}
        {p?.kda ? <Kda mono k={p.kda[0]} d={p.kda[1]} a={p.kda[2]} /> : <Kda />}
      </span> })}</span>
  </div>
}

/** Лента: события и итоги раундов, свежие первыми; после карты — с её названием */
export function Cs8Feed({ s, c }: { s: SeriesView; c: Cs8 }) {
  if (LOOK === 'b-feed' && c.stage === 'veto' && c.veto) return <Feed8 items={vetoFeed(s, c.veto)} />
  const nm = names(s), past = c.stage === 'next' || c.stage === 'fin', on = past || c.stage === 'live' || c.stage === 'halftime'
  const items = on ? [...(c.events ?? []).map((e, i) => ({ id: 'e' + i, img: WHY_IMG[e.why], tone: tone(e.side), text: e.text, strong: true })),
    ...[...(c.rounds ?? [])].reverse().map((r) => ({ id: 'r' + r.n, img: WHY_IMG[r.why], tone: tone(r.side), at: `R${r.n}`, text: `${nm[r.w]} · ${WHY[r.why]}` }))] : []
  return <Feed8 items={items} prefix={past ? c.map?.name : undefined} />
}

/* ── справа ── */
export function Cs8Side({ s, c }: { s: SeriesView; c: Cs8 }) {
  if (c.stage === 'veto' && c.veto) return LOOK ? <Veto8 look={LOOK} s={s} v={c.veto} img={MAPS} /> : <Veto s={s} v={c.veto} />
  if (c.stage === 'intro' && c.map) return <Poster name={c.map.name} goat top={`Map ${c.map.no}`} title={c.map.name} line="Скоро начнётся" />
  if (c.stage === 'next' && c.next) return c.next.name
    ? <Poster name={c.next.name} top="Следующая карта" title={c.next.name} line={`Map ${c.next.no}${c.next.by ? ' · Выбор ' + c.next.by : ' · Решающая'}`} />
    : <Poster name={null} top="Следующая карта" title="Ждём карту" line={`Map ${c.next.no}`} />
  return <Rounds s={s} c={c} />
}

/** Фото карты на всю правую часть. Нет картинки — нейтральный фон, чужую не подставляем */
function Poster({ name, top, title, line, goat: g }: { name: string | null; top: string; title: string; line: string; goat?: boolean }) {
  const bg = name ? MAPS[name] : undefined
  return <div className={'live-card-side cs8-fill cs8-poster' + (bg ? '' : ' is-plain')}>
    {bg && <img className="cs8-poster__bg" src={bg} alt="" />}
    <div className="cs8-poster__tx">{g && <img className="cs8-goat" src={goat} alt="GoatScout" />}<span>{top}</span><b>{title}</b><span>{line}</span></div>
  </div>
}

/** Вето: семь равных полос; ход — значком на строке команды (сверху первая, снизу вторая), решающая — посередине под названием */
function Veto({ s, v }: { s: SeriesView; v: Cs8Veto }) {
  const nm = names(s), bo = s.bestOf.known ? s.bestOf.value : '—', done = !v.next, plays = v.steps.filter((x) => x.map).sort((a, b) => a.map! - b.map!)
  const ACT = { ban: 'Бан', pick: 'Пик', left: 'Решающая' }
  const mark = (st: Cs8Step) => <span className={'cs8-mk is-' + st.act}><i><Icon name={st.act === 'ban' ? 'close' : st.act === 'pick' ? 'check' : 'flag'} size={14} /></i>{st.n != null && <small className="num">{st.n}</small>}</span>
  return <div className={'live-card-side cs8-fill cs8-veto' + (done ? ' is-done' : '') + (BIG ? ' is-big' : '')}>
    <div className="cs8-veto__maps">{v.pool.map((m) => { const st = v.steps.find((x) => x.name === m)
      return <div key={m} className={'cs8-map' + (st ? ' is-' + st.act : '')} title={st ? `${m} · ${ACT[st.act]}${st.team != null ? ' · ' + nm[st.team] : ''}${st.map ? ' · Map ' + st.map : ''}` : m}>
        {MAPS[m] && <img src={MAPS[m]} alt="" />}
        {([0, 1] as const).map((i) => <span key={i} className={'cs8-map__at is-' + (i ? 'b' : 'a')}>
          {st?.team === i ? mark(st) : done && st?.start ? <span className={'cs8-map__sd is-' + st.start[i].toLowerCase()} title={`${nm[i]} начинает за ${st.start[i]}`}>{st.start[i]}</span>
            : v.next?.team === i && !st && <span className={'cs8-map__next is-' + v.next.act} />}</span>)}
        <span className="cs8-map__nm"><b>{m}</b></span>
        {st?.act === 'left' && <span className="cs8-map__at is-b">{mark(st)}</span>}
      </div> })}</div>
    <div className="cs8-veto__hd"><MapChip live={!done}>Вето · Bo{bo}</MapChip></div>
    <div className="cs8-veto__ft">{v.next ? <><span><b>{nm[v.next.team]}</b> {v.next.act === 'ban' ? 'банит' : 'выбирает'} · шаг {v.next.n}</span>{v.next.left != null && <b className="num">0:{String(v.next.left).padStart(2, '0')}</b>}</>
      : <span className="cs8-veto__pl">{plays.map((p) => <span key={p.name}><i className="num">{p.map}</i><b>{p.name}</b></span>)}</span>}</div>
  </div>
}

/** Раунды карты: столбик вверх — первая команда, вниз — вторая; высота — закуп, цвет — сторона взявшего раунд, у его конца — причина. Ноль — на черте между командами */
function Rounds({ s, c }: { s: SeriesView; c: Cs8 }) {
  const nm = names(s), R = c.rounds ?? [], round = nowRound(c), fin = c.stage === 'fin', half = c.stage === 'halftime', sc = scoreOf(c)
  const last = fin || half ? R.length : R.length + 1, otEnd = last <= 24 ? 24 : 24 + Math.ceil((last - 24) / 6) * 6
  const from = otEnd > 30 ? 13 : 1, cnt = otEnd - from + 1   // длинный овертайм — со второй половины, иначе столбики не прочитать
  const box = useRef<HTMLDivElement>(null), [W, setW] = useState(312)
  useLayoutEffect(() => { const el = box.current; if (!el) return; const f = () => setW(Math.max(240, Math.round(el.clientWidth))); const ro = new ResizeObserver(f); ro.observe(el); f(); return () => ro.disconnect() }, [])
  // координаты — от верха карточки: ноль 124 — черта между командами слева
  const AX = 28, Z = 124, MAX = 58, MXV = 30000, gap = 3, step = (W - AX) / cnt, bw = Math.min(14, step - gap), X = (n: number) => step * (n - from + 0.5), hOf = (v: number) => Math.max(2, (Math.min(v, MXV) / MXV) * MAX)
  const bounds = [12, ...Array.from({ length: Math.max(0, Math.ceil((otEnd - 24) / 3)) }, (_, i) => 24 + i * 3)].filter((b) => b >= from && b < otEnd)
  const ticks = [...new Set([from, 6, 12, 18, 24, 30, 36])].filter((n) => n >= from && n <= otEnd)
  const p = c.pause, pt = p && { tactical: 'Тактическая пауза', technical: 'Техническая пауза', unknown: 'Пауза' }[p.kind]
  const w = fin && s.phase.kind === 'finished' && s.phase.winner.known ? s.phase.winner.value.name : null
  const noMoney = !c.econ || !c.econ[0].length || !c.econ[1].length
  const bar = (n: number, k: 0 | 1) => { const v = c.econ?.[k][n - 1], r = R[n - 1], won = r?.w === k, h = v == null ? 2 : hOf(v), now = n > R.length
    return <g key={k} className={'cs8-b' + (now ? ' is-now' : won ? ' is-' + r.side.toLowerCase() : '')}>
      <rect x={X(n) - bw / 2} y={k ? Z + 2 : Z - 2 - h} width={bw} height={h} rx={2}><title>{`Раунд ${n} · ${nm[k]}${v == null ? '' : ' · ' + usd(v)}${won ? ` · ${WHY[r.why]} (${r.side})` : ''}`}</title></rect></g> }
  const ic = Math.min(12, step)
  return <div className={'live-card-side cs8-rd' + (half ? ' is-half' : '')}>
    <div className="live-card-side__hd">
      {p ? <MapChip tone="warn" icon={<Icon name="pause" size={14} />}>{pt}{p.team ? ' · ' + p.team : ''}</MapChip>
        : fin ? <MapChip icon={<Icon name="flag" size={14} />}>{w ? `${w} · ${s.score.known ? s.score.value.join(' : ') : 'победа'}` : 'Завершён'}</MapChip>
        : <MapChip live={!half}>{c.map?.name} · {half ? 'Перерыв' : round ? `Раунд ${round}` : 'Ждём начала'}</MapChip>}
      <span className="cs8-rd__sc">{p || fin ? `${c.map?.name}${p && round ? ' · R' + round : ''}` : `Map ${c.map?.no}`}</span>
    </div>
    <div className="live-card-side__body"><div className="cs8-g" ref={box}>
      <svg width={W} height={210} role="img" aria-label={`Раунды ${c.map?.name ?? ''}: ${nm[0]} ${sc?.[0] ?? '—'}, ${nm[1]} ${sc?.[1] ?? '—'}`}>
        {!noMoney && [-1, 1].map((d) => <g key={d} className="cs8-g__full"><line x1={0} x2={W - AX} y1={Z + d * (2 + hOf(FULL))} y2={Z + d * (2 + hOf(FULL))} /><text x={W} y={Z + d * (2 + hOf(FULL)) + 3} textAnchor="end">$20k</text></g>)}
        {bounds.map((b) => <line key={b} className="cs8-g__half" x1={X(b) + step / 2} x2={X(b) + step / 2} y1={Z - MAX - 10} y2={Z + MAX + 10} />)}
        <line className="cs8-g__zero" x1={0} x2={W - AX} y1={Z} y2={Z} />
        {Array.from({ length: cnt }, (_, i) => from + i).map((n) => n <= last && (c.rounds || n === 1) ? <g key={n}>{bar(n, 0)}{bar(n, 1)}</g> : <circle key={n} className="cs8-g__soon" cx={X(n)} cy={Z} r={1.5} />)}
      </svg>
      {R.filter((r) => r.n >= from).map((r) => { const v = c.econ?.[r.w][r.n - 1], h = v == null ? 2 : hOf(v)
        return <Mask key={r.n} img={WHY_IMG[r.why]} tone={tone(r.side)} size={ic} style={{ position: 'absolute', left: X(r.n) - ic / 2, top: r.w ? Z + h + 5 : Z - h - 5 - ic }} title={`Раунд ${r.n} · ${nm[r.w]} · ${WHY[r.why]}`} /> })}
      {ticks.map((n) => <span key={n} className="cs8-g__tx num" style={{ left: X(n) }}>{n}</span>)}
    </div>
    {half && <div className="cs8-half"><img className="cs8-goat" src={goat} alt="GoatScout" /><b>Перерыв</b><span>Команды меняются сторонами</span></div>}
    </div>
  </div>
}
