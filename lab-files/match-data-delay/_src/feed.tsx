/** Лаба match-data-delay: связь с источником данных.
 *  Правило: данные вовремя (≤ 15 с) — ничего не показываем; 15 с – 2 мин — «отстают»; дольше 2 мин — «нет данных».
 *  Пока данных нет, карта стоит на последней пришедшей секунде: своё время не дорисовываем. Вернулись — линия догоняет сама.
 *  ‼️ Пример: связь рвётся по настройке, время идёт как настоящее (×1). */
import { useEffect, useState } from 'react'
import { Button } from '@/atoms/Button'
import { Icon } from '@/atoms/Icon'

export type Moment = 'pre' | 'early' | 'late'
export type Link = 'ok' | 'lag' | 'lost' | 'back' | 'pause'
/** v9: значок задержки — кандидаты */
export type DelayIcon = 'wifi-weak' | 'signal-low' | 'sync' | 'hourglass'
export type LabSet = { v: 'v1' | 'v2' | 'v3' | 'v4' | 'v5' | 'v6' | 'v7' | 'v8' | 'v9'; moment: Moment; link: Link; icon: DelayIcon }
/** at — последняя пришедшая секунда карты; age — сколько секунд назад она пришла */
export type Feed = { kind: 'ok' | 'lag' | 'lost'; at: number; age: number; /** только что вернулись */ back: boolean; /** карта на паузе, связь в порядке */ paused?: boolean }

const START: Record<Moment, number> = { pre: -72, early: 450, late: 2010 }
const LOST_S = 120, BACK_AT = 5, CATCH = 0.9
const AGE: Record<Link, number> = { ok: 0, lag: 40, lost: 134, back: 40, pause: 0 }

export function useFeed({ moment, link }: LabSet): Feed {
  const [el, setEl] = useState(0)   // секунд с открытия
  useEffect(() => { setEl(0); const t0 = performance.now(), id = setInterval(() => setEl((performance.now() - t0) / 1000), link === 'back' ? 50 : 250); return () => clearInterval(id) }, [moment, link])
  const from = START[moment]
  if (link === 'ok') return { kind: 'ok', at: from + el, age: 0, back: false }
  if (link === 'pause') return { kind: 'ok', at: from, age: 0, back: false, paused: true }
  if (link === 'back' && el >= BACK_AT) {
    const q = Math.min(1, (el - BACK_AT) / CATCH), miss = AGE.back + BACK_AT
    return { kind: 'ok', at: from + miss * (1 - (1 - q) ** 3) + Math.max(0, el - BACK_AT - CATCH), age: 0, back: el < BACK_AT + 4 }
  }
  const age = Math.floor(AGE[link] + el)
  return { kind: age > LOST_S ? 'lost' : 'lag', at: from, age, back: false }
}

/** Время карты: −1:12 до горна, 0:00 и дальше */
export const clock = (s: number) => { const x = Math.abs(Math.trunc(s)); return (s <= -1 ? '−' : '') + Math.floor(x / 60) + ':' + String(x % 60).padStart(2, '0') }
/** «40 с» / «2:14» */
export const ago = (s: number) => (s < 60 ? s + ' с' : Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'))

/** v3: строка над графиком; данные вовремя — строки нет */
export function DelayLine({ feed }: { feed: Feed }) {
  if (feed.kind === 'ok') return feed.back ? <span className="dl-line is-back"><Icon name="check" size={14} />Данные снова идут</span> : null
  const lost = feed.kind === 'lost'
  return <span className={'dl-line is-' + feed.kind} role="status"><Icon name="wifi-off" size={14} /><b>{lost ? 'Нет данных' : 'Данные отстают'}</b><span className="num">{ago(feed.age)}</span><small>на графике — до {clock(feed.at)}</small>{lost && <Button variant="tonal" size="s" onClick={() => location.reload()}>Обновить</Button>}</span>
}
