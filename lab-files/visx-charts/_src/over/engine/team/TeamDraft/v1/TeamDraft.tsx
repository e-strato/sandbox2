import { useState } from 'react'
import { Arc, pie as visxPie } from '@visx/shape'
import { Group } from '@visx/group'
import { t as tr } from '@/i18n'
import { Widget } from '@/atoms/Widget'
import { HeroIcon } from '@/atoms/HeroIcon'
import { heroName, pct, type TeamView, type HeroUse } from '../../data'
import '@/engine/player/PlayerHeroes/index.css'   // сверка ДС 04.12: стили PlayerHeroes — через index.css
import './TeamDraft.css'

const SH = (i: number, ban?: boolean) => ban ? `color-mix(in srgb, var(--c-danger) ${72 - i * 6}%, #1a1a1a)` : `color-mix(in srgb, var(--c-brand) ${100 - i * 9}%, ${i % 2 ? '#fff' : '#000'})`
/** Колесо: сегмент — герой (доля от всех пиков или банов), иконки по кругу, в центре — наведённый (или первый) и сколько раз */
function Wheel({ list, ban, title, hi, setHi }: { list: HeroUse[]; ban?: boolean; title: string; hi: string | null; setHi: (h: string | null) => void }) {
  const n = list.reduce((s, h) => s + h.n, 0), S = 220, c = S / 2, r0 = 48, r1 = 70, gap = 0.03
  // лаба visx-charts (15.12): доли — pie() visx (порядок как в списке), отступ между долями — как было, дуги — Arc; углы visx: 0 — вверх, по часовой
  const segs = visxPie<HeroUse>({ value: (h) => h.n, sort: null, sortValues: null })(list).map((a, i) => ({ h: a.data, i, a0: a.startAngle + gap / 2, a1: a.endAngle - gap / 2 }))
  const cur = list.find((h) => h.hero === hi) ?? list[0]
  return (
    <div className="tm-mw">
      <div className="tm-mw__t">{title}</div>
      <div className="tm-mw__w">
        {/* svg: круговая диаграмма драфта */}
        <svg width={S} height={S}><Group top={c} left={c}>{segs.map((s) => <Arc key={s.h.hero} innerRadius={r0} outerRadius={hi === s.h.hero ? r1 + 5 : r1} startAngle={s.a0} endAngle={s.a1} fill={SH(s.i, ban)} opacity={hi && hi !== s.h.hero ? 0.35 : 1} onPointerEnter={() => setHi(s.h.hero)} />)}</Group></svg>
        {segs.map((s) => { const am = (s.a0 + s.a1) / 2, rr = r1 + 20
          return <span key={s.h.hero} className={'plw-ic' + (hi === s.h.hero ? ' is-on' : '')} style={{ left: c + rr * Math.sin(am), top: c - rr * Math.cos(am) }} onPointerEnter={() => setHi(s.h.hero)}><HeroIcon hero={s.h.hero} size={20} ban={ban} /></span> })}
        {cur && <div className="plw-center"><HeroIcon hero={cur.hero} size={36} /><b>{cur.n}</b></div>}
      </div>
    </div>)
}
/** Колонка: колесо + список под ним — герой, сколько раз, доля карт; подсветка колесо ↔ строка */
function Col({ list, ban, title, maps }: { list: HeroUse[]; ban?: boolean; title: string; maps: number }) {
  const [hi, setHi] = useState<string | null>(null)
  return (
    <div className="tm-dc" onPointerLeave={() => setHi(null)}>
      <Wheel list={list} ban={ban} title={title} hi={hi} setHi={setHi} />
      <ul className="tm-dl">{list.map((h, i) => (
        <li key={h.hero} className={hi === h.hero ? 'is-on' : hi ? 'is-dim' : ''} onPointerEnter={() => setHi(h.hero)}>
          <i style={{ background: SH(i, ban) }} /><HeroIcon hero={h.hero} size={22} ban={ban} /><span>{heroName(h.hero)}</span><b>{h.n}</b><small>{pct(h.n, maps)}%</small></li>))}</ul>
    </div>)
}

export type TeamDraftProps = { t: TeamView }
/** Страница команды движка — ‼️ концепт (лаба team-page v36, дирижёр 23.11). «Драфт» — «Пикают» и «Банят» двумя колёсами (баны красным), под каждым список: герой, сколько раз, доля карт. */
export function TeamDraft({ t }: TeamDraftProps) {
  const maps = t.totals.maps[0] + t.totals.maps[1]
  return <Widget head="line" fluid title={tr('team:draft.title')} sub={tr('team:draft.sub', { count: maps })}><div className="tm-duo"><Col list={t.picks} title={tr('team:draft.picks')} maps={maps} /><Col list={t.bans} ban title={tr('team:draft.bans')} maps={maps} /></div></Widget>
}
