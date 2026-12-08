/** «Главные матчи» — баннер над лентой страницы «Матчи» (лаба home-banner v50, чистая сборка v49 к переносу в продукт).
 *  Слева: заголовок — почему матч главный, подзаголовок (есть всегда), карточка матча — ссылка на матч, полоска: заполнилась — следующий главный матч.
 *  Справа: стена афиш кругом рядами — Tier 1 в центре, к краям Tier 2 / 3; нажал афишу — она в центр и крупнее, соседи раздвигаются; стену можно потянуть.
 *  Баннер стоит на месте, фильтр страницы наезжает на него и прилипает к шапке; отпустил прокрутку на полпути — доезжает до края (магнит).
 *  Быстродействие: часов внутри нет (время приходит с данными), смена матча — по концу CSS-анимации полоски (пауза наведением — тоже CSS),
 *  протяжка стены — прямо в style, без перерисовки React; места и лупа считаются один раз на выбор. */
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { img, DB } from '@/data/db'
import { t, tdb } from '@/i18n'
import { Icon } from '@/atoms/Icon'
import { TeamLogo } from '@/atoms/TeamLogo'
import { TierTag } from '@/atoms/TierTag'
import { tourOf } from '@/engine/schedule/data'
import { type TopMatch, isLive, tierOf, why, subOf, stateOf, time, topOf, wallOrder, SLOTS, TILE, lens } from './data'
import './TopBanner.css'

const team = (id: string) => (DB() as any).team(id) as { name?: string; short?: string; logo?: string } | undefined
const logo = (id: string) => img(team(id)?.logo)
const name = (id: string) => team(id)?.short || team(id)?.name || id

export type TopBannerProps = {
  /** матчи страницы — из них главные (сменяются сами) */
  matches: TopMatch[]
  /** все матчи стены (сегодня и ближайшие дни) */
  pool: TopMatch[]
  /** «сейчас» страницы, мс */
  now: number
  /** время карты «31:30» */
  clock: (sec: number) => string
  /** адрес страницы матча */
  href?: (m: TopMatch) => string
  /** сколько матчей сменяются сами */
  top?: number
}

export function TopBanner({ matches, pool, now, clock, href = (m) => '#match-' + m.id, top = 5 }: TopBannerProps) {
  const T = useMemo(() => topOf(matches, top), [matches, top])
  const [selId, setSel] = useState<string | null>(null)
  const byId = useMemo(() => new Map([...pool, ...matches].map((m) => [m.id, m])), [pool, matches])
  const sel = (selId && byId.get(selId)) || T[0]
  const next = useCallback(() => { const i = T.findIndex((m) => m.id === sel?.id); setSel(T[(i + 1) % T.length].id) }, [T, sel?.id])
  const ref = useRef<HTMLDivElement>(null)
  useMagnet(ref)
  if (!sel) return null
  const w = why(sel), la = logo(sel.a), lb = logo(sel.b)
  return (
    <div ref={ref} className="top-banner">
      <section className="top-banner__box" aria-label={t('schedule:topBanner.title')}>
        <span className="top-banner__tint" key={sel.id} aria-hidden>{la && <img src={la} alt="" />}{lb && <img src={lb} alt="" />}</span>
        <Wall list={pool} now={now} selId={sel.id} onPick={setSel} />
        <span className="top-banner__veil" aria-hidden />
        <div className="top-banner__side">
          <h2 className="top-banner__title">{w.title}</h2>
          <p className="top-banner__sub">{subOf(sel, now)}</p>
          <MatchCard m={sel} now={now} clock={clock} href={href(sel)} />
          <button type="button" className="top-banner__bar" aria-label={t('schedule:topBanner.next')} onClick={next}><i key={sel.id} onAnimationEnd={next} /></button>
        </div>
      </section>
    </div>
  )
}

/** Карточка матча: шапка турнира, команды по краям, в центре счёт (до начала — время), под ним состояние; вся — ссылка на матч */
function MatchCard({ m, now, clock, href }: { m: TopMatch; now: number; clock: (s: number) => string; href: string }) {
  const T = tourOf(m.tour), live = isLive(m)
  const side = (id: string) => <span className="top-banner__team"><TeamLogo team={id} size={44} /><b>{name(id)}</b></span>
  return (
    <a className="top-banner__card" href={href}>
      <span className="top-banner__tour">{T.logo && <img src={img(T.logo)} alt="" />}<b>{T.short || T.name}</b><span>Bo{m.bo}</span><span>{tdb(m.stage)}</span></span>
      <span className="top-banner__vs">
        {side(m.a)}
        <span className="top-banner__mid">
          <b className="num">{m.state === 'soon' ? time(m.start!) : `${m.series[0]} : ${m.series[1]}`}</b>
          <span className={'top-banner__state' + (live ? ' is-live' : '')}>{live && <i />}{live && t('schedule:topBanner.live') + ' · '}{stateOf(m, now, clock)}</span>
        </span>
        {side(m.b)}
      </span>
      <span className="top-banner__open">{t('schedule:topBanner.open')}<Icon name="chevron-right" size={14} /></span>
    </a>
  )
}

const SCALE = 0.62, LIMIT = { x: 360, y: 180 }, TILT = 'rotateY(-14deg)'

/** Стена афиш. Перерисовывается, только когда меняются матчи или выбор; протяжка — прямо в style */
const Wall = memo(function Wall({ list, now, selId, onPick }: { list: TopMatch[]; now: number; selId: string; onPick: (id: string) => void }) {
  const order = useMemo(() => wallOrder(list, now).slice(0, SLOTS.length).map((m) => m.id), [list.length])
  const byId = new Map(list.map((m) => [m.id, m]))
  const place = useMemo(() => new Map(order.map((id, i) => [id, SLOTS[i]])), [order])
  const c = place.get(selId) ?? { x: 0, y: 0 }
  const tiles = useMemo(() => order.map((id) => ({ id, ...lens(place.get(id)!, c) })), [order, place, c.x, c.y])
  const pan = usePan(useRef<HTMLSpanElement>(null), { x: -c.x * SCALE, y: -c.y * SCALE })
  return (
    <div className="top-banner__stage" {...pan.bind}>
      <span ref={pan.ref} className="top-banner__wall">
        {tiles.map((p) => { const m = byId.get(p.id); if (!m) return null
          return <Poster key={p.id} m={m} on={p.id === selId} x={p.x} y={p.y} k={p.k} onPick={() => { if (!pan.moved()) onPick(p.id) }} /> })}
      </span>
    </div>
  )
})

/** Афиша: размытые лого фоном, лого и счёт, «Live», тир */
function Poster({ m, on, x, y, k, onPick }: { m: TopMatch; on: boolean; x: number; y: number; k: number; onPick: () => void }) {
  const live = isLive(m), la = logo(m.a), lb = logo(m.b)
  return (
    <button type="button" className={'top-banner__poster' + (live ? ' is-live' : '') + (on ? ' is-on' : '')} onClick={onPick}
      style={{ transform: `translate(${x - TILE.w / 2}px, ${y - TILE.h / 2}px) scale(${k})`, zIndex: Math.round(k * 10) }}>
      <span className="top-banner__blur" aria-hidden>{la && <img src={la} alt="" draggable={false} />}{lb && <img src={lb} alt="" draggable={false} />}</span>
      {live && <span className="top-banner__live"><i />{t('schedule:topBanner.live')}</span>}
      <span className="top-banner__tier"><TierTag tier={tierOf(m)} size="sm" /></span>
      <TeamLogo team={m.a} size={on ? 40 : 30} /><b className="num">{m.state === 'soon' ? 'vs' : m.series.join(':')}</b><TeamLogo team={m.b} size={on ? 40 : 30} />
    </button>
  )
}

/** Протяжка стены мышью / пальцем: захват — только после сдвига > 4 px (иначе клик по афише не дойдёт), инерция, границы;
 *  смена цели (выбор) — плавно доехать. Всё — в style элемента, без setState */
function usePan(ref: React.RefObject<HTMLSpanElement | null>, target: { x: number; y: number }) {
  const s = useRef({ x: target.x, y: target.y, raf: 0, drag: null as null | { x: number; y: number; sx: number; sy: number; vx: number; vy: number; moved: boolean }, was: false })
  const clamp = (v: number, l: number) => Math.max(-l, Math.min(l, v))
  const apply = () => { const el = ref.current; if (el) el.style.transform = `${TILT} translate(${s.current.x}px, ${s.current.y}px) scale(${SCALE})` }
  const set = (x: number, y: number) => { s.current.x = clamp(x, LIMIT.x); s.current.y = clamp(y, LIMIT.y); apply() }
  const stop = () => cancelAnimationFrame(s.current.raf)
  const run = (step: () => boolean) => { stop(); const f = () => { if (step()) s.current.raf = requestAnimationFrame(f) }; f() }
  useEffect(() => { apply(); return stop }, [])
  // выбор сменился — доехать до него
  useEffect(() => run(() => { const c = s.current, nx = c.x + (target.x - c.x) * 0.12, ny = c.y + (target.y - c.y) * 0.12
    if (Math.hypot(target.x - nx, target.y - ny) < 0.5) { set(target.x, target.y); return false } set(nx, ny); return true }), [target.x, target.y])
  const bind = {
    onPointerDown: (e: React.PointerEvent) => { stop(); s.current.was = false; s.current.drag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, vx: 0, vy: 0, moved: false } },
    onPointerMove: (e: React.PointerEvent) => { const d = s.current.drag; if (!d) return
      if (!d.moved) { if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 4) return; d.moved = true; e.currentTarget.setPointerCapture(e.pointerId) }
      d.vx = e.clientX - d.x; d.vy = e.clientY - d.y; d.x = e.clientX; d.y = e.clientY; set(s.current.x + d.vx, s.current.y + d.vy) },
    onPointerUp: () => { const d = s.current.drag; s.current.drag = null; if (!d?.moved) return
      s.current.was = true; setTimeout(() => { s.current.was = false })
      let { vx, vy } = d; run(() => { vx *= 0.93; vy *= 0.93; set(s.current.x + vx, s.current.y + vy); return Math.hypot(vx, vy) > 0.3 }) },
    onPointerLeave: () => { if (s.current.drag && !s.current.drag.moved) s.current.drag = null },
  }
  return { ref, bind, moved: () => !!s.current.drag?.moved || s.current.was }
}

/** Магнит: отпустил прокрутку, пока баннер закрыт наполовину, — доезжает до края (вниз — баннер закрыт, вверх — открыт) */
function useMagnet(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    let last = scrollY, dir = 0, h = 0
    const on = () => { const y = scrollY; if (y !== last) dir = Math.sign(y - last); last = y; clearTimeout(h)
      h = window.setTimeout(() => { const el = ref.current; if (!el) return; const H = el.offsetHeight + parseFloat(getComputedStyle(el).marginBottom)
        if (scrollY > 1 && scrollY < H - 1) scrollTo({ top: dir > 0 ? H : 0, behavior: 'smooth' }) }, 140) }
    addEventListener('scroll', on, { passive: true })
    return () => { removeEventListener('scroll', on); clearTimeout(h) }
  }, [])
}
