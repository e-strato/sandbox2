import { useId, useLayoutEffect, useRef, useState } from 'react'
import { AreaClosed, LinePath } from '@visx/shape'
import { scaleLinear } from '@visx/scale'
import { curveLinear, curveMonotoneX } from '@visx/curve'
import { goldAt } from '@/match/data/gold'
import { EventIcon } from '@/atoms/EventIcon'
import { compactGold, goldLabel, timeLabel, type GameEvent, type MapView } from './model'

type Point = { t: number; gold: number }
const goldAtTime = (map: MapView, t: number) => t < 0 || !map.data.gold.length ? null : goldAt(map.data, t)

export function Chart({ map, now, focus, onFocus, events, markers, smooth, fitRange = false }: {
  map: MapView; now: number; focus: number | null; onFocus: (value: number | null) => void
  events: GameEvent[]; markers: boolean; smooth: boolean; fitRange?: boolean
}) {
  const box = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const uid = 'cycle' + useId().replace(/[^\w-]/g, '')
  useLayoutEffect(() => {
    const outer = box.current
    if (!outer) return
    const observer = new ResizeObserver(([entry]) => {
      setSize({ w: Math.round(entry.contentRect.width), h: Math.round(entry.contentRect.height) })
    })
    observer.observe(outer)
    return () => observer.disconnect()
  }, [])

  const { w, h } = size
  const left = 12, right = 46, top = 12, bottom = 52
  const end = Math.max(now, 67)
  const samples: Point[] = map.data.gold.flatMap((gold, minute) => minute * 60 < now && now >= 0 ? [{ t: minute * 60, gold }] : [])
  const latest = goldAtTime(map, now)
  if (latest != null) samples.push({ t: now, gold: latest })
  const magnitude = Math.max(1800, ...samples.map((p) => Math.abs(p.gold))) * 1.11
  const plotW = Math.max(1, w - left - right), plotH = Math.max(1, h - top - bottom)
  const x = scaleLinear({ domain: [-90, end], range: [left, left + plotW], clamp: true })
  const values = samples.map((point) => point.gold)
  const extent = fitRange && samples.length > 1
    ? [Math.min(-300, ...values) * 1.08, Math.max(300, ...values) * 1.08]
    : [-magnitude, magnitude]
  const y = scaleLinear({ domain: extent, range: [top + plotH, top] })
  const step = end >= 1800 ? 300 : end >= 600 ? 120 : 60
  const ticks = end <= 67 ? [-90, -60, -30, 0, 1, 60] :
    [-90, 0, ...Array.from({ length: Math.floor(end / step) }, (_, i) => (i + 1) * step)]
  const yTicks = y.ticks(5)
  const moment = focus ?? now
  const focusGold = goldAtTime(map, moment)
  const near = events.find((event) => event.t === focus)
  const curve = smooth ? curveMonotoneX : curveLinear
  const color = focusGold != null && focusGold < 0 ? 'var(--c-dire)' : 'var(--c-radiant)'
  const cursorLeft = Math.min(w - 200, Math.max(left, x(moment) - 68))
  let lastMarker = -Infinity
  const plotted = (markers ? events : []).filter((event) => {
    const at = x(event.t)
    if (at - lastMarker < 20) return false
    lastMarker = at
    return true
  })
  const showFirstSecond = end <= 67
  const staggerStart = showFirstSecond || x(0) - left < 64
  return (
    <div ref={box} className="cycle-chart" data-chart="visx">
      {w > 0 && h > 0 && <>
        <svg className="cycle-chart-canvas" width={w} height={h}
          tabIndex={0} role="slider" aria-label="Время на графике" aria-valuemin={-90}
          aria-valuemax={now} aria-valuenow={moment} aria-valuetext={timeLabel(moment)}
          onKeyDown={(event) => {
            if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return
            event.preventDefault()
            const next = event.key === 'End' ? now : event.key === 'Home' ? -90 :
              moment + (event.key === 'ArrowRight' ? 1 : -1) * (event.shiftKey ? 30 : 1)
            onFocus(Math.max(-90, Math.min(now, next)))
          }}
          onBlur={() => onFocus(null)}
          onPointerMove={(event) => {
            const px = event.clientX - event.currentTarget.getBoundingClientRect().left
            onFocus(Math.min(now, Math.round(x.invert(px))))
          }} onPointerLeave={() => onFocus(null)}>
          <title>Перевес по золоту, время карты и события</title>
          <defs>
            <clipPath id={uid+'rad'}><rect x={left} y={top} width={plotW} height={y(0)-top} /></clipPath>
            <clipPath id={uid+'dire'}><rect x={left} y={y(0)} width={plotW} height={top+plotH-y(0)} /></clipPath>
            <linearGradient id={uid+'fillrad'} x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="var(--c-radiant)" stopOpacity=".28" /><stop offset="1" stopColor="var(--c-radiant)" stopOpacity=".02" />
            </linearGradient>
            <linearGradient id={uid+'filldire'} x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="var(--c-dire)" stopOpacity=".02" /><stop offset="1" stopColor="var(--c-dire)" stopOpacity=".28" />
            </linearGradient>
          </defs>
          <rect x={left} y={top} width={x(0)-left} height={plotH} className="cycle-chart-pregame" />
          {yTicks.map((v) => <g key={v}>
            <line className={v === 0 ? 'cycle-chart-zero' : 'cycle-chart-grid'} x1={left} x2={left+plotW} y1={y(v)} y2={y(v)} />
            <text x={left+plotW+9} y={y(v)+4} className="cycle-chart-tick">{v ? compactGold(v) : '0'}</text>
          </g>)}
          {ticks.map((t) => <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={top} y2={top+plotH} className={t === 0 ? 'cycle-chart-start' : 'cycle-chart-grid'} />
            <text x={x(t)+(t === 1 ? 7 : 0)} y={h-(staggerStart && t === 0 ? 29 : 10)}
              textAnchor={t === -90 || t === 1 ? 'start' : 'middle'} className="cycle-chart-tick">{t <= 1 ? timeLabel(t) : `${t/60}′`}</text>
          </g>)}
          <line x1={left} x2={x(0)} y1={y(0)} y2={y(0)} className="cycle-chart-before" />
          {!!samples.length && (['rad','dire'] as const).map((side) => (
            <g key={side} clipPath={`url(#${uid+side})`}>
              <AreaClosed data={samples} x={(p) => x(p.t)} y={(p) => y(p.gold)} y0={y(0)} yScale={y} curve={curve}
                fill={`url(#${uid+'fill'+side})`} />
              <LinePath data={samples} x={(p) => x(p.t)} y={(p) => y(p.gold)} curve={curve}
                stroke={side === 'rad' ? 'var(--c-radiant)' : 'var(--c-dire)'} strokeWidth={2} />
            </g>
          ))}
          {focus !== null && <line className="cycle-chart-cross" x1={x(moment)} x2={x(moment)} y1={top} y2={top+plotH+18} />}
          {focusGold != null && <circle cx={x(moment)} cy={y(focusGold)} r={4} fill={color} className="cycle-chart-point" />}
        </svg>
        <div className="cycle-chart-events">
          {plotted.map((event) => (
            <button type="button" className={`cycle-chart-event ${event.side ?? ''}`} key={event.id}
              style={{ left: x(event.t) }} onMouseEnter={() => onFocus(event.t)} onMouseLeave={() => onFocus(null)}
              onFocus={() => onFocus(event.t)} onBlur={() => onFocus(null)} onClick={() => onFocus(event.t)}
              title={`${timeLabel(event.t)} · ${event.text}`} aria-label={`${timeLabel(event.t)} · ${event.text}`}>
              <EventIcon kind={event.kind} size={14} />
            </button>
          ))}
        </div>
        {focus !== null && <div className="cycle-chart-tooltip" style={{ left: cursorLeft }}>
          <b>{timeLabel(moment)}</b>
          <span>{near?.text ?? (focusGold == null ? 'До выхода крипов' : `Золото ${goldLabel(focusGold)}`)}</span>
        </div>}
        {!samples.length && <p className="cycle-chart-await">{now < 0 ? 'Крипы ещё не вышли' : 'Нет данных о золоте'}</p>}
      </>}
    </div>
  )
}
