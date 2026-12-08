/** Лаба home-banner v17+ (дирижёр 08.12 по v16, со слов Никиты: «v16 нравится, но докрутить»):
 *  1) лёгкий скролл вниз — баннер прячется, в самом верху — появляется;
 *  2) нормальная переключалка топ-матчей (вместо полосок и стрелок v16);
 *  3) стена — не под углом: её можно тянуть мышью в любую сторону и выбрать любой матч; расположение — разное по версиям.
 *  ?w=field — v17 · бесконечное поле афиш (как infinite drag grid: Codrops, Framer): тянешь куда угодно, клик — выбрать;
 *  ?w=combs — v18 · соты с лупой (как экран приложений Apple Watch): пузыри, у центра крупнее, отпустил — выбран тот, что в центре;
 *  ?w=orbit — v19 · орбиты по тиру: в центре выбранный матч, вокруг — кольца Tier 1 / 2 / 3, размер пузыря — по «крутости» матча; тянешь — кольца крутятся.
 *  Левая карточка — как v16. ‼️ Матчи выдуманные (sim). */
import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent as RPE, type ReactElement } from 'react'
import { img, DB } from '@/data/db'
import { Icon } from '@/atoms/Icon'
import { TeamLogo } from '@/atoms/TeamLogo'
import { tourOf, tierN, allMatches, allTours, type SchedMatch } from '@/engine/schedule/data'
import { type LM, clock, short } from '../../home-live/_src/sim'
import { MiniMG } from '../../home-live/_src/cardmc'
import '@/engine/pages/Schedule/v8/TopSlider.css'
import { why, topOf } from '../../home-live/_src/banners'

const W = new URLSearchParams(location.search).get('w') || 'field'
const logo = (id: string) => img((DB() as any).team(id)?.logo)
const isLive = (m: LM) => m.state === 'live' || m.state === 'draft'
const AUTO = 6000
const LivePill = ({ m }: { m: LM }) => isLive(m) ? <span className="b5-live"><i />{m.state === 'draft' ? 'Драфт' : 'LIVE · Map ' + m.map + ' · ' + clock(m.t)}</span> : null

/** Прячется от лёгкого скролла вниз, появляется в самом верху */
function useHidden() {
  const [h, setH] = useState(false)
  useEffect(() => { const on = () => setH(scrollY > 4); on(); addEventListener('scroll', on, { passive: true }); return () => removeEventListener('scroll', on) }, [])
  return h
}
function useSize<T extends HTMLElement>() {
  const ref = useRef<T>(null), [s, setS] = useState({ w: 0, h: 0 })
  useLayoutEffect(() => { const el = ref.current; if (!el) return; const ro = new ResizeObserver(([e]) => setS({ w: e.contentRect.width, h: e.contentRect.height })); ro.observe(el); return () => ro.disconnect() }, [])
  return [ref, s] as const
}

/** Сдвиг поля: тянуть мышью (с инерцией), плавно доехать до точки. onRest — поле остановилось после протяжки */
function usePan(onRest?: (o: { x: number; y: number }) => void, clamp?: (o: { x: number; y: number }) => { x: number; y: number }) {
  const [o, setO] = useState({ x: 0, y: 0 }), cur = useRef(o), raf = useRef(0), drag = useRef<{ x: number; y: number; vx: number; vy: number; t: number; moved: boolean } | null>(null)
  const set = (p: { x: number; y: number }) => { const q = clamp ? clamp(p) : p; cur.current = q; setO(q) }
  const stop = () => cancelAnimationFrame(raf.current)
  const to = (p: { x: number; y: number }) => { stop(); const step = () => { const c = cur.current, nx = c.x + (p.x - c.x) * 0.12, ny = c.y + (p.y - c.y) * 0.12
    if (Math.hypot(p.x - nx, p.y - ny) < 0.5) return set(p); set({ x: nx, y: ny }); raf.current = requestAnimationFrame(step) }; step() }
  const glide = (vx: number, vy: number) => { stop(); const step = () => { vx *= 0.93; vy *= 0.93; const c = cur.current; set({ x: c.x + vx, y: c.y + vy })
    if (Math.hypot(vx, vy) > 0.3) raf.current = requestAnimationFrame(step); else onRest?.(cur.current) }; step() }
  // 08.12: мышь «захватываем» только когда реально тянут (> 4 px) — иначе клик по афише не доходит до неё
  const was = useRef(false)
  const bind = {
    onPointerDown: (e: RPE) => { stop(); was.current = false; drag.current = { x: e.clientX, y: e.clientY, vx: 0, vy: 0, t: e.clientX + e.clientY * 1e4, moved: false }; sx.current = [e.clientX, e.clientY] },
    onPointerMove: (e: RPE) => { const d = drag.current; if (!d) return
      if (!d.moved) { if (Math.hypot(e.clientX - sx.current[0], e.clientY - sx.current[1]) < 4) return; d.moved = true; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId) }
      const dx = e.clientX - d.x, dy = e.clientY - d.y; d.vx = dx; d.vy = dy; d.x = e.clientX; d.y = e.clientY; const c = cur.current; set({ x: c.x + dx, y: c.y + dy }) },
    onPointerUp: () => { const d = drag.current; drag.current = null; if (!d) return; if (d.moved) { was.current = true; setTimeout(() => { was.current = false }, 0); glide(d.vx, d.vy) } },
    onPointerLeave: () => { if (drag.current && !drag.current.moved) drag.current = null },
  }
  const sx = useRef<[number, number]>([0, 0])
  const moved = () => !!drag.current?.moved || was.current
  return { o, to, bind, moved, cur }
}
const mod = (a: number, n: number) => ((a % n) + n) % n

type StageP = { M: LM[]; T: LM[]; sel: LM; pick: (m: LM) => void }

/* v17 — бесконечное поле афиш: ровная сетка, тянешь в любую сторону, клик — выбрать; выбранный едет в центр */
function Field({ M, T, sel, pick }: StageP) {
  const C = 7, R = 5, CW = 164, CH = 110
  const grid = useRef<LM[]>(Array.from({ length: C * R }, (_, i) => M[(i * 3) % M.length]))
  // топ-матчи — на своих местах в сетке, чтобы до каждого было куда доехать
  T.forEach((m, i) => { grid.current[[16, 9, 24, 11, 22][i % 5]] = m })
  const [ref, s] = useSize<HTMLDivElement>()
  const { o, to, bind, moved, cur } = usePan()
  // выбранный — к центру: ближайшая к центру клетка с этим матчем
  useEffect(() => { const c = cur.current; let best: [number, number] | null = null, bd = Infinity
    for (let j = -R; j <= R; j++) for (let i = -C; i <= C; i++) { const ci = Math.round(-c.x / CW) + i, rj = Math.round(-c.y / CH) + j
      if (grid.current[mod(rj, R) * C + mod(ci, C)]?.id !== sel.id) continue; const d = Math.hypot(ci * CW + c.x, rj * CH + c.y); if (d < bd) { bd = d; best = [ci, rj] } }
    if (best) to({ x: -best[0] * CW, y: -best[1] * CH }) }, [sel.id])
  const cells: ReactElement[] = []
  if (s.w) for (let rj = Math.floor((-s.h / 2 - o.y) / CH) - 1; rj <= Math.ceil((s.h / 2 - o.y) / CH) + 1; rj++)
    for (let ci = Math.floor((-s.w / 2 - o.x) / CW) - 1; ci <= Math.ceil((s.w / 2 - o.x) / CW) + 1; ci++) {
      const m = grid.current[mod(rj, R) * C + mod(ci, C)], on = m.id === sel.id, lv = isLive(m)
      cells.push(<button type="button" key={ci + ':' + rj} className={'bw-tile' + (lv ? ' is-live' : '') + (on ? ' is-on' : '')}
        style={{ transform: `translate(${ci * CW + o.x - CW / 2}px, ${rj * CH + o.y - CH / 2}px)` }} onClick={() => { if (!moved()) pick(m) }}>
        <span className="bw-tile__bg"><img src={logo(m.a)} alt="" /><img src={logo(m.b)} alt="" /></span>
        {lv && <span className="b11-lv"><i />LIVE</span>}
        <TeamLogo team={m.a} size={on ? 36 : 28} /><b className="num">{m.state === 'soon' ? 'vs' : m.series.join(':')}</b><TeamLogo team={m.b} size={on ? 36 : 28} />
        <small>{short(m.a)} — {short(m.b)}</small>
      </button>)
    }
  return <div ref={ref} className="bw-stage bw-field" {...bind}><span className="bw-origin">{cells}</span></div>
}

/* v18 — соты с лупой: пузыри шестиугольной сеткой, у центра крупнее и ярче (как Apple Watch); отпустил — выбран ближайший к центру */
function Combs({ M, T, sel, pick }: StageP) {
  const C = 8, R = 6, DX = 104, DY = 90
  const grid = useRef<LM[]>(Array.from({ length: C * R }, (_, i) => M[(i * 5) % M.length]))
  T.forEach((m, i) => { grid.current[[19, 12, 28, 21, 35][i % 5]] = m })
  const [ref, s] = useSize<HTMLDivElement>()
  const pos = (ci: number, rj: number) => ({ x: ci * DX + (mod(rj, 2) ? DX / 2 : 0), y: rj * DY })
  const nearest = (o: { x: number; y: number }, id?: string) => { let best: [number, number] | null = null, bd = Infinity
    for (let j = -R; j <= R; j++) for (let i = -C; i <= C; i++) { const rj = Math.round(-o.y / DY) + j, ci = Math.round(-o.x / DX) + i
      if (id && grid.current[mod(rj, R) * C + mod(ci, C)]?.id !== id) continue; const p = pos(ci, rj), d = Math.hypot(p.x + o.x, p.y + o.y); if (d < bd) { bd = d; best = [ci, rj] } }
    return best }
  const { o, to, bind, moved, cur } = usePan((at) => { const b = nearest(at); if (b) pick(grid.current[mod(b[1], R) * C + mod(b[0], C)]) })
  useEffect(() => { const b = nearest(cur.current, sel.id); if (b) { const p = pos(b[0], b[1]); to({ x: -p.x, y: -p.y }) } }, [sel.id])
  const cells: ReactElement[] = []
  if (s.w) for (let rj = Math.floor((-s.h / 2 - o.y) / DY) - 1; rj <= Math.ceil((s.h / 2 - o.y) / DY) + 1; rj++)
    for (let ci = Math.floor((-s.w / 2 - o.x) / DX) - 2; ci <= Math.ceil((s.w / 2 - o.x) / DX) + 1; ci++) {
      const m = grid.current[mod(rj, R) * C + mod(ci, C)], p = pos(ci, rj), x = p.x + o.x, y = p.y + o.y
      // лупа: чем дальше от центра, тем меньше и тусклее
      const d = Math.hypot(x, y * 1.25), k = Math.max(0.28, Math.min(1.15, 1.18 - Math.pow(d / 300, 1.5))), on = m.id === sel.id && d < 40
      cells.push(<button type="button" key={ci + ':' + rj} className={'bw-bub' + (isLive(m) ? ' is-live' : '') + (on ? ' is-on' : '')}
        style={{ transform: `translate(${x - 46}px, ${y - 46}px) scale(${k})`, opacity: Math.min(1, k * 1.1), zIndex: Math.round(k * 10) }} onClick={() => { if (!moved()) pick(m) }}>
        <span className="bw-bub__bg"><img src={logo(m.a)} alt="" /><img src={logo(m.b)} alt="" /></span>
        <span className="bw-bub__l"><TeamLogo team={m.a} size={26} /><TeamLogo team={m.b} size={26} /></span>
        <b className="num">{m.state === 'soon' ? 'vs' : m.series.join(':')}</b>
      </button>)
    }
  return <div ref={ref} className="bw-stage bw-combs" {...bind}><span className="bw-origin">{cells}</span></div>
}

/* v19 — орбиты по тиру: выбранный — в центре; кольца Tier 1 (ближе) / 2 / 3, наклонены в глубину; пузырь тем больше, чем «круче» матч; тянешь — кольца крутятся */
function Orbit({ M, sel, pick }: StageP) {
  const [rot, setRot] = useState(0), drag = useRef<{ x: number; moved: boolean } | null>(null), spin = useRef(0)
  useEffect(() => { let raf = 0, t0 = performance.now(); const step = (t: number) => { if (!drag.current) setRot((r) => r + (t - t0) * 0.00004 + spin.current); spin.current *= 0.94; t0 = t; raf = requestAnimationFrame(step) }; raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf) }, [])
  const rings = [1, 2, 3].map((tn) => M.filter((m) => m.id !== sel.id && tierN(tourOf(m.tour)) === tn))
  const R = [190, 290, 390], sc = (m: LM) => Math.max(0.7, Math.min(1.3, 0.75 + why(m).score * 0.05))
  const items: ReactElement[] = []
  rings.forEach((list, ri) => list.forEach((m, i) => {
    const a = rot * (ri % 2 ? -1 : 1) * (1 + ri * 0.3) + (i / list.length) * Math.PI * 2 + ri * 0.6
    const x = Math.cos(a) * R[ri], y = Math.sin(a) * R[ri] * 0.3, depth = (Math.sin(a) + 1) / 2, k = sc(m) * (0.62 + depth * 0.5)
    items.push(<button type="button" key={m.id} className={'bw-orb' + (isLive(m) ? ' is-live' : '') + (m.state === 'done' ? ' is-done' : '')} onClick={() => { if (!drag.current?.moved) pick(m) }}
      style={{ transform: `translate(${x - 34}px, ${y - 34}px) scale(${k})`, opacity: 0.35 + depth * 0.65, zIndex: Math.round(depth * 20) }}>
      <span className="bw-bub__bg"><img src={logo(m.a)} alt="" /><img src={logo(m.b)} alt="" /></span>
      <TeamLogo team={m.a} size={22} /><TeamLogo team={m.b} size={22} />
    </button>)
  }))
  return <div className="bw-stage bw-orbit"
    onPointerDown={(e) => { drag.current = { x: e.clientX, moved: false } }}
    onPointerMove={(e) => { const d = drag.current; if (!d) return; const dx = e.clientX - d.x; if (!d.moved && Math.abs(dx) > 4) { d.moved = true; e.currentTarget.setPointerCapture(e.pointerId) } if (!d.moved) return; d.x = e.clientX; setRot((r) => r + dx * 0.004); spin.current = dx * 0.002 }}
    onPointerUp={() => { setTimeout(() => { drag.current = null }, 0) }}>
    <span className="bw-origin">
      {R.map((r, i) => <span key={r} className="bw-ring" style={{ width: r * 2, height: r * 2 * 0.3, left: -r, top: -r * 0.3 }}><small>Tier {i + 1}</small></span>)}
      {items}
      <span className="bw-core" key={sel.id}>
        <span className="bw-bub__bg"><img src={logo(sel.a)} alt="" /><img src={logo(sel.b)} alt="" /></span>
        <TeamLogo team={sel.a} size={34} /><b className="num">{sel.state === 'soon' ? 'vs' : sel.series.join(':')}</b><TeamLogo team={sel.b} size={34} />
      </span>
    </span>
  </div>
}

/** Переключалка топ-матчей: лого и счёт; текущий — шире, с названиями и полосой времени; стрелки по краям, ← → с клавиатуры */
function Switch({ T, sel, k, go, pick }: { T: LM[]; sel: LM; k: number; go: (d: number) => void; pick: (m: LM) => void }) {
  useEffect(() => { const on = (e: KeyboardEvent) => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1) }; addEventListener('keydown', on); return () => removeEventListener('keydown', on) }, [go])
  return <span className="bw-sw">
    <button type="button" className="bw-sw__ar" onClick={() => go(-1)} aria-label="Предыдущий"><Icon name="chevron-left" size={16} /></button>
    {T.map((m) => { const on = m.id === sel.id
      return <button type="button" key={m.id} className={'bw-sw__c' + (on ? ' is-on' : '')} onClick={() => pick(m)} aria-label={short(m.a) + ' — ' + short(m.b)}>
        {on && <i key={k} className="bw-sw__fill" />}
        {isLive(m) ? <span className="bw-sw__lv" /> : <Icon name="clock" size={12} />}
        <TeamLogo team={m.a} size={18} />{on && <><span>{short(m.a)}</span><b className="num">{m.state === 'soon' ? 'vs' : m.series.join(':')}</b><span>{short(m.b)}</span></>}<TeamLogo team={m.b} size={18} />
      </button> })}
    <button type="button" className="bw-sw__ar" onClick={() => go(1)} aria-label="Следующий"><Icon name="chevron-right" size={16} /></button>
  </span>
}

/* ——— v20–v21 (дирижёр 08.12 по v17–v19): баннер стоит на месте — фильтр и карточки наезжают на него и примагничиваются к верху;
   слева карточка как v16, переключение — кнопками; справа каждый матч дня один раз, с настоящим состоянием ——— */
const MIN = 60000
/** Когда матч начался / начнётся: скоро — время старта; идёт — назад на сыгранные карты (~55′) и время текущей; завершён — раньше */
const startOf = (m: LM, now: number) => m.state === 'soon' ? m.start! : m.state === 'done' ? now - 200 * MIN : now - ((m.map - 1) * 55 * 60 + m.t) * 1000
const endOf = (m: LM, now: number) => { const e = startOf(m, now) + m.bo * 50 * MIN; return m.state === 'done' ? Math.min(e, now - 20 * MIN) : isLive(m) ? Math.max(e, now + 20 * MIN) : e }
const hm = (ms: number) => { const d = new Date(ms); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') }
const stateCls = (m: LM) => (isLive(m) ? ' is-live' : m.state === 'done' ? ' is-done' : ' is-soon')

/* v20 — круг-часы: матчи дня на циферблате по времени старта, стрелка — сейчас; прошедшие серые, идущие — красной обводкой, будущие — пунктиром */
function Dial({ M, sel, pick, now }: StageP & { now: number }) {
  const R1 = 92, R2 = 128, ang = (ms: number) => { const d = new Date(ms); return ((d.getHours() % 12) + d.getMinutes() / 60) / 12 * Math.PI * 2 }
  const list = [...M].sort((a, b) => startOf(a, now) - startOf(b, now))
  let prev = -9, lane = 0
  const pts = list.map((m) => { const a = ang(startOf(m, now)); lane = a - prev < 0.34 ? 1 - lane : 0; prev = a; return { m, a, r: lane ? R2 : R1 } })
  const an = ang(now)
  return <div className="bw-stage bw-dial">
    <span className="bw-origin">
      <span className="bw-face" />
      {Array.from({ length: 12 }, (_, h) => { const a = (h / 12) * Math.PI * 2
        return <small key={h} className="bw-hr" style={{ transform: `translate(${Math.sin(a) * 152}px, ${-Math.cos(a) * 128}px) translate(-50%, -50%)` }}>{h === 0 ? 12 : h}</small> })}
      <span className="bw-hand" style={{ transform: `rotate(${an}rad)` }} />
      <span className="bw-now"><b className="num">{hm(now)}</b><small>сейчас</small></span>
      {pts.map(({ m, a, r }) => { const on = m.id === sel.id
        return <button type="button" key={m.id} className={'bw-dot' + stateCls(m) + (on ? ' is-on' : '')} title={`${hm(startOf(m, now))} · ${short(m.a)} — ${short(m.b)}`}
          style={{ transform: `translate(${Math.sin(a) * r}px, ${-Math.cos(a) * r * 0.86}px) translate(-50%, -50%)` }} onClick={() => pick(m)}>
          <span className="bw-bub__bg"><img src={logo(m.a)} alt="" /><img src={logo(m.b)} alt="" /></span>
          <TeamLogo team={m.a} size={on ? 20 : 16} /><TeamLogo team={m.b} size={on ? 20 : 16} />
        </button> })}
    </span>
  </div>
}

/* v21 — день календарём: шкала часов, «сейчас» — линией; матч — плашка от старта до примерного конца (Bo × ~50′), строки по тиру; тянешь вбок — листаешь день */
function Cal({ M, sel, pick, now }: StageP & { now: number }) {
  const PX = 130 / 60, t0 = now - 4 * 60 * MIN, t1 = now + 7 * 60 * MIN, X = (ms: number) => ((ms - t0) / MIN) * PX
  const [ref, s] = useSize<HTMLDivElement>()
  const { o, bind, moved } = usePan()
  const ox = Math.min(0, Math.max(-(X(t1) - s.w), o.x - X(now) + s.w * 0.32))
  // строки: по тиру, внутри — чтобы плашки не налезали друг на друга
  const rows: { tier: number; items: LM[]; end: number }[] = []
  ;[1, 2, 3].forEach((tn) => [...M].filter((m) => tierN(tourOf(m.tour)) === tn).sort((a, b) => startOf(a, now) - startOf(b, now)).forEach((m) => {
    const st = startOf(m, now), row = rows.find((r) => r.tier === tn && r.end + 6 * MIN <= st)
    if (row) { row.items.push(m); row.end = endOf(m, now) } else rows.push({ tier: tn, items: [m], end: endOf(m, now) }) }))
  const hours: number[] = []; for (let h = Math.ceil(t0 / (60 * MIN)) * 60 * MIN; h <= t1; h += 60 * MIN) hours.push(h)
  return <div ref={ref} className="bw-stage bw-cal" {...bind}>
    <span className="bw-cal__in" style={{ transform: `translateX(${ox}px)` }}>
      {hours.map((h) => <span key={h} className="bw-cal__h" style={{ left: X(h) }}><small className="num">{hm(h)}</small></span>)}
      {rows.map((r, i) => <span key={i} className="bw-cal__row" style={{ top: 40 + i * 36 }}>
        {(i === 0 || rows[i - 1].tier !== r.tier) && <small className="bw-cal__tier" style={{ left: -ox + 8 }}>Tier {r.tier}</small>}
        {r.items.map((m) => { const a = startOf(m, now), b = endOf(m, now), on = m.id === sel.id, fill = isLive(m) ? Math.min(1, (now - a) / (b - a)) : 0
          return <button type="button" key={m.id} className={'bw-blk' + stateCls(m) + (on ? ' is-on' : '')} style={{ left: X(a), width: Math.max(64, X(b) - X(a)) }} onClick={() => { if (!moved()) pick(m) }}>
            {fill > 0 && <i className="bw-blk__fill" style={{ width: fill * 100 + '%' }} />}
            {isLive(m) && <span className="bw-sw__lv" />}<TeamLogo team={m.a} size={16} /><span>{short(m.a)}</span><b className="num">{m.state === 'soon' ? hm(a) : m.series.join(':')}</b><span>{short(m.b)}</span><TeamLogo team={m.b} size={16} />
          </button> })}
      </span>)}
      <span className="bw-cal__now" style={{ left: X(now) }}><small className="num">{hm(now)}</small></span>
    </span>
  </div>
}

/** Переключение кнопками: ‹ 2 / 5 › */
function Nav({ ti, n, go }: { ti: number; n: number; go: (d: number) => void }) {
  return <span className="bw-nav">
    <button type="button" className="bw-sw__ar" onClick={() => go(-1)} aria-label="Предыдущий"><Icon name="chevron-left" size={16} /></button>
    <span className="num">{ti >= 0 ? ti + 1 : '—'} / {n}</span>
    <button type="button" className="bw-sw__ar" onClick={() => go(1)} aria-label="Следующий"><Icon name="chevron-right" size={16} /></button>
  </span>
}

/** Баннер стоит на месте: фильтр и карточки наезжают на него; отпустил прокрутку посередине — доезжает до края (вверх или вниз, куда крутил) */
const CIRC: Record<string, Lay> = { 'c-rows': 'rows', 'c-rows2': 'rows', 'c-rings': 'rings', 'c-spiral': 'spiral', 'l-cover': 'rows', 'l-art': 'rows', 'l-card': 'rows', 'a-card': 'rows', 'a-cover': 'rows', 'a-open': 'rows', 'm-rows': 'rows', 'm-face': 'rows', 'm-black': 'rows', 'm-face2': 'rows', 'h-eye': 'rows', 'h-why': 'rows', 'h-chip': 'rows', 'h-why2': 'rows', 'h-why3': 'rows' }
const LV = W === 'l-cover' || W === 'l-art' || W === 'l-card'
/** v38–v40: карточка меняется сама раз в 10 с, без стрелок; афиши, что не влезают целиком, спрятаны */
const AV = W === 'a-card' || W === 'a-cover' || W === 'a-open'
/** v45–v47: как v44, шапка слева по-разному (eye — маленькая надпись, why — почему главный, chip — без текста, причина в карточке) */
const HV = W === 'h-eye' || W === 'h-why' || W === 'h-chip' || W === 'h-why2' || W === 'h-why3'
const MV = W === 'm-rows' || W === 'm-face' || W === 'm-black' || W === 'm-face2' || HV
const V25 = W === 'cyl' || W === 'days2' || W === 'hex' || W === 'round' || W === 'round2' || W === 'round3' || W in CIRC
/** v29: сама не переключается — только стрелками и кликом */
const NO_AUTO = W === 'round2' || W === 'round3' || (W in CIRC && !AV && !MV)
const PIN = W === 'dial' || W === 'cal' || W === 'ring' || W === 'days' || W === 'dome' || V25
function useMagnet(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => { if (!PIN) return
    let last = scrollY, dir = 0, t = 0
    const on = () => { const y = scrollY; if (y !== last) dir = Math.sign(y - last); last = y; clearTimeout(t)
      t = window.setTimeout(() => { const el = ref.current; if (!el) return; const H = el.offsetHeight + parseFloat(getComputedStyle(el).marginBottom)
        if (scrollY > 1 && scrollY < H - 1) scrollTo({ top: dir > 0 ? H : 0, behavior: 'smooth' }) }, 140) }
    addEventListener('scroll', on, { passive: true }); return () => { removeEventListener('scroll', on); clearTimeout(t) } }, [])
}

/* ——— v22–v23 (дирижёр 08.12: «берём как в v16, но раскладываем по кругу; календарь — по дням, карточками») ——— */
/** Афиша — как в v16 (классы стены v16: b9-p b11-p b13-p) */
const Poster = ({ m, on, onClick, style, tier }: { m: LM; on?: boolean; onClick?: () => void; style?: React.CSSProperties; tier?: boolean }) => { const lv = isLive(m), tn = tierOf(m)
  return <button type="button" className={'b9-p b11-p b13-p bw-post' + (lv ? ' is-live' : '') + (on ? ' is-on' : '') + (m.state === 'done' ? ' is-done' : '')} style={style} onClick={onClick}>
    <span className="b9-pb"><img src={logo(m.a)} alt="" draggable={false} /><img src={logo(m.b)} alt="" draggable={false} /></span>
    {lv && <span className="b11-lv"><i />LIVE</span>}{tier && <span className={'bw-tier is-t' + tn}>Tier {tn}</span>}<TeamLogo team={m.a} size={on ? 40 : 30} /><b className="num">{m.state === 'soon' ? 'vs' : m.series.join(':')}</b><TeamLogo team={m.b} size={on ? 40 : 30} />
  </button> }

/* v22 — круг из афиш v16: в центре — выбранный (самый крутой), вокруг по кругу остальные; сверху по центру — идущие (Live), снизу по центру — Tier 1, по бокам — остальное */
function Ring({ M, sel, pick }: StageP) {
  const rest = M.filter((m) => m.id !== sel.id)
  const live = rest.filter(isLive), t1 = rest.filter((m) => !isLive(m) && tierN(tourOf(m.tour)) === 1), other = rest.filter((m) => !isLive(m) && tierN(tourOf(m.tour)) !== 1)
  // углы от «12 часов» по часовой: идущие — дугой сверху, Tier 1 — дугой снизу, остальные — по бокам
  const arc = (list: LM[], mid: number, span: number) => list.map((m, i) => ({ m, a: mid + (list.length > 1 ? (i / (list.length - 1) - 0.5) * span : 0) }))
  const half = Math.ceil(other.length / 2)
  const sL = Math.min(2.2, live.length * 0.55), sT = Math.min(2.2, t1.length * 0.55)
  const pts = [...arc(live, 0, sL), ...arc(t1, Math.PI, sT),
    ...arc(other.slice(0, half), Math.PI / 2, 0.9), ...arc(other.slice(half), -Math.PI / 2, 0.9)]
  const RX = 340, RY = 92
  return <div className="bw-stage bw-circ b13">
    <span className="bw-origin">
      {live.length > 0 && <small className="bw-ring__cap" style={{ transform: `translate(-50%, ${-RY - 51}px)` }}><i />Live</small>}
      {t1.length > 0 && <small className="bw-ring__cap" style={{ transform: `translate(-50%, ${RY + 39}px)` }}>Tier 1</small>}
      {pts.map(({ m, a }) => <Poster key={m.id} m={m} onClick={() => pick(m)} style={{ transform: `translate(${Math.sin(a) * RX - 75}px, ${-Math.cos(a) * RY - 48}px) scale(.72)` }} />)}
      <Poster key={'c' + sel.id} m={sel} on style={{ transform: 'translate(-75px, -48px)' }} />
    </span>
  </div>
}

/* v23 — календарь по дням: колонка на день (вчера · сегодня · завтра …), в колонке — карточки матчей стопкой с лёгким сдвигом; сегодня — живые матчи лабы, другие дни — из расписания; тянешь вбок — листаешь дни */
const asLM = (x: SchedMatch): LM => ({ id: x.id, tour: x.tour, bo: x.bo, stage: x.stage, a: x.a!, b: x.b!, state: x.state === 'done' ? 'done' : 'soon', series: x.score ?? [0, 0], map: 1, t: 0,
  k: [0, 0], tw: [0, 0], nw: [0, 0], g: [], ev: [], facts: [], odds: [0, 0], start: Date.parse(x.start) })
export const EXTRA: LM[] = allMatches().filter((x) => x.a && x.b && x.state !== 'live').map(asLM)
function Days({ M, sel, pick, now }: StageP & { now: number }) {
  const day = (ms: number) => { const d = new Date(ms); d.setHours(0, 0, 0, 0); return d.getTime() }
  const today = day(now), DAY = 86400000
  const cols = Array.from({ length: 8 }, (_, i) => today + (i - 2) * DAY)
  const of = (t: number) => t === today ? M : EXTRA.filter((m) => day(m.start!) === t)
  const name = (t: number) => t === today ? 'Сегодня' : t === today - DAY ? 'Вчера' : t === today + DAY ? 'Завтра' : new Date(t).toLocaleDateString('ru', { weekday: 'short' })
  const { o, bind, moved } = usePan()
  const ox = Math.min(176, Math.max(-(cols.length * 176 - 760), o.x - 176))
  return <div className="bw-stage bw-days" {...bind}>
    <span className="bw-days__in" style={{ transform: `translateX(${ox}px)` }}>
      {cols.map((t) => { const list = [...of(t)].sort((a, b) => why(b).score - why(a).score)
        return <span key={t} className={'bw-day' + (t === today ? ' is-today' : '')}>
          <span className="bw-day__h"><b>{name(t)}</b><small className="num">{new Date(t).toLocaleDateString('ru', { day: 'numeric', month: 'short' })}</small>{list.length > 0 && <em className="num">{list.length}</em>}</span>
          <span className="bw-day__stack">{list.length ? list.slice(0, 4).map((m, i) => { const on = m.id === sel.id, lv = isLive(m)
            return <button type="button" key={m.id} className={'bw-dc' + (lv ? ' is-live' : '') + (on ? ' is-on' : '') + (m.state === 'done' ? ' is-done' : '')} style={{ transform: `translateX(${i % 2 ? 8 : 0}px)` }} onClick={() => { if (!moved()) pick(m) }}>
              <span className="b9-pb"><img src={logo(m.a)} alt="" /><img src={logo(m.b)} alt="" /></span>
              {lv && <span className="bw-sw__lv" />}<TeamLogo team={m.a} size={22} /><b className="num">{m.state === 'soon' ? hm(m.start!) : m.series.join(':')}</b><TeamLogo team={m.b} size={22} />
            </button> }) : <small className="bw-day__e">Нет матчей</small>}
            {list.length > 4 && <small className="bw-day__more">ещё {list.length - 4}</small>}</span>
        </span> })}
    </span>
  </div>
}

/** Переключалка как в v16: стрелки и полоски с прогрессом */
function Nav16({ T, sel, k, go, pick }: { T: LM[]; sel: LM; k: number; go: (d: number) => void; pick: (m: LM) => void }) {
  const f = T.findIndex((m) => m.id === sel.id)
  return <span className="b14-nav"><button type="button" className="b14-ar" onClick={() => go(-1)} aria-label="Предыдущий"><Icon name="chevron-left" size={18} /></button>
    <span className="b14-seg">{T.map((x, i) => <button type="button" key={x.id} className={'b12-s' + (i === f ? ' is-on' : f >= 0 && i < f ? ' is-done' : '')} onClick={() => pick(x)} aria-label={short(x.a) + ' — ' + short(x.b)}><span className="b12-bar"><i key={k} /></span></button>)}</span>
    <button type="button" className="b14-ar" onClick={() => go(1)} aria-label="Следующий"><Icon name="chevron-right" size={18} /></button></span>
}

/* v24 — купол из афиш v16 (дирижёр 08.12: «круг должен быть плотнее, как стена v16, только ближе к окружности»): та же стена афиш, но натянута на шар —
   в центре крупно, к краю мельче и плотнее, края круга уходят в темноту; тянешь — шар крутится, клик — афиша в центр и в карточку слева */
function Dome({ M, T, sel, pick }: StageP) {
  const C = 8, R = 6, CW = 160, CH = 106, RX = 440, RY = 230
  // соседи — разные матчи (сдвиг по строке и колонке), топ-матчи — на своих местах
  const grid = useRef<LM[]>(Array.from({ length: C * R }, (_, i) => M[((i % C) * 2 + Math.floor(i / C) * 5) % M.length]))
  T.forEach((m, i) => { grid.current[[19, 12, 28, 21, 35][i % 5]] = m })
  const { o, to, bind, moved, cur } = usePan()
  const pos = (ci: number, rj: number) => ({ x: ci * CW + (mod(rj, 2) ? CW / 2 : 0), y: rj * CH })
  useEffect(() => { const c = cur.current; let best: [number, number] | null = null, bd = Infinity
    for (let j = -R; j <= R; j++) for (let i = -C; i <= C; i++) { const rj = Math.round(-c.y / CH) + j, ci = Math.round(-c.x / CW) + i
      if (grid.current[mod(rj, R) * C + mod(ci, C)]?.id !== sel.id) continue; const p = pos(ci, rj), d = Math.hypot(p.x + c.x, p.y + c.y); if (d < bd) { bd = d; best = [ci, rj] } }
    if (best) { const p = pos(best[0], best[1]); to({ x: -p.x, y: -p.y }) } }, [sel.id])
  const cells: ReactElement[] = [], LX = RX * Math.PI / 2 * 0.96, LY = RY * Math.PI / 2 * 0.96
  for (let rj = Math.floor((-LY - o.y) / CH) - 1; rj <= Math.ceil((LY - o.y) / CH) + 1; rj++)
    for (let ci = Math.floor((-LX - o.x) / CW) - 1; ci <= Math.ceil((LX - o.x) / CW) + 1; ci++) {
      const p = pos(ci, rj), u = p.x + o.x, v = p.y + o.y
      if (Math.abs(u) > LX || Math.abs(v) > LY || (u / LX) ** 2 + (v / LY) ** 2 > 1) continue
      // на шар: по каждой оси — sin (позиция сжимается к краю) и cos (афиша мельчает), края круга — в темноту
      const cx = Math.cos(u / RX), cy = Math.cos(v / RY), k = Math.max(0.15, Math.min(cx, cy)), m = grid.current[mod(rj, R) * C + mod(ci, C)], on = m.id === sel.id && Math.hypot(u, v) < 60
      cells.push(<Poster key={ci + ':' + rj} m={m} on={on} onClick={() => { if (!moved()) pick(m) }}
        style={{ transform: `translate(${RX * Math.sin(u / RX) - 75}px, ${RY * Math.sin(v / RY) - 48}px) scale(${(on ? 1.12 : 1) * k})`, opacity: Math.min(1, 0.1 + k * 1.1), zIndex: Math.round(k * 20) }} />)
    }
  return <div className="bw-stage bw-dome b13" {...bind}><span className="bw-origin">{cells}</span></div>
}

/* ——— v25–v26 (дирижёр 08.12 по v23–v24): отступы одинаковые, картинки не утаскиваются, без счётчика переключений — просто стрелки;
   стена конечная, по тирам; календарь — заполнены все дни ——— */
const sameDay = (a: number, b: number) => new Date(a).toDateString() === new Date(b).toDateString()
/** тир матча: у выдуманных — свой (в базе лабы турниров Tier 2 нет), у остальных — по турниру */
const tierOf = (m: LM) => (m as LM & { tier?: number }).tier ?? tierN(tourOf(m.tour))

/* v25 — цилиндр из афиш v16: стена изогнута по-настоящему (CSS 3D) — все промежутки одинаковые, к краям афиши уходят вбок по окружности.
   Конечная: каждый матч дня один раз, ряды по группам — Live, Tier 1, Tier 2, Tier 3 (подпись — первой плашкой ряда). Тянешь — крутится до краёв, клик — в центр */
function Cyl({ M, sel, pick, now }: StageP & { now: number }) {
  const TW = 150, TH = 96, G = 12, RAD = 520, PER = 7
  const pool = [...M, ...EXTRA.filter((m) => sameDay(m.start!, now) && !M.some((x) => x.a === m.a && x.b === m.b))]
  const groups: [string, LM[]][] = [['Live', pool.filter(isLive)], ...[1, 2, 3].map((tn) => ['Tier ' + tn, pool.filter((m) => !isLive(m) && tierN(tourOf(m.tour)) === tn)] as [string, LM[]])]
  // ряды: в каждом до PER афиш, первая плашка ряда группы — подпись
  const rows: { cap?: string; items: LM[] }[] = []
  groups.forEach(([cap, list]) => { const l = [...list].sort((a, b) => why(b).score - why(a).score); for (let i = 0; i < l.length; i += PER) rows.push({ cap: i ? undefined : cap, items: l.slice(i, i + PER) }) })
  const DA = (TW + G) / RAD, place = new Map<string, { a: number; y: number }>()
  rows.forEach((r, ri) => { const n = r.items.length + (r.cap ? 0 : 0); r.items.forEach((m, i) => place.set(m.id, { a: (i - (n - 1) / 2) * DA, y: (ri - (rows.length - 1) / 2) * (TH + G) })) })
  const maxA = Math.max(...rows.map((r) => (r.items.length - 1) / 2 * DA)), maxY = (rows.length - 1) / 2 * (TH + G)
  const { o, to, bind, moved } = usePan()
  // поворот и сдвиг — из протяжки, в пределах стены (не бесконечная)
  const rot = Math.max(-maxA, Math.min(maxA, -o.x / RAD)), dy = Math.max(-maxY, Math.min(maxY, o.y))
  useEffect(() => { const p = place.get(sel.id); if (p) to({ x: p.a * RAD, y: -p.y }) }, [sel.id])
  return <div className="bw-stage bw-cyl" {...bind}>
    <span className="bw-cyl__scene">
      <span className="bw-cyl__wall" style={{ transform: `translateZ(${-RAD}px) translateY(${dy}px) rotateY(${rot}rad)` }}>
        {rows.map((r, ri) => <span key={ri}>
          {r.cap && <span className="bw-cyl__cap" style={{ transform: `translate(-50%, -50%) rotateY(${-((r.items.length + 1) / 2) * DA - 0.04}rad) translateZ(${RAD}px) translateY(${(ri - (rows.length - 1) / 2) * (TH + G)}px)` }}>{r.cap === 'Live' && <i />}{r.cap}</span>}
          {r.items.map((m) => { const p = place.get(m.id)!, on = m.id === sel.id
            return <Poster key={m.id} m={m} on={on} onClick={() => { if (!moved()) pick(m) }} style={{ transform: `translate(-50%, -50%) rotateY(${p.a}rad) translateZ(${RAD}px) translateY(${p.y}px)` }} /> })}
        </span>)}
      </span>
    </span>
  </div>
}

/* v26 — календарь по дням, заполненный: где в расписании пусто — выдуманные матчи из тех же команд и турниров (‼️ пример) */
const FILL: LM[] = (() => { let seed = 21; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const teams = [...new Set([...EXTRA, ...[]].flatMap((m) => [m.a, m.b]))], tours = [...new Set([...EXTRA.map((m) => m.tour), ...allTours().filter((t) => t.tier !== 'S').map((t) => t.id)])]
  const out: LM[] = [], base = new Date(); base.setHours(0, 0, 0, 0)
  return Object.assign(out, { teams, tours, r }) })()
const PATTERN = [3, 0, 1, 5, 2, 0, 4, 1, 6]
const DAY_CACHE = new Map<number, LM[]>()
function fillDay(t: number, now: number, have: LM[]): LM[] {
  if (have.length) return have
  const hit = DAY_CACHE.get(t); if (hit) return hit
  const res = fillDay0(t, now, have); DAY_CACHE.set(t, res); return res
}
function fillDay0(t: number, now: number, have: LM[]): LM[] {
  const f = FILL as unknown as { teams: string[]; tours: string[]; r: () => number }, n = PATTERN[Math.round(t / 86400000) % PATTERN.length], out = [...have]
  for (let i = 0; i < n; i++) { const a = f.teams[Math.floor(f.r() * f.teams.length)]; let b = f.teams[Math.floor(f.r() * f.teams.length)]; if (b === a) b = f.teams[(f.teams.indexOf(a) + 1) % f.teams.length]
    const start = t + (12 + i * 2) * 3600000 + Math.floor(f.r() * 4) * 900000, done = start < now, bo = f.r() < 0.2 ? 5 : 3, w = Math.ceil(bo / 2)
    out.push({ id: 'fill-' + t + '-' + i, tour: f.tours[Math.floor(f.r() * f.tours.length)], bo, stage: 'Плей-офф', a, b, state: done ? 'done' : 'soon', series: done ? (f.r() < 0.5 ? [w, Math.floor(f.r() * w)] : [Math.floor(f.r() * w), w]) : [0, 0],
      map: 1, t: 0, k: [0, 0], tw: [0, 0], nw: [0, 0], g: [], ev: [], facts: [], odds: [0, 0], start, ...(tierN(tourOf(f.tours[0])) === 1 && i % 3 === 0 ? {} : { tier: f.r() < 0.55 ? 2 : 3 }) } as LM) }
  return out
}
const FILLED = new Map<string, LM>()
function Days2({ M, sel, pick, now }: StageP & { now: number }) {
  const day = (ms: number) => { const d = new Date(ms); d.setHours(0, 0, 0, 0); return d.getTime() }
  const today = day(now), DAY = 86400000
  const cols = Array.from({ length: 9 }, (_, i) => today + (i - 2) * DAY)
  const lists = useRef(new Map<number, LM[]>())
  const of = (t: number) => { if (t === today) return M; if (!lists.current.has(t)) { const l = fillDay(t, now, EXTRA.filter((m) => day(m.start!) === t)); l.forEach((m) => FILLED.set(m.id, m)); lists.current.set(t, l) } return lists.current.get(t)! }
  const name = (t: number) => t === today ? 'Сегодня' : t === today - DAY ? 'Вчера' : t === today + DAY ? 'Завтра' : new Date(t).toLocaleDateString('ru', { weekday: 'short' })
  const MIN_X = -(cols.length * 176 - 860)
  const { o, bind, moved } = usePan(undefined, (p) => ({ x: Math.min(176 * 1.5, Math.max(MIN_X + 176 * 1.5, p.x)), y: 0 }))
  const ox = o.x - 176 * 1.5
  return <div className="bw-stage bw-days bw-days--free" {...bind}>
    <span className="bw-days__in" style={{ transform: `translateX(${ox}px)` }}>
      {cols.map((t) => { const list = [...of(t)].sort((a, b) => t === today ? why(b).score - why(a).score : a.start! - b.start!)
        return <span key={t} className={'bw-day' + (t === today ? ' is-today' : '')}>
          <span className="bw-day__h"><b>{name(t)}</b><small className="num">{new Date(t).toLocaleDateString('ru', { day: 'numeric', month: 'short' })}</small>{list.length > 0 && <em className="num">{list.length}</em>}</span>
          <span className="bw-day__stack">{list.slice(0, 4).map((m, i) => { const on = m.id === sel.id, lv = isLive(m)
            return <button type="button" key={m.id} className={'bw-dc' + (lv ? ' is-live' : '') + (on ? ' is-on' : '') + (m.state === 'done' ? ' is-done' : '')} style={{ transform: `translateX(${i % 2 ? 8 : 0}px)` }} onClick={() => { if (!moved()) pick(m) }}>
              <span className="b9-pb"><img src={logo(m.a)} alt="" draggable={false} /><img src={logo(m.b)} alt="" draggable={false} /></span>
              {lv && <span className="bw-sw__lv" />}<TeamLogo team={m.a} size={22} /><b className="num">{m.state === 'soon' ? hm(m.start!) : m.series.join(':')}</b><TeamLogo team={m.b} size={22} />
            </button> })}
            {!list.length && <small className="bw-day__e">Нет матчей</small>}
            {list.length > 4 && <small className="bw-day__more">ещё {list.length - 4}</small>}</span>
        </span> })}
    </span>
  </div>
}

/** Просто стрелки, без счётчика */
const Arrows = ({ go }: { go: (d: number) => void }) => <span className="bw-nav">
  <button type="button" className="b14-ar" onClick={() => go(-1)} aria-label="Предыдущий"><Icon name="chevron-left" size={18} /></button>
  <button type="button" className="b14-ar" onClick={() => go(1)} aria-label="Следующий"><Icon name="chevron-right" size={18} /></button></span>

/* v27 — стена v16 как есть (наклон, афиши, выделение), но разложена сотами по кругу: в центре — самые важные матчи, к краям — менее важные.
   Каждый матч дня один раз; тянешь — стена ездит до краёв, клик — афиша выбрана и едет в центр */
function Hex({ M, sel, pick, now }: StageP & { now: number }) {
  const TW = 150, TH = 96, G = 14
  const pool = [...M, ...EXTRA.filter((m) => sameDay(m.start!, now) && !M.some((x) => x.a === m.a && x.b === m.b))]
  const imp = (m: LM) => why(m).score * 10 + (4 - tierN(tourOf(m.tour))) * 6
  const list = [...pool].sort((a, b) => imp(b) - imp(a))
  // места сотами: кольцо за кольцом от центра (кирпичная кладка — ряды со сдвигом на полплитки)
  const slots = useRef<{ x: number; y: number }[]>([])
  if (!slots.current.length) { const all: { x: number; y: number; d: number; a: number }[] = []
    for (let r = -4; r <= 4; r++) for (let q = -6; q <= 6; q++) { const x = (q + (r & 1 ? 0.5 : 0)) * (TW + G), y = r * (TH + G), d = Math.hypot(x / (TW + G), y / (TH + G) * 1.15)
      all.push({ x, y, d, a: Math.atan2(y, x) }) }
    slots.current = all.sort((a, b) => a.d - b.d || a.a - b.a) }
  const place = new Map(list.map((m, i) => [m.id, slots.current[i]]))
  const used = list.map((m) => place.get(m.id)!), maxX = Math.max(...used.map((p) => Math.abs(p.x))), maxY = Math.max(...used.map((p) => Math.abs(p.y)))
  const { o, to, bind, moved } = usePan()
  useEffect(() => { const p = place.get(sel.id); if (p) to({ x: -p.x, y: -p.y }) }, [sel.id])
  const x = Math.max(-maxX, Math.min(maxX, o.x)), y = Math.max(-maxY, Math.min(maxY, o.y))
  return <div className="b13-stage bw-hexst" {...bind}>
    <span className="bw-hexwall" style={{ transform: `rotateY(-14deg) translate(${x}px, ${y}px)` }}>
      {list.map((m) => { const p = place.get(m.id)!
        return <Poster key={m.id} m={m} on={m.id === sel.id} onClick={() => { if (!moved()) pick(m) }} style={{ left: p.x - TW / 2, top: p.y - TH / 2 }} /> })}
    </span>
  </div>
}

/* v28 — стена v16 кругом 1 · 2 · 3 · 4 · 5 · 4 · 3 · 2 · 1 (дирижёр 08.12: «4, 3, 3 — не круг; круг — 1, 2, 3, 4, 5, 4, 3, 2, 1»): 25 афиш колонками,
   чтобы весь круг влез в баннер; в центре — самые важные, к краям — менее; сегодняшних меньше 25 — добираем ближайшими днями. Наклон и афиши — как v16 */
const COUNTS = [1, 2, 3, 4, 5, 4, 3, 2, 1]
/** v29 (big) — афиши крупнее (стену можно подвигать, чтобы увидеть края), сама не переключается */
function Round({ M, sel, pick, now, big, lens }: StageP & { now: number; big?: boolean; lens?: boolean }) {
  const TW = 150, TH = 96, G = 14, SC = big ? 0.8 : 0.5
  const today = [...M, ...EXTRA.filter((m) => sameDay(m.start!, now) && !M.some((x) => x.a === m.a && x.b === m.b))]
  const day0 = new Date(now); day0.setHours(0, 0, 0, 0)
  const ahead: LM[] = []; for (let d = 1; today.length + ahead.length < 25 && d < 8; d++) { const t = day0.getTime() + d * 86400000; fillDay(t, now, EXTRA.filter((m) => sameDay(m.start!, t))).forEach((m) => { FILLED.set(m.id, m); ahead.push(m) }) }
  const imp = (m: LM) => why(m).score * 10 + (4 - tierN(tourOf(m.tour))) * 6
  const listRef = useRef<string[] | null>(null)
  if (!listRef.current) listRef.current = [...[...today].sort((a, b) => imp(b) - imp(a)), ...ahead].slice(0, 25).map((m) => m.id)
  const byId = new Map([...today, ...ahead].map((m) => [m.id, m])), list = listRef.current.map((id) => byId.get(id)!).filter(Boolean)
  // места: колонки 1-2-3-4-5-4-3-2-1, в колонке — по центру; порядок — от центра наружу
  const slots = useRef<{ x: number; y: number }[]>([])
  if (!slots.current.length) { const all: { x: number; y: number; d: number }[] = []
    COUNTS.forEach((n, c) => { for (let j = 0; j < n; j++) { const x = (c - 4) * (TW + G) * 0.92, y = (j - (n - 1) / 2) * (TH + G); all.push({ x, y, d: Math.hypot(x / (TW + G), y / (TH + G)) }) } })
    slots.current = all.sort((a, b) => a.d - b.d) }
  const place = new Map(list.map((m, i) => [m.id, slots.current[i]]))
  const lim = big ? 260 : 160, limY = big ? 110 : lim / 3, { o, bind, moved } = usePan(undefined, (p) => ({ x: Math.max(-lim, Math.min(lim, p.x)), y: Math.max(-limY, Math.min(limY, p.y)) }))
  const { x, y } = o
  // v30 — лупа (как у сот): у курсора афиши крупнее, соседи раздвигаются — промежутки сохраняются, друг на друга не наезжают
  const stRef = useRef<HTMLDivElement>(null), [mp, setMp] = useState<{ x: number; y: number } | null>(null)
  const A = 0.55, SG = 170, erf = (z: number) => { const t = 1 / (1 + 0.3275911 * Math.abs(z)), y2 = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z); return z < 0 ? -y2 : y2 }
  const lensAt = (p: { x: number; y: number }) => { if (!lens || !mp) return { x: p.x, y: p.y, k: 1 }
    const dx = p.x - mp.x, dy = p.y - mp.y, d = Math.hypot(dx, dy) || 0.001, k = 1 + A * Math.exp(-(d * d) / (2 * SG * SG))
    // сдвиг по лучу от курсора — интеграл масштаба: чем крупнее рядом, тем дальше отодвинуты
    const d2 = d + A * SG * Math.sqrt(Math.PI / 2) * erf(d / (SG * Math.SQRT2)); return { x: mp.x + (dx / d) * d2, y: mp.y + (dy / d) * d2, k } }
  const onMove = (e: React.PointerEvent) => { if (!lens) return; const r = stRef.current!.getBoundingClientRect(); setMp({ x: (e.clientX - r.left - r.width / 2 - x) / SC, y: (e.clientY - r.top - r.height / 2 - y) / SC }) }
  return <div ref={stRef} className={'b13-stage bw-hexst' + (lens ? ' bw-lens' : '')} {...bind} onPointerMove={(e) => { bind.onPointerMove(e); onMove(e) }} onPointerLeave={() => { bind.onPointerLeave(); setMp(null) }}>
    <span className="bw-hexwall" style={{ transform: `rotateY(-14deg) translate(${x}px, ${y}px) scale(${SC})` }}>
      {list.map((m) => { const p = lensAt(place.get(m.id)!)
        return <Poster key={m.id} m={m} on={m.id === sel.id} onClick={() => { if (!moved()) pick(m) }} style={{ left: 0, top: 0, transform: `translate(${p.x - TW / 2}px, ${p.y - TH / 2}px) scale(${p.k})`, zIndex: Math.round(p.k * 10) }} /> })}
    </span>
  </div>
}

/* ——— v31–v33 (дирижёр 08.12 по v30): лупы при наведении нет — нажал: афиша едет в центр и крупнеет, соседи раздвигаются (не наезжают);
   форма — круг, не ромб; тег тира на афише: Tier 1 — в центре, Tier 2 / 3 — к краям; сама не переключается. Три раскладки круга ——— */
type Lay = 'rows' | 'rings' | 'spiral'
function circleSlots(lay: Lay, n: number): { x: number; y: number }[] {
  const U = 164, V = 110, out: { x: number; y: number; d: number; a: number }[] = []
  if (lay === 'rows') [4, 5, 6, 7, 6, 5, 4].forEach((c, r) => { for (let j = 0; j < c; j++) out.push({ x: (j - (c - 1) / 2) * U, y: (r - 3) * V, d: 0, a: 0 }) })
  if (lay === 'rings') { out.push({ x: 0, y: 0, d: 0, a: 0 }); for (let k = 1; out.length < n; k++) { const c = Math.round((2 * Math.PI * k) / 1.42); for (let i = 0; i < c; i++) { const a = (i / c) * Math.PI * 2 - Math.PI / 2; out.push({ x: Math.cos(a) * k * U * 0.98, y: Math.sin(a) * k * V, d: 0, a: 0 }) } } }
  if (lay === 'spiral') for (let i = 0; i < n; i++) { const r = 0.82 * Math.sqrt(i), a = i * 2.39996; out.push({ x: Math.cos(a) * r * U, y: Math.sin(a) * r * V, d: 0, a: 0 }) }
  out.forEach((p) => { p.d = Math.hypot(p.x / U, p.y / V); p.a = Math.atan2(p.y, p.x) })
  return out.sort((a, b) => a.d - b.d || a.a - b.a).slice(0, n)
}
function Circ({ M, sel, pick, now, lay, big, fit, soft, wide }: StageP & { now: number; lay: Lay; big?: boolean; fit?: boolean; soft?: boolean; wide?: boolean }) {
  const TW = 150, TH = 96, SC = 0.62, N = lay === 'rows' ? 37 : 37
  // матчи: сегодня + ближайшие дни; порядок — тир (1 → 3), внутри — важность; места — от центра
  const listRef = useRef<LM[] | null>(null)
  if (!listRef.current) { const today = [...M, ...EXTRA.filter((m) => sameDay(m.start!, now) && !M.some((x) => x.a === m.a && x.b === m.b))]
    const d0 = new Date(now); d0.setHours(0, 0, 0, 0); const ahead: LM[] = []
    for (let d = 1; today.length + ahead.length < N && d < 12; d++) { const t = d0.getTime() + d * 86400000; fillDay(t, now, EXTRA.filter((m) => sameDay(m.start!, t))).forEach((m) => { FILLED.set(m.id, m); ahead.push(m) }) }
    const imp = (m: LM) => why(m).score * 10 - (m.state === 'soon' && m.start! - now > 86400000 ? 30 : 0)
    listRef.current = [...today, ...ahead].sort((a, b) => tierOf(a) - tierOf(b) || imp(b) - imp(a)).slice(0, N) }
  const list = listRef.current.map((m) => M.find((x) => x.id === m.id) ?? m)
  const slots = useRef(circleSlots(lay, list.length)).current
  const place = new Map(list.map((m, i) => [m.id, slots[i]]))
  // лупа — вокруг выбранного: он крупнее, соседи отодвинуты по лучу (интеграл масштаба), чтобы промежутки сохранились
  // v34 — лупа крупнее (дирижёр 08.12: «чуть больше лупу»)
  const c = place.get(sel.id) ?? { x: 0, y: 0 }, A = big ? 0.9 : 0.5, SG = big ? 170 : 150
  const erf = (z: number) => { const t = 1 / (1 + 0.3275911 * Math.abs(z)), y2 = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z); return z < 0 ? -y2 : y2 }
  const lensAt = (p: { x: number; y: number }) => { const dx = p.x - c.x, dy = (p.y - c.y) * 1.45, d = Math.hypot(dx, dy); if (d < 1) return { x: p.x, y: p.y, k: 1 + A }
    const k = 1 + A * Math.exp(-(d * d) / (2 * SG * SG)), d2 = d + A * SG * Math.sqrt(Math.PI / 2) * erf(d / (SG * Math.SQRT2))
    return { x: c.x + (dx / d) * d2, y: c.y + (dy / d) * d2 / 1.45, k } }
  const lim = 360, { o, to, bind, moved } = usePan(undefined, (p) => ({ x: Math.max(-lim, Math.min(lim, p.x)), y: Math.max(-lim / 2, Math.min(lim / 2, p.y)) }))
  // нажал — выбранный в центр
  useEffect(() => { to({ x: -c.x * SC, y: -c.y * SC }) }, [sel.id])
  // fit — афиши, которые не влезают в баннер целиком (сверху, снизу, справа), прячем: обрезанных нет
  const stRef = useRef<HTMLDivElement>(null)
  useEffect(() => { if (!fit) return; const h = setTimeout(() => { const st = stRef.current; if (!st) return; const R = st.getBoundingClientRect()
    st.querySelectorAll<HTMLElement>('.bw-post').forEach((e) => { const r = e.getBoundingClientRect(); e.classList.toggle('is-out', r.top < R.top + 4 || r.bottom > R.bottom - 4 || r.right > R.right - 4) }) }, 700)
    return () => clearTimeout(h) }, [sel.id, o.x, o.y, fit])
  return <div ref={stRef} className={'b13-stage bw-hexst bw-circ2' + (fit ? ' is-fit' : '') + (soft ? ' is-soft' : '') + (wide ? ' is-wide' : '')} {...bind}>
    <span className="bw-hexwall" style={{ transform: `rotateY(-14deg) translate(${o.x}px, ${o.y}px) scale(${SC})` }}>
      {list.map((m) => { const p = lensAt(place.get(m.id)!)
        return <Poster key={m.id} m={m} tier on={m.id === sel.id} onClick={() => { if (!moved()) pick(m) }}
          style={{ left: 0, top: 0, transform: `translate(${p.x - TW / 2}px, ${p.y - TH / 2}px) scale(${p.k})`, zIndex: Math.round(p.k * 10) }} /> })}
    </span>
  </div>
}

/* ——— v35–v37 (дирижёр 08.12 по v34: «теперь левая часть: „сегодня 136 матчей“, „скоро“, „через 194 минуты“, подсказки — убрать; как у нас уже где-то есть; 3 версии»).
   Справа — круг v34. Слева — форматы, которые уже есть в коде ——— */
/** Когда: идёт — карта и время карты; скоро — «Сегодня / Завтра / 1 сент., 18:00»; завершён — «Завершён» */
const whenOf = (m: LM, now: number) => { if (isLive(m)) return m.state === 'draft' ? 'Драфт · Map ' + m.map : 'Map ' + m.map + ' · ' + clock(m.t)
  if (m.state === 'done') return 'Завершён'
  const d = new Date(m.start!), t0 = new Date(now); t0.setHours(0, 0, 0, 0); const k = Math.floor((d.getTime() - t0.getTime()) / 86400000)
  return (k === 0 ? 'Сегодня' : k === 1 ? 'Завтра' : d.toLocaleDateString('ru', { day: 'numeric', month: 'long' })) + ', ' + hm(m.start!) }
const full = (id: string) => (DB() as any).team(id)?.name ?? id

/* v35 — как обложка «Топ-матчей» продукта (TopSlider / MatchCover): ярлыки турнир · Bo · стадия, команды по краям счёта, время — перекидными часами, «● Идёт» / «Напомнить» */
function LeftCover({ m, now }: { m: LM; now: number }) {
  const lv = isLive(m), T = tourOf(m.tour), time = m.state === 'soon' ? hm(m.start!) : ''
  const side = (id: string, b: boolean) => <span className={'top-slider-side' + (b ? ' is-b' : '')}><TeamLogo team={id} size={40} alt="" /><b>{short(id)}</b></span>
  return <span className="top-slider-cv bw-lc" key={m.id}>
    <span className="top-slider-chips bw-lc__chips"><span className="top-slider-chip">{T.short || T.name}</span><span className="top-slider-chip">Bo{m.bo}</span><span className="top-slider-chip top-slider-chip--stg">{m.stage}</span></span>
    <span className="top-slider-row">{side(m.a, false)}
      <span className="top-slider-k">{m.state === 'soon' ? <span className="top-slider-flip num">{time.split('').map((c, i) => c === ':' ? <i key={i}>:</i> : <span key={i}>{c}</span>)}</span> : <strong className="num">{m.series[0]} : {m.series[1]}</strong>}</span>
      {side(m.b, true)}</span>
    <span className="bw-lc__ft">{lv ? <span className="top-slider-button is-live bw-lc__btn"><i />{whenOf(m, now)}</span> : <span className="top-slider-button bw-lc__btn"><Icon name="clock" size={15} />{m.state === 'soon' ? whenOf(m, now) + ' · Напомнить' : 'Завершён'}</span>}</span>
  </span>
}

/* v36 — как ключ-арт v15: строка «● LIVE · Map 3 · 31:30 · турнир», крупный заголовок «Решающая карта. PARIVISION — Team Spirit», факт, кнопки «Смотреть матч» / «Открыть матч» */
function LeftArt({ m, now }: { m: LM; now: number }) {
  const w = why(m), soon = m.state === 'soon'
  return <span className="b6-l bw-la" key={m.id}>
    <span className="b6-eye">{isLive(m) ? <LivePill m={m} /> : <span className="b12-soon"><Icon name="clock" size={14} />{whenOf(m, now)}</span>}<span>{tourOf(m.tour).name} · {m.stage}</span></span>
    <span className="b6-h">{w.tag}.<br />{full(m.a)} {soon ? '—' : <span className="num bw-la__sc">{m.series[0]}:{m.series[1]}</span>} {full(m.b)}</span>
    {w.sub && <span className="b6-sub">{w.sub}</span>}
    <span className="b6-act">{soon ? <button type="button" className="b6-btn is-main"><Icon name="bell" size={16} />Напомнить</button> : <button type="button" className="b6-btn is-main"><Icon name="play" size={16} />Смотреть матч</button>}<button type="button" className="b6-btn">Открыть матч</button></span>
  </span>
}

/* v37 — как карточка матча: шапка — турнир · Bo · стадия; команды и счёт; состояние строкой (идёт — с графиком перевеса), факт */
function LeftCard({ m, now, flat }: { m: LM; now: number; flat?: boolean }) {
  const T = tourOf(m.tour), fact = m.facts[1] ?? m.facts[0]
  return <span className="b9-card b11-card bw-lk" key={m.id}>
    <span className="bw-lk__h">{T.name}<i>·</i>Bo{m.bo}<i>·</i>{m.stage}</span>
    <span className="b11-vs"><span className="b10-t"><TeamLogo team={m.a} size={36} /><b>{short(m.a)}</b></span>{m.state === 'soon' ? <b className="bw-lk__vs">vs</b> : <b className="num">{m.series[0]}<i>:</i>{m.series[1]}</b>}<span className="b10-t is-b"><b>{short(m.b)}</b><TeamLogo team={m.b} size={36} /></span></span>
    <span className={'bw-lk__st' + (isLive(m) ? ' is-live' : '')}>{isLive(m) && <i />}{isLive(m) ? 'Идёт · ' : ''}{whenOf(m, now)}</span>
    {m.state === 'live' && !flat && <span className="b14-g"><MiniMG m={m} h={36} noVal clean /></span>}
    {fact && <span className="b14-fact"><Icon name="bolt" size={12} />{fact}</span>}
  </span>
}
const LEFT: Record<string, typeof LeftCard> = { 'l-cover': LeftCover, 'l-art': LeftArt, 'l-card': LeftCard }

/* ——— v38–v40 (дирижёр 08.12 по v35–v37: «график не нужен, просто карточка матча; стрелок не надо — карточка ~10 с, потом следующая;
   обрезки афиш не надо; заголовок нейтральный, чем-то как v15, но без перебора; 3 версии»). Справа — круг v34, афиши, которые не влезают целиком, спрятаны ——— */
/** v40 — без рамки: строка состояния, команды со счётом, турнир · стадия, кнопка «Открыть матч» */
function LeftOpen({ m, now }: { m: LM; now: number }) {
  return <span className="bw-lo" key={m.id}>
    <span className={'bw-lk__st' + (isLive(m) ? ' is-live' : '')}>{isLive(m) && <i />}{isLive(m) ? 'Идёт · ' : ''}{whenOf(m, now)}</span>
    <span className="bw-lo__vs"><TeamLogo team={m.a} size={32} /><b>{short(m.a)}</b>{m.state === 'soon' ? <em>vs</em> : <em className="num">{m.series[0]}:{m.series[1]}</em>}<b>{short(m.b)}</b><TeamLogo team={m.b} size={32} /></span>
    <span className="bw-lo__t">{tourOf(m.tour).name} · Bo{m.bo} · {m.stage}</span>
    <span className="b6-act"><button type="button" className="b6-btn">Открыть матч</button></span>
  </span>
}
const AUTO_L: Record<string, (p: { m: LM; now: number }) => JSX.Element> = {
  'a-card': ({ m, now }) => <LeftCard m={m} now={now} flat />, 'a-cover': LeftCover, 'a-open': LeftOpen }

/* ——— v41–v43 (дирижёр 08.12 по v38–v40: «афиши пропадают — баг; нужна карточка матча с переходом на страницу матча — мобильная, за основу — карточка Claude-A (home-live v86),
   глянуть SofaScore; заголовок, под ним текст, под ним по центру красивая карточка, под ней по центру переключение, которое заполняется»).
   Слева по центру: «Главные матчи», строка текста, карточка (вся — ссылка на матч), под ней полоски, текущая заполняется за 10 с. Справа круг v34, края — мягко гаснут ——— */
const mcHead = (m: LM) => { const T = tourOf(m.tour); return <span className="bw-mc__h"><span className="bw-mc__tour">{T.logo && <img src={img(T.logo)} alt="" draggable={false} />}<b>{T.short || T.name}</b><i>Bo{m.bo}</i><i>{m.stage}</i></span></span> }
const mcState = (m: LM, now: number) => <span className={'bw-mc__st' + (isLive(m) ? ' is-live' : '')}>{isLive(m) && <i />}{isLive(m) ? 'Live · ' : ''}{whenOf(m, now)}</span>
const mcGo = <span className="bw-mc__go">Открыть матч<Icon name="chevron-right" size={14} /></span>
const sc = (m: LM, j: 0 | 1) => m.state === 'soon' ? '–' : m.series[j]
const win = (m: LM, j: 0 | 1) => m.state === 'done' && m.series[j] > m.series[1 - j]
/** v41 — строками, как список SofaScore: шапка турнира, две строки «лого · команда · счёт по картам», низ — состояние и «Открыть матч» */
function CardRows({ m, now }: { m: LM; now: number }) {
  const row = (id: string, j: 0 | 1) => <span className={'bw-mc__row' + (win(m, j) ? ' is-win' : '')}><TeamLogo team={id} size={28} /><b>{full(id)}</b><em className="num">{sc(m, j)}</em></span>
  return <a className="bw-mc bw-mc--rows" href="#match" key={m.id} onClick={(e) => e.preventDefault()}>{mcHead(m)}{row(m.a, 0)}{row(m.b, 1)}<span className="bw-mc__ft">{mcState(m, now)}{mcGo}</span></a>
}
/** v42 — лицом к лицу, как шапка матча в мобильном: команды по краям, счёт / время в центре, состояние под счётом */
function CardFace({ m, now, day, chip }: { m: LM; now: number; day?: boolean; chip?: boolean }) {
  const side = (id: string) => <span className="bw-mc__side"><TeamLogo team={id} size={44} /><b>{short(id)}</b></span>
  return <a className="bw-mc bw-mc--face" href="#match" key={m.id} onClick={(e) => e.preventDefault()}>{chip ? <span className="bw-mc__top is-chip"><span className="bw-mc__why">{why(m).tag}</span>{mcHead(m)}</span> : mcHead(m)}
    <span className="bw-mc__face">{side(m.a)}<span className="bw-mc__mid"><b className="num">{m.state === 'soon' ? hm(m.start!) : `${m.series[0]} : ${m.series[1]}`}</b>{day && m.state === 'soon' ? <span className="bw-mc__st">{whenOf(m, now).replace(/, \d\d:\d\d$/, '')}</span> : mcState(m, now)}</span>{side(m.b)}</span>
    <span className="bw-mc__ft is-c">{mcGo}</span></a>
}
/** v43 — как карточка Claude-A (v86), ужатая под телефон: чёрная, шапка с меткой состояния справа, строки команд со счётом, факт строкой */
function CardBlack({ m, now }: { m: LM; now: number }) {
  const fact = m.facts[1] ?? m.facts[0]
  const row = (id: string, j: 0 | 1) => <span className={'bw-mc__row' + (win(m, j) ? ' is-win' : '')}><TeamLogo team={id} size={24} /><b>{full(id)}</b><em className="num">{sc(m, j)}</em></span>
  return <a className="bw-mc bw-mc--black" href="#match" key={m.id} onClick={(e) => e.preventDefault()}>
    <span className="bw-mc__top">{mcHead(m)}{mcState(m, now)}</span>{row(m.a, 0)}{row(m.b, 1)}
    <span className="bw-mc__ft">{fact ? <span className="bw-mc__fact"><Icon name="bolt" size={12} />{fact}</span> : <span />}{mcGo}</span></a>
}
/** v44 — как v42; до начала под временем только день (время не повторяется) */
const MC: Record<string, (p: { m: LM; now: number }) => JSX.Element> = { 'm-rows': CardRows, 'm-face': CardFace, 'm-black': CardBlack, 'm-face2': (p) => <CardFace {...p} day />, 'h-eye': (p) => <CardFace {...p} day />, 'h-why': (p) => <CardFace {...p} day />, 'h-chip': (p) => <CardFace {...p} day chip />, 'h-why2': (p) => <CardFace {...p} day />, 'h-why3': (p) => <CardFace {...p} day /> }

/** v48 — подзаголовок есть всегда: своё пояснение матча, а нет его (Tier 3, обычная игра) — нейтральная строка по состоянию и турниру */
const subOf = (m: LM, now: number) => { const w = why(m)
  if (w.sub) { const x = w.sub.replace(w.tag + ': ', ''); return x[0].toUpperCase() + x.slice(1) }
  const T = tourOf(m.tour), st = m.stage ? m.stage[0].toLowerCase() + m.stage.slice(1) : ''
  if (isLive(m)) return `${T.name}, ${st} — идёт карта ${m.map}, в серии ${m.series[0]}:${m.series[1]}`
  if (m.state === 'done') return `${T.name}, ${st} — серия закончилась ${m.series[0]}:${m.series[1]}`
  return `${T.name}, ${st} — начало ${whenOf(m, now).replace(/^(\S)/, (c) => c.toLowerCase())}, Bo${m.bo}` }

export function WallBanner({ M, now }: { M: LM[]; now: number }) {
  const [, tick] = useState(0)
  useEffect(() => { const h = setInterval(() => tick((x) => x + 1), 1000); return () => clearInterval(h) }, [])
  const hidden = useHidden() && !PIN
  const pinRef = useRef<HTMLDivElement>(null)
  useMagnet(pinRef)
  const T = topOf(M, 5), n = T.length
  const [selId, setSel] = useState<string | null>(null), [k, setK] = useState(0), [hold, setHold] = useState(false)
  const sel = M.find((m) => m.id === selId) ?? EXTRA.find((m) => m.id === selId) ?? FILLED.get(selId ?? '') ?? T[0]
  const ti = T.findIndex((m) => m.id === sel?.id)
  // сама: каждые 6 с — следующий топ-матч; пока мышь над баннером — стоит
  useEffect(() => { if (hold || !n || NO_AUTO) return; const h = setTimeout(() => { setSel(T[(Math.max(0, ti) + 1) % n].id); setK((x) => x + 1) }, AV || W in MC ? 10000 : AUTO); return () => clearTimeout(h) }, [k, hold, ti, n])
  if (!sel) return null
  const pick = (m: LM) => { setSel(m.id); setK((x) => x + 1) }
  const go = (d: number) => pick(T[mod((ti < 0 ? 0 : ti) + d, n)])
  const la = logo(sel.a), lb = logo(sel.b), stage: StageP = { M, T, sel, pick }
  return <div ref={pinRef} className={'bw' + (hidden ? ' is-hidden' : '') + (PIN ? ' is-pin' : '')}>
    <div className="bw-in">
      <div className={'bx b9 b11 b13 b14 b16 bw-box bw-' + W} onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
        <span className="b14-tint" key={'t' + sel.id}>{la && <img className="a" src={la} alt="" />}{lb && <img className="b" src={lb} alt="" />}</span>
        {W in CIRC ? <Circ {...stage} now={now} lay={CIRC[W]} big={W === 'c-rows2' || LV || AV || W in MC} fit={AV} soft={W in MC} wide={W === 'm-face2' || HV} /> : W === 'round3' ? <Round {...stage} now={now} big lens /> : W === 'round2' ? <Round {...stage} now={now} big /> : W === 'round' ? <Round {...stage} now={now} /> : W === 'hex' ? <Hex {...stage} now={now} /> : W === 'cyl' ? <Cyl {...stage} now={now} /> : W === 'days2' ? <Days2 {...stage} now={now} /> : W === 'dome' ? <Dome {...stage} /> : W === 'ring' ? <Ring {...stage} /> : W === 'days' ? <Days {...stage} now={now} /> : W === 'cal' ? <Cal {...stage} now={now} /> : W === 'dial' ? <Dial {...stage} now={now} /> : W === 'orbit' ? <Orbit {...stage} /> : W === 'combs' ? <Combs {...stage} /> : <Field {...stage} />}
        <span className="b9-veil b11-veil bw-veil" />
        {W in MC ? <span className={'b9-l bw-l bw-mcl' + (HV ? ' is-left bw-mcl--' + W : '') + (W === 'h-why3' ? ' is-one' : '')}>{W === 'h-eye' ? <span className="bw-mcl__eye">Главные матчи</span>
          : W === 'h-why2' || W === 'h-why3' ? <><span className="bw-mcl__why" key={'w' + sel.id}>{why(sel).tag}</span><span className="bw-mcl__p" key={'p' + sel.id}>{subOf(sel, now)}</span></>
          : W === 'h-why' ? <><span className="bw-mcl__why" key={'w' + sel.id}>{why(sel).tag}</span>{why(sel).sub && <span className="bw-mcl__p" key={'p' + sel.id}>{(() => { const x = why(sel).sub!.replace(why(sel).tag + ': ', ''); return x[0].toUpperCase() + x.slice(1) })()}</span>}</>
          : W === 'h-chip' ? null : <><span className="bw-mcl__h">Главные матчи</span><span className="bw-mcl__p">Самые важные игры дня — идут сейчас и скоро начнутся</span></>}
          {(() => { const C = MC[W]; return <C m={sel} now={now} /> })()}
          {W === 'm-face2' || HV ? <span className={'bw-prog is-one' + (W === 'h-why3' ? ' is-full' : '') + (hold ? ' is-hold' : '')}><button type="button" aria-label="Следующий матч" className="is-on" onClick={() => go(1)}><i key={'on' + k} /></button></span>
          : <span className={'bw-prog' + (hold ? ' is-hold' : '')}>{T.map((m, j) => <button key={m.id} type="button" aria-label={'Матч ' + (j + 1)} className={j < ti ? 'is-done' : j === ti ? 'is-on' : ''} onClick={() => pick(m)}><i key={j === ti ? 'on' + k : 'off'} /></button>)}</span>}</span>
        : AV ? <span className={'b9-l bw-l bw-lv bw-av bw-av--' + W}><span className="bw-av__h">Главные матчи</span>{(() => { const L = AUTO_L[W]; return <L m={sel} now={now} /> })()}
          <span className="top-slider-dots bw-av__dots">{T.map((m, j) => <button key={m.id} type="button" aria-label={'Матч ' + (j + 1)} className={j === ti ? 'is-on' : ''} onClick={() => pick(m)} />)}</span></span>
        : LV ? <span className={'b9-l bw-l bw-lv bw-lv--' + W}>{(() => { const L = LEFT[W]; return <L m={sel} now={now} /> })()}<Arrows go={go} /></span> : <span className="b9-l bw-l">
          <span className="b9-eye">Сегодня — {M.length * 17} матчей{ti >= 0 && !V25 ? ` · главный ${ti + 1} из ${n}` : ''}</span>
          <span className="b9-h b11-h">{why(sel).tag}</span>
          <span className="b9-card b11-card" key={sel.id}>
            <span className="b11-cardh"><LivePill m={sel} />{sel.state === 'soon' && <span className="b12-soon"><Icon name="clock" size={14} />Скоро</span>}</span>
            <span className="b11-vs"><span className="b10-t"><TeamLogo team={sel.a} size={36} /><b>{short(sel.a)}</b></span>{sel.state === 'soon'
              ? <b className="b13-in">{sel.start! - now > 10 * 3600000 ? new Date(sel.start!).toLocaleDateString('ru', { day: 'numeric', month: 'short' }) + ', ' + hm(sel.start!) : 'через ' + Math.max(0, Math.round((sel.start! - now) / 60000)) + ' мин'}</b> : <b className="num">{sel.series[0]}<i>:</i>{sel.series[1]}</b>}<span className="b10-t is-b"><b>{short(sel.b)}</b><TeamLogo team={sel.b} size={36} /></span></span>
            <span className="b11-tour">{tourOf(sel.tour).name} · {sel.stage}</span>
            <span className="b14-more">{sel.state === 'live' ? <span className="b14-g"><MiniMG m={sel} h={36} noVal clean /></span> : null}{(sel.facts[1] ?? sel.facts[0]) && <span className="b14-fact"><Icon name="bolt" size={12} />{sel.facts[1] ?? sel.facts[0]}</span>}</span>
          </span>
          {V25 ? <Arrows go={go} /> : W === 'ring' || W === 'days' || W === 'dome' ? <Nav16 T={T} sel={sel} k={k} go={go} pick={pick} /> : PIN ? <Nav ti={ti} n={n} go={go} /> : <Switch T={T} sel={sel} k={k} go={go} pick={pick} />}
        </span>}
        {!LV && !AV && !(W in MC) && <span className="bw-hint">{W in CIRC ? 'Нажми афишу — она в центре и крупнее · тяни' : W === 'round3' ? 'Наведи — афиши у курсора крупнее · тяни · клик — выбрать' : W === 'round2' ? 'Тяни — увидеть края · клик — выбрать' : W === 'round' ? 'В центре — самые важные · клик — выбрать' : W === 'hex' ? 'В центре — самые важные · тяни · клик — выбрать' : W === 'cyl' ? 'Тяни — стена крутится до краёв · клик — в центр' : W === 'days2' ? 'Тяни вбок — другие дни · клик — выбрать' : W === 'dome' ? 'Тяни — шар крутится · клик — в центр' : W === 'ring' ? 'Клик по афише — в центр' : W === 'days' ? 'Тяни вбок — другие дни · клик — выбрать' : W === 'cal' ? 'Тяни вбок — листать день · клик — выбрать' : W === 'dial' ? 'Матчи дня по времени старта · клик — выбрать' : W === 'combs' ? 'Тяни соты — в центре выбранный' : W === 'orbit' ? 'Тяни — кольца крутятся · клик — в центр' : 'Тяни поле в любую сторону · клик — выбрать'}</span>}
      </div>
    </div>
  </div>
}

/* ——— v50 · чистая сборка (TopBanner/) — здесь только данные лабы для стены: матчи сегодня + выдуманные ближайших дней (‼️ пример) ——— */
let POOL: LM[] | null = null
/** Матчи стены: состав — один раз (сегодняшние лабы и расписания + ближайшие дни, до 37), значения идущих — свежие на каждом тике */
export function poolFor(M: LM[], now: number): LM[] {
  if (!POOL) { const today = [...M, ...EXTRA.filter((m) => sameDay(m.start!, now) && !M.some((x) => x.a === m.a && x.b === m.b))]
    const d0 = new Date(now); d0.setHours(0, 0, 0, 0); const ahead: LM[] = []
    for (let d = 1; today.length + ahead.length < 37 && d < 12; d++) { const t = d0.getTime() + d * 86400000; ahead.push(...fillDay(t, now, EXTRA.filter((m) => sameDay(m.start!, t)))) }
    POOL = [...today, ...ahead] }
  const live = new Map(M.map((m) => [m.id, m]))
  return POOL.map((m) => live.get(m.id) ?? m)
}
