/** «Правый виджет» — контейнер правой колонки матча: прогнозы / MVP, факты серии, драфт (дирижёр 18.12).
 *  Общее для всех вариантов:
 *  — у каждого виджета два состояния: свёрнут (одна шапка) и развёрнут. Шапка и кнопка в ней делают одно и то же, кнопка есть всегда.
 *  — факты развёрнуты — заполняют всё, что осталось, длинный список листается внутри. Прогнозы, MVP и драфт — своей высоты.
 *  — контейнер ровно в окно. Факты поджались до одного, а места нет — сворачивается тот, который дольше всех не трогали; только что открытый — никогда.
 *  — новый факт: в свёрнутой шапке — точка, в открытом списке — строка вспыхивает.
 *  Нажатия:
 *  — шапка или кнопка «− / +»: свернуть, развернуть. Кнопка не сдвигается — под курсором всегда она.
 *  — развёрнут и есть полный вид — рядом вторая кнопка: факты — на всю колонку (остальные свёрнуты; ещё раз — как было), драфт — окном.
 *  — двойной клик по шапке: развёрнут только этот, двойной ещё раз — как было.
 *  v17 — в фактах сегмент «Факты · События»: события карты, открытой на странице (на «О серии» — текущей). До старта событий нет — нет и сегмента.
 *  v22 — свернули все виджеты — страница матча расширяется, а каждая шапка сжимается до своей иконки (48 × 48, поле 12, между блоками 12, на тех же местах). Нажал на блок — колонка вернулась, этот виджет развёрнут. На планшете и телефоне — строкой.
 *  v23 — v22 и «Факты · События» из v17; кнопки списка событий у графика нет, список в колонке связан с графиком (link.tsx).
 *  Кнопки — стандартные Button; значки — как на Маке, одной семьёй. */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { Button } from '@/atoms/Button'
import type { IconName } from '@/atoms/Icon'
import { Segment } from '@/atoms/Segment'
import { LiveDot } from '@/atoms/LiveDot'
import { Widget, WidgetIcon, WIDGET_TONE, type WidgetTone } from '@/atoms/Widget'
import { EventLog } from '@/engine/match/EventLog'
import { Mvp } from '@/match/Mvp'
import { useMapNow } from '@/match/data/clock'
import { mapOf } from '@/match/data/gold'
import type { MatchState, Viewer } from '@/match/state'
import { EnginePredictions } from './EnginePredictions'
import { Draft } from './Draft'
import { FACTS, type Fact } from './facts'
import { useGraphLink } from './link'
import './RightWidget.css'

const V = document.body.dataset.v ?? ''
type Id = 'pred' | 'mvp' | 'facts' | 'draft'
type W = { id: Id; title: string; icon: IconName; tone: WidgetTone; /** есть новое */ dot?: boolean; body: ReactNode }
const NEW: Fact = { at: 'Map 3', text: 'PARIVISION забрали второго Roshan — на 33:40' }
const isNew = () => (window as unknown as { scNew?: boolean }).scNew === true

/** Факты: не помещаются — листаются, низ мягко гаснет, пока есть что листать */
function Facts({ facts, fresh }: { facts: Fact[]; fresh: boolean }) {
  const ref = useRef<HTMLOListElement>(null), [more, setMore] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const f = () => setMore(el.scrollTop + el.clientHeight < el.scrollHeight - 2)
    f(); const ro = new ResizeObserver(f); ro.observe(el); el.addEventListener('scroll', f, { passive: true }); return () => { ro.disconnect(); el.removeEventListener('scroll', f) }
  }, [])
  return <ol ref={ref} className={'sc-facts' + (more ? ' is-more' : '')}>{facts.map((f, i) => <li key={f.text} className={fresh && !i ? 'is-new' : undefined}><small>{f.at}</small><span>{f.text}</span></li>)}</ol>
}

/** v17: факты серии и события карты */
function FactsEvents({ state, map, children }: { state: MatchState; /** карта страницы; нет — текущая или последняя */ map?: number; children: ReactNode }) {
  const [tab, setTab] = useState<'facts' | 'ev'>('facts'), c = mapOf(state, map), link = useGraphLink(), now = useMapNow(state, c.done ? c.t : undefined)
  const n = map ?? [1, 2, 3, 4, 5].find((i) => mapOf(state, i).map === c.map)
  return <>
    <Segment fill className="sc-seg" aria-label="Факты и события" value={tab} onChange={setTab} options={[{ value: 'facts', label: 'Факты' }, { value: 'ev', label: n ? `События · Map ${n}` : 'События' }]} />
    {tab === 'facts' ? children : <EventLog map={c.map} now={link?.now ?? now} moment={link?.moment} onMoment={link?.onMoment} />}
  </>
}

/** Одна пара треугольников на оба состояния: наружу ↔ внутрь, каждый поворачивается на месте */
const Triangles = ({ back }: { back: boolean }) => <svg className={'sc-tri' + (back ? ' is-back' : '')} viewBox="0 0 14 14" width={12} height={12} fill="currentColor" stroke="currentColor" strokeWidth={0.75} strokeLinejoin="round" aria-hidden><path d="M3.5 3.5h4.75L3.5 8.25z" /><path d="M10.5 10.5H5.75L10.5 5.75z" /></svg>
/** Минус — черта; плюс — та же черта и ещё одна поперёк */
const Bars = ({ minus }: { minus: boolean }) => <svg className={'sc-bars' + (minus ? ' is-minus' : '')} viewBox="0 0 14 14" width={14} height={14} fill="currentColor" aria-hidden><rect {...BAR} /><rect {...BAR} /></svg>
const BAR = { x: 3.25, y: 6.25, width: 7.5, height: 1.5, rx: 0.75 }

const without = (o: Id[], id: Id) => o.filter((x) => x !== id)
/** Одно нажатие: что открыто после него. Первый в списке — которого касались последним */
const press = (o: Id[], id: Id) => (o.includes(id) ? without(o, id) : [id, ...o])

export function RightWidget({ state, viewer, pred, pageLive, cur, map }: { state: MatchState; viewer: Viewer; /** идут прогнозы */ pred: boolean; /** подробный пример: есть драфт */ pageLive: boolean; cur: number; /** открытая вкладка карты */ map?: number }) {
  const live = state === 'live' || state === 'live12', fresh = live && isNew(), base = FACTS[live ? 'live' : state] ?? [], facts = fresh ? [NEW, ...base] : base
  const events = (V === 'v17' || V === 'v23') && (live || state === 'post')
  const [draftFull, setDraftFull] = useState(false)
  const list: W[] = []
  if (pred) list.push({ id: 'pred', title: 'Прогнозы', icon: 'wd-percent', tone: 'purple', body: <EnginePredictions state={state} /> })
  if (state === 'post') list.push({ id: 'mvp', title: 'MVP матча', icon: 'wd-mvp', tone: 'gold', body: <Mvp state={state} viewer={viewer} /> })
  list.push({ id: 'facts', title: events ? 'Факты и события' : 'Факты серии', icon: 'bolt', tone: 'yellow', dot: fresh, body: events ? <FactsEvents state={state} map={map}><Facts facts={facts} fresh={fresh} /></FactsEvents> : <Facts facts={facts} fresh={fresh} /> })
  if (live && pageLive) list.push({ id: 'draft', title: 'Драфт', icon: 'wd-swords', tone: 'red', body: <Draft cur={cur} full={draftFull} setFull={setDraftFull} /> })

  const top: Id = pred ? 'pred' : state === 'post' ? 'mvp' : 'facts'
  const [open, setOpen] = useState<Id[]>(top === 'facts' ? [top] : ['facts', top])
  /** before — что было открыто до пары нажатий; back — куда вернуться из «только этот» */
  const before = useRef<Id[]>(open), back = useRef<Id[] | null>(null), box = useRef<HTMLDivElement>(null)
  /** только этот ↔ как было */
  const only = (was: Id[], id: Id) => {
    const solo = was.length === 1 && was[0] === id
    if (solo) { setOpen(back.current ?? was); back.current = null } else { back.current = was; setOpen([id]) }
  }
  /** v22: свернули последний нажатием на шапку — блоки встают не сразу: второму клику двойного нужна эта шапка */
  const [wait, setWait] = useState(false)
  useEffect(() => { if (!wait) return; const t = setTimeout(() => setWait(false), 300); return () => clearTimeout(t) }, [wait])
  const click = (e: MouseEvent, id: Id) => {
    if (e.detail === 2) { setWait(false); return only(before.current, id) }
    const next = press(open, id); before.current = open; setWait(!next.length); setOpen(next)
  }
  useLayoutEffect(() => {
    const el = box.current; if (!el) return
    const f = () => { if (matchMedia('(min-width: 1200px)').matches && el.scrollHeight > el.clientHeight + 1) setOpen((o) => { const old = o.slice(1), x = old.filter((i) => i !== 'facts').pop() ?? old.pop(); return x ? without(o, x) : o }) }
    f(); addEventListener('resize', f); return () => removeEventListener('resize', f)
  }, [open])
  if ((V === 'v22' || V === 'v23') && !open.length && !wait) return (
    <nav className="sc sc-rail" aria-label="Виджеты матча">
      {list.map((w) => <button key={w.id} type="button" className="sc-rail__b" style={{ '--widget-tone': WIDGET_TONE[w.tone] } as CSSProperties} title={w.title} aria-label={'Развернуть — ' + w.title} onClick={() => { back.current = null; setOpen([w.id]) }}><span className="sc-rail__i"><WidgetIcon name={w.icon} tone={w.tone} />{w.dot && <LiveDot />}</span></button>)}
    </nav>
  )
  return (
    <div ref={box} className={'sc' + (events ? ' has-events' : '')}>
      {list.map((w) => { const on = open.includes(w.id), alone = on && open.length === 1 && !!back.current, tip = (on ? 'Свернуть' : 'Развернуть') + ' · Двойной клик — только этот'
        return <Widget key={w.id} head="card" fluid icon={w.icon} tone={w.tone} className={`sc-w sc-w--${w.id}` + (on ? ' is-open' : '')}
          title={<button type="button" className="sc-hd" aria-expanded={on} title={tip} onClick={(e) => click(e, w.id)}><b>{w.title}</b>{!on && w.dot && <LiveDot />}</button>}
          actions={<span className="sc-btns">
            {on && (w.id === 'facts' || w.id === 'draft') && <Button variant="secondary" size="xs" iconOnly className="sc-btn is-full" title={w.id === 'draft' ? 'На весь экран' : alone ? 'Как было' : 'На всю колонку'} aria-label={(w.id === 'draft' ? 'На весь экран' : alone ? 'Как было' : 'На всю колонку') + ' — ' + w.title} onClick={() => (w.id === 'draft' ? setDraftFull(true) : only(open, w.id))}><Triangles back={w.id === 'facts' && alone} /></Button>}
            <Button variant="secondary" size="xs" iconOnly className="sc-btn is-fold" title={on ? 'Свернуть' : 'Развернуть'} aria-expanded={on} aria-label={(on ? 'Свернуть' : 'Развернуть') + ' — ' + w.title} onClick={() => { before.current = open; setOpen(press(open, w.id)) }}><Bars minus={on} /></Button>
          </span>}>
          <div className="sc-b" hidden={!on}>{w.body}</div>
        </Widget> })}
    </div>
  )
}
