import { useState } from 'react'
import { Segment as Tabs, type SegmentProps } from '@/atoms/Segment'
import { Popover } from '@/atoms/Popover'
import { Button } from '@/atoms/Button'

// Обе версии получают готовые подписи и счётчики из SchedulePage.
export function Segment<V extends string>(props: SegmentProps<V>) {
  const [open, setOpen] = useState(false)
  if (props.className !== 'schedule-page-tabs' || document.body.dataset.tabs !== 'menu' || matchMedia('(min-width: 1200px)').matches)
    return <Tabs {...props} />
  const current = props.options.find(o => o.value === props.value)
  return <Popover label={props['aria-label']} align="end" open={open} onOpenChange={setOpen}
    className="ac-options" trigger={<Button className="ac-status" variant="secondary" size="m" iconEnd="chevron-down">{current?.label}</Button>}>
    {props.options.map(o => <Button key={o.value} variant={o === current ? 'tonal' : 'ghost'} size="m"
        pressed={o === current} onClick={() => { props.onChange?.(o.value); setOpen(false) }}>{o.label}</Button>)}
  </Popover>
}
