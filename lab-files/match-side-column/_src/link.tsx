/** v23: список событий в правой колонке связан с графиком — нажал событие, момент виден на линии; навёл на график — событие подсвечено.
 *  Раньше так умел только список у графика (Side в MapTab). График сообщает свой момент и «сейчас», колонка их берёт. */
import { useEffect, useSyncExternalStore, type ComponentProps } from 'react'
import { MapGraph } from '@/engine/match/MapGraph'

type Link = { moment: number | null; now?: number; onMoment?: (t: number | null) => void }
let cur: Link | null = null
const subs = new Set<() => void>()
const put = (l: Link | null) => { cur = l; subs.forEach((f) => f()) }
export const useGraphLink = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f) }, () => cur)

export function LinkedGraph(p: ComponentProps<typeof MapGraph>) {
  const moment = p.moment ?? null, now = p.now == null ? undefined : Math.floor(p.now), { onMoment } = p
  useEffect(() => put({ moment, now, onMoment }), [moment, now, onMoment])
  useEffect(() => () => put(null), [])
  return <MapGraph {...p} />
}
