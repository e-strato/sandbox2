/** ЛАБА «(B) Карточка — чистовой вид» v12 (дирижёр 09.12): мини-график на visx — каркас как в лабе «(B) Графики в библиотеках» v11
 *  (шкалы, области, линии — visx; вид — наш, классы live-graph__* из MiniGraph v1). Отличия от MiniGraph v1:
 *  — ноль стоит ровно на центральной линии карточки (разделитель команд слева), шкала вверх и вниз одинаковая от него;
 *  — башни и бараки — значками внизу, в строке минут (v13, дирижёр 09.12: «снизу, где время»; v15 — минуты не прячутся, значок отходит в сторону), в момент, когда их снесли, цветом взявшей стороны (просьба начальника, созвон 07.12).
 *  ‼️ События — из примера (m.ev, последние 40), у настоящих матчей появятся из objectives OpenDota. */
import { useEffect, useLayoutEffect, useRef, useState, useId } from 'react'
import { scaleLinear } from '@visx/scale'
import { Area, LinePath } from '@visx/shape'
import { curveMonotoneX } from '@visx/curve'
import { Icon } from '@/atoms/Icon'
import { type LiveMatch, lead, clock } from '@/engine/schedule/liveData'
import { t } from '@/i18n'
import { HL } from './Foot'
import '@/engine/schedule/LiveCard/MiniGraph/v1/MiniGraph.css'
import './MiniGraphVx.css'

/** v31–v32 (дирижёр 09.12, просьба начальника): подписи золота без «.0» — «5k» (v31) или просто «5» (v32, ?yk=0); место справа под них — вдвое меньше (40 → 20) */
const YK = new URLSearchParams(location.search).get('yk') !== '0'
const AX = 20, BOT = 16, TOP = 4
const kf = (v: number) => { if (!v) return '0'; const x = Math.abs(v) / 1000; return (Number.isInteger(x) ? String(x) : x.toFixed(1)) + (YK ? 'k' : '') }

export function MiniGraphVx({ m }: { m: LiveMatch }) {
  const ref = useRef<HTMLDivElement>(null), [box, setBox] = useState<{ w: number; h: number; z: number } | null>(null)
  useLayoutEffect(() => { const el = ref.current, card = el?.closest('.live-card'); if (!el || !card) return
    const f = () => { const r = card.querySelectorAll('.live-card-team'); if (r.length < 2) return
      const p = el.getBoundingClientRect(), a = r[0].getBoundingClientRect(), b = r[1].getBoundingClientRect()
      setBox({ w: Math.floor(p.width), h: Math.floor(p.height), z: Math.round((a.bottom + b.top) / 2 - p.top) }) }
    const ro = new ResizeObserver(f); ro.observe(card); f(); return () => ro.disconnect() }, [])
  return <div ref={ref} className="live-graph live-graph--fill mgx">{box && box.h > 40 && <Plot m={m} {...box} />}</div>
}

function Plot({ m, w, h, z }: { m: LiveMatch; w: number; h: number; z: number }) {
  const uid = 'gx' + useId().replace(/[^a-zA-Z0-9]/g, '')
  // v20: наведение на плашку события внизу карточки — черта в этот момент на графике
  const [hl, setHl] = useState<number | null>(null)
  useEffect(() => { const f = (e: Event) => { const d = (e as CustomEvent).detail; if (d.id === m.id) setHl(d.t) }; addEventListener(HL, f); return () => removeEventListener(HL, f) }, [m.id])
  const iw = Math.max(0, w - AX), T = Math.max(m.t, 600)
  const G = (m.g.length > 1 ? m.g : [0, 0]).map((v, i) => ({ s: Math.min(i * 30, m.t || 30), v }))
  const mx = Math.max(1500, ...G.map((d) => Math.abs(d.v))) * 1.05, half = Math.max(8, Math.min(z - TOP, h - BOT - z))
  const x = scaleLinear({ domain: [0, T], range: [0, iw] }), y = scaleLinear({ domain: [-mx, mx], range: [z + half, z - half] })
  const side = lead(m) >= 0 ? 'a' : 'b', end = G[G.length - 1]
  const yStep = [1000, 2000, 5000, 10000].find((s) => mx / s <= 3) ?? 10000
  const yTicks = Array.from({ length: Math.floor(mx / yStep) }, (_, k) => (k + 1) * yStep).flatMap((v) => [v, -v])
  // v15 (дирижёр 09.12): минуты не прячем никогда, их хотя бы 3 — шаг 10′ / 5′ / 3′ / 2′, самый крупный, что даёт 3 метки
  const tStep = [600, 300, 180, 120, 60].find((st) => Math.floor(T / st) >= 3) ?? 60, tTicks = Array.from({ length: Math.floor(T / tStep) }, (_, k) => (k + 1) * tStep)
  // башни и бараки — по событиям карты; бараки поверх башен, если совпали по времени
  const obj = m.ev.filter((e) => e.kind === 'tower' || e.kind === 'rax').sort((a, b) => (a.kind === 'rax' ? 1 : 0) - (b.kind === 'rax' ? 1 : 0))
  // v14 (дирижёр 09.12): значки, что наезжают друг на друга (ближе 12 px), — одним ромбом с числом; наведение — список
  // v15: значок не прячет минуту — отходит от её подписи в сторону (на 18 px от центра подписи), уже потом наехавшие сливаются в ромб
  const off = (px: number) => { for (const st of tTicks) { const d = px - x(st); if (Math.abs(d) < 18) return x(st) + (d < 0 ? -18 : 18) } return px }
  const grp: { px: number; es: typeof obj }[] = []
  obj.slice().sort((a, b) => a.t - b.t).forEach((e) => { const px = off(x(e.t)), L = grp[grp.length - 1]
    if (L && Math.abs(px - L.px) < 12) { L.es.push(e); L.px = off(L.px) } else grp.push({ px, es: [e] }) })
  const halfPath = (s: 'a' | 'b', clip: string, grad: string, from: number, to: number) => <g className={'live-graph__half is-' + s} clipPath={`url(#${clip})`}>
    <linearGradient id={grad} gradientUnits="userSpaceOnUse" x1={0} y1={from} x2={0} y2={to}><stop offset="0" className="live-graph__st0" /><stop offset="1" className="live-graph__st1" /></linearGradient>
    <Area data={G} x={(d) => x(d.s)} y0={z} y1={(d) => y(d.v)} curve={curveMonotoneX} fill={`url(#${grad})`} />
    <LinePath data={G} x={(d) => x(d.s)} y={(d) => y(d.v)} curve={curveMonotoneX} className="live-graph__ln" /></g>
  return (
    <div className={'live-graph__plot is-' + side} style={{ height: h }}>
      <svg width={iw} height={h} aria-hidden>
        <defs><clipPath id={uid + 'u'}><rect x={0} y={0} width={iw} height={z} /></clipPath><clipPath id={uid + 'd'}><rect x={0} y={z} width={iw} height={h - z} /></clipPath></defs>
        {yTicks.map((v) => <line key={v} className="live-graph__grid" x1={0} x2={iw} y1={y(v)} y2={y(v)} />)}
        <line className="live-graph__zero" x1={0} x2={iw} y1={z} y2={z} />
        {halfPath('a', uid + 'u', uid + 'ga', z - half, z)}
        {halfPath('b', uid + 'd', uid + 'gb', z + half, z)}
        {hl != null && <line className="mgx__hl" x1={x(hl)} x2={x(hl)} y1={TOP} y2={h - BOT} />}
      </svg>
      {grp.map(({ px, es: g }) => { const one = g.length === 1, sd = g.every((e) => e.side === g[0].side) ? (g[0].side ? 'b' : 'a') : 'm'
        return <span key={g[0].id} className={'mgx__ob is-' + sd + (one ? '' : ' mgx__ob--n')} style={{ left: px, top: h - BOT / 2 }} title={g.map((e) => e.text + ' · ' + clock(e.t)).join('\n')}>
          {one ? <Icon name={g[0].kind === 'rax' ? 'barracks' : 'tower'} size={10} /> : <b className="num">{g.length}</b>}</span> })}
      <i className={'live-graph__dot is-' + side} style={{ left: x(end.s), top: y(end.v) }} />
      <div className="live-graph__yax">{[0, ...yTicks].filter((v) => Math.abs(y(v) - y(end.v)) > 9).map((v) => <span key={v} className="num" style={{ top: y(v) }}>{kf(v)}</span>)}</div>
      <div className="live-graph__tax" aria-label={t('schedule:liveCard.graph')}>{tTicks.map((s) => <span key={s} className="num" style={{ left: x(s) }}>{s / 60}′</span>)}</div>
    </div>
  )
}
