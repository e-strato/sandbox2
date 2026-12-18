import type { CSSProperties } from 'react'
import { Icon } from '@/atoms/Icon'
import { LiveDot } from '@/atoms/LiveDot'
import { mmss } from '@/data/format'
import { HOLD, holdLabel, type HoldKind } from '@/engine/match/hold'
import './MapTime.css'

export type MapTimeProps = {
  /** Секунда карты; до начала — отрицательная: −1:12 */
  t: number
  /** live — карта идёт (точка); at — момент под курсором; done — карта кончилась; paused / delay / nodata — карта стоит: значок и слово */
  state: 'live' | 'at' | 'done' | HoldKind
  className?: string
  style?: CSSProperties
}

/** Время карты плашкой на шкале графика */
export function MapTime({ t, state, className, style }: MapTimeProps) {
  const hold = state in HOLD ? (state as HoldKind) : null, h = hold && HOLD[hold]
  return <div className={['num map-time', h ? 'map-time--hold is-' + h.tone : 'map-time--' + state, className].filter(Boolean).join(' ')} style={style}>
    {state === 'live' && <LiveDot />}
    {h && <><Icon name={h.icon} size={12} /><span>{holdLabel(hold!)}</span></>}
    {mmss(t)}
  </div>
}
