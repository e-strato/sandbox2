/** Лаба адаптива «Турниры» v6 (16.12, дирижёр: «почему на телефоне нет календаря? календарь же на телефоне»): на телефоне — месяц, а не неделя:
 *  сетка 7 × 5–6 (дни прошлого и следующего месяца — тусклые), в дне — число и до трёх точек турниров цветом игры; стрелки — соседний месяц;
 *  под сеткой — турниры выбранного дня строками, как в v2–v5. Планшет и компьютер — Calendar v13 продукта.
 *  ---
 *  v2–v5 (_app-p1 … _app-p8): на телефоне (до 799) календарь месяца — простыня на 8000 px, полосы не читаются.
 *  Вместо него — неделя: строка из семи дней (точки — сколько турниров идёт, цветом игры), стрелки — соседняя неделя, «Сегодня» — назад;
 *  под ней — турниры выбранного дня строками: лого, имя…, игра и даты, тир. Тап по турниру — панель дня продукта (матчи турниров в этот день).
 *  Идея недели — из лабы Codex (adaptive-codex v2). Месяц / год — на планшете и компьютере, как в продукте (Calendar v13). */
import { useState } from 'react'
import { t } from '@/i18n'
import { Button } from '@/atoms/Button'
import { TierTag } from '@/atoms/TierTag'
import { GameIcon } from '@/engine/schedule/GameIcon'
import { Calendar as Base, MON, spanDays, Mark, type CalendarProps } from '@/engine/tournaments/Calendar/v13/Calendar'
import { usePhone } from './narrow'

export * from '@/engine/tournaments/Calendar/v13/Calendar'
const WD = t('tournament:calendar.weekdays', { returnObjects: true }) as unknown as string[]
const GEN = t('pages:tours.months', { returnObjects: true }) as unknown as string[]
const iso = (d: Date) => d.toISOString().slice(0, 10)
const day = (s: string) => new Date(s + 'T00:00:00Z')
const add = (s: string, n: number) => iso(new Date(day(s).getTime() + n * 864e5))
const monday = (s: string) => add(s, -((day(s).getUTCDay() + 6) % 7))
const dm = (s: string) => { const d = day(s); return `${d.getUTCDate()}.${String(d.getUTCMonth() + 1).padStart(2, '0')}` }

export function Calendar(p: CalendarProps) {
  const phone = usePhone()
  return phone ? <Week {...p} /> : <Base {...p} />
}

function Week({ rows, play, now, color, focus, onDayClick, top }: CalendarProps) {
  const [sel, setSel] = useState(now)
  // сетка месяца выбранного дня: с понедельника недели первого числа, 5–6 недель
  const first = sel.slice(0, 8) + '01', m = day(first), mo = m.getUTCMonth()
  const start = monday(first), nW = Math.ceil(((day(first).getUTCDay() + 6) % 7 + new Date(Date.UTC(m.getUTCFullYear(), mo + 1, 0)).getUTCDate()) / 7)
  const days = Array.from({ length: nW * 7 }, (_, i) => add(start, i))
  const shift = (n: number) => { const d = new Date(Date.UTC(m.getUTCFullYear(), mo + n, 1)); setSel(iso(d)) }
  const on = (id: string, d: string) => (play[id] ?? spanDays(rows.find((x) => x.id === id)!.from, rows.find((x) => x.id === id)!.to)).has(d)
  const R = rows.filter((x) => !focus || focus.has(x.id))
  const of = (d: string) => R.filter((x) => on(x.id, d)).sort((a, b) => a.tier - b.tier || a.from.localeCompare(b.from))
  const list = of(sel)
  return <div className="tweek tweek--month">
    {top && <div className="tweek__top">{top}</div>}   {/* «Прошедшие турниры» — над календарём, как на компьютере и планшете */}
    <div className="tweek__hd">
      <Button variant="secondary" size="s" icon="chevron-left" iconOnly aria-label="−1" onClick={() => shift(-1)} />
      <b className="tweek__mo">{MON[mo]} {m.getUTCFullYear()}</b>
      <Button variant="secondary" size="s" icon="chevron-right" iconOnly aria-label="+1" onClick={() => shift(1)} />
      {now.slice(0, 7) !== sel.slice(0, 7) && <Button variant="tonal" size="s" className="tweek__today" onClick={() => setSel(now)}>{t('tournament:calendar.today')}</Button>}
    </div>
    <div className="tweek__wd">{WD.map((w) => <small key={w}>{w}</small>)}</div>
    <div className="tweek__days">{days.map((d) => { const n = of(d)
      return <Button key={d} variant="secondary" size="s" className={'tweek__d' + (d === sel ? ' is-on' : '') + (d === now ? ' is-now' : '') + (day(d).getUTCMonth() !== mo ? ' is-out' : '')} onClick={() => setSel(d)}>
        <b className="num">{day(d).getUTCDate()}</b>
        <span className="tweek__dots">{n.slice(0, 3).map((x) => <i key={x.id} style={{ background: color[x.id] }} />)}</span>
      </Button> })}</div>
    <div className="tweek__sub"><b>{t('pages:tours.dayMonth', { d: day(sel).getUTCDate(), month: GEN[day(sel).getUTCMonth()] })}{sel === now ? t('pages:tours.today') : ''}</b>
      <span>{list.length ? t('pages:tours.toursN', { count: list.length }) : t('pages:tours.toursNone')}</span></div>
    <div className="tweek__list">{list.length ? list.map((x) => <Button key={x.id} variant="secondary" size="s" className={'tweek__t' + (x.to < now ? ' is-done' : '')} onClick={() => onDayClick(sel)}>
        <Mark t={x} size={28} />
        <span className="tweek__tn"><b>{x.name}</b><small><GameIcon game={x.game} size={12} />{dm(x.from)} – {dm(x.to)}</small></span>
        <TierTag tier={x.tier} size="sm" />
      </Button>) : <p className="tweek__0">{t('pages:tours.noToursDay')}</p>}</div>
  </div>
}
