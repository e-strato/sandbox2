import { Arc } from '@visx/shape'
import { Group } from '@visx/group'
import { tone } from '../data'
import './team.css'
import './ring-visx.css'

/** Лаба visx-charts (15.12): кольцо на visx — фон и доля — полосы Arc (@visx/shape) толщиной в прежнюю обводку; круглый конец обводки = cornerRadius + дуга длиннее на полтолщины с каждой стороны (вместо circle + stroke-dasharray).
 *  ---
 *  Страница команды движка — ‼️ концепт (лаба team-page v36, дирижёр 23.11). Кольцо винрейта: зелёное от 60 %, красное ниже 40 %, число в центре. */
export const Ring = ({ v, size = 34 }: { v: number; size?: number }) => {
  const r = size / 2 - 3, w = 1.5, cap = w / r, end = Math.min(Math.PI * 2, (Math.PI * 2 * Math.min(100, v)) / 100)
  return (
    <svg className={'tm-ring tm-ring--visx ' + tone(v)} width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <Group top={size / 2} left={size / 2}>
        <Arc className="tm-ring__bg" innerRadius={r - w} outerRadius={r + w} startAngle={0} endAngle={Math.PI * 2} />
        {v <= 0 ? <circle className="tm-ring__fg" cx={0} cy={-r} r={w} /> : <Arc className="tm-ring__fg" innerRadius={r - w} outerRadius={r + w} cornerRadius={w} startAngle={-cap} endAngle={end + cap} />}  {/* 0 % — точка сверху, как круглый конец пустой обводки в продукте */}
      </Group>
      <text x="50%" y="50%" dy=".35em" style={{ fontSize: size > 40 ? 13 : 10 }}>{v}</text>
    </svg>)
}
