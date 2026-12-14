/** v4 (дирижёр 15.12): три колонки — Dota 2 | CS2 | LoL, в каждой все состояния карточки; строка — одно состояние у всех игр.
 *  Состояния — снимки моков GoatScout 0.2.2 через адаптер ui; у CS2 и LoL серия та же, команды и игроки — свои (база лабы),
 *  «идёт» — ‼️ пример лабы (data.ts): раундов и игр LoL во входе нет. Чего у игры не бывает (драфт, график золота) — «только Dota 2». */
import { toScheduleView } from '@/data/adapters/schedule'
import type { ScheduleView, SeriesView, TeamRef, PlayerRef } from '@/engine/schedule/model'
import { DB } from '@/data/db'
import pack from '../../../../docs/goatscout-delivery/GC-SCHEDULE-CYCLE-01/mock-pack-schedule-v0.2/fixtures.json'
import { LiveCard, type Game } from './card3'
import { CS, LOL } from './data'

type G = 'dota2' | 'cs2' | 'lol'
const ROWS: [string, [string, string, G[]?][]][] = [
  ['До матча', [['scheduled', 'По расписанию'], ['pre_24h_before', 'Больше суток до старта'], ['pre_24h_after', 'Меньше суток до старта'], ['start_delay', 'Задержка старта'], ['waiting_start', 'Ждём старта'],
    ['postponed', 'Перенесён · новая дата есть'], ['postponed_unknown_date', 'Перенесён · дата уточняется'], ['unknown', 'Неизвестны соперник, формат и дата'],
    ['replacement', 'Замена на матч объявлена'], ['replacement_applied', 'Замена на матч прошла'], ['standin_applied', 'Стенд-ин на турнир']]],
  ['Во время матча', [['draft', 'Драфт', ['dota2']], ['live_after_event', 'Идёт'], ['lead_flip', 'Идёт · смена перевеса', ['dota2']], ['missing_gold', 'Идёт · нет данных о золоте', ['dota2']],
    ['paused', 'Пауза'], ['between_maps', 'Между картами'], ['map_two', 'Карта 2', ['dota2']]]],
  ['После матча', [['finished', 'Завершён'], ['cancelled', 'Отменён без результата'], ['technical_forfeit', 'Тех. решение']]],
  ['Данные', [['loading', 'Загрузка'], ['error', 'Ошибка · «Повторить»']]],
]
const GAMES: { id: G; name: string }[] = [{ id: 'dota2', name: 'Dota 2' }, { id: 'cs2', name: 'CS2' }, { id: 'lol', name: 'League of Legends' }]

/** серия моков → та же серия в другой игре: команды, турнир, игроки — свои; ID карт и победители — по новым командам */
function retarget(s: SeriesView, g: G): SeriesView {
  if (g === 'dota2') return s
  const d = g === 'cs2' ? CS : LOL, D = DB()
  const team = (k: 0 | 1): TeamRef => { const id = d.teams[k].id; return { id, name: d.teams[k].name, logo: D.url(D.team(id)?.logo) ?? null } }
  const ids = s.teams.map((x) => (x.known ? x.value.id : '')), T = [team(0), team(1)]
  const swap = (id: string) => (id === ids[0] ? T[0] : id === ids[1] ? T[1] : null)
  const pl = (p: PlayerRef): PlayerRef => { const m = /:([ab]):(\d)/.exec(p.id); if (!m) return p; const k = m[1] === 'a' ? 0 : 1, n = Number(m[2]) - 1; const nick = d.players[k][n] ?? p.nick; return { id: nick.toLowerCase(), nick, photo: null } }
  return {
    ...s, discipline: g, tournament: { known: true, value: { id: 'lab-' + g, name: d.tour, tier: 1, logo: null } }, stage: { known: true, value: d.stage },
    teams: s.teams.map((x, k) => (x.known ? { known: true, value: T[k] } : x)) as SeriesView['teams'],
    roster: s.roster.known ? { known: true, value: s.roster.value.map((r) => ({ ...r, team: swap(r.team)?.id ?? r.team, player: pl(r.player), sub: r.sub && { ...r.sub, from: pl(r.sub.from), to: { ...r.sub.to, nick: r.sub.kind === 'standin' ? 'Ace' : 'Ghost' } } })) } : s.roster,
    maps: s.maps?.map((m) => ({ ...m, winner: m.winner.known ? { known: true, value: swap(m.winner.value.id) ?? m.winner.value } : m.winner })) ?? null,
    phase: s.phase.kind === 'forfeit' ? { ...s.phase, winner: swap(s.phase.winner.id) ?? s.phase.winner } : s.phase.kind === 'finished' && s.phase.winner.known ? { ...s.phase, winner: { known: true, value: swap(s.phase.winner.value.id) ?? s.phase.winner.value } } : s.phase,
    form: {}, facts: [], map: null,
  }
}
function Cell({ f, g }: { f: string; g: G }) {
  const v = toScheduleView((pack.fixtures as Record<string, unknown>)[f], pack.entities) as ScheduleView
  if (v.kind === 'loading') return <LiveCard now={0} timezone="Europe/Moscow" status="loading" />
  if (v.kind === 'error') return <LiveCard now={0} timezone="Europe/Moscow" status="error" onRetry={() => {}} />
  if (v.kind !== 'ready') return null
  const s0 = v.series.find((x) => x.id === v.selectedId) ?? v.series[0], s = retarget(s0, g)
  const live = s.phase.kind === 'live', paused = f === 'paused'
  const game: Game | null = g === 'cs2' ? { kind: 'cs', maps: CS.maps, sideA: CS.sideA, money: CS.money, kd: CS.kd, paused }
    : g === 'lol' ? { kind: 'lol', game: LOL.game, minute: LOL.minute, kills: LOL.kills, side: LOL.side, paused } : null
  // у CS2 и LoL в «идёт» счёт серии — из примера (карта / игра уже не первая)
  const s2 = live && g === 'cs2' ? { ...s, score: { known: true as const, value: [1, 0] as [number, number] } } : live && g === 'lol' ? { ...s, score: { known: true as const, value: LOL.series } } : s
  return <LiveCard s={s2} now={Date.parse(v.now)} timezone={v.timezone} game={game} />
}

export function Page4() {
  // масштаб (ось «Масштаб» в настройках примера): карточки — свои 1376, страница целиком меньше; по умолчанию 1/2 (дирижёр 15.12: «в 2 раза», прокрутка вбок остаётся)
  const z = Number(new URLSearchParams(location.search).get('z') || 50) / 100
  return <main className="lab-cols" style={{ zoom: z }}>
    <div className="lab-cols__row lab-cols__hd">{GAMES.map((g) => <h2 key={g.id} className="lab-gs__gh">{g.name}</h2>)}</div>
    {ROWS.map(([grp, rows]) => <section key={grp} className="lab-cols__grp">
      <h3 className="lab-cols__grp-h">{grp}</h3>
      {rows.map(([f, cap, only]) => <div key={f} className="lab-cols__row">{GAMES.map((g) => <div key={g.id} className="lab-gs__case">
        <span className="lab-gs__cap">{cap}</span>
        {!only || only.includes(g.id) ? <Cell f={f} g={g.id} /> : <div className="lab-cols__na">Только {GAMES.filter((x) => only.includes(x.id)).map((x) => x.name).join(', ')}</div>}
      </div>)}</div>)}
    </section>)}
  </main>
}
