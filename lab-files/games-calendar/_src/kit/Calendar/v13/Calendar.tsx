/** ЧЕРНОВИК для ui/ — `ui/src/engine/tournaments/Calendar/v13` (лаба games-calendar v10; созвон 11.12, GS-084, GS-085; дирижёр 15.12: «v9 — отлично, делаем на компонентах»).
 *  Как v12, правки:
 *  · цвет полосы — по игре (`gameColors`: токены --c-game-*), тир-1 ярко, тир-2+ тем же цветом тише, прошедшие — серым; tourColors (свой цвет у турнира) убран;
 *  · каждый турнир — полосой с названием (раньше тир-2+ — линией 8 px без текста); тир-2+ ниже (20) и с белым текстом, на светлых тир-1 (CS2, LoL) текст тёмный;
 *  · дорожки — свои у каждой недели (высота недели — по её турнирам, до 8), раньше — общие на месяц;
 *  · `start` — первый месяц (прошлый месяц над текущим), открываемся на текущем; `top` — над первым месяцем внутри прокрутки (кнопка «Прошедшие турниры» и таблица);
 *  · текущий месяц ушёл с экрана — снизу по центру кнопка «Вернуться к сегодня» (Button secondary) — плавно к сегодняшнему дню; выбран турнир — кнопки нет (внизу его плашка);
 *  · наведение на день без мигания щелей: затемнение остальных дней — слоем ::before одного размера, меняется только прозрачность.
 *  Шапки (бренды, «Месяц / Год») здесь нет — она у страницы (TourFilter). */
import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Button } from '@/atoms/Button'
import { GameIcon } from '@/engine/schedule/GameIcon'
import { t as tr } from '@/i18n'
import type { GameId } from '@/engine/schedule/data'
import type { TourRow } from '@/engine/tournaments/data'
import '@/engine/tournaments/Calendar/v12/Calendar.css'   // база — v12; правки v13 — ./Calendar.css
import './Calendar.css'

export type Tour = TourRow & { game: GameId; ex?: boolean }
export type PlayDays = Record<string, Set<string>>
export const MON = tr('tournament:calendar.months', { returnObjects: true }) as unknown as string[]
const WD = tr('tournament:calendar.weekdays', { returnObjects: true }) as unknown as string[]
const iso = (d: Date) => d.toISOString().slice(0, 10)
const day = (s: string) => new Date(s + 'T00:00:00Z')
const add = (d: Date, n: number) => new Date(d.getTime() + n * 864e5)
export const spanDays = (from: string, to: string) => { const out = new Set<string>(); for (let d = day(from); iso(d) <= to; d = add(d, 1)) out.add(iso(d)); return out }
export const word = (n: number) => tr('tournament:calendar.match', { count: n })
export const short = (t: Tour) => t.short || t.name
export const logoOf = (t: Tour) => (t.logo ? window.DB.url(t.logo) ?? undefined : undefined)

/** Цвет полосы — по игре (GS-084, дирижёр 15.12: Dota красная, CS2 жёлтая, LoL бирюзовая — токены --c-game-*): тир-1 — цветом игры, остальные — тем же цветом тише */
export function gameColors(rows: Tour[]) {
  return Object.fromEntries(rows.map((t) => [t.id, t.tier > 1 ? `color-mix(in srgb, var(--c-game-${t.game}) 50%, var(--c-surface-2))` : `var(--c-game-${t.game})`])) as Record<string, string>
}

/** Кубок двух цветов — у турнира без логотипа (тир 3–4): чаша делится пополам, как щит с перекрестием; цвета — по названию турнира */
const CUP = [['#c0392b', '#f1c40f'], ['#2e86de', '#ecf0f1'], ['#27ae60', '#f39c12'], ['#8e44ad', '#1abc9c'], ['#d35400', '#34495e'], ['#16a085', '#e74c3c']]
const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7)
export function Cup({ name, size = 20 }: { name: string; size?: number }) {
  const [a, b] = CUP[hash(name) % CUP.length], id = 'cup' + (hash(name) % 1e6)
  return (
    // svg: логотип-заглушка турнира (два цвета по имени)
    <svg className="calendar-cup" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <defs><clipPath id={id}><path d="M6 3h12v5a6 6 0 0 1-12 0zM4 4h2v4a3 3 0 0 1-2-3zM18 4h2v1a3 3 0 0 1-2 3zM11 14h2v4h3v3H8v-3h3z" /></clipPath></defs>
      <g clipPath={`url(#${id})`}><rect x="0" y="0" width="12" height="24" fill={a} /><rect x="12" y="0" width="12" height="24" fill={b} /></g>
    </svg>
  )
}
export const Mark = ({ t, size = 20 }: { t: Tour; size?: number }) => logoOf(t) ? <img className="calendar-lg" src={logoOf(t)} alt="" width={size} height={size} /> : <Cup name={t.name} size={size} />

function monthWeeks(ym: string) {
  const y = +ym.slice(0, 4), m = +ym.slice(5, 7) - 1
  const first = new Date(Date.UTC(y, m, 1)), n = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(), lead = (first.getUTCDay() + 6) % 7
  const cells: (string | null)[] = [...Array(lead).fill(null), ...Array.from({ length: n }, (_, i) => iso(add(first, i)))]
  while (cells.length % 7) cells.push(null)
  return Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7))
}

export type CalendarProps = {
  rows: Tour[]; play: PlayDays; now: string; color: Record<string, string>
  /** матчей в день — по всем турнирам */
  perDay: Record<string, number>
  mode: 'month' | 'year'
  /** выбранные в ленте турниры (бренд) — ярко, остальные тише */
  focus: Set<string> | null
  /** день в панели справа */
  dayOn: string | null
  onDayClick: (d: string) => void
  onMonth: (ym: string) => void
  /** Первый месяц (прошлый — над текущим); нет — с текущего. Есть — открываемся на текущем */
  start?: string
  /** Над первым месяцем, внутри прокрутки календаря (кнопка «Прошедшие турниры» и таблица) — видно, только если пролистать вверх */
  top?: ReactNode
}

const T1 = 8   // полос в неделе — до 8

export function Calendar({ rows, play, now, color, perDay, mode, focus, dayOn, onDayClick, onMonth, start, top }: CalendarProps) {
  const days = (t: Tour) => play[t.id] ?? spanDays(t.from, t.to)
  // 131-10: календарь — с текущего месяца (или со start)
  const months = useMemo(() => {
    const hi = rows.reduce((a, t) => (t.to > a ? t.to : a), now).slice(0, 7), out: string[] = []
    for (let d = new Date((start ?? now.slice(0, 7)) + '-01T00:00:00Z'); iso(d).slice(0, 7) <= hi; d = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1))) out.push(iso(d).slice(0, 7))
    return out
  }, [rows, now, start])
  const box = useRef<HTMLDivElement>(null)
  // прошлый месяц выше — открываемся на текущем
  const atNow = useRef(false)
  useLayoutEffect(() => { if (!start || atNow.current || mode !== 'month' || !rows.length) return; atNow.current = true
    box.current?.querySelector<HTMLElement>(`[data-ym="${now.slice(0, 7)}"]`)?.scrollIntoView({ block: 'start' }) }, [start, rows.length, mode])
  // выбран турнир в ленте — к его первому месяцу
  useLayoutEffect(() => {
    if (!focus || mode !== 'month') return
    const t = rows.filter((x) => focus.has(x.id)).sort((a, b) => (a.to < now ? 1 : 0) - (b.to < now ? 1 : 0) || a.from.localeCompare(b.from))[0]; if (!t) return
    const ym = (t.from < now ? now : t.from).slice(0, 7)
    box.current?.querySelector<HTMLElement>(`[data-ym="${ym}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [focus, mode])

  // ушли от текущего месяца (его не видно) — снизу по центру «Вернуться к сегодня»; нажал — плавно к сегодняшнему дню
  const [away, setAway] = useState(false)
  useEffect(() => { if (mode !== 'month') { setAway(false); return }
    const el = box.current?.querySelector<HTMLElement>(`[data-ym="${now.slice(0, 7)}"]`); if (!el) return
    const io = new IntersectionObserver(([e]) => setAway(!e.isIntersecting), { rootMargin: '-120px 0px -80px 0px' }); io.observe(el); return () => io.disconnect() }, [mode, now, rows.length])
  const toToday = () => { const el = box.current?.querySelector<HTMLElement>('.calendar__day.is-today') ?? box.current?.querySelector<HTMLElement>(`[data-ym="${now.slice(0, 7)}"]`); el?.scrollIntoView({ behavior: 'smooth', block: 'center' }) }

  const Month = (ym: string) => {
    const W = monthWeeks(ym)
    return (
      <section key={ym} className="calendar__m calendar-m" data-ym={ym}>
        <h3 className="calendar__mt">{MON[+ym.slice(5, 7) - 1]} <span>{ym.slice(0, 4)}</span></h3>
        <div className="calendar__wd">{WD.map((d) => <span key={d}>{d}</span>)}</div>
        <div className="calendar__grid">{W.map((w, wi) => <Fragment key={wi}>{Week(w)}</Fragment>)}</div>
      </section>
    )
  }

  const Week = (w: (string | null)[]) => {
    type Seg = { t: Tour; c0: number; c1: number; head: boolean; tail: boolean }
    const segs: Seg[] = []
    for (const t of rows) {
      const P = days(t); let i = 0
      while (i < 7) {
        if (!w[i] || !P.has(w[i]!)) { i++; continue }
        let j = i; while (j + 1 < 7 && w[j + 1] && P.has(w[j + 1]!)) j++
        segs.push({ t, c0: i, c1: j, head: !P.has(iso(add(day(w[i]!), -1))), tail: !P.has(iso(add(day(w[j]!), 1))) }); i = j + 1
      }
    }
    // дорожки — свои у каждой недели (высота недели — по её турнирам, GS-084): тир-1 первыми, потом по началу; до 8
    segs.sort((a, b) => a.t.tier - b.t.tier || a.c0 - b.c0 || b.c1 - a.c1)
    const ends: number[] = []; const L = new Map<Seg, number>()
    for (const sg of segs) { let l = ends.findIndex((e) => e < sg.c0); if (l < 0) l = ends.length; if (l >= T1) continue; ends[l] = sg.c1; L.set(sg, l) }
    const n1 = ends.length, n2 = 0
    // строки сетки: поле 8 · тир-1 по 30 · линии по 12 (8 + зазор 4) · низ дня 26
    const rowsT = `8px ${n1 ? `repeat(${n1}, 28px) ` : ''}${n2 ? `repeat(${n2}, 12px) ` : ''}minmax(10px, 1fr) 26px`
    const r1 = (l: number) => 2 + l
    return (
      <div className="calendar__wk calendar-wk" style={{ gridTemplateRows: rowsT }}>
        {w.map((d, c) => !d ? <div key={c} className="calendar__day is-none" style={{ gridColumn: c + 1, gridRow: '1 / -1' }} /> : (
          <button key={d} type="button" className={'calendar__day calendar-day' + (d === now ? ' is-today' : '') + (d < now ? ' is-past' : '') + (d === dayOn ? ' is-on' : '')} style={{ gridColumn: c + 1, gridRow: '1 / -1' }}
            onClick={() => onDayClick(d)} aria-label={tr('tournament:calendar.dayAria', { d: +d.slice(8), m: MON[+d.slice(5, 7) - 1] })}>
            <span className="tc-ft">{perDay[d] ? <span className="tc-cnt">{perDay[d]} {word(perDay[d])}</span> : null}{d === now && <span className="tc-today">{tr('tournament:calendar.today')}</span>}<span className="calendar__num">{+d.slice(8)}</span></span>
          </button>
        ))}
        {segs.filter((s) => L.has(s)).map((s) => {
          const t1 = true, done = s.t.to < now, off = focus && !focus.has(s.t.id)
          const cls = (t1 ? 'calendar-bar' : 'calendar-line') + ' is-g-' + s.t.game + (s.t.tier === 1 ? ' is-t1' : ' is-t2') + (s.head ? ' is-head' : '') + (s.tail ? ' is-tail' : '') + (done ? ' is-done' : '') + (off ? ' is-off' : '') + (focus?.has(s.t.id) ? ' is-sel' : '')
          const st = { gridColumn: `${s.c0 + 1} / ${s.c1 + 2}`, gridRow: r1(L.get(s)!), ['--tc' as string]: color[s.t.id] }
          return t1
            ? <span key={s.t.id + s.c0} className={cls} style={st}><GameIcon game={s.t.game} size={12} className="calendar-game-icon" /><Mark t={s.t} size={18} /><b>{short(s.t)}</b></span>
            : <span key={s.t.id + s.c0} className={cls} style={st} />
        })}
      </div>
    )
  }

  // «Год»: мини-месяцы, у дня — точки цветов турниров (тир-1 — первыми), число турниров, значки игр
  const Year = () => {
    const years = [...new Set(months.map((m) => m.slice(0, 4)))]
    const byDay: Record<string, Tour[]> = {}
    for (const t of rows) for (const d of days(t)) (byDay[d] ??= []).push(t)
    for (const k in byDay) byDay[k].sort((a, b) => a.tier - b.tier)
    return <div className="calendar__year">{years.map((y) => (
      <section key={y}><h3 className="calendar__yt">{y}</h3>
        <div className="tcp-grid">{months.filter((m) => m.startsWith(y)).map((ym) => {
          const T = rows.filter((t) => [...days(t)].some((d) => d.startsWith(ym))), G = [...new Set(T.map((t) => t.game))]
          return <button key={ym} type="button" className={'tcp-m' + (ym === now.slice(0, 7) ? ' is-cur' : '')} onClick={() => onMonth(ym)}>
            <span className="tcp-hd"><b>{MON[+ym.slice(5, 7) - 1]}</b><small>{T.length ? tr('tournament:calendar.tours', { count: T.length }) : tr('tournament:calendar.noTours')}</small></span>
            <span className="tcp-wd">{WD.map((d) => <i key={d}>{d.slice(0, 2)}</i>)}</span>
            <span className="tcp-days">{monthWeeks(ym).flat().map((d, k) => { const D = d ? (byDay[d] ?? []).slice(0, 3) : []
              return <i key={k} className={(d ? '' : 'is-none') + (d === now ? ' is-today' : '') + (d && d < now ? ' is-past' : '') + (D.length ? ' has-t' : '')}><span>{d ? +d.slice(8) : ''}</span>{D.length ? <em>{D.map((t) => <u key={t.id} style={{ background: t.to < now ? 'color-mix(in srgb, var(--c-text) 16%, var(--w-page))' : color[t.id] }} />)}</em> : null}</i> })}</span>
            <span className="calendar-yg">{G.map((g) => <GameIcon key={g} game={g} size={14} />)}</span>
          </button> })}</div>
      </section>))}</div>
  }

  return <div className="calendar calendar--half calendar--bars2 calendar--fill calendar" ref={box}><div className="calendar__sc">{mode === 'year' ? Year() : <div className="calendar__list">{top}{months.map(Month)}{mode === 'month' && !focus && <div className={'calendar-today' + (away ? ' is-on' : '')} aria-hidden={!away}><Button variant="secondary" size="m" iconStart="calendar" tabIndex={away ? 0 : -1} onClick={toToday}>Вернуться к сегодня</Button></div>}</div>}</div></div>
}
