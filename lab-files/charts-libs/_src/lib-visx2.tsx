/** v6 · visx под наш дизайн (дирижёр 08.12: «костяк visx оставить, дизайн чуть ближе к нашему»).
 *  Каркас тот же, что v2: шкалы, области, линии, выделение снизу — visx. Вид — наши стили графика (graph-base.css, классы map-graph__*),
 *  подсказка драки — наш компонент FightTip как есть, кнопки масштаба — атом Button, объекты — атом Icon. */
import { useState } from 'react'
import { scaleLinear } from '@visx/scale'
import { Area, LinePath } from '@visx/shape'
import { curveMonotoneX } from '@visx/curve'
import { localPoint } from '@visx/event'
import { Brush } from '@visx/brush'
import { Button } from '@/atoms/Button'
import { Icon } from '@/atoms/Icon'
import { fightsOf, goldAt } from '@/match/data/gold'
import { bldText } from '@/match/data/maps'
import { FightTip } from '@/engine/match/MapGraph/v1/FightTip'
import type { Geo } from '@/engine/match/MapGraph/v1/geometry'
import '@/engine/match/MapGraph/v1/graph-base.css'
import '@/engine/match/MapGraph/v1/MapGraph.css'
import { MAP, DURATION, LIVE, TICKS, goldTo, smoother, yRange, kk, mmss } from './data'
import { useWidth, useLiveNow } from './util'
import { VISX } from './lib-visx'
import type { Kit } from './Lab'

const H = 340, R = 52, TOP = 8, PLOT_B = H - 46, BH = 40, MIN = 120
const k = (v: number) => (Math.abs(v) / 1000).toFixed(1) + 'k'
const dia = (x: number, y: number, q: number) => `M${x},${y - q}L${x + q},${y}L${x},${y + q}L${x - q},${y}Z`

/** brush — полоса выделения снизу (visx Brush); v11 — без неё (дирижёр 08.12: «нижнюю часть убрать»), масштаб — кнопками + − */
export function Gold({ brush = true }: { brush?: boolean }) {
  const [ref, w] = useWidth<HTMLDivElement>()
  const [win, setWin] = useState<[number, number] | null>(null)
  const [sc, setSc] = useState<number | null>(null)
  const [pop, setPop] = useState<number | null>(null)
  /** выделение снизу пересоздаём, только когда масштаб сменили кнопками (иначе оно сбросится посреди протяжки) */
  const [bk, setBk] = useState(0)
  const iw = Math.max(0, w - R)
  /** live: «сейчас» течёт — ряд, драки и объекты до него, ось времени — до него (линия всегда во всю ширину, как у нашего графика) */
  const now = useLiveNow()
  const GOLD = goldTo(now), smoothAt = smoother(GOLD), [Y_MIN, Y_MAX] = yRange(GOLD)
  const FIGHTS = fightsOf(MAP, now), OBJS = MAP.objectives.filter((o) => o.t <= now)
  const [a0, bE] = win ? [win[0], Math.min(win[1], now)] : [0, now]
  const x = scaleLinear({ domain: [a0, bE], range: [0, iw] })
  const y = scaleLinear({ domain: [Y_MIN, Y_MAX], range: [PLOT_B, TOP] })
  const bx = scaleLinear({ domain: [0, now], range: [0, iw] })
  const by = scaleLinear({ domain: [Y_MIN, Y_MAX], range: [BH - 4, 4] })
  const z = y(0), yOn = (s: number) => y(smoothAt(s)), col = (v: number) => (v >= 0 ? 'var(--mg-up)' : 'var(--mg-dn)')
  const vEnd = smoothAt(bE), edge = bE === now
  const zoom = (d: 'in' | 'out' | 'reset') => {
    setBk((n) => n + 1)
    if (d === 'reset') return setWin(null)
    const span = (bE - a0) * (d === 'in' ? 0.6 : 1 / 0.6), mid = sc ?? (a0 + bE) / 2
    if (span >= now) return setWin(null)
    const s = Math.max(MIN, span), a = Math.max(0, Math.min(now - s, mid - s / 2)); setWin([a, a + s])
  }
  // наша подсказка драки ждёт «геометрию» нашего графика — отдаём её из шкал visx
  const geo = { at: (s: number) => goldAt(MAP, s), now, X: (s: number) => x(s), W: iw + R, yOn, plotB: PLOT_B } as unknown as Geo
  if (!w) return <div ref={ref} className="cl-box" />
  const ticks = TICKS.filter((t) => t >= a0 && t <= bE && iw - x(t) > 14 && x(t) > 12)
  const shown = (t: number) => t >= a0 && t <= bE
  return (
    <div ref={ref} className="cl-box">
      <div className="map-graph cl-v6" onMouseLeave={() => { setSc(null); setPop(null) }}>
        <svg width={w} height={H}>
          <defs>
            <clipPath id="v6-u"><rect x={0} y={0} width={iw} height={z} /></clipPath>
            <clipPath id="v6-d"><rect x={0} y={z} width={iw} height={H} /></clipPath>
            <clipPath id="v6-in"><rect x={0} y={0} width={iw} height={H} /></clipPath>
            <linearGradient id="v6-gu" gradientUnits="userSpaceOnUse" x1={0} y1={TOP} x2={0} y2={z}><stop offset={0} className="cl-v6__gu" stopOpacity={0.22} /><stop offset={1} className="cl-v6__gu" stopOpacity={0} /></linearGradient>
            <linearGradient id="v6-gd" gradientUnits="userSpaceOnUse" x1={0} y1={PLOT_B} x2={0} y2={z}><stop offset={0} className="cl-v6__gd" stopOpacity={0.22} /><stop offset={1} className="cl-v6__gd" stopOpacity={0} /></linearGradient>
            {sc != null && <clipPath id="v6-r"><rect x={x(sc)} y={0} width={w} height={H} /></clipPath>}
          </defs>
          {/* сетка и шкала справа — как у нас: редкие точки, подписи моно */}
          {y.ticks(6).map((v) => <g key={v}>
            {v !== 0 && <line className="map-graph__grid" x1={0} x2={iw} y1={y(v)} y2={y(v)} />}
            <text x={iw + 8} y={y(v) + 4}>{v ? k(v) : '0'}</text>
          </g>)}
          <line className="map-graph__zero" x1={0} x2={iw} y1={z} y2={z} />
          {ticks.map((t) => <g key={t}>
            <line className="map-graph__ph" x1={x(t)} x2={x(t)} y1={H - 19} y2={H - 15} />
            {Math.abs(x(t) - x(sc ?? now)) > 30 && <text className="map-graph__tx" x={x(t)} y={H - 5} textAnchor="middle">{Math.round(t / 60)}'</text>}
          </g>)}
          <g clipPath="url(#v6-in)">
            {/* visx: области и линии; раскраска выше / ниже нуля — обрезкой, заливка — нашим градиентом */}
            <Area data={GOLD} x={(d) => x(d.t)} y0={z} y1={(d) => y(d.v)} curve={curveMonotoneX} fill="url(#v6-gu)" clipPath="url(#v6-u)" />
            <Area data={GOLD} x={(d) => x(d.t)} y0={z} y1={(d) => y(d.v)} curve={curveMonotoneX} fill="url(#v6-gd)" clipPath="url(#v6-d)" />
            <g className={sc != null ? 'map-graph__dim' : undefined}>
              <LinePath data={GOLD} x={(d) => x(d.t)} y={(d) => y(d.v)} curve={curveMonotoneX} className="map-graph__ln cl-v6__up" clipPath="url(#v6-u)" />
              <LinePath data={GOLD} x={(d) => x(d.t)} y={(d) => y(d.v)} curve={curveMonotoneX} className="map-graph__ln cl-v6__dn" clipPath="url(#v6-d)" />
            </g>
            {/* наведение: справа от курсора гаснет */}
            {sc != null && <>
              <rect className="map-graph__shade" x={x(sc)} y={TOP - 4} width={Math.max(0, iw - x(sc))} height={PLOT_B - TOP + 4} />
              <LinePath data={GOLD} x={(d) => x(d.t)} y={(d) => y(d.v)} curve={curveMonotoneX} className="map-graph__ln map-graph__ln--off" clipPath="url(#v6-r)" />
            </>}
          </g>
          {edge && <line className="map-graph__now" x1={0} x2={iw} y1={y(vEnd)} y2={y(vEnd)} style={{ stroke: col(vEnd) }} />}
          {/* слой наведения — под ромбами, чтобы ромбы ловили мышь */}
          <rect x={0} y={0} width={iw} height={PLOT_B} fill="transparent"
            onMouseMove={(e) => { const p = localPoint(e); if (p) setSc(Math.round(Math.max(a0, Math.min(bE, x.invert(p.x))))) }} />
          {/* драки — наши ромбы под полем с числом, пунктир к точке на линии */}
          {FIGHTS.map((f, i) => { const t0 = f.ds[0].t; if (!shown(t0)) return null
            const X = x(t0), yy = PLOT_B + 14, n = f.ds.length, kR = f.ds.filter((q) => !q.rad).length, sh = kR / n, r = n === 1 ? 4.5 : 7 + Math.min(n, 6) * 0.9, yl = yOn(t0), on = pop === i, R2 = r + 2
            return <g key={i} className={'map-graph__dm' + (on ? ' is-on' : '')} onMouseEnter={() => { setPop(i); setSc(null) }} onMouseLeave={() => setPop(null)}>
              <line className="map-graph__dm-st" x1={X} x2={X} y1={yy - R2 - 2} y2={yl + 3} />
              <circle className="map-graph__dm-pt" cx={X} cy={yl} style={{ fill: sc != null && t0 > sc ? 'var(--w-hover)' : col(smoothAt(t0)) }} />
              <circle className="map-graph__dm-hit" cx={X} cy={yy} r={16} />
              {on && n > 1 && <defs><linearGradient id={'v6f' + i} gradientUnits="userSpaceOnUse" x1={X - R2} y1={0} x2={X + R2} y2={0}><stop offset={sh.toFixed(3)} className="cl-v6__gu" /><stop offset={sh.toFixed(3)} className="cl-v6__gd" /></linearGradient></defs>}
              <path className="map-graph__dm-d" d={dia(X, yy, n > 1 ? R2 : r)} style={{ fill: on && n > 1 ? `url(#v6f${i})` : 'var(--w-hover)' }} />
              {n > 1 && <text className="map-graph__dm-n" x={X} y={yy + 3.4} textAnchor="middle">{n}</text>}
            </g> })}
          {sc != null && <>
            <line className="map-graph__cx" x1={x(sc)} x2={x(sc)} y1={TOP - 4} y2={PLOT_B} />
            <line className="map-graph__cy" x1={0} x2={iw} y1={yOn(sc)} y2={yOn(sc)} />
            <circle className="map-graph__cp" cx={x(sc)} cy={yOn(sc)} r={5} style={{ fill: col(smoothAt(sc)) }} />
          </>}
        </svg>
        {/* башни, казармы, Рошан — наши значки у низа поля */}
        {OBJS.filter((o) => shown(o.t)).map((o, i) => (
          <span key={i} className={'map-graph__ob' + (o.kind === 'roshan' ? ' is-rosh' : o.radiantLost ? ' is-dn' : ' is-up')} style={{ left: x(o.t), top: PLOT_B - 9 }}
            title={(o.kind === 'roshan' ? 'Рошан' : bldText(o.label)) + ' · ' + Math.floor(o.t / 60) + '′'}>
            <Icon name={o.kind === 'roshan' ? 'roshan' : o.rax ? 'barracks' : 'tower'} size={12} />
          </span>
        ))}
        {sc != null && <div className="map-graph__tag map-graph__tag--n num" style={{ top: yOn(sc), left: iw + 2 }}>{k(smoothAt(sc))}</div>}
        <div className={'map-graph-now num' + (LIVE && now < DURATION ? ' is-live' : '') + (sc != null ? ' is-at' : '')} style={{ left: Math.min(Math.max(x(sc ?? bE), 34), iw - 34), top: H - 10 }}>{LIVE && now < DURATION && sc == null && <i />}{mmss(sc ?? bE)}</div>
        {edge && <>
          <div className={'map-graph__end' + (LIVE && now < DURATION ? ' is-live' : '')} style={{ left: x(now), top: y(vEnd), ['--c' as string]: col(vEnd) }} />
          <div className="map-graph__tag num" style={{ top: y(vEnd), left: iw + 2, background: col(vEnd) }}>{k(vEnd)}</div>
        </>}
        <div className="map-graph__zc">
          <Button variant="ghost" size="s" icon="plus" title="Приблизить" aria-label="Приблизить" disabled={bE - a0 <= MIN + 1} onClick={() => zoom('in')} />
          <Button variant="ghost" size="s" icon="minus" title="Отдалить" aria-label="Отдалить" disabled={!win} onClick={() => zoom('out')} />
        </div>
        {pop != null && <FightTip map={MAP} fight={FIGHTS[pop]} g={geo} />}
      </div>
      {/* visx: выделение области — потяни, чтобы приблизить; клик — назад */}
      {brush && <svg width={iw} height={BH} className="cl-v6__brush">
        <Area data={GOLD} x={(d) => bx(d.t)} y0={by(0)} y1={(d) => by(d.v)} curve={curveMonotoneX} className="cl-v6__mini" />
        <Brush key={bk} xScale={bx} yScale={by} width={iw} height={BH} handleSize={8} resizeTriggerAreas={['left', 'right']} brushDirection="horizontal"
          initialBrushPosition={win ? { start: { x: bx(win[0]) }, end: { x: bx(win[1]) } } : undefined}
          onChange={(b) => { if (b && b.x1 - b.x0 > MIN) setWin([b.x0, b.x1]) }} onClick={() => { setWin(null); setBk((n) => n + 1) }} useWindowMoveEvents
          selectedBoxStyle={{ fill: 'var(--w-white-8)', stroke: 'var(--w-white-27)' }} />
      </svg>}
    </div>
  )
}

export const VISX2: Kit = {
  ...VISX,
  name: 'visx под наш дизайн',
  meta: 'Тот же visx (MIT, ≈ 30–40 KB gzip) · вид — наши стили графика и атомы',
  note: 'Каркас visx: шкалы, области, линии, выделение снизу. Наше поверх: сетка точками, градиентная заливка, ромбы драк с числом и наша подсказка драки (FightTip как есть), значки башен и Рошана, метка значения справа, плашка времени, затемнение справа от курсора, кнопки + − атомом. Простые графики — как в v2.',
  Gold: () => <Gold />,
}
