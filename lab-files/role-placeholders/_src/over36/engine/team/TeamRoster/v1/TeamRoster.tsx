import { useMemo, useState, type ReactNode } from 'react'
import { t as tr } from '@/i18n'
import { Widget } from '@/atoms/Widget'
import { Segment } from '@/atoms/Segment'
import { HeroIcon } from '@/atoms/HeroIcon'
import { PosIcon, POS_ROLE } from '@/atoms/PosIcon'
import { EntityTag } from '@/atoms/EntityTag'
import { TableWidget, type Column } from '@/common/DataTable'
import { heroName, pct, f1, tone, players, type TeamView, type Member } from '../../data'
import { Ring } from '../../common/Ring'
import './TeamRoster.css'
import { Avatar } from '@/atoms/Avatar'   // лаба v36 (317-2)

/** Игрок — высокая карточка: фото плавно уходит в фон, позиция; ник тегом и винрейт кольцом; сетка 3 × 3 — KDA, GPM, карты и 6 героев (под иконкой — винрейт на герое, пустые — рамкой) */
function Card({ m }: { m: Member }) {
  const wr = m.maps ? pct(m.wins!, m.maps) : 0, pool = (m.pool ?? []).slice(0, 6)
  return (
    <div className="tm-rc">
      <div className="tm-rc__ph">{m.photo ? <img src={m.photo} alt="" /> : <span><Avatar kind="player" id="" pos={typeof m.pos === 'number' ? m.pos : undefined} size={96} alt="" /></span>}<span className="tm-rc__pos"><PosIcon pos={m.pos as 1} /></span></div>
      <div className="tm-rc__hd"><EntityTag kind="player" id={m.id} pos={typeof m.pos === 'number' ? m.pos : undefined} size="m" plain /><Ring v={wr} size={36} /></div>
      <div className="tm-rc__g">
        <span className="team-roster-kda"><small>KDA</small><b>{f1(m.kda)}</b></span><span className="team-roster-kda"><small>GPM</small><b>{m.gpm ?? '—'}</b></span><span className="team-roster-kda"><small>{tr('team:roster.maps')}</small><b>{m.maps ?? '—'}</b></span>
        {Array.from({ length: 6 }, (_, i) => { const h = pool[i]
          return h ? <span key={i} className="team-roster-hero" title={tr('team:roster.heroTip', { hero: heroName(h.hero), count: h.maps, w: h.wins, l: h.maps - h.wins })}><HeroIcon hero={h.hero} size={26} /><em className={tone(pct(h.wins, h.maps))}>{pct(h.wins, h.maps)}%</em></span> : <span key={i} className="team-roster-hero is-empty" /> })}
      </div>
    </div>)
}
function Table({ t, actions }: { t: TeamView; actions: ReactNode }) {
  const cols: Column<Member>[] = useMemo(() => [
    { key: 'p', label: tr('team:roster.player'), width: 200, pin: true, sort: (r) => (r.pos === 'coach' ? 9 : r.pos), cell: (r) => ({ start: { t: 'photo', player: r.id }, main: { t: 'text', text: r.nick, sub: POS_ROLE[r.pos as number] }, end: { t: 'pos', pos: r.pos as number } }) },
    { key: 'wl', label: tr('team:roster.maps'), sort: (r) => r.maps ?? 0, cell: (r) => ({ main: { t: 'wl', w: r.wins ?? 0, l: (r.maps ?? 0) - (r.wins ?? 0) } }) },
    { key: 'wr', label: tr('team:roster.wr'), sort: (r) => (r.maps ? r.wins! / r.maps : 0), cell: (r) => ({ main: { t: 'pct', value: r.maps ? pct(r.wins!, r.maps) : null } }) },
    { key: 'kda', label: 'KDA', sort: (r) => r.kda ?? 0, cell: (r) => ({ main: { t: 'num', value: f1(r.kda), main: true } }) },
    { key: 'gpm', label: 'GPM', sort: (r) => r.gpm ?? 0, cell: (r) => ({ main: { t: 'num', value: r.gpm ?? '—' } }) },
    { key: 'xpm', label: 'XPM', sort: (r) => r.xpm ?? 0, cell: (r) => ({ main: { t: 'num', value: r.xpm ?? '—' } }) },
    { key: 'h', label: tr('team:roster.hero1'), width: 160, cell: (r) => (r.pool?.[0] ? { start: { t: 'hero', hero: r.pool[0].hero }, main: { t: 'text', text: heroName(r.pool[0].hero), sub: tr('team:roster.heroMaps', { count: r.pool[0].maps }) } } : { main: { t: 'empty' } }) },
  ], [])
  return <TableWidget title={tr('team:roster.title')} rows={players(t)} columns={cols} rowKey={(r) => r.id} def={{ key: 'p', dir: 1 }} actions={actions} reset={false} />
}

export type TeamRosterProps = { t: TeamView }
/** Страница команды движка — ‼️ концепт (лаба team-page v36, дирижёр 23.11). «Состав» — первым виджетом: по умолчанию карточки игроков, переключателем «Таблица» — общая таблица с сортировкой той же высоты, что виджет с карточками. */
export function TeamRoster({ t }: TeamRosterProps) {
  const [v, setV] = useState<'cards' | 'table'>('cards')
  const [h, setH] = useState<number | undefined>()
  const ref = (el: HTMLDivElement | null) => { if (el && v === 'cards') { const hh = el.getBoundingClientRect().height; if (hh && hh !== h) setH(hh) } }
  const sw = <Segment size="sm" value={v} onChange={setV} options={[{ value: 'cards', label: tr('team:roster.cards') }, { value: 'table', label: tr('team:roster.table') }]} />
  return (
    <div ref={ref} className="tm-same" style={v === 'table' && h ? { height: h } : undefined}>
      {v === 'table' ? <Table t={t} actions={sw} /> : <Widget head="line" fluid title={tr('team:roster.title')} actions={sw}><div className="tm-rg">{players(t).map((m) => <Card key={m.id} m={m} />)}</div></Widget>}
    </div>)
}
