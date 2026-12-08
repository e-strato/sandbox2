/** uPlot (MIT): самый лёгкий и быстрый для рядов по времени; canvas. Только линии / области / столбики — кругов нет.
 *  Масштаб — протяни мышью по графику, двойной клик — назад. Драки и объекты дорисованы в хуке draw. */
import { useEffect, useRef } from 'react'
import uPlot from 'uplot'
import 'uplot/dist/uPlot.min.css'
import { GOLD10, FIGHTS, OBJS, Y_MIN, Y_MAX, SPARK, CURVE, TICKS, kk, mm, mmss, C } from './data'
import { radWon } from './util'
import type { Kit } from './Lab'

type Mk = (w: number, c: ReturnType<typeof C>, tip: HTMLDivElement | null) => [uPlot.Options, uPlot.AlignedData]
function usePlot(h: number, make: Mk) {
  const ref = useRef<HTMLDivElement>(null), tipRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current!, [o, d] = make(el.clientWidth, C(), tipRef.current)
    const u = new uPlot({ ...o, width: el.clientWidth, height: h }, d, el)
    const ro = new ResizeObserver(() => u.setSize({ width: el.clientWidth, height: h })); ro.observe(el)
    return () => { ro.disconnect(); u.destroy() }
  }, [])
  return [ref, tipRef] as const
}

/** Заливка «выше нуля — Radiant, ниже — Dire»: градиент с резкой границей на нуле */
const split = (a: string, b: string) => (u: uPlot) => {
  const top = u.bbox.top, hh = u.bbox.height, y0 = u.valToPos(0, 'y', true), s = Math.min(1, Math.max(0, (y0 - top) / hh))
  const g = u.ctx.createLinearGradient(0, top, 0, top + hh); g.addColorStop(0, a); g.addColorStop(s, a); g.addColorStop(s, b); g.addColorStop(1, b); return g
}
const axis = (c: ReturnType<typeof C>, extra: Partial<uPlot.Axis>): uPlot.Axis => ({ stroke: c.text3, font: `10px ${c.mono}`, ticks: { show: false }, grid: { show: false }, gap: 4, ...extra })

function Gold() {
  const [ref, tipRef] = usePlot(340, (_w, c, tip) => {
    const px = uPlot.pxRatio
    const o: uPlot.Options = {
      width: 0, height: 0, legend: { show: false }, padding: [12, 0, 0, 8],
      scales: { x: { time: false }, y: { range: [Y_MIN, Y_MAX] } },
      cursor: { drag: { x: true, y: false }, points: { size: 8, fill: c.text } },
      axes: [axis(c, { splits: (u) => TICKS.filter((t) => t >= u.scales.x.min! && t <= u.scales.x.max!), values: (_u, v) => v.map(mm) }),
        axis(c, { side: 1, size: 52, incrs: [2000], grid: { show: true, stroke: c.grid, width: 1 }, values: (_u, v) => v.map(kk) })],
      series: [{}, { stroke: split(c.rad, c.dire), fill: split(c.radBg, c.direBg), fillTo: 0, width: 2, points: { show: false } }],
      hooks: {
        draw: [(u) => {
          const x = u.ctx; x.save()
          x.strokeStyle = c.border; x.lineWidth = px; x.beginPath(); const y0 = u.valToPos(0, 'y', true); x.moveTo(u.bbox.left, y0); x.lineTo(u.bbox.left + u.bbox.width, y0); x.stroke()
          x.beginPath(); x.rect(u.bbox.left, u.bbox.top, u.bbox.width, u.bbox.height); x.clip()
          for (const f of FIGHTS) { x.beginPath(); x.arc(u.valToPos(f.t, 'x', true), u.valToPos(f.v, 'y', true), 3.5 * px, 0, Math.PI * 2); x.fillStyle = radWon(f) ? c.rad : c.dire; x.fill(); x.lineWidth = 1.5 * px; x.strokeStyle = c.surface; x.stroke() }
          const bot = u.bbox.top + u.bbox.height
          for (const o of OBJS) { const cx = u.valToPos(o.t, 'x', true), cy = bot - (o.kind === 'rax' ? 19 : 9) * px, r = 4 * px
            x.fillStyle = o.kind === 'roshan' ? c.gold : o.radiant ? c.rad : c.dire; x.beginPath()
            if (o.kind === 'roshan') x.arc(cx, cy, r, 0, Math.PI * 2); else { x.moveTo(cx, cy - r); x.lineTo(cx + r, cy); x.lineTo(cx, cy + r); x.lineTo(cx - r, cy) }
            x.fill() }
          x.restore()
        }],
        setCursor: [(u) => {
          const i = u.cursor.idx; if (!tip) return
          if (i == null) { tip.hidden = true; return }
          const p = GOLD10[i], f = FIGHTS.find((ff) => Math.abs(ff.t - p.t) <= 20)
          tip.hidden = false; tip.style.left = Math.min(u.over.clientWidth - 140, (u.cursor.left ?? 0) + 20) + 'px'
          tip.innerHTML = `<b>${mmss(p.t)}</b><span class="${p.v >= 0 ? 'is-rad' : 'is-dire'}">${kk(p.v)}</span>` + (f ? `<span>Драка: R −${f.rad} · D −${f.dire}</span>` : '')
        }],
      },
    }
    return [o, [GOLD10.map((p) => p.t), GOLD10.map((p) => p.v)]]
  })
  return <div className="cl-box cl-up"><div ref={ref} /><div ref={tipRef} className="cl-tip" hidden /><p className="cl-hint">Протяни мышью — приблизить · двойной клик — назад</p></div>
}

function Spark() {
  const [ref] = usePlot(60, (_w, c) => {
    const mx = Math.max(1000, ...SPARK.map(Math.abs))
    return [{ width: 0, height: 0, legend: { show: false }, cursor: { show: false }, padding: [2, 4, 2, 2], scales: { x: { time: false }, y: { range: [-mx, mx] } }, axes: [{ show: false }, { show: false }],
      series: [{}, { stroke: c.border, width: 1, dash: [2, 3], points: { show: false } }, { stroke: c.text, width: 1.5, points: { show: false } }] },
      [SPARK.map((_, i) => i), SPARK.map(() => 0), SPARK]]
  })
  return <div className="cl-spark"><div ref={ref} className="cl-up--spark" /></div>
}

function Line() {
  const [ref, tipRef] = usePlot(240, (_w, c, tip) => [{
    width: 0, height: 0, legend: { show: false }, padding: [8, 0, 8, 8], scales: { x: { time: false } },
    cursor: { drag: { x: false, y: false }, points: { size: 8, fill: c.text } },
    axes: [{ show: false }, axis(c, { side: 1, size: 44, grid: { show: true, stroke: c.grid, width: 1 } })],
    series: [{}, { stroke: c.text, width: 2, points: { show: true, size: 6, fill: c.text, stroke: c.text } }],
    hooks: { setCursor: [(u) => { const i = u.cursor.idx; if (!tip) return; if (i == null) { tip.hidden = true; return }
      const d = CURVE[i]; tip.hidden = false; tip.style.left = Math.min(u.over.clientWidth - 140, (u.cursor.left ?? 0) + 20) + 'px'
      tip.innerHTML = `<b>Матч ${d.i + 1}</b><span>${d.delta > 0 ? '+' : ''}${d.delta} · итого ${d.total}</span>` }] },
  }, [CURVE.map((d) => d.i), CURVE.map((d) => d.total)]])
  return <div className="cl-box cl-up"><div ref={ref} /><div ref={tipRef} className="cl-tip" hidden /></div>
}

export const UPL: Kit = {
  name: 'uPlot',
  meta: 'Leon Sorokin · MIT · ≈ 22 KB gzip · canvas, только ряды по времени',
  note: 'Из библиотеки: оси, сетка, курсор, масштаб протяжкой. Руками: цвет по знаку (градиент), драки и объекты (рисуем на canvas в хуке), подсказка. Кругов нет совсем — кольцо и колесо рисовать самим.',
  Gold, Spark, Line, Ring: null, Wheel: null,
}
