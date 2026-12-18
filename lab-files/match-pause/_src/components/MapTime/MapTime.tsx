import type { CSSProperties } from 'react'
import { Icon } from '@/atoms/Icon'
import { LiveDot } from '@/atoms/LiveDot'
import { mmss } from '@/data/format'
import './MapTime.css'

export type MapTimeProps = {
  /** Секунда карты */
  t: number
  /** live — карта идёт (точка); paused — стоит (значок и слово); at — момент под курсором; done — карта кончилась */
  state: 'live' | 'paused' | 'at' | 'done'
  /** Слово у паузы («Пауза») */
  pauseLabel?: string
  className?: string
  style?: CSSProperties
}

/** Время карты плашкой на шкале графика */
export function MapTime({ t, state, pauseLabel, className, style }: MapTimeProps) {
  return <div className={['num map-time', 'map-time--' + state, className].filter(Boolean).join(' ')} style={style}>
    {state === 'live' && <LiveDot />}
    {state === 'paused' && <><Icon name="pause" size={12} />{pauseLabel && <span>{pauseLabel}</span>}</>}
    {mmss(t)}
  </div>
}
