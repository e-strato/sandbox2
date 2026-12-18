/** Лаба: следующая версия MapTime (копия v1) — новые состояния nodata и lost, время до 0:00 с минусом */
import type { CSSProperties } from 'react'
import { Icon, type IconName } from '@/atoms/Icon'
import { LiveDot } from '@/atoms/LiveDot'
import { clock } from '../feed'
import '@/engine/match/MapTime/v1/MapTime.css'
import './nodata.css'

export type MapTimeProps = {
  /** Секунда карты */
  t: number
  /** live — карта идёт (точка); paused — стоит (значок и слово); delay — данные отстают (песочные часы); nodata / lost — данные не приходят (lost — дольше 2 минут); at — момент под курсором; done — карта кончилась */
  state: 'live' | 'paused' | 'delay' | 'nodata' | 'lost' | 'at' | 'done'
  /** Значок задержки; по умолчанию — песочные часы */
  delayIcon?: IconName
  /** Слово у «нет данных» */
  nodataLabel?: string
  /** Слово у паузы («Пауза») */
  pauseLabel?: string
  className?: string
  style?: CSSProperties
}

/** Время карты плашкой на шкале графика */
export function MapTime({ t, state, pauseLabel, nodataLabel, delayIcon = 'hourglass', className, style }: MapTimeProps) {
  return <div className={['num map-time', 'map-time--' + state, className].filter(Boolean).join(' ')} style={style}>
    {state === 'live' && <LiveDot />}
    {state === 'paused' && <><Icon name="pause" size={12} />{pauseLabel && <span>{pauseLabel}</span>}</>}
    {(state === 'delay' || state === 'nodata' || state === 'lost') && <><Icon name={state === 'delay' ? delayIcon : 'wifi-off'} size={12} />{nodataLabel && <span>{nodataLabel}</span>}</>}
    {clock(t)}
  </div>
}
