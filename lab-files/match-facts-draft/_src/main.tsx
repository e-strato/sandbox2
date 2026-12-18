/** Лаба match-facts-draft: вариант — <body data-v>, фаза серии — «Настройки примера» (window.LAB) */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import { MatchPage } from './MatchPage'
import type { Variant } from './side'

const V = document.body.dataset.v as Variant
const PHASES = [['pre0', 'До старта'], ['draft', 'Драфт'], ['live', 'Идёт — Map 3'], ['post', 'Завершена']] as const
/** Серии — по ID; у драфта ID нет — серия примера по состоянию */
const ID: Record<string, string | undefined> = { pre0: 'od-1132426', live: 'od-1132388', post: 'od-1132374' }
let phase: string = new URLSearchParams(location.search).get('phase') ?? 'live'
const root = createRoot(document.getElementById('root')!)
const draw = () => root.render(<MatchPage key={phase} variant={V} seriesId={ID[phase]} state={phase} matchesHref="../ui-pages/schedule-engine.html" viewer="in" />)
Object.assign(window, { LAB: {
  axes: () => [{ key: 'phase', name: 'Фаза серии', value: phase, options: PHASES.map(([v, label]) => ({ v, label })) }],
  set: (_: string, v: string) => { phase = v; scrollTo(0, 0); draw() },
  toggles: () => [], toggle() {}, flows: () => [], cur: () => null, go() {}, caption: () => PHASES.find(([v]) => v === phase)?.[1] ?? '',
} })
draw()
