/** Лаба «(A) Карточка матча — итоги» (дирижёр 08.12: «покажи, как могут выглядеть итоги, когда матч уже завершён»).
 *  Карточка v87 (одна высота 242), меняется только правая часть завершённого матча. ?done=1…4 — вариант. Два матча: 2:0 и 2:1.
 *  ‼️ Данные выдуманные: победители карт, длительность, графики прошлых карт. */
import { useMemo, useState } from 'react'
import { DB } from '@/data/db'
import { t } from '@/i18n'
import { Icon } from '@/atoms/Icon'
import { Segment } from '@/atoms/Segment'
import { TeamLogo } from '@/atoms/TeamLogo'
import { useSim, type LM, clock, short } from './sim'
import { LiveCard, Side, MapChip, GraphFill } from './card86'
import './done.css'

/** карты серии: победители по порядку (проигравший серию берёт среднюю карту), длительность, график (последняя — настоящий ряд примера, прошлые — выдуманные) */
type Mp = { n: number; win: string; dur: number; g: number[] }
function mapsOf(m: LM): Mp[] {
  const [a, b] = m.series, W = a > b ? m.a : m.b, Lr = a > b ? m.b : m.a, n = a + b
  const wins = Array.from({ length: n }, (_, i) => (Math.min(a, b) > 0 && i === 1 ? Lr : W))
  return wins.map((win, i) => { const last = i === n - 1, dur = last ? m.t : 1800 + ((i * 731 + m.id.length * 97) % 900), sg = win === m.a ? 1 : -1
    const g = last ? m.g : Array.from({ length: Math.floor(dur / 30) + 1 }, (_, k) => Math.round(k ? sg * (k / (dur / 30)) * 6000 + Math.sin(k * 1.3 + i) * 700 + Math.sin(k * 0.4) * 500 : 0))
    return { n: i + 1, win, dur, g } })
}
const nameOf = (id: string) => DB().team(id)?.name ?? id

/** 2 · карты серии списком: Map N — лого и имя победителя — длительность */
function MapsList({ m }: { m: LM }) {
  const L = mapsOf(m), W = m.series[0] > m.series[1] ? m.a : m.b
  return <Side head={<MapChip icon={<Icon name="flag" size={14} />}>{t('match:cover.st.top.post')}</MapChip>} foot={[t('match:cover.st.n.winner') + ' · ' + short(W), `${Math.max(...m.series)}:${Math.min(...m.series)}`]} className="dn-list">
    <div className="dn-list__rows">{L.map((x) => <div key={x.n} className="dn-list__row"><span className="dn-list__n">Map {x.n}</span><span className="dn-list__w"><TeamLogo team={x.win} size={18} />{short(x.win)}</span><b className="num">{clock(x.dur)}</b></div>)}</div>
  </Side>
}
/** 3 · победитель крупно: лого, «Победа», счёт серии; карты — метками снизу */
function Winner({ m }: { m: LM }) {
  const L = mapsOf(m), W = m.series[0] > m.series[1] ? m.a : m.b
  return <Side head={<MapChip icon={<Icon name="flag" size={14} />}>{t('match:cover.st.top.post')}</MapChip>} foot={[t('schedule:liveCard.done'), clock(L.reduce((s, x) => s + x.dur, 0))]} className="dn-win">
    <div className="dn-win__c"><TeamLogo team={W} size={40} /><b className="dn-win__t">{nameOf(W)}</b><span className="dn-win__s">{t('match:cover.st.n.winner')} · <b className="num">{Math.max(...m.series)}:{Math.min(...m.series)}</b></span>
      <span className="dn-win__maps">{L.map((x) => <span key={x.n} className={'dn-win__m' + (x.win === W ? ' is-w' : '')}>Map {x.n}<TeamLogo team={x.win} size={14} /></span>)}</span></div>
  </Side>
}
/** 4 · графики всех карт: переключатель Map 1 / 2 / 3, внизу — кто взял карту и сколько шла */
function MapGraphs({ m }: { m: LM }) {
  const L = mapsOf(m), [n, setN] = useState(L.length), x = L[n - 1]
  return <Side head={<><MapChip icon={<Icon name="flag" size={14} />}>{t('match:cover.st.top.post')}</MapChip>
    <Segment size="xs" value={n} onChange={setN} aria-label="Карта" options={L.map((y) => ({ value: y.n, label: 'Map ' + y.n }))} /></>}
    foot={['Map ' + x.n + ' · ' + short(x.win), clock(x.dur)]} className="dn-gr">
    <GraphFill key={n} m={{ ...m, g: x.g, t: x.dur }} />
  </Side>
}

const RIGHT: Record<number, ((m: LM) => JSX.Element) | null> = { 1: null, 2: (m) => <MapsList m={m} />, 3: (m) => <Winner m={m} />, 4: (m) => <MapGraphs m={m} /> }
export function DonePage() {
  const V = Number(new URLSearchParams(location.search).get('done')) || 1
  const now0 = useMemo(() => DB().now(), []), F = useSim(now0)
  const d1 = F.find((x) => x.id === 'f-d1')!, f1 = F.find((x) => x.id === 'f-1')!
  // второй завершённый: PARIVISION — Spirit, 2:1 (‼️ пример — копия идущего матча на конец карты)
  const d2 = useMemo<LM>(() => ({ ...f1, id: 'f-d2', state: 'done', series: [2, 1] }), [f1.id])
  // последнюю карту взял победитель серии — перевес золота на её конец у него (‼️ ряд примера разворачиваем, если вышло наоборот)
  const fix = (m: LM): LM => { const W = m.series[0] > m.series[1] ? 1 : -1, L = m.g[m.g.length - 1] ?? 0; const m2 = { ...m, map: m.series[0] + m.series[1] }; return L * W >= 0 ? m2 : { ...m2, g: m.g.map((v) => -v) } }
  return <div className="cs dn">{[fix(d1), fix(d2)].map((m) => <LiveCard key={m.id} m={m} now={now0} fixed right={RIGHT[V]?.(m)} />)}</div>
}
