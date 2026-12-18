/** Лаба tournament-formats-2 — остаток задания Никиты «Страница турнира» (tournament-formats.md, 17.12): §3 Gauntlet и Group Battle (?p=lol), §2 правки шести форматов (?p=six), §4 состояния (?p=states).
 *  Подписи над блоками — для нас (по-русски); внутри блоков — тексты продукта. Клетка, пара, строка → окно серии по ID */
import { useState, type ReactNode } from 'react'
import { Widget } from '@/atoms/Widget'
import { Segment } from '@/atoms/Segment'
import { Button } from '@/atoms/Button'
import { Icon } from '@/atoms/Icon'
import { LiveDot } from '@/atoms/LiveDot'
import { Skeleton } from '@/atoms/Skeleton'
import { EmptyState } from '@/atoms/EmptyState'
import { EntityTag } from '@/atoms/EntityTag'
import { CrossTable, TableWidget, type Column } from '@/common/DataTable'
import { Table, HeadCell, Row, Cell } from '@/common/Table'
import { TableSettings } from '@/common/TableTools'
import * as D from './data'
import { href, path, reg, SERIES, type Match } from './core'
import { MatchCard, SeriesDialog, SheetView, useNarrow } from './ui'
import '@/atoms/InfoTip/v1/InfoTip.css'   // .info-tip-header — шапка с переключателем; без него кнопки прилипают к названию (причину ищет Claude-B, 18.12)
import './t2.css'

const It = ({ t, p, children }: { t: string; p?: string; children: ReactNode }) => <section className="t2-it"><h2>{t}</h2>{p && <p>{p}</p>}{children}</section>
const Res = ({ id, children, tone = '' }: { id: string; children: ReactNode; tone?: string }) => <a className={'t2-x num' + tone} href={href(id)}>{children}</a>

/* ── §3 Group Battle ── */
export function GroupBattle() {
  const { ref, narrow } = useNarrow(), [who, setWho] = useState(D.BARON[0]), A = D.gbPts('a'), B = D.gbPts('b'), left = D.gb.filter((x) => x.m.state !== 'done').reduce((n, x) => n + x.pts, 0)
  const lead = A >= B ? 'Group Baron' : 'Group Elder', sure = Math.abs(A - B) > left
  // выход: группа-победитель — 1–2 в плей-офф, 3–5 в плей-ин; другая — 1-е в плей-офф, 2–4 в плей-ин, 5-е — вылет
  const to = (k: 'a' | 'b', i: number) => ((A >= B) === (k === 'a') ? (i < 2 ? 'Playoffs' : 'Play-in') : i < 1 ? 'Playoffs' : i < 4 ? 'Play-in' : 'Out')
  const standing = (k: 'a' | 'b') => (k === 'a' ? D.BARON : D.ELDER).map((t) => ({ t, ...D.gbRow(t) })).sort((x, y) => y.w - x.w || x.l - y.l)
  const tbl = (k: 'a' | 'b') => { const rows = standing(k); type R = (typeof rows)[number]
    const cols: Column<R>[] = [
      { key: 'p', label: '#', width: 40, pin: true, sort: (r) => rows.indexOf(r), cell: (r) => ({ main: { t: 'place', n: rows.indexOf(r) + 1 }, align: 'center' }) },
      { key: 't', label: 'Team', width: 190, pin: true, cell: (r) => ({ start: { t: 'logo', team: r.t }, main: { t: 'text', text: r.t } }) },
      { key: 'wl', label: 'W–L', width: 60, phoneWidth: 48, cell: (r) => ({ main: { t: 'wl', w: r.w, l: r.l } }) },
      { key: 'pts', label: 'Points', width: 64, phoneWidth: 48, cell: (r) => ({ main: { t: 'num', value: r.pts } }) },
      { key: 'to', label: left ? 'If it ended now' : 'Goes to', width: 120, phoneWidth: 96, cell: (r) => { const x = to(k, rows.indexOf(r)); return { main: { t: 'badge', text: x, tone: x === 'Playoffs' ? 'up' : x === 'Out' ? 'down' : 'muted' } } } },
    ]
    return <TableWidget title={k === 'a' ? 'Group Baron' : 'Group Elder'} rows={rows} columns={cols} rowKey={(r) => r.t} def={{ key: 'p', dir: 1 }} /> }
  const cell = (x: D.GB, flip = false) => { const [p, q] = flip ? [x.m.b, x.m.a] : [x.m.a, x.m.b]
    return <Res id={x.m.id} tone={x.m.state === 'live' ? ' is-live' : x.m.state !== 'done' ? '' : p.win ? ' is-w' : ' is-l'}>{x.m.state === 'soon' ? 'Soon' : `${x.m.state === 'live' ? 'Live ' : ''}${p.score}:${q.score}`}</Res> }
  const mine = D.gb.filter((x) => x.a === who || x.b === who)
  return <div ref={ref} className="t2-it">
    <Widget head="line" fluid title="Group Battle" actions={<TableSettings info={{ title: 'Group Battle', rows: [['Who plays', 'Only teams from different groups'], ['Weeks 1–2', 'Bo3, 1 point to the group'], ['Super Week', 'Bo5, 2 points to the group'], ['Winning group', '1–2 → playoffs, 3–5 → play-in'], ['Losing group', '1 → playoffs, 2–4 → play-in, 5 → out']] }} />}>
      <div className="t2-vs"><span><b>Group Baron</b><small>{lead === 'Group Baron' ? (sure ? 'Wins the battle' : 'Leads') : ''}</small></span><strong>{A}<i> : </i>{B}</strong><span><b>Group Elder</b><small>{lead === 'Group Elder' ? (sure ? 'Wins the battle' : 'Leads') : left ? `${left} points still to play` : ''}</small></span></div>
    </Widget>
    <div className="t2-cols">{tbl('a')}{tbl('b')}</div>
    {narrow ? <Widget head="line" fluid title="Series by team"><div className="t2-list">
        <div className="t2-pick"><Segment<string> size="sm" aria-label="Team" value={who} onChange={setWho} options={[...D.BARON, ...D.ELDER].map((t) => ({ value: t, label: D.SHORT[t], title: t }))} /></div>
        <div className="t2-mine">{mine.map((x) => { const op = x.a === who ? x.b : x.a; return <a key={x.m.id} href={href(x.m.id)}><span>{op}{x.pts === 2 ? ' · Super Week' : ''}</span><span className="num">{x.m.state === 'soon' ? 'Soon' : (x.m.state === 'live' ? 'Live ' : '') + (x.a === who ? `${x.m.a.score}:${x.m.b.score}` : `${x.m.b.score}:${x.m.a.score}`)}</span></a> })}</div></div></Widget>
      : <Widget head="line" fluid title="Series" sub="Rows — Baron, columns — Elder"><Table label="Group Battle series" headH={32} minWidth={720}>
        <colgroup><col style={{ width: 200 }} />{D.ELDER.map((t) => <col key={t} />)}</colgroup>
        <thead><tr><HeadCell align="left">Baron / Elder</HeadCell>{D.ELDER.map((t) => <HeadCell key={t}>{t}</HeadCell>)}</tr></thead>
        <tbody>{D.BARON.map((a) => <Row key={a}><Cell spec={{ start: { t: 'logo', team: a }, main: { t: 'text', text: a } }} />{D.ELDER.map((b) => { const x = D.gb.find((y) => y.a === a && y.b === b)!; return <Cell key={b} spec={{ main: { t: 'text', text: cell(x), tag: x.pts === 2 ? '×2' : undefined }, align: 'center' }} /> })}</Row>)}</tbody>
      </Table></Widget>}
  </div>
}

/* ── §2 Round Robin: круг меняет только матрицу ── */
export function RoundRobin() {
  const [lap, setLap] = useState(2), by = new Map(D.rrTable.map((r) => [D.RR[r.i], r]))
  return <div className="t2-it"><CrossTable title="Group stage" teams={D.rrTable.map((r) => ({ id: D.RR[r.i] }))} pass={4} passLabel="Playoffs"
    head={<span className="info-tip-header t2-hd"><span>Group stage</span><Segment<string> size="sm" aria-label="Round" value={String(lap)} onChange={(v) => setLap(+v)} options={[{ value: '1', label: 'Round 1' }, { value: '2', label: 'Round 2' }]} /><TableSettings info={{ title: 'Group stage', rows: [['Format', 'Round Robin, two rounds'], ['Series', 'Bo2 — a 1:1 is a draw'], ['Points', '2:0 — 3, 1:1 — 1'], ['Tie-break', 'Head-to-head maps, then map difference']] }} /></span>}
    score={(a, b) => { const i = D.RR.indexOf(a), j = D.RR.indexOf(b), st = D.rrSt(i, j, lap), [x, y] = st === 'live' ? (i < j ? [1, 0] : [0, 1]) : D.rrSc(i, j, lap); if (st === 'soon') return null; return [x, y, { link: { href: href(D.rrId(i, j, lap)), label: `${a} — ${b}, round ${lap}${st === 'live' ? ', live' : ''}` } }] }}
    extra={[{ key: 's', label: 'W–D–L', width: 76, cell: (x) => { const r = by.get(x.id)!; return { main: { t: 'num', value: `${r.w}–${r.d}–${r.l}` } } } }, { key: 'm', label: 'Maps', width: 64, cell: (x) => { const r = by.get(x.id)!; return { main: { t: 'wl', w: r.mw, l: r.ml } } } },
      { key: 'p', label: 'Points', width: 64, cell: (x) => ({ main: { t: 'num', value: by.get(x.id)!.pts, main: true } }) }]} />
    <p className="t2-note">Matrix — round {lap}. W–D–L, maps and points — total for the whole stage{D.LIVE ? ', finished series only' : ''}. {D.rrTies.join(' ')}</p></div>
}

/* ── §2 Swiss: пороги этапа, стык отдельной колонкой ── */
const SW: Record<D.SwRow['st'], [string, 'up' | 'down' | 'muted' | 'brand']> = { direct: ['Advanced directly', 'up'], decider: ['Plays a decider', 'muted'], wait: ['Through — awaiting the draw', 'up'], out: ['Out', 'down'], play: ['Deciding series', 'muted'] }
export function Swiss({ title, rows, win, lose, info }: { title: string; rows: D.SwRow[]; win: number; lose: number; info: [string, string][] }) {
  const n = Math.max(...rows.map((r) => r.cells.length)), dec = rows.some((r) => r.dec)
  const cols: Column<D.SwRow>[] = [
    { key: 't', label: 'Team', width: 190, pin: true, sort: (r) => rows.indexOf(r), cell: (r) => ({ start: { t: 'logo', team: r.team }, main: { t: 'text', text: r.team } }) },
    ...Array.from({ length: n }, (_, i): Column<D.SwRow> => ({ key: 'r' + i, label: `R${i + 1}`, group: 'Swiss', width: 76, cell: (r) => { const c = r.cells[i]; return c ? { main: { t: 'text', text: <span title={c.vs}><Res id={c.id} tone={c.live ? ' is-live' : c.sc![0] > c.sc![1] ? ' is-w' : ' is-l'}>{c.live && <LiveDot />}{c.sc!.join(':')}</Res></span> }, align: 'center' } : { main: { t: 'empty' } } } })),
    { key: 'wl', label: 'W–L', group: 'Swiss', width: 64, cell: (r) => ({ main: { t: 'wl', w: r.w, l: r.l } }) },
    ...(dec ? [{ key: 'd', label: 'Decider', group: 'After Swiss', width: 190, phoneWidth: 130, cell: (r: D.SwRow) => (r.dec ? { main: { t: 'text' as const, text: <><Res id={r.dec.id} tone={r.dec.live ? ' is-live' : r.dec.sc[0] > r.dec.sc[1] ? ' is-w' : ' is-l'}>{r.dec.live && <LiveDot />}{r.dec.sc.join(':')}</Res> vs {r.dec.vs}</> } } : { main: { t: 'empty' as const } }) }] : []),
    { key: 's', label: 'Status', group: dec ? 'After Swiss' : 'Stage', width: 190, phoneWidth: 170, cell: (r) => { const done = r.dec?.live ? undefined : r.dec, ok = done && done.sc[0] > done.sc[1], x: [string, 'up' | 'down' | 'muted' | 'brand'] = done ? (ok ? ['Playoffs via decider', 'up'] : ['Out in decider', 'down']) : SW[r.st]; return { main: { t: 'badge', text: x[0], tone: x[1] } } } },
  ]
  return <TableWidget title={title} rows={rows} columns={cols} rowKey={(r) => r.team} def={{ key: 't', dir: 1 }} info={{ title, rows: [['Advance', `${win} wins`], ['Out', `${lose} losses`], ...info] }} />
}

/* ── §2 Hybrid ── */
export const HybridGroup = () => <TableWidget title="Group" rows={D.hy} rowKey={(r) => r.team} def={{ key: 'p', dir: 1 }} zones={{ rowTone: (r) => (r.place <= 4 ? 'up' : r.place > 10 ? 'down' : undefined), zones: [{ after: 2 }, { after: 4 }, { after: 10 }], zoneLook: 'line' }}
      info={{ title: 'Group', rows: [['Format', 'Round Robin, 12 teams, Bo1'], ['1–2', 'Upper semifinals'], ['3–4', 'Upper quarterfinals'], ['5–10', 'Last Chance'], ['11–12', 'Out'], ['Replacement', 'PARIVISION withdrew on Jun 2 (visas): results kept, Team Liquid took the spot']] }}
      columns={[{ key: 'p', label: '#', width: 44, pin: true, sort: (r) => r.place, cell: (r) => ({ main: { t: 'place', n: r.place }, align: 'center' }) }, { key: 't', label: 'Team', width: 240, pin: true, cell: (r) => ({ start: { t: 'logo', team: r.team }, main: { t: 'text', text: r.team, sub: r.note } }) },
        { key: 'wl', label: 'W–L', group: 'Group', width: 64, cell: (r) => ({ main: { t: 'wl', w: r.wl[0], l: r.wl[1] } }) }, { key: 'to', label: 'Place leads to', group: 'Group', width: 190, phoneWidth: 148, cell: (r) => ({ main: { t: 'badge', text: r.to, tone: r.tone } }) },
        { key: 'path', label: 'After the group', group: 'Later', width: 420, phoneWidth: 210, cell: (r) => { const l = path('s7', r.team); return l.length ? { main: { t: 'text', text: <span>{l.map((x) => { const me = x.m.a.team === r.team ? x.m.a : x.m.b, op = me === x.m.a ? x.m.b : x.m.a; return <span key={x.id} title={`${x.where} · ${op.team}`}><Res id={x.id} tone={x.m.state === 'live' ? ' is-live' : me.win ? ' is-w' : ' is-l'}>{x.m.state === 'live' && <LiveDot />}{me.score}:{op.score}</Res> </span> })}</span> } } : { main: { t: 'empty' } } } }]} />
function Hybrid() {
  const st: [string, ReactNode][] = [['Group', <HybridGroup key="g" />], ['Last Chance', <SheetView key="l" s={D.s7Last} hideWin={false} />], ['Playoffs', <SheetView key="p" s={D.s7Play} />]]
  const [k, setK] = useState('0')
  return <><div><Segment<string> size="sm" aria-label="Stage" value={k} onChange={setK} options={st.map(([t], i) => ({ value: String(i), label: t }))} /></div>{st[+k][1]}</>
}
const Flow = ({ title, steps }: { title: string; steps: [string, string, string][] }) => <Widget head="line" fluid title={title}><div className="t2-flow">{steps.map(([a, b, c]) => <span key={a}><b>{a}</b><span>{b}</span><span>{c}</span></span>)}</div></Widget>

/* ── §4 состояния ── */
let seq = 0
const X = (where: string, m: Match, win?: string, lose?: string) => { const id = 'st-' + ++seq; const y = { ...m, id }; reg({ id, tour: 'st' + seq, where, m: y, win, lose }); return <MatchCard key={id} m={y} win={win} lose={lose} /> }
const m = D.M
const Pairs = ({ title, children, sub }: { title: string; sub?: ReactNode; children: ReactNode }) => <Widget head="line" fluid title={title}>{sub}<div className="t2-st3">{children}</div></Widget>
const STATES: [string, string, ReactNode][] = [
  ['Участники известны, сетки нет', 'Состав виден, вместо сетки — одна строка.', <Widget key="1" head="line" fluid title="Playoffs"><div className="t2-ban"><Icon name="hourglass" size={16} /><b>Bracket not published yet</b>8 teams, pairs come from the Stage 3 draw</div><div className="t2-teams">{['Team Spirit', 'Team Falcons', 'Team Liquid', 'PARIVISION', 'Aurora Gaming', 'OG', 'Team Yandex', 'GamerLegion'].map((x) => <EntityTag key={x} kind="team" id={x} size="s" plain label={x} />)}</div></Widget>],
  ['Известна одна команда', 'Имя остаётся, на другой стороне — почему пусто.', <Pairs key="2" title="Quarterfinals">{X('Quarterfinals', m('', 'Dec 20 · 15:00', 3, 'Team Spirit', null, undefined, { B: { label: 'Winner of match B' } }))}{X('Quarterfinals', m('', undefined, 3, 'Team Liquid', null, undefined, { B: { label: 'Awaiting the draw' } }))}{X('Quarterfinals', m('', undefined, 3, 'Team Falcons', null, undefined, { B: { label: 'Team will pick the opponent' } }))}{X('Quarterfinals', m('', undefined, 3, 'PARIVISION', null, undefined))}</Pairs>],
  ['Команда выбирает соперника', 'До объявления пары не соединены. Справа — после подтверждения.', <Pairs key="3" title="Round of 16">{X('Round of 16', m('', undefined, 3, 'Team Spirit', null, undefined, { state: 'choose', B: { label: 'Picks from 4 teams' }, A: { seed: 1 }, note: 'Aurora, OG, GamerLegion or 1w' }))}{X('Round of 16', m('', 'Dec 20 · 15:00', 3, 'Team Spirit', null, 'OG', { A: { seed: 1 }, B: { seed: 14 }, note: 'Opponent picked by Team Spirit' }))}</Pairs>],
  ['Матч за посев, на вылет и проход без игры', 'За посев — обе команды продолжают, оба назначения видны до игры.', <Pairs key="4" title="After the groups">{X('Seeding match', m('', 'Nov 24 · 14:00', 3, 'Team Yandex', null, '1w Team', { note: 'Seeding — nobody is out' }), 'semifinals', 'quarterfinals')}{X('Last Chance', m('', 'Nov 24 · 18:00', 3, 'OG', null, 'Aurora Gaming', { note: 'Elimination' }), 'quarterfinals', 'out')}{X('Semifinals', m('', undefined, 3, 'PARIVISION', null, undefined, { A: { tag: 'Bye' }, B: { label: 'Winner of quarterfinal B' }, note: 'PARIVISION starts here without playing' }))}</Pairs>],
  ['Назначена и идёт', 'В Live — счёт серии и номер карты. Времени нет — так и пишем.', <Pairs key="5" title="Swiss · Round 4">{X('Swiss · Round 4', m('', 'Dec 18 · 21:00', 3, 'Team Spirit', null, 'Team Liquid'))}{X('Swiss · Round 4', m('', undefined, 3, 'Team Falcons', null, 'OG'))}{X('Swiss · Round 4', m('', undefined, 3, 'Aurora Gaming', [1, 0], 'PARIVISION', { state: 'live', map: 2, note: 'Records 2–1 and 2–1' }))}</Pairs>],
  ['Сыгран, итог проверяют', 'Счёт на месте, победителя и продвижения ещё нет.', <Pairs key="6" title="Quarterfinals → Semifinals">{X('Quarterfinals', m('', undefined, 3, 'Team Spirit', [2, 1], 'OG', { state: 'confirm' }))}{X('Semifinals', m('', 'Dec 21 · 15:00', 3, 'Team Yandex', null, undefined, { B: { label: 'Winner of match A' } }))}</Pairs>],
  ['Перенос, отмена, техническая победа', 'При отмене победителя нет; у технической — только подтверждённый счёт.', <Pairs key="7" title="Round 2">{X('Round 2', m('', 'Dec 20 · 18:00', 3, 'Team Liquid', null, 'Aurora Gaming', { state: 'postponed', note: 'Was Dec 19 · 15:00' }))}{X('Round 2', m('', undefined, 3, 'Team Falcons', null, 'GamerLegion', { state: 'postponed', note: 'New date to be announced' }))}{X('Round 2', m('', undefined, 3, 'OG', null, '1w Team', { state: 'cancelled', note: 'No result, no winner' }))}{X('Round 2', { ...m('', undefined, 3, 'PARIVISION', null, 'Team Yandex', { state: 'ff', note: 'Team Yandex advance, map score not confirmed' }), b: { team: 'Team Yandex', win: true, tag: 'W' } })}</Pairs>],
  ['Пересев, замена, исправление', 'Меняются только затронутые пары, причина — строкой, сыгранное остаётся.', <Pairs key="8" title="Upper bracket" sub={<div className="t2-ban"><Icon name="swap" size={16} /><b>Bracket updated Jun 2</b>PARIVISION withdrew, Team Liquid took the spot</div>}>{X('Quarterfinals', m('', 'Jun 4 · 15:30', 3, 'Team Falcons', null, 'Team Liquid', { B: { tag: 'Replacement' }, note: 'Was vs Aurora Gaming' }))}{X('Semifinals', m('', undefined, 3, 'BetBoom Team', null, undefined, { B: { label: 'Opponent to be confirmed' }, A: { tag: 'Reseeded' } }))}</Pairs>],
  ['Загрузка', 'Заголовок и каркас сетки на месте.', <Widget key="9" head="line" fluid title="Playoffs"><div className="t2-sk">{[4, 2, 1].map((n) => <span key={n}>{Array.from({ length: n }, (_, i) => <Skeleton key={i} width={200} height={72} />)}</span>)}</div></Widget>],
  ['Обрыв связи', 'Последний результат и время обновления.', <Pairs key="10" title="Semifinals" sub={<div className="t2-ban"><Icon name="wifi-off" size={16} /><b>No connection</b>Last update — 18:24</div>}>{X('Semifinals', m('', undefined, 3, 'Team Spirit', [1, 0], 'Team Liquid', { state: 'live', map: 2 }))}{X('Semifinals', m('', 'Dec 21 · 18:00', 3, 'Team Yandex', null, 'Team Falcons'))}</Pairs>],
  ['Ошибка без данных', '', <Widget key="11" head="line" fluid title="Playoffs"><div className="t2-err"><EmptyState title="Could not load the bracket" /><Button variant="secondary" size="s">Retry</Button></div></Widget>],
  ['Формат не поддержан', 'Подтверждённые матчи списком. Серия без ID — строка без перехода.', <Widget key="12" head="line" fluid title="Triple Elimination"><div className="t2-ban"><Icon name="info-outline" size={16} /><b>Matches by round</b>The bracket for this format is not available</div><div className="t2-list"><div className="t2-mine">
    {(() => { X('Round 1', m('', 'Dec 18', 3, 'Team Spirit', [2, 0], 'OG')); const id = 'st-' + seq; return <a href={href(id)}><span>Round 1 · Team Spirit — OG</span><span className="num">2:0</span></a> })()}
    <a><span>Round 1 · Team Liquid — Aurora Gaming</span><span className="num">—</span></a></div></div></Widget>],
]

const PAGES: Record<string, () => ReactNode> = {
  lol: () => <>
    <It t="Gauntlet" p="LPL Regional Finals: первый номер ждёт победителя. Счёт — пример."><SheetView s={D.gauntlet} stack /></It>
    <It t="Gauntlet · до первого раунда"><SheetView s={D.gauntletBefore} stack /></It>
    <It t="Gauntlet · на ступень длиннее" p="Четыре команды, пустой половины сетки нет."><SheetView s={D.gauntlet4} stack /></It>
    <It t="Group Battle" p="LCK Cup 2026: группы, победы и очки — реальные, счёт серий — пример."><GroupBattle /></It></>,
  six: () => <>
    <It t="Single Elimination" p="Шесть команд, две начинают с полуфинала. Матч за 3-е место включается в настройках примера."><SheetView s={D.se} /></It>
    <It t="Double Elimination" p="TEAM VISION выиграла верхнюю сетку и проиграла гранд-финал. Наведи на команду — подсветится её путь."><SheetView s={D.de} /></It>
    <It t="Double Elimination · старт снизу" p="Четыре команды начинают в нижней сетке без поражений. Пример."><SheetView s={D.deLow} /></It>
    <It t="Round Robin · два круга, Bo2" p="Круг меняет только матрицу, итог — за весь этап. Клик по счёту — серия и вторая встреча пары. Пример."><RoundRobin /></It>
    <It t="Swiss · TI 2026" p="4 победы — проход, 4 поражения — вылет. Spirit и Aurora закончили 3–2, но решающую серию Spirit выиграла, Aurora проиграла."><Swiss title="Swiss" rows={D.swTi} win={4} lose={4} info={[['Series', 'Bo3'], ['3–2 and 2–3', 'Play a decider, it is not part of the Swiss record']]} /></It>
    <It t="Swiss · Worlds 2026" p="Выход при трёх победах подтверждён раньше, чем известен соперник. Пример, шесть строк."><Swiss title="Swiss" rows={D.swLol} win={3} lose={3} info={[['Series', 'Bo1, deciding — Bo3'], ['Next', 'Quarterfinal draw']]} /></It>
    <It t="GSL · BLAST Slam IX" p="Первое место — на посев, второе — в последний шанс. В стыках у команды видна её группа и место."><div className="t2-cols">{D.gsl.map((g) => <SheetView key={g.title} s={g} />)}</div><SheetView s={D.cross} hideWin={false} /></It>
    <It t="Hybrid · BLAST Slam VII" p="У каждого места своя точка входа. Снятие PARIVISION и замена — реальные."><Hybrid /></It>
    <It t="Этапы могут повторяться" p="Один формат может идти несколько раз подряд."><Flow title="DreamLeague S25" steps={[['Group Stage 1', 'Round Robin, Bo2', 'Top teams → Group Stage 2'], ['Group Stage 2', 'Round Robin, Bo2', 'Top teams → Playoffs'], ['Playoffs', 'Elimination bracket', 'Champion']]} />
      <Flow title="Austin Major 2025" steps={[['Stage 1', 'Swiss, 16 teams', '8 → Stage 2'], ['Stage 2', 'Swiss, 8 + 8 invited', '8 → Stage 3'], ['Stage 3', 'Swiss, 8 + 8 invited', '8 → Playoffs'], ['Playoffs', 'Single Elimination, 8 teams', 'Champion']]} /></It></>,
  states: () => <>{STATES.map(([t, p, n]) => <It key={t} t={t} p={p || undefined}>{n}</It>)}</>,
}
console.assert(SERIES.size > 0)
export const BlocksPage = () => <div className="t2">{(PAGES[D.PAGE] ?? PAGES.lol)()}<SeriesDialog /></div>
