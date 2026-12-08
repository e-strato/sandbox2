/** Общие куски вариантов: график перевеса с тиками событий, драфт, прематч-баннер, лента фактов, шапка и команда */
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { img, DB } from '@/data/db'
import { Icon, type IconName } from '@/atoms/Icon'
import { HeroIcon } from '@/atoms/HeroIcon'
import { TeamLogo } from '@/atoms/TeamLogo'
import { EntityTag } from '@/atoms/EntityTag'
import { tourOf } from '@/engine/schedule/data'
import { type LM, type Ev, type EvKind, clock, k1, lead, short, draftTurn } from './sim'

export const EV_ICON: Record<EvKind, IconName> = { kill: 'skull', fight: 'ev-fight', tower: 'ev-tower', rax: 'ev-barracks', rosh: 'ev-roshan', bb: 'bolt', pause: 'hourglass' }
export const EV_NAME: Record<EvKind, string> = { kill: 'Убийство', fight: 'Драка', tower: 'Башня', rax: 'Бараки', rosh: 'Рошан', bb: 'Байбек', pause: 'Пауза' }
export const last = (m: LM): Ev | undefined => m.ev[m.ev.length - 1]

/** Шапка: турнир · Bo · стадия */
export function Head({ m, children }: { m: LM; children?: ReactNode }) {
  const t = tourOf(m.tour), tl = img(t.logo)
  return <div className="hl-h"><EntityTag kind="tour" id={m.tour} size="s" label={t.short || t.name} pic={tl ? <img className="etag__logo" src={tl} alt="" /> : undefined} />
    <span className="hl-h__bo">Bo{m.bo}</span><span className="hl-h__stg">{m.stage}</span>{children}</div>
}
/** Число, которое вспыхивает при смене */
export function Bump({ v, className }: { v: ReactNode; className?: string }) {
  return <b key={String(v)} className={'hl-bump ' + (className ?? '')}>{v}</b>
}
export const Logo = ({ id, size = 24 }: { id: string; size?: number }) => <TeamLogo team={id} size={size} />
export const name = (id: string) => DB().team(id)?.name ?? id

/** Статус в углу: «● Карта 2 · 24:31» / «Драфт карты 2» / «Через 42 мин» / «Итог» */
export function Status({ m, now }: { m: LM; now: number }) {
  if (m.state === 'live') return <span className="hl-st is-live"><i />Карта {m.map} · <b className="num">{clock(m.t)}</b></span>
  if (m.state === 'draft') return <span className="hl-st is-live"><i />Драфт · карта {m.map}</span>
  if (m.state === 'done') return <span className="hl-st">Итог · {m.series.join(':')}</span>
  return <span className="hl-st"><Icon name="clock" size={12} />{until(m.start! - now)}</span>
}
export const until = (ms: number) => { const n = Math.max(0, Math.round(ms / 60000)); return n >= 60 ? `Через ${Math.floor(n / 60)} ч ${n % 60} мин` : `Через ${n} мин` }

/** Последнее событие держим 2,4 с — на это время карточка «мигает» */
export function useFresh(m: LM) {
  const e = last(m), [fresh, setFresh] = useState<Ev | null>(null), seen = useRef(e?.id ?? 0)
  useEffect(() => { if (e && e.id !== seen.current) { seen.current = e.id; setFresh(e); const h = setTimeout(() => setFresh(null), 2400); return () => clearTimeout(h) } }, [e])
  return fresh
}

/** График перевеса золота: выше линии — первая команда, ниже — вторая. Под графиком — тики событий, свежий пульсирует. */
export function Graph({ m, h = 96, axis = true, ticks = true, label = true }: { m: LM; h?: number; axis?: boolean; ticks?: boolean; label?: boolean }) {
  const W = 600, g = m.g.length > 1 ? m.g : [0, 0], T = Math.max(m.t, 600), mx = Math.max(3000, ...g.map(Math.abs)) * 1.1
  const x = (i: number) => (i / Math.max(1, (T / 30))) * W, y = (v: number) => h / 2 - (v / mx) * (h / 2)
  const line = g.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('')
  const area = `${line}L${x(g.length - 1).toFixed(1)} ${h / 2}L0 ${h / 2}Z`, L = lead(m), fe = last(m)
  return (
    <div className="hl-gr" style={{ height: h }}>
      <svg viewBox={`0 0 ${W} ${h}`} preserveAspectRatio="none" aria-hidden>
        <defs><clipPath id={'up-' + m.id}><rect x="0" y="0" width={W} height={h / 2} /></clipPath><clipPath id={'dn-' + m.id}><rect x="0" y={h / 2} width={W} height={h / 2} /></clipPath></defs>
        <line className="hl-gr__mid" x1="0" x2={W} y1={h / 2} y2={h / 2} />
        {axis && [10, 20, 30, 40, 50].filter((mm) => mm * 60 < T).map((mm) => <line key={mm} className="hl-gr__vx" x1={x(mm * 2)} x2={x(mm * 2)} y1="0" y2={h} />)}
        <path className="hl-gr__a hl-gr__a--a" d={area} clipPath={`url(#up-${m.id})`} /><path className="hl-gr__a hl-gr__a--b" d={area} clipPath={`url(#dn-${m.id})`} />
        <path className="hl-gr__l" d={line} vectorEffect="non-scaling-stroke" />
      </svg>
      <i className={'hl-gr__dot ' + (L >= 0 ? 'is-a' : 'is-b')} style={{ left: `${(x(g.length - 1) / W) * 100}%`, top: y(L) }} />
      {label && <span className={'hl-gr__v ' + (L >= 0 ? 'is-a' : 'is-b') + (y(L) < 22 ? ' is-low' : '')} style={{ left: `${(x(g.length - 1) / W) * 100}%`, top: y(L) }}>{L >= 0 ? '+' : '−'}{k1(Math.abs(L))}</span>}
      {axis && [10, 20, 30, 40, 50].filter((mm) => mm * 60 < T).map((mm) => <span key={mm} className="hl-gr__ax" style={{ left: `${(x(mm * 2) / W) * 100}%` }}>{mm}′</span>)}
      {ticks && <div className="hl-gr__ticks">{m.ev.filter((e) => e.kind !== 'kill').map((e) => <i key={e.id} title={EV_NAME[e.kind] + ' · ' + clock(e.t)} className={'hl-tk is-' + (e.side ? 'b' : 'a') + (e === fe ? ' is-new' : '')} style={{ left: `${(e.t / 30 / Math.max(1, T / 30)) * 100}%` }}><Icon name={EV_ICON[e.kind]} size={12} /></i>)}</div>}
    </div>
  )
}

/** Драфт вживую: пики крупно, баны мелко, чей ход и сколько осталось */
export function DraftBox({ m, size = 32 }: { m: LM; size?: number }) {
  const d = m.draft!, [side, ban] = draftTurn(d)
  const row = (s: 0 | 1) => <div className={'hl-dr__r is-' + (s ? 'b' : 'a')}>
    <span className="hl-dr__p">{Array.from({ length: 5 }, (_, i) => { const h = d.picks[s][i], now = !ban && side === s && i === d.picks[s].length
      return <span key={i} className={'hl-dr__slot' + (now ? ' is-now' : '') + (h && i === d.picks[s].length - 1 ? ' is-new' : '')}><HeroIcon hero={h ?? null} size={size} /></span> })}</span>
    <span className="hl-dr__b">{Array.from({ length: 7 }, (_, i) => { const h = d.bans[s][i]; return <span key={i} className={'hl-dr__ban' + (ban && side === s && i === d.bans[s].length ? ' is-now' : '')}><HeroIcon hero={h ?? null} size={Math.round(size * 0.62)} ban={!!h} /></span> })}</span>
  </div>
  return (
    <div className="hl-dr">
      {row(0)}
      <div className="hl-dr__mid"><span className="hl-dr__turn">Ход {Math.min(d.step + 1, 24)} / 24 · <b>{short(side ? m.b : m.a)}</b> {ban ? 'банит' : 'пикает'}</span><span className="hl-dr__left num">0:{String(Math.max(0, d.left)).padStart(2, '0')}</span></div>
      {row(1)}
    </div>
  )
}

/** Прематч — баннер: лого команд крупно и размыто по краям, отсчёт, главный факт */
export function PreBanner({ m, now, compact }: { m: LM; now: number; compact?: boolean }) {
  const ms = Math.max(0, m.start! - now), hh = Math.floor(ms / 3600000), mm = Math.floor(ms / 60000) % 60, ss = Math.floor(ms / 1000) % 60
  return (
    <div className={'hl-pre' + (compact ? ' is-compact' : '')}>
      <span className="hl-pre__bg is-a"><Logo id={m.a} size={120} /></span><span className="hl-pre__bg is-b"><Logo id={m.b} size={120} /></span>
      <span className="hl-pre__cap">До старта</span>
      <b className="hl-pre__t num">{hh ? `${hh}:${String(mm).padStart(2, '0')}:` : `${mm}:`}{String(ss).padStart(2, '0')}</b>
      <span className="hl-pre__f">{m.facts[0]}</span>
    </div>
  )
}

/** Лента фактов: «бегущая строка» (marquee) или «по одному» (смена каждые 5 с) */
export function Facts({ m, mode = 'run', loop }: { m: LM; mode?: 'run' | 'one'; loop?: boolean }) {
  const [i, setI] = useState(0)
  useEffect(() => { if (mode !== 'one') return; const h = setInterval(() => setI((x) => x + 1), 5000); return () => clearInterval(h) }, [mode])
  if (mode === 'one') { const f = m.facts[i % m.facts.length]; return <div className="hl-fx is-one"><Icon name="bolt" size={12} /><span key={i} className="hl-fx__one">{f}</span></div> }
  // v61 (loop): лента не кончается — половина ленты из фактов, повторённых до 6+ штук (шире любой карточки), две одинаковые половины; отступ — у каждого факта справа, чтобы сдвиг на −50 % шёл без скачка
  if (loop) { const half = Array.from({ length: Math.max(2, Math.ceil(6 / m.facts.length)) }, () => m.facts).flat(), run = [...half, ...half]
    return <div className="hl-fx is-loop"><div className="hl-fx__run" style={{ animationDuration: `${half.length * 9}s` }}>{run.map((f, j) => <span key={j} className="hl-fx__it"><Icon name="bolt" size={12} />{f}</span>)}</div></div> }
  const run = [...m.facts, ...m.facts]
  return <div className="hl-fx"><div className="hl-fx__run" style={{ animationDuration: `${m.facts.length * 9}s` }}>{run.map((f, j) => <span key={j} className="hl-fx__it"><Icon name="bolt" size={12} />{f}</span>)}</div></div>
}

/** Кнопки справа внизу: напомнить, трансляция, чат */
export function Acts({ bell }: { bell?: boolean }) {
  return <span className="hl-acts">{bell && <button type="button" className="hl-ib" title="Напомнить"><Icon name="bell-off" size={14} /></button>}
    <button type="button" className="hl-ib" title="Трансляция"><Icon name="tv" size={14} /></button><button type="button" className="hl-ib" title="Чат"><Icon name="chat" size={14} /></button></span>
}
