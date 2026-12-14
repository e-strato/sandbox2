/** Лаба card-spoiler: карточки подряд по снимкам моков GoatScout 0.2.2 (через адаптер ui), настройка «Скрывать счёт» включена; вариант — ?v=1…3 (card.tsx). */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import '@/i18n'
import { toScheduleView } from '@/data/adapters/schedule'
import type { ScheduleView } from '@/engine/schedule/model'
import pack from '../../../../docs/goatscout-delivery/GC-SCHEDULE-CYCLE-01/mock-pack-schedule-v0.2/fixtures.json'
import { LiveCard } from './card'
import './lab.css'

const CASES: [string, string][] = [
  ['live_after_event', 'Идёт · счёт серии 0:0, убийства, золото'], ['lead_flip', 'Идёт · смена перевеса на графике'], ['event_feed', 'Идёт · лента событий'],
  ['paused', 'Пауза карты'], ['between_maps', 'Между картами · кто взял Map 1'], ['map_two', 'Карта 2 · счёт серии 1:0'],
  ['finished', 'Завершён · победитель и счёт'], ['technical_forfeit', 'Тех. решение · победитель'],
]
function One({ f }: { f: string }) {
  const v = toScheduleView((pack.fixtures as Record<string, unknown>)[f], pack.entities) as ScheduleView
  if (v.kind !== 'ready') return null
  const s = v.series.find((x) => x.id === v.selectedId) ?? v.series[0]
  return <LiveCard s={s} now={Date.parse(v.now)} timezone={v.timezone} />
}
createRoot(document.getElementById('root')!).render(<main className="lab-gs">{CASES.map(([f, cap]) => <section key={f} className="lab-gs__case"><h2 className="lab-gs__cap">{cap}</h2><One f={f} /></section>)}</main>)
