/** Лаба «(A) Матч Доты — мёртвые игроки» (дирижёр 09.12: «странное выделение со скруглением — нужно ли? может, как золото, выделять мёртвых?»).
 *  Блок команд движка (MapTeams v2) как на странице матча, момент с погибшими (29′, четверо); вариант — ?d= (класс на обёртке, стили — dead.css). Ползунок — момент наведения на график. */
import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import { MapTeams as MapTeamsUi } from '@/engine/match/MapTeams/v2/MapTeams'   // варианты v0–v7 — от v2 (index с 09.12 → v3)
import { MapTeams as MapTeamsX } from './MapTeamsX'
import { MAP_OF_STATE } from '@/match/data/gold'
import './dead.css'

const q = new URLSearchParams(location.search), D = q.get('d') ?? 'a', M0 = +(q.get('m') ?? 1740)
function Page() {
  const end = MAP_OF_STATE.live.t
  const [m, set] = useState<number>(q.get('play') === '1' ? 1500 : M0)
  // v7+: ?play=1 — момент сам идёт вперёд (20 с игры в секунду, круг 25′–32′), чтобы гибель происходила на глазах и была видна вспышка
  const play = q.get('play') === '1'
  useEffect(() => { if (!play) return; const id = setInterval(() => set((x) => (x >= 1920 ? 1500 : x + 2)), 100); return () => clearInterval(id) }, [play])
  return (
    <div className={'dd dd--' + D + (D === 'v8' ? ' dd--v8' : '')}>
      <input className="dd__range" type="range" aria-label="Момент, секунда игры" min={0} max={end} value={m} onChange={(e) => set(+e.target.value)} />
      {D === 'v8' ? <MapTeamsX state="live" moment={m} now={2010} /> : <MapTeamsUi state="live" moment={m} now={2010} />}
    </div>)
}
createRoot(document.getElementById('root')!).render(<Page />)
