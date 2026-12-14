/** ЛАБА games-calendar (копия Calendar v12): GS-084 — каждый турнир полосой с названием (раньше тир-2+ — линиями 8 px без текста), до 8 полос в неделе;
 *  высота недели — по числу турниров месяца; цвет — у страницы (по игре); текст на светлых полосах (CS2, LoL) — тёмный. */
/** Календарь турниров движка v12 (26.11, лаба tours-cal-26 v18; созвон 26.11, блоки 2–13, задачи 124-3 … 131-10; дирижёр 26.11: «можно переносить в продукт»). Было v11 — бренды и плашка внутри календаря.
 *  · турниры всех игр: у плашки — значок игры; цвет у каждого турнира свой (tourColors), тир-1 — ярко;
 *  · нет логотипа (тир 3–4) — кубок двух цветов (Cup);
 *  · в дне: тир-1 — плашками (до 3), остальные — линиями 8 px (до 12), без текста;
 *  · с текущего месяца; прошедший турнир — серой полосой; внизу дня — матчей по всем турнирам;
 *  · день — кнопка: клик — сайдбар дня (у страницы, onDayClick); наведение — остальные дни месяца тише, этот яркий с рамкой; выбранный — рамкой белой.
 *  Шапки (вид, бренды, «Месяц / Год») здесь нет — она у страницы (TourFilter). */
import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Icon } from '@/atoms/Icon'
import { Button } from '@/atoms/Button'
import { VN } from '~lab/kit/games'
import { GameIcon } from '@/engine/schedule/GameIcon'
import { t as tr } from '@/i18n'
import type { GameId } from '@/engine/schedule/data'
import type { TourRow } from '@/engine/tournaments/data'
import './Calendar.css'   // сверка ДС 04.12: CSS прошлых версий слит сюда
import '~lab/lab.css'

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

/** Цвет турнира (лаба tours-cal-26 v4 → v18, дирижёр 26.11: «турниры всё равно разными цветами; идут несколько тир-2 — все разные»; «тир-1 ярко»):
 *  у каждого турнира свой цвет из одной палитры на все игры (игра — значком), турниры, что идут в одни дни, цвет не делят — первый свободный по порядку начала;
 *  тир-1 — насыщенно, остальные — тем же цветом приглушённо */
const PAL12 = ['#d63a2f', '#3d82d6', '#e3b22c', '#2ab3a0', '#7b5cff', '#e8742a', '#c2477f', '#7fa33a', '#2fa3c7', '#a9433a', '#5f6bd8', '#c9a227']
export function tourColors(rows: Tour[]) {
  const M: Record<string, string> = {}, raw: Record<string, string> = {}, done: Tour[] = []
  const over = (a: Tour, b: Tour) => a.from <= b.to && b.from <= a.to
  for (const t of [...rows].sort((a, b) => a.from.localeCompare(b.from) || a.tier - b.tier)) {
    const busy = new Set(done.filter((x) => over(x, t)).map((x) => raw[x.id]))
    const c = raw[t.id] = PAL12.find((x) => !busy.has(x)) ?? PAL12[done.length % PAL12.length]
    M[t.id] = t.tier > 1 ? `color-mix(in srgb, ${c} 55%, #2a2a2a)` : c
    done.push(t)
  }
  return M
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
  /** лаба v3 / v4: первый месяц календаря (прошлые месяцы выше текущего); нет — с текущего */
  start?: string
  /** лаба v6: над первым месяцем, внутри прокрутки календаря (кнопка «Прошедшие турниры» и таблица) — видно, только если пролистать вверх */
  top?: ReactNode
}

const T1 = 8   // лаба: все турниры — полосами с названием, до 8

export function Calendar({ rows, play, now, color, perDay, mode, focus, dayOn, onDayClick, onMonth, start, top }: CalendarProps) {
  const days = (t: Tour) => play[t.id] ?? spanDays(t.from, t.to)
  // 131-10: календарь — с текущего месяца
  const months = useMemo(() => {
    const hi = rows.reduce((a, t) => (t.to > a ? t.to : a), now).slice(0, 7), out: string[] = []
    for (let d = new Date((start ?? now.slice(0, 7)) + '-01T00:00:00Z'); iso(d).slice(0, 7) <= hi; d = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1))) out.push(iso(d).slice(0, 7))
    return out
  }, [rows, now, start])
  const box = useRef<HTMLDivElement>(null)
  // лаба v3: прошлые месяцы выше — открываемся на текущем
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

  // лаба v7: ушли от текущего месяца (его не видно) — снизу по центру кнопка «Сегодня» (FAB); нажал — плавно к сегодняшнему дню
  const [away, setAway] = useState(false)
  useEffect(() => { if (VN < 7 || mode !== 'month') { setAway(false); return }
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
    // лаба: дорожки — свои у каждой недели (высота недели — по её турнирам, GS-084): тир-1 первыми, потом по началу; до 8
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
              return <i key={k} className={(d ? '' : 'is-none') + (d === now ? ' is-today' : '') + (d && d < now ? ' is-past' : '') + (D.length ? ' has-t' : '')}><span>{d ? +d.slice(8) : ''}</span>{D.length ? <em>{D.map((t) => <u key={t.id} style={{ background: t.to < now ? '#555' : color[t.id] }} />)}</em> : null}</i> })}</span>
            <span className="calendar-yg">{G.map((g) => <GameIcon key={g} game={g} size={14} />)}</span>
          </button> })}</div>
      </section>))}</div>
  }

  return <div className="calendar calendar--half calendar--bars2 calendar--fill calendar" ref={box}><div className="calendar__sc">{mode === 'year' ? Year() : <div className="calendar__list">{top}{months.map(Month)}{VN === 7 && mode === 'month' && !focus && <button type="button" className={'games-cal-today' + (away ? ' is-on' : '')} tabIndex={away ? 0 : -1} aria-hidden={!away} onClick={toToday}><Icon name="calendar" size={16} />{tr('tournament:calendar.today')}</button>}
        {VN >= 8 && mode === 'month' && !focus && <div className={'games-cal-today2' + (away ? ' is-on' : '')} aria-hidden={!away}><Button variant="secondary" size="m" iconStart="calendar" tabIndex={away ? 0 : -1} onClick={toToday}>{VN >= 9 ? 'Вернуться к сегодня' : tr('tournament:calendar.today')}</Button></div>}</div>}</div></div>
}
