/** Драфт правой колонки: сетка героев карты, внизу «Открыть полностью» — окном: крупная сетка и пики, баны каждой карты серии.
 *  Вид окна — из лабы match-facts-draft (side.tsx). Окно рисуем в body: колонка матча изолирована, внутри неё оно легло бы под затемнение. */
import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Button } from '@/atoms/Button'
import { HeroIcon } from '@/atoms/HeroIcon'
import { Icon } from '@/atoms/Icon'
import { LiveDot } from '@/atoms/LiveDot'
import { TeamLogo } from '@/atoms/TeamLogo'
import { Widget } from '@/atoms/Widget'
import { DB } from '@/data/db'
import { mapOf } from '@/match/data/gold'
import { GS_MAPS } from '@/match/data/maps'
import '@/common/TableTools'
import '@/engine/schedule/LiveCard/HeroBoard/v1/HeroBoard.css'
const keyOf = (od: number) => (DB() as unknown as { hero: (n: number) => { id: string } | null }).hero(od)?.id ?? ''
/** Команды всегда в одном порядке — как у текущей карты */
function draftOf(n: number) {
  const { map } = mapOf('live', n), { map: cur } = mapOf('live'), pb = GS_MAPS[map.id].picks_bans, A = cur.radiant, B = cur.dire
  const side = (id: number) => pb.filter((p) => p.is_pick && (p.team === 0 ? map.radiant : map.dire) === id).map((p) => keyOf(p.hero_id))
  return { n, A, B, a: side(A), b: side(B), ban: pb.filter((p) => !p.is_pick).map((p) => keyOf(p.hero_id)) }
}
type D = ReturnType<typeof draftOf>
type Hl = { hl?: string | null; onHl?: (h: string | null) => void }
const Team = ({ od, full }: { od: number; full?: boolean }) => { const x = DB().team(od); return <span className="sc-team"><TeamLogo team={od} size={14} alt="" />{full ? x?.name : x?.tag ?? x?.name}</span> }
const Board = ({ d, hl, onHl }: { d: D } & Hl) => {
  const all = Object.keys((DB() as unknown as { data: { heroes?: Record<string, unknown> } }).data.heroes ?? {}).sort()
  return <div className="sc-board">{all.map((h) => <span key={h} className={'hero-board__h' + (d.a.includes(h) ? ' is-a' : d.b.includes(h) ? ' is-b' : d.ban.includes(h) ? ' is-ban' : '') + (hl === h ? ' is-hl' : '')} onMouseEnter={() => onHl?.(h)} onMouseLeave={() => onHl?.(null)}><HeroIcon hero={h} size={16} /></span>)}</div>
}
const Legend = ({ d }: { d: D }) => <div className="sc-lg"><span><i className="is-a" /><Team od={d.A} /></span><span><i className="is-b" /><Team od={d.B} /></span><span>✕ Бан</span></div>

/** Окно: навёл на героя в таблице — он подсвечен в сетке, и наоборот */
function Full({ cur, onClose }: { cur: number; onClose: () => void }) {
  const [hl, setHl] = useState<string | null>(null), d = draftOf(cur), maps = Array.from({ length: cur }, (_, i) => draftOf(i + 1))
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }, root = document.documentElement, was = root.style.overflow
    root.style.overflow = 'hidden'; root.classList.add('tt-modal'); addEventListener('keydown', k)
    return () => { root.style.overflow = was; root.classList.remove('tt-modal'); removeEventListener('keydown', k) }
  }, [onClose])
  const cell = (l: string[]) => <td><span>{l.map((h) => <span key={h} className={hl === h ? 'is-hl' : undefined} onMouseEnter={() => setHl(h)} onMouseLeave={() => setHl(null)}><HeroIcon hero={h} size={28} /></span>)}</span></td>
  return createPortal(<div className="eng-surface"><div className="tt-backdrop" onClick={onClose} aria-hidden />
    <div className="tt-full" role="dialog" aria-modal aria-label="Драфт">
      <Widget head="card" fluid icon="wd-swords" tone="red" title="Драфт" className="sc-draft" actions={<Button variant="secondary" size="xs" iconOnly title="Закрыть" aria-label="Закрыть" onClick={onClose}><Icon name="close" size={14} /></Button>}>
        <Board d={d} hl={hl} onHl={setHl} /><Legend d={d} />
        <table className="sc-table"><thead><tr><th>Карта</th><th>Пики <Team od={d.A} full /></th><th>Пики <Team od={d.B} full /></th><th>Баны</th></tr></thead>
          <tbody>{maps.map((m) => <tr key={m.n}><td><span className="sc-map">{m.n === cur && <LiveDot />}Map {m.n}</span></td>{cell(m.a)}{cell(m.b)}{cell(m.ban)}</tr>)}</tbody></table>
        <div className="sc-maps">{maps.map((m) => <div key={m.n}>Map {m.n}{[m.a, m.b].map((l, i) => <span key={i}>{l.map((h) => <HeroIcon key={h} hero={h} size={20} />)}</span>)}</div>)}</div>
      </Widget>
    </div></div>, document.body)
}

export function Draft({ cur, full, setFull }: { cur: number; full: boolean; setFull: (v: boolean) => void }) {
  const d = draftOf(cur), close = useCallback(() => setFull(false), [setFull])
  return <><Board d={d} /><Legend d={d} /><Button variant="secondary" size="s" className="sc-more" onClick={() => setFull(true)}>Открыть полностью</Button>{full && <Full cur={cur} onClose={close} />}</>
}
