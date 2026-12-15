import { useEffect, useRef, useState } from 'react'
import { scaleLinear } from '@visx/scale'
import { t, tdb } from '@/i18n'
import { Widget } from '@/atoms/Widget'
import { Segment } from '@/atoms/Segment'
import { HeroIcon } from '@/atoms/HeroIcon'
import { TeamLogo } from '@/atoms/TeamLogo'
import { Button } from '@/atoms/Button'
import { heroName, teamName, type MapRow, type PlayerView } from '../../data'
import './PlayerTrend.css'

type Metric = 'gpm' | 'xpm' | 'kda' | 'k'
const MET: Record<Metric, { label: string; get: (r: MapRow) => number; fmt: (v: number) => string }> = {
  gpm: { label: 'GPM', get: (r) => r.gpm, fmt: (v) => String(Math.round(v)) },
  xpm: { label: 'XPM', get: (r) => r.xpm, fmt: (v) => String(Math.round(v)) },
  kda: { label: 'KDA', get: (r) => (r.k + r.a) / Math.max(1, r.d), fmt: (v) => v.toFixed(1).replace('.', ',') },
  k: { label: t('player:trend.kills'), get: (r) => r.k, fmt: (v) => String(Math.round(v)) },
}
const DAY = 864e5
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

/** Адрес страницы матча карты (ключ карты — «матч:номер»); не задан — кнопки «Открыть матч» нет. Задаёт сборка страниц. */
let MATCH: ((r: MapRow) => string | undefined) | undefined
export function configureTrendMatchHref(fn: (r: MapRow) => string | undefined) { MATCH = fn }

function useWidth() {
  const ref = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(1000)
  useEffect(() => { const el = ref.current; if (!el) return; const ro = new ResizeObserver(([e]) => setW(Math.max(300, e.contentRect.width))); ro.observe(el); return () => ro.disconnect() }, [])
  return { ref, w }
}

/** Раскладка по дням: карта — 1 доля, между днями — 0,6 доли + 0,5 за каждый пустой день (не больше 4) */
function layout(maps: MapRow[]) {
  const rows = maps.filter((r) => r.win !== null).slice(0, 20).sort((a, b) => a.t - b.t)
  const dayOf = (r: MapRow) => Math.floor(r.t / DAY)
  const slots: number[] = []; const days: { label: string; from: number; to: number }[] = []; const gaps: { from: number; to: number; n: number }[] = []
  let u = 0
  rows.forEach((r, i) => {
    const prev = rows[i - 1]
    if (prev && dayOf(r) !== dayOf(prev)) { const empty = dayOf(r) - dayOf(prev) - 1; const g = 0.6 + Math.min(4, empty) * 0.5; if (empty > 0) gaps.push({ from: u, to: u + g, n: empty }); u += g }
    if (!prev || dayOf(r) !== dayOf(prev)) days.push({ label: r.date, from: u, to: u })
    slots.push(u + 0.5); u += 1; days[days.length - 1].to = u
  })
  return { rows, slots, days, gaps, u }
}
const gapText = (n: number) => (n === 1 ? t('player:trend.gapOne') : t('player:trend.gap', { count: n }))

/** Карточка карты: матч (команды, результат), дата и стадия, герой с K/D/A и временем, показатель и «к среднему», «Открыть матч» */
function MapCard({ r, team, m, avg, best, left, flip }: { r: MapRow; team?: string; m: Metric; avg: number; best: boolean; left: number; flip: boolean }) {
  const v = MET[m].get(r), d = Math.round((v / avg - 1) * 100), href = MATCH?.(r)
  return (
    <div className={'player-trend-tip ' + (r.win ? 'is-w' : 'is-l') + (flip ? ' is-left' : '')} style={{ left }}>
      {best && <div className="player-trend-tip__best">{t('player:trend.bestGame')}</div>}
      <div className="player-trend-tip__top">
        {r.vs && team
          ? <span className="player-trend-tip__vs"><TeamLogo team={team} size={16} /><b>{teamName(team, 'mid')}</b><i>—</i><TeamLogo team={r.vs} size={16} /><b>{teamName(r.vs, 'mid')}</b></span>
          : <span className="player-trend-tip__vs"><b>{r.mode ?? t('player:trend.pub')}</b></span>}
        <span className="player-trend-tip__res">{r.win ? t('player:trend.win') : t('player:trend.loss')}</span>
      </div>
      <div className="player-trend-tip__subtitle">{r.date}{r.stage ? ' · ' + tdb(r.stage) : ''}</div>
      <div className="player-trend-tip__hero"><HeroIcon hero={r.hero} size={36} />
        <div><b>{heroName(r.hero)}</b><span>K/D/A <em>{r.k}/{r.d}/{r.a}</em> · {mmss(r.dur)}</span></div>
        <div className="player-trend-tip__num"><b>{MET[m].fmt(v)}</b><small>{MET[m].label}</small></div>
      </div>
      <span className={'player-trend-tip__d ' + (d >= 0 ? 'is-up' : 'is-down')}>{t('player:trend.vsAvg', { d: (d >= 0 ? '+' : '−') + Math.abs(d) })}</span>
      {href && <Button href={href} variant="secondary" size="s" iconEnd="arrow-right" className="player-trend-tip__button">{t('player:trend.openMatch')}</Button>}
    </div>)
}

export type PlayerTrendProps = { p: PlayerView }
/** «Динамика» v2 (концепт; лаба player-trend v11, дирижёр 26.11 «давай v11 перенесём»; созвон 26.11, блок 47).
 *  Последние 20 сыгранных карт. Карта — колонка снизу вверх: высота — как сыграл (GPM / XPM / KDA / убийства — переключатель), цвет — исход
 *  (зелёная — победа, красная — поражение): проиграл, но сыграл лучше всех — самая высокая красная. Герой — на вершине колонки; у лучшей — «★ лучшая» и число.
 *  Ось снизу — дни, когда играл; дни без игр — серым промежутком. Пунктир — среднее. Навёл — карточка карты вплотную к колонке (на неё можно перейти мышью), в ней «Открыть матч».
 *  Было v1: линия показателя, герои точками в рамке исхода. */
export function PlayerTrend({ p }: PlayerTrendProps) {
  const [m, setM] = useState<Metric>('gpm'); const [hi, setHi] = useState<number | null>(null); const { ref, w: W } = useWidth()
  const { rows, slots, days, gaps, u } = layout(p.maps)
  const H = 300, T = 36, AX = 30, L = 8, R = 8
  const base = H - AX, plot = base - T
  // лаба visx-charts (15.12): шкалы visx — доли раскладки → x, показатель → высота колонки; колонки и подписи — как были, HTML поверх шкал
  const sx = scaleLinear<number>({ domain: [0, Math.max(1, u)], range: [L, W - R] }), k = sx(1) - sx(0), x = (s: number) => sx(s)
  const vals = rows.map(MET[m].get), max = Math.max(...vals), avg = vals.reduce((s, v) => s + v, 0) / Math.max(1, vals.length)
  const sh = scaleLinear<number>({ domain: [0, max || 1], range: [0, plot] }), hOf = (v: number) => Math.max(6, sh(v))
  const best = vals.indexOf(max)
  const w = rows.filter((r) => r.win).length
  return (
    <Widget head="line" fluid title={t('player:trend.title')} sub={t('player:trend.sub', { count: rows.length, w, l: rows.length - w })}
      actions={<Segment<Metric> size="sm" value={m} onChange={setM} options={(Object.keys(MET) as Metric[]).map((key) => ({ value: key, label: MET[key].label }))} />}>
      <div className="player-trend" ref={ref} style={{ height: H, ['--k' as string]: k + 'px' }} onPointerLeave={() => setHi(null)}>
        {gaps.map((g, i) => <div key={i} className="player-trend-gap" style={{ left: x(g.from) + 4, width: x(g.to) - x(g.from) - 8, top: T - 8, height: plot + 8 }}><span>{gapText(g.n)}</span></div>)}
        <div className="player-trend-avg" style={{ top: base - sh(avg), left: L, right: R }}><span>{t('player:trend.avg', { v: MET[m].fmt(avg) })}</span></div>
        <div className="player-trend-base" style={{ top: base, left: L, right: R }} />
        {rows.map((r, i) => {
          const h = hOf(vals[i])
          return (
            <div key={r.key} className={'player-trend-c ' + (r.win ? 'is-w' : 'is-l') + (hi === i ? ' is-on' : hi !== null ? ' is-dim' : '')} style={{ left: x(slots[i]) - k / 2, width: k, height: base }}
              aria-label={t('player:trend.aria', { hero: heroName(r.hero), date: r.date, res: r.win ? t('player:trend.ariaWin') : t('player:trend.ariaLoss'), metric: MET[m].label, v: MET[m].fmt(vals[i]) })} onPointerEnter={() => setHi(i)}>
              <i className="player-trend-track" style={{ top: T - 4 }} />
              <i className="player-trend-fill" style={{ height: h }} />
              <span className="player-trend-hero" style={{ bottom: h - 30 }}><HeroIcon hero={r.hero} size={26} /></span>
              {(i === best || hi === i) && <b className="player-trend-val" style={{ bottom: h + 6 }}>{i === best && <em>{t('player:trend.best')}</em>}{MET[m].fmt(vals[i])}</b>}
            </div>)
        })}
        <div className="player-trend-days" style={{ top: base + 8 }}>{days.map((d) => <span key={d.label} style={{ left: x(d.from) + 2, width: x(d.to) - x(d.from) - 4 }}>{d.label}</span>)}</div>
        {hi !== null && (() => { const cx = x(slots[hi]), flip = cx > W * 0.62
          return <MapCard r={rows[hi]} team={p.team} m={m} avg={avg} best={hi === best} left={cx + (flip ? -k / 2 : k / 2)} flip={flip} /> })()}
      </div>
    </Widget>)
}
