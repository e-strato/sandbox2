/** Лаба card-cs-lol: карточки CS2 и LoL подряд (идёт / завершён) рядом с Dota для сравнения; вариант правой части CS — ?v=1…3 (card.tsx). ‼️ данные — пример (data.ts). */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import '@/i18n'
import { CsCard, LolCard, V } from './card'
import { Page4 } from './page4'
import { CS, CS_DONE, LOL, LOL_DONE } from './data'
import './lab.css'

const CASES: [string, JSX.Element][] = [
  ['CS2 · идёт · Map 2 Mirage, раунд 17', <CsCard d={CS} />], ['CS2 · завершён · 2:1 по картам', <CsCard d={CS_DONE} />],
  ['LoL · идёт · игра 3, счёт серии 1:1', <LolCard d={LOL} />], ['LoL · завершён · 3:1', <LolCard d={LOL_DONE} />],
]
createRoot(document.getElementById('root')!).render(V === 4 ? <Page4 /> : <main className="lab-gs">{CASES.map(([cap, el]) => <section key={cap} className="lab-gs__case"><h2 className="lab-gs__cap">{cap}</h2>{el}</section>)}</main>)
