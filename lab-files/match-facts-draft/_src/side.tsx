/** Лаба match-facts-draft: виджеты «Факты серии», «Драфт», «События и факты» и правая колонка по варианту */
import { createPortal } from 'react-dom'
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { HeroIcon } from '@/atoms/HeroIcon'
import { Icon } from '@/atoms/Icon'
import { LiveDot } from '@/atoms/LiveDot'
import { Segment } from '@/atoms/Segment'
import { TeamLogo } from '@/atoms/TeamLogo'

import { FullButton } from '@/common/TableTools'
import { DB } from '@/data/db'
import { SidePanel } from '@/engine/common/SidePanel'
import { Mvp } from '@/match/Mvp'
import { useMapNow } from '@/match/data/clock'
import { fightsOf, mapOf, objectivesOf } from '@/match/data/gold'
import { GS_MAPS } from '@/match/data/maps'
import type { MatchState, Viewer } from '@/match/state'
import '@/engine/schedule/LiveCard/HeroBoard/v1/HeroBoard.css'
import { EnginePredictions } from './EnginePredictions'
import { EventLog } from './EventLog'
import { FACTS, type Fact } from './facts'

export type Variant = 'v1' | 'v2' | 'v3' | 'v4' | 'v6' | 'v7' | 'v8'
type Tab = 'ev' | 'facts'

/** Подсветка «где это и куда нажать»: у каждого места своя, гаснет по первому нажатию на него (дирижёр 18.12) */
export type Hints = { cls: (k: string) => string; hit: (k: string) => void }
export function useHints(): Hints {
  const [done, setDone] = useState<string[]>([])
  return { cls: (k) => (done.includes(k) ? '' : ' fd-hint'), hit: (k) => setDone((d) => (d.includes(k) ? d : [...d, k])) }
}

const factsOf = (s: MatchState): Fact[] => FACTS[s === 'live12' ? 'live' : s] ?? []

/* ── факты ── */
const FactRow = ({ f }: { f: Fact }) => <li className="fd-fact"><small>{f.at}</small><span>{f.text}</span></li>
const FactList = ({ facts }: { facts: Fact[] }) => <ol className="fd-facts">{facts.map((f) => <FactRow key={f.text} f={f} />)}</ol>

/** Список до низа своего места: видно только целые строки. Считаем до отрисовки — лишних строк на экране не бывает */
function Fit({ children, onCut }: { children: ReactNode; onCut: (cut: boolean) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return
    const run = () => {
      const rows = [...(el.querySelector('.fd-facts, .evlog__list')?.children ?? [])] as HTMLElement[]
      rows.forEach((r) => { r.style.display = '' })
      const low = el.getBoundingClientRect().bottom + 1, i = rows.findIndex((r) => r.getBoundingClientRect().bottom > low)
      if (i > 0) rows.slice(i).forEach((r) => { r.style.display = 'none' })
      onCut(i > 0)
    }
    run(); const ro = new ResizeObserver(run); ro.observe(el); document.fonts.ready.then(run)
    return () => ro.disconnect()
  })
  return <div ref={ref} className="fd-fit">{children}</div>
}

/** Виджет «Факты серии»; fill — занимает всё свободное место колонки, остальное — в окне «Все» */
function Facts({ facts, fill, onAll, h }: { facts: Fact[]; fill?: boolean; onAll: () => void; h: Hints }) {
  const [cut, setCut] = useState(false)
  return (
    <section className={'fd-w' + (fill ? ' fd-w--fill' : '') + (fill ? '' : h.cls('facts'))} onClick={() => h.hit('facts')}>
      <div className="fd-w__hd"><b>Факты серии</b>{cut && <button type="button" className={'fd-link fd-all' + h.cls('facts')} onClick={onAll}>Все · {facts.length}</button>}</div>
      {fill ? <Fit onCut={setCut}><FactList facts={facts} /></Fit> : <FactList facts={facts} />}
    </section>
  )
}

/** v3: факты одной строкой под шапкой матча; меняется раз в 6 секунд, под курсором стоит, клик — все факты */
export function FactsLine({ facts, hint, onOpen }: { facts: Fact[]; hint: string; onOpen: () => void }) {
  const [i, setI] = useState(0), stop = useRef(false)
  useEffect(() => { const id = setInterval(() => { if (!stop.current) setI((x) => (x + 1) % facts.length) }, 6000); return () => clearInterval(id) }, [facts.length])
  const f = facts[i]; if (!f) return null
  return (
    <button type="button" className={'fd-line' + hint} title="Все факты серии" onClick={onOpen} onMouseEnter={() => { stop.current = true }} onMouseLeave={() => { stop.current = false }}>
      <Icon name="bolt" size={16} /><small>{f.at}</small><span key={i}>{f.text}</span><small className="num">{i + 1} / {facts.length}</small>
    </button>
  )
}

/* ── события ── */
const useCard = (state: MatchState, n?: number) => { const c = mapOf(state, n), now = useMapNow(state, c.done ? c.t : undefined); return { map: c.map, now } }
export const eventsCount = (state: MatchState, n?: number) => { const c = mapOf(state, n); return fightsOf(c.map, c.t).length + objectivesOf(c.map, c.t).length }
const Events = ({ state, n, limit, className }: { state: MatchState; n?: number; limit?: number; className?: string }) => <EventLog {...useCard(state, n)} head={null} limit={limit} className={className} />

const TabLabel = ({ text, n }: { text: string; n: number }) => <>{text}<small className="fd-n num">{n}</small></>
const EvFacts = ({ value, onChange, events, facts, hint, evHint }: { value: Tab; onChange: (v: Tab) => void; events: number; facts: number; hint?: string; evHint?: string }) => (
  <Segment fill className="fd-seg" aria-label="События и факты" value={value} onChange={onChange} options={[{ value: 'ev', label: <TabLabel text="События" n={events} />, className: evHint }, { value: 'facts', label: <TabLabel text="Факты" n={facts} />, className: hint }]} />
)
/** v8: шапка и тело панели у графика */
export const LogTabs = ({ tab, onTab, hint, count }: { tab: Tab; onTab: (v: Tab) => void; hint: string; count: number }) => {
  const facts = factsOf('live')
  return { head: <EvFacts value={tab} onChange={onTab} events={count} facts={facts.length} hint={hint} />, body: tab === 'facts' ? <div className="fd-logfacts"><FactList facts={facts} /></div> : undefined }
}

/** v7: события и факты одним виджетом колонки */
function EventsFacts({ state, map, facts, onAll, h }: { state: MatchState; map?: number; facts: Fact[]; onAll: (v: Tab) => void; h: Hints }) {
  const [tab, setTab] = useState<Tab>('facts'), [cut, setCut] = useState(false), n = eventsCount(state, map)
  return (
    <section className="fd-w fd-w--fill">
      <div className="fd-w__hd"><b>События и факты</b>{cut && <button type="button" className={'fd-link fd-all' + h.cls('facts')} onClick={() => { h.hit('facts'); onAll(tab) }}>Все · {tab === 'ev' ? n : facts.length}</button>}</div>
      <EvFacts value={tab} onChange={(v) => { setTab(v); if (v === 'ev') h.hit('events') }} events={n} facts={facts.length} evHint={h.cls('events')} />
      <Fit key={tab} onCut={setCut}>{tab === 'ev' ? <Events state={state} n={map} limit={12} className="fd-ev" /> : <FactList facts={facts} />}</Fit>
    </section>
  )
}

/* ── драфт: пики и баны карты — из базы матчей (GS_DATA) ── */
type MapDraft = { n: number; a: string[]; b: string[]; ban: string[]; A: number; B: number }
const keyOf = (od: number) => (DB() as unknown as { hero: (n: number) => { id: string } | null }).hero(od)?.id ?? ''
/** Команды всегда в одном порядке, как в шапке матча: A — слева */
function draftOf(n: number): MapDraft {
  const { map } = mapOf('live', n), { map: cur } = mapOf('live'), pb = GS_MAPS[map.id].picks_bans, A = cur.radiant, B = cur.dire
  const side = (id: number) => pb.filter((p) => p.is_pick && (p.team === 0 ? map.radiant : map.dire) === id).map((p) => keyOf(p.hero_id))
  return { n, A, B, a: side(A), b: side(B), ban: pb.filter((p) => !p.is_pick).map((p) => keyOf(p.hero_id)) }
}
const range = (n: number) => Array.from({ length: n }, (_, i) => i + 1)
const tag = (od: number) => { const x = DB().team(od); return x?.tag ?? x?.name ?? '' }
const name = (od: number) => DB().team(od)?.name ?? ''

const Board = ({ d, hl, onHl }: { d: MapDraft; hl?: string | null; onHl?: (h: string | null) => void }) => {
  const all = Object.keys((DB() as unknown as { data: { heroes?: Record<string, unknown> } }).data.heroes ?? {}).sort()
  return <div className="fd-board">{all.map((h) => { const s = d.a.includes(h) ? ' is-a' : d.b.includes(h) ? ' is-b' : d.ban.includes(h) ? ' is-ban' : ''
    return <span key={h} className={'hero-board__h' + s + (hl === h ? ' is-hl' : '')} onMouseEnter={() => onHl?.(h)} onMouseLeave={() => onHl?.(null)}><HeroIcon hero={h} size={16} /></span> })}</div>
}
const Team = ({ od, full }: { od: number; full?: boolean }) => <span className="fd-tag"><TeamLogo team={od} size={14} alt="" />{full ? name(od) : tag(od)}</span>
const Legend = ({ d }: { d: MapDraft }) => <div className="fd-lg"><span><i className="is-a" /><Team od={d.A} /></span><span><i className="is-b" /><Team od={d.B} /></span><span>✕ Бан</span></div>
const MapTag = ({ n, live }: { n: number; live: boolean }) => <span className="fd-tag fd-tag--map">{live && <LiveDot />}Map {n}</span>

/** Пики серии строками — под сеткой, когда драфт стоит в колонке один */
const Mini = ({ upTo }: { upTo: number }) => <div className="fd-mini">{range(upTo).reverse().map((n) => { const d = draftOf(n)
  return <div key={n}>Map {n}{[d.a, d.b].map((l, i) => <span key={i}>{l.map((h) => <HeroIcon key={h} hero={h} size={20} />)}</span>)}</div> })}</div>

/** Таблица серии: пики и баны каждой карты; навёл на героя — он подсвечен в сетке */
const DraftTable = ({ upTo, cur, hl, onHl }: { upTo: number; cur: number; hl: string | null; onHl: (h: string | null) => void }) => {
  const d0 = draftOf(cur), L = (l: string[]) => <td><span>{l.map((h) => <span key={h} className={hl === h ? 'is-hl' : undefined} onMouseEnter={() => onHl(h)} onMouseLeave={() => onHl(null)}><HeroIcon hero={h} size={28} /></span>)}</span></td>
  return (
    <table className="fd-table"><thead><tr><th>Карта</th><th>Пики <Team od={d0.A} full /></th><th>Пики <Team od={d0.B} full /></th><th>Баны</th></tr></thead>
      <tbody>{range(upTo).map((n) => { const d = draftOf(n); return <tr key={n}><td><MapTag n={n} live={n === cur} /></td>{L(d.a)}{L(d.b)}{L(d.ban)}</tr> })}</tbody></table>
  )
}

/** Копия FullFrame таблиц: колонка матча изолирована (contain), окно внутри неё ложится под затемнение — поэтому открытое окно рисуем в body; в колонке остаётся место той же высоты */
function FullWindow({ full, onClose, children }: { full: boolean; onClose: () => void; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null), [h, setH] = useState(0)
  useLayoutEffect(() => { if (!full && box.current) setH(box.current.offsetHeight) }, [full])
  useEffect(() => {
    if (!full) return
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }, root = document.documentElement, was = root.style.overflow
    root.style.overflow = 'hidden'; root.classList.add('tt-modal'); addEventListener('keydown', k)
    return () => { root.style.overflow = was; root.classList.remove('tt-modal'); removeEventListener('keydown', k) }
  }, [full, onClose])
  if (!full) return <div ref={box} className="fd-frame">{children}</div>
  return <><div className="fd-frame" style={{ height: h }} />{createPortal(<div className="eng-surface"><div className="tt-backdrop" onClick={onClose} aria-hidden /><div className="tt-full" role="dialog" aria-modal>{children}</div></div>, document.body)}</>
}

/** Маленький драфт колонки: сетка героев карты; solo — крупнее и с пиками всех карт; «На весь экран» — окном, с таблицей серии */
function DraftCard({ n, cur, solo, h }: { n: number; cur: number; solo?: boolean; h: Hints }) {
  const [full, setFull] = useState(false), close = useCallback(() => setFull(false), []), [hl, setHl] = useState<string | null>(null), d = draftOf(n)
  return (
    <FullWindow full={full} onClose={close}>
      <section className={'fd-w fd-draft' + (full ? ' fd-draft--big' : solo ? ' fd-draft--solo' : '')}>
        <div className="fd-w__hd"><MapTag n={n} live={n === cur} /><span className="fd-w__r"><small>драфт</small><span className={'fd-full' + (full ? '' : h.cls('full'))}><FullButton full={full} onChange={(v) => { setFull(v); h.hit('full') }} /></span></span></div>
        <Board d={d} hl={full ? hl : null} onHl={full ? setHl : undefined} />
        <Legend d={d} />
        {full ? <DraftTable upTo={cur} cur={cur} hl={hl} onHl={setHl} /> : solo && <Mini upTo={cur} />}
      </section>
    </FullWindow>
  )
}

/** v4: драфт на месте графика */
export function DraftBig({ n, cur }: { n: number; cur: number }) {
  const [hl, setHl] = useState<string | null>(null), d = draftOf(n)
  return (
    <section className="fd-draft fd-draft--big fd-draft--center">
      <div className="fd-w__hd"><MapTag n={n} live={n === cur} /></div>
      <Board d={d} hl={hl} onHl={setHl} /><Legend d={d} /><DraftTable upTo={cur} cur={cur} hl={hl} onHl={setHl} /><Mini upTo={cur} />
    </section>
  )
}
export const Center = ({ value, onChange, hint, phone }: { value: 'graph' | 'draft'; onChange: (v: 'graph' | 'draft') => void; hint: string; phone?: boolean }) => (
  <Segment className={'fd-center' + (phone ? ' fd-center--phone' : '')} aria-label="Что в центре" value={value} onChange={onChange} options={[{ value: 'graph', label: 'График' }, { value: 'draft', label: 'Драфт', className: hint }]} />
)

/* ── правая колонка ── */
export type SideProps = { variant: Variant; state: MatchState; viewer: Viewer; /** показываем прогнозы */ pred: boolean; /** драфт карты прошёл */ drafted: boolean
  /** карта драфта · текущая */ draftMap: number; cur: number; /** карта для событий */ map?: number; win: Tab | null; onWin: (v: Tab | null) => void; h: Hints }

export function Side({ variant: V, state, viewer, pred, drafted, draftMap, cur, map, win, onWin, h }: SideProps) {
  const facts = factsOf(state), post = state === 'post', [one, setOne] = useState<'pred' | 'facts' | 'draft'>('pred')
  const main = (grow?: boolean) => (pred ? <div className={'fd-pred' + (grow ? ' fd-pred--grow' : '')}><EnginePredictions state={state} link={V === 'v2'} /></div> : post ? <div className="fd-pred"><Mvp state={state} viewer={viewer} icon /></div> : null)
  const draft = (solo?: boolean) => drafted && <DraftCard n={draftMap} cur={cur} solo={solo} h={h} />
  const all = (v: Tab = 'facts') => onWin(v)
  const body = {
    v1: () => <>{main()}<Facts facts={facts} fill={drafted} onAll={all} h={h} />{draft()}</>,
    v2: () => <>
      <div className="fd-sw"><Segment fill aria-label="Правая колонка" value={one} onChange={(v) => { setOne(v); if (v !== 'pred') h.hit('tab-' + v) }} options={[{ value: 'pred', label: post ? 'MVP' : 'Прогнозы' }, { value: 'facts', label: 'Факты', className: h.cls('tab-facts') },
        ...(drafted ? [{ value: 'draft' as const, label: 'Драфт', className: h.cls('tab-draft') }] : [])]} /></div>
      <div className={'fd-solo' + (one === 'pred' ? '' : ' is-off')}>{main()}</div>{one === 'facts' && <Facts facts={facts} onAll={all} h={h} />}<div className={'fd-solo' + (one === 'draft' ? '' : ' is-off')}>{draft(true)}</div></>,
    v3: () => <>{main()}{draft()}</>,
    v4: () => <>{main()}<Facts facts={facts} fill={drafted} onAll={all} h={h} /></>,
    v6: () => <>{main(drafted)}{draft()}</>,
    v7: () => <>{main()}{drafted ? <EventsFacts state={state} map={map} facts={facts} onAll={all} h={h} /> : <Facts facts={facts} onAll={all} h={h} />}{draft()}</>,
    v8: () => <>{main(drafted)}{draft()}</>,
  }[V]()
  return <>
    {win && <SidePanel className="fd-win" title={drafted ? 'События и факты' : 'Факты серии'} sub={drafted ? `Map ${draftMap} · ${name(draftOf(cur).A)} — ${name(draftOf(cur).B)}` : undefined} onClose={() => onWin(null)}>
      {drafted && <EvFacts value={win} onChange={(v) => { onWin(v); if (v === 'facts') h.hit('facts') }} events={eventsCount(state, map)} facts={facts.length} hint={win === 'ev' ? h.cls('facts') : undefined} />}
      {drafted && win === 'ev' ? <Events state={state} n={map} className="fd-ev" /> : <FactList facts={facts} />}
    </SidePanel>}
    <div className={'fd-col' + (win ? ' is-under' : '')}>{body}</div>
  </>
}
