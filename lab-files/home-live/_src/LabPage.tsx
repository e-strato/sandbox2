/** Лаба home-live (созвон 07.12): главная — Schedule v8 как есть, но «Новостей» справа нет, карточки на всю ширину (213-7),
 *  в списке — ‼️ выдуманные живые матчи (sim.ts) и карточка одного из 4 направлений (?v=1…4). Копия ui/src/engine/pages/Schedule/v8/SchedulePage.tsx, ui не трогаем. */
import { SiteFooter } from '@/engine/common/SiteFooter'
import { useEffect, useMemo, useRef, useState } from 'react'
import { SiteHeader } from '@/engine/common/SiteHeader'
import { Segment } from '@/atoms/Segment'
import { Button } from '@/atoms/Button'
import { EmptyState } from '@/atoms/EmptyState'
import { Popover } from '@/atoms/Popover'
import { Icon } from '@/atoms/Icon'
import type { Viewer } from '@/match/state'
import { EntityHrefProvider, type EntityHref } from '@/atoms/EntityTag'
import { CellTagsProvider } from '@/common/Table/Cell'
import { DB } from '@/data/db'
import { MatchCardSkeleton } from '@/engine/schedule/MatchCard'
import { useSim } from './sim'
import { LiveCard } from './card83'
import { LiveCard as LiveCard86 } from './card86'
const WST = (new URLSearchParams(location.search).get('wst') || 'ready') as 'ready' | 'loading' | 'error'
import { CardV1, CardV2, CardV3, TileV4, RowV4, CardV5, CardSc } from './cards'
import { CardMC } from './cardmc'
import { CardMT } from './cardmt'
import { Banner } from './banners'
import './banners.css'
import { Banner2 } from './banners2'
import './banners2.css'
import { CardMid, CardStack, CardStack2, CardMid2, CardBand, CardMid3, CardMid4, CardMid5, CardMid6 } from './cardnew'
import { TAB_LABELS } from '@/engine/schedule/ScheduleBar'
import { GameIcon } from '@/engine/schedule/GameIcon'
import { allMatches, allTours, listOf, countOf, kfmt, hm, gameOf, GAMES, type Tab, type PageState, type SchedMatch, type GameId } from '@/engine/schedule/data'
import { Mark, type Tour } from '@/engine/tournaments/Calendar'
import { fitLogo, loadRealRows, tourRows, type TourRow } from '@/engine/tournaments/data'
import { TopSlider } from '@/engine/pages/Schedule/v8/TopSlider'
import '@/engine/common/SiteHeader/index.css'   // сверка ДС 04.12: стили SiteHeader — через index.css
import '@/engine/schedule/ScheduleBar/index.css'   // сверка ДС 04.12: стили ScheduleBar — через index.css
import '@/engine/pages/Schedule/SchedulePage.css'
import '@/engine/pages/Schedule/v8/SchedulePage.css'   // сверка ДС 04.12: CSS прошлых версий слит сюда
import '@/engine/common/Surface/surface.css'   // п. 13: поля карточки матча и «Новостей»
import { t } from '@/i18n'
import './lab.css'

const V = Number(new URLSearchParams(location.search).get('v') || 1)
const B = Number(new URLSearchParams(location.search).get('b') || 0)   // лаба home-banner: 1–4 — свой баннер вместо TopSlider
const sc = (k: 6 | 7 | 8 | 9) => (p: { m: any; now: number }) => <CardSc {...p} k={k} />
const CARD = [CardV1, CardV1, CardV2, CardV3, CardV1, CardV5, sc(6), sc(7), sc(8), sc(9),
  (p: { m: any; now: number }) => <CardMC {...p} what="graph" />, (p: { m: any; now: number }) => <CardMC {...p} what="rich" />, (p: { m: any; now: number }) => <CardMC {...p} what="both" />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" />, (p: { m: any; now: number }) => <CardMT {...p} lay="stack" />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 />,
  CardMid, CardStack, CardStack2, CardMid2,
  (p: { m: any; now: number }) => <CardBand {...p} mode="band" />, (p: { m: any; now: number }) => <CardBand {...p} mode="bg" />, (p: { m: any; now: number }) => <CardBand {...p} mode="wide" />,
  (p: { m: any; now: number }) => <CardBand {...p} mode="v25" />,
  (p: { m: any; now: number }) => <CardBand {...p} mode="v26" />, (p: { m: any; now: number }) => <CardBand {...p} mode="v27" />,
  (p: { m: any; now: number }) => <CardBand {...p} mode="v28" />, (p: { m: any; now: number }) => <CardBand {...p} mode="v29" />,
  CardMid3, CardMid4,
  ...([32, 33, 34, 35] as const).map((k) => (p: { m: any; now: number }) => <CardMid5 {...p} k={k} />), CardMid6,
  (p: { m: any; now: number }) => <CardMid6 {...p} ahead />,
  (p: { m: any; now: number }) => <CardMid6 {...p} ahead v38 />,
  (p: { m: any; now: number }) => <CardMid6 {...p} ahead v38 big />,
  (p: { m: any; now: number }) => <CardMid6 {...p} ahead v38 big tight />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v41 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 dr="row" />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 dr="stack" />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 dr="stack" v49 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 dr="mini" v49 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v58 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v59 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v59 v60 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v59 v60 v61 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v59 v60 v61 v62 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v59 v60 v61 v62 v63 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v59 v60 v61 v62 v63 v64 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v59 v60 v61 v62 v63 v64 v65 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v59 v60 v61 v62 v63 v64 v65 pre66="cd" />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v59 v60 v61 v62 v63 v64 v65 pre66="h2h" />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v59 v60 v61 v62 v63 v64 v65 pre66="bg" />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v59 v60 v61 v62 v63 v64 v65 pre66="cd" v69 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v59 v60 v61 v62 v63 v64 v65 pre66="cd" v69="stake" />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v59 v60 v61 v62 v63 v64 v65 pre66="cd" v69="tv" />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v59 v60 v61 v62 v63 v64 v65 pre66="cd" v69="h2h" />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v59 v60 v61 v62 v63 v64 v65 pre66="cd" pre73="a" />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v59 v60 v61 v62 v63 v64 v65 pre66="cd" pre73="b" />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v59 v60 v61 v62 v63 v64 v65 pre66="cd" pre73="c" />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v59 v60 v61 v62 v63 v64 v65 pre66="cd" pre73="a" v76 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v59 v60 v61 v62 v63 v64 v65 pre66="cd" pre73="a" v76 dr77="one" />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v59 v60 v61 v62 v63 v64 v65 pre66="cd" pre73="a" v76 dr77="two" />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v59 v60 v61 v62 v63 v64 v65 pre66="cd" pre73="a" v76 dr77="line" />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v59 v60 v61 v62 v63 v64 v65 pre66="cd" pre73="a" v76 dr77="line" v80 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v59 v60 v61 v62 v63 v64 v65 pre66="cd" pre73="a" v76 dr77="line" v80 v81 />,
  (p: { m: any; now: number }) => <CardMT {...p} lay="row" mid v16 v17 v42 v43 v44 v45 v46 v49 v51 v52 v54 v55 v56 v57 v59 v60 v61 v62 v63 v64 v65 pre66="cd" pre73="a" v76 dr77="line" v80 v81 v82 />,
  (p: { m: any; now: number }) => <LiveCard m={p.m} now={p.now} />,
  (p: { m: any; now: number }) => <LiveCard m={p.m} now={p.now} sideIcon />,
  (p: { m: any; now: number }) => <LiveCard m={p.m} now={p.now} sideIcon />,
  (p: { m: any; now: number }) => <LiveCard86 m={p.m} now={p.now} status={WST} onRetry={() => location.reload()} />,
  (p: { m: any; now: number }) => <LiveCard86 m={p.m} now={p.now} status={WST} onRetry={() => location.reload()} fixed />][V] ?? CardV1

/** Игры: Dota 2, CS2, LoL (Valorant и Mobile Legends на старте не будет) */
const G = GAMES.filter((g) => g.id === 'dota2' || g.id === 'cs2' || g.id === 'lol')
const key = (n: string) => n.replace(/\bIV\b/g, '4').replace(/\bIII\b/g, '3').replace(/\bII\b/g, '2').toLowerCase().replace(/season|series|s(?=\d)/g, '').replace(/[^a-z0-9]/g, '')
const NO_HREF: EntityHref = () => undefined
/** ‼️ пример: идущие на «сегодня» базы (21.08) турниры, которых в базе нет — [игра, название, начало, конец, тир] */
const EX: [GameId, string, string, string, 1 | 2 | 3 | 4][] = [
  ['dota2', 'Esports World Cup 2026', '2026-08-14', '2026-08-24', 1], ['dota2', 'FISSURE Universe Episode 7', '2026-08-18', '2026-08-30', 2], ['dota2', 'CCT Dota 2 Series 6', '2026-08-19', '2026-08-28', 3],
  ['dota2', 'EPL World Series: SEA S20', '2026-08-10', '2026-08-29', 3], ['dota2', 'Ultras Dota Pro League', '2026-08-05', '2026-09-02', 4], ['dota2', 'Destiny League 9', '2026-08-16', '2026-08-31', 4],
  ['cs2', 'IEM Cologne 2026', '2026-08-12', '2026-08-25', 1], ['cs2', 'CS2 Major Autumn 2026', '2026-08-18', '2026-09-06', 1], ['cs2', 'CS2 Pro League S24', '2026-08-14', '2026-09-27', 2],
  ['cs2', 'CCT Season 3 Europe', '2026-08-17', '2026-08-29', 3], ['cs2', 'CS2 Challenger Cup 7', '2026-08-20', '2026-08-30', 3], ['cs2', 'CS2 Open Qualifier 12', '2026-08-19', '2026-08-26', 4],
  ['lol', 'LEC Summer 2026 Finals', '2026-08-20', '2026-09-07', 1], ['lol', 'LCK Summer 2026', '2026-08-12', '2026-08-31', 2], ['lol', 'LPL Summer 2026', '2026-08-15', '2026-09-06', 2],
  ['lol', 'LCS Summer 2026', '2026-08-09', '2026-08-30', 2], ['lol', 'NACL Summer 2026', '2026-08-18', '2026-09-20', 3]]
const exRows = (): Tour[] => EX.map(([game, name, from, to, tier]) => ({ id: 'ex-' + key(name), name, short: name, game, tier, from, to, ex: true, state: 'live', where: null, prize: 0, stage: null, stages: [], teams: [], rosters: null, page: false, stub: true }))
const flip = <T,>(s: Set<T>, x: T) => { const n = new Set(s); if (n.has(x)) n.delete(x); else n.add(x); return n }

export type LabPageProps = {
  entityHref?: EntityHref
  state?: PageState
  viewer?: Viewer
  tab?: Tab
  /** Игра в начале; 'all' — все */
  game?: GameId | 'all'
  matchHref?: (m: SchedMatch) => string | undefined
}

export function LabPage({ state = 'ok', viewer = 'in', tab: tab0 = (new URLSearchParams(location.search).get('tab') as Tab) || 'live', game: g0 = 'all', entityHref }: LabPageProps) {
  const [st, setSt] = useState<PageState>(state)
  const [tab, setTab] = useState<Tab>(tab0)
  const [game, setGame] = useState<GameId | 'all'>(g0)
  const [pick, setPick] = useState<string | null>(null)       // турнир в ленте
  const [tOff, setTOff] = useState<Set<number>>(new Set())    // снятые тиры
  const [off, setOff] = useState<Set<string>>(new Set())       // снятые турниры
  const [star, setStar] = useState<Set<string>>(new Set())
  useEffect(() => setSt(state), [state])
  useEffect(() => setTab(tab0), [tab0])
  useEffect(() => setGame(g0), [g0])
  const games = useMemo(() => new Set<GameId>(game === 'all' ? G.map((g) => g.id) : [game]), [game])
  const ALL = useMemo(() => allMatches(), [])
  const T = useMemo(() => allTours(), [])
  const [rows, setRows] = useState<TourRow[]>([])
  useEffect(() => { loadRealRows().then((r) => setRows([...r, ...tourRows().filter((x) => x.stub && x.tier <= 2 && !r.some((y) => key(y.name) === key(x.name))).map((x) => ({ ...x, logo: fitLogo(x.logo) }))])) }, [])
  const nowIso = new Date(DB().now()).toISOString(), now = nowIso.slice(0, 10)
  /** идущие сейчас турниры всех трёх игр — по тиру, потом по началу */
  const live = useMemo<Tour[]>(() => [...rows.map((x) => ({ ...x, game: 'dota2' as GameId })), ...exRows().filter((x) => !rows.some((y) => key(y.name) === key(x.name)))]
    .filter((x) => x.from <= now && x.to >= now).sort((a, b) => a.tier - b.tier || a.from.localeCompare(b.from)), [rows, now])
  const mine = live.filter((x) => games.has(x.game) && !tOff.has(x.tier))
  const shownT = mine.filter((x) => !off.has(x.id))
  useEffect(() => { if (pick && !shownT.some((x) => x.id === pick)) setPick(null) }, [pick, shownT])

  const tourName = (id: string) => T.find((x) => x.id === id)?.name ?? ''
  const okTour = (m: SchedMatch) => { const r = live.find((x) => key(x.name) === key(tourName(m.tour))); return !r || (!off.has(r.id) && !tOff.has(r.tier)) }
  const pickName = pick ? key(live.find((x) => x.id === pick)?.name ?? '') : ''
  const M = ALL.filter((m) => games.has(gameOf(m))).filter(okTour).filter((m) => !pick || key(tourName(m.tour)) === pickName)
  const [el, setEl] = useState(0)
  useEffect(() => { const h = setInterval(() => setEl((x) => x + 1000), 1000); return () => clearInterval(h) }, [])
  const NOW0 = useMemo(() => DB().now(), []), NOWMS = NOW0 + el, F = useSim(NOW0), tabOfF = (s: string): Tab => (s === 'live' || s === 'draft' ? 'live' : s === 'done' ? 'done' : 'soon')
  // v53: только 4 матча — с датой, драфт, идёт (обычный и со сменой перевеса); f-s3 и f-x — только для v53
  const F0 = V >= 53 ? ['f-s3', 'f-draft', 'f-1', 'f-x'].map((id) => F.find((m) => m.id === id)!).filter(Boolean) : F.filter((m) => m.id !== 'f-s3' && m.id !== 'f-x')
  const counts = { live: F0.filter((m) => tabOfF(m.state) === 'live').length, soon: F0.filter((m) => tabOfF(m.state) === 'soon').length, done: F0.filter((m) => tabOfF(m.state) === 'done').length }
  // v49: все состояния в одном списке — до матча, драфт, идёт, завершён
  const ORD: Record<string, number> = { soon: 0, draft: 1, live: 2, done: 3 }
  const L = V >= 53 ? F0 : V === 49 || V === 50 || V === 51 || V === 52 ? [...F0].sort((a, b) => ORD[a.state] - ORD[b.state]) : F0.filter((m) => tabOfF(m.state) === tab)
  const onlyOther = !games.has('dota2')

  // игра — сегмент: «Все» и значки, цветной только выбранный
  const gameBar = <Segment<GameId | 'all'> size="sm" className="sp8-games" value={game} onChange={setGame}
    options={[{ value: 'all', label: t('schedule:v8.all') }, ...G.map((g) => ({ value: g.id, label: <span className={'sp8-gi sp8-g--' + g.id} title={g.name} aria-label={g.name}><GameIcon game={g.id} size={18} /></span> }))]} />

  // лента идущих турниров: нажатый — к центру ленты, если есть куда прокрутить
  const ribRef = useRef<HTMLDivElement>(null)
  const choose = (id: string | null) => { setPick(id); requestAnimationFrame(() => { const c = ribRef.current, el = c?.querySelector<HTMLElement>('.segment__btn.is-on')
    if (c && el) c.scrollTo({ left: el.offsetLeft - (c.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' }) }) }
  const tier = (n: number) => <span className={'sp8-tier sp8-tier--' + n} title={'Tier ' + n}>T{n}</span>
  // лента — атом «Сегмент» (сверка ДС 04.12: была своя разметка «под сегмент»); листается своя обёртка
  const ribbon = <div ref={ribRef} className="sp8-rib">
    <Segment<string> size="sm" aria-label={t('schedule:v8.liveTours')} value={pick ?? ''} onChange={(v) => choose(v && v !== pick ? v : null)}
      options={[{ value: '', label: t('schedule:v8.all') }, ...shownT.map((x) => ({ value: x.id, title: `${x.name} · Tier ${x.tier}`,
        label: <span className="sp8-rib__it"><span className="sp8-rib__lg"><Mark t={x} size={20} /></span><span className="sp8-rib__n">{x.short || x.name}</span>{tier(x.tier)}</span> }))]} />
  </div>

  // настройки ленты: тир, турниры галочками, «Сбросить»
  const nOn = mine.length - mine.filter((x) => off.has(x.id)).length, dirty = off.size > 0 || tOff.size > 0
  const settings = <Popover label={t('schedule:v8.settings')} align="end" className="sp8-pop"
    trigger={<span className="sp8-set"><Button variant="tonal" size="sm" icon="settings" className="sp8-set__b" aria-label={t('schedule:v8.settings')} title={t('schedule:v8.settingsShort')} />{dirty && <i className="sp8-set__dot" />}</span>}>
    <div className="sp8-st__cap">{t('schedule:v8.tier')}</div>
    <div className="sp8-st__tiers">{([1, 2, 3, 4] as const).map((n) => { const on = !tOff.has(n)
      return <button key={n} type="button" aria-pressed={on} className={'sp8-st__tier' + (on ? ' is-on' : '')} onClick={() => setTOff((s) => flip(s, n))}>{on && <Icon name="check" size={14} />}T{n}</button> })}</div>
    <div className="sp8-st__cap">{t('schedule:v8.tours')}<small className="num">{t('schedule:v8.nOfM', { n: nOn, m: mine.length })}</small></div>
    {G.filter((g) => games.has(g.id)).map((g) => { const Lg = mine.filter((x) => x.game === g.id); if (!Lg.length) return null
      return <div key={g.id} className="sp8-st__g"><div className="sp8-st__gh"><GameIcon game={g.id} size={14} />{g.name}</div>
        {Lg.map((x) => { const on = !off.has(x.id)
          return <button key={x.id} type="button" role="menuitemcheckbox" aria-checked={on} className="sp8-st__i" onClick={() => setOff((s) => flip(s, x.id))}>
            <span className={'sp8-ck' + (on ? ' is-on' : '')}>{on && <Icon name="check" size={14} />}</span><Mark t={x} size={20} /><span className="sp8-st__n">{x.name}</span>{tier(x.tier)}</button> })}</div> })}
    {!mine.length && <p className="sp8-st__e">{t('schedule:v8.noTours')}</p>}
    <div className="sp8-st__ft"><button type="button" className="sp8-st__reset" disabled={!dirty} onClick={() => { setOff(new Set()); setTOff(new Set()) }}>{t('schedule:v8.reset')}</button></div>
  </Popover>

  const tabs = <Segment<Tab> size="sm" width={92} className="sp6-tabs sp8-tabs" value={tab} onChange={setTab}
    options={(['live', 'soon', 'done'] as Tab[]).map((x) => ({ value: x, label: <span className="sbar2__t">{x === 'live' && counts.live > 0 && <i className="sbar2__dot" />}{TAB_LABELS[x]}<small>{kfmt(counts[x])}</small></span> }))} />

  return (
    <EntityHrefProvider value={entityHref ?? NO_HREF}><CellTagsProvider>
    <div className={"spage sp6 sp8 hl-page hl-v" + V}>
      <SiteHeader active="matches" viewer={viewer} />
      <div className="sp8-cols">
        <div className="sp8-col">
          {B >= 5 ? <Banner2 k={B} M={F0} now={NOWMS} /> : B ? <Banner k={B} M={F0} now={NOWMS} /> : <TopSlider matches={ALL} now={nowIso} />}
          <div className="sp6-fl"><div className="sp8-row">{gameBar}{ribbon}{settings}{tabs}</div></div>
          {st === 'offline' && (
            <div className="spage__off" role="status"><i /><b>{t('pages:schedule.offline')}</b><span>{t('pages:schedule.offlineData', { time: hm(nowIso) })}</span><Button variant="tonal" size="sm" onClick={() => setSt('ok')}>{t('pages:schedule.refresh')}</Button></div>
          )}
          <main className="spage__main">
            {st === 'skel' ? Array.from({ length: 5 }, (_, i) => <MatchCardSkeleton key={i} />)
              : V === 4 && tab === 'live' ? <div className="v4-wall">{L.map((m) => <TileV4 key={m.id} m={m} now={NOWMS} />)}</div>
              : V === 4 ? L.map((m) => <RowV4 key={m.id} m={m} now={NOWMS} />)
              : L.map((m) => <CARD key={m.id} m={m} now={NOWMS} />)}
          </main>
        </div>
      </div>
      <SiteFooter />
      {st === 'stale' && (
        <div className="spage__alert" role="alert"><i />{t('pages:schedule.stale')}
          <Button variant="ghost" size="xs" iconOnly title={t('pages:schedule.hide')} aria-label={t('pages:schedule.hide')} onClick={() => setSt('ok')}><Icon name="close" size={12} /></Button></div>
      )}
    </div>
    </CellTagsProvider></EntityHrefProvider>
  )
}
