/** Лаба match-no-preview: вариант — <body data-v>, фаза серии — «Настройки примера» (window.LAB) */
import pad from './pad.css?inline'
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import { MatchPage, OVERVIEW } from './MatchPage'

if (document.body.dataset.v !== 'v0') document.head.append(Object.assign(document.createElement('style'), { textContent: pad }))
const PHASES = [['pre0', 'До старта'], ['live', 'Идёт'], ['post', 'Завершена']] as const
/** Серии — по ID; у идущей открываем «О серии» — там был блок */
const ID: Record<string, string | undefined> = { pre0: 'od-1132426', live: 'od-1132388', post: 'od-1132374' }
let phase: string = new URLSearchParams(location.search).get('phase') ?? 'pre0'
const root = createRoot(document.getElementById('root')!)
const draw = () => root.render(<MatchPage key={phase} seriesId={ID[phase]} state={phase} mapId={phase === 'live' ? OVERVIEW : undefined} matchesHref="../ui-pages/schedule-engine.html" viewer="in" />)
Object.assign(window, { LAB: {
  axes: () => [{ key: 'phase', name: 'Фаза серии', value: phase, options: PHASES.map(([v, label]) => ({ v, label })) }],
  set: (_: string, v: string) => { phase = v; scrollTo(0, 0); draw() },
  toggles: () => [], toggle() {}, flows: () => [], cur: () => null, go() {}, caption: () => PHASES.find(([v]) => v === phase)?.[1] ?? '',
} })
draw()
