/** Цвет игры на козле: одно состояние — Dota 2, CS2, LoL подряд */
import { useSiteSchedule } from '@/engine/schedule/site-data'
import { GROUPS as CS } from './cs-data'
import { GROUPS as LOL } from './lol-data'
import { gs, real, siteCards } from './dota-data'
import { Cell, mount, type Card } from './show'
const find = (g: typeof CS, t: string) => g.flatMap((x) => x.cards).find((c) => c.t.startsWith(t) && !c.spoil)!
const ROWS: [string, Card, Card, Card][] = [
  ['Меньше суток до старта', gs('', 'pre_24h_after'), find(CS, 'Меньше суток'), find(LOL, 'Меньше суток')],
  ['Больше суток до старта', gs('', 'pre_24h_before'), find(CS, 'Больше суток'), find(LOL, 'Больше суток')],
  ['Старт вот-вот', gs('', 'scheduled'), find(CS, 'GS-201'), find(LOL, 'GS-210')],
  ['Пауза', gs('', 'paused'), find(CS, 'GS-207'), find(LOL, 'GS-215')],
  ['Перерыв', gs('', 'between_maps'), find(CS, 'GS-208'), find(LOL, 'GS-216')],
  ['Победа', gs('', 'finished'), find(CS, 'GS-209'), find(LOL, 'GS-217')],
  ['Ждём старта', gs('', 'waiting_start'), find(CS, 'Ждём старта'), find(LOL, 'Ждём старта')],
  ['Задержка старта', gs('', 'start_delay'), find(CS, 'Старт задерживается'), find(LOL, 'GS-211')],
  ['Дата уточняется', gs('', 'postponed_unknown_date'), find(CS, 'Перенос · дата'), find(LOL, 'Перенос · дата')],
  ['Идёт', gs('', 'lead_flip'), find(CS, '1 · Раунд 15'), find(LOL, 'GS-214')],
  ['Перенесён', gs('', 'postponed'), CS.flatMap((x) => x.cards).find((c) => c.t === 'Перенос')!, find(LOL, 'GS-218')],
]
function Page() { const live = siteCards(useSiteSchedule()).live?.s
  return <div className="lab8">{ROWS.map(([h, d, c, l]) => <section key={h} className="lab8__g"><h2>{h}</h2><div className="lab8__trio">{[real(d, live), c, l].map((x, i) => <Cell key={i} c={x} series={'mock:series:' + ['dota2', 'cs2', 'lol'][i] + ':1'} />)}</div></section>)}</div> }
mount(<Page />)
