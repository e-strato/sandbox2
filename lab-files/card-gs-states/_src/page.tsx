/** Лаба card-gs-states: карточки подряд по ситуациям из моков GoatScout 0.2.2 (через адаптер ui), направление вида — ?v=1…4 (card.tsx). */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import '@/i18n'
import { toScheduleView } from '@/data/adapters/schedule'
import type { ScheduleView } from '@/engine/schedule/model'
import pack from '../../../../docs/goatscout-delivery/GC-SCHEDULE-CYCLE-01/mock-pack-schedule-v0.2/fixtures.json'
import { LiveCard, V0 } from './card'
import './lab.css'

const CASES: [string, string][] = [
  ['paused', 'Пауза карты · связь в порядке'],
  ['cancelled', 'Отменён без результата · победителя нет'],
  ['technical_forfeit', 'Тех. решение · победитель из данных'],
  ['unknown', 'Неизвестны соперник, формат и дата'],
  ['replacement', 'Замена на матч объявлена · состав ещё старый'],
  ['replacement_applied', 'Замена на матч прошла · состав обновлён'],
  ['standin_applied', 'Стенд-ин на турнир · состав обновлён'],
]
function One({ f }: { f: string }) {
  const v = toScheduleView((pack.fixtures as Record<string, unknown>)[f], pack.entities) as ScheduleView
  if (v.kind === 'loading') return <LiveCard now={0} timezone="Europe/Moscow" status="loading" />
  if (v.kind === 'error') return <LiveCard now={0} timezone="Europe/Moscow" status="error" onRetry={() => {}} />
  if (v.kind !== 'ready') return null
  const s = v.series.find((x) => x.id === v.selectedId) ?? v.series[0]
  return <LiveCard s={s} now={Date.parse(v.now)} timezone={v.timezone} />
}
/** v11: все состояния карточки из моков — до матча, во время, после (дирижёр 14.12) */
const ALL: [string, [string, string][]][] = [
  ['До матча', [
    ['scheduled', 'По расписанию'], ['pre_24h_before', 'Больше суток до старта'], ['pre_24h_at', 'Ровно сутки до старта'], ['pre_24h_after', 'Меньше суток до старта'],
    ['start_delay', 'Задержка старта · новое время известно'], ['waiting_start', 'Ждём старта · время неизвестно'],
    ['postponed', 'Перенесён · новая дата есть'], ['postponed_unknown_date', 'Перенесён · дата уточняется'], ['unknown', 'Неизвестны соперник, формат и дата'],
    ['replacement', 'Замена на матч объявлена'], ['replacement_applied', 'Замена на матч прошла'], ['standin', 'Стенд-ин на турнир объявлен'], ['standin_applied', 'Стенд-ин на турнир — состав обновлён'],
  ]],
  ['Во время матча', [
    ['draft', 'Драфт'], ['live_before_event', 'Идёт · до события'], ['live_after_event', 'Идёт · после события (убийство)'], ['event_feed', 'Идёт · лента событий'],
    ['lead_flip', 'Идёт · смена перевеса'], ['missing_gold', 'Идёт · нет данных о золоте'], ['partial_stats', 'Идёт · часть показателей неизвестна'],
    ['paused', 'Пауза карты · связь в порядке'], ['stale', 'Данные устарели · плашка — у страницы'], ['offline', 'Нет связи · плашка — у страницы'], ['recovered', 'Связь восстановлена'],
    ['between_maps', 'Между картами'], ['map_two', 'Карта 2 · своя карта, события карты 1 не переезжают'],
  ]],
  ['После матча', [
    ['finished', 'Завершён · победитель из данных'], ['cancelled', 'Отменён без результата'], ['technical_forfeit', 'Тех. решение'],
  ]],
  ...(V0 >= 15 ? [['Загрузка и ошибка', [['loading', 'Загрузка · заглушки по форме карточки'], ['error', 'Ошибка · «Повторить»']]] as [string, [string, string][]]] : []),
]
createRoot(document.getElementById('root')!).render(V0 >= 11
  ? <main className="lab-gs">{ALL.map(([g, list]) => <div key={g} className="lab-gs__group"><h1 className="lab-gs__gh">{g} <span className="num">{list.length}</span></h1>
      {list.map(([f, cap]) => <section key={f} className="lab-gs__case"><h2 className="lab-gs__cap">{cap}</h2><One f={f} /></section>)}</div>)}</main>
  : <main className="lab-gs">{CASES.map(([f, cap]) => <section key={f} className="lab-gs__case"><h2 className="lab-gs__cap">{cap}</h2><One f={f} /></section>)}</main>)
