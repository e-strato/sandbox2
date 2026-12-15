/** Лаба tournament-formats (313-4) — групповые форматы на явных данных:
 *  Round Robin — шахматка CrossTable (как группы Universe Ep. 7 в продукте); Swiss — таблица по раундам TableWidget (как TI 2026).
 *  Перенос в ui — GroupStage v4 (данные пропсом вместо ep7Groups / tiSwiss из базы). */
import type { ReactNode } from 'react'
import { TableWidget, CrossTable, type Column } from '@/common/DataTable'
import { DB } from '@/data/db'
import { TableSettings } from '@/common/TableTools'

/** Round Robin: команды в порядке мест, vs — счёт строки против колонки */
export type RRGroup = { name: string; pass: number; /** серии Bo1 — без колонки карт, вместо неё SB (тай-брейк Нойштадтля) */ bo1?: boolean; teams: { team: string; series: string; maps: number[]; sb?: number; /** плашка у имени: «Снялась» */ tag?: string; vs: Record<string, number[]> }[] }

export function RoundRobin({ g, head, info }: { g: RRGroup; head?: ReactNode; info: [string, string][] }) {
  const by = Object.fromEntries(g.teams.map((r) => [r.team, r]))
  return (
    <CrossTable title={g.name}
      head={<span className="info-tip-header"><span>{g.name}</span>{head}<TableSettings info={{ title: g.name, rows: info }} /></span>}
      teams={g.teams.map((r) => ({ id: r.team, tag: r.tag }))} pass={g.pass} toneLook="both" zoneLook="line"
      score={(a, b) => (by[a]?.vs[b] as [number, number] | undefined) ?? null}
      extra={g.bo1 ? [
        { key: 's', label: 'В–П', width: 64, cell: (x) => ({ main: { t: 'wl', w: by[x.id].maps[0], l: by[x.id].maps[1] } }) },
        ...(g.teams.some((r) => r.sb != null) ? [{ key: 'sb', label: 'SB', width: 52, cell: (x: { id: string }) => ({ main: { t: 'num' as const, value: String(by[x.id].sb ?? '—'), main: true } }) }] : []),
      ] : [
        { key: 's', label: 'В–Н–П', width: 72, cell: (x) => ({ main: { t: 'num', value: by[x.id].series } }) },
        { key: 'm', label: 'Карты', width: 64, cell: (x) => ({ main: { t: 'wl', w: by[x.id].maps[0], l: by[x.id].maps[1] } }) },
        { key: 'd', label: '±', width: 52, cell: (x) => { const d = by[x.id].maps[0] - by[x.id].maps[1]; return { main: { t: 'num', value: (d > 0 ? '+' : '') + d, main: true } } } },
      ]} />
  )
}

/** Swiss: по раундам — соперник и счёт; zone — прошла / выбыла / дальше (третий исход, если есть) */
export type SwissTeam = { team: string; place: number; rounds: ({ vs: string; score: number[] } | null)[]; wl: number[]; zone: string; fin: string }

export function Swiss({ title, rows, head, info }: { title: string; rows: SwissTeam[]; head?: ReactNode; info: [string, string][] }) {
  const n = Math.max(...rows.map((r) => r.rounds.length))
  const cols: Column<SwissTeam>[] = [
    { key: 'place', label: '#', width: 44, pin: true, sort: (r) => r.place, cell: (r) => ({ main: { t: 'place', n: r.place }, align: 'center' }) },
    { key: 'team', label: 'Команда', width: 200, pin: true, sort: (r) => r.team.toLowerCase(), cell: (r) => ({ start: { t: 'logo', team: DB().team(r.team)?.id ?? r.team }, main: { t: 'text', text: DB().team(r.team)?.name ?? r.team } }) },
    { key: 'form', label: 'Форма', group: 'Матчи', width: 84, cell: (r) => ({ main: { t: 'form', res: r.rounds.map((m) => (!m ? 'n' : m.score[0] > m.score[1] ? 'w' : 'l')) } }) },
    ...Array.from({ length: n }, (_, i): Column<SwissTeam> => ({
      key: 'r' + i, label: `Раунд ${i + 1}`, group: 'Матчи', width: 76,
      cell: (r) => {
        const m = r.rounds[i]
        if (!m) return { main: { t: 'empty' } }
        return { start: { t: 'logo', team: DB().team(m.vs)?.id ?? m.vs, size: 20 }, main: { t: 'badge', text: `${m.score[0]}:${m.score[1]}`, tone: m.score[0] > m.score[1] ? 'up' : 'down' }, align: 'center' }
      },
    })),
    { key: 's', label: 'В–П', group: 'Итог', sort: (r) => r.wl[0] - r.wl[1], cell: (r) => ({ main: { t: 'wl', w: r.wl[0], l: r.wl[1] } }) },
    { key: 'fin', label: 'Стадия', group: 'Итог', width: 132, cell: (r) => ({ main: { t: 'badge', text: r.fin, tone: r.fin === 'Плей-офф' ? 'up' : 'muted' } }) },
  ]
  const nIn = rows.filter((r) => r.zone === 'in').length, nOut = rows.filter((r) => r.zone === 'out').length
  const zones = [...(nIn ? [{ after: nIn }] : []), ...(nOut ? [{ after: rows.length - nOut }] : [])]
  return <TableWidget title={title} actions={head} info={{ title, rows: info }} rows={rows} columns={cols} rowKey={(r) => r.team} def={{ key: 'place', dir: 1 }}
    zones={{ rowTone: (r) => (r.zone === 'in' ? 'up' : r.zone === 'out' ? 'down' : undefined), zones, zoneLook: 'line' }} />
}
