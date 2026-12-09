/** Лента событий — нижняя строка карточки (задача 249). Плашки в один ряд: итоги за 15 мин, затем факты; ряд прокручивается колесом.
 *  Плашка: значок события цветом стороны, команды — тегом S (лого + короткое имя из базы), время — часы + ступенька, цифры — моноширинным.
 *  Наведение — подсказка (атом Tooltip) над плашкой: команда, что, когда, перевес до → после. «Все · N» у правого края — весь список (атом Popover, прокрутка внутри; Esc, клик мимо — закрыть).
 *  Кнопки «Комментарии» / Twitch — позже, справа. Строка — 16 по высоте, как прежняя бегущая: карточка остаётся 242. */
import { useRef } from 'react'
import { Icon } from '@/atoms/Icon'
import { EntityTag } from '@/atoms/EntityTag'
import { Tooltip } from '@/atoms/Tooltip'
import { Popover } from '@/atoms/Popover'
import { DB } from '@/data/db'
import { t } from '@/i18n'
import { type LiveMatch, clock, short } from '@/engine/schedule/liveData'
import { type FeedItem, feedOf, rowOf, agoStep } from './feed'
import './EventFeed.css'

/** цифры в тексте — моноширинным */
const num = (tx: string) => tx.split(/(<?\d[\d:,.]*(?:k\b)?)/).map((p, i) => (i % 2 ? <span key={i} className="num">{p}</span> : p))
const tagOf = (id: string) => (DB().team(id) as { tag?: string } | null)?.tag ?? short(id)

/** текст плашки: названия команд — тегом S; пробел рядом с тегом — отступом тега, а не пробелом шрифта */
function Text({ m, tx }: { m: LiveMatch; tx: string }) {
  const names = [m.a, m.b].flatMap((id) => [DB().team(id)?.name, short(id), tagOf(id)].filter(Boolean).map((n) => [n as string, id] as const)).sort((x, y) => y[0].length - x[0].length)
  if (!names.length) return <>{num(tx)}</>
  const P = tx.split(new RegExp('(' + names.map(([n]) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')'))
  const team = (i: number) => (i % 2 === 1 ? names.find(([n]) => n === P[i])?.[1] : undefined)
  return <>{P.map((p, i) => {
    const id = team(i)
    if (id) return <EntityTag key={i} kind="team" id={id} size="s" plain label={tagOf(id)} className={'event-feed__team' + (P[i - 1]?.endsWith(' ') ? ' has-gap' : '')} />
    let q = p; if (team(i - 1) && q.startsWith(' ')) q = q.slice(1); if (team(i + 1) && q.endsWith(' ')) q = q.slice(0, -1)
    return q ? <span key={i}>{num(q)}</span> : null
  })}</>
}

const sideCls = (e: FeedItem) => (e.side != null ? ' is-' + (e.side ? 'b' : 'a') : '')

function Plate({ e, m }: { e: FeedItem; m: LiveMatch }) {
  return <Tooltip side="top" align="start" content={<Tip e={e} m={m} />}>
    <span className={'event-feed__tag is-imp' + e.imp + sideCls(e)} tabIndex={0}>
      <Icon name={e.icon} size={12} />
      <span className="event-feed__tx"><Text m={m} tx={e.short ?? e.title} />{e.t != null && <span className="event-feed__ago"><Icon name="clock" size={10} />{num(agoStep(m.t - e.t))}</span>}</span>
    </span>
  </Tooltip>
}

/** подсказка плашки: команда, что целиком, когда, перевес до → после */
function Tip({ e, m }: { e: FeedItem; m: LiveMatch }) {
  return <span className="event-feed__tip">
    {e.side != null && <EntityTag kind="team" id={e.side ? m.b : m.a} size="s" label={tagOf(e.side ? m.b : m.a)} />}
    <b className="event-feed__h">{num(e.title)}</b>
    {e.more.map((s, i) => <span key={i} className="event-feed__sub">{num(s)}</span>)}
  </span>
}

/** весь список — по времени, прокрутка внутри */
function All({ list }: { list: FeedItem[] }) {
  return <>
    <b className="event-feed__h">{t('schedule:liveCard.feed.list')} · <span className="num">{list.length}</span></b>
    <div className="event-feed__scroll">{list.map((q) => <div key={q.id} className={'event-feed__row is-imp' + q.imp + sideCls(q)}>
      <Icon name={q.icon} size={12} />
      <span className="event-feed__rtx"><span>{num(q.title)}</span><small>{num((q.t != null ? q.more.slice(1) : q.more.slice(0, 1)).join(' · '))}</small></span>
      {q.t != null && <i className="num">{clock(q.t)}</i>}
    </div>)}</div>
  </>
}

export function EventFeed({ m }: { m: LiveMatch }) {
  const list = feedOf(m), row = rowOf(m, list), strip = useRef<HTMLDivElement>(null)
  // колесо мыши — прокрутка ряда вбок
  const wheel = (ev: React.WheelEvent) => { const el = strip.current; if (el && Math.abs(ev.deltaY) > Math.abs(ev.deltaX)) el.scrollLeft += ev.deltaY }
  return <div className="live-card-foot event-feed">
    <div ref={strip} className="event-feed__strip" onWheel={wheel}>{row.length ? row.map((e) => <Plate key={e.id} e={e} m={m} />) : <span className="event-feed__none">{t('schedule:liveCard.feed.none')}</span>}</div>
    {list.length > 0 && <Popover side="top" align="end" label={t('schedule:liveCard.feed.list')} className="event-feed__list" autoFocus={false}
      trigger={<button type="button" className="event-feed__tag event-feed__all">{t('schedule:liveCard.feed.all')} · <span className="num">{list.length}</span><Icon name="chevron-down" size={12} className="event-feed__chev" /></button>}>
      <All list={list} />
    </Popover>}
  </div>
}
