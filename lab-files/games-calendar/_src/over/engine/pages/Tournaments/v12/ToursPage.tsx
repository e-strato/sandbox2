/** ЛАБА games-calendar (копия ToursPage v12): GS-080 — мультивыбор игр первым в фильтре (или в шапке, ось «Где выбор игр»), турниры — только выбранных игр;
 *  GS-084 — цвет полосы по игре (токены --c-game-*), тир-2+ — тем же цветом тише; GS-082 — выбран турнир: остальные тише или скрыты (ось «Выбран турнир»);
 *  GS-085 — матчи дня в панели — ссылками на страницу матча.
 *  v2 (дирижёр 15.12: «уберём прошедшие — и то, и другое»): нет вкладки «Календарь / Прошедшие» и закончившихся турниров в календаре.
 *  v3–v5 (дирижёр 15.12: «предложи варианты — прокрутка вверх, кнопка, может другой формат»), вкладки нет, как v2:
 *    v3 — прошлые месяцы выше текущего, страница открывается на текущем; v4 — кнопка «Прошедшие турниры» раскрывает прошлые месяцы тем же календарём;
 *    v5 — та же кнопка открывает таблицу прошедших над календарём.
 *  v6 (дирижёр 15.12 по v5): календарь — с прошлого месяца (прошедшие серым), открывается на текущем; выше прошлого месяца — крупная кнопка «Прошедшие турниры»
 *    (видна, только если пролистать вверх) → таблица прошедших по правилам таблицы (TableWidget: 10 строк, «Показать ещё / все», без прокрутки внутри; строка — на страницу турнира). */
/** Список турниров движка v11 (30.11, лаба match-adv v34; дирижёр 30.11: «сайдбар — один компонент и на матче, и на турнирах»): сайдбар дня — общий SidePanel,
 *  как «Разбор» на матче: в правой колонке, верх вровень с фильтром, высота сразу до 12 от низа окна (при прокрутке не растёт), серый, × и Esc. Остальное — как v10.
 *  Было v10 (26.11, лаба tours-cal-26 v18; созвон 26.11, блоки 2–13, задачи 124-3 … 132-11; дирижёр 26.11: «можно переносить в продукт»). Было v9 — шапка календаря с брендами, «Идут сейчас».
 *  · заголовок «Турниры» — отдельной строкой; под ним фильтр TourFilter: «Календарь / Прошедшие» · бренды · «Месяц / Год», выбрал бренд — плашка турнира со стрелками (125-4, 126-5);
 *    своего переключателя игры нет — игра в шапке сайта;
 *  · «Идут сейчас» нет — сегодняшний день и так виден в календаре (127-6);
 *  · календарь — Calendar v12 (124-3, 128-7, 129-8, 131-10);
 *  · клик по дню — сайдбар дня, как «Разбор» матча (лаба w-sidebar v37): выезжает справа на месте колонки, на высоту экрана, прокрутка внутри; шапка «День: 14 августа»;
 *    турниры дня с матчами (как «Последние матчи» команды), в будущем — без счёта; наведение на турнир — весь блок светлее, клик — страница турнира (130-9);
 *    другой день — дата и турниры скелетоном 0,5 с; тот же день ещё раз — ничего; закрыть — × или Esc; на телефоне — лист снизу;
 *  · «Прошедшие» — таблицей, второй колонкой — игра (132-11).
 *  ‼️ Турниры LoL и CS2 — пример (в базе только Dota 2): названия и даты условные, логотипов нет — кубок. К турнирам dltv добавлены Tier 1–2 из снимка cyberscore и прошедшие-примеры (pastExample). */
import { useEffect, useMemo, useRef, useState } from 'react'
import { SiteHeader } from '@/engine/common/SiteHeader'
import { Breadcrumbs } from '@/atoms/Breadcrumbs'
import { Segment } from '@/atoms/Segment'
import { WidgetLook } from '@/atoms/Widget'
import { TierTag } from '@/atoms/TierTag'
import { Icon } from '@/atoms/Icon'
import { Button } from '@/atoms/Button'
import { EmptyState } from '@/atoms/EmptyState'
import { Skeleton } from '@/atoms/Skeleton'
import { TeamLogo } from '@/atoms/TeamLogo'
import { DB } from '@/data/db'
import { TableWidget } from '@/common/DataTable'
import type { Column } from '@/common/DataTable'
import { CellTagsProvider } from '@/common/Table/Cell'
import { EntityHrefProvider, type EntityHref } from '@/atoms/EntityTag'
import type { Viewer } from '@/match/state'
import { Transfers } from '@/engine/common/Transfers'
import { GamesChips } from '~lab/kit/GamesFilter'
import { gameSet, PAST, PICK, PLACE, useGames, VN } from '~lab/kit/games'
import { TourFilter, type TourFilterBrand } from '@/engine/common/TourFilter'
import { GameIcon } from '@/engine/schedule/GameIcon'
import { GAMES, type GameId } from '@/engine/schedule/data'
import { fitLogo, loadRealMatches, loadRealRows, tourRows, dm, usd, type RealMatch, type TourRow } from '@/engine/tournaments/data'
import { pastExample } from '@/engine/tournaments/pastExample'
import { Calendar, Mark, MON, spanDays, type PlayDays, type Tour } from '@/engine/tournaments/Calendar'
import '@/engine/team/TeamMatches/index.css'   // сверка ДС 04.12: стили TeamMatches — через index.css
import '@/engine/tournaments/ToursTable/index.css'   // сверка ДС 04.12: стили ToursTable — через index.css
import { SidePanel } from '@/engine/common/SidePanel'   // v11: сайдбар дня — общий SidePanel (как «Разбор» на матче)
import '../ToursPage.css'
import './ToursPage.css'   // сверка ДС 04.12: CSS прошлых версий слит сюда
import '@/engine/common/Surface/surface.css'   // v12: крошки и линия прилипания — общие правила страниц движка
import { t } from '@/i18n'

/** ‼️ пример: турниры других игр (в базе их нет) — [игра, название, короткое, начало, конец, тир] */
const EX: [GameId, string, string, string, string, 1 | 2 | 3 | 4][] = [
  ['lol', 'LoL Worlds 2026', 'Worlds', '2026-09-24', '2026-11-08', 1], ['lol', 'LEC Summer 2026 Finals', 'LEC Finals', '2026-08-29', '2026-09-07', 1],
  ['lol', 'LCK Summer 2026', 'LCK', '2026-08-12', '2026-08-31', 2], ['lol', 'LPL Summer 2026', 'LPL', '2026-08-15', '2026-09-06', 2], ['lol', 'NACL Summer 2026', 'NACL', '2026-08-18', '2026-09-20', 3],
  ['cs2', 'CS2 Major Autumn 2026', 'CS2 Major', '2026-11-20', '2026-12-13', 1], ['cs2', 'CS2 Pro League S24', 'Pro League', '2026-09-01', '2026-09-27', 2],
  ['cs2', 'CS2 Challenger Cup 7', 'Challenger 7', '2026-08-20', '2026-08-30', 3], ['cs2', 'CS2 Open Qualifier 12', 'Open Q 12', '2026-08-24', '2026-08-26', 4]]
const exRows = (now: string): Tour[] => EX.map(([game, name, short, from, to, tier]) => ({ id: 'ex-' + short.toLowerCase().replace(/\W+/g, '-'), name, short, game, tier, from, to, ex: true,
  state: to < now ? 'done' : from > now ? 'soon' : 'live', where: null, prize: 0, stage: null, stages: [], teams: [], rosters: null, page: false, stub: true }))
const GEN = t('pages:tours.months', { returnObjects: true }) as string[]
const gameName = (g: GameId) => GAMES.find((x) => x.id === g)!.name
/** Бренд — по названию: первое слово (European Pro League = EPL, The International — целиком) */
const brandOf = (t: Tour) => { const n = t.name.replace(/^European Pro League/i, 'EPL'); return /^the international/i.test(n) ? 'The International' : n.split(/[\s:]+/)[0] }

export type ToursPageProps = {
  viewer?: Viewer
  /** Куда ведут теги */
  entityHref?: EntityHref
  /** Страница турнира (есть у TI) — клик по турниру в сайдбаре дня */
  tourHref?: (t: TourRow) => string | undefined
  /** Страница матча — пока не используется (матчи в сайдбаре без перехода) */
  matchHref?: (m: RealMatch) => string | undefined
}

export function ToursPage({ viewer = 'in', entityHref, tourHref }: ToursPageProps) {
  const [base, setBase] = useState<TourRow[] | null>(null)
  const [mt, setMt] = useState<Record<string, RealMatch[]>>({})
  const key = (n: string) => n.replace(/\bIV\b/g, '4').replace(/\bIII\b/g, '3').replace(/\bII\b/g, '2').toLowerCase().replace(/season|series|s(?=\d)/g, '').replace(/[^a-z0-9]/g, '')
  useEffect(() => { loadRealRows().then((r) => setBase([...r, ...tourRows().filter((x) => x.stub && x.tier <= 2 && !r.some((y) => key(y.name) === key(x.name))).map((x) => ({ ...x, logo: fitLogo(x.logo) }))])); loadRealMatches().then(setMt) }, [])
  const now = new Date(DB().now()!).toISOString().slice(0, 10)
  const gv = useGames(), gs = useMemo(() => gameSet(gv), [gv])
  const [showPast, setShowPast] = useState(PAST === 'scroll'), [pastN, setPastN] = useState(8)
  const allRows = useMemo<Tour[] | null>(() => base && [...base.map((t) => ({ ...t, game: 'dota2' as GameId })), ...exRows(now)].filter((t) => gs.has(t.game)), [base, now, gs])
  // в календаре прошедшие — в v1; в v3 / v4 — когда показаны (прокрутка, кнопка); в v2 и v5 — нет
  const prevM = useMemo(() => { const d = new Date(now.slice(0, 7) + '-01T00:00:00Z'); d.setUTCMonth(d.getUTCMonth() - 1); return d.toISOString().slice(0, 10) }, [now])
  const pastInCal = VN < 2 || (showPast && PAST !== 'list') || PAST === 'prev'
  const rows = useMemo<Tour[] | null>(() => allRows && (pastInCal ? allRows : allRows.filter((t) => t.to >= now)), [allRows, pastInCal, now])
  const [view, setView] = useState<'calendar' | 'table'>('calendar')
  const [mode, setMode] = useState<'month' | 'year'>('month')
  const [brand, setBrand] = useState<string | null>(null), [pinId, setPinId] = useState<string | null>(null)

  // сайдбар дня: клик — выезжает; другой день — скелетон 0,5 с; тот же — ничего; × / Esc — уезжает
  const [dayOn, setDayOn] = useState<string | null>(null), [out, setOut] = useState(false), [ld, setLd] = useState(false)
  // 158-37 (дирижёр 27.11): пролистали календарь (или «Прошедшие») — крошки и заголовок уезжают, фильтр остаётся; наверху — возвращаются
  const [sc, setSc] = useState(false), rootEl = useRef<HTMLDivElement>(null)
  // v12 (дирижёр 02.12): «Трансферы» — до низа окна, строк столько, сколько влезает: окно − линия прилипания (110) − 16 − шапка 48 − шапка таблицы 32 − «Все трансферы» 48 − поле 12; строка 44
  const trfFit = () => Math.max(5, Math.floor((window.innerHeight - 110 - 16 - 48 - 32 - 48 - 12) / 44))
  const [trfN, setTrfN] = useState(trfFit)
  useEffect(() => { const f = () => setTrfN(trfFit()); addEventListener('resize', f); return () => removeEventListener('resize', f) }, [])
  useEffect(() => { const el = rootEl.current; if (!el) return
    const f = (e: Event) => { const el2 = e.target as HTMLElement; if (!(el2 instanceof HTMLElement) || el2.closest('.tournaments-page-aside')) return; setSc(el2.scrollTop > 24) }
    el.addEventListener('scroll', f, true); return () => el.removeEventListener('scroll', f, true) }, [])
  const tm = useRef<ReturnType<typeof setTimeout>>(undefined), ldt = useRef<ReturnType<typeof setTimeout>>(undefined)
  const close = () => { setOut(true); clearTimeout(tm.current); tm.current = setTimeout(() => { setDayOn(null); setOut(false) }, 260) }
  const load = () => { setLd(true); clearTimeout(ldt.current); ldt.current = setTimeout(() => setLd(false), 500) }
  const pick = (d: string) => { clearTimeout(tm.current); setOut(false); if (dayOn === d) return; if (dayOn) load(); setDayOn(d) }
  // v11: Esc закрывает сам SidePanel

  // дни игр: TI — по стадиям базы; прошедшие с расписанием — по дням матчей; остальные — весь период
  const play = useMemo<PlayDays>(() => {
    const P: PlayDays = {}
    for (const t of rows ?? []) {
      if (t.stages.length) { const s = new Set<string>(); for (const st of t.stages) for (const d of spanDays(st.from, st.to)) s.add(d); P[t.id] = s }
      else if (t.state === 'done' && mt[t.id]?.length) P[t.id] = new Set(mt[t.id].map((m) => m.day))
    }
    return P
  }, [rows, mt])
  // матчи дня: расписание dltv + у TI матчи базы
  const dayMatches = useMemo(() => {
    const out: Record<string, RealMatch[]> = { ...mt }
    const ti = (rows ?? []).find((t) => t.page)
    if (ti) {
      const D = DB(), bm = (D.data as unknown as { matches: { tour: string; a: string; b: string; start?: string; score?: [number, number] | null; state?: string }[] }).matches.filter((m) => m.tour === 'ti-2026' && m.start)
      const msk = (s: string) => new Date(Date.parse(s) + 3 * 36e5).toISOString()
      const fb: RealMatch[] = bm.map((m) => ({ day: msk(m.start!).slice(0, 10), time: msk(m.start!).slice(11, 16), a: D.team(m.a)?.name ?? m.a, b: D.team(m.b)?.name ?? m.b, score: m.state === 'done' && m.score ? m.score : null }))
      const seen = new Set((mt[ti.id] ?? []).map((m) => m.day + m.a + m.b))
      out[ti.id] = [...(mt[ti.id] ?? []), ...fb.filter((m) => !seen.has(m.day + m.a + m.b))].sort((a, b) => (a.day + a.time).localeCompare(b.day + b.time))
    }
    return out
  }, [rows, mt])
  const perDay = useMemo(() => { const M: Record<string, number> = {}; for (const id in dayMatches) for (const m of dayMatches[id]) M[m.day] = (M[m.day] ?? 0) + 1; return M }, [dayMatches])
  // GS-084: цвет — по игре; тир-1 ярко, остальные — тем же цветом тише
  const color = useMemo(() => Object.fromEntries((rows ?? []).map((t) => [t.id, t.tier > 1 ? `color-mix(in srgb, var(--c-game-${t.game}) 50%, var(--c-surface-2))` : `var(--c-game-${t.game})`])), [rows])
  const brands = useMemo(() => { const M = new Map<string, Tour[]>(); for (const t of [...(rows ?? [])].filter((t) => t.to >= now).sort((a, b) => a.tier - b.tier || a.from.localeCompare(b.from))) { const k = brandOf(t); M.set(k, [...(M.get(k) ?? []), t]) }
    return [...M.entries()].map(([k, T0]) => { const T = [...T0].sort((a, b) => a.from.localeCompare(b.from)); return { k, T, face: T.find((t) => t.logo) ?? T[0] } }) }, [rows, now])
  const tfBrands = useMemo<TourFilterBrand[]>(() => brands.map((b) => ({ k: b.k, title: b.T.length > 1 ? t('pages:common.brandTours', { k: b.k, count: b.T.length }) : b.T[0].name, face: <Mark t={b.face} size={20} />,
    items: b.T.map((t) => ({ id: t.id, name: t.name, from: t.from, to: t.to, mark: <Mark t={t} size={20} />, color: color[t.id] })) })), [brands, color])
  const focus = useMemo(() => (pinId ? new Set([pinId]) : null), [pinId])
  const days = (t: Tour) => play[t.id] ?? spanDays(t.from, t.to)

  /** Матчи турнира в день — как «Последние матчи» команды: название и лого · счёт, время под ним · лого и название; в будущем — «vs» */
  const ML = (L: RealMatch[]) => <ul className="tm-ml tournaments-page-ml">{L.map((m, k) => { const sc = m.day <= now ? m.score : null
    return <li key={k}><a className="tm-m-c games-cal-ml__a" href={`../ui-pages/match-engine.html?state=${sc ? 'post' : 'pre0'}`} onClick={(e) => e.stopPropagation()}><span className="tm-m-c__m"><span className="tm-m-c__t"><span>{m.a}</span><TeamLogo team={m.a} size={20} /></span>
      <span className="tm-m-c__s">{sc ? <b className="tm-m-sc">{sc[0]}<i>:</i>{sc[1]}</b> : <b className="tm-m-sc tournaments-page-ml__vs">vs</b>}<small className="num">{m.time}</small></span>
      <span className="tm-m-c__t is-r"><TeamLogo team={m.b} size={20} /><span>{m.b}</span></span></span></a></li> })}</ul>
  const skel = <div className="tournaments-page-sk">{[0, 1].map((i) => <div key={i} className="tournaments-page-sk__b"><Skeleton width="55%" height={14} />{[0, 1, 2].map((k) => <Skeleton key={k} width="100%" height={20} />)}</div>)}</div>

  const DayPanel = (d: string) => {
    const x = new Date(d + 'T00:00:00Z'), T = (rows ?? []).filter((t) => days(t).has(d)).sort((a, b) => a.tier - b.tier || a.from.localeCompare(b.from))
    // v11: оболочка — общий SidePanel (шапка «21 августа, сегодня · 5 турниров», × и Esc, прокрутка внутри, фон как у шапки страницы); содержимое — как v10
    return (
      <SidePanel className="tournaments-page-sd" out={out} label={`${x.getUTCDate()} ${MON[x.getUTCMonth()]}`} onClose={close}
        title={ld ? <Skeleton className="tournaments-page-sk-d" width={96} height={18} /> : <span className="tournaments-page-fade">{t('pages:tours.dayMonth', { d: x.getUTCDate(), month: GEN[x.getUTCMonth()] })}{d === now ? t('pages:tours.today') : ''}</span>}
        sub={ld ? undefined : T.length ? t('pages:tours.toursN', { count: T.length }) : t('pages:tours.toursNone')}>
          {ld ? skel : <div className="tournaments-page-fade tournaments-page-list">{T.length ? T.map((tr) => { const L = (dayMatches[tr.id] ?? []).filter((m) => m.day === d), h = tourHref?.(tr)
            return <section key={tr.id} className={'tournaments-page-t' + (tr.to < now ? ' is-done' : '') + (h ? ' is-link' : '')} title={h ? undefined : t('pages:tours.noPage')} onClick={h ? () => { location.href = h } : undefined}>
              <div className="tournaments-page-t__h"><Mark t={tr} size={24} /><span className="tournaments-page-t__num"><b>{tr.name}</b><small><GameIcon game={tr.game} size={12} />{gameName(tr.game)} · {dm(tr.from)} – {dm(tr.to)}{tr.to < now ? ' · ' + t('pages:tours.finished') : ''}{tr.ex ? ' · ' + t('pages:tours.example') : ''}</small></span><TierTag tier={tr.tier} size="sm" />{h && <Icon name="chevron-right" size={16} />}</div>
              {L.length ? ML(L) : <p>{(dayMatches[tr.id] ?? []).length ? t('pages:tours.noMatchesDay') : t('pages:tours.noSchedule')}</p>}
            </section> }) : <p className="tournaments-page-0">{t('pages:tours.noToursDay')}</p>}</div>}
      </SidePanel>
    )
  }

  const COLS: Column<Tour>[] = [
    { key: 'date', label: t('pages:tours.col.dates'), width: 64, pin: true, sort: (r) => r.from, cell: (r) => ({ main: { t: 'text', text: <span className="num">{dm(r.from)}</span>, sub: <span className="num">{dm(r.to)}</span> }, align: 'center' }) },
    { key: 'game', label: t('pages:tours.col.game'), width: 56, sort: (r) => r.game, cell: (r) => ({ main: { t: 'text', text: <span className="tournaments-page-gcell" title={gameName(r.game)}><GameIcon game={r.game} size={16} /></span> }, align: 'center' }) },
    { key: 'name', label: t('pages:tours.col.tour'), width: 300, pin: true, sort: (r) => r.name.toLowerCase(), cell: (r) => ({ main: { t: 'text', text: <span className="tournaments-page-tn"><Mark t={r} size={20} /><TierTag tier={r.tier} size="sm" /><span className="tournaments-page-tn__num">{r.name}</span></span> } }) },
    { key: 'teams', label: t('pages:tours.col.teams'), width: 196, cell: (r) => ({ main: r.teams.length ? { t: 'logos', teams: r.teams, max: 5 } : { t: 'empty' }, align: 'left' }) },
    { key: 'where', label: t('pages:tours.col.where'), width: 140, sort: (r) => r.where?.[0] ?? '~', cell: (r) => (r.where ? { main: { t: 'text', text: r.where[0], sub: r.where[1] } } : { main: { t: 'empty' } }) },
    { key: 'prize', label: t('pages:tours.col.prize'), width: 112, sort: (r) => r.prize, cell: (r) => ({ main: r.prize ? { t: 'num', value: usd(r.prize) } : { t: 'empty' } }) },
  ]
  const past = useMemo(() => { if (!allRows) return []; const d = allRows.filter((t) => t.state === 'done'); return [...d, ...pastExample(d.reduce((a, t) => (t.from < a ? t.from : a), now)).map((t) => ({ ...t, game: 'dota2' as GameId }))] }, [allRows, now])
  // v3 / v4: прошлые месяцы — турниры-примеры прошлого (как в таблице «Прошедшие»), только выбранных игр
  const calRows = useMemo(() => { if (!rows) return rows; const R = pastInCal && VN >= 3 ? [...rows, ...past.filter((p) => gs.has(p.game) && !rows.some((r) => r.id === p.id))] : rows
    return PAST === 'prev' ? R.filter((t) => t.to >= prevM) : R }, [rows, past, pastInCal, gs, prevM])
  const start = PAST === 'prev' ? prevM.slice(0, 7) : pastInCal && VN >= 3 && calRows?.length ? calRows.reduce((a, t) => (t.from < a ? t.from : a), now).slice(0, 7) : undefined

  const seg = <Segment<'calendar' | 'table'> size="sm" value={view} onChange={setView} options={[{ value: 'calendar', label: t('pages:tours.calendar') }, { value: 'table', label: t('pages:tours.past') }]} />
  return (
    <EntityHrefProvider value={entityHref ?? (() => undefined)}><CellTagsProvider>
    <div ref={rootEl} className={'etours tournaments-month tournaments-page' + (sc ? ' is-sc' : '')}>
      <SiteHeader active="tournaments" viewer={viewer} />
      <main className="etours__main etours__main--aside"><div className="etours__col">
        <Breadcrumbs className="etours__crumbs page-header-crumbs" items={[{ label: t('pages:common.home') }, { label: t('pages:tours.title') }]} />
        <TourFilter brands={tfBrands} brand={brand} tour={pinId} onChange={(b, t) => { setBrand(b); setPinId(t) }} pin={view === 'calendar' && mode === 'month'}
          lead={<>{PLACE === 'page' && <GamesChips />}{VN < 2 && seg}</>} trail={view === 'calendar' ? <Segment<'month' | 'year'> size="sm" value={mode} onChange={setMode} options={[{ value: 'month', label: t('pages:tours.month') }, { value: 'year', label: t('pages:tours.year') }]} /> : undefined} />
        {!rows ? <EmptyState title={t('pages:tours.loading')} />
          : view === 'calendar' ? <>{PAST === 'button' || PAST === 'list' ? <button type="button" className={'games-cal-past' + (showPast ? ' is-on' : '')} aria-expanded={showPast} onClick={() => { const on = !showPast; setShowPast(on)
              // v4: раскрыли — показать прошлый месяц (иначе браузер держит экран на текущем и кнопка уезжает вверх)
              if (on && PAST === 'button') setTimeout(() => { const d = new Date(now.slice(0, 7) + '-01T00:00:00Z'); d.setUTCMonth(d.getUTCMonth() - 1); document.querySelector<HTMLElement>(`[data-ym="${d.toISOString().slice(0, 7)}"]`)?.scrollIntoView({ block: 'start', behavior: 'smooth' }) }, 50) }}><Icon name={showPast ? 'chevron-down' : 'chevron-up'} size={16} />{showPast ? 'Скрыть прошедшие' : 'Прошедшие турниры'}<small>{past.filter((p) => gs.has(p.game)).length}</small></button> : null}
            {PAST === 'list' && showPast && (() => { const P = past.filter((p) => gs.has(p.game)), left = P.length - pastN
              // v5: таблица растёт вниз, без прокрутки внутри; сначала 8 последних — «Показать ещё», как у «Трансферов»
              return <div className="games-cal-past-tbl"><WidgetLook head="none"><TableWidget className="ettbl" title={t('pages:tours.pastTitle')} rows={[...P].sort((a, b) => b.from.localeCompare(a.from)).slice(0, pastN)} rowKey={(r) => r.id} columns={COLS} def={{ key: 'date', dir: -1 }} /></WidgetLook>
                {left > 0 && <Button variant="secondary" size="s" className="games-cal-past-more" onClick={() => setPastN(pastN + 10)}>{`Показать ещё ${Math.min(10, left)} · осталось ${left}`}</Button>}</div> })()}
            <Calendar start={start} top={PAST === 'prev' ? <>{PAST === 'prev' && <button type="button" className={'games-cal-past games-cal-past--big' + (showPast ? ' is-on' : '')} aria-expanded={showPast} onClick={() => setShowPast(!showPast)}><Icon name={showPast ? 'chevron-down' : 'chevron-up'} size={20} />{showPast ? 'Скрыть прошедшие турниры' : 'Прошедшие турниры'}<small>{past.filter((p) => gs.has(p.game)).length}</small></button>}
              {PAST === 'prev' && showPast && <TableWidget className="ettbl games-cal-past-tw" title={t('pages:tours.pastTitle')} rows={past.filter((p) => gs.has(p.game))} rowKey={(r) => r.id} columns={COLS} def={{ key: 'date', dir: -1 }}
                onRowClick={(r) => { const h = tourHref?.(r); if (h) location.href = h }} />}</> : undefined} rows={PICK === 'hide' && pinId ? calRows!.filter((x) => x.id === pinId) : calRows!} play={play} now={now} color={color} perDay={perDay} mode={mode} focus={focus} dayOn={out ? null : dayOn} onDayClick={pick} onMonth={() => setMode('month')} /></>
          : <div className="calendar tournaments-month-past tournaments-page-past"><WidgetLook head="none"><TableWidget className="ettbl" title={t('pages:tours.pastTitle')} rows={past} rowKey={(r) => r.id} columns={COLS} def={{ key: 'date', dir: -1 }} /></WidgetLook></div>}
      </div>
        <aside className={'etours__aside tournaments-page-aside' + (dayOn ? ' is-on' : '')}><Transfers limit={trfN} />{dayOn && rows ? DayPanel(dayOn) : null}</aside>
      </main>
      {dayOn && rows && <div className={'tournaments-page-sheet-bg' + (out ? ' is-out' : '')} onClick={close} />}
    </div>
    </CellTagsProvider></EntityHrefProvider>
  )
}
