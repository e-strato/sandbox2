/** Все состояния карточки, где у Марата есть козёл: снимки пакета GoatScout, настоящая карточка матча */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import { gsSeries } from '@/data/fixtures/goatscout'
import { LiveCard } from '@/engine/schedule/LiveCard'
const H = 3600000
const L: [fixture: string, before?: number][] = [['scheduled', 5 * H], ['scheduled', 30 * H], ['scheduled', H / 2], ['start_delay'], ['waiting_start'], ['postponed'], ['postponed_unknown_date'], ['paused'], ['between_maps']]
const CARDS = L.map(([f, before], i) => { const { s, now, timezone, status } = gsSeries(f), start = s?.start.known ? Date.parse(s.start.value) : now
  return <LiveCard key={i} s={s} now={before ? start - before : now} timezone={timezone} status={status} /> })
createRoot(document.getElementById('root')!).render(<main style={{ display: 'grid', gap: 'var(--layout-widget-gap)', padding: 'var(--space-32)' }}>{CARDS}</main>)
