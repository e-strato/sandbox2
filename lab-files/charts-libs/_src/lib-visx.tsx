/** visx (Airbnb, MIT): шкалы, оси, сетка, фигуры, выделение — кусками; рисует React в SVG, красим CSS-токенами */
import { useMemo, useState } from 'react'
import { scaleLinear } from '@visx/scale'
import { Area, LinePath, Bar, Line, Pie } from '@visx/shape'
import { AxisBottom, AxisRight } from '@visx/axis'
import { GridRows } from '@visx/grid'
import { Group } from '@visx/group'
import { curveMonotoneX, curveLinear } from '@visx/curve'
import { localPoint } from '@visx/event'
import { Brush } from '@visx/brush'
import { HeroIcon } from '@/atoms/HeroIcon'
import { GOLD, GOLD10, FIGHTS, OBJS, DURATION, Y_MIN, Y_MAX, TICKS, SPARK, CURVE, WINRATE, HEROES, kk, mm, mmss, type GoldPoint } from './data'
import { useWidth, radWon } from './util'
import type { Kit } from './Lab'

const M = { l: 8, r: 52, t: 12, b: 28 }, H = 320, BH = 44

function Gold() {
  const [ref, w] = useWidth<HTMLDivElement>()
  const [win, setWin] = useState<[number, number] | null>(null)
  const [hov, setHov] = useState<GoldPoint | null>(null)
  const iw = Math.max(0, w - M.l - M.r), ih = H - M.t - M.b
  const x = useMemo(() => scaleLinear({ domain: win ?? [0, DURATION], range: [0, iw] }), [win, iw])
  const y = useMemo(() => scaleLinear({ domain: [Y_MIN, Y_MAX], range: [ih, 0] }), [ih])
  const bx = useMemo(() => scaleLinear({ domain: [0, DURATION], range: [0, iw] }), [iw])
  const by = useMemo(() => scaleLinear({ domain: [Y_MIN, Y_MAX], range: [BH - 4, 4] }), [])
  const y0 = y(0)
  const ticks = TICKS.filter((t) => { const [a, b] = x.domain(); return t >= a && t <= b })
  const move = (e: React.MouseEvent<SVGRectElement>) => {
    const p = localPoint(e); if (!p) return
    const t = x.invert(p.x - M.l), i = Math.max(0, Math.min(GOLD10.length - 1, Math.round(t / 10)))
    setHov(GOLD10[i])
  }
  if (!w) return <div ref={ref} className="cl-box" />
  return (
    <div ref={ref} className="cl-box cl-visx">
      <svg width={w} height={H}>
        <defs>
          <clipPath id="vx-up"><rect x={0} y={0} width={iw} height={y0} /></clipPath>
          <clipPath id="vx-dn"><rect x={0} y={y0} width={iw} height={ih - y0} /></clipPath>
          <clipPath id="vx-in"><rect x={0} y={0} width={iw} height={ih} /></clipPath>
        </defs>
        <Group left={M.l} top={M.t}>
          <GridRows scale={y} width={iw} numTicks={6} className="cl-visx__grid" />
          <Group clipPath="url(#vx-in)">
            <Area data={GOLD} x={(d) => x(d.t)} y0={y0} y1={(d) => y(d.v)} curve={curveMonotoneX} className="cl-visx__up" clipPath="url(#vx-up)" />
            <Area data={GOLD} x={(d) => x(d.t)} y0={y0} y1={(d) => y(d.v)} curve={curveMonotoneX} className="cl-visx__dn" clipPath="url(#vx-dn)" />
            <LinePath data={GOLD} x={(d) => x(d.t)} y={(d) => y(d.v)} curve={curveMonotoneX} className="cl-visx__line is-rad" clipPath="url(#vx-up)" />
            <LinePath data={GOLD} x={(d) => x(d.t)} y={(d) => y(d.v)} curve={curveMonotoneX} className="cl-visx__line is-dire" clipPath="url(#vx-dn)" />
            {FIGHTS.map((f) => <circle key={f.t} cx={x(f.t)} cy={y(f.v)} r={hov && Math.abs(hov.t - f.t) < 20 ? 6 : 3.5} className={'cl-visx__fight ' + (radWon(f) ? 'is-rad' : 'is-dire')} />)}
            {OBJS.map((o, i) => o.kind === 'roshan'
              ? <circle key={i} cx={x(o.t)} cy={ih - 8} r={4} className="cl-visx__rosh" />
              : <rect key={i} x={x(o.t) - 3} y={ih - (o.kind === 'rax' ? 22 : 12)} width={6} height={6} transform={`rotate(45 ${x(o.t)} ${ih - (o.kind === 'rax' ? 19 : 9)})`} className={'cl-visx__obj ' + (o.radiant ? 'is-rad' : 'is-dire')} />)}
          </Group>
          <Line from={{ x: 0, y: y0 }} to={{ x: iw, y: y0 }} className="cl-visx__zero" />
          {hov && <Line from={{ x: x(hov.t), y: 0 }} to={{ x: x(hov.t), y: ih }} className="cl-visx__cross" />}
          {hov && <circle cx={x(hov.t)} cy={y(hov.v)} r={4} className={'cl-visx__dot ' + (hov.v >= 0 ? 'is-rad' : 'is-dire')} />}
          <AxisBottom top={ih} scale={x} tickValues={ticks} tickFormat={(v) => mm(Number(v))} hideAxisLine hideTicks tickClassName="cl-visx__tick" />
          <AxisRight left={iw} scale={y} numTicks={6} tickFormat={(v) => kk(Number(v))} hideAxisLine hideTicks tickClassName="cl-visx__tick" />
          <Bar x={0} y={0} width={iw} height={ih} fill="transparent" onMouseMove={move} onMouseLeave={() => setHov(null)} />
        </Group>
      </svg>
      {hov && (
        <div className="cl-tip" style={{ left: Math.min(w - 140, M.l + x(hov.t) + 12), top: M.t }}>
          <b>{mmss(hov.t)}</b><span className={hov.v >= 0 ? 'is-rad' : 'is-dire'}>{kk(hov.v)}</span>
        </div>
      )}
      <svg width={w} height={BH} className="cl-visx__brush">
        <Group left={M.l}>
          <Area data={GOLD} x={(d) => bx(d.t)} y0={by(0)} y1={(d) => by(d.v)} curve={curveMonotoneX} className="cl-visx__mini" />
          <Brush xScale={bx} yScale={by} width={iw} height={BH} handleSize={8} resizeTriggerAreas={['left', 'right']} brushDirection="horizontal"
            onChange={(b) => setWin(b && b.x1 - b.x0 > 60 ? [b.x0, b.x1] : null)} onClick={() => setWin(null)} useWindowMoveEvents
            selectedBoxStyle={{ fill: 'var(--w-white-10)', stroke: 'var(--w-white-30)' }} />
        </Group>
      </svg>
    </div>
  )
}

function Spark() {
  const W = 96, Hh = 60, mx = Math.max(1000, ...SPARK.map(Math.abs))
  const x = scaleLinear({ domain: [0, SPARK.length - 1], range: [2, W - 4] }), y = scaleLinear({ domain: [-mx, mx], range: [Hh - 2, 2] })
  return (
    <div className="cl-spark">
      <svg width={W} height={Hh}>
        <Line from={{ x: 0, y: y(0) }} to={{ x: W, y: y(0) }} className="cl-visx__zero is-dash" />
        <LinePath data={SPARK} x={(_, i) => x(i)} y={(v) => y(v)} curve={curveLinear} className="cl-visx__spark" />
        <circle cx={x(SPARK.length - 1)} cy={y(SPARK[SPARK.length - 1])} r={2.5} className="cl-visx__sdot" />
      </svg>
    </div>
  )
}

function LineChart() {
  const [ref, w] = useWidth<HTMLDivElement>()
  const [hov, setHov] = useState<number | null>(null)
  const Hh = 240, m = { l: 8, r: 44, t: 8, b: 8 }, iw = Math.max(0, w - m.l - m.r), ih = Hh - m.t - m.b
  const vals = CURVE.map((c) => c.total), mx = Math.max(0, ...vals), mn = Math.min(0, ...vals)
  const x = scaleLinear({ domain: [0, CURVE.length - 1], range: [0, iw] }), y = scaleLinear({ domain: [mn, mx], range: [ih, 0], nice: true })
  if (!w) return <div ref={ref} className="cl-box" />
  const h = hov != null ? CURVE[hov] : null
  return (
    <div ref={ref} className="cl-box">
      <svg width={w} height={Hh}>
        <Group left={m.l} top={m.t}>
          <GridRows scale={y} width={iw} numTicks={4} className="cl-visx__grid" />
          <Line from={{ x: 0, y: y(0) }} to={{ x: iw, y: y(0) }} className="cl-visx__zero" />
          <LinePath data={CURVE} x={(d) => x(d.i)} y={(d) => y(d.total)} curve={curveLinear} className="cl-visx__pts" />
          {CURVE.map((d) => <circle key={d.i} cx={x(d.i)} cy={y(d.total)} r={hov === d.i ? 5 : 3} className="cl-visx__pt" />)}
          <AxisRight left={iw} scale={y} numTicks={4} hideAxisLine hideTicks tickClassName="cl-visx__tick" />
          <Bar x={0} y={0} width={iw} height={ih} fill="transparent" onMouseMove={(e) => { const p = localPoint(e); if (p) setHov(Math.round(x.invert(p.x - m.l))) }} onMouseLeave={() => setHov(null)} />
        </Group>
      </svg>
      {h && <div className="cl-tip" style={{ left: Math.min(w - 140, m.l + x(h.i) + 12), top: m.t }}><b>Матч {h.i + 1}</b><span>{h.delta > 0 ? '+' : ''}{h.delta} · итого {h.total}</span></div>}
    </div>
  )
}

function Ring() {
  const S = 96, r = S / 2 - 4
  const data = [{ k: 'w', v: WINRATE }, { k: 'l', v: 100 - WINRATE }]
  return (
    <div className="cl-ring">
      <svg width={S} height={S}>
        <Group top={S / 2} left={S / 2}>
          <Pie data={data} pieValue={(d) => d.v} outerRadius={r} innerRadius={r - 6} cornerRadius={3} padAngle={0.03} pieSort={null}>
            {(pie) => pie.arcs.map((a) => <path key={a.data.k} d={pie.path(a) ?? ''} className={'cl-visx__arc is-' + a.data.k + (WINRATE >= 60 ? ' is-up' : WINRATE < 40 ? ' is-down' : '')} />)}
          </Pie>
          <text dy=".35em" className="cl-visx__ringv">{WINRATE}%</text>
        </Group>
      </svg>
    </div>
  )
}

function Wheel() {
  const S = 260, r = S / 2 - 34
  const [hov, setHov] = useState(0)
  const h = HEROES[hov]
  return (
    <div className="cl-wheel">
      <svg width={S} height={S}>
        <Group top={S / 2} left={S / 2}>
          <Pie data={HEROES} pieValue={(d) => d.maps} outerRadius={r} innerRadius={r - 14} padAngle={0.02} pieSort={null}>
            {(pie) => pie.arcs.map((a, i) => <path key={i} d={pie.path(a) ?? ''} className={'cl-visx__wheel' + (i === hov ? ' is-on' : '')} onMouseEnter={() => setHov(i)} />)}
          </Pie>
          <text dy="-.2em" className="cl-visx__ringv">{h.maps}</text>
          <text dy="1.3em" className="cl-visx__ringl">{h.name}</text>
        </Group>
      </svg>
      {HEROES.map((d, i) => {
        // середина дуги: та же раскладка, что у Pie (по часовой от 12 часов)
        const tot = HEROES.reduce((s, x) => s + x.maps, 0), before = HEROES.slice(0, i).reduce((s, x) => s + x.maps, 0)
        const ang = ((before + d.maps / 2) / tot) * Math.PI * 2, R = r + 18
        return d.id ? <span key={i} className="cl-wheel__ic" style={{ left: S / 2 + Math.sin(ang) * R, top: S / 2 - Math.cos(ang) * R }} onMouseEnter={() => setHov(i)}><HeroIcon hero={d.id} size={24} /></span> : null
      })}
    </div>
  )
}

export const VISX: Kit = {
  name: 'visx',
  meta: 'Airbnb · MIT · ≈ 30–40 KB gzip за нужные куски · React рисует SVG, красим CSS-токенами',
  note: 'Из библиотеки: шкалы, оси, сетка, области, дуги, выделение (Brush снизу — потяни, чтобы приблизить). Руками: раскраска выше/ниже нуля, драки, объекты, подсказка, иконки героев вокруг колеса.',
  Gold, Spark, Line: LineChart, Ring, Wheel,
}
