/** Лаба visx-charts (15.12): шкалы scaleLinear, линия LinePath (ломаная — curveLinear, плавная — наша curveGoatFree), ноль — Line (@visx).
 *  ---
 *  Профиль пользователя (концепт, лаба user-profile v9) — «Баллы по матчам»: баланс баллов после каждого матча с прогнозами.
 *  Неделя и месяц — ломаная с точками; год и всё время — плавная линия без точек (точка — при наведении). Ось в баллах: верх · 0 · низ (баллы уходят в минус).
 *  Наведение — команды и сколько дал матч. */
import { useState } from 'react'
import { scaleLinear } from '@visx/scale'
import { Line, LinePath } from '@visx/shape'
import { curveLinear } from '@visx/curve'
import { curveGoatFree } from '~lab/kit/curves'
import { t } from '@/i18n'
import { Widget } from '@/atoms/Widget'
import { EntityTag } from '@/atoms/EntityTag'
import { sign, type Profile } from '../../data'
import './ProfileGraph.css'

export function ProfileGraph({ p, smooth }: { p: Profile; /** плавная линия без точек (длинный период) */ smooth?: boolean }) {
  const [hov, setHov] = useState<number | null>(null)
  const pts = p.curve, W = 1000, H = 240, pad = 8
  const vals = pts.map((x) => x.total), max = Math.max(0, ...vals), min = Math.min(0, ...vals), span = max - min || 1
  const sx = scaleLinear<number>({ domain: [0, Math.max(1, pts.length - 1)], range: [pad, W - pad] }), sy = scaleLinear<number>({ domain: [max - span, max], range: [H - pad, pad] })
  const X = (i: number) => sx(i), Y = (v: number) => sy(v)
  const ticks = [...new Set([max, 0, min].map(Math.round))].filter((t) => !t || Math.abs(Y(t) - Y(0)) > 20)
  const h = hov != null ? pts[hov] : null
  return (
    <Widget head="line" fluid title={t('profile:graph.title')} sub={<span className="num">{t('profile:graph.sub', { count: pts.length })}</span>} className="pf-graph">
      <div className="pf-graph__box" onMouseLeave={() => setHov(null)}>
        {/* svg: график профиля */}
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="pf-graph__svg">
          <Line from={{ x: 0, y: Y(0) }} to={{ x: W, y: Y(0) }} className="pf-graph__zero" />
          <LinePath data={pts} x={(_, i) => X(i)} y={(q) => Y(q.total)} curve={smooth ? curveGoatFree : curveLinear} className="pf-graph__line" vectorEffect="non-scaling-stroke" />
        </svg>
        {pts.map((x, i) => (!smooth || hov === i) && <i key={x.id} className={'pf-graph__dot' + (hov === i ? ' is-on' : '')} style={{ left: `${(X(i) / W) * 100}%`, top: `${(Y(x.total) / H) * 100}%` }} />)}
        <div className="pf-graph__hit">{pts.map((x, i) => <span key={x.id} onMouseEnter={() => setHov(i)} />)}</div>
        <div className="pf-graph__y">{ticks.map((t) => <span key={t} className="num" style={{ top: `${(Y(t) / H) * 100}%` }}>{t ? sign(t) : '0'}</span>)}</div>
        {h && <div className="pf-graph__tip" style={{ left: `${(X(hov!) / W) * 100}%` }}><span><EntityTag kind="team" id={h.a} size="s" plain /> — <EntityTag kind="team" id={h.b} size="s" plain /></span><b className="num">{t('profile:graph.perMatch', { v: sign(h.delta) })}</b><small className="num">{t('profile:graph.total', { v: sign(h.total) })}</small></div>}
      </div>
    </Widget>
  )
}
