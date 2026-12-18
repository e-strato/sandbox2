/** Копия графика карты v3 для лабы match-data-delay: время с −1:30 (GS-076) и задержка данных */
/** MapGraph v3 (17.12, задача 327-12; лаба live-atoms v1, дирижёр: 3A): метка прогноза 12′ — атом Button chip XS (было своё <button>), точка «сейчас» — атом LiveDot с ореолом.
 *  Остальное — v2; файлы v2 (геометрия, подсказки, «Линии», стили) подключены слоем. Откат — index.ts на v2. */
import { useEffect, useId, useLayoutEffect, useRef, useState, type PointerEvent as RPointerEvent, type ReactNode } from 'react'
import { useParentSize } from '@visx/responsive'
import { AxisBottom, AxisRight } from '@visx/axis'
import { GridRows } from '@visx/grid'
import { localPoint } from '@visx/event'
import { Tooltip } from '@visx/tooltip'
import { Group } from '@visx/group'
import { Area, Line, LinePath } from '@visx/shape'
import { curveLinear, curveStepAfter } from '@visx/curve'
import { curveGoat } from '@/engine/common/chart-curves'
import { Icon } from '@/atoms/Icon'
import { Button } from '@/atoms/Button'
import { LiveDot } from '@/atoms/LiveDot'
import { ZoomControls } from '@/common/ZoomControls'
import type { MatchCase, MatchState } from '@/match/state'
import { fightsOf, mapOf, objectivesOf } from '@/match/data/gold'
import { LANE_FORECAST } from '@/match/data/lanes'
import { useMapNow } from '@/match/data/clock'
import { heroIcon, teamOf } from '@/match/data/refs'
import { bldText } from '@/match/data/maps'
import { kAbs as k, kSigned } from '@/data/format'
import type { Feed } from './feed'
import { MapTime } from './components/MapTime'
import { MapTime as ProductMapTime } from '@/engine/match/MapTime'   // пауза — компонентом продукта
import type { IconName } from '@/atoms/Icon'
import { ago, clock } from './feed'
import { clamp, geometry, MIN_SPAN, PRE, type Geo, type Win } from './geometry'
import { FightTip } from '@/engine/match/MapGraph/v2/FightTip'
import { LanePanel } from '@/engine/match/MapGraph/v2/LanePanel'
import '@/engine/match/MapGraph/v2/graph-base.css'   // сверка ДС 07.12: основа графика — своим файлом (была match/MapGraph v4)
import { t } from '@/i18n'
import '@/engine/match/MapGraph/v2/MapGraph.css'
import '@/engine/match/MapGraph/v3/MapGraph.css'   // v3: метка 12′ на атоме Button, точка «сейчас» — LiveDot

/** График перевеса, движок v2 (15.12, лаба visx-charts; дирижёр: «переводим все графики на visx», «берём готовое с документацией, а не пишем с нуля»).
 *  Вид и поведение — как v1; рисует и меряет visx: линия, заливка, прогноз, вертикали — @visx/shape (LinePath, Area, Line), группы — @visx/group,
 *  размер — useParentSize (@visx/responsive), шкалы золота и минут — AxisRight / AxisBottom (@visx/axis), сетка — GridRows (@visx/grid),
 *  курсор — localPoint (@visx/event), метка значения и «что рядом» — Tooltip (@visx/tooltip).
 *  Масштаб и выделение области — свои: @visx/zoom двигает картинку матрицей, а у нас окно по времени с живым правым краем (растёт, пока идёт карта).
 *  ---
 *  График перевеса, движок v1 (30.11, лаба match-adv v34; созвон 30.11, задачи 174-7, 179-12) — копия MapGraph v4:
 *  шкала времени с 0 — риски каждые 5′ до 60′, дальше каждые 10′ (было только 12′ и 30′); время карты — плашкой на шкале у текущей точки
 *  (из блока команд ушло сюда); подписи шкал и цифры — моно. Части (geometry, FightTip, LanePanel, стили) — из v4. */
/** Что показывать на графике (настройки графика движка, задача 57-43, 18.11); не задано — всё */
export type GraphLayers = { fights: boolean; objects: boolean; forecast: boolean; fill: boolean }
export const GRAPH_LAYERS: { key: keyof GraphLayers; label: string }[] = [
  { key: 'fights', label: t('match:graph.layer.fights') }, { key: 'objects', label: t('match:graph.layer.objects') }, { key: 'forecast', label: t('match:graph.layer.forecast') }, { key: 'fill', label: t('match:graph.layer.fill') },
]

export type MapGraphProps = {
  /** лаба: связь с источником; zone — показать разрыв местом на графике, pill — в плашке времени */ feed?: Feed; zone?: boolean; /** отставание в плашке времени: ago — «40 с назад», plus — «+0:40», icon — только значок */ pill?: 'ago' | 'plus' | 'icon' | 'word'; /** v8: отставание — «Задержка» со своим значком, а не «Нет данных» */ delay?: boolean; delayIcon?: string; /** отставание — меткой у штриховки */ chip?: boolean
  /** Линия тиками — ступеньки по минутам (56-42) */
  step?: boolean
  /** Слои графика: выключенный не рисуется. Не задано — всё включено */
  layers?: Partial<GraphLayers>
  /** Состояние матча: pre0 / draft / pre — до начала (только прогноз до 12′), live12 — реальный + прогноз, live, post */
  state: MatchState
  /** Момент наведения — секунда игры; null — «сейчас» (live) / конец карты. Не задан — график держит его сам */
  moment?: number | null
  /** Наведение сдвинулось / ушло с графика */
  onMoment?: (s: number | null) => void
  /** «Сейчас» — секунда игры; контейнер передаёт ту же, что нижнему блоку. Не задано — график считает сам */
  now?: number | null
  /** Live: линия дорисовывается плавно, время течёт (в лабе ×6 к реальному, чтобы было видно). false — стоит на месте */
  glide?: boolean
  /** Номер карты серии (как вкладка в шапке: 1…N). Не задан — карта состояния; другая — сыгранная: полный ряд, без live */
  map?: number
  /** Особый случай: nodata — «Нет данных о золоте — карта идёт» вместо графика */
  case?: MatchCase
  /** Для историй: момент при открытии (без управления снаружи) */
  defaultMoment?: number | null
  /** Для историй: открытая подсказка драки — номер драки по порядку */
  defaultFight?: number | null
}

const modeOf = (s: MatchState) => (s === 'post' ? 'post' : s === 'live' || s === 'live12' ? 'live' : 'pre') as 'pre' | 'live' | 'post'
/** Риски шкалы времени (179-12): 0, 5, 10 … 60′, дальше — каждые 10′ (сжимается) */
const TICKS = [PRE, ...Array.from({ length: 13 }, (_, i) => i * 300), ...Array.from({ length: 6 }, (_, i) => 4200 + i * 600)]
const DM_SEL = '.map-graph__dm', NOHOVER = '.map-graph__zc, .map-graph__dm, .map-graph__tip, .map-graph__lanes, .map-graph__l12b'

/** v3 (движок, 18.11, лаба match-engine-fixes v3 — голосовое 16.11, 52-38, 56-42): башни, казармы и Рошан — значками у низа поля (цвет — кто взял),
 *  «+ / −» — над графиком; step — линия тиками (ступеньки по минутам); зажал и протянул по графику — выделил область, она приближается.
 *  onPick — нажали на событие в логе: момент там.
 *  v2 (движок, 18.11, лаба match-engine-fixes v2 — голосовое 16.11, 51-37; созвон 17.11, 4-4):
 *  точки драк на линии маленькие, при наведении больше; пунктиры (к ромбу и к значению золота) — только при наведении;
 *  под курсором погибшие — двумя рядами по командам, до 12 в ряд (байбэк — тот же герой ещё раз); события по возрасту — прошедшие серые,
 *  давние темнее, новое (последнее событие, если ему ≤ 5′) — выделено белым с пульсом.
 *  v1: График «Перевес по золоту» вкладки карты: линия с заливкой, ось времени, 12′ / 30′, ромбы драк, события, масштаб, метка значения,
 *  прогноз до 12′ пунктиром, наведение — момент. Перенос w-gold-2/_wg2.js (+ w-diamonds, w-graph, w-graph-2, w-lane, w-lane-2) с живой страницы матча. */
export function MapGraph({ state, map: mapN, case: mcase = 'none', layers, step = false, moment: mProp, onMoment, now: nowProp, glide = true, defaultMoment = null, defaultFight = null, feed, zone, pill, chip, delay, delayIcon }: MapGraphProps) {
  const cfg = mapOf(state, mapN), m = cfg.map, mode = cfg.done ? 'post' : modeOf(state)
  const uid = 'mg' + useId().replace(/[^a-zA-Z0-9]/g, '')
  // размер поля — по родителю (на странице график занимает всё место над командами): @visx/responsive
  const box = useRef<HTMLDivElement>(null)
  const { parentRef, width: pW, height: pH, resize } = useParentSize<HTMLDivElement>({ debounceTime: 0, externalRef: box })
  // первый размер — до отрисовки (иначе первый кадр пустой: useParentSize меряет в requestAnimationFrame)
  useLayoutEffect(() => { const el = box.current; if (el) resize({ width: el.clientWidth, height: el.clientHeight, top: 0, left: 0 }) }, [resize])
  const [win, setWinS] = useState<Win>(null)
  const [pop, setPop] = useState<number | null>(defaultFight)
  const [lane, setLane] = useState(false)
  const [mOwn, setMOwn] = useState<number | null>(defaultMoment)
  const moment = mProp !== undefined ? mProp : mOwn
  const setMoment = (s: number | null) => { if (s === moment) return; if (mProp === undefined) setMOwn(s); onMoment?.(s) }
  const geoRef = useRef<Geo | null>(null), pan = useRef<{ x: number; a: number; span: number } | null>(null), zAnim = useRef(0)
  const [panning, setPanning] = useState(false)
  /** выделение области (56-42): от x0 до x1, px */
  const [brush, setBrush] = useState<{ x0: number; x1: number } | null>(null)

  // смена состояния — с начала
  useEffect(() => { setWinS(null); setPop(defaultFight); setLane(false) }, [state, mapN]) // eslint-disable-line react-hooks/exhaustive-deps

  // «сейчас»: live — время течёт (×6, как в лабе; общий расчёт с нижним блоком — data/clock); пока наведено — линия стоит, как в лабе
  const live = useMapNow(state, cfg.done ? cfg.t : nowProp !== undefined ? nowProp : glide ? undefined : cfg.t)
  const shown = useRef(live); if (moment == null) shown.current = live
  const tShown = shown.current

  const late = mode === 'live' && !!feed && feed.kind !== 'ok'
  const W = Math.round(pW), H = Math.round(pH)
  const g = W && H ? geometry(m, mode, tShown, win, W, H, step, late && zone ? feed!.age : 0) : null
  geoRef.current = g

  // окно зума: span — сколько видно; дошло до всей карты — окна нет
  const setWin = (a: number, span: number) => { const G = geoRef.current; if (!G) return; const now = G.now, all = now - PRE; span = clamp(span, MIN_SPAN, Math.max(MIN_SPAN, all))
    if (span >= all - 1) setWinS(null); else { a = clamp(a, PRE, now - span); const end = a + span; setWinS({ span, end: end >= now - 2 ? null : end }) } }
  const frac = (x: number) => { const G = geoRef.current!; return clamp((x - G.L) / (G.W - G.L - G.R), 0, 1) }
  const tOf = (x: number) => { const G = geoRef.current!; return clamp(G.a0 + frac(x) * (G.bX - G.a0), PRE, G.now) }
  // ближе 16 px к началу драки — курсор прилипает к ней
  const snap = (x: number) => { const G = geoRef.current!; let best: number | null = null, bd = 16
    fightsOf(m, G.now).forEach((f) => { const s = f.ds[0].t; if (s < G.a0 || s > G.bX) return; const d = Math.abs(G.X(s) - x); if (d < bd) { bd = d; best = s } }); return best }
  const scAt = (x: number | null) => { if (mode === 'pre') { if (moment != null) setMoment(null); return } setMoment(x == null ? null : snap(x) ?? tOf(x)) }
  // координата курсора в поле — localPoint (@visx/event)
  const xIn = (e: Parameters<typeof localPoint>[1]) => localPoint(box.current!, e)?.x ?? 0

  // + / − / вся карта — окно переезжает плавно, за 260 мс
  const zoom = (z: 'in' | 'out' | 'reset') => { const G = geoRef.current; if (!G) return
    const span = G.bE - G.a0, now = G.now, all = now - PRE; let A1: number, B1: number
    if (z === 'reset') { A1 = PRE; B1 = now } else { const ns = Math.min(all, z === 'in' ? Math.max(MIN_SPAN, span / 1.6) : span * 1.6), c = G.edge ? now : (G.a0 + G.bE) / 2; B1 = G.edge ? now : Math.min(now, c + ns / 2); A1 = Math.max(PRE, B1 - ns); B1 = A1 + ns }
    const fin = (a: number, b: number) => { const sp = b - a; setWinS(sp >= all - 1 ? null : { span: sp, end: b >= now - 2 ? null : b }) }
    cancelAnimationFrame(zAnim.current); const A0 = G.a0, B0 = G.bE, t0 = performance.now(), ease = (q: number) => 1 - Math.pow(1 - q, 3)
    const step = (tm: number) => { const q = Math.min(1, (tm - t0) / 260), e = ease(q); fin(A0 + (A1 - A0) * e, B0 + (B1 - B0) * e); if (q >= 1 && B1 - A1 >= all - 1) setWinS(null); zAnim.current = q < 1 ? requestAnimationFrame(step) : 0 }
    zAnim.current = requestAnimationFrame(step) }
  const dbl = (x: number) => { if (win) return setWinS(null); const G = geoRef.current!, span = Math.max(MIN_SPAN, G.now / 3); setWin(tOf(x) - frac(x) * span, span) }

  // Ctrl + колесо (щипок на тачпаде) — зум; приближено — колесо вбок двигает окно
  const winRef = useRef(win); winRef.current = win
  useEffect(() => { const el = box.current; if (!el) return
    const on = (e: WheelEvent) => { const G = geoRef.current; if (!G) return; const span = G.bX - G.a0, x = xIn(e)
      if (e.ctrlKey) { e.preventDefault(); const s = span * Math.exp(e.deltaY * 0.01); setWin(tOf(x) - frac(x) * s, s) }
      else if (winRef.current && Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); setWin(G.a0 + (e.deltaX / (G.W - G.L - G.R)) * span, span) } }
    el.addEventListener('wheel', on, { passive: false }); return () => el.removeEventListener('wheel', on) }) // eslint-disable-line react-hooks/exhaustive-deps

  const onDown = (e: RPointerEvent) => { if ((e.target as Element).closest(NOHOVER) || e.button) return
    if (win && g) { pan.current = { x: xIn(e), a: g.a0, span: g.bX - g.a0 }; box.current!.setPointerCapture(e.pointerId); setPanning(true) }
    else if (g && mode !== 'pre') { const x = xIn(e); setBrush({ x0: x, x1: x }); box.current!.setPointerCapture(e.pointerId) } }
  const onMove = (e: RPointerEvent) => { if (e.pointerType !== 'mouse' || !g) return
    if (pan.current) { const p = pan.current, dx = xIn(e) - p.x; setWin(p.a - (dx / (g.W - g.L - g.R)) * p.span, p.span); return }
    if (brush) { setBrush({ ...brush, x1: xIn(e) }) }
    if (!(e.target as Element).closest(NOHOVER)) scAt(xIn(e)); else if (moment != null) scAt(null) }
  const endPan = () => { if (pan.current) { pan.current = null; setPanning(false) }
    if (brush) { const a = Math.min(brush.x0, brush.x1), b = Math.max(brush.x0, brush.x1); setBrush(null); if (b - a > 12) { const t0 = tOf(a), t1 = tOf(b); setWin(t0, t1 - t0) } } }
  const onLeave = (e: RPointerEvent) => { if (e.pointerType === 'mouse' && !pan.current && moment != null) scAt(null) }
  // ромб: наведение — подсказка драки; уход не на подсказку — закрыть
  const onOver = (e: RPointerEvent) => { if (e.pointerType !== 'mouse') return; const dm = (e.target as Element).closest<SVGGElement>(DM_SEL); if (dm && pop !== +dm.dataset.f!) setPop(+dm.dataset.f!) }
  const onOut = (e: RPointerEvent) => { if (e.pointerType !== 'mouse') return; const dm = (e.target as Element).closest(DM_SEL), rt = e.relatedTarget as Element | null
    if (dm && !rt?.closest?.(DM_SEL + ', .map-graph__tip') && pop != null) setPop(null) }
  // клик: метка 12′ — блок «Линии»; поле 0–12′ — тоже (пока не прошло 12′); ромб — подсказка
  const past12 = mode !== 'pre' && tShown > 720
  const onClick = (e: React.MouseEvent) => { const tg = e.target as Element
    if (tg.closest('.map-graph__l12b')) { setLane(!lane); setPop(null); return }
    if (tg.closest('.map-graph__tip, .map-graph__zc, .map-graph__lanes')) return
    if (!tg.closest(DM_SEL) && g) { const s = g.a0 + ((xIn(e) - g.L) / (g.W - g.L - g.R)) * (g.bX - g.a0); if (s >= 0 && s <= 720) { if (!past12) { setLane(!lane); setPop(null) } return } }
    const dm = tg.closest<SVGGElement>(DM_SEL) || document.elementFromPoint(e.clientX, e.clientY)?.closest<SVGGElement>(DM_SEL), i = dm ? +dm.dataset.f! : null
    const nx = i == null ? null : pop === i ? null : i; if (nx !== pop) setPop(nx) }

  let svg: ReactNode = null, ov: ReactNode = null
  const on = (k: keyof GraphLayers) => layers?.[k] !== false
  if (g) {
    const { X, Y, at, L, R, top, plotB, xl, a0, bE, bX, z, now, edge, FC, fcP } = g
    const pts = g.pts.filter((q) => q[0] >= X(Math.max(0, a0)) - 0.5), early = now < 0   // до 0:00 — отдельной серой линией
    const crv = step ? curveStepAfter : curveGoat
    const px = (q: [number, number]) => q[0], py = (q: [number, number]) => q[1]
    const sc = moment != null && moment <= now ? moment : null
    const up = 'var(--mg-up)', dn = 'var(--mg-dn)', grey = mode === 'pre' || early ? 'var(--c-text-3)' : null, col = (v: number) => (v >= 0 ? up : dn)
    const x12 = X(720), v12 = FC ? (fcP.length ? fcP[fcP.length - 1][1] : 0) : at(720), y12 = Y(v12)
    const vNow = at(now), yNow = Y(vNow), objs = objectivesOf(m, now).filter((o) => o.t >= a0 && o.t <= bE), fights = fightsOf(m, now)
    // возраст события: новое (последнее, ≤ 5′) — выделено; дальше — тише, давние (≥ 20′) — темнее всего
    const lastT = Math.max(-1, ...fightsOf(m, now).map((f) => f.ds[0].t), ...objectivesOf(m, now).map((o) => o.t))
    const age = (t0: number) => now - t0, isNew = (t0: number) => mode === 'live' && t0 === lastT && age(t0) <= 300
    const fade = (t0: number) => (isNew(t0) ? 1 : Math.max(0.3, 0.85 - (0.55 * age(t0)) / 1200))
    const dia = (x: number, y: number, q: number) => `M${x},${y - q}L${x + q},${y}L${x},${y + q}L${x - q},${y}Z`
    svg = (
      // svg: график золота
      <svg viewBox={`0 0 ${W} ${H}`} height={H}>
        {on('forecast') && FC && fcP.length > 1 && <>
          <LinePath className="map-graph__fc" data={fcP} x={(q) => X(q[0])} y={(q) => Y(q[1])} curve={curveLinear} />
          <circle className="map-graph__fc-end" cx={x12} cy={Y(fcP[fcP.length - 1][1])} r={3.5} />
        </>}
        {/* сетка — GridRows, шкала золота справа — AxisRight (@visx) */}
        <GridRows className="map-graph__grid-rows" scale={g.sy} tickValues={g.ticks.filter((v) => v !== 0)} left={L} width={W - R - L} />
        <AxisRight scale={g.sy} left={W - R} tickValues={g.ticks} hideAxisLine hideTicks tickLength={0} tickFormat={(v) => (+v ? k(+v) : '0')}
          tickLabelProps={{ dx: 8, dy: 4, textAnchor: 'start', verticalAnchor: 'end', className: 'map-graph__ty' }} />
        <Line className="map-graph__zero" from={{ x: L, y: z }} to={{ x: W - R, y: z }} />
        {/* 179-12: шкала времени с 0, риски каждые 5′ до 60′, дальше — каждые 10′; подписи у края и у плашки времени не ставим */}
        {/* шкала времени — AxisBottom (@visx): риски на всех отметках, подписи — кроме краёв и плашки времени */}
        <AxisBottom scale={g.sx} top={xl - 14} hideAxisLine tickLength={4} tickValues={TICKS.filter((s) => s >= a0 && s <= bX && !(s >= bE && !FC))} tickFormat={() => ''} tickClassName="map-graph__ticks" />
        <AxisBottom scale={g.sx} top={xl - 10} hideAxisLine hideTicks tickLength={0} tickValues={TICKS.filter((s) => s >= a0 && s <= bX && !(s >= bE && !FC) && W - R - X(s) > 14 && (X(s) - L > 12 || s === 0) && Math.abs(X(s) - X(now)) > (late && pill || feed?.paused ? 100 : 34))}
          tickFormat={(s) => (+s < 0 ? '' : +s === 0 ? '0' : Math.round(+s / 60) + "'")} tickLabelProps={{ dy: 0, textAnchor: 'middle', verticalAnchor: 'end', className: 'map-graph__tx' }} />
        <defs>
          <clipPath id={'u' + uid}><rect x={0} y={0} width={W} height={z} /></clipPath>
          <clipPath id={'d' + uid}><rect x={0} y={z} width={W} height={H} /></clipPath>
          <linearGradient id={'gu' + uid} gradientUnits="userSpaceOnUse" x1={0} y1={top} x2={0} y2={z}><stop offset={0} style={{ stopColor: up, stopOpacity: 0.22 }} /><stop offset={1} style={{ stopColor: up, stopOpacity: 0 }} /></linearGradient>
          <linearGradient id={'gd' + uid} gradientUnits="userSpaceOnUse" x1={0} y1={plotB} x2={0} y2={z}><stop offset={0} style={{ stopColor: dn, stopOpacity: 0.22 }} /><stop offset={1} style={{ stopColor: dn, stopOpacity: 0 }} /></linearGradient>
        </defs>
        {on('fill') && <>
          <Area data={pts} x={px} y0={z} y1={py} curve={crv} fill={`url(#gu${uid})`} clipPath={`url(#u${uid})`} />
          <Area data={pts} x={px} y0={z} y1={py} curve={crv} fill={`url(#gd${uid})`} clipPath={`url(#d${uid})`} />
        </>}
        <Group className={sc != null ? 'map-graph__dim' : undefined}>
          <LinePath className="map-graph__ln" data={pts} x={px} y={py} curve={crv} style={{ stroke: up }} clipPath={`url(#u${uid})`} />
          <LinePath className="map-graph__ln" data={pts} x={px} y={py} curve={crv} style={{ stroke: dn }} clipPath={`url(#d${uid})`} />
        </Group>
        {/* наведение: справа от курсора график гаснет (как у Polymarket) */}
        {sc != null && <>
          <defs><clipPath id={'r' + uid}><rect x={X(sc)} y={0} width={W} height={H} /></clipPath></defs>
          <rect className="map-graph__shade" x={X(sc)} y={top - 4} width={Math.max(0, W - R - X(sc))} height={plotB - top + 4} />
          <LinePath className="map-graph__ln map-graph__ln--off" data={pts} x={px} y={py} curve={crv} clipPath={`url(#r${uid})`} />
        </>}
        {edge && <Line className="map-graph__now" from={{ x: L, y: yNow }} to={{ x: W - R, y: yNow }} style={{ stroke: grey || col(vNow) }} />}
        {/* GS-076: до горна — своя полоса слева от 0:00 */}
        {a0 < 0 && X(0) < W - R && <><Line className="dl-horn" from={{ x: X(0), y: top }} to={{ x: X(0), y: plotB }} />
          <Line className="dl-pre" from={{ x: L, y: z }} to={{ x: X(Math.min(0, now)), y: z }} />
          {X(0) - L > 52 && X(now) - L > 80 && <text className="map-graph__tx" x={L + 2} y={xl - 2}>−1:30</text>}</>}
        {/* данных нет: от последней точки до «сейчас» */}
        {late && zone && edge && <><defs><pattern id={'h' + uid} width={6} height={6} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1={0} y1={0} x2={0} y2={6} className={'dl-hatch is-' + feed!.kind} /></pattern></defs>
          <rect x={X(now)} y={top} width={Math.max(0, Math.min(W - R, X(now + feed!.age)) - X(now))} height={plotB - top} fill={`url(#h${uid})`} /><Line className={'dl-last is-' + feed!.kind} from={{ x: X(now), y: top }} to={{ x: X(now), y: plotB }} /></>}
        {/* события: башни, казармы и Рошан — значками поверх (ниже, в ov) */}
        {/* драки — ромбами под полем: серые, с числом; наведение — заливка долями убийств (слева Radiant, справа Dire) */}
        {on('fights') && fights.map((f, i) => { const t0 = f.ds[0].t; if (t0 < a0 || t0 > bE) return null
          const x = X(t0), y = plotB + 14, n = f.ds.length, kR = f.ds.filter((q) => !q.rad).length, sh = kR / n, r = n === 1 ? 4.5 : 7 + Math.min(n, 6) * 0.9, yl = g.yOn(t0), on = pop === i
          const pt = <circle className="map-graph__dm-pt" cx={x} cy={yl} style={{ fill: sc != null && t0 > sc ? 'var(--w-hover)' : col(at(t0)) }} />
          if (n > 1) { const R2 = r + 2, gid = `dmF${uid}_${i}`
            return <g key={i} className={'map-graph__dm' + (on ? ' is-on' : '') + (isNew(t0) ? ' is-new' : '')} data-f={i} style={{ ['--age' as string]: fade(t0) }}>
              <Line className="map-graph__dm-st" from={{ x, y: y - R2 - 2 }} to={{ x, y: yl + 3 }} />{pt}
              <circle className="map-graph__dm-hit" cx={x} cy={y} r={16} />
              {on && <defs><linearGradient id={gid} gradientUnits="userSpaceOnUse" x1={x - R2} y1={0} x2={x + R2} y2={0}><stop offset={sh.toFixed(3)} style={{ stopColor: up }} /><stop offset={sh.toFixed(3)} style={{ stopColor: dn }} /></linearGradient></defs>}
              <path className="map-graph__dm-d" d={dia(x, y, R2)} style={{ fill: on ? `url(#${gid})` : 'var(--w-hover)' }} />
              <text className="map-graph__dm-n" x={x} y={y + 3.4} textAnchor="middle">{n}</text>
            </g> }
          // одиночная смерть — маленький ромб без числа
          return <g key={i} className={'map-graph__dm' + (on ? ' is-on' : '') + (isNew(t0) ? ' is-new' : '')} data-f={i} style={{ ['--age' as string]: fade(t0) }}>
            <Line className="map-graph__dm-st" from={{ x, y: y - r - 1 }} to={{ x, y: yl + 3 }} />{pt}
            <circle className="map-graph__dm-hit" cx={x} cy={y} r={16} />
            <path className="map-graph__dm-d" d={dia(x, y, r)} style={{ fill: 'var(--w-hover)' }} />
          </g> })}
        {/* момент под курсором: вертикаль, горизонталь, точка */}
        {sc != null && <>
          <Line className="map-graph__cx" from={{ x: X(sc), y: top - 4 }} to={{ x: X(sc), y: plotB }} />
          <Line className="map-graph__cy" from={{ x: L, y: g.yOn(sc) }} to={{ x: W - R, y: g.yOn(sc) }} />
          <circle className="map-graph__cp" cx={X(sc)} cy={g.yOn(sc)} r={5} style={{ fill: col(at(sc)) }} />
        </>}
      </svg>
    )
    const lead = teamOf(LANE_FORECAST.g12 >= 0 ? m.radiant : m.dire)
    ov = <>
      {on('objects') && objs.map((o, i) => (
        <span key={'ob' + i} className={'map-graph__ob' + (isNew(o.t) ? ' is-new' : '') + (o.kind === 'roshan' ? ' is-rosh' : o.radiantLost ? ' is-dn' : ' is-up')}
          style={{ left: X(o.t), top: plotB - 9, opacity: fade(o.t) }} title={(o.kind === 'roshan' ? t('match:graph.roshan') : bldText(o.label)) + ' · ' + Math.floor(o.t / 60) + '′'}>
          <Icon name={o.kind === 'roshan' ? 'roshan' : o.rax ? 'barracks' : 'tower'} size={12} />
        </span>
      ))}
      {brush && Math.abs(brush.x1 - brush.x0) > 2 && <div className="map-graph__brush" style={{ left: Math.min(brush.x0, brush.x1), width: Math.abs(brush.x1 - brush.x0), top: g.top, height: g.plotB - g.top }} />}
      {/* метка 12′ — прогноз к 12′ (лого того, кого ждут впереди, и число); по ней — блок «Линии». Прошло 12′ — метки нет */}
      {on('forecast') && !past12 && a0 <= 720 && 720 <= bX && <Button variant="chip" size="xs" pressed={lane} className="map-graph__l12b" style={{ left: x12, top: y12 }} title={lane ? t('match:graph.lanesClose') : t('match:graph.lanesOpen')}>
        <img src={lead.logo} alt="" /><span className={LANE_FORECAST.g12 >= 0 ? 'is-up' : 'is-dn'}>{kSigned(LANE_FORECAST.g12)}</span>
      </Button>}
      {on('forecast') && !past12 && lane && <div className="map-graph__lanes" style={{ left: Math.max(L + 8, x12 - 380 - 14), top: Math.max(top + 8, Math.min(y12 - 170, plotB - 350)) }}>
        <LanePanel map={m} pre={mode === 'pre'} onClose={() => setLane(false)} />
      </div>}
      {sc != null && <>
        <Tooltip unstyled applyPositionStyle offsetLeft={0} offsetTop={0} top={g.yOn(sc)} left={W - R + 2} className="map-graph__tag map-graph__tag--n num">{k(at(sc))}</Tooltip>
        {near(g, sc)}
      </>}
      {/* 174-7 / 179-12: время карты — плашкой на шкале времени у текущей точки (или у момента наведения); было в блоке команд */}
      {feed?.paused && mode === 'live' && sc == null && <ProductMapTime className="map-graph-now" t={now} state="paused" pauseLabel={t('schedule:liveCard.pause')} style={{ left: Math.min(Math.max(X(now), L + 66), W - R - 66), top: xl - 5 }} />}
      {late && pill === 'word' && sc == null && <MapTime className="map-graph-now" t={now} state={feed!.kind === 'lost' ? 'lost' : delay ? 'delay' : 'nodata'} delayIcon={delayIcon as IconName} nodataLabel={delay && feed!.kind === 'lag' ? 'Задержка' : 'Нет данных'} style={{ left: Math.min(Math.max(X(now), L + 82), W - R - 82), top: xl - 5 }} />}
      {mode !== 'pre' && !(feed?.paused && mode === 'live' && sc == null) && !(late && pill === 'word' && sc == null) && <div className={'map-graph-now num' + (mode === 'live' && !late ? ' is-live' : '') + (late && pill && sc == null ? ' dl-pill is-' + feed!.kind : '') + (sc != null ? ' is-at' : '')} style={{ left: Math.min(Math.max(X(sc ?? now), L + (late && pill && sc == null ? (pill === 'ago' ? 78 : pill === 'plus' ? 62 : 42) : 34)), W - R - (late && pill && sc == null ? (pill === 'ago' ? 78 : pill === 'plus' ? 62 : 42) : 34)), top: xl - 5 }}>{mode === 'live' && sc == null && (late ? pill && <Icon name="wifi-off" size={12} /> : <LiveDot />)}{clock(sc ?? now)}{late && pill && pill !== 'icon' && sc == null && <small>{pill === 'ago' ? ago(feed!.age) + ' назад' : '+' + clock(feed!.age)}</small>}</div>}
      {late && chip && edge && <div className={'dl-chip is-' + feed!.kind} style={{ left: Math.min(Math.max((X(now) + Math.min(W - R, X(now + feed!.age))) / 2, L + (W < 600 ? 112 : 66)), W - R - 58), top: top + (W >= 600 && X(now) - L < 190 ? 56 : 8) }}>Нет данных <b className="num">{clock(feed!.age)}</b></div>}
      {edge && <>
        <div className={'map-graph__end' + (mode === 'live' && !late ? ' is-live' : '')} style={{ left: X(now), top: yNow, ['--c' as string]: grey || col(vNow) }} />
        <div className="map-graph__tag num" style={{ top: yNow, left: W - R + 2, background: grey || col(vNow) }}>{vNow ? k(vNow) : '0'}</div>
      </>}
      <div className="map-graph__zc">
        <ZoomControls
          labels={{ in: t('match:graph.zoomIn'), out: t('match:graph.zoomOut'), reset: t('match:graph.zoomReset') }}
          canZoomIn={bE - a0 > MIN_SPAN + 1 && mode !== 'pre'}
          canZoomOut={Boolean(win)}
          canReset={Boolean(win)}
          onZoom={zoom}
        />
      </div>
      {pop != null && fights[pop] && <FightTip map={m} fight={fights[pop]} g={g} />}
    </>
  }

  // нет данных о золоте (особый случай) — подпись карты и пустое поле, без графика
  if (mcase === 'nodata') return (
    <div ref={parentRef} className="map-graph map-graph--nodata"><div className="map-graph__cap">{t('match:graph.goldMap', { n: cfg.n })}</div><div className="map-graph__empty">{t('match:graph.noGold')}</div></div>
  )

  return (
    <div ref={parentRef} className={'map-graph map-graph--v2 map-graph--v3' + (panning ? ' is-pan' : '') + (brush ? ' is-brush' : '')} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={endPan} onPointerCancel={endPan}
      onPointerLeave={onLeave} onPointerOver={onOver} onPointerOut={onOut} onClick={onClick} onDoubleClick={(e) => dbl(xIn(e))}>
      {svg}{ov}
    </div>
  )

  /** Что было рядом с курсором (±30 с): погибшие — двумя рядами по командам (Radiant сверху), до 12 в ряд — смерть после байбэка тоже;
   *  башни и Рошан — третьим рядом */
  function near(g: Geo, sc: number) {
    const ds = m.deaths.filter((d) => Math.abs(d.t - sc) <= 30)
    const ob = m.objectives.filter((o) => Math.abs(o.t - sc) <= 30)
    const rad = ds.filter((d) => d.rad), dir = ds.filter((d) => !d.rad)
    if (!ds.length && !ob.length) return null
    const row = (L: typeof ds, b: boolean) => L.length ? <div className="map-graph__near-r">{L.slice(0, 12).map((d, i) => <img key={i} className={b ? 'is-b' : undefined} src={heroIcon(d.hero).src} alt="" />)}{L.length > 12 && <small>+{L.length - 12}</small>}</div> : null
    const n = Math.max(rad.length, dir.length, ob.length, 1), w = Math.min(12, n) * 18 + 10, x = g.X(sc)
    const h = (rad.length ? 1 : 0) + (dir.length ? 1 : 0) + (ob.length ? 1 : 0)
    return <Tooltip unstyled applyPositionStyle offsetLeft={0} offsetTop={0} className="map-graph__near map-graph__near--2" left={clamp(x - w / 2, 0, g.W - g.R - w)} top={g.plotB - 18 - h * 18}>
      {row(rad, false)}{row(dir, true)}
      {ob.length > 0 && <div className="map-graph__near-r">{ob.map((o, i) => (o.kind === 'building' ? <i key={'o' + i} className={'map-graph__tw' + (o.radiantLost ? ' is-b' : '')} /> : <i key={'o' + i} className="map-graph__rs" />))}</div>}
    </Tooltip>
  }
}
