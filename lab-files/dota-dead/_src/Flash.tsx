/** Лаба dota-dead v8 (дирижёр 09.12: «один компонент подсветки: золото — золотом, убийство (рост счёта) — белым, смерть — красным»).
 *  Flash — вспышка на всю ячейку: вспыхивает и гаснет за 1,1 с. Ставится внутрь ячейки (position: relative); новая вспышка — новый key.
 *  useFlash(value) — номер вспышки: растёт, когда значение увеличилось (для счёта и золота). Кандидат в атом ui (Flash). */
import { useEffect, useRef, useState } from 'react'

export type FlashTone = 'gold' | 'up' | 'down'
export function Flash({ tone }: { tone: FlashTone }) { return <i className={'flash flash--' + tone} aria-hidden /> }

export function useFlash(value: number | string, on = true, grow = true): number {
  const [n, setN] = useState(0), prev = useRef(value)
  useEffect(() => { const p = prev.current; prev.current = value; if (!on || p === value) return; if (!grow || (typeof value === 'number' && typeof p === 'number' && value > p) || typeof value === 'string') setN((x) => x + 1) }, [value, on, grow])
  return n
}
