/** v0 — девять состояний Марата, один в один с review/timers.png: его порядок, его позы, данные GoatScout как есть */
import { gs } from './dota-data'
import { Cell, mount, type Card } from './show'
const LIST = [['scheduled', 'countdown'], ['pre_24h_before', 'hourglass'], ['pre_24h_before', 'headset'], ['start_delay'], ['waiting_start'], ['postponed'], ['postponed_unknown_date'], ['paused'], ['between_maps']] as const
const cards = LIST.map(([f, goat]): Card => { const c0 = gs(f, f), c = goat === 'headset' ? { ...c0, now: c0.now + 1000 } : c0; return c.s && goat ? { ...c, s: { ...c.s, goat } as Card['s'] } : c })
document.documentElement.classList.add('goat-v0')
mount(<div className="lab8">{cards.map((c) => <div key={c.t} className="lab8__it" data-state={c.t}><Cell c={c} series="mock:series:dota2:1" /></div>)}</div>)
