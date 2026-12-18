/** v22 — карточка Dota 2: как в продукте, все состояния */
import { useSiteSchedule } from '@/engine/schedule/site-data'
import { gs, real, siteCards } from './dota-data'
import { Groups, mount, type Card } from './show'
function Page() {
  const x = siteCards(useSiteSchedule())
  return <div className="lab8"><Groups series="mock:series:dota2:1" groups={([
    { h: 'Три основных макета', cards: [x.draft ?? gs('Драфт', 'draft'), x.live ?? gs('Идёт', 'live_after_event'), x.between ?? gs('Перерыв между картами', 'between_maps')] },
    { h: 'Live', cards: [gs('Лента событий', 'event_feed'), gs('Смена перевеса', 'lead_flip'), gs('Карта 2', 'map_two'), gs('Пауза', 'paused'), gs('Нет данных о золоте', 'missing_gold'), gs('Часть показателей неизвестна', 'partial_stats'), { ...gs('Данные устарели · последний кадр на месте', 'live_after_event'), feed: 'stale' }, { ...gs('Нет связи · последний кадр на месте', 'live_after_event'), feed: 'offline' }] },
    { h: 'До матча', cards: [gs('По расписанию', 'scheduled'), gs('Больше суток до старта', 'pre_24h_before'), gs('Меньше суток до старта', 'pre_24h_after'), gs('Задержка старта', 'start_delay'), gs('Ждём старта', 'waiting_start'), gs('Перенесён', 'postponed'), gs('Перенесён · дата уточняется', 'postponed_unknown_date'), gs('Неизвестны соперник, формат и дата', 'unknown'), gs('Замена объявлена', 'replacement'), gs('Замена прошла', 'replacement_applied'), gs('Стенд-ин', 'standin_applied')] },
    { h: 'После матча и общие состояния', cards: [gs('Завершён', 'finished'), { ...gs('Завершён · длинное название, без логотипа', 'finished'), raw: true } as Card, gs('Отменён', 'cancelled'), gs('Техническое решение', 'technical_forfeit'), gs('Загрузка', 'loading'), gs('Ошибка', 'error')] },
  ] as { h: string; cards: Card[] }[]).map((g) => ({ ...g, cards: g.cards.map((c) => (c === x.live || c === x.draft || c === x.between || (c as Card & { raw?: boolean }).raw ? c : real(c, x.live?.s))) }))} /></div>
}
mount(<Page />)
