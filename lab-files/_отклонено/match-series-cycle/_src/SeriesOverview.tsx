import { EntityTag } from '@/atoms/EntityTag'
import { Widget } from '@/atoms/Widget'
import { scoreAt } from '@/match/data/teams'
import { SeriesStats, WinnerInfo } from './Panels'
import { maps, mvp, seriesWinner, sides, timeLabel, type MapView } from './model'
import { nickOf, teamOf } from '@/match/data/refs'

export function SeriesOverview({ results, final }: { results: MapView[]; final: boolean }) {
  const last = results.at(-1)
  const rows = results.map((map) => ({ map, score: scoreAt(map.data, map.data.duration), best: mvp(map) }))
  const totals = sides.map((team) => rows.reduce((sum, { map, score }) =>
    sum + (map.data.radiant === team ? score.radiant : score.dire), 0))
  return <div className="cycle-overview">
    {last && <Widget title="Результаты карт" fluid head="line">
      {final && <div className="cycle-series-winner">
        <WinnerInfo map={last} final name={teamOf(seriesWinner).name} />
      </div>}
      <ol className="cycle-series-results">
        {rows.map(({ map, score, best }) => <li key={map.n}>
            <strong>Map {map.n}</strong>
            <EntityTag kind="team" id={map.winner} size="l" />
            <span>Фраги · Radiant {score.radiant} : {score.dire} Dire</span>
            <time>{timeLabel(map.data.duration)}</time>
            <span title="Демонстрационный MVP карты">MVP · {nickOf(best.steam, best.hero)}</span>
          </li>)}
      </ol>
    </Widget>}
    {last ? <Widget title="Статистика серии" sub="По завершённым картам" fluid head="line">
      <div className="cycle-stats">
        <div className="cycle-records">
          <span>Карт сыграно</span><strong>{results.length} / {maps.length}</strong>
          <span>Общее время</span><strong>{timeLabel(results.reduce((sum, map) => sum + map.data.duration, 0))}</strong>
          <span>Фраги · {sides.map((team) => teamOf(team).name).join(' — ')}</span><strong>{totals.join(' : ')}</strong>
        </div>
      </div>
    </Widget> : <SeriesStats roster={maps[0]} />}
  </div>
}
