/** Лаба card-cs-lol v7 — карточка CS2 по ТЗ «Карточка матча CS2» 0.1 (cs2-card.md, 18.12) и макету Никиты в Figma «Cards & Matches (CS, LOL) 17.12».
 *  Карточка — LiveCard v4 из продукта (копия over/), CS2 — cs6.tsx; данные — пример (data.ts). Нажатие на карточку (или Enter) — серия CS2 из пакета GoatScout в прототипе, новой вкладкой. */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import './lab.css'
import { EmptyState } from '@/atoms/EmptyState'
import { LiveCard } from '@/engine/schedule/LiveCard'
import { GROUPS } from './data'

/** все карточки лабы — одна и та же серия, как в ТЗ: ID не меняется от вето до финала */
const SERIES = '../../ui-pages/app.html#/match/' + encodeURIComponent('mock:series:cs2:1')
const open = () => window.open(SERIES, '_blank')
/** связь — плашкой страницы, как на «Матчах»; карточка держит последние значения */
const FEED = { stale: ['Data may be out of date', 'Last update — 18:24'], offline: ['No connection to the source', 'Last update — 18:24'] }

createRoot(document.getElementById('root')!).render(<div className="lab6">{GROUPS.map((g) => <section key={g.h} className="lab6__g"><h2>{g.h}</h2>
  {g.cards.map((c) => <div key={c.t} className="lab6__it"><h3>{c.t}</h3>
    {c.feed && <div className={'lab6__feed is-' + c.feed} role="status"><i /><b>{FEED[c.feed][0]}</b><span>{FEED[c.feed][1]}</span></div>}
    {c.empty ? <div className="lab6__empty"><EmptyState size="lg" title="No matches" /></div>
      : <div onClick={(e) => { if (c.s && !(e.target as HTMLElement).closest('button, a')) open() }} onKeyDown={(e) => { if (c.s && e.key === 'Enter' && (e.target as HTMLElement).classList.contains('live-card')) open() }}>
        <LiveCard s={c.s} now={c.now} timezone={c.timezone} status={c.status} onRetry={() => {}} /></div>}</div>)}</section>)}</div>)
