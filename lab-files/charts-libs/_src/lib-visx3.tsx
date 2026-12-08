/** v7 · visx под наш дизайн — и простые графики (дирижёр 08.12: «мини-график, баллы по матчам, герои — тоже адаптировать»).
 *  Золото — как v6. Простые: каркас visx (шкалы, линии, дуги Pie / Arc), вид — наши стили: мини-график из карточки матча,
 *  кольцо винрейта команды, «Баллы по матчам» (ProfileGraph.css, подсказка с тегами команд), «Герои» (PlayerHeroes.css: колесо + список). */
import { useState } from 'react'
import { scaleLinear } from '@visx/scale'
import { LinePath, Pie, Arc, Line } from '@visx/shape'
import { Group } from '@visx/group'
import { curveLinear } from '@visx/curve'
import { localPoint } from '@visx/event'
import { t } from '@/i18n'
import { Widget } from '@/atoms/Widget'
import { EntityTag } from '@/atoms/EntityTag'
import { HeroIcon } from '@/atoms/HeroIcon'
import { profile, sign } from '@/engine/profile/data'
import { player, pct } from '@/engine/player/data'
import '@/engine/profile/ProfileGraph/v1/ProfileGraph.css'
import '@/engine/player/PlayerHeroes/index.css'
import { SPARK, WINRATE } from './data'
import { useWidth } from './util'
import { VISX2, Gold } from './lib-visx2'
import type { Kit } from './Lab'

/** Мини-график карточки матча: пунктир нуля, белая линия, точка на конце */
function Spark() {
  const W = 96, H = 60, mx = Math.max(1000, ...SPARK.map(Math.abs))
  const x = scaleLinear({ domain: [0, SPARK.length - 1], range: [0, W] }), y = scaleLinear({ domain: [-mx, mx], range: [H - 2, 2] })
  return (
    <div className="cl-spark cl-spark--ours">
      <svg width={W} height={H}>
        <Line from={{ x: 0, y: y(0) }} to={{ x: W, y: y(0) }} />
        <LinePath data={SPARK} x={(_, i) => x(i)} y={(v) => y(v)} curve={curveLinear} />
        <circle cx={x(SPARK.length - 1)} cy={y(SPARK[SPARK.length - 1])} r={2.5} />
      </svg>
    </div>
  )
}

/** Кольцо винрейта — как у команды: тонкая дорожка, дуга зелёная от 60 %, красная ниже 40 %, число в центре */
function Ring() {
  const S = 96, r = S / 2 - 2, tone = WINRATE >= 60 ? ' is-up' : WINRATE < 40 ? ' is-down' : ''
  return (
    <div className="cl-ring">
      <svg width={S} height={S} className={'cl-v7-ring' + tone}>
        <Group top={S / 2} left={S / 2}>
          <Arc startAngle={0} endAngle={Math.PI * 2} innerRadius={r - 3} outerRadius={r} className="cl-v7-ring__bg" />
          <Arc startAngle={0} endAngle={(WINRATE / 100) * Math.PI * 2} innerRadius={r - 3} outerRadius={r} cornerRadius={2} className="cl-v7-ring__fg" />
          <text dy=".35em" className="cl-v7-ring__v">{WINRATE}</text>
        </Group>
      </svg>
    </div>
  )
}

/** «Баллы по матчам» — виджет профиля: фиолетовая ломаная, точки-кольца, пунктир нуля, подписи верх · 0 · низ, подсказка с командами */
function Points() {
  const p = profile('month'), pts = p.curve
  const [ref, w] = useWidth<HTMLDivElement>()
  const [hov, setHov] = useState<number | null>(null)
  const H = 240, vals = pts.map((d) => d.total), max = Math.max(0, ...vals), min = Math.min(0, ...vals)
  const x = scaleLinear({ domain: [0, Math.max(1, pts.length - 1)], range: [8, Math.max(8, w - 8)] }), y = scaleLinear({ domain: [min, max], range: [H - 8, 8] })
  const ticks = [...new Set([max, 0, min].map(Math.round))].filter((v) => !v || Math.abs(y(v) - y(0)) > 20)
  const h = hov != null ? pts[hov] : null
  return (
    <Widget head="line" fluid title={t('profile:graph.title')} sub={<span className="num">{t('profile:graph.sub', { count: pts.length })}</span>} className="pf-graph">
      <div ref={ref} className="pf-graph__box" onMouseLeave={() => setHov(null)}>
        {w > 0 && <svg width={w} height={H} className="pf-graph__svg"
          onMouseMove={(e) => { const q = localPoint(e); if (q) setHov(Math.max(0, Math.min(pts.length - 1, Math.round(x.invert(q.x))))) }}>
          <Line from={{ x: 0, y: y(0) }} to={{ x: w, y: y(0) }} className="pf-graph__zero" />
          <LinePath data={pts} x={(_, i) => x(i)} y={(d) => y(d.total)} curve={curveLinear} className="pf-graph__line" />
          {pts.map((d, i) => <circle key={d.id} cx={x(i)} cy={y(d.total)} r={3} className={'cl-v7-dot' + (hov === i ? ' is-on' : '')} />)}
        </svg>}
        <div className="pf-graph__y">{ticks.map((v) => <span key={v} className="num" style={{ top: y(v) }}>{v ? sign(v) : '0'}</span>)}</div>
        {h && <div className="pf-graph__tip" style={{ left: x(hov!) }}>
          <span><EntityTag kind="team" id={h.a} size="s" plain /> — <EntityTag kind="team" id={h.b} size="s" plain /></span>
          <b className="num">{t('profile:graph.perMatch', { v: sign(h.delta) })}</b><small className="num">{t('profile:graph.total', { v: sign(h.total) })}</small>
        </div>}
      </div>
    </Widget>
  )
}

const SHADES = ['var(--c-brand)', 'color-mix(in srgb, var(--c-brand) 78%, #fff)', 'color-mix(in srgb, var(--c-brand) 62%, #000)', 'color-mix(in srgb, var(--c-brand) 50%, #fff)', 'color-mix(in srgb, var(--c-brand) 42%, #000)', 'color-mix(in srgb, var(--c-brand) 30%, #fff)']
const shade = (i: number) => SHADES[Math.min(i, SHADES.length - 1)]
const tone = (v: number) => (v >= 60 ? 'is-up' : v < 40 ? 'is-down' : '')

/** «Герои» — виджет игрока: колесо (visx Pie + Arc) оттенками бренда, иконки вокруг, в центре герой; рядом список, подсветка колесо ↔ строка */
function Heroes() {
  const p = player('pro'), hs = p.heroes, n = hs.reduce((s, h) => s + h.maps, 0)
  const [hi, setHi] = useState<string | null>(null)
  const S = 260, c = S / 2, r0 = 58, r1 = 84
  const cur = hs.find((h) => h.hero === hi) ?? hs[0]
  return (
    <Widget head="line" fluid title={t('player:heroes.title')} sub={p.sample}>
      <div className="plw-wide" onPointerLeave={() => setHi(null)}>
        <div className="plw-wheel">
          <svg width={S} height={S}>
            <Group top={c} left={c}>
              <Pie data={hs} pieValue={(h) => h.maps} pieSort={null} padAngle={0.025} outerRadius={r1} innerRadius={r0}>
                {(pie) => pie.arcs.map((a, i) => { const on = hi === a.data.hero
                  return <Arc key={a.data.hero} startAngle={a.startAngle} endAngle={a.endAngle} padAngle={0.025} innerRadius={r0} outerRadius={on ? r1 + 5 : r1}
                    className="plw-seg" style={{ fill: shade(i) }} opacity={hi && !on ? 0.35 : 1} onPointerEnter={() => setHi(a.data.hero)} /> })}
              </Pie>
            </Group>
          </svg>
          {hs.map((h, i) => { const before = hs.slice(0, i).reduce((s, x) => s + x.maps, 0), am = ((before + h.maps / 2) / n) * Math.PI * 2, rr = r1 + 22
            return <span key={h.hero} className={'plw-ic' + (hi === h.hero ? ' is-on' : '')} style={{ left: c + rr * Math.sin(am), top: c - rr * Math.cos(am) }}
              onPointerEnter={() => setHi(h.hero)} onPointerLeave={() => setHi(null)}><HeroIcon hero={h.hero} size={h.maps / n > 0.12 ? 26 : 20} /></span> })}
          <div className="plw-center"><HeroIcon hero={cur.hero} size={44} /><b>{cur.maps}<small>/{n}</small></b><em className={tone(pct(cur.wins, cur.maps))}>{pct(cur.wins, cur.maps)}%</em></div>
        </div>
        <ul className="plw-list">
          <li className="plw-list__h"><i /><span /><span>{t('player:heroes.hero')}</span><b>{t('player:heroes.maps')}</b><small>{t('player:heroes.share')}</small><em>WR</em></li>
          {hs.map((h, i) => (
            <li key={h.hero} className={hi === h.hero ? 'is-on' : hi ? 'is-dim' : ''} onPointerEnter={() => setHi(h.hero)}>
              <i style={{ background: shade(i) }} /><HeroIcon hero={h.hero} size={26} /><span>{h.name}</span><b>{h.maps}</b><small>{pct(h.maps, n)}%</small><em className={tone(pct(h.wins, h.maps))}>{pct(h.wins, h.maps)}%</em></li>))}
        </ul>
      </div>
    </Widget>
  )
}

export const VISX3: Kit = {
  ...VISX2,
  name: 'visx под наш дизайн — и простые графики',
  note: 'Золото — как v6. Простые графики на visx (шкалы, линии, дуги Pie / Arc), вид — наш: мини-график как в карточке матча, кольцо винрейта как у команды, «Баллы по матчам» как в профиле (с подсказкой по командам), «Герои» как у игрока (колесо оттенками бренда, иконки вокруг, список рядом, подсветка колесо ↔ строка).',
  Spark, Ring, Line: Points, Wheel: Heroes,
  own: { Line: true, Wheel: true },
}

/** v11 · visx без полосы выделения снизу (дирижёр 08.12) — остальное как v8 */
export const VISX4: Kit = { ...VISX3, name: 'visx под наш дизайн', note: VISX3.note + ' Без полосы выделения снизу — масштаб кнопками + −.', Gold: () => <Gold brush={false} /> }
