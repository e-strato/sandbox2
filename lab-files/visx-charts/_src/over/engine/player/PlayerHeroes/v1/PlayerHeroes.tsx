import { useMemo, useState } from 'react'
import { Arc, pie as visxPie } from '@visx/shape'
import { Group } from '@visx/group'
import { t } from '@/i18n'
import { Widget } from '@/atoms/Widget'
import { Segment } from '@/atoms/Segment'
import { HeroIcon } from '@/atoms/HeroIcon'
import { pct, type HeroRow, type PlayerView } from '../../data'
import './PlayerHeroes.css'

const SHADES = ['var(--c-brand)', 'color-mix(in srgb, var(--c-brand) 78%, #fff)', 'color-mix(in srgb, var(--c-brand) 62%, #000)', 'color-mix(in srgb, var(--c-brand) 50%, #fff)', 'color-mix(in srgb, var(--c-brand) 42%, #000)', 'color-mix(in srgb, var(--c-brand) 30%, #fff)']
const shade = (i: number) => SHADES[Math.min(i, SHADES.length - 1)]
const tone = (v: number) => (v >= 60 ? 'is-up' : v < 40 ? 'is-down' : '')
/** Лаба visx-charts (15.12): колесо — pie() + Arc (@visx/shape): доли считает visx, отступ между долями — как было, наведённая дуга выдвигается (outerRadius).
 *  ---
 *  Колесо (как у STRATZ): дуга — доля карт героя, иконки вокруг; в центре — герой (наведённый или самый частый), карты и винрейт */
function Wheel({ p, hi, setHi }: { p: PlayerView; hi: string | null; setHi: (h: string | null) => void }) {
  const n = p.heroes.reduce((s, h) => s + h.maps, 0)
  const S = 260, c = S / 2, r0 = 58, r1 = 84, gap = 0.025
  const idx = new Map(p.heroes.map((h, i) => [h.hero, i]))
  const cur = p.heroes.find((h) => h.hero === hi) ?? p.heroes[0]
  // доли — pie() visx (порядок как в списке), отступ между долями — как было; углы visx: 0 — вверх, по часовой; середина дуги → место иконки
  const arcs = visxPie<HeroRow>({ value: (h) => h.maps, sort: null, sortValues: null })(p.heroes)
  const segs = arcs.map((a) => ({ h: a.data, i: idx.get(a.data.hero)!, a0: a.startAngle + gap / 2, a1: a.endAngle - gap / 2 }))
  return (
    <div className="plw-wheel">
      {/* svg: круговая диаграмма героев */}
      <svg width={S} height={S} viewBox={`0 0 ${S} ${S}`} onPointerLeave={() => setHi(null)} role="img" aria-label={t('player:heroes.wheelAria')}>
        <Group top={c} left={c}>
          {arcs.map((a) => { const h = a.data, i = idx.get(h.hero)!, on = hi === h.hero
            return <Arc key={h.hero} innerRadius={r0} outerRadius={on ? r1 + 5 : r1} startAngle={a.startAngle + gap / 2} endAngle={a.endAngle - gap / 2}
              fill={shade(i)} opacity={hi && !on ? 0.35 : 1} className="plw-seg" onPointerEnter={() => setHi(h.hero)} /> })}
        </Group>
      </svg>
      {segs.map((s) => { const am = (s.a0 + s.a1) / 2, rr = r1 + 22
        return <span key={s.h.hero} className={'plw-ic' + (hi === s.h.hero ? ' is-on' : '')} style={{ left: c + rr * Math.sin(am), top: c - rr * Math.cos(am) }} onPointerEnter={() => setHi(s.h.hero)} onPointerLeave={() => setHi(null)}>
          <HeroIcon hero={s.h.hero} size={s.h.maps / n > 0.12 ? 26 : 20} /></span> })}
      <div className="plw-center"><HeroIcon hero={cur.hero} size={44} /><b>{cur.maps}<small>/{n}</small></b><em className={tone(pct(cur.wins, cur.maps))}>{pct(cur.wins, cur.maps)}%</em></div>
    </div>)
}

type SortK = 'name' | 'maps' | 'wl' | 'wr' | 'kda' | 'gpm'
const SORTS: { k: SortK; label: string; get: (h: HeroRow) => number | string }[] = [
  { k: 'name', label: t('player:heroes.hero'), get: (h) => h.name }, { k: 'maps', label: t('player:heroes.maps'), get: (h) => h.maps }, { k: 'wl', label: t('player:heroes.wl'), get: (h) => h.wins - (h.maps - h.wins) },
  { k: 'wr', label: t('player:heroes.wr'), get: (h) => h.wins / h.maps + h.maps / 1000 }, { k: 'kda', label: t('player:heroes.kdaAvg'), get: (h) => (h.k + h.a) / Math.max(0.1, h.d) }, { k: 'gpm', label: t('player:heroes.gpmAvg'), get: (h) => h.gpm ?? 0 }]
const kda = (h: HeroRow) => [h.k, h.d, h.a].map((v) => v.toFixed(1).replace('.', ',')).join('/')

/** Таблица героев: сортировка по заголовку — нажал колонку, ещё раз — в другую сторону (лаба v20) */
function Table({ p }: { p: PlayerView }) {
  const [sort, setSort] = useState<{ k: SortK; dir: number }>({ k: 'maps', dir: -1 })
  const max = Math.max(...p.heroes.map((h) => h.maps))
  const rows = useMemo(() => { const g = SORTS.find((c) => c.k === sort.k)!.get
    return [...p.heroes].sort((a, b) => { const x = g(a), y = g(b); return (typeof x === 'string' ? x.localeCompare(y as string) : x - (y as number)) * sort.dir || b.maps - a.maps }) }, [p.heroes, sort])
  return (
    <div className="plw-tbl">
      <div className="plw-tbl__h">{SORTS.map((c) => (
        <button key={c.k} type="button" className={'plw-sort' + (sort.k === c.k ? ' is-on' : '')} aria-sort={sort.k === c.k ? (sort.dir > 0 ? 'ascending' : 'descending') : 'none'}
          onClick={() => setSort((o) => (o.k === c.k ? { k: c.k, dir: -o.dir } : { k: c.k, dir: c.k === 'name' ? 1 : -1 }))}>
          {c.label}<i>{sort.k === c.k ? (sort.dir > 0 ? '↑' : '↓') : '↕'}</i></button>))}</div>
      {rows.map((h) => (
        <div key={h.hero} className="plw-tbl__r">
          <span className="plw-tbl__n"><HeroIcon hero={h.hero} size={24} />{h.name}</span>
          <span><b>{h.maps}</b><i className="plw-tbl__share"><i style={{ width: (h.maps / max) * 100 + '%' }} /></i></span>
          <span>{h.wins}–{h.maps - h.wins}</span>
          <span className={tone(pct(h.wins, h.maps))}>{pct(h.wins, h.maps)}%</span>
          <span>{kda(h)}</span>
          <span>{h.gpm}</span>
        </div>))}
    </div>)
}

export type PlayerHeroesProps = { p: PlayerView; /** Вид по умолчанию: колесо (дирижёр 23.11 — базовым) или таблица */ view?: 'wheel' | 'table' }
/** «Герои» (концепт; лаба player-page v30 → v31, дирижёр 23.11). Выборка — подписью в заголовке. Колесо — по умолчанию: рядом список всех героев
 *  (цвет дуги, иконка, карты, доля, винрейт); навёл на строку — дуга выдвигается, остальные гаснут, и наоборот. «Таблица» — с сортировкой по заголовку. */
export function PlayerHeroes({ p, view: v0 = 'wheel' }: PlayerHeroesProps) {
  const [view, setView] = useState(v0)
  const [hi, setHi] = useState<string | null>(null)
  const n = p.heroes.reduce((s, h) => s + h.maps, 0)
  return (
    <Widget head="line" fluid title={t('player:heroes.title')} sub={p.sample}
      actions={<Segment size="sm" value={view} onChange={setView} options={[{ value: 'wheel', label: t('player:heroes.wheel') }, { value: 'table', label: t('player:heroes.table') }]} />}>
      {view === 'table' ? <Table p={p} /> : (
        <div className="plw-wide" onPointerLeave={() => setHi(null)}>
          <Wheel p={p} hi={hi} setHi={setHi} />
          <ul className="plw-list">
            <li className="plw-list__h"><i /><span /><span>{t('player:heroes.hero')}</span><b>{t('player:heroes.maps')}</b><small>{t('player:heroes.share')}</small><em>WR</em></li>
            {p.heroes.map((h, i) => (
              <li key={h.hero} className={hi === h.hero ? 'is-on' : hi ? 'is-dim' : ''} onPointerEnter={() => setHi(h.hero)}>
                <i style={{ background: shade(i) }} /><HeroIcon hero={h.hero} size={26} /><span>{h.name}</span><b>{h.maps}</b><small>{pct(h.maps, n)}%</small><em className={tone(pct(h.wins, h.maps))}>{pct(h.wins, h.maps)}%</em></li>))}
          </ul>
        </div>)}
    </Widget>)
}
