/** ЛАБА card-cs-lol v26 / v27 — нижняя строка карточки для CS2 и LoL: те же EventChip, «Все · N» и стили EventFeed, значок — маской */
import type { CSSProperties, ReactNode } from 'react'
import { EventChip } from '@/atoms/EventChip'
import { Icon } from '@/atoms/Icon'
import { Popover } from '@/atoms/Popover'
import '@/engine/schedule/LiveCard/EventFeed/v1/EventFeed.css'
import { x8 } from './tx8'
import { useHide } from './hide'
import './feed8.css'

export type Tone8 = 'ct' | 't' | 'blue' | 'red' | 'gold'
export function Mask({ img, tone, size = 12, title, style }: { img: string; tone?: Tone8; size?: number; title?: string; style?: CSSProperties }) {
  return <i className={'mask8' + (tone ? ' is-' + tone : '')} role={title ? 'img' : undefined} aria-label={title} title={title} style={{ ...style, width: size, height: size, '--m': `url("${img}")` } as CSSProperties} />
}

export type Item8 = { id: string; img: string; /** вместо маски — свой знак (лого команды в вето) */ ic?: ReactNode; tone?: Tone8; at?: string; text: string; strong?: boolean }
/** next — что скоро появится (Барон, дракон): первыми, тихо; счёт не выдаёт, поэтому не размываем */
export function Feed8({ items, prefix, open, next = [] }: { items: Item8[]; prefix?: string; open?: boolean; next?: { id: string; img: string; text: string; left?: string }[] }) {
  const { hide } = useHide()
  return <div className={'live-card-foot event-feed' + (hide ? ' is-hidden8' : '')}><div className="event-feed__strip">
    {prefix && items.length > 0 && <span className="event-feed__none">{prefix}</span>}
    {next.map((e) => <EventChip key={e.id} className="feed8__next" tone="quiet" tabIndex={0}><Mask img={e.img} tone="gold" /><span>{e.text}</span>{e.left && <b className="num feed8__left">{e.left}</b>}</EventChip>)}
    {items.slice(0, 5).map((e) => <EventChip key={e.id} className="feed8__ev" tone={e.strong ? 'strong' : 'normal'} tabIndex={0}>{e.ic ?? <Mask img={e.img} tone={e.tone} />}{e.at && <span className="num feed8__at">{e.at}</span>}<span>{e.text}</span></EventChip>)}
    {!items.length && !next.length && <span className="event-feed__none">{x8('Событий пока нет')}</span>}
  </div>
    {items.length > 0 && !hide && <Popover side="top" align="end" label={x8('События')} className="event-feed__list" autoFocus={false} defaultOpen={open}
      trigger={<EventChip className="event-feed__all" onClick={() => {}}>{x8('Все')} · <span className="num">{items.length}</span><Icon name="chevron-down" size={12} className="event-feed__chev" /></EventChip>}>
      <b className="event-feed__h">{x8('События')}{prefix ? ' · ' + prefix : ''} · <span className="num">{items.length}</span></b>
      <div className="event-feed__scroll">{items.map((e) => <div key={e.id} className="event-feed__row">{e.ic ?? <Mask img={e.img} tone={e.tone} />}<span className="event-feed__rtx"><span>{e.text}</span></span>{e.at && <i className="num">{e.at}</i>}</div>)}</div>
    </Popover>}
  </div>
}
