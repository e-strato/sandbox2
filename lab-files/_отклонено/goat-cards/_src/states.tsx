/** Все состояния карточки матча с козлом Марата: v4 — Dota 2, v5 — CS2, v6 — LoL (игра — в data-game страницы). «Настройки примера»: чьи данные */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import { gsSeries, gsView } from '@/data/fixtures/goatscout'
import { otherGame } from '@/data/fixtures/other-games'
import { DB } from '@/data/db'
import { LiveCard } from '@/engine/schedule/LiveCard'
import type { SeriesView } from '@/engine/schedule/model'
const q = new URLSearchParams(location.search), H = 3600000
// v4–v6 — по версии на игру (игра — в data-game страницы), v3 — игра в «Настройках примера»
const FIXED = document.body.dataset.game, GAME = (['cs2', 'lol'] as const).find((x) => x === (FIXED ?? q.get('game'))) ?? 'dota2', OURS = q.get('data') !== 'gs'
/** [подпись, снимок GoatScout, за сколько до старта, особое] — все состояния карточки (пакет моков 0.2.2 + скрытый счёт, загрузка, ошибка) */
type Row = [label: string, fixture: string, opt?: { before?: number; spoil?: boolean; noLive?: boolean; only?: 'dota2' | 'lol' }]
const GROUPS: [string, Row[]][] = [
  ['До матча', [['Больше суток', 'scheduled', { before: 30 * H }], ['Сегодня', 'scheduled', { before: 5 * H }], ['Меньше часа', 'scheduled', { before: H / 2 }], ['Задержка старта', 'start_delay'], ['Ждём старта', 'waiting_start'], ['Перенесён', 'postponed'], ['Перенесён, даты нет', 'postponed_unknown_date'], ['Соперник и дата неизвестны', 'unknown'],
    ['Замена объявлена', 'replacement'], ['Замена прошла', 'replacement_applied'], ['Стенд-ин объявлен', 'standin'], ['Стенд-ин в составе', 'standin_applied']]],
  ['Идёт', [['Драфт', 'draft', { only: 'dota2' }], ['Идёт карта', 'event_feed'], ['Перевес сменился', 'lead_flip', { only: 'dota2' }], ['Вторая карта', 'map_two', { only: 'dota2' }], ['Нет данных о золоте', 'missing_gold', { only: 'dota2' }], ['Нет данных о карте', 'event_feed', { noLive: true }], ['Пауза', 'paused'], ['Данные устарели', 'stale'], ['Связи нет', 'offline'], ['Перерыв между картами', 'between_maps']]],
  ['После матча', [['Завершён', 'finished'], ['Завершён, счёт скрыт', 'finished', { spoil: true }], ['Техническое поражение', 'technical_forfeit'], ['Отменён', 'cancelled']]],
  ['Служебные', [['Загрузка', 'loading'], ['Ошибка', 'error']]],
]
type Side = { id: string; name: string; logo: string | null }
/** подменить команды серии везде: в счёте карт, составе, карте */
function cast(s: SeriesView, to: [Side, Side]): SeriesView {
  let t = JSON.stringify(s)
  s.teams.forEach((x, i) => { if (x.known) t = t.replaceAll(JSON.stringify(x.value.id), JSON.stringify(to[i].id)).replaceAll(JSON.stringify(x.value.name), JSON.stringify(to[i].name)) })
  // ссылка на команду встречается и в победителе карты — логотип меняем и там
  const n = JSON.parse(t, (_, v) => { const k = v && typeof v === 'object' && 'logo' in v && to.find((x) => x.id === v.id); return k || v }) as SeriesView
  return { ...n, teams: n.teams.map((x, i) => (x.known ? { known: true, value: to[i] } : x)) as SeriesView['teams'] }
}
const base = (id: string, name: string): Side => ({ id, name, logo: DB().url((DB().team(id) as { logo?: string } | undefined)?.logo ?? null) ?? null })
const NICKS = [['Satanic', 'No[o]ne-', 'Noticed', 'Dukalis', '9Class'], ['Yatoro', 'Larl', 'Collapse', 'rue', 'not_me']]
/** ник из наших — с фото из базы; запасной из моков — «Ghost» */
const face = (p: { id: string; nick: string; photo: string | null }) => { const nick = NICKS.flat().includes(p.nick) ? p.nick : 'Ghost'; return { id: nick.toLowerCase(), nick, photo: null } }
/** Наш матч: PARIVISION — Team Spirit на The International 2026, состояние — из снимка GoatScout */
function ours(s00: SeriesView): SeriesView {
  // ники моков «A-Player-1…» → наши: первая буква — команда, цифра — место
  const s0 = JSON.parse(JSON.stringify(s00), (k, v) => { const m = k === 'nick' && typeof v === 'string' && /^([AB])-Player-(\d)/.exec(v); return m ? NICKS[m[1] === 'A' ? 0 : 1][Number(m[2]) - 1] ?? v : v }) as SeriesView
  const two = [base('parivision', 'PARIVISION'), base('team-spirit', 'Team Spirit')] as [Side, Side], s = cast(s0, two)
  return { ...s, tournament: { known: true, value: { id: 'ti-2026', name: 'The International 2026', tier: 1, logo: null } }, stage: { known: true, value: 'Полуфинал верхней сетки' }, facts: [],
    roster: s.roster.known ? { known: true, value: s.roster.value.map((x) => ({ ...x, player: face(x.player), sub: x.sub && { ...x.sub, from: face(x.sub.from), to: face(x.sub.to) } })) } : s.roster,
    map: s.map && { ...s.map, events: s.map.events.map((e) => ({ ...e, text: null })) as typeof s.map.events } }
}
const MOCK = { cs2: ['Quartz CS', 'Cobalt CS'], lol: ['Orchid LoL', 'Cedar LoL'] }
function card([label, f, o = {}]: Row) {
  const { s: s0, now, timezone, status } = gsSeries(f), v = gsView(f), start = s0?.start.known ? Date.parse(s0.start.value) : now
  const s1 = !s0 ? s0 : GAME === 'dota2' ? (OURS ? ours(s0) : s0) : OURS ? otherGame(s0, GAME, f === 'paused')
    : { ...cast(otherGame(s0, GAME, f === 'paused'), MOCK[GAME].map((name, k) => ({ id: 'mock:' + k, name, logo: null })) as [Side, Side]), roster: { known: false as const }, tournament: s0.tournament, stage: s0.stage }
  const s = s1 && o.noLive ? { ...s1, map: null, live: null } : s1
  return <section key={label}><p style={{ margin: '0 0 var(--space-4)', font: 'var(--type-caption-1)', color: 'var(--c-text-3)' }}>{label}</p>
    <LiveCard s={s} now={o.before ? start - o.before : now} timezone={timezone} status={status} spoil={o.spoil} feed={v.kind === 'ready' ? v.feed.kind : 'fresh'} onRetry={() => {}} /></section>
}
const CARDS = GROUPS.map(([name, rows]) => <section key={name} style={{ display: 'grid', gap: 'var(--space-16)' }}><h2 style={{ margin: 0, font: 'var(--type-title-3)', color: 'var(--c-text)' }}>{name}</h2>{rows.filter((x) => !x[2]?.only || x[2].only === GAME).map(card)}</section>)
;(window as unknown as { LAB: unknown }).LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
  axes: () => [...(FIXED ? [] : [{ key: 'game', name: 'Игра', value: GAME, options: [{ v: 'dota2', label: 'Dota 2' }, { v: 'cs2', label: 'CS2' }, { v: 'lol', label: 'LoL' }] }]),
    { key: 'data', name: 'Данные', value: OURS ? 'ours' : 'gs', options: [{ v: 'ours', label: 'Наши' }, { v: 'gs', label: 'GoatScout' }] }],
  set(k: string, x: string) { q.set(k, x); location.search = '?' + q }, toggles: () => [], toggle() {}, caption: () => '' }
createRoot(document.getElementById('root')!).render(<main style={{ display: 'grid', gap: 'var(--space-40)', padding: 'var(--space-32)' }}>{CARDS}</main>)
