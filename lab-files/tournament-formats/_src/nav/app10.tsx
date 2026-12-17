/** Лаба tournament-formats v10 (задача Никиты 17.12, tournament-formats.md §1, сценарии §5): навигация страницы турнира.
 *  Правой колонки нет — разделы на всю ширину. Под обложкой — якоря «Группы · Плей-офф · Участники · Герои» (герои — только Dota 2), показываем только нужные.
 *  Внутри раздела — выбор этапа (✓ — закончен, «· идёт» — текущий); один этап — без переключателя. В заголовке этапа — правило прохода и вылета, подробности — в «i».
 *  Вход: текущий этап, у прошедшего турнира — итоговый; ?stage=<ключ> в адресе важнее; ручной выбор сохраняется. Клик по результату таблицы или паре сетки —
 *  одна и та же серия (окно), «Назад» — тот же этап, группа и прокрутка. Турнир — «Турнир» в настройках примера. ‼️ Результаты — демонстрационные (data10.ts).
 *  v11 (дирижёр 17.12: «внутри шапки, как на странице матча, чтобы не улетал»): якоря — сегментом в строке обложки перед «О турнире»; обложка прилипает и сжимается, сегмент на виду. */
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import '@/engine/pages/Tournament/index.css'
import '@/engine/common/Surface/surface.css'
import { SiteHeader, configureSiteNav } from '@/engine/common/SiteHeader'
import { SiteFooter } from '@/engine/common/SiteFooter'
import { PageCover } from '@/engine/common/PageCover'
import { Widget, WidgetLook } from '@/atoms/Widget'
import { Segment } from '@/atoms/Segment'
import { Button } from '@/atoms/Button'
import { EmptyState } from '@/atoms/EmptyState'
import { EntityTag, EntityHrefProvider, type EntityHref } from '@/atoms/EntityTag'
import { CellTagsProvider } from '@/common/Table/Cell'
import { TableWidget, type Column } from '@/common/DataTable'
import { TableSettings } from '@/common/TableTools'
import { DB } from '@/data/db'
import { FormatBracket, type FMatch } from '~lab/kit/FormatBracket/v1/FormatBracket'
import { LiveDot } from '@/atoms/LiveDot'
import { Form } from '@/atoms/Form'
import { HeroStats } from '@/engine/tournament/HeroStats'
import { TOURS, type Section, type StageV, type SwissRow, type TourV } from './data10'
import '../lab.css'
import './nav10.css'

const NO_HREF: EntityHref = () => undefined
configureSiteNav({ href: () => undefined })
const q = new URLSearchParams(location.search)
const tour = TOURS.find((x) => x.key === q.get('tour')) ?? TOURS[0]
export const GAME: Record<TourV['game'], string> = { cs2: 'Counter-Strike 2', dota2: 'Dota 2', lol: 'League of Legends' }
const VN = Number((document.body.dataset.v ?? 'v10').slice(1)), V11 = VN >= 11
/** v12 (дирижёр 17.12): вкладки этапов без «✓», у идущего — точка Live; правило прохода не дублируем в заголовке (оно в «i»);
 *  нет данных — нет блока и якоря (сетка до жеребьёвки); «Герои» — таблицей HeroStats; «Участники» — таблица или плитки (ось «Участники») */
const V12 = VN >= 12
/** v15 (дирижёр 17.12: «плей-ин просто воткнуть в Swiss и пометить»): этап из одного матча перед Swiss — колонкой «Плей-ин» в таблице Swiss;
 *  победитель — счёт в своей строке, проигравший — строкой внизу «Вылет в плей-ине» */
const V15 = VN >= 15
type Pre = { s: StageV; m: FMatch }
const oneMatch = (x: StageV): FMatch | null => (x.kind === 'bracket' && x.data && x.data.rows.flatMap((r) => r.rounds.flatMap((d) => d.matches)).length === 1 ? x.data.rows[0].rounds[0].matches[0] : null)
const PARTS = q.get('parts') === 'tiles' ? 'tiles' : 'table'
const teamId = (n: string) => (DB().team(n)?.id as string | undefined) ?? n

/** этап по умолчанию в разделе: из адреса → идущий → последний законченный → первый */
const defStage = (sec: Section) => {
  const want = q.get('stage'), byUrl = sec.stages.find((s) => s.key === want)
  return (byUrl ?? sec.stages.find((s) => s.state === 'live') ?? [...sec.stages].reverse().find((s) => s.state === 'done') ?? sec.stages[0]).key
}
const tab = (s: StageV): ReactNode => V12 ? (s.state === 'live' ? <span className="tf12-live"><LiveDot />{s.tab}</span> : s.tab) : s.tab + (s.state === 'done' ? ' ✓' : s.state === 'live' ? ' · идёт' : '')

/* ── Swiss — таблица этапа: соперник и счёт по раундам, В–П, статус ── */
function SwissStage({ s, head, open, pre }: { s: StageV & { kind: 'swiss' }; head: ReactNode; open: (id: string) => void; pre?: Pre }) {
  // v15: проигравший плей-ина — строкой внизу таблицы
  const lost = pre && (pre.m.a.win ? pre.m.b.team : pre.m.a.team)
  const rows: (SwissRow & { pi?: boolean })[] = lost ? [...s.rows, { team: lost, seed: 99, rounds: [], w: 0, l: 0, status: 'out', pi: true }] : s.rows
  const n = Math.max(...s.rows.map((r) => r.rounds.length))
  const status = (r: SwissRow) => (r.status === 'in' ? 'В плей-офф' : r.status === 'out' ? 'Вылет' : r.w === s.win - 1 && r.l === s.lose - 1 ? 'Решающий матч'
    : r.w === s.win - 1 ? 'Играет за выход' : r.l === s.lose - 1 ? 'Играет на вылет' : 'В игре')
  const cols: Column<SwissRow>[] = [
    { key: 'team', label: 'Команда', width: 200, pin: true, cell: (r) => ({ start: { t: 'logo', team: teamId(r.team) }, main: { t: 'text', text: DB().team(r.team)?.name ?? r.team } }) },
    ...(pre ? [{ key: 'pi', label: pre.s.tab, group: 'Раунды', width: 92, cell: (r: SwissRow) => {
      const m = pre.m, me = m.a.team === r.team ? m.a : m.b.team === r.team ? m.b : null, op = me === m.a ? m.b : m.a
      if (!me) return { main: { t: 'empty' as const } }
      return { main: { t: 'text' as const, text: <button type="button" className={'tf10-res is-' + (me.win ? 'w' : 'l')} title={`${pre.s.name} — ${op.team} · Bo${m.bo}`} onClick={() => open(m.id)}>{me.score}:{op.score}</button> }, align: 'center' as const } } }] : []),
    ...Array.from({ length: n }, (_, i): Column<SwissRow> => ({ key: 'r' + i, label: `Р${i + 1}`, group: 'Раунды', width: 92, cell: (r) => {
      const m = r.rounds[i]
      if (!m) return { main: { t: 'empty' } }
      const txt = m.state === 'soon' ? 'скоро' : m.state === 'live' ? `Live ${m.score ? m.score.join(':') : ''}` : m.score!.join(':')
      return { main: { t: 'text', text: <button type="button" className={'tf10-res is-' + (m.state !== 'done' ? m.state : m.score![0] > m.score![1] ? 'w' : 'l')} title={`${r.team} — ${m.vs} · Bo${m.bo}`} onClick={() => open(m.id)}>{txt}</button> }, align: 'center' } } })),
    { key: 'wl', label: 'В–П', group: 'Этап', width: 64, sort: (r) => ((r as { pi?: boolean }).pi ? -99 : r.w - r.l), cell: (r) => ((r as { pi?: boolean }).pi ? { main: { t: 'empty' } } : { main: { t: 'wl', w: r.w, l: r.l } }) },
    { key: 'st', label: 'Статус', group: 'Этап', width: 150, cell: (r) => ({ main: { t: 'badge', text: (r as { pi?: boolean }).pi ? `Вылет в ${pre?.s.tab.toLowerCase()}е` : status(r), tone: r.status === 'in' ? 'up' : r.status === 'out' ? 'down' : 'muted' } }) },
  ]
  const nIn = rows.filter((r) => r.status === 'in').length, nOut = rows.filter((r) => r.status === 'out').length
  return <TableWidget title={s.name} sub={V12 ? undefined : s.rule} actions={head} info={{ title: s.name, rows: pre ? [...s.info, [pre.s.tab, `${pre.s.name}: ${pre.s.rule}`]] : s.info }} rows={rows} columns={cols} rowKey={(r) => r.team} def={{ key: 'wl', dir: -1 }}
    zones={{ rowTone: (r) => (r.status === 'in' ? 'up' : r.status === 'out' ? 'down' : undefined), zones: [...(nIn ? [{ after: nIn }] : []), ...(nOut ? [{ after: rows.length - nOut }] : [])], zoneLook: 'line' }} />
}

/** этап раздела: Swiss — таблица; GSL — группы, у каждой своё название и мини-сетка; сетка — FormatBracket; сетки ещё нет — заголовок и «Сетка ещё не опубликована» */
function StageView({ s, head, open, pre }: { s: StageV; head: ReactNode; open: (id: string) => void; pre?: Pre }) {
  const click = (e: React.MouseEvent) => { const m = (e.target as HTMLElement).closest<HTMLElement>('[data-m]'); if (m?.dataset.m) open(m.dataset.m) }
  const sub = V12 ? null : <span className="tf10-rule">{s.rule}</span>
  if (s.kind === 'swiss') return <SwissStage s={s} head={head} open={open} pre={pre} />
  if (s.kind === 'gsl') return <div className="tf10-gsl-wrap">
    <div className="tf10-stagehead"><b>{s.name}</b>{sub}<span className="tf10-stagehead__end">{head}</span></div>
    <div className="tf-gsl" onClick={click}>{s.groups.map((g) => <FormatBracket key={g.name} title={g.name} data={g.data} info={s.info} />)}</div></div>
  if (!s.data) return <Widget head="line" fluid title={s.name} sub={s.rule} actions={<>{head}<TableSettings info={{ title: s.name, rows: s.info }} /></>}>
    <div className="tf10-wait"><EmptyState title={s.wait ?? 'Сетка ещё не опубликована'} /></div></Widget>
  return <div onClick={click}><FormatBracket title={s.name} data={s.data} info={s.info} head={<span className="tf10-bhead">{sub}{head}</span>} /></div>
}

/** раздел: свой этап (по умолчанию — текущий), переключатель — только если этапов больше одного; выбор пишем в адрес (?stage=) */
export function SectionView({ sec: sec0, open }: { sec: Section; open: (id: string) => void }) {
  // v15: матч-этап прямо перед Swiss — в таблицу Swiss, своей вкладки у него нет
  const pi = V15 ? sec0.stages.findIndex((x, i) => oneMatch(x) && sec0.stages[i + 1]?.kind === 'swiss') : -1
  const pre: Pre | undefined = pi >= 0 ? { s: sec0.stages[pi], m: oneMatch(sec0.stages[pi])! } : undefined
  const sec = pre ? { ...sec0, stages: sec0.stages.filter((_, i) => i !== pi) } : sec0
  const [k, setK] = useState(() => defStage(sec))
  const s = sec.stages.find((x) => x.key === k) ?? sec.stages[0]
  const pick = (v: string) => { setK(v); const u = new URL(location.href); u.searchParams.set('stage', v); history.replaceState(history.state, '', u) }
  const head = sec.stages.length > 1 ? <Segment<string> size="sm" value={k} onChange={pick} options={sec.stages.map((x) => ({ value: x.key, label: tab(x) }))} /> : null
  return <StageView s={s} head={head} open={open} pre={pre && sec0.stages[pi + 1] === s ? pre : undefined} />
}

/** участники — по точке входа (кто с какого этапа начал турнир) */
function Teams({ t }: { t: TourV }) {
  const by = useMemo(() => t.teams.reduce<Record<string, string[]>>((a, x) => ({ ...a, [x.from]: [...(a[x.from] ?? []), x.team] }), {}), [t])
  return <Widget head="line" fluid title="Участники" sub={`${t.teams.length} команд · по этапу, с которого начали турнир`}>
    <div className="tf10-teams">{Object.entries(by).map(([from, list]) => <div key={from} className="tf10-teams__g"><span className="tf10-teams__h">С этапа «{from}» · {list.length}</span>
      <span className="tf10-teams__list">{list.map((x) => <EntityTag key={x} kind="team" id={teamId(x)} label={DB().team(x)?.name ?? x} />)}</span></div>)}</div>
  </Widget>
}

/* ── v12: участники — сводка по каждой команде из всех этапов: с какого этапа вошла, где сейчас, результат, форма (последние 5 серий) ── */
type Sum = { team: string; from: string; stage: string; rec: string; state: 'play' | 'in' | 'out' | 'wait'; form: ('w' | 'l' | 'n')[] }
/** проигрыш в этой серии — вылет (GSL: матч проигравших и решающий; последний шанс; плей-ин; сетка плей-офф) */
const ELIM = /(lm|dc|lc\d|pi\d|qf\d|sf\d|^f)$/
function summary(t: TourV): Sum[] {
  const S = new Map<string, Sum>(t.teams.map((x) => [x.team, { team: x.team, from: x.from, stage: x.from, rec: '—', state: 'wait', form: [] }]))
  for (const sec of t.sections) for (const st of sec.stages) {
    if (st.kind === 'swiss') for (const r of st.rows) { const z = S.get(r.team); if (!z) continue
      r.rounds.forEach((m) => { if (m?.state === 'done' && m.score) z.form.push(m.score[0] > m.score[1] ? 'w' : 'l') })
      z.stage = st.tab; z.rec = `${r.w}–${r.l}`; z.state = r.status === 'in' ? 'in' : r.status === 'out' ? 'out' : 'play' }
    const brs = st.kind === 'gsl' ? st.groups.map((g) => g.data) : st.kind === 'bracket' && st.data ? [st.data] : []
    for (const b of brs) for (const row of b.rows) for (const rd of row.rounds) for (const m of rd.matches) for (const [me, op] of [[m.a, m.b], [m.b, m.a]] as const) {
      const z = me.team ? S.get(me.team) : undefined; if (!z) continue
      z.stage = st.tab; z.rec = rd.name
      if (m.state === 'done') { z.form.push(me.win ? 'w' : 'l'); z.state = me.win ? 'in' : ELIM.test(m.id) ? 'out' : 'in'; z.rec = `${rd.name} · ${me.score ?? '—'}:${op.score ?? '—'}` }
      else { z.state = 'play'; z.rec = rd.name + (m.state === 'live' ? ' · идёт' : ' · скоро') }
    }
  }
  return [...S.values()].sort((a, b) => ['play', 'in', 'wait', 'out'].indexOf(a.state) - ['play', 'in', 'wait', 'out'].indexOf(b.state))
}
const ST: Record<Sum['state'], [string, 'up' | 'down' | 'muted']> = { play: ['Играет', 'up'], in: ['Прошла дальше', 'up'], wait: ['Ждёт', 'muted'], out: ['Выбыла', 'down'] }
export function Parts({ t }: { t: TourV }) {
  const rows = useMemo(() => summary(t), [t])
  if (PARTS === 'tiles') return <Widget head="line" fluid title="Участники" sub={`${rows.length} команд`}>
    <div className="tf12-tiles">{rows.map((r) => <div key={r.team} className={'tf12-tile is-' + r.state}>
      <EntityTag kind="team" id={teamId(r.team)} label={DB().team(r.team)?.name ?? r.team} size="l" />
      <span className="tf12-tile__st">{ST[r.state][0]} · {r.stage}</span>
      <span className="tf12-tile__rec">{r.rec}</span>
      <Form size="sm" empty="dot" res={r.form.slice(-5)} of={5} />
      <span className="tf12-tile__from">Вход: {r.from}</span>
    </div>)}</div></Widget>
  const cols: Column<Sum>[] = [
    { key: 'team', label: 'Команда', width: 220, pin: true, sort: (r) => r.team.toLowerCase(), cell: (r) => ({ start: { t: 'logo', team: teamId(r.team) }, main: { t: 'text', text: DB().team(r.team)?.name ?? r.team } }) },
    { key: 'from', label: 'Вход', width: 120, sort: (r) => r.from, cell: (r) => ({ main: { t: 'text', text: r.from } }) },
    { key: 'stage', label: 'Где сейчас', width: 140, sort: (r) => r.stage, cell: (r) => ({ main: { t: 'text', text: r.stage } }) },
    { key: 'rec', label: 'Результат', width: 200, cell: (r) => ({ main: { t: 'text', text: r.rec } }) },
    { key: 'form', label: 'Форма', width: 100, cell: (r) => ({ main: { t: 'form', res: r.form.slice(-5), of: 5 } }) },
    { key: 'st', label: 'Статус', width: 140, sort: (r) => ['play', 'in', 'wait', 'out'].indexOf(r.state), cell: (r) => ({ main: { t: 'badge', text: ST[r.state][0], tone: ST[r.state][1] } }) },
  ]
  return <TableWidget title="Участники" rows={rows} columns={cols} rowKey={(r) => r.team} def={{ key: 'st', dir: 1 }} info={{ title: 'Участники', rows: [['Вход', 'этап, с которого команда начала турнир'], ['Где сейчас', 'последний этап команды'], ['Форма', 'последние 5 серий']] }} />
}

/** серия — окном поверх страницы: «Назад» закрывает, этап, группа и прокрутка остаются */
export function Series({ id, onBack }: { id: string; onBack: () => void }) {
  return <div className="tf10-series" role="dialog" aria-label="Серия">
    <div className="tf10-series__box">
      <span className="tf10-series__h">Страница серии</span>
      <b className="num">ID {id}</b>
      <p>В продукте здесь открывается страница матча. Назад — тот же этап, группа и место на странице.</p>
      <Button variant="tonal" size="m" iconStart="arrow-left" onClick={onBack}>Назад к турниру</Button>
    </div>
  </div>
}

function Page({ t }: { t: TourV }) {
  const secs: { key: string; label: string; node: ReactNode }[] = []
  const [series, setSeries] = useState<string | null>(null)
  const open = (id: string) => { history.pushState({ series: id }, '', location.pathname + location.search + '#series=' + id); setSeries(id) }
  useEffect(() => { const f = () => setSeries(location.hash.startsWith('#series=') ? location.hash.slice(8) : null); window.addEventListener('popstate', f); return () => window.removeEventListener('popstate', f) }, [])
  for (const sec0 of t.sections) {
    // v12: этап без данных (сетка до жеребьёвки) не показываем; раздел без этапов — без блока и якоря
    const sec = V12 ? { ...sec0, stages: sec0.stages.filter((x) => x.kind !== 'bracket' || x.data) } : sec0
    if (sec.stages.length) secs.push({ key: sec.key, label: sec.label, node: <SectionView sec={sec} open={open} /> })
  }
  secs.push({ key: 'teams', label: 'Участники', node: V12 ? <Parts t={t} /> : <Teams t={t} /> })
  if (t.game === 'dota2') secs.push({ key: 'heroes', label: 'Герои', node: V12 ? <HeroStats tour="ti" /> : <Widget head="line" fluid title="Герои" sub="Статистика героев турнира — как сейчас на странице турнира (HeroStats)"><div className="tf10-wait"><EmptyState title="Здесь — таблица героев" /></div></Widget> })
  const [on, setOn] = useState(secs[0].key), refs = useRef<Record<string, HTMLElement | null>>({})
  useEffect(() => { const io = new IntersectionObserver((es) => { const v = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]; if (v) setOn((v.target as HTMLElement).dataset.sec!) }, { rootMargin: '-40% 0px -55% 0px' })
    Object.values(refs.current).forEach((el) => el && io.observe(el)); return () => io.disconnect() }, [])
  const go = (k: string) => { setOn(k); refs.current[k]?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  const nav = <Segment<string> size="sm" value={on} onChange={go} options={secs.map((x) => ({ value: x.key, label: x.label }))} />
  return (
    <div className="etpage etpage3 etpage5 eng-surface">
      <SiteHeader active="tournaments" viewer="in" />
      <main className="etpage__main">
        <div className="etpage__l"><WidgetLook head="flat">
          <PageCover crumbs={['Турниры', GAME[t.game], t.name]} pic={'../' + t.logo} title={t.name} chips={[t.status, t.dates]} nav={V11 ? nav : undefined}
            about={{ label: 'О турнире', body: <div className="tf-about">Формат и этапы — в заголовке каждого этапа и в «i». <a href={t.link} target="_blank" rel="noreferrer">Регламент ↗</a></div> }} />
          {!V11 && <nav className="tf10-anchors" aria-label="Разделы турнира">{nav}</nav>}
          {secs.map((x) => <section key={x.key} id={x.key} data-sec={x.key} ref={(el) => { refs.current[x.key] = el }} className="tf10-sec">{x.node}</section>)}
        </WidgetLook></div>
      </main>
      <SiteFooter />
      {series && <Series id={series} onBack={() => history.back()} />}
    </div>
  )
}

// v13 берёт отсюда разделы, участников и окно серии (tour13.tsx) — своя страница и LAB только у v10–v12
if (VN < 13) (window as unknown as { LAB: unknown }).LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
  axes: () => [{ key: 'tour', name: 'Турнир', value: tour.key, options: TOURS.map((x) => ({ v: x.key, label: `${GAME[x.game]} · ${x.name}` })) },
    ...(V12 ? [{ key: 'parts', name: 'Участники', value: PARTS, options: [{ v: 'table', label: 'Таблица' }, { v: 'tiles', label: 'Плитки' }] }] : [])],
  set(k: string, x: string) { const u = new URLSearchParams(location.search); u.delete('stage'); u.set(k, x); location.search = '?' + u }, toggles: () => [], toggle() {},
  caption: () => `${tour.name}: ${tour.status}. Якоря под обложкой, выбор этапа в разделе, клик по результату — серия. ‼️ Результаты — демонстрационные.` }

if (VN < 13) createRoot(document.getElementById('root')!).render(<EntityHrefProvider value={NO_HREF}><CellTagsProvider><Page t={tour} /></CellTagsProvider></EntityHrefProvider>)
