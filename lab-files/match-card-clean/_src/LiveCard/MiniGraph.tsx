/** Мини-график перевеса по золоту в карточке — на visx (шкалы, области, линии), вид — наш: выше нуля — Radiant (зелёный), ниже — Dire (красный), плавная линия, точка на конце.
 *  Ноль — ровно на центральной линии карточки (разделитель команд слева), шкала вверх и вниз от него одинаковая.
 *  Справа подписи золота «5k» (место 20), снизу минуты — всегда не меньше 3 меток (шаг 10′ / 5′ / 3′ / 2′ / 1′).
 *  Башни и бараки (просьба начальника, созвон 07.12) — значками в строке минут, в момент сноса, цветом взявшей стороны; значок не закрывает минуту — отходит в сторону;
 *  наехавшие друг на друга — ромбом с числом, наведение — что и когда. ‼️ События — из примера (m.ev), у настоящих матчей — из objectives OpenDota. */
import { useId, useLayoutEffect, useRef, useState } from 'react'
import { scaleLinear } from '@visx/scale'
import { Area, LinePath } from '@visx/shape'
import { curveMonotoneX } from '@visx/curve'
import { Icon } from '@/atoms/Icon'
import { t } from '@/i18n'
import { type LiveMatch, type Ev, lead, clock, short } from '@/engine/schedule/liveData'
import './MiniGraph.css'

/** место справа под подписи золота · снизу под минуты · поле сверху */
const AX = 20, BOT = 16, TOP = 4
const kf = (v: number) => { if (!v) return '0'; const x = Math.abs(v) / 1000; return (Number.isInteger(x) ? String(x) : x.toFixed(1)) + 'k' }

export function MiniGraph({ m }: { m: LiveMatch }) {
  const ref = useRef<HTMLDivElement>(null), [box, setBox] = useState<{ w: number; h: number; z: number } | null>(null)
  // ноль графика — на разделителе строк команд в той же карточке
  useLayoutEffect(() => {
    const el = ref.current, card = el?.closest('.live-card'); if (!el || !card) return
    const f = () => { const r = card.querySelectorAll('.live-card-team'); if (r.length < 2) return
      const p = el.getBoundingClientRect(), a = r[0].getBoundingClientRect(), b = r[1].getBoundingClientRect()
      setBox({ w: Math.floor(p.width), h: Math.floor(p.height), z: Math.round((a.bottom + b.top) / 2 - p.top) }) }
    const ro = new ResizeObserver(f); ro.observe(card); f(); return () => ro.disconnect()
  }, [])
  return <div ref={ref} className="card-graph">{box && box.h > 40 && <Plot m={m} {...box} />}</div>
}

function Plot({ m, w, h, z }: { m: LiveMatch; w: number; h: number; z: number }) {
  const uid = 'cg' + useId().replace(/[^a-zA-Z0-9]/g, '')
  const iw = Math.max(0, w - AX), T = Math.max(m.t, 600)
  const G = (m.g.length > 1 ? m.g : [0, 0]).map((v, i) => ({ s: Math.min(i * 30, m.t || 30), v }))
  const mx = Math.max(1500, ...G.map((d) => Math.abs(d.v))) * 1.05, half = Math.max(8, Math.min(z - TOP, h - BOT - z))
  const x = scaleLinear({ domain: [0, T], range: [0, iw] }), y = scaleLinear({ domain: [-mx, mx], range: [z + half, z - half] })
  const side = lead(m) >= 0 ? 'a' : 'b', end = G[G.length - 1]
  const yStep = [1000, 2000, 5000, 10000].find((s) => mx / s <= 3) ?? 10000
  const yTicks = Array.from({ length: Math.floor(mx / yStep) }, (_, k) => (k + 1) * yStep).flatMap((v) => [v, -v])
  const tStep = [600, 300, 180, 120, 60].find((st) => Math.floor(T / st) >= 3) ?? 60
  const tTicks = Array.from({ length: Math.floor(T / tStep) }, (_, k) => (k + 1) * tStep)
  // значки: отходят от подписи минуты на 18 от её центра; ближе 12 друг к другу — один ромб с числом
  const off = (px: number) => { for (const st of tTicks) { const d = px - x(st); if (Math.abs(d) < 18) return x(st) + (d < 0 ? -18 : 18) } return px }
  const grp: { px: number; es: Ev[] }[] = []
  m.ev.filter((e) => e.kind === 'tower' || e.kind === 'rax').sort((a, b) => a.t - b.t).forEach((e) => {
    const px = off(x(e.t)), L = grp[grp.length - 1]
    if (L && Math.abs(px - L.px) < 12) { L.es.push(e); L.px = off(L.px) } else grp.push({ px, es: [e] })
  })
  const evText = (e: Ev) => (e.text || `${short(e.side ? m.b : m.a)} ${t('schedule:liveCard.feed.did.' + e.kind)}`) + ' · ' + clock(e.t)
  const half2 = (s: 'a' | 'b', from: number) => <g className={'card-graph__half is-' + s} clipPath={`url(#${uid + s})`}>
    <linearGradient id={uid + 'g' + s} gradientUnits="userSpaceOnUse" x1={0} y1={from} x2={0} y2={z}><stop offset="0" className="card-graph__st0" /><stop offset="1" className="card-graph__st1" /></linearGradient>
    <Area data={G} x={(d) => x(d.s)} y0={z} y1={(d) => y(d.v)} curve={curveMonotoneX} fill={`url(#${uid + 'g' + s})`} />
    <LinePath data={G} x={(d) => x(d.s)} y={(d) => y(d.v)} curve={curveMonotoneX} className="card-graph__ln" />
  </g>
  return (
    <div className={'card-graph__plot is-' + side} style={{ height: h }}>
      <svg width={iw} height={h} aria-hidden>
        <defs><clipPath id={uid + 'a'}><rect x={0} y={0} width={iw} height={z} /></clipPath><clipPath id={uid + 'b'}><rect x={0} y={z} width={iw} height={h - z} /></clipPath></defs>
        {yTicks.map((v) => <line key={v} className="card-graph__grid" x1={0} x2={iw} y1={y(v)} y2={y(v)} />)}
        <line className="card-graph__zero" x1={0} x2={iw} y1={z} y2={z} />
        {half2('a', z - half)}{half2('b', z + half)}
      </svg>
      {grp.map(({ px, es }) => { const one = es.length === 1, sd = es.every((e) => e.side === es[0].side) ? (es[0].side ? 'b' : 'a') : 'm'
        return <span key={es[0].id} className={'card-graph__ob is-' + sd + (one ? '' : ' card-graph__ob--n')} style={{ left: px, top: h - BOT / 2 }} title={es.map(evText).join('\n')}>
          {one ? <Icon name={es[0].kind === 'rax' ? 'barracks' : 'tower'} size={10} /> : <b className="num">{es.length}</b>}</span> })}
      <i className={'card-graph__dot is-' + side} style={{ left: x(end.s), top: y(end.v) }} />
      <div className="card-graph__yax">{[0, ...yTicks].filter((v) => Math.abs(y(v) - y(end.v)) > 9).map((v) => <span key={v} className="num" style={{ top: y(v) }}>{kf(v)}</span>)}</div>
      <div className="card-graph__tax">{tTicks.map((s) => <span key={s} className="num" style={{ left: x(s) }}>{s / 60}′</span>)}</div>
    </div>
  )
}
