/** v23 — три игры рядом, все состояния (как v4): строка — одно состояние у Dota 2, CS2 и LoL. Чего у игры не бывает — «Только …» */
import { useSiteSchedule } from '@/engine/schedule/site-data'
import { GROUPS as CS, make as cs } from './cs-data'
import { GROUPS as LOL, make as lol } from './lol-data'
import { gs, real, siteCards } from './dota-data'
import { Cell, mount, type Card } from './show'

const by = (G: { cards: Card[] }[]) => { const all = G.flatMap((g) => g.cards); return (t: string) => { const c = all.find((x) => x.t.startsWith(t)); if (!c) throw new Error('нет примера: ' + t); return c } }
const C = by(CS), L = by(LOL)
type Row = [string, Card | null | undefined, Card | null, Card | null]
const same = (t: string, f: string): Row => [t, gs(t, f), cs(t, f, { stage: 'pre' }), lol(t, f, { stage: 'pre', game: 1 })]
const G = [['Dota 2', 'mock:series:dota2:1'], ['CS2', 'mock:series:cs2:1'], ['League of Legends', 'mock:series:lol:1']] as const
const PRE: Row[] = ([['По расписанию', 'scheduled'], ['Больше суток до старта', 'pre_24h_before'], ['Меньше суток до старта', 'pre_24h_after'], ['Задержка старта', 'start_delay'], ['Ждём старта', 'waiting_start'], ['Перенесён · новая дата есть', 'postponed'], ['Перенесён · дата уточняется', 'postponed_unknown_date'],
  ['Неизвестны соперник, формат и дата', 'unknown'], ['Замена объявлена', 'replacement'], ['Замена прошла', 'replacement_applied'], ['Стенд-ин', 'standin_applied']] as const).map(([t, f]) => same(t, f))

function Page() {
  const x = siteCards(useSiteSchedule()), z = Number(new URLSearchParams(location.search).get('z') || 50) / 100
  const ROWS: [string, Row[]][] = [
    ['До матча', PRE],
    ['Драфт и вето', [
      ['Идёт', x.draft ?? gs('', 'draft'), C('Bo3 идёт'), L('Пики 1 закончены')],
      ['Выбор закончен', null, C('GS-202'), L('GS-213 · Загрузка · распределение')],
      ['Вот-вот начнётся', null, C('После вето до старта'), L('GS-213 · Загрузка · после обмена')]]],
    ['Во время матча', [
      ['Начало', gs('', 'map_two'), C('Inferno началась · 0 : 0'), L('Начало игры')],
      ['Идёт', x.live ?? gs('', 'live_after_event'), C('1 · Раунд 15'), L('GS-214 · Live')],
      ['Идёт · ещё пример', gs('', 'lead_flip'), C('GS-205 · Овертайм'), L('Поздняя')],
      ['Перерыв между половинами', null, C('GS-204'), null],
      ['Пауза', gs('', 'paused'), C('GS-206'), L('GS-215')],
      ['Часть данных не пришла', gs('', 'missing_gold'), C('Часть данных'), L('Часть данных')],
      ['Ждём результат', null, null, L('Ждём результат')],
      ['Между картами', x.between ?? gs('', 'between_maps'), C('GS-208'), L('GS-216')]]],
    ['После матча', [['Завершён', gs('', 'finished'), C('GS-209'), L('GS-217')], same('Отменён', 'cancelled'), same('Техническое решение', 'technical_forfeit')]],
    ['Данные', [same('Загрузка', 'loading'), same('Ошибка', 'error')]],
  ]
  return <main className="lab3" style={{ zoom: z }}>
    <div className="lab3__row lab3__hd">{G.map(([n]) => <h2 key={n}>{n}</h2>)}</div>
    {ROWS.map(([h, rows]) => <section key={h} className="lab3__g"><h3>{h}</h3>
      {rows.map(([t, ...cards]) => <div key={t} className="lab3__row">{cards.map((c, i) => <div key={i} className="lab8__it"><span className="lab3__cap">{t}</span>
        {c ? <Cell c={{ ...(i === 0 && c !== x.live && c !== x.draft && c !== x.between ? real(c, x.live?.s) : c), feed: undefined }} series={G[i][1]} /> : <div className="lab3__na">{t === 'Перерыв между половинами' ? 'Бывает только в CS2' : 'Отдельного вида нет'}</div>}</div>)}</div>)}</section>)}
  </main>
}
mount(<Page />)
