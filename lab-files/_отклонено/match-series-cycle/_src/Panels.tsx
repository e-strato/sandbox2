import { Avatar } from '@/atoms/Avatar'
import { Button } from '@/atoms/Button'
import { EntityTag } from '@/atoms/EntityTag'
import { EventIcon } from '@/atoms/EventIcon'
import { SideTag } from '@/atoms/SideTag'
import { Icon } from '@/atoms/Icon'
import { Widget } from '@/atoms/Widget'
import { StatusPlate } from '@/atoms/StatusPlate'
import { nickOf } from '@/match/data/refs'
import { compactGold, factsOf, mvp, resultPlayers, sides, teamRecord, timeLabel, type GameEvent, type MapView } from './model'

const mapSides = ['radiant', 'dire'] as const
export function TeamBoard({ map, heroes, t }: { map: MapView; heroes: boolean; t: number | null }) {
  return <div className="cycle-board">
    {mapSides.map((side) => {
      const team = map.data[side]
      const players = resultPlayers(map, side)
      const kills = t == null ? null : map.data.deaths.filter((d) => d.t <= t && d.rad === (side === 'dire')).length
      return <div className="cycle-board-row" key={side}>
        <div className="cycle-board-team"><EntityTag kind="team" id={team} size="l" /><SideTag side={side} /></div>
        <span className="cycle-board-kills" aria-label={kills == null ? 'Убийства пока неизвестны' : `Убийства: ${kills}`}>{kills ?? '—'}</span>
        <div className="cycle-board-players">
          {players.map((p) => {
            const net = t == null || t < 0 ? undefined : t >= map.data.duration ? p.stats.net_worth : p.stats.nw_t?.[Math.floor(t / 60)]
            return <div className="cycle-board-player" key={p.steam}>
              {heroes ? <Avatar kind="hero" id={p.hero} size={30} /> : <span className="cycle-role">{p.pos}</span>}
              <EntityTag kind="player" id={p.steam} noPic size="s" label={nickOf(p.steam, p.hero)} />
              {net != null && <small>{compactGold(net)}</small>}
            </div>
          })}
        </div>
      </div>
    })}
  </div>
}

export function Draft({ map, phase }: { map: MapView; phase: 'draft' | 'pending' | 'confirmed' }) {
  const moves = [...map.raw.picks_bans].sort((a,b) => a.order-b.order)
  const played = phase === 'draft' ? Math.max(1, moves.length-5) : moves.length
  const next = moves[played]
  const currentTeam = next?.team === 0 ? map.data.radiant : map.data.dire
  return <Widget title={`Драфт · Map ${map.n}`} fluid head="line">
    <div className="cycle-draft">
      <div className="cycle-draft-status" role="status">
        {phase === 'draft' && <><EntityTag kind="team" id={currentTeam} plain /><span>{next?.is_pick ? 'Выбирают героя' : 'Банят героя'}</span><small>Ход {played+1} из {moves.length}</small></>}
        {phase === 'pending' && <><Icon name="hourglass" size={18} /><span>Ждём подтверждение последнего игрока</span><small>9 из 10</small></>}
        {phase === 'confirmed' && <><Icon name="check" size={18} /><span>Все игроки подтвердили героев</span><small>10 из 10</small></>}
      </div>
      <div className="cycle-draft-sides">
        {mapSides.map((side, index) => <section className={`cycle-draft-side ${side}`} key={side}>
          <header><EntityTag kind="team" id={map.data[side]} size="l" /><SideTag side={side} /></header>
          {[true,false].map((pick) => <div className="cycle-draft-moves" key={pick ? 'picks' : 'bans'}>
            <span>{pick ? 'Пики' : 'Баны'}</span>
            <div>{moves.map((move,i) => move.team === index && move.is_pick === pick && (
              <span className={`cycle-draft-slot ${i === played ? 'is-current' : ''} ${pick ? 'is-pick' : ''}`} key={move.order}>
                {i < played ? <Avatar kind="hero" id={move.hero_id} size={pick ? 40 : 28} /> : <small>{i+1}</small>}
              </span>
            ))}</div>
          </div>)}
        </section>)}
      </div>
      <div className="cycle-draft-footer">
        {phase === 'confirmed' ? <StatusPlate>Герои выбраны</StatusPlate> :
          <span>{phase === 'pending' ? 'График откроется после подтверждения' : 'Captain’s Mode'}</span>}
      </div>
    </div>
  </Widget>
}

export function SeriesStats({ roster }: { roster: MapView }) {
  const records = sides.map(teamRecord)
  return <Widget title="Статистика серии" fluid head="line" sub="До начала · The International 2026">
    <div className="cycle-stats">
      <div className="cycle-stats-teams">
        {sides.map((team, i) => {
          const side = roster.data.radiant === team ? 'radiant' : 'dire'
          const record = records[i]
          return <section key={team} className="cycle-stats-team">
            <header><EntityTag kind="team" id={team} size="l" />
              <span className="cycle-team-record" title="Победы и поражения в сериях TI 2026 до начала матча">{record.count ? `${record.wins}–${record.losses}` : 'Нет данных'}</span></header>
            <ol className="cycle-roster">
              {resultPlayers(roster, side).map((p) => (
                <li key={p.steam}><span className="cycle-role">{p.pos}</span><EntityTag kind="player" id={p.steam} size="l" label={nickOf(p.steam,p.hero)} /></li>
              ))}
            </ol>
          </section>
        })}
      </div>
      <div className="cycle-records" aria-label="Сравнение команд до серии">
        <span>Серий на TI</span><strong>{records.map(r => r.count).join(' · ')}</strong>
        <span>Победы</span><strong>{records.map(r => r.wins).join(' · ')}</strong>
        <span>Доля побед</span><strong>{records.map(r => r.count ? `${Math.round(100*r.wins/r.count)}%` : '—').join(' · ')}</strong>
      </div>
      <p className="cycle-disclaimer">Составы из записи серии · Результаты команд на турнире до этой встречи</p>
    </div>
  </Widget>
}

export function MapResult({ map, final }: { map: MapView; final: boolean }) {
  const best = mvp(map)
  return <Widget title={final ? `Итоги серии · Map ${map.n}` : `Итоги карты · Map ${map.n}`} fluid head="line"
    actions={<span className="cycle-map-duration"><Icon name="clock" size={16} />{timeLabel(map.data.duration)}</span>}>
    <div className="cycle-map-result">
      <section className="cycle-mvp">
        <div className="cycle-mvp-caption"><Icon name="trophy" size={18} /> MVP · пример</div>
        <Avatar kind="player" id={best.steam} size={86} radius={12} />
        <EntityTag kind="player" id={best.steam} noPic size="xl" label={nickOf(best.steam,best.hero)} />
        <EntityTag kind="hero" id={best.hero} />
        <dl>
          <div><dt>Net Worth</dt><dd>{compactGold(best.stats.net_worth)}</dd></div>
          <div><dt>K/D/A</dt><dd>{best.stats.kills}/{best.stats.deaths}/{best.stats.assists}</dd></div>
          <div><dt>GPM</dt><dd>{best.stats.gold_per_min}</dd></div>
        </dl>
      </section>
      <div className="cycle-map-results">
        {mapSides.map(side => <section key={side} className={`cycle-result-side ${side}`}>
          <header><EntityTag kind="team" id={map.data[side]} size="l" /><SideTag side={side} />
            {map.winner === map.data[side] && <span className="cycle-won"><Icon name="trophy" size={14} /> Победа</span>}
          </header>
          <table>
            <thead><tr><th>Игрок</th><th>K/D/A</th><th>Net</th><th>GPM</th><th>Урон</th></tr></thead>
            <tbody>{resultPlayers(map, side).map((p) => <tr key={p.steam}>
              <td><EntityTag kind="player" id={p.steam} label={nickOf(p.steam,p.hero)} pic={<Avatar kind="hero" id={p.hero} size={22} />} /></td>
              <td>{p.stats.kills}/{p.stats.deaths}/{p.stats.assists}</td>
              <td>{compactGold(p.stats.net_worth)}</td><td>{p.stats.gold_per_min}</td>
              <td>{p.stats.hero_damage == null ? '—' : compactGold(p.stats.hero_damage)}</td>
            </tr>)}</tbody>
          </table>
        </section>)}
      </div>
    </div>
  </Widget>
}

export function DraftHistory({ map }: { map: MapView }) {
  return <Widget title={`История драфта · Map ${map.n}`} head="line" fluid>
    <div className="cycle-history">
      {mapSides.map((side, i) => <section key={side} className={side}>
        <EntityTag kind="team" id={map.data[side]} />
        <div className="cycle-history-heroes" aria-label="Выбранные герои">{map.raw.picks_bans.filter((p) => p.team === i && p.is_pick).map((p) =>
          <Avatar key={p.order} kind="hero" id={p.hero_id} size={30} />)}</div>
      </section>)}
    </div>
  </Widget>
}

export function SeriesFacts({ results, current, events, started }: {
  results: MapView[]; current: MapView | null; events: GameEvent[]; started: boolean
}) {
  const recent = events.filter((e) => e.kind !== 'fight' || e.id === 'fight-0').slice(-3).reverse()
  return <Widget title="Факты серии" fluid head="line">
    <div className="cycle-facts">
      {(current && recent.length > 0) && <section>
        <h3>Map {current.n} · Последние события</h3>
        <ul className="cycle-fact-events">{recent.map((e) => <li key={e.id} className={e.side}>
          <EventIcon kind={e.kind} size={16} /><span>{e.text}</span><time>{timeLabel(e.t)}</time>
        </li>)}</ul>
      </section>}
      {[...results].reverse().map((map) => <section className="cycle-fact-result" key={map.n}>
        <h3><span>Map {map.n}</span><EntityTag plain kind="team" id={map.winner} /><Icon name="trophy" size={14} /></h3>
        <dl>{factsOf(map).map(({ key, value }) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
      </section>)}
      {results.length === 0 && recent.length === 0 && <>
        {sides.map(team => {
          const r = teamRecord(team)
          return <section className="cycle-fact-result" key={team}>
            <EntityTag kind="team" id={team} size="l" plain />
            <p>{r.count ? `${r.wins} побед · ${r.losses} поражений на TI до этой серии` : 'Нет данных по сыгранным сериям'}</p>
          </section>
        })}
        {started && <p>Факты карты появятся с первыми событиями.</p>}
      </>}
    </div>
  </Widget>
}

export function EventList({ events, onPick, onClose }: { events: GameEvent[]; onPick: (t: number) => void; onClose: () => void }) {
  return <Widget title="События карты" head="line" fluid
    actions={<Button variant="ghost" size="s" icon="close" aria-label="Закрыть события" onClick={onClose} />}>
    <div className="cycle-event-list">
      {!events.length && <p>Событий пока нет.</p>}
      {[...events].reverse().map(e => <Button key={e.id} className="cycle-event-entry" variant="ghost" size="s" onClick={() => onPick(e.t)} spread>
        <span className={e.side}><EventIcon kind={e.kind} size={16} /> {e.text}</span><time>{timeLabel(e.t)}</time>
      </Button>)}
    </div>
  </Widget>
}

export function WinnerInfo({ map, final, name }: { map: MapView; final: boolean; name: string }) {
  return <><small>{final ? 'Победитель серии' : `Map ${map.n} завершена`}</small>
    <h2>{name} {final ? 'выиграли серию' : `выиграли Map ${map.n}`}</h2>
  </>
}
