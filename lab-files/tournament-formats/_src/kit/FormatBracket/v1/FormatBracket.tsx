/** Лаба tournament-formats (313-4) — сетка любого формата на явных данных: Single Elimination, Double Elimination, GSL-группа.
 *  Вид — как Bracket v5 продукта (классы и CSS те же: карточка матча, буква A–Z, «откуда упала», линии пути победителя),
 *  но схема не зашита: ряды (верхняя / нижняя сетка, одна сетка) → раунды → матчи; у матча feeds — откуда пришли стороны.
 *  Перенос в ui — Bracket v6 (схема из данных вместо SCHEME на 8 команд). */
import { useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Widget } from '@/atoms/Widget'
import { EntityTag } from '@/atoms/EntityTag'
import { TableSettings, FullButton, FullFrame } from '@/common/TableTools'
import { teamName } from '@/data/format'
import '@/engine/tournament/Bracket/v5/Bracket.css'
import './FormatBracket.css'

export type Feed = [string, 'w' | 'l']
export type FSide = { team?: string; label?: string; score?: number; win?: boolean }
export type FMatch = { id: string; a: FSide; b: FSide; state: 'done' | 'live' | 'soon' | 'tbd'; when?: string; bo?: number; /** откуда стороны: победитель / проигравший матча id */ feeds?: [Feed?, Feed?]
  /** v2: преимущество в карту (гранд-финал) — у стороны a или b; счёт — как у Liquipedia, с этой картой */ adv?: 'a' | 'b' }
export type FRound = { name: string; matches: FMatch[]; /** колонка сетки (с 0); по умолчанию — по порядку */ col?: number }
export type FRow = { label?: string; rounds: FRound[] }
export type FBracket = { rows: FRow[]; /** гранд-финал / финал — отдельной колонкой справа по центру рядов */ final?: FRound; /** матч за 3-е место — под финалом */ third?: FRound }

type Side = FSide & { from?: string }
type M = FMatch & { letter: string; A: Side; B: Side }

export type FormatBracketProps = { title: string; data: FBracket; info: [string, string][]; head?: ReactNode; /** шире карточка — 16+ команд */ dense?: boolean }

export function FormatBracket({ title, data, info, head, dense }: FormatBracketProps) {
  const [hl, setHl] = useState<string | null>(null)
  const [full, setFull] = useState(false)
  const { rows, final, third, lines, ncol } = useMemo(() => prepare(data), [data])
  const box = useRef<HTMLDivElement>(null)
  const [paths, setPaths] = useState<string[]>([])
  const [size, setSize] = useState({ w: 0, h: 0 })
  useLayoutEffect(() => {
    const el = box.current; if (!el) return
    const draw = () => {
      const o = el.getBoundingClientRect(), at = (id: string) => el.querySelector<HTMLElement>(`[data-m="${id}"]`)?.getBoundingClientRect()
      setSize({ w: el.scrollWidth, h: el.scrollHeight })
      setPaths(lines.flatMap(([from, to]) => {
        const a = at(from), b = at(to); if (!a || !b) return []
        const x1 = a.right - o.left, y1 = a.top + a.height / 2 - o.top, x2 = b.left - o.left, y2 = b.top + b.height / 2 - o.top, mx = x2 - 12
        return [`M${x1} ${y1} H${mx} V${y2} H${x2}`]
      }))
    }
    draw()
    const ro = new ResizeObserver(draw); ro.observe(el)
    return () => ro.disconnect()
  }, [lines])
  const col = (r: { name: string; matches: M[] }, key: string, style: React.CSSProperties, pre = '') => (
    <div className="bracket__col" key={key} style={style}>
      <div className="bracket__rn">{pre && <b>{pre} · </b>}{r.name}</div>
      <div className="bracket__ms">{r.matches.map((m) => <Match key={m.id} m={m} hl={hl} setHl={setHl} />)}</div>
    </div>
  )
  const nrow = rows.length
  const W = dense ? 152 : 168
  return (
    <FullFrame full={full} onClose={() => setFull(false)}>
      <Widget head="line" fluid title={title} actions={<>{head}<TableSettings info={{ title, rows: info }} /><FullButton full={full} onChange={setFull} /></>}>
        <div className="bracket__scroll">
          <div className="bracket fbr" ref={box} style={{ gridTemplateColumns: `repeat(${ncol}, ${W}px)${final ? ' 180px' : ''}`, gridTemplateRows: `repeat(${nrow}, auto)` }}>
            <svg className="bracket__lines" width={size.w} height={size.h} aria-hidden="true">{paths.map((p, i) => <path key={i} d={p} />)}</svg>
            {rows.map((row, ri) => row.rounds.map((r, i) => col(r, `r${ri}-${i}`, { gridRow: ri + 1, gridColumn: (r.col ?? i) + 1 }, row.label)))}
            {final && (
              <div className="bracket__gf fbr__gf" style={{ gridColumn: ncol + 1, gridRow: `1 / ${nrow + 1}` }}>
                {col(final, 'gf', {})}
                {third && <div className="fbr__third">{col(third, 'third', {})}</div>}
              </div>
            )}
          </div>
        </div>
      </Widget>
    </FullFrame>
  )
}

/** Буквы A–Z по порядку рядов и раундов, финал — последним; «откуда упала» и линии — из feeds */
function prepare(d: FBracket) {
  const all: FMatch[] = [...d.rows.flatMap((r) => r.rounds.flatMap((x) => x.matches)), ...(d.final?.matches ?? []), ...(d.third?.matches ?? [])]
  const letter: Record<string, string> = Object.fromEntries(all.map((m, i) => [m.id, String.fromCharCode(65 + i)]))
  const side = (s: FSide, f?: Feed): Side => ({ ...s, from: f && f[1] === 'l' ? letter[f[0]] : undefined })
  const mk = (m: FMatch): M => ({ ...m, letter: letter[m.id], A: side(m.a, m.feeds?.[0]), B: side(m.b, m.feeds?.[1]) })
  const rd = (r: FRound) => ({ ...r, matches: r.matches.map(mk) })
  const lines: [string, string][] = all.flatMap((m) => (m.feeds ?? []).filter((f): f is Feed => !!f && f[1] === 'w').map((f) => [f[0], m.id] as [string, string]))
  const ncol = Math.max(...d.rows.map((r) => Math.max(...r.rounds.map((x, i) => (x.col ?? i) + 1))))
  return { rows: d.rows.map((r) => ({ ...r, rounds: r.rounds.map(rd) })), final: d.final && rd(d.final), third: d.third && rd(d.third), lines, ncol }
}

type MP = { m: M; hl: string | null; setHl: (l: string | null) => void }
function Match({ m, hl, setHl }: MP) {
  return (
    <div className="bracket-mw">
      <Letter l={m.letter} hl={hl} setHl={setHl} />
      <div className={`bracket-m bracket-m--${m.state}${hl === m.letter ? ' bracket-m--hl' : ''}`} data-m={m.id}>
        <div className="bracket-m__header">
          {m.state === 'live' ? <span className="bracket-m__live">LIVE</span> : <span>{m.when ?? (m.state === 'tbd' ? 'Пары ещё нет' : '')}</span>}
          {m.bo ? <span>Bo{m.bo}</span> : null}
        </div>
        <Row s={m.A} m={m} hl={hl} setHl={setHl} adv={m.adv === 'a'} />
        <Row s={m.B} m={m} hl={hl} setHl={setHl} adv={m.adv === 'b'} />
      </div>
    </div>
  )
}

function Letter({ l, hl, setHl, small }: { l: string; hl: string | null; setHl: (l: string | null) => void; small?: boolean }) {
  return <em className={`bracket-lt${small ? ' bracket-lt--s' : ''}${hl === l ? ' bracket-lt--hl' : ''}`} title={small ? `Упала из матча ${l}` : `Матч ${l}`} onMouseEnter={() => setHl(l)} onMouseLeave={() => setHl(null)}>{l}</em>
}

function Row({ s, m, hl, setHl, adv }: { s: Side; m: M; hl: string | null; setHl: (l: string | null) => void; adv?: boolean }) {
  const lose = m.state === 'done' && !s.win
  return (
    <div className={`bracket-m__r${s.win ? ' bracket-m__r--win' : ''}${lose ? ' bracket-m__r--lose' : ''}`}>
      {s.team ? <EntityTag kind="team" id={s.team} size="s" label={<span className="bracket-m__t">{teamName(s.team)}</span>} /> : <span className="bracket-m__tbd">{s.label}</span>}
      {s.from ? <Letter l={s.from} hl={hl} setHl={setHl} small /> : null}
      {adv ? <span className="bracket-m__tag fbr__adv" title="Победитель верхней сетки начинает финал со счётом 1:0 по картам">+1 карта</span> : null}
      <span className="bracket-m__s">{s.score ?? (m.state === 'tbd' || m.state === 'soon' ? '' : '–')}</span>
    </div>
  )
}
