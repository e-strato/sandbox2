/** Лаба adaptive-matches v3 — вкладки статуса «Live / Upcoming / Results» на планшете и телефоне (пачка 1, комм. 1: «вынести в дропдаун, мельче по ширине»).
 *  Кнопка — атом Button secondary: серая, как сегменты рядом (v8, дирижёр: «не чёрная, серая, как дропдаун»), список — Popover + MenuList (галочка у выбранного). Остальные сегменты страницы и всё от 1200 — Segment продукта. */
import { useState } from 'react'
import { Segment as Base, type SegmentProps } from '@/atoms/Segment'
import { Button } from '@/atoms/Button'
import { Popover } from '@/atoms/Popover'
import { MenuRow } from '@/atoms/MenuList'
import { useNarrow } from './narrow'

export * from '@/atoms/Segment'
export function Segment<V extends string | number>(p: SegmentProps<V>) {
  const narrow = useNarrow(), [open, setOpen] = useState(false)
  if (!narrow || !p.className?.includes('schedule-page-tabs')) return <Base {...p} />
  const cur = p.options.find((o) => o.value === p.value)
  return <Popover open={open} onOpenChange={setOpen} align="end" label={p['aria-label']} className="nt-menu"
    trigger={<Button variant="secondary" size="s" iconEnd="chevron-down" className="nt-btn">{cur?.label}</Button>}>
    {p.options.map((o) => <MenuRow key={o.value} label={o.label} end="check" checked={o.value === p.value} onClick={() => { p.onChange?.(o.value); setOpen(false) }} />)}
  </Popover>
}
