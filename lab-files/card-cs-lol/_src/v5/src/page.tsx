/** Лаба card-cs-lol v5 (задача Никиты 17.12, Figma «Cards & Matches (CS, LOL) 17.12»): карточка CS2 из продукта (LiveCard v4, копия _src/v5/over) —
 *  во время карты: «Раунды · $ · Закупка», у игроков оружие и K/D/A, справа график экономики; до карты: вето Bo1 / Bo3 / Bo5 — идёт и закончено.
 *  Данные CS2 — пример (other-games.ts, копия _src/v5/over): во входе GoatScout у CS2 только уровень серии. */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import './lab.css'
import { gsSeries } from '@/data/fixtures/goatscout'
import { otherGame, csVeto } from '@/data/fixtures/other-games'
import { LiveCard } from '@/engine/schedule/LiveCard'
import type { SeriesView } from '@/engine/schedule/model'

function card(name: string, f: (s: SeriesView) => SeriesView) {
  const { s, now, timezone, status } = gsSeries(name)
  if (!s) return null
  return <LiveCard s={f(otherGame(s, 'cs2'))} now={now} timezone={timezone} status={status} onRetry={() => {}} />
}
const ids = (s: SeriesView) => s.teams.map((x) => (x.known ? x.value.id : '')) as [string, string]
const veto = (bo: 1 | 3 | 5, done: number) => (s: SeriesView) => ({ ...s, bestOf: { known: true as const, value: bo }, veto: csVeto(ids(s)[0], ids(s)[1], bo, done) }) as SeriesView
const ROWS: [string, string, (s: SeriesView) => SeriesView][] = [
  ['Идёт · Map 1 · раунд 17 — экономика, оружие, K/D/A, график', 'live_after_event', (s) => s],
  ['Вето · Bo3 · идёт, ход 5 — FaZe банит', 'draft', veto(3, 4)],
  ['Вето · Bo3 · закончено — решающая Nuke', 'draft', veto(3, 6)],
  ['Вето · Bo1 · идёт, ход 4', 'draft', veto(1, 3)],
  ['Вето · Bo1 · закончено — играют Nuke', 'draft', veto(1, 6)],
  ['Вето · Bo5 · закончено — четыре пика и решающая', 'draft', veto(5, 6)],
]
function Page() {
  return <div className="lab5">{ROWS.map(([t, n, f]) => <section key={t} className="lab5__it"><h3 className="lab5__h">{t}</h3>{card(n, f)}</section>)}</div>
}
createRoot(document.getElementById('root')!).render(<Page />)
