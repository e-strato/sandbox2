/** v4 — страница турнира целиком (дирижёр 18.12: «лучше сделать переключатель, в формате страницы»): каркас, обложка с якорями, шапка и футер — продуктовые,
 *  разделы «Group stage · Playoffs · Participants». В настройках примера — «Турнир» (формат) и «Состояние» (что сейчас с плей-офф). ?tour= и ?state= */
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import '@/engine/pages/Tournament/index.css'
import '@/engine/common/Surface/surface.css'
import { SiteHeader, configureSiteNav } from '@/engine/common/SiteHeader'
import { SiteFooter } from '@/engine/common/SiteFooter'
import { PageCover } from '@/engine/common/PageCover'
import { Widget, WidgetLook } from '@/atoms/Widget'
import { Segment } from '@/atoms/Segment'
import { Button } from '@/atoms/Button'
import { Icon } from '@/atoms/Icon'
import { LiveDot } from '@/atoms/LiveDot'
import { Skeleton } from '@/atoms/Skeleton'
import { EmptyState } from '@/atoms/EmptyState'
import { TableWidget, type Column } from '@/common/DataTable'
import { img } from '@/data/db'
import * as D from './data'
import { SERIES, href, matchesOf, path, settled, type Sheet } from './core'
import { applyState, BANNER, type StateKey } from './states'
import { SeriesDialog, SheetView } from './ui'
import { GroupBattle, HybridGroup, RoundRobin, Swiss } from './blocks'

configureSiteNav({ href: () => undefined })
const q = new URLSearchParams(location.search), ST = (q.get('state') ?? 'asis') as StateKey
type Tour = { key: string; game: string; name: string; logo?: string; dates: string; ids: string[]; groups?: () => ReactNode; /** выбыли в группе */ out?: string[]; /** все участники, если серии есть не у всех */ all?: string[]; play: Sheet; stack?: boolean; /** сетки ещё нет и «как есть» */ unpub?: boolean; /** пример сразу идёт */ live?: boolean }
const F = '_db/img/tours-fit/'
const TOURS: Tour[] = [
  { key: 'se', game: 'Dota 2', name: 'BLAST Slam IX', logo: F + 'tour-blast-slam-9.png', dates: '20.11 – 30.11.2026', ids: ['s9'], play: D.se, groups: () => <><div className="t2-cols">{D.gsl.map((g) => <SheetView key={g.title} s={g} />)}</div><SheetView s={D.cross} hideWin={false} /></> },
  { key: 'de', game: 'Dota 2', name: 'The International 2026', logo: F + 'tour-the-international-2026.png', dates: '13.08 – 23.08.2026', ids: ['tisw', 'ti'], out: ['Xtreme Gaming', 'OG', 'HULIGANI'], play: { ...D.de, title: 'Playoffs' },
    groups: () => <Swiss title="Swiss" rows={D.swTi} win={4} lose={4} info={[['Series', 'Bo3'], ['3–2 and 2–3', 'Play a decider, it is not part of the Swiss record']]} /> },
  { key: 'hybrid', game: 'Dota 2', name: 'BLAST Slam VII', logo: F + 'tour-blast-slam-8.png', dates: '26.05 – 07.06.2026', ids: ['s7'], all: D.hy.map((r) => r.team), out: ['Xtreme Gaming', 'GLYPH', ...(D.LIVE ? [] : ['PARIVISION'])], play: D.s7Play, groups: () => <><HybridGroup /><SheetView s={D.s7Last} hideWin={false} /></> },
  { key: 'rr', game: 'Dota 2', name: 'Round Robin Cup', dates: '01.12 – 08.12.2026', ids: ['rr'], out: D.LIVE ? [] : ['Aurora Gaming', 'OG'], play: D.rrPlay, groups: () => <RoundRobin /> },
  { key: 'worlds', game: 'League of Legends', name: 'Worlds 2026', logo: F + 'tour-worlds-2026.png', dates: '06.10 – 08.11.2026', ids: ['lw'], out: ['Fnatic', ...(D.PLAY ? ['FlyQuest'] : [])], play: D.lolPlay, unpub: true,
    groups: () => <Swiss title="Swiss" rows={D.swLol} win={3} lose={3} info={[['Series', 'Bo1, deciding — Bo3'], ['Next', 'Quarterfinal draw']]} /> },
  { key: 'battle', game: 'League of Legends', name: 'LCK Cup 2026', dates: '14.01 – 01.03.2026', ids: ['lck'], play: D.lckPlay, unpub: !D.FINAL, groups: () => <GroupBattle /> },
  { key: 'gauntlet', game: 'League of Legends', name: 'LPL Regional Finals 2026', dates: '05.09 – 06.09.2026', ids: ['lpl'], play: { ...D.gauntlet, title: 'Gauntlet' }, stack: true },
  { key: 'gauntlet4', game: 'League of Legends', name: 'Gauntlet, four teams', dates: 'Example', ids: ['g4'], play: D.gauntlet4, stack: true, live: true },
  { key: 'delow', game: 'Dota 2', name: 'Lower Bracket Start', dates: '20.08 – 23.08.2026', ids: ['dl'], play: D.deLow, live: true },
]
const T = TOURS.find((x) => x.key === q.get('tour')) ?? TOURS[0]
/** v5: не опубликовано ничего — ни групп, ни плей-офф; известны только участники */
/* v6: группы и плей-офф — две настройки. Группы не сыграны — плей-офф ещё не объявлен */
const G = T.groups && D.GROUPS, ALL = q.get('state') === 'unpub-all' || G === 'unpub'
const K: StateKey = ALL || G === 'live' || (ST === 'asis' && T.unpub && !D.GROUPS) ? 'unpub' : ST
const play = applyState(T.play, K)
// пары сетки, которой ещё нет, в пути команд не показываем
const everyone = [...new Set([...(T.all ?? []), ...(T.key === 'worlds' ? D.swLol.map((r) => r.team) : []), ...[...SERIES.values()].filter((s) => T.ids.includes(s.tour)).flatMap((s) => [s.m.a.team, s.m.b.team])].filter((x): x is string => !!x))].sort((a, b) => a.localeCompare(b))
if (ALL) [...SERIES].forEach(([id, s]) => T.ids.includes(s.tour) && SERIES.delete(id))
if (K === 'unpub') matchesOf(play).forEach(({ m }) => SERIES.delete(m.id))
const teams = ALL ? everyone : T.all ?? (T.key === 'worlds' && K === 'unpub') ? T.all ?? D.swLol.map((r) => r.team) : [...new Set([...SERIES.values()].filter((s) => T.ids.includes(s.tour)).flatMap((s) => [s.m.a.team, s.m.b.team]).filter((x): x is string => !!x))]

/** этап, пары которого ещё не объявлены — один вид для групп и плей-офф */
const Unpublished = ({ title }: { title: string }) => <Widget head="line" fluid title={title}><div className="t2-empty"><EmptyState size="lg" title={BANNER.unpub!.b} hint={BANNER.unpub!.tx} /></div></Widget>

/** блок плей-офф — в выбранном состоянии */
function Playoffs() {
  const b = BANNER[K], ban = b && <div className="t2-ban"><Icon name={b.icon} size={16} /><b>{b.b}</b>{b.tx}</div>
  if (K === 'unpub') return <Unpublished title={play.title} />
  if (K === 'loading') return <Widget head="line" fluid title={play.title}><div className="t2-sk">{[4, 2, 1].map((n) => <span key={n}>{Array.from({ length: n }, (_, i) => <Skeleton key={i} width={200} height={72} />)}</span>)}</div></Widget>
  if (K === 'error') return <Widget head="line" fluid title={play.title}><div className="t2-err"><EmptyState size="lg" title="Could not load the bracket" /><Button variant="secondary" size="s">Retry</Button></div></Widget>
  if (K === 'unsupported') return <Widget head="line" fluid title={play.title}>{ban}<div className="t2-list"><div className="t2-mine">{matchesOf(play).map(({ m, where }) => <a key={m.id} href={href(m.id)}><span>{where} · {m.a.team ?? m.a.label} — {m.b.team ?? m.b.label}</span><span className="num">{m.a.score != null ? `${m.a.score}:${m.b.score}` : '—'}</span></a>)}</div></div></Widget>
  return <SheetView s={play} stack={T.stack} banner={ban} hideWin={!T.stack} />
}

/** участники: серии, форма, где команда сейчас — из серий турнира */
function Teams() {
  const last = play.final?.matches[0] ?? play.rows[0].rounds.at(-1)!.matches[0], over = K !== 'unpub' && settled(last)
  const rows = teams.map((team) => { const l = T.ids.flatMap((id) => path(id, team)), done = l.filter((s) => settled(s.m)), me = (s: (typeof l)[number]) => (s.m.a.team === team ? s.m.a : s.m.b), op = (s: (typeof l)[number]) => (s.m.a.team === team ? s.m.b : s.m.a)
    const z = done[done.length - 1], w = done.filter((s) => me(s).win).length, lo = done.filter((s) => op(s).win).length, next = l.find((s) => s.m.state === 'live') ?? l.find((s) => !settled(s.m) && s.m.state !== 'cancelled')
    const champ = over && !!z && me(z).win && z.id === last.id, out = !ALL && !next && (T.out?.includes(team) || (z && op(z).win && /^out/.test(z.lose ?? '')))
    const st = champ ? ['Winner', 'up', 0] : next?.m.state === 'live' ? ['Playing', 'up', 1] : next ? ['To play', 'up', 2] : out ? ['Out', 'down', 4] : over ? ['Finished', 'muted', 3] : ['Waiting', 'muted', 3]
    return { team, w, lo, form: done.slice(-5).map((s) => (me(s).win ? 'w' as const : op(s).win ? 'l' as const : 'd' as const)), now: (next ?? z)?.where ?? '—', st: st as [string, 'up' | 'down' | 'muted', number] } })
    .sort((a, b) => a.st[2] - b.st[2] || b.w - a.w)
  type R = (typeof rows)[number]
  const cols: Column<R>[] = [
    { key: 't', label: 'Team', width: 220, pin: true, sort: (r) => rows.indexOf(r), cell: (r) => ({ start: { t: 'logo', team: r.team }, main: { t: 'text', text: r.team } }) },
    { key: 'n', label: 'Last stage', group: 'Tournament', width: 320, phoneWidth: 210, cell: (r) => ({ main: { t: 'text', text: r.now } }) },
    { key: 'wl', label: 'Series', group: 'Result', width: 72, cell: (r) => ({ main: { t: 'wl', w: r.w, l: r.lo } }) },
    { key: 'f', label: 'Form', group: 'Result', width: 100, phoneWidth: 88, cell: (r) => ({ main: { t: 'form', res: r.form, of: 5 } }) },
    { key: 's', label: 'Status', group: 'Result', width: 120, phoneWidth: 84, cell: (r) => ({ main: { t: 'badge', text: r.st[0], tone: r.st[1] } }) },
  ]
  return <TableWidget title="Participants" rows={rows} columns={cols} rowKey={(r) => r.team} def={{ key: 't', dir: 1 }} />
}

export function TourPage() {
  const live = K === 'live' || K === 'offline' || (!!T.live && K === 'asis'), gLive = G ? G === 'live' : !ALL && T.unpub && K === 'unpub'
  const secs: { key: string; label: string; live?: boolean; node: ReactNode }[] = [...(T.groups ? [{ key: 'groups', label: 'Group stage', live: gLive, node: ALL ? <Unpublished title="Group stage" /> : <div className="t2-it">{T.groups()}</div> }] : []),
    { key: 'playoff', label: T.stack ? 'Gauntlet' : 'Playoffs', live, node: <Playoffs /> }, { key: 'teams', label: 'Participants', node: <Teams /> }]
  const [on, setOn] = useState(secs[0].key), refs = useRef<Record<string, HTMLElement | null>>({})
  /** обложка при прокрутке сжимается — раздел встаёт под её нижний край (у якорей до края 18 + зазор 12); шапка сайта прячется и выезжает — место под неё оставляем всегда */
  const under = (k: string) => { const el = refs.current[k], n = document.querySelector('nav[aria-label="Sections"]'); if (el && n) scrollBy(0, el.getBoundingClientRect().top - Math.max(n.getBoundingClientRect().bottom + 30, innerWidth > 700 ? 182 : 152)) }
  // выбрали состояние — сразу показываем плей-офф: меняется он
  useLayoutEffect(() => { if (ST !== 'asis' && !ALL && G !== 'live') { const f = () => under('playoff'); f(); const a = [50, 150, 300, 600, 900].map((x) => setTimeout(f, x)); setOn('playoff'); return () => a.forEach(clearTimeout) } }, [])
  useEffect(() => { const io = new IntersectionObserver((es) => { const v = es.filter((e) => e.isIntersecting)[0]; if (v) setOn((v.target as HTMLElement).dataset.sec!) }, { rootMargin: '-40% 0px -55% 0px' })
    Object.values(refs.current).forEach((el) => el && io.observe(el)); return () => io.disconnect() }, [])
  const go = (k: string) => { setOn(k); under(k); [50, 150, 300].forEach((x) => setTimeout(() => under(k), x)) }
  const over = K === 'asis' && matchesOf(play).every((x) => settled(x.m))
  return <div className="etpage etpage3 etpage5 eng-surface">
    <SiteHeader active="tournaments" viewer="in" />
    <main className="etpage__main"><div className="etpage__l"><WidgetLook head="flat">
      <PageCover crumbs={['Tournaments', T.game, T.name]} pic={img(T.logo)} title={T.name} chips={[ALL ? 'Upcoming' : over ? 'Finished' : 'Live', T.dates]}
        about={{ label: 'About', body: <span>{T.play.info.map(([k, v]) => `${k}: ${v}`).join(' · ')}</span> }}
        nav={<nav aria-label="Sections"><Segment<string> size="sm" value={on} onChange={go} options={secs.map((x) => ({ value: x.key, label: x.live ? <span className="etpage-tour__live"><LiveDot />{x.label}</span> : x.label }))} /></nav>} />
      {secs.map((x) => <section key={x.key} data-sec={x.key} ref={(el) => { refs.current[x.key] = el }} className="etpage-tour__sec">
        {x.key === 'playoff' && K === 'offline' && <div className="t2-ban t2-off"><Icon name="wifi-off" size={16} /><b>No connection</b>Last update — 18:24</div>}{x.node}</section>)}
    </WidgetLook></div></main>
    <SiteFooter /><SeriesDialog />
  </div>
}
