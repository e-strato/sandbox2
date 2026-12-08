/** Apache ECharts 6 (Apache-2.0): всё готовое — оси, масштаб (колесо и ползунок), подсказка, цвет по знаку, круговые.
 *  Рисует на canvas; цвета — из токенов через getComputedStyle (CSS-переменные canvas не понимает). */
import { useEffect, useRef } from 'react'
import * as echarts from 'echarts/core'
import { LineChart, ScatterChart, PieChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, DataZoomComponent, VisualMapComponent, GraphicComponent, MarkLineComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import { GOLD10, FIGHTS, OBJS, DURATION, Y_MIN, Y_MAX, SPARK, CURVE, WINRATE, HEROES, kk, mm, mmss, C } from './data'
import { radWon } from './util'
import type { Kit } from './Lab'

echarts.use([LineChart, ScatterChart, PieChart, GridComponent, TooltipComponent, DataZoomComponent, VisualMapComponent, GraphicComponent, MarkLineComponent, CanvasRenderer])

function useChart(make: () => echarts.EChartsCoreOption) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const ch = echarts.init(ref.current!, undefined, { renderer: 'canvas' })
    ch.setOption(make())
    const ro = new ResizeObserver(() => ch.resize()); ro.observe(ref.current!)
    return () => { ro.disconnect(); ch.dispose() }
  }, [])
  return ref
}

const tip = (c: ReturnType<typeof C>) => ({ backgroundColor: c.pop, borderColor: c.border, textStyle: { color: c.text, fontFamily: c.font, fontSize: 12 }, padding: [6, 8] })

function Gold() {
  const ref = useChart(() => {
    const c = C()
    return {
      animation: false, textStyle: { fontFamily: c.font },
      grid: { left: 8, right: 52, top: 12, bottom: 64 },
      xAxis: { type: 'value', min: 0, max: DURATION, interval: 300, axisLabel: { color: c.text3, formatter: (v: number) => mm(v), fontFamily: c.mono, fontSize: 10 }, axisLine: { show: false }, axisTick: { show: false }, splitLine: { show: false } },
      yAxis: { type: 'value', position: 'right', min: Y_MIN, max: Y_MAX, interval: 2000, axisLine: { show: false }, axisTick: { show: false }, axisLabel: { color: c.text3, formatter: (v: number) => kk(v), fontFamily: c.mono, fontSize: 10 }, splitLine: { lineStyle: { color: c.grid } } },
      visualMap: { show: false, type: 'piecewise', seriesIndex: 0, dimension: 1, pieces: [{ min: Y_MIN - 1, max: 0, color: c.dire }, { gt: 0, max: Y_MAX + 1, color: c.rad }], outOfRange: { color: c.text3 } },
      tooltip: { trigger: 'axis', axisPointer: { type: 'line', lineStyle: { color: c.text3, type: 'dashed' } }, ...tip(c),
        formatter: (ps: { seriesIndex: number; value: number[] }[]) => { const p = ps.find((x) => x.seriesIndex === 0); if (!p) return ''
          const f = FIGHTS.find((x) => Math.abs(x.t - p.value[0]) <= 30)
          return `<b>${mmss(p.value[0])}</b> · ${kk(p.value[1])}` + (f ? `<br/>Драка: Radiant −${f.rad} · Dire −${f.dire}` : '') } },
      dataZoom: [{ type: 'inside', filterMode: 'none' }, { type: 'slider', height: 28, bottom: 8, borderColor: c.border, fillerColor: c.grid, textStyle: { color: c.text3 }, labelFormatter: (v: number) => mm(v), dataBackground: { lineStyle: { color: c.text3 }, areaStyle: { color: c.grid } } }],
      series: [
        { type: 'line', data: GOLD10.map((p) => [p.t, p.v]), showSymbol: false, lineStyle: { width: 2 }, areaStyle: { opacity: 0.16, origin: 0 }, z: 2 },
        { type: 'scatter', data: FIGHTS.map((f) => ({ value: [f.t, f.v], itemStyle: { color: radWon(f) ? c.rad : c.dire, borderColor: c.surface, borderWidth: 1.5 } })), symbolSize: 8, z: 3, emphasis: { scale: 1.8 } },
        { type: 'scatter', data: OBJS.map((o) => ({ value: [o.t, Y_MIN + (Y_MAX - Y_MIN) * (o.kind === 'rax' ? 0.09 : 0.03)], symbol: o.kind === 'roshan' ? 'circle' : 'diamond', itemStyle: { color: o.kind === 'roshan' ? c.gold : o.radiant ? c.rad : c.dire } })), symbolSize: 8, z: 3, tooltip: { show: false } },
      ],
    }
  })
  return <div ref={ref} className="cl-box cl-ec cl-ec--gold" />
}

function Spark() {
  const ref = useChart(() => { const c = C(), mx = Math.max(1000, ...SPARK.map(Math.abs))
    return { animation: false, grid: { left: 2, right: 4, top: 2, bottom: 2 }, xAxis: { type: 'category', show: false, boundaryGap: false }, yAxis: { type: 'value', show: false, min: -mx, max: mx },
      series: [{ type: 'line', data: SPARK, showSymbol: false, lineStyle: { color: c.text, width: 1.5 }, endLabel: { show: false } }, { type: 'line', data: SPARK.map(() => 0), showSymbol: false, lineStyle: { color: c.border, type: [2, 3], width: 1 }, silent: true }] } })
  return <div className="cl-spark"><div ref={ref} className="cl-ec cl-ec--spark" /></div>
}

function Line() {
  const ref = useChart(() => { const c = C()
    return { animation: false, grid: { left: 8, right: 44, top: 8, bottom: 8 }, textStyle: { fontFamily: c.font },
      xAxis: { type: 'category', show: false, data: CURVE.map((d) => d.i) },
      yAxis: { type: 'value', position: 'right', splitNumber: 3, axisLabel: { color: c.text3, fontFamily: c.mono, fontSize: 10 }, splitLine: { lineStyle: { color: c.grid } } },
      tooltip: { trigger: 'axis', ...tip(c), formatter: (ps: { dataIndex: number }[]) => { const d = CURVE[ps[0].dataIndex]; return `<b>Матч ${d.i + 1}</b> · ${d.delta > 0 ? '+' : ''}${d.delta} · итого ${d.total}` } },
      series: [{ type: 'line', data: CURVE.map((d) => d.total), symbol: 'circle', symbolSize: 6, lineStyle: { color: c.text, width: 2 }, itemStyle: { color: c.text },
        markLine: { silent: true, symbol: 'none', label: { show: false }, lineStyle: { color: c.border, type: 'solid' }, data: [{ yAxis: 0 }] } }] } })
  return <div ref={ref} className="cl-ec cl-ec--line" />
}

function Ring() {
  const ref = useChart(() => { const c = C(), col = WINRATE >= 60 ? c.rad : WINRATE < 40 ? c.dire : c.text2
    return { animation: false, series: [{ type: 'pie', radius: ['84%', '96%'], silent: true, label: { show: false }, startAngle: 90, padAngle: 2, itemStyle: { borderRadius: 3 },
      data: [{ value: WINRATE, itemStyle: { color: col } }, { value: 100 - WINRATE, itemStyle: { color: c.grid } }] }],
      graphic: [{ type: 'text', left: 'center', top: 'middle', style: { text: WINRATE + '%', fill: c.text, font: `600 15px ${c.mono}` } }] } })
  return <div className="cl-ring"><div ref={ref} className="cl-ec cl-ec--ring" /></div>
}

function Wheel() {
  const ref = useChart(() => { const c = C()
    return { animation: false, tooltip: { trigger: 'item', ...tip(c), formatter: (p: { name: string; value: number; percent: number }) => `<b>${p.name}</b> · ${p.value} карт · ${p.percent}%` },
      series: [{ type: 'pie', radius: ['52%', '62%'], padAngle: 1, startAngle: 90, itemStyle: { borderRadius: 2 },
        label: { color: c.text2, fontFamily: c.font, fontSize: 11, formatter: '{b}' }, labelLine: { lineStyle: { color: c.border } },
        emphasis: { scale: true, scaleSize: 4 },
        data: HEROES.map((h, i) => ({ name: h.name, value: h.maps, itemStyle: { color: c.text, opacity: i === 0 ? 1 : Math.max(0.18, 0.7 - i * 0.07) } })) }] } })
  return <div ref={ref} className="cl-ec cl-ec--wheel" />
}

export const ECH: Kit = {
  name: 'Apache ECharts 6',
  meta: 'Apache Foundation · Apache-2.0 · ≈ 130–180 KB gzip с нужными кусками (весь — ≈ 350) · canvas или SVG',
  note: 'Из библиотеки: оси, подсказка, масштаб колесом и ползунком снизу, цвет по знаку, круговые с подписями. Руками: только данные и цвета из токенов. Минус — вид настраивается опциями, не CSS; иконки героев в подписях — сложно.',
  Gold, Spark, Line, Ring, Wheel,
}
