import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { locale, t } from '@/i18n'
import { Button } from '@/atoms/Button'
import { TierTag } from '@/atoms/TierTag'
import { Icon } from '@/atoms/Icon'
import { EmptyState } from '@/atoms/EmptyState'
import { GAMES } from '@/engine/schedule/data'
import { GameIcon } from '@/engine/schedule/GameIcon'
import { Calendar, Mark, type CalendarProps, type Tour } from '@/engine/tournaments/Calendar'
import { tourRows, usd, type RealMatch } from '@/engine/tournaments/data'
import { gameSet, useGames } from '@/engine/common/GamesFilter'
import { query, tourLink } from '../routes'

const date = (iso: string) => new Date(iso + 'T00:00:00Z')
const iso = (d: Date) => d.toISOString().slice(0, 10)
const add = (day: string, n: number) => iso(new Date(+date(day) + n * 86400000))
const fmt = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale(), { timeZone: 'UTC', ...opts })
const short = fmt({ month: 'short', day: 'numeric' })
const month = fmt({ month: 'long', year: 'numeric' })
const full = fmt({ weekday: 'short', day: 'numeric', month: 'long' })
const weekdays = t('tournament:calendar.weekdays', { returnObjects: true }) as string[]
const monday = (day: string) => add(day, -((date(day).getUTCDay() + 6) % 7))
const plays = (p: CalendarProps, item: Tour, day: string) =>
  p.play[item.id]?.has(day) ?? (day >= item.from && day <= item.to)

function Row({ item, open, pYear }: { item: Tour, pYear: string, open?: () => void }) {
  const target = tourLink(item)
  const body = <>
    <Mark t={item} size={36} />
    <span className="ac-tour-copy"><b>{item.name}</b>
      <small><GameIcon game={item.game} size={14} />{GAMES.find(g => g.id === item.game)?.name}
        <span>{short.format(date(item.from))} – {short.format(date(item.to))}{item.to.slice(0, 4) !== pYear && ' ' + item.to.slice(0, 4)}</span></small>
    </span>
    <span className="ac-tour-tier"><TierTag tier={item.tier} size="sm" />{item.prize > 0 && <small>{usd(item.prize)}</small>}</span>
    {(open || target) && <Icon name="chevron-right" size={16} />}
  </>
  if (target) return <a className="ac-tour" href={target}>{body}</a>
  return open ? <Button className="ac-tour" size="l" variant="secondary" onClick={open}>{body}</Button> : <div className="ac-tour">{body}</div>
}

const phone = window.matchMedia('(max-width: 799px)')
// Тянем панель только за шапку. Остальная её часть прокручивает список.
function useDismissDay(open: boolean) {
  useEffect(() => {
    if (!open) return
    const sheet = document.querySelector<HTMLElement>('.tournaments-page-sd')
    if (!sheet) return
    let start: number | null = null
    const down = (e: PointerEvent) => {
      if (!phone.matches || !e.isPrimary || (e.target as Element).closest('button, a, .side-panel__bd')) return
      start = e.clientY
      sheet.setPointerCapture(e.pointerId)
      sheet.style.transition = 'none'
    }
    const move = (e: PointerEvent) => {
      if (start !== null) sheet.style.translate = '0 ' + Math.max(e.clientY - start, 0) + 'px'
    }
    const up = (e: PointerEvent) => {
      if (start === null) return
      const close = e.type === 'pointerup' && e.clientY - start > 72
      start = null
      sheet.style.transition = ''
      sheet.style.translate = ''
      if (close) sheet.querySelector<HTMLButtonElement>('.side-panel__sq')?.click()
    }
    sheet.addEventListener('pointerdown',down)
    sheet.addEventListener('pointermove',move)
    sheet.addEventListener('pointerup',up)
    sheet.addEventListener('pointercancel',up)
    return () => {
      sheet.removeEventListener('pointerdown',down)
      sheet.removeEventListener('pointermove',move)
      sheet.removeEventListener('pointerup',up)
      sheet.removeEventListener('pointercancel',up)
    }
  },[open])
}
function byWeek() {
  const mode = query.get('calendar')
  return mode === 'week'
}
export const periodLabel = () => byWeek() ? t('profile:periods.week') : t('pages:tours.month')

export function Week(p: CalendarProps & { past: Tour[], matches: Record<string, RealMatch[]> }) {
  const { now, rows, dayOn, focus, onDayClick, past, mode } = p
  useDismissDay(!!dayOn)
  const small = useSyncExternalStore(cb => {
    phone.addEventListener('change', cb)
    return () => phone.removeEventListener('change', cb)
  }, () => phone.matches)
  const isMonth = !byWeek()
  const [day, pick] = useState(query.get('day') || now)
  const [archive, show] = useState(query.get('state') === 'past')
  const [limit, more] = useState<number>(() => history.state?.archiveLimit ?? 10)
  const list = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!archive || !list.current) return
    list.current.scrollTop = history.state?.archiveTop ?? 0
    if (history.state?.offset) window.scrollTo(0, history.state.offset)
  }, [archive])
  function expand() {
    history.replaceState({ ...history.state, archiveLimit: limit + 10 }, '')
    more(limit + 10)
  }
  const games = gameSet(useGames())
  const first = useRef(true)
  const startTouch = useRef<{x:number, y:number} | null>(null)
  const pin = rows.find(item => focus?.has(item.id))
  useEffect(() => {
    if (pin) {
      const start = pin.from <= now && pin.to >= now ? now : pin.from
      const dates = Array.from(p.play[pin.id] ?? []).sort()
      pick(dates.find(d => d >= start) || dates[0] || start)
      show(false)
    }
  }, [pin?.id, now])
  useEffect(() => {
    if (first.current && query.get('state') === 'day') onDayClick(day)
    first.current = false
  }, [])
  useEffect(() => {
    const url = new URL(location.href)
    url.searchParams.set('state', dayOn ? 'day' : archive ? 'past' : 'calendar')
    url.searchParams.set('day', day)
    history.replaceState(history.state, '', url)
  }, [day, archive, dayOn])

  if (mode === 'year' && !small && !archive) return <Calendar {...p} top={null} onMonth={ym => {
    show(false); pick(ym === now.slice(0, 7) ? now : ym + '-01'); p.onMonth(ym)
  }} />
  const start = day.slice(0, 7) + '-01'
  const shift = (n: number) => {
    if (!isMonth) return add(day, n * 7)
    const d = date(start)
    d.setUTCMonth(d.getUTCMonth() + n)
    const end = new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate()
    d.setUTCDate(Math.min(end, date(day).getUTCDate()))
    return iso(d)
  }
  const begin = monday(isMonth ? start : day)
  const count = isMonth ? Math.ceil((+date(shift(1).slice(0,7)+'-01') - +date(begin)) / 604800000) * 7 : 7
  const days = Array.from({ length: count }, (_, n) => add(begin, n))
  const current = rows.filter(x => plays(p, x, day))
  const active = current.filter(x => !focus || focus.has(x.id)).sort((a, b) =>
    Number(focus?.has(b.id) ?? false) - Number(focus?.has(a.id) ?? false) || a.tier - b.tier || a.name.localeCompare(b.name))
  const matchCount = current.reduce((n, item) => n + (p.matches[item.id] ?? []).filter(m => m.day === day).length, 0)
  const totals: Record<string, number> = {}
  if (isMonth && !small) for (const x of rows) {
    for (const m of p.matches[x.id] ?? []) if (plays(p, x, m.day)) totals[m.day] = (totals[m.day] || 0) + 1
  }
  const historyRows = past.slice()
  const ep = archive && tourRows().find(x => x.id === 'universe-ep7')
  if (ep && games.has('dota2') && !past.some(item => tourLink(item) === tourLink(ep))) historyRows.push({ ...ep, game: 'dota2' })
  historyRows.sort((a, b) => b.to.localeCompare(a.to))
  return <section className="ac-agenda" data-archive={archive}>
    {!archive && <div className="ac-dates">
      <div className="ac-month">
        <Button variant="tonal" size="m" icon="chevron-left" aria-label={full.format(date(shift(-1)))} onClick={() => pick(shift(-1))} />
        <h2>{month.format(date(day))}</h2>
        <Button variant="tonal" size="m" icon="chevron-right" aria-label={full.format(date(shift(1)))} onClick={() => pick(shift(1))} />
        <Button variant="ghost" size="m" onClick={() => pick(now)}>{t('tournament:calendar.today')}</Button>
      </div>
      {isMonth && !small ? <Calendar {...p} mode="month" top={null} start={day.slice(0,7)} perDay={totals}
        dayOn={day} onDayClick={d => { pick(d); onDayClick(d) }} /> : <div className="ac-week" key={begin} data-month={isMonth}
        onTouchStart={e => { const a=e.touches[0]; startTouch.current = e.touches.length === 1 ? {x:a.clientX,y:a.clientY} : null }}
        onTouchEnd={e => {
          const a=startTouch.current
          startTouch.current=null
          if (!a || a.x < 26 || e.touches.length) return
          const dx=e.changedTouches[0].clientX-a.x, dy=e.changedTouches[0].clientY-a.y
          if (Math.abs(dx)>54 && Math.abs(dx)>Math.abs(dy)*2) pick(shift(dx<0 ? 1 : -1))
        }}>
        {isMonth && weekdays.map(label => <small key={label}>{label}</small>)}
        {days.map((d,i) => {
          const items = rows.filter(item => plays(p, item, d) && (!focus || focus.has(item.id)))
          return <Button key={d} variant={d === day ? 'primary' : 'ghost'} size="m" className="ac-date"
            pressed={day === d} onClick={() => { if (day === d) onDayClick(d); else pick(d) }}
            aria-label={full.format(date(d)) + ', ' + t('pages:tours.toursN', { count: items.length })}
            data-out={d.slice(0,7) !== day.slice(0,7)} data-today={now === d}>
            {!isMonth && <small>{weekdays[i]}</small>}{Number(d.slice(8))}
            <span>{Array.from(new Set(items.map(x => x.game))).sort().slice(0,3).map(g => <i key={g} data-game={g} />)}</span>
          </Button>
        })}
      </div>}
    </div>}
    <div className="ac-day-title">
      <h2>{archive ? t('pages:tours.pastTitle') : full.format(date(day))}</h2>
      {!archive && <Button variant="secondary" size="m" iconEnd="chevron-right" className="ac-open-day" onClick={() => onDayClick(day)}>
        {matchCount ? matchCount + ' ' + t('tournament:calendar.match', { count: matchCount }) : t('pages:tours.toursN', { count: current.length })}
      </Button>}
    </div>
    <div className="ac-day-list" ref={list} onClickCapture={e => {
      if (archive) history.replaceState({ ...history.state, archiveTop: e.currentTarget.scrollTop }, '')
    }}>
      {(archive ? historyRows.slice(0, limit) : active).map(item =>
        <Row key={item.id} item={item} pYear={now.slice(0, 4)} open={archive ? undefined : () => onDayClick(day)} />)}
    </div>
    {!(archive ? historyRows : active).length && <EmptyState title={t('pages:tours.toursNone')} />}
    {archive && historyRows.length > limit && <Button variant="secondary" size="m" onClick={expand}>{t('common:tools.showMore', { n: Math.min(10, historyRows.length - limit) })}</Button>}
    <Button variant="ghost" iconStart="calendar" size="m" className="ac-archive" onClick={() => { show(!archive); window.scrollTo(0,0) }}>
      {archive ? t('pages:tours.calendar') : t('pages:tours.pastShow')}<span>{archive ? '' : historyRows.length}</span><Icon name="chevron-right" size={16} />
    </Button>
  </section>
}
