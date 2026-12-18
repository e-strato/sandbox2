/** Компоненты лабы: SheetView (сетка), SeriesDialog (окно серии с путём команд), StateTag. Карточка матча — классы Bracket v5 */
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Widget } from '@/atoms/Widget'
import { EntityTag } from '@/atoms/EntityTag'
import { Segment } from '@/atoms/Segment'
import { Dialog } from '@/atoms/Dialog'
import { Icon } from '@/atoms/Icon'
import { LiveDot } from '@/atoms/LiveDot'
import { TableSettings } from '@/common/TableTools'
import { teamName } from '@/data/format'
import { SERIES, href, link, path, settled, type Match, type Sheet, type Side, type State } from './core'
import '@/engine/tournament/Bracket/v5/Bracket.css'

const ST: Partial<Record<State, string>> = { confirm: 'Awaiting confirmation', postponed: 'Postponed', cancelled: 'Cancelled', ff: 'Forfeit', choose: 'Opponent pick' }
export const useNarrow = (w = 700) => { const ref = useRef<HTMLDivElement>(null), [n, setN] = useState(false)
  useLayoutEffect(() => { const el = ref.current; if (!el) return; const f = () => setN(el.clientWidth < w); const ro = new ResizeObserver(f); ro.observe(el); f(); return () => ro.disconnect() }, [w]); return { ref, narrow: n } }

function Row({ s, m, from }: { s: Side; m: Match; from?: string }) {
  const ok = settled(m), lose = ok && !s.win && !!(m.a.win || m.b.win)
  return <div className={'bracket-m__r' + (ok && s.win ? ' bracket-m__r--win' : '') + (lose ? ' bracket-m__r--lose' : '')}>
    {s.seed && <i className="t2-seed num">#{s.seed}</i>}
    {s.team ? <EntityTag kind="team" id={s.team} size="s" plain label={<span className="bracket-m__t">{teamName(s.team)}</span>} /> : <span className="bracket-m__tbd">{s.label ?? 'Opponent to be confirmed'}</span>}
    {s.tag && <i className="t2-tag">{s.tag}</i>}{from && <em className="bracket-lt bracket-lt--s" title={'Loser of match ' + from}>{from}</em>}
    <span className="bracket-m__s">{s.score ?? ''}</span>
  </div>
}
/** карточка пары: состояние, стороны, что даёт поражение (победа — линией или строкой, если линии нет) */
export function MatchCard({ m, letter, win, lose, from, hl }: { m: Match; letter?: string; win?: string; lose?: string; from?: [string?, string?]; hl?: boolean }) {
  const foot = [m.state !== 'cancelled' && win && 'Winner → ' + win, m.state !== 'cancelled' && lose && 'Loser → ' + lose].filter(Boolean) as string[]
  return <a className={`bracket-mw t2-m${hl ? ' is-hl' : ''}`} href={href(m.id)} data-m={m.id}>
    {letter && <em className="bracket-lt">{letter}</em>}
    <div className={`bracket-m bracket-m--card bracket-m--${m.state === 'choose' ? 'tbd' : m.state}`}>
      <div className="bracket-m__header">
        {m.state === 'live' ? <span className="t2-live"><LiveDot />Live{m.map ? ` · Map ${m.map}` : ''}</span> : ST[m.state] ? <span className={'t2-st is-' + m.state}>{ST[m.state]}{m.when ? ' · ' + m.when : ''}</span> : <span>{m.when ?? 'Time to be confirmed'}</span>}
        {m.bo ? <span>Bo{m.bo}</span> : null}
      </div>
      <Row s={m.a} m={m} from={from?.[0]} /><Row s={m.b} m={m} from={from?.[1]} />
      {(foot.length > 0 || m.note) && <div className="t2-foot">{foot.map((x) => <span key={x}>{x}</span>)}{m.note && <span className="is-note">{m.note}</span>}</div>}
    </div>
  </a>
}

/** Сетка: ряды → раунды → пары. Узко — раунды списком сверху вниз (stack) или выбором раунда; подпись ветки остаётся */
export function SheetView({ s, stack, head, banner, hideWin = true }: { s: Sheet; stack?: boolean; head?: ReactNode; /** строка над сеткой — что изменилось */ banner?: ReactNode; /** путь победителя виден линией — строкой не пишем */ hideWin?: boolean }) {
  const { ref, narrow } = useNarrow(Math.min(700, 256 * Math.max(...s.rows.map((r) => Math.max(...r.rounds.map((x, i) => (x.col ?? i) + 1)))))), L = useMemo(() => link(s), [s])
  const box = useRef<HTMLDivElement>(null), [paths, setPaths] = useState<string[]>([]), [team, setTeam] = useState<string | null>(null)
  const all = useMemo(() => [...s.rows.flatMap((r) => r.rounds.map((x) => ({ x, row: r.label }))), ...(s.final ? [{ x: s.final, row: undefined }] : []), ...(s.third ? [{ x: s.third, row: undefined }] : [])], [s])
  const [k, setK] = useState(() => String(Math.max(0, all.findIndex((r) => r.x.matches.some((m) => m.state === 'live' || m.state === 'confirm')))))
  useLayoutEffect(() => { const el = box.current; if (!el) return
    const f = () => { const o = el.getBoundingClientRect(), at = (id: string) => el.querySelector(`[data-m="${id}"] .bracket-m`)?.getBoundingClientRect()
      setPaths(L.all.flatMap(({ m }) => (m.state === 'choose' ? [] : (m.feeds ?? [])).flatMap((x) => { if (!x || x[1] !== 'w') return []; const a = at(x[0]), b = at(m.id); if (!a || !b) return []
        const x1 = a.right - o.left, y1 = a.top + a.height / 2 - o.top, x2 = b.left - o.left, y2 = b.top + b.height / 2 - o.top; return [`M${x1} ${y1} H${x2 - 14} V${y2} H${x2}`] }))) }
    f(); const ro = new ResizeObserver(f); ro.observe(el); return () => ro.disconnect() }, [L, narrow])
  const card = (m: Match) => { const d = L.dest.get(m.id)!, fr = (m.feeds ?? []).map((f) => (f?.[1] === 'l' ? L.letter.get(f[0]) : undefined)) as [string?, string?]
    const drawn = L.all.some((x) => x.m.state !== 'choose' && x.m.feeds?.some((f) => f?.[0] === m.id && f[1] === 'w'))
    return <div key={m.id} onMouseOver={(e) => { const r = (e.target as HTMLElement).closest('.bracket-m__r'); setTeam(r ? (r.previousElementSibling?.classList.contains('bracket-m__r') ? m.b.team : m.a.team) ?? null : null) }} onMouseLeave={() => setTeam(null)}>
      <MatchCard m={m} letter={L.letter.get(m.id)} win={hideWin && drawn && !narrow ? undefined : d.win} lose={d.lose} from={fr} hl={!!team && (m.a.team === team || m.b.team === team)} /></div> }
  const prize = s.prize && <div className="t2-prize"><Icon name="trophy" size={20} /><b>{s.prize}</b></div>
  const ncol = Math.max(...s.rows.map((r) => Math.max(...r.rounds.map((x, i) => (x.col ?? i) + 1)))), extra = (s.final ? 1 : 0)
  const col = (x: (typeof all)[number], style: React.CSSProperties, key: string) => <div key={key} className="bracket__col" style={style}><div className="bracket__rn">{x.row && <b>{x.row} · </b>}{x.x.name}</div><div className="bracket__ms">{x.x.matches.map(card)}</div></div>
  return <div ref={ref}><Widget head="line" fluid title={s.title} actions={<>{head}<TableSettings info={{ title: s.title, rows: s.info }} /></>}>
    {banner}{narrow ? <div className="t2-list">
      {!stack && all.length > 1 && <div className="t2-pick"><Segment<string> size="sm" aria-label="Round" value={k} onChange={setK} options={all.map((r, i) => ({ value: String(i), label: (r.row ? r.row + ' · ' : '') + r.x.name }))} /></div>}
      {(stack ? all : [all[Number(k)] ?? all[0]]).map((r, i) => <div key={i} className="t2-list__r"><div className="bracket__rn">{r.row && <b>{r.row} · </b>}{r.x.name}</div>{r.x.matches.map(card)}</div>)}
      {(stack || Number(k) === all.length - 1) && prize}
    </div>
    : <div className="bracket__scroll"><div ref={box} className="bracket t2-grid" style={{ gridTemplateColumns: `repeat(${ncol + extra}, 216px)${s.prize ? ' 160px' : ''}`, gridTemplateRows: `repeat(${s.rows.length}, auto)` }}>
      <svg className="bracket__lines" width="100%" height="100%" aria-hidden="true">{paths.map((p, i) => <path key={i} d={p} />)}</svg>
      {s.rows.map((row, ri) => row.rounds.map((x, i) => col({ x, row: row.label }, { gridRow: ri + 1, gridColumn: (x.col ?? i) + 1 }, ri + '-' + i)))}
      {s.final && <div className="t2-fin" style={{ gridColumn: ncol + 1, gridRow: `1 / ${s.rows.length + 1}` }}>{col({ x: s.final, row: undefined }, {}, 'f')}{s.third && col({ x: s.third, row: undefined }, {}, 't')}</div>}
      {prize && <div className="t2-prizecol" style={{ gridColumn: ncol + extra + 1, gridRow: `1 / ${s.rows.length + 1}` }}>{prize}</div>}
    </div></div>}
  </Widget></div>
}

/** Окно серии — по адресу #series=ID: «Назад» браузера закрывает, этап, группа и прокрутка страницы остаются. Путь обеих команд — их серии по порядку */
export function SeriesDialog() {
  const read = () => { const m = /^#series=(.+)/.exec(location.hash); return m ? SERIES.get(decodeURIComponent(m[1])) ?? null : null }
  const [s, setS] = useState(read)
  useEffect(() => { const f = () => setS(read()); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  if (!s) return null
  const { m } = s, close = () => { history.replaceState(history.state, '', location.pathname + location.search); setS(null) }
  const rel = (x: Match, t: string) => { const me = x.a.team === t ? x.a : x.b, op = me === x.a ? x.b : x.a; return { me, op, txt: me.score != null && op.score != null ? `${me.score}:${op.score}` : '—', tone: !settled(x) ? '' : me.win ? ' is-w' : op.win ? ' is-l' : '' } }
  return <Dialog title={s.where} onClose={close}><div className="t2-dlg">
    <MatchCard m={m} win={s.win} lose={s.lose} />
    {s.extra?.map(([k, v]) => <p key={k}><b>{k}</b> {v}</p>)}
    {s.other?.map((id) => { const o = SERIES.get(id); return o && <p key={id}><b>Other meeting</b> <a href={href(id)}>{o.where} — {o.m.a.score != null ? `${o.m.a.score}:${o.m.b.score}` : 'not played yet'}</a></p> })}
    {[m.a.team, m.b.team].filter((x): x is string => !!x).map((t) => <div key={t} className="t2-path"><b>{teamName(t)}</b><span>{path(s.tour, t).map((x) => { const r = rel(x.m, t)
      return <a key={x.id} href={href(x.id)} className={'t2-path__s' + r.tone + (x.id === s.id ? ' is-cur' : '')} title={x.where}><b className="num">{r.txt}</b>{r.op.team ? teamName(r.op.team) : 'TBD'}</a> })}</span></div>)}
    <p className="t2-id num">Series ID · {s.id}</p>
  </div></Dialog>
}
