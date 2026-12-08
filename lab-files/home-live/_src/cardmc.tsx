/** v10–v12 (дирижёр 07.12: «перебор, не похоже — чтобы открыл страницу и дизайн тот же; посмотри страницу матча, переиспользуй»).
 *  Карточка — разметка и классы продукта 1:1 (engine/schedule/MatchCard v2: .mc, .mc__l, .mc__g, .mc__lvh/.mc__lvd, .mc__ft),
 *  колонка «Модель» убрана (211-5). На месте плашки времени (.mc__r) — мини-график в языке графика страницы матча (MapGraph движка):
 *  линия цветом ведущей стороны, заливка к нулю, пунктир сетки, значение плашкой цвета стороны, время карты плашкой (mg9-now), значки башен / Рошана у низа.
 *  ‼️ Данные выдуманные (sim.ts). */
import type { MouseEvent } from 'react'
import { useId } from 'react'
import { img } from '@/data/db'
import { Button } from '@/atoms/Button'
import { Form } from '@/atoms/Form'
import { Icon } from '@/atoms/Icon'
import { EntityTag } from '@/atoms/EntityTag'
import { DB } from '@/data/db'
import { SIcon } from '@/engine/schedule/icons'
import { tourOf } from '@/engine/schedule/data'
import { type LM, clock, k1, lead } from './sim'
import { Facts, PreBanner, useFresh, until, EV_ICON } from './parts'
import { DraftMini } from './cards'
import '@/match/MapGraph/v1/MapGraph.css'
import '@/engine/match/MapGraph/v1/MapGraph.css'

const stop = (e: MouseEvent) => { e.preventDefault(); e.stopPropagation() }
const nd = <span className="mc__nd">—</span>
const win = (m: LM, i: number) => (m.state === 'done' ? (m.series[i] > m.series[1 - i] ? 1 : -1) : 0)

/** Мини-график в языке MapGraph: rich — шкала 10′, время карты плашкой, значки объектов */
export function MiniMG({ m, h = 84, rich, noVal, clean, split, axes, noNow }: { m: LM; h?: number; rich?: boolean; noVal?: boolean; clean?: boolean; split?: boolean; axes?: boolean; noNow?: boolean }) {
  const uid = 'mm' + useId().replace(/[^a-zA-Z0-9]/g, '')
  const W = 300, g = m.g.length > 1 ? m.g : [0, 0], T = Math.max(m.t, 600), n = T / 30
  const mx = Math.max(1500, ...g.map(Math.abs)) * 1.05, top = 4, bot = rich ? 20 : axes ? 18 : 4, H = h - top - bot
  const x = (i: number) => (i / n) * W, y = (v: number) => top + H / 2 - (v / mx) * (H / 2)
  const L = lead(m), side = L >= 0 ? 'a' : 'b'
  const pts = g.map((v, i) => [x(i), y(v)] as const)
  // clean (v28+): плавная линия, как на графике страницы матча (Catmull-Rom → кривые Безье)
  const line = !clean ? pts.map(([a, b], i) => `${i ? 'L' : 'M'}${a.toFixed(1)} ${b.toFixed(1)}`).join('')
    : pts.map(([a, b], i) => { if (!i) return `M${a.toFixed(1)} ${b.toFixed(1)}`; const p0 = pts[Math.max(0, i - 2)], p1 = pts[i - 1], p3 = pts[Math.min(pts.length - 1, i + 1)]
        const c1x = p1[0] + (a - p0[0]) / 6, c1y = p1[1] + (b - p0[1]) / 6, c2x = a - (p3[0] - p1[0]) / 6, c2y = b - (p3[1] - p1[1]) / 6
        return `C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${a.toFixed(1)} ${b.toFixed(1)}` }).join('')
  const area = `${line}L${pts[pts.length - 1][0].toFixed(1)} ${y(0)}L0 ${y(0)}Z`
  const ex = pts[pts.length - 1][0], ey = pts[pts.length - 1][1]
  const obj = m.ev.filter((e) => e.kind === 'tower' || e.kind === 'rax' || e.kind === 'rosh')
  const fights = m.ev.filter((e) => e.kind === 'fight')
  // v52: оси — по золоту шаг 1k/2k/5k (линии и подписи справа), по времени 5′ (10′ на длинной карте), текущее время плашкой
  const yStep = [1000, 2000, 5000, 10000].find((s) => mx / s <= 3) ?? 10000
  const yTicks = axes ? Array.from({ length: Math.floor(mx / yStep) }, (_, k) => (k + 1) * yStep).flatMap((v) => [v, -v]) : []
  const tStep = T > 2700 ? 600 : 300
  const tTicks = axes ? Array.from({ length: Math.floor(T / tStep) }, (_, k) => (k + 1) * tStep).filter((s) => noNow || Math.abs(x(s / 30) - ex) > 30) : []
  const kf = (v: number) => (v ? (Math.abs(v) / 1000).toFixed(1) + 'k' : '0')
  return (
    <div className={'mm is-' + side} style={{ height: h }}>
      <svg viewBox={`0 0 ${W} ${h}`} preserveAspectRatio="none" aria-hidden>
        <defs><linearGradient id={uid + 'a'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" className="mm__st0" /><stop offset="1" className="mm__st1" /></linearGradient>
          <linearGradient id={uid + 'b'} x1="0" y1="1" x2="0" y2="0"><stop offset="0" className="mm__st0" /><stop offset="1" className="mm__st1" /></linearGradient></defs>
        {(axes ? yTicks.map((v) => y(v)) : [-.5, .5].map((f) => top + H / 2 + f * H / 2)).map((yy) => <line key={yy} className="map-graph__grid mm__grid" x1="0" x2={W} y1={yy} y2={yy} />)}
        <line className="map-graph__zero mm__zero" x1="0" x2={W} y1={y(0)} y2={y(0)} />
        {rich && [600, 1200, 1800, 2400, 3000].filter((s) => s < T).map((s) => <line key={s} className="mm__vx" x1={x(s / 30)} x2={x(s / 30)} y1={top} y2={top + H} />)}
        {split ? <>{/* v49: выше нуля — перевес Radiant (зелёный), ниже — Dire (красный) */}
          <defs><clipPath id={uid + 'u'}><rect x="0" y="0" width={W} height={y(0)} /></clipPath><clipPath id={uid + 'd'}><rect x="0" y={y(0)} width={W} height={h - y(0)} /></clipPath></defs>
          <g className="mm__half is-a" clipPath={`url(#${uid}u)`}><linearGradient id={uid + 'ua'} x1="0" y1="0" x2="0" y2="1"><stop offset="0" className="mm__st0" /><stop offset="1" className="mm__st1" /></linearGradient>
            <path className="mm__ar" d={area} fill={`url(#${uid}ua)`} /><path className="map-graph__ln mm__ln" d={line} vectorEffect="non-scaling-stroke" /></g>
          <g className="mm__half is-b" clipPath={`url(#${uid}d)`}><linearGradient id={uid + 'db'} x1="0" y1="1" x2="0" y2="0"><stop offset="0" className="mm__st0" /><stop offset="1" className="mm__st1" /></linearGradient>
            <path className="mm__ar" d={area} fill={`url(#${uid}db)`} /><path className="map-graph__ln mm__ln" d={line} vectorEffect="non-scaling-stroke" /></g>
        </> : <>
        <path className={'mm__ar is-' + side} d={area} fill={`url(#${uid}${side})`} />
        <path className={'map-graph__ln mm__ln is-' + side} d={line} vectorEffect="non-scaling-stroke" /></>}
      </svg>
      {!clean && fights.map((e) => <i key={e.id} className={'mm__dm is-' + (e.side ? 'b' : 'a')} style={{ left: `${(x(e.t / 30) / W) * 100}%`, top: y(g[Math.min(g.length - 1, Math.round(e.t / 30))] ?? 0) }} />)}
      <i className={'mm__dot is-' + side} style={{ left: `${(ex / W) * 100}%`, top: ey }} />
      {!noVal && <span className={'mm__val is-' + side} style={{ top: ey }}>{axes ? kf(L) : k1(Math.abs(L))}</span>}
      {rich && <div className="mm__obj">{obj.map((e) => <i key={e.id} className={'is-' + (e.side ? 'b' : 'a')} style={{ left: `${(x(e.t / 30) / W) * 100}%` }}><Icon name={EV_ICON[e.kind]} size={12} /></i>)}</div>}
      {axes && <div className="mm__yax">{[0, ...yTicks].filter((v) => Math.abs(y(v) - ey) > 9).map((v) => <span key={v} style={{ top: y(v) }}>{kf(v)}</span>)}</div>}
      {axes && <div className="mm__tax">{tTicks.map((s) => <span key={s} style={{ left: `${(x(s / 30) / W) * 100}%` }}>{s / 60}′</span>)}
        {!noNow && <span className="mm__tnow" style={{ left: `${(ex / W) * 100}%` }}><i className={'is-' + side} />{clock(m.t)}</span>}</div>}
      {rich && <span className="mg9-now mm__now" style={{ left: `${(ex / W) * 100}%` }}><i />{clock(m.t)}</span>}
    </div>
  )
}

/** Карточка продукта 1:1 (MatchCard v2), справа — what: 'graph' | 'rich' | 'time+graph' */
export function CardMC({ m, now, what }: { m: LM; now: number; what: 'graph' | 'rich' | 'both' }) {
  const fresh = useFresh(m), live = m.state === 'live', on = live || m.state === 'done', t = tourOf(m.tour), tl = img(t.logo), L = lead(m)
  const ch = Math.max(5, Math.min(95, Math.round(50 + L / 300)))
  const COLS = [
    { label: 'Кэф', icon: 'trending' as const, cell: (i: number) => <span>{m.odds[i].toFixed(2)}</span> },
    { label: 'Лайв', icon: null, cell: (i: number) => on ? <span className={(i ? 100 - ch : ch) > 50 ? 'is-hi' : undefined}>{i ? 100 - ch : ch}<small>%</small></span> : nd },
    { label: 'Ценность', icon: null, cell: () => nd },
  ]
  const team = (i: 0 | 1) => { const id = i ? m.b : m.a, s = (DB() as any).teamStats(m.tour, id)
    return <div className={'mc__t' + (win(m, i) < 0 ? ' is-lose' : '')}><span className="mc__n"><EntityTag kind="team" id={id} label={DB().team(id)?.name ?? id} muted={win(m, i) < 0} />{s?.form && <Form size="sm" res={s.form.slice(0, 5).map((f: any) => (f.win ? 'w' : 'l'))} of={5} />}</span><span className="mc__chev"><SIcon name="chevron-right" size={12} /></span></div> }
  const mid = (i: 0 | 1) => { const ld = i ? -L : L
    return <div className="mc__lvd mcx__lvd"><span className={'is-hi' + (fresh?.side === i ? ' mcx__hit' : '')} key={m.k[i]}>{m.k[i]}</span><span>{k1(m.nw[i])}</span><span key={'t' + m.tw[i]} className={fresh?.side === i && fresh.kind !== 'kill' ? 'mcx__hit' : undefined}>{m.tw[i]}</span><span className={ld > 0 ? 'mcx__lead' : undefined}>{ld > 0 ? '+' + k1(ld) : ''}</span></div> }
  const row = (i: 0 | 1) => <>
    {team(i)}
    <div className="mc__d mc__d--sc">{m.state !== 'soon' ? <b className={win(m, i) < 0 ? 'is-lose' : undefined}>{m.series[i]}</b> : nd}</div>
    {on ? mid(i) : <span />}
    {COLS.map((c, j) => <div key={j} className={'mc__d mcx__c' + j}>{c.cell(i)}</div>)}
  </>
  const stt = live ? 'Идёт' : m.state === 'draft' ? 'Драфт' : m.state === 'done' ? 'Завершён' : 'Скоро'
  const tm = live ? `Карта ${m.map} · ${clock(m.t)}` : m.state === 'draft' ? `Карта ${m.map}` : m.state === 'done' ? 'Итог ' + m.series.join(':') : until(m.start! - now)
  const graph = m.state === 'draft' ? <DraftMini m={m} /> : m.state === 'soon' ? <PreBanner m={m} now={now} /> : <MiniMG m={m} rich={what === 'rich'} h={what === 'both' ? 72 : 104} />
  return (
    <article className={'mc mcx mcx--' + what + (live || m.state === 'draft' ? ' is-live' : '') + (fresh ? ' is-flash is-' + (fresh.side ? 'b' : 'a') : '')} tabIndex={0}>
      <div className="mc__l">
        <div className="mc__g mcx__g">
          <div className="mc__h"><span className="mc__tn"><EntityTag kind="tour" id={m.tour} size="s" label={t.short || t.name} pic={tl ? <img className="etag__logo" src={tl} alt="" /> : undefined} /><span className="mc__bo">Bo{m.bo}</span></span><span className="mc__stg">{m.stage}</span></div>
          <div className="mc__lb mc__lb--sk" title="Счёт серии"><SIcon name="skull" size={12} /></div>
          {on ? <div className="mc__lvh mcx__lvh"><span>Убийства</span><span>Золото</span><span>Башни</span><span>Перевес</span></div> : <span />}
          {COLS.map((c, j) => <div key={j} className={'mc__lb mcx__c' + j}>{c.icon && <SIcon name={c.icon} size={12} />}{c.label}</div>)}
          {row(0)}{row(1)}
        </div>
        <div className="mc__ft">
          <span className={'mc__st' + (live || m.state === 'draft' ? ' is-live' : '')}><i />{stt}</span>
          <Button variant="ghost" size="xs" iconOnly title="Напомнить" onClick={stop}><SIcon name="bell-off" /></Button>
          <span className="mc__dt">·</span>
          <span className="mc__tm"><SIcon name="clock" /><span>{tm}</span></span>
          <span className="mc__dt">·</span>
          <Facts m={m} />
          <Button variant="ghost" size="xs" iconOnly title="Трансляция" onClick={stop}><SIcon name="tv" /></Button>
          <Button variant="ghost" size="xs" iconOnly className="mc__ib-x" title="Разбор" onClick={stop}><SIcon name="wand" /></Button>
          <Button variant="ghost" size="xs" iconOnly className="mc__ib-x" title="Чат" onClick={stop}><SIcon name="chat" /></Button>
        </div>
      </div>
      <div className="mc__r mcx__r">
        {what === 'both' && <div className={'mc__w mcx__w' + (live ? ' is-live' : '')}>{live ? <><span className="mc__lv"><i />Идёт</span><b>{clock(m.t)}</b></> : m.state === 'done' ? <b className="is-dim">{m.series.join(':')}</b> : null}</div>}
        {graph}
      </div>
    </article>
  )
}
