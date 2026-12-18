/** Мини-график перевеса по золоту в карточке, v3 — на модели данных (ui/src/engine/schedule/model.ts). Вид — как v2 (тот же CSS).
 *  Отличия от v2 (задание GoatScout, G07 / UX-17): точки — с их временем из входа, шаг не предполагаем; строки карточки идут в порядке серии,
 *  поэтому ноль и цвет — по сторонам текущей карты: верх графика — команда первой строки (зелёный, если она Radiant; красный, если Dire).
 *  Значки башен, бараков и Рошана — из событий карты, по ID команды. Нет точек — график не рисуем (решает карточка). */
import { useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { scaleLinear } from '@visx/scale'
import { Area, LinePath } from '@visx/shape'
import { curveMonotoneX } from '@visx/curve'
import { Icon } from '@/atoms/Icon'
import '../v2/MiniGraph.css'

/** место справа под подписи золота · снизу под минуты · поле сверху */
const AX = 20, BOT = 16, TOP = 4
const kf = (v: number) => { if (!v) return '0'; const x = Math.abs(v) / 1000; return (Number.isInteger(x) ? String(x) : x.toFixed(1)) + 'k' }

export type GraphEvent = { id: string; clock: number; kind: 'tower' | 'rax' | 'rosh'; top: boolean; title: string; /** свой значок события (LoL: дракон, Барон) */ icon?: ReactNode }
export type MiniGraphProps = {
  /** перевес команды первой строки (+ — она впереди) с временем точки, с, по возрастанию */
  points: { clock: number; lead: number }[]
  /** время карты сейчас, с */
  clock: number
  /** первая строка — Radiant (зелёный верх) или Dire (красный верх) */
  topSide: 'radiant' | 'dire'
  events: GraphEvent[]
}

export function MiniGraph(p: MiniGraphProps) {
  const ref = useRef<HTMLDivElement>(null), [box, setBox] = useState<{ w: number; h: number; z: number } | null>(null)
  // ноль графика — на разделителе строк команд в той же карточке; вне карточки (Storybook) — посередине
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return
    const card = el.closest('.live-card')
    const f = () => { const r0z = el.getBoundingClientRect(), k = r0z.width / (el.offsetWidth || 1) || 1, r0 = { width: r0z.width / k, height: r0z.height / k }, r = card?.querySelectorAll('.live-card-team')
      const z = r && r.length > 1 ? ((r[0].getBoundingClientRect().bottom + r[1].getBoundingClientRect().top) / 2 - r0z.top) / k : (r0.height - BOT + TOP) / 2
      const ok = z > 24 && z < r0.height - BOT - 24   // график под матчем (телефон, планшет): черты команд рядом нет — ноль посередине
      setBox({ w: Math.floor(r0.width), h: Math.floor(r0.height), z: Math.round(ok ? z : (r0.height - BOT + TOP) / 2) }) }
    const ro = new ResizeObserver(f); ro.observe(card ?? el); f(); return () => ro.disconnect()
  }, [])
  return <div ref={ref} className="card-graph">{box && box.h > 40 && <Plot {...p} {...box} />}</div>
}

function Plot({ points, clock, topSide, events, w, h, z }: MiniGraphProps & { w: number; h: number; z: number }) {
  const uid = 'cg' + useId().replace(/[^a-zA-Z0-9]/g, '')
  // классы CSS v2: «a» — Radiant (зелёный), «b» — Dire (красный)
  const up = topSide === 'radiant' ? 'a' : 'b', down = up === 'a' ? 'b' : 'a'
  // одна точка — только она (точку {0, 0} не придумываем, G07); точек нет — ровная нулевая линия
  const G = points.length > 1 ? points.map((d) => ({ s: d.clock, v: d.lead })) : points.length ? [{ s: points[0].clock, v: points[0].lead }, { s: points[0].clock, v: points[0].lead }] : [{ s: 0, v: 0 }, { s: Math.max(1, clock), v: 0 }]
  const iw = Math.max(0, w - AX), T = Math.max(clock, G[G.length - 1].s, 600)
  const mx = Math.max(1500, ...G.map((d) => Math.abs(d.v))) * 1.05, half = Math.max(8, Math.min(z - TOP, h - BOT - z))
  const x = scaleLinear({ domain: [0, T], range: [0, iw] }), y = scaleLinear({ domain: [-mx, mx], range: [z + half, z - half] })
  const end = G[G.length - 1], side = end.v >= 0 ? up : down
  const yStep = [1000, 2000, 5000, 10000].find((s) => mx / s <= 3) ?? 10000
  const yTicks = Array.from({ length: Math.floor(mx / yStep) }, (_, k) => (k + 1) * yStep).flatMap((v) => [v, -v])
  const tStep = [600, 300, 180, 120, 60].find((st) => Math.floor(T / st) >= 3) ?? 60
  const tTicks = Array.from({ length: Math.floor(T / tStep) }, (_, k) => (k + 1) * tStep)
  // значки отходят от подписи минуты; наехавшие — одной группой вплотную в ряд (значок 10 + зазор 1) — как v2
  const off = (px: number) => { for (const st of tTicks) { const d = px - x(st); if (Math.abs(d) < 18) return x(st) + (d < 0 ? -18 : 18) } return px }
  const grp: { px: number; es: GraphEvent[] }[] = []
  ;[...events].sort((a, b) => a.clock - b.clock).forEach((e) => {
    const px = off(x(e.clock)), L = grp[grp.length - 1]
    if (L && Math.abs(px - L.px) < (L.es.length * 11) / 2 + 6) { L.es.push(e); L.px = off(L.px) } else grp.push({ px, es: [e] })
  })
  grp.forEach((g) => { const hw = (g.es.length * 11 - 1) / 2; for (const st of tTicks) { const d = g.px - x(st); if (Math.abs(d) < 13 + hw) { g.px = x(st) + (d < 0 ? -1 : 1) * (13 + hw); break } } })
  const halfOf = (cls: string, clip: 'u' | 'd', from: number) => <g className={'card-graph__half is-' + cls} clipPath={`url(#${uid + clip})`}>
    <linearGradient id={uid + 'g' + clip} gradientUnits="userSpaceOnUse" x1={0} y1={from} x2={0} y2={z}><stop offset="0" className="card-graph__st0" /><stop offset="1" className="card-graph__st1" /></linearGradient>
    <Area data={G} x={(d) => x(d.s)} y0={z} y1={(d) => y(d.v)} curve={curveMonotoneX} fill={`url(#${uid + 'g' + clip})`} />
    <LinePath data={G} x={(d) => x(d.s)} y={(d) => y(d.v)} curve={curveMonotoneX} className="card-graph__ln" />
  </g>
  return (
    <div className={'card-graph__plot is-' + side} style={{ height: h }}>
      <svg width={iw} height={h} aria-hidden>
        <defs><clipPath id={uid + 'u'}><rect x={0} y={0} width={iw} height={z} /></clipPath><clipPath id={uid + 'd'}><rect x={0} y={z} width={iw} height={h - z} /></clipPath></defs>
        {yTicks.map((v) => <line key={v} className="card-graph__grid" x1={0} x2={iw} y1={y(v)} y2={y(v)} />)}
        <line className="card-graph__zero" x1={0} x2={iw} y1={z} y2={z} />
        {halfOf(up, 'u', z - half)}{halfOf(down, 'd', z + half)}
      </svg>
      {grp.map(({ px, es }) => <span key={es[0].id} className="card-graph__ob" style={{ left: px, top: h - BOT / 2 }} title={es.map((e) => e.title).join('\n')}>
        {es.map((e) => <span key={e.id} className={'card-graph__ic is-' + (e.kind === 'rosh' ? 'r' : e.top ? up : down)}>
          {e.icon ?? <Icon name={e.kind === 'rax' ? 'barracks' : e.kind === 'rosh' ? 'roshan' : 'tower'} size={10} />}</span>)}</span>)}
      <i className={'card-graph__dot is-' + side} style={{ left: x(end.s), top: y(end.v) }} />
      <div className="card-graph__yax">{[0, ...yTicks].filter((v) => Math.abs(y(v) - y(end.v)) > 9).map((v) => <span key={v} className="num" style={{ top: y(v) }}>{kf(v)}</span>)}</div>
      <div className="card-graph__tax">{tTicks.map((s) => <span key={s} className="num" style={{ left: x(s) }}>{s / 60}′</span>)}</div>
    </div>
  )
}
