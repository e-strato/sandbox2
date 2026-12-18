/** Лаба card-cs-lol v6 — карточка CS2 по ТЗ «Карточка матча CS2» 0.1 (cs2-card.md, 18.12). Карточка — LiveCard v4 из продукта (копия over/), CS2 — cs6.tsx; данные — пример (data.ts) */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import './lab.css'
import { LiveCard } from '@/engine/schedule/LiveCard'
import { GROUPS } from './data'

createRoot(document.getElementById('root')!).render(<div className="lab6">{GROUPS.map((g) => <section key={g.h} className="lab6__g"><h2>{g.h}</h2>
  {g.cards.map((c) => <div key={c.t} className="lab6__it"><h3>{c.t}</h3><LiveCard s={c.s} now={c.now} timezone={c.timezone} status={c.status} onRetry={() => {}} /></div>)}</section>)}</div>)
