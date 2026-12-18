/** Все состояния карточки — те же, что в Storybook у LiveCard v4: снимки моков GoatScout; CS2 и LoL — пример (other-games.ts) */
import { gsSeries } from '@/data/fixtures/goatscout'
import { otherGame } from '@/data/fixtures/other-games'
import { LiveCard } from './LiveCard'

type Game = 'dota2' | 'cs2' | 'lol'
type St = { f: string; n: string; game?: Game; spoil?: boolean; live?: boolean; force?: 'hover' | 'focus' }
const GROUPS: [string, St[]][] = [
  ['Идёт', [{ f: 'live_after_event', n: 'Идёт' }, { f: 'lead_flip', n: 'Смена перевеса' }, { f: 'map_two', n: 'Карта 2' }, { f: 'event_feed', n: 'Лента событий' }, { f: 'missing_gold', n: 'Нет данных о золоте' }, { f: 'partial_stats', n: 'Часть показателей неизвестна' },
    { f: 'draft', n: 'Драфт' }, { f: 'paused', n: 'Пауза карты' }, { f: 'between_maps', n: 'Между картами' }]],
  ['LoL', [{ f: 'live_after_event', n: 'Идёт', game: 'lol' }, { f: 'live_after_event', n: 'Идёт · счёт скрыт', game: 'lol', spoil: true }, { f: 'live_after_event', n: 'Идёт · нет данных игры', game: 'lol', live: false }, { f: 'paused', n: 'Пауза', game: 'lol' }, { f: 'between_maps', n: 'Между играми', game: 'lol' }, { f: 'finished', n: 'Завершён', game: 'lol' }]],
  ['CS2', [{ f: 'live_after_event', n: 'Идёт', game: 'cs2' }, { f: 'live_after_event', n: 'Идёт · счёт скрыт', game: 'cs2', spoil: true }, { f: 'live_after_event', n: 'Идёт · нет данных о раундах', game: 'cs2', live: false }, { f: 'paused', n: 'Тактическая пауза', game: 'cs2' }, { f: 'between_maps', n: 'Между картами', game: 'cs2' }, { f: 'scheduled', n: 'До матча', game: 'cs2' }, { f: 'finished', n: 'Завершён', game: 'cs2' }]],
  ['До матча', [{ f: 'scheduled', n: 'По расписанию' }, { f: 'pre_24h_before', n: 'Больше суток' }, { f: 'pre_24h_after', n: 'Меньше суток' }, { f: 'start_delay', n: 'Задержка старта' }, { f: 'waiting_start', n: 'Ждём старта' }, { f: 'postponed', n: 'Перенесён' }, { f: 'postponed_unknown_date', n: 'Перенесён, дата уточняется' },
    { f: 'unknown', n: 'Соперник, формат и дата неизвестны' }, { f: 'replacement', n: 'Замена объявлена' }, { f: 'replacement_applied', n: 'Замена прошла' }, { f: 'standin_applied', n: 'Стенд-ин' }]],
  ['После', [{ f: 'finished', n: 'Завершён' }, { f: 'cancelled', n: 'Отменён без результата' }, { f: 'technical_forfeit', n: 'Тех. решение' }]],
  ['Счёт скрыт', [{ f: 'lead_flip', n: 'Идёт', spoil: true }, { f: 'finished', n: 'Завершён', spoil: true }]],
  ['Служебные', [{ f: 'lead_flip', n: 'Наведение', force: 'hover' }, { f: 'lead_flip', n: 'Фокус', force: 'focus' }, { f: 'loading', n: 'Загрузка' }, { f: 'error', n: 'Ошибка' }]],
]
function Card({ f, game = 'dota2', spoil, live = true, force }: St) {
  const { s: s0, now, timezone, status } = gsSeries(f)
  const s1 = s0 && game !== 'dota2' ? otherGame(s0, game, f === 'paused') : s0, s = s1 && !live ? { ...s1, live: null } : s1
  return <LiveCard s={s} now={now} timezone={timezone} status={status} spoil={spoil} forceState={force} onRetry={() => {}} />
}
export const States = () => <main className="lt-states">{GROUPS.map(([g, L]) => <section key={g} className="lt-group"><h2>{g} <small>{L.length}</small></h2>
  {L.map((x) => <div key={x.n} className="lt-state" data-n={g + ' · ' + x.n}><p>{x.n}</p><Card {...x} /></div>)}</section>)}</main>
