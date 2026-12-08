/** Лаба «(A) Карточка матча — состояния»: одна карточка v86 сама проходит по кругу все состояния (дирижёр 08.12: «зациклить и показать, как будут выглядеть»).
 *  Каждое — 4 с; наведение — пауза; точки внизу — перейти к состоянию. Данные — выдуманные (sim.ts). */
import { useEffect, useMemo, useState } from 'react'
import { DB } from '@/data/db'
import { Button } from '@/atoms/Button'
import { useSim } from './sim'
import { LiveCard, type CardCase } from './card86'
import './states.css'

type Step = { name: string; id: string; kase?: CardCase; status?: 'loading' | 'error'; group: string }
const STEPS: Step[] = [
  { name: 'До матча', id: 'f-s3', group: 'До матча' },
  { name: 'Задержка старта', id: 'f-s3', kase: 'startDelay', group: 'До матча' },
  { name: 'Ждём старта', id: 'f-s3', kase: 'waiting', group: 'До матча' },
  { name: 'Перенесён', id: 'f-s3', kase: 'delayed', group: 'До матча' },
  { name: 'Замена в составе', id: 'f-s3', kase: 'subMatch', group: 'До матча' },
  { name: 'Стенд-ин', id: 'f-s3', kase: 'subTour', group: 'До матча' },
  { name: 'Отменён', id: 'f-s3', kase: 'cancel', group: 'До матча' },
  { name: 'Драфт', id: 'f-draft', group: 'Матч' },
  { name: 'Идёт', id: 'f-1', group: 'Матч' },
  { name: 'Между картами', id: 'f-1', kase: 'between', group: 'Матч' },
  { name: 'Идёт · нет данных о золоте', id: 'f-1', kase: 'nodata', group: 'Матч' },
  { name: 'Идёт · нет данных и трансляции', id: 'f-1', kase: 'offline', group: 'Матч' },
  { name: 'Завершён', id: 'f-d1', group: 'Матч' },
  { name: 'Загрузка', id: 'f-1', status: 'loading', group: 'Служебные' },
  { name: 'Ошибка', id: 'f-1', status: 'error', group: 'Служебные' },
]

/** v2 (дирижёр 08.12: «по точкам не попасть»): сверху — кнопки с названиями состояний по группам, клавиши ← → и пробел (пауза); сам по кругу — только пока включён «Авто» */
const V2 = Number(new URLSearchParams(location.search).get('states')) >= 2
const V3 = Number(new URLSearchParams(location.search).get('states')) >= 3   // v3: одна высота у всех состояний
export function StatesPage() {
  const NOW0 = useMemo(() => DB().now(), []), [el, setEl] = useState(0), F = useSim(NOW0)
  const [i, setI] = useState(0), [pause, setPause] = useState(false), [auto, setAuto] = useState(true)
  useEffect(() => { if (!V2) return; const f = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') { setAuto(false); setI((x) => (x + 1) % STEPS.length) } else if (e.key === 'ArrowLeft') { setAuto(false); setI((x) => (x + STEPS.length - 1) % STEPS.length) } else if (e.key === ' ') { e.preventDefault(); setAuto((a) => !a) } }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [])
  useEffect(() => { const h = setInterval(() => setEl((x) => x + 1000), 1000); return () => clearInterval(h) }, [])
  useEffect(() => { if (pause || (V2 && !auto)) return; const h = setTimeout(() => setI((x) => (x + 1) % STEPS.length), 4000); return () => clearTimeout(h) }, [i, pause])
  const s = STEPS[i], m = F.find((x) => x.id === s.id) ?? F[0]
  if (V2) return <div className="cs">
    <div className="cs__bar">
      <Button size="s" variant={auto ? 'primary' : 'secondary'} onClick={() => setAuto((a) => !a)}>{auto ? 'Авто: вкл' : 'Авто: выкл'}</Button>
      {['До матча', 'Матч', 'Служебные'].map((g) => <div key={g} className="cs__grp"><span className="cs__gn">{g}</span>
        {STEPS.map((x, k) => x.group === g && <Button key={k} size="s" variant="chip" pressed={k === i} onClick={() => { setAuto(false); setI(k) }}>{x.name}</Button>)}</div>)}
    </div>
    <div className="cs__cap"><b>{s.name}</b><span>{i + 1} из {STEPS.length} · ← → — листать, пробел — авто</span></div>
    <LiveCard key={i} m={m} now={NOW0 + el} kase={s.kase} status={s.status} onRetry={() => setI(0)} fixed={V3} />
  </div>
  return <div className="cs" onMouseEnter={() => setPause(true)} onMouseLeave={() => setPause(false)}>
    <div className="cs__cap"><b>{s.name}</b><span>{i + 1} из {STEPS.length}{pause ? ' · пауза' : ''}</span></div>
    <LiveCard key={i} m={m} now={NOW0 + el} kase={s.kase} status={s.status} onRetry={() => setI(0)} />
    <div className="cs__dots">{STEPS.map((x, k) => <button key={k} type="button" className={'cs__dot' + (k === i ? ' is-on' : '')} title={x.name} aria-label={x.name} onClick={() => setI(k)} />)}</div>
  </div>
}
