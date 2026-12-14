/** Карточка матча CS2 и LoL — тот же каркас, что LiveCard v3 (CSS v2 + v3), своё содержимое. Вариант — ?v=1…3:
 *  v1 «Полоса раундов» · v2 «Карты серии» · v3 «Счёт плитками». LoL — во всех вариантах одинаково: счёт серии и игра (дирижёр 15.12: «LoL просто счётом»).
 *  ‼️ Раунды, деньги, K–D, игра LoL с минутой — пример (data.ts): во входе GoatScout их нет. */
import type { ReactNode } from 'react'
import { EntityTag } from '@/atoms/EntityTag'
import { Avatar } from '@/atoms/Avatar'
import { ScoreBadge } from '@/atoms/ScoreBadge'
import { MapChip } from '@/atoms/MapChip'
import { TimeTiles } from '@/atoms/TimeTiles'
import { Icon } from '@/atoms/Icon'
import { EventFeed } from '@/engine/schedule/LiveCard/EventFeed/v2/EventFeed'
import '@/engine/schedule/LiveCard/v2/LiveCard.css'
import '@/engine/schedule/LiveCard/v3/LiveCard.css'
import { CS, score, type CsMap, type Round, type Win, LOL } from './data'
import './card.css'

export const V = Number(new URLSearchParams(location.search).get('v') || 1)
type Cs = typeof CS
type Lol = typeof LOL
const k1 = (n: number) => '$' + (n >= 1000 ? (n / 1000).toFixed(1).replace('.', ',') + 'k' : String(n))
const live = (d: Cs) => d.maps.find((m) => !m.done)
const mapWins = (d: Cs): [number, number] => d.maps.filter((m) => m.done).reduce<[number, number]>((a, m) => { const [x, y] = score(m.rounds); return x > y ? [a[0] + 1, a[1]] : [a[0], a[1] + 1] }, [0, 0])
/** сторона команды в раунде: первая половина — sideA, вторая — наоборот */
const sideOf = (d: Cs, team: Win, n: number) => { const a = n <= 12 ? d.sideA : d.sideA === 'CT' ? 'T' : 'CT'; return team === 'a' ? a : a === 'CT' ? 'T' : 'CT' }

/* ── каркас: шапка, две строки команд, лента; справа — своё ── */
function Shell({ tour, bo, stage, cols, rows, side, foot }: { tour: string; bo: number; stage: string; cols: [string, string, string]; rows: ReactNode[]; side: ReactNode; foot?: ReactNode }) {
  return <article className="live-card live-card--v3 lab-cs" tabIndex={0}>
    <div className="live-card-main">
      <div className="live-card-head">
        <span className="live-card-head__tour"><EntityTag kind="tour" id="" size="s" label={tour} noPic /><span className="live-card-head__bo">Bo{bo}</span><span className="live-card-head__stg">{stage}</span></span>
        {cols.map((c, i) => <span key={i} className="live-card-head__lb">{c}</span>)}
        <span className="live-card-head__pos" />
      </div>
      {rows}
      {foot ?? <EventFeed events={[]} clock={null} facts={[]} teamName={(x) => x} sideOf={() => undefined} />}
    </div>
    {side}
  </article>
}
function Row({ id, name, series, sub, nums, players }: { id: string; name: string; series: number | null; sub: ReactNode; nums: [ReactNode, ReactNode, ReactNode]; players: ReactNode[] }) {
  return <div className="live-card-team">
    <span className="live-card-team__lead"><ScoreBadge value={series} /><span className="live-card-team__nm"><EntityTag kind="team" id={id} size="xl" label={name} /><span className="live-card-team__sd">{sub}</span></span></span>
    {nums.map((x, i) => <span key={i} className="live-card-num live-card-cell num">{x}</span>)}
    <span className="live-card-team__pl">{players}</span>
  </div>
}
const dash = <span className="live-card-dim">—</span>
const player = (nick: string, k?: number, d?: number) => <span key={nick} className="live-card-pl"><Avatar kind="player" id={nick} size={28} radius={8} fallback="icon" alt="" />
  <EntityTag kind="player" id={nick} size="s" noPic label={nick} />{k != null ? <span className="lab-cs-kd num" title="Убийства – смерти"><b>{k}</b>–<i>{d}</i></span> : <span className="live-card-pl__gap" />}</span>
const sideTag = (s: 'CT' | 'T') => <span className={'lab-cs-side is-' + s.toLowerCase()}>{s}</span>

/* ── полоса раундов: 12 | 12, цвет — сторона победителя (CT синий, T жёлтый), текущий — рамкой ── */
function Strip({ d, m, size = 'm' }: { d: Cs; m: CsMap; size?: 's' | 'm' }) {
  const cell = (n: number) => { const r: Round | undefined = m.rounds[n - 1], cur = !m.done && n === m.rounds.length + 1
    const s = r ? sideOf(d, r.win, n).toLowerCase() : ''
    return <i key={n} className={'lab-cs-r' + (r ? ' is-' + s : '') + (cur ? ' is-now' : '')} title={r ? `${n} · ${d.teams[r.win === 'a' ? 0 : 1].name}` : String(n)} /> }
  const n = Math.max(24, m.rounds.length)
  return <span className={'lab-cs-strip is-' + size}><span>{Array.from({ length: 12 }, (_, i) => cell(i + 1))}</span><span>{Array.from({ length: n - 12 }, (_, i) => cell(i + 13))}</span></span>
}
const half = (m: CsMap, h: 1 | 2) => score(m.rounds.filter((r) => (h === 1 ? r.n <= 12 : r.n > 12)))

/* ── правая часть CS по вариантам ── */
function CsSide({ d }: { d: Cs }) {
  const m = live(d), [wa, wb] = mapWins(d)
  if (!m) { // завершён
    const win = wa > wb ? 0 : 1
    if (V === 2) return <CsMaps d={d} />
    return <div className="live-card-side live-card-st is-on"><div className="live-card-st__body">
      <span className="live-card-st__main live-card-st__lg"><Avatar kind="team" id={d.teams[win].id} size={48} fallback="icon" alt="" /><span className="live-card-st__bd"><Icon name="flag" size={14} /></span></span>
      <b className="live-card-st__t">{d.teams[win].name}</b>
      <span className="live-card-st__l num">Победа · {Math.max(wa, wb)}:{Math.min(wa, wb)}</span>
      <span className="live-card-st__l num">{d.maps.map((x) => `${x.name} ${score(x.rounds).join(':')}`).join(' · ')}</span>
    </div></div>
  }
  const [a, b] = score(m.rounds)
  if (V === 2) return <CsMaps d={d} />
  if (V === 3) return <div className="live-card-side live-card-st is-mute"><div className="live-card-st__body">
    <span className="live-card-st__main"><TimeTiles text={String(a).padStart(2, '0') + ':' + String(b).padStart(2, '0')} /></span>
    <b className="live-card-st__t">Map {m.n} · {m.name} · R{m.rounds.length + 1}</b>
    <span className="live-card-st__l num">1-я половина {half(m, 1).join(':')} · 2-я {half(m, 2).join(':')}</span>
    <span className="live-card-st__l num">Карты {wa}:{wb}</span>
  </div></div>
  // v1 — полоса раундов
  return <div className="live-card-side lab-cs-v1">
    <div className="live-card-side__hd"><MapChip live>Map {m.n} · {m.name}</MapChip><span className="lab-cs-maps num">Карты {wa}:{wb}</span></div>
    <div className="live-card-side__body lab-cs-v1__body">
      <span className="lab-cs-big num"><b>{a}</b><i>:</i><b>{b}</b></span>
      <span className="lab-cs-halves num">{half(m, 1).join(':')} · {half(m, 2).join(':')}</span>
      <Strip d={d} m={m} />
    </div>
    <div className="live-card-side__ft"><span>Раунд</span><b className="num">{m.rounds.length + 1}</b></div>
  </div>
}
/** v2: карты серии строками — название, счёт, кто взял; у идущей — полоса раундов */
function CsMaps({ d }: { d: Cs }) {
  const m = live(d)
  return <div className="live-card-side lab-cs-v2">
    <div className="live-card-side__hd">{m ? <MapChip live>Live · R{m.rounds.length + 1}</MapChip> : <MapChip>Итог</MapChip>}<span className="lab-cs-maps num">Карты {mapWins(d).join(':')}</span></div>
    <div className="live-card-side__body lab-cs-v2__body">
      {d.maps.map((x) => { const [a, b] = score(x.rounds), w = a > b ? 0 : 1
        return <div key={x.n} className={'lab-cs-mrow' + (x.done ? '' : ' is-live')}>
          <span className="lab-cs-mrow__n">Map {x.n} · {x.name}</span>
          <span className="lab-cs-mrow__s num"><b className={x.done && w === 0 ? 'is-win' : ''}>{a}</b>:<b className={x.done && w === 1 ? 'is-win' : ''}>{b}</b></span>
          <span className="lab-cs-mrow__w">{x.done ? <Avatar kind="team" id={d.teams[w].id} size={16} fallback="icon" alt={d.teams[w].name} /> : <i className="lab-cs-dot" />}</span>
          {!x.done && <Strip d={d} m={x} size="s" />}
        </div> })}
      {m && d.maps.length < d.bo && <div className="lab-cs-mrow is-next"><span className="lab-cs-mrow__n">Map {d.next.n} · {d.next.name}</span><span className="lab-cs-mrow__s">—</span><span /></div>}
    </div>
  </div>
}

export function CsCard({ d }: { d: Cs }) {
  const m = live(d), sc = mapWins(d), cur = m ? score(m.rounds) : null, r = m ? m.rounds.length + 1 : 0
  const rows = ([0, 1] as const).map((i) => <Row key={i} id={d.teams[i].id} name={d.teams[i].name} series={sc[i]}
    sub={m ? sideTag(sideOf(d, i === 0 ? 'a' : 'b', r)) : null}
    nums={[cur ? cur[i] : dash, m && d.money[i] ? k1(d.money[i]) : dash, d.kd[i].reduce((a, x) => a + x[0], 0)]}
    players={d.players[i].map((n, k) => player(n, d.kd[i][k][0], d.kd[i][k][1]))} />)
  return <Shell tour={d.tour} bo={d.bo} stage={d.stage} cols={['Раунды', 'Деньги', 'Убийства']} rows={rows} side={<CsSide d={d} />} />
}

/* ── LoL: счёт серии и игра — во всех вариантах одинаково ── */
export function LolCard({ d }: { d: Lol }) {
  const done = d.minute === 0, win = d.series[0] > d.series[1] ? 0 : 1
  const rows = ([0, 1] as const).map((i) => <Row key={i} id={d.teams[i].id} name={d.teams[i].name} series={d.series[i]}
    sub={!done ? <span className={'lab-cs-side is-' + d.side[i]}>{d.side[i] === 'blue' ? 'Blue' : 'Red'}</span> : null}
    nums={[dash, dash, done ? dash : d.kills[i]]} players={d.players[i].map((n) => player(n))} />)
  const side = done
    ? <div className="live-card-side live-card-st is-on"><div className="live-card-st__body">
        <span className="live-card-st__main live-card-st__lg"><Avatar kind="team" id={d.teams[win].id} size={48} fallback="icon" alt="" /><span className="live-card-st__bd"><Icon name="flag" size={14} /></span></span>
        <b className="live-card-st__t">{d.teams[win].name}</b><span className="live-card-st__l num">Победа · {Math.max(...d.series)}:{Math.min(...d.series)} · {d.game} игры</span></div></div>
    : <div className="live-card-side live-card-st is-mute"><div className="live-card-st__body">
        <span className="live-card-st__main"><TimeTiles text={d.series.join(':')} /></span>
        <b className="live-card-st__t num">Игра {d.game} · {d.minute}′</b><span className="live-card-st__l num">Убийства {d.kills.join(' : ')}</span></div></div>
  return <Shell tour={d.tour} bo={d.bo} stage={d.stage} cols={['', '', 'Убийства']} rows={rows} side={side} />
}
