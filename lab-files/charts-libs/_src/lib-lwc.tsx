/** Lightweight Charts 5 (TradingView, Apache-2.0): биржевой график — время по оси X, цена справа, колесо — масштаб, тяни — сдвиг.
 *  Перевес — серия Baseline (выше нуля / ниже нуля своим цветом). ‼️ Лицензия: логотип TradingView на графике и ссылка на них. Кругов нет. */
import { useEffect, useRef } from 'react'
import { createChart, BaselineSeries, LineSeries, ColorType, CrosshairMode, LineStyle, createSeriesMarkers, type IChartApi, type UTCTimestamp, type DeepPartial, type ChartOptions, type SeriesMarker, type Time } from 'lightweight-charts'
import { Y_MIN, Y_MAX, GOLD10, FIGHTS, OBJS, SPARK, CURVE, kk, mm, mmss, C } from './data'
import { radWon } from './util'
import type { Kit } from './Lab'

const T = (s: number) => s as UTCTimestamp
const base = (c: ReturnType<typeof C>): DeepPartial<ChartOptions> => ({
  autoSize: true,
  layout: { background: { type: ColorType.Solid, color: 'transparent' }, textColor: c.text3, fontFamily: c.mono, fontSize: 10, attributionLogo: true },
  grid: { vertLines: { visible: false }, horzLines: { color: c.grid } },
  rightPriceScale: { borderVisible: false },
  timeScale: { borderVisible: false },
  crosshair: { mode: CrosshairMode.Magnet, vertLine: { color: c.text3, style: LineStyle.Dashed, labelBackgroundColor: c.pop }, horzLine: { color: c.text3, style: LineStyle.Dashed, labelBackgroundColor: c.pop } },
})

function useLwc(make: (ch: IChartApi, c: ReturnType<typeof C>, tip: HTMLDivElement | null) => void, opts?: (c: ReturnType<typeof C>) => DeepPartial<ChartOptions>) {
  const ref = useRef<HTMLDivElement>(null), tipRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const c = C(), ch = createChart(ref.current!, { ...base(c), ...(opts?.(c) ?? {}) })
    make(ch, c, tipRef.current)
    return () => ch.remove()
  }, [])
  return [ref, tipRef] as const
}

function Gold() {
  const [ref, tipRef] = useLwc((ch, c, tip) => {
    const s = ch.addSeries(BaselineSeries, {
      baseValue: { type: 'price', price: 0 }, lineWidth: 2, priceLineVisible: false, lastValueVisible: true,
      topLineColor: c.rad, topFillColor1: c.radBg, topFillColor2: c.radBg, bottomLineColor: c.dire, bottomFillColor1: c.direBg, bottomFillColor2: c.direBg,
      priceFormat: { type: 'custom', formatter: (v: number) => kk(Math.round(v)), minMove: 1 },
      autoscaleInfoProvider: () => ({ priceRange: { minValue: Y_MIN, maxValue: Y_MAX } }),
    })
    s.setData(GOLD10.map((p) => ({ time: T(p.t), value: p.v })))
    const r10 = (t: number) => T(Math.min(GOLD10[GOLD10.length - 1].t, Math.round(t / 10) * 10))
    const mk: SeriesMarker<Time>[] = [
      ...FIGHTS.map((f): SeriesMarker<Time> => ({ time: r10(f.t), position: 'inBar', color: radWon(f) ? c.rad : c.dire, shape: 'circle', size: 0.6 })),
      ...OBJS.map((o): SeriesMarker<Time> => ({ time: r10(o.t), position: 'belowBar', color: o.kind === 'roshan' ? c.gold : o.radiant ? c.rad : c.dire, shape: o.kind === 'roshan' ? 'circle' : 'square', size: 0.6 })),
    ].sort((a, b) => (a.time as number) - (b.time as number))
    createSeriesMarkers(s, mk)
    ch.timeScale().fitContent()
    ch.subscribeCrosshairMove((p) => {
      if (!tip) return
      const d = p.seriesData.get(s) as { value?: number } | undefined
      if (!p.point || p.time == null || d?.value == null) { tip.hidden = true; return }
      const t = p.time as number, f = FIGHTS.find((ff) => Math.abs(ff.t - t) <= 20)
      tip.hidden = false; tip.style.left = Math.min((ref.current?.clientWidth ?? 0) - 200, p.point.x + 20) + 'px'
      tip.innerHTML = `<b>${mmss(t)}</b><span class="${d.value >= 0 ? 'is-rad' : 'is-dire'}">${kk(d.value)}</span>` + (f ? `<span>Драка: R −${f.rad} · D −${f.dire}</span>` : '')
    })
  }, () => ({
    localization: { timeFormatter: (t: number) => mmss(t) },
    timeScale: { borderVisible: false, tickMarkFormatter: (t: number) => mm(t), rightOffset: 2 },
  }))
  return <div className="cl-box cl-lwc"><div ref={ref} className="cl-lwc__gold" /><div ref={tipRef} className="cl-tip" hidden /><p className="cl-hint">Колесо — масштаб · тяни — сдвиг · логотип TV внизу слева — требование лицензии</p></div>
}

function Spark() {
  const [ref] = useLwc((ch, c) => {
    const mx = Math.max(1000, ...SPARK.map(Math.abs))
    const z = ch.addSeries(LineSeries, { color: c.border, lineWidth: 1, lineStyle: LineStyle.Dashed, priceLineVisible: false, lastValueVisible: false, crosshairMarkerVisible: false })
    z.setData(SPARK.map((_, i) => ({ time: T(i + 1), value: 0 })))
    const s = ch.addSeries(LineSeries, { color: c.text, lineWidth: 1, priceLineVisible: false, lastValueVisible: false, crosshairMarkerVisible: false,
      autoscaleInfoProvider: () => ({ priceRange: { minValue: -mx, maxValue: mx } }) })
    s.setData(SPARK.map((v, i) => ({ time: T(i + 1), value: v })))
    ch.timeScale().fitContent()
  }, () => ({ rightPriceScale: { visible: false }, timeScale: { visible: false }, grid: { vertLines: { visible: false }, horzLines: { visible: false } }, handleScroll: false, handleScale: false, crosshair: { vertLine: { visible: false }, horzLine: { visible: false } }, layout: { attributionLogo: false, background: { type: ColorType.Solid, color: 'transparent' } } }))
  return <div className="cl-spark"><div ref={ref} className="cl-lwc__spark" /></div>
}

function Line() {
  const [ref] = useLwc((ch, c) => {
    const s = ch.addSeries(LineSeries, { color: c.text, lineWidth: 2, pointMarkersVisible: true, priceLineVisible: false, priceFormat: { type: 'price', precision: 0, minMove: 1 } })
    s.setData(CURVE.map((d) => ({ time: T(d.i + 1), value: d.total })))
    s.createPriceLine({ price: 0, color: c.border, lineWidth: 1, lineStyle: LineStyle.Solid, axisLabelVisible: false })
    ch.timeScale().fitContent()
  }, () => ({ timeScale: { visible: false }, localization: { timeFormatter: (t: number) => 'Матч ' + t } }))
  return <div className="cl-box cl-lwc"><div ref={ref} className="cl-lwc__line" /></div>
}

export const LWC: Kit = {
  name: 'Lightweight Charts 5 (TradingView)',
  meta: 'TradingView · Apache-2.0 + обязательная ссылка на TradingView · ≈ 45–60 KB gzip · canvas, только ряды по времени',
  note: 'Из библиотеки: перевес «выше / ниже нуля» серией Baseline, масштаб колесом, сдвиг, перекрестие с подписями на осях, метки на линии. Руками: подсказка. Минусы: ось времени «биржевая» (подписи сама выбирает), меток мало видов, кругов нет, логотип TV на графике.',
  Gold, Spark, Line, Ring: null, Wheel: null,
}
