import { Arc } from '@visx/shape'
import { Group } from '@visx/group'
import { tone } from '../data'
import './team.css'

/** Лаба visx-charts (15.12): кольцо на visx — фон и доля — дуги Arc (@visx/shape) нулевой толщины, обводка и круглые концы — прежний CSS (вместо circle + stroke-dasharray).
 *  ---
 *  Страница команды движка — ‼️ концепт (лаба team-page v36, дирижёр 23.11). Кольцо винрейта: зелёное от 60 %, красное ниже 40 %, число в центре. */
export const Ring = ({ v, size = 34 }: { v: number; size?: number }) => {
  const r = size / 2 - 3
  return (
    <svg className={'tm-ring ' + tone(v)} width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <Group top={size / 2} left={size / 2}>
        <Arc className="tm-ring__bg" innerRadius={r} outerRadius={r} startAngle={0} endAngle={Math.PI * 2} />
        {v > 0 && <Arc className="tm-ring__fg" innerRadius={r} outerRadius={r} startAngle={0} endAngle={(Math.PI * 2 * Math.min(100, v)) / 100} />}
      </Group>
      <text x="50%" y="50%" dy=".35em" style={{ fontSize: size > 40 ? 13 : 10 }}>{v}</text>
    </svg>)
}
