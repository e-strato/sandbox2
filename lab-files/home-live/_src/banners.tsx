/** Лаба home-banner (задача 214-8, созвон 07.12 блок 16 «баннеры ярче»; что начальник говорил раньше — 30.11 #23, 01.12 #5, #13, #23):
 *  баннер топ-матча дня, выбирается механикой по правилам (админа нет): финал · решающая карта · идёт сейчас · тир турнира.
 *  На баннере — почему он топ («Решающая карта», «Финал верхней сетки»). Сделан автоматически из данных матча, в нашем стиле.
 *  b1 — как сейчас, но ярче · b2 — постер на две стороны · b3 — топ дня тремя постерами · b4 — живой баннер: график матча фоном, событие по центру.
 *  ‼️ Данные выдуманные (sim.ts). */
import { useEffect, useState } from 'react'
import { img, DB } from '@/data/db'
import { Icon } from '@/atoms/Icon'
import { TeamLogo } from '@/atoms/TeamLogo'
import { tourOf } from '@/engine/schedule/data'
import { type LM, clock, k1, lead, short } from './sim'
import { useFresh, EV_ICON, until } from './parts'
import { MiniMG } from './cardmc'

const nm = (id: string) => DB().team(id)?.name ?? id
const logo = (id: string) => img((DB() as any).team(id)?.logo)
/** почему матч топ — правила без админа */
export function why(m: LM): { score: number; tag: string; sub: string } {
  const dec = m.state === 'live' && m.series[0] === m.series[1] && m.map === m.bo
  const fin = /(^|\s)финал/i.test(m.stage), ti = m.tour === 'ti-2026'
  const score = (dec ? 5 : 0) + (fin ? 4 : 0) + (m.state === 'live' ? 3 : m.state === 'draft' ? 2 : m.state === 'soon' ? 1 : -9) + (ti ? 2 : 0)
  const tag = dec ? 'Решающая карта' : fin ? m.stage : m.state === 'draft' ? 'Идёт драфт' : m.state === 'live' ? 'Идёт сейчас' : 'Скоро'
  return { score, tag, sub: m.facts[0] ?? '' }
}
export const topOf = (M: LM[], n: number) => [...M].filter((m) => m.state !== 'done').sort((a, b) => why(b).score - why(a).score).slice(0, n)

function Mid({ m, now, big }: { m: LM; now: number; big?: boolean }) {
  if (m.state === 'soon') { const ms = Math.max(0, m.start! - now); return <span className={'bn-k' + (big ? ' is-big' : '')}><b className="num">{Math.floor(ms / 60000)}:{String(Math.floor(ms / 1000) % 60).padStart(2, '0')}</b><small>до старта</small></span> }
  return <span className={'bn-k' + (big ? ' is-big' : '')}><b className="num">{m.series[0]} : {m.series[1]}</b><small>{m.state === 'draft' ? 'Драфт · Map ' + m.map : 'Map ' + m.map + ' · ' + clock(m.t)}</small></span>
}
function Chips({ m }: { m: LM }) {
  const t = tourOf(m.tour)
  return <span className="bn-chips"><span className="bn-chip">{t.short || t.name}</span><span className="bn-chip">Bo{m.bo}</span><span className="bn-chip">{m.stage}</span></span>
}
const Live = ({ m }: { m: LM }) => m.state === 'live' || m.state === 'draft' ? <span className="mtc__live bn-live"><i />Идёт</span> : <span className="bn-remind"><Icon name="clock" size={14} />Напомнить</span>

/* b1 — как сейчас (TopSlider), но ярче: лого фоном сочнее и светлее, затемнение слабее, бирка «почему топ» */
function B1({ m, now }: { m: LM; now: number }) {
  const w = why(m), la = logo(m.a), lb = logo(m.b)
  return <div className="bn bn1">
    <span className="bn-blur">{la && <img className="a" src={la} alt="" />}{lb && <img className="b" src={lb} alt="" />}</span>
    <span className="bn-why"><Icon name="flame" size={14} />{w.tag}</span>
    <span className="bn-row"><span className="bn-side"><TeamLogo team={m.a} size={48} /><b>{nm(m.a)}</b></span><Mid m={m} now={now} /><span className="bn-side is-b"><TeamLogo team={m.b} size={48} /><b>{nm(m.b)}</b></span></span>
    <span className="bn-ft"><Chips m={m} /><Live m={m} /></span>
  </div>
}
/* b2 — постер на две стороны: половины цветом своей команды (лого крупно, размыто), по центру — почему топ крупно и счёт */
function B2({ m, now }: { m: LM; now: number }) {
  const w = why(m), la = logo(m.a), lb = logo(m.b)
  return <div className="bn bn2">
    <span className="bn2-half is-a">{la && <img src={la} alt="" />}</span><span className="bn2-half is-b">{lb && <img src={lb} alt="" />}</span>
    <span className="bn2-t is-a"><TeamLogo team={m.a} size={72} /><b>{nm(m.a)}</b></span>
    <span className="bn2-c"><span className="bn2-why">{w.tag}</span><Mid m={m} now={now} big /><span className="bn2-sub">{w.sub}</span></span>
    <span className="bn2-t is-b"><TeamLogo team={m.b} size={72} /><b>{nm(m.b)}</b></span>
    <span className="bn2-ft"><Chips m={m} /><Live m={m} /></span>
  </div>
}
/* b3 — топ дня: три постера в ряд, у каждого — почему он топ */
function B3({ M, now }: { M: LM[]; now: number }) {
  return <div className="bn3">{topOf(M, 3).map((m, i) => { const w = why(m), la = logo(m.a), lb = logo(m.b)
    return <div key={m.id} className={'bn bn3-t' + (i === 0 ? ' is-first' : '')}>
      <span className="bn-blur">{la && <img className="a" src={la} alt="" />}{lb && <img className="b" src={lb} alt="" />}</span>
      <span className="bn3-hd"><span className="bn-why"><Icon name="flame" size={14} />{w.tag}</span><Live m={m} /></span>
      <span className="bn3-row"><TeamLogo team={m.a} size={44} /><Mid m={m} now={now} /><TeamLogo team={m.b} size={44} /></span>
      <span className="bn3-nm"><b>{short(m.a)}</b><span>vs</span><b>{short(m.b)}</b></span>
      <span className="bn3-sub">{w.sub}</span>
    </div> })}</div>
}
/* b4 — живой баннер: фоном — график перевеса матча во всю ширину, по центру счёт и событие; топ-матчи сменяются сами каждые 7 с */
function B4({ M, now }: { M: LM[]; now: number }) {
  const T = topOf(M, 4).filter((m) => m.state === 'live').slice(0, 3), [k, setK] = useState(0)
  useEffect(() => { const h = setInterval(() => setK((x) => x + 1), 7000); return () => clearInterval(h) }, [])
  const m = T[k % Math.max(1, T.length)] ?? M[0], w = why(m), fresh = useFresh(m), L = lead(m)
  return <div className="bn bn4" key={m.id}>
    <span className="bn4-g"><MiniMG m={m} h={176} noVal clean /></span>
    <span className="bn-why"><Icon name="flame" size={14} />{w.tag}</span>
    <span className="bn-row"><span className="bn-side"><TeamLogo team={m.a} size={48} /><b>{nm(m.a)}</b></span>
      <span className="bn4-c"><Mid m={m} now={now} big />{L ? <span className={'bn4-gold is-' + (L > 0 ? 'a' : 'b')}>{short(L > 0 ? m.a : m.b)} +{k1(Math.abs(L))}</span> : null}</span>
      <span className="bn-side is-b"><TeamLogo team={m.b} size={48} /><b>{nm(m.b)}</b></span></span>
    <span className="bn4-ev">{fresh ? <span key={fresh.id} className={'bn4-pop is-' + (fresh.side ? 'b' : 'a')}><Icon name={EV_ICON[fresh.kind]} size={14} />{fresh.text}</span> : null}</span>
    <span className="bn-ft"><Chips m={m} /><span className="bn4-dots">{T.map((x, j) => <i key={x.id} className={j === k % T.length ? 'is-on' : undefined} />)}</span><Live m={m} /></span>
  </div>
}

export function Banner({ k, M, now }: { k: number; M: LM[]; now: number }) {
  const top = topOf(M, 1)[0]
  if (!top) return null
  return <div className="bn-wrap">{k === 1 ? <B1 m={top} now={now} /> : k === 2 ? <B2 m={top} now={now} /> : k === 3 ? <B3 M={M} now={now} /> : <B4 M={M} now={now} />}</div>
}
export { until }
