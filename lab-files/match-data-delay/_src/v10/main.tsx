/** v10 — страница матча из ui/ с будущими правками компонентов (_src/over-v10, те же пути, что в ui/src). Здесь только пример: связь, время карты, пауза */
import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import { MatchPage } from '@/engine/pages/Match'
import type { Feed } from '@/engine/schedule/model'

type State = 'ok' | 'delay' | 'nodata' | 'back' | 'paused'
const START = { pre: -72, early: 450, late: 2010 } as const, AGE = { ok: 0, paused: 0, delay: 40, nodata: 134, back: 40 } as const
const BACK_AT = 5, CATCH = 0.9, T0 = Date.parse('2026-08-21T14:30:00Z')
const q = new URLSearchParams(location.search)
const set = { state: (q.get('state') as State) ?? 'delay', moment: (q.get('moment') as keyof typeof START) ?? 'late' }

function Demo({ state, moment }: typeof set) {
  const [el, setEl] = useState(0)   // секунд с открытия
  useEffect(() => { setEl(0); const t0 = performance.now(), id = setInterval(() => setEl((performance.now() - t0) / 1000), state === 'back' ? 50 : 250); return () => clearInterval(id) }, [state, moment])
  const back = state === 'back' && el >= BACK_AT, q1 = Math.min(1, (el - BACK_AT) / CATCH)
  const fresh = state === 'ok' || state === 'paused' || back, age = AGE[state] + el
  // вернулись — линия догоняет за 0,9 с
  const at = START[moment] + (state === 'ok' ? el : back ? (AGE.back + BACK_AT) * (1 - (1 - q1) ** 3) + Math.max(0, el - BACK_AT - CATCH) : 0)
  const feed: Feed = { kind: fresh ? 'fresh' : 'stale', observedAt: { known: true, value: new Date(T0 - (fresh ? 0 : age * 1000)).toISOString() }, errorCode: null }
  return <MatchPage demo={{ feed, now: new Date(T0).toISOString(), at, paused: state === 'paused' }} seriesId="od-1132388" matchesHref="../ui-pages/schedule-engine.html" />
}

const AX = [
  { key: 'state', name: 'Карта', options: [['ok', 'Идёт'], ['paused', 'Пауза'], ['delay', 'Задержка'], ['nodata', 'Нет данных'], ['back', 'Вернутся через 5 с']] },
  { key: 'moment', name: 'Время карты', options: [['pre', '−1:12'], ['early', '7:30'], ['late', '33:30']] },
] as const
const root = createRoot(document.getElementById('root')!), draw = () => root.render(<Demo {...set} />)
Object.assign(window, { LAB: {
  axes: () => AX.map((a) => ({ key: a.key, name: a.name, value: set[a.key], options: [...a.options].map(([v, label]) => ({ v, label })) })),
  set: (k: keyof typeof set, v: never) => { Object.assign(set, { [k]: v }); draw() },
  toggles: () => [], toggle() {}, flows: () => [], cur: () => null, go() {}, caption: () => AX.map((a) => [...a.options].find(([v]) => v === set[a.key])?.[1]).join(' · '),
} })
draw()
